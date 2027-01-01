'use strict';
/* My Cube: scan a real cube or type it in and follow its solution, or race the solver.
   CubeSolve.mount(element, {play, colours, load, language}) puts it on the page. Needs cube-check.js and solver/complete.js.
   play({cube, moves, title, done}) shows the turns on the game's own moving cube.
   race holds what Race borrows: paint(canvas, cube, move, progress, view) draws the game's cube and click() is its sound.
   sure(title,detail,action,go) asks before anything is thrown away, and calls go if they agree.
   teach({name,cube}) opens Learn on that cube. teach() goes back there. taught(cube) says whether Learn has started helping with it.
   own(entry) solves a saved cube on the game's screen. Saved cubes come from CubeLibrary, in library.js. Without it there's no mention of them.
   two={paint(canvas,cube),play} offers the 2×2 as well, and two/pocket.mjs runs it. Without it there's only the 3×3.
   load(...files) fetches a scanner's files or race.js the first time each is opened. language() is the game's.
   When typing, four sides are typed in full. After that it only asks for squares that tell the remaining cubes apart, then shows the
   top and bottom it worked out. That last check matters: a wrong colour on a side can still make a real cube, but the
   mistake then always shows on the top or bottom. */
(root=>{
 const F='URFDLB',plain={U:'#ffffff',R:'#1465cf',F:'#db183b',D:'#ffdf21',L:'#18ae64',B:'#ff8314'};
 // The solver, the scanners and saved cubes call red the front. People see green in front everywhere, as in competitions and the rest of the
 // game. So while colours are being typed, F is green, and `toGame` changes the finished cube back.
 const name={U:'white',R:'red',F:'green',D:'yellow',L:'orange',B:'blue'},green={U:'U',F:'L'},toGame=c=>held(c,{U:'U',F:'R'}),fromGame=c=>held(c,green);
 const sides='FRBL',depth=15,squares=[0,1,2,3,5,6,7,8],at=(f,i)=>F.indexOf(f)*9+i;
 const hold={F:'Hold the cube with white on top and green facing you.',R:'Turn the whole cube so red faces you. Keep white on top.',B:'Turn it again so blue faces you. Keep white on top.',L:'Turn it once more so orange faces you. Keep white on top.',
  U:'Start with green facing you, then tip the cube so white faces you and blue is at the top.',D:'Start with green facing you, then tip the cube so yellow faces you and green is at the top.'};
 const part={U:'top',D:'bottom',F:'front',B:'back',L:'left side',R:'right side'};
 const el=(tag,props={},...kids)=>{const n=document.createElement(tag);for(const[k,v]of Object.entries(props))if(k in n)n[k]=v;else n.setAttribute(k,v);n.append(...kids.filter(x=>x!==null));return n};
 const cap=s=>s[0].toUpperCase()+s.slice(1);
 const style=`
.cs-note{background:#fff0c2;border-radius:12px;padding:10px 12px;margin:0 0 12px;font-weight:700}
.cs-steps{display:flex;gap:8px;justify-content:center;margin-bottom:12px}
.cs-steps button{padding:0;min-width:0;width:44px;height:44px;border-radius:50%;border:2px solid #182c49;background:#fff;box-shadow:inset 0 -9px var(--c)}
.cs-steps .on{outline:3px solid #182c49;outline-offset:2px}.cs-steps :disabled{opacity:.5;cursor:default}
.cs-hold{margin:0 0 14px;text-align:center;font-weight:700;min-height:2.8em}.cs-tip{margin:12px 0;text-align:center;font-size:15px}
.cs-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;width:min(100%,232px);margin:auto;background:#10233f;padding:7px;border-radius:14px}
.cs-sq{aspect-ratio:1;border:0;border-radius:12%;padding:0;display:block}.cs-sq.none{background:#dfe8f2}.cs-sq:disabled{opacity:1;cursor:default}
.cs-sq.on{outline:4px solid #fff;outline-offset:-4px;box-shadow:0 0 0 4px #182c49;z-index:1}
.cs-sq.on.none{animation:cs 1.1s infinite alternate}@keyframes cs{to{background:#9fb8d4}}@media(prefers-reduced-motion:reduce){.cs-sq.on.none{animation:none}}
.cs-colours{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.cs-colours button{min-height:58px;border:2px solid #182c49;border-radius:14px;background:var(--c);padding:0 4px;box-shadow:0 3px #182c49}
.cs-colours button:active{transform:translateY(2px);box-shadow:none}.cs-colours span{background:#fff;border-radius:8px;padding:2px 8px;font-size:14px}
.cs-btn{display:block;width:100%;min-height:50px;margin-top:12px;border:2px solid #182c49;border-radius:14px;background:#fff;box-shadow:0 3px #182c49}
.cs-btn b,.cs-btn small{display:block}.cs-btn small{margin-top:2px;font-size:14px;font-weight:500}.cs-btn.primary{background:#ffe354}.cs-btn:disabled{opacity:.45;cursor:default}
.cs-pair{display:grid;grid-template-columns:1fr 1fr;gap:14px}.cs-pair figure{margin:0}.cs-pair figcaption{font-size:13px;text-align:center;margin-top:6px}
.cs-menu h3{margin:0 0 6px;font-size:22px;text-align:center}.cs-menu p{margin:0;text-align:center}.cs-menu+.cs-menu{margin-top:18px;padding-top:16px;border-top:2px solid #d8e6e0}
.cs-scan{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;border-radius:0;background:#fff0e0;color:#15181b;overflow:auto;overscroll-behavior:contain}
.cs-menu+.cs-tip+.cs-menu{margin-top:18px;padding-top:16px;border-top:2px solid #d8e6e0}
.cs-size{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:0 0 16px;padding:5px;border-radius:16px;background:#e3efe9}
.cs-size button{min-height:46px;border:2px solid transparent;border-radius:12px;background:none;box-shadow:none;font-weight:800;font-size:17px}
.cs-size [aria-pressed=true]{background:#fff;border-color:#182c49;box-shadow:0 2px #182c49}
.cs-two-grid{grid-template-columns:repeat(2,1fr);width:min(100%,190px)}.cs-two-steps button{box-shadow:none}.cs-two-steps .on{background:#ffe354}
.cs-two-cube{display:block;width:min(72%,230px);height:auto;margin:0 auto}
@media(max-width:350px){.cs-colours span{padding:2px 4px;font-size:13px}}
.cs-proof{text-align:center;margin:2px 0 12px;font-weight:700;color:#006653}
`;
 // The cube as the solution wants it held. Colours keep their letters, so only the places change.
 const look=(s,{U,F:front})=>{
  const v={U:[0,1,0],R:[1,0,0],F:[0,0,1],D:[0,-1,0],L:[-1,0,0],B:[0,0,-1]},a=v[U],b=v[front],r=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],net={U:['R','F'],R:['B','D'],F:['R','D'],D:['R','B'],L:['F','D'],B:['L','D']};
  const old=p=>[0,1,2].map(i=>p[0]*r[i]+p[1]*a[i]+p[2]*b[i]),which=p=>[...F].find(f=>v[f].every((x,i)=>x===p[i])),out=[...s];
  for(const f of F)for(let i=0;i<9;i++){
   const c=v[net[f][0]],d=v[net[f][1]],q=old([0,1,2].map(k=>v[f][k]+(i%3-1)*c[k]+((i/3|0)-1)*d[k])),g=which(old(v[f])),dot=x=>x[0]*q[0]+x[1]*q[1]+x[2]*q[2];
   out[at(f,i)]=s[at(g,(dot(v[net[g][1]])+1)*3+dot(v[net[g][0]])+1)]}
  return out.join('')
 };
 // The same again, with every letter changed to suit: whatever is on top is U. CubeCheck can replay turns on this one.
 const held=(cube,hold)=>{const s=look(cube,hold),to=Object.fromEntries([...F].map((f,k)=>[s[9*k+4],f]));return [...s].map(c=>to[c]).join('')};
 // The turns of the whole cube, two at most, that bring it from green in front to the hold a solution is written for.
 const turnTo=hold=>{
  const spin={y:{F:'R',L:'F',B:'L',R:'B'},x:{U:'F',B:'U',D:'B',F:'D'},z:{R:'U',D:'R',L:'D',U:'L'}},start={U:'U',R:'F',F:'L',D:'D',L:'B',B:'R'};
  const go=(at,m)=>{for(let n=m[1]==='2'?2:m[1]?3:1;n--;)at={...at,...Object.fromEntries(Object.entries(spin[m[0]]).map(([to,from])=>[to,at[from]]))};return at};
  const all=['y',"y'",'y2','x',"x'",'x2','z',"z'",'z2'];
  for(const list of [[],...all.map(m=>[m]),...all.flatMap(a=>all.map(b=>[a,b]))]){const at=list.reduce(go,start);if(at.U===hold.U&&at.F===hold.F)return list}
 };
 // Where the saved cubes were opened from, so their way back leads there again after a solve or a race.
 let shelfAs={};
 const mount=(host,{worker='solver/worker.js',play,onView,colours:tints,load,language=()=>'en',race:racing,own,teach,taught,two,pyra,timer,raceSaved,speed,competition,art,home,more,sure=(title,detail,action,go)=>go()}={})=>{
  const hex=(h=>({...h,F:h.L,R:h.F,B:h.R,L:h.B}))({...plain,...tints});if(!document.getElementById('cs-style'))document.head.append(el('style',{id:'cs-style',textContent:style}));
  // `typed` holds only what the player entered, so correcting one square also takes back everything worked out from it.
  let typed,face,spot,view,count=0,answer,excluded,ready=false,w,broken=false,short=false,manner='fewest',extras=[],again=false,share=0,plainAnswer,watched=false,typedCube,shut=false,here=false,scan,race,job,visit=0,shelf,from=null,teaching=false,brought;
  const start=()=>{typed=[...'?'.repeat(54)];for(const f of F)typed[at(f,4)]=f;face='F';spot=0;view='menu';answer=plainAnswer=null;again=watched=false;extras=[];from=null};
  // While a search is being stopped, everything else waits its turn.
  const send=m=>{if(hunt?.ending)hunt.queue.push(m);else w?.postMessage(m)};
  // Looks for something shorter than a saved cube's best answer, for as long as it takes. solver/worker.js lists the messages `tell` gets.
  let hunt=null,hunts=0;
  const endHunt=()=>{const h=hunt;if(!h)return;clearTimeout(h.timer);hunt=null;h.queue.forEach(send)};
  const stopHunt=()=>{
   const h=hunt;if(!h||h.ending)return;
   w.postMessage({type:'cancel',id:h.id});h.ending=true;
   // One part of a long length can take a minute on a phone, and the worker can't hear anything until it's done. So start a new worker, which
   // has everything stored already. Only that part is lost.
   h.timer=setTimeout(()=>{const ms=performance.now()-h.began;w.terminate();w=null;if(!shut)wake();if(hunt!==h)return;endHunt();h.tell({type:'stopped',id:h.id,ms})},1000)
  };
  const search=(entry,tell)=>{
   stopHunt();awake();
   const id='search-'+ ++hunts,{done,way,engine}=entry.search||{},begin=()=>{
    if(mine.over)return tell({type:'stopped',id,ms:0});
    if(!w)return tell({type:'error',id,reason:'engine',ms:0});
    hunt={id,tell,queue:[],began:performance.now()};w.postMessage({type:'search',id,cube:entry.cube,best:entry.best.entered,excluded:entry.excluded,done,way,engine})
   },mine={over:false};
   // The last one may still be stopping.
   const wait=()=>hunt?setTimeout(wait,30):begin();
   setTimeout(wait);
   return {stop:()=>{if(hunt?.id===id)stopHunt();else mine.over=true}}
  };
  // However it stops, and whichever screen is showing, what the player typed is kept and they can try again.
  const fail=()=>{const h=hunt;if(h){clearTimeout(h.timer);hunt=null;h.tell(h.ending?{type:'stopped',id:h.id,ms:performance.now()-h.began}:{type:'error',id:h.id,reason:'engine',ms:0})}w?.terminate();w=null;ready=false;broken=true;share=0;count++;job?.no();job=null;if(view==='wait')show();else{const n=host.querySelector('#cs-load');if(n)n.textContent=loading()}};
  const wake=()=>{broken=short=ready=false;share=0;try{w=new Worker(worker)}catch{return fail()}w.onmessage=({data:m})=>{
   if(hunt&&m.id===hunt.id){const h=hunt;if(['proven','stopped','error'].includes(m.type))endHunt();return h.tell(m)}
   if(m.type==='loading'){share=Math.min(99,Math.round(100*m.bytes/m.total));const n=host.querySelector('#cs-load');if(n)n.textContent=loading();return}
   if(m.type==='ready'){ready=true;short=m.coverage!=='exact';if(view==='wait')show();else host.querySelector('#cs-load')?.remove();return}
   if(job&&m.id===job.id&&m.type!=='progress'){const {ok,no}=job;job=null;return m.type==='answer'?ok(m):no()}
   if(m.id!==count||view!=='wait')return;
   if(m.type==='progress'){excluded=m.excluded;const n=host.querySelector('#cs-far');if(n)n.textContent=far()}
   if(m.type==='answer'){answer=from&&manner==='fewest'?better(m):m;
    // A shorter answer, or a proof, is worth keeping with the cube.
    if(from&&manner==='fewest')root.CubeLibrary.add({cube:from.cube,best:{entered:answer.entered,moves:answer.moves,hold:answer.hold},excluded:answer.excluded});short=m.coverage!=='exact';plainAnswer??=answer;view='answer';show()}
   if(m.type==='error'){view='type';face='F';spot=-1;again=true;show('Something went wrong. Please check the colours and try again.')}
  };w.onerror=e=>{e.preventDefault();fail()};send({type:'load'})};
  const loading=()=>broken?'The solver hasn’t loaded. Carry on, and you can try it again at the end.':ready?'':share?`Getting the solver: ${share}%`:'Getting the solver…';
  const far=()=>excluded>10?`Nothing of ${excluded} moves or fewer.`:'';
  const entered=()=>typed.filter((c,i)=>i%9!==4&&c!=='?').length;
  const full=f=>squares.every(i=>typed[at(f,i)]!=='?'),unfinished=()=>[...sides].find(f=>!full(f)),fits=()=>CubeComplete.fits(typed.join(''),face);
  // What to do next, given everything typed so far.
  const move=()=>{
   const left=unfinished();
   if(left){if(face!==left||spot<0){face=left}spot=squares.find(i=>typed[at(face,i)]==='?');return show()}
   const r=fits();
   if(!r.count){view='type';face='F';spot=-1;again=true;return show('A real cube can’t have these colours. Check each side and tap any square that’s wrong.')}
   send({type:'guess',depth,cubes:r.cubes.slice(0,12).map(toGame)});
   if(r.count>1){view='ask';face=F[r.ask/9|0];spot=r.ask%9;return show()}
   view='check';answer=null;show()
  };
  // Takes back the last single square, and asks for it again.
  const undo=()=>{const [f,i]=extras.pop();typed[at(f,i)]='?';view='ask';face=f;spot=i;move()};
  const recheck=()=>{again=true;view='type';face='F';spot=-1;extras=[];for(const f of'UD')for(const i of squares)typed[at(f,i)]='?';show('One of the four sides probably has a wrong colour. Check each one and tap any square that’s wrong.')};
  const put=colour=>{
   if(spot<0)return;typed[at(face,spot)]=colour;
   if(view==='ask'){
    // No cube has these four sides and this colour here, so keep the sides and ask for this square again.
    if(!fits().count){typed[at(face,spot)]='?';return show(`${cap(name[colour])} can’t go there with the sides you typed. Look at that square again.`,true)}
    extras.push([face,spot]);return move()
   }
   extras=[];
   // A corrected side changes what we needed to ask, so forget the top and bottom answers.
   for(const f of'UD')for(const i of squares)typed[at(f,i)]='?';
   if(again){spot=-1;return show()}
   const next=squares.find(i=>typed[at(face,i)]==='?');if(next!==undefined){spot=next;return show()}
   move()
  };
  const grid=(f,cube,pick)=>el('div',{className:'cs-grid',role:'group','aria-label':cap(part[f])},...Array.from({length:9},(_,i)=>{
   const c=cube[at(f,i)],b=el(pick?'button':'span',{className:'cs-sq'+(pick&&i===spot?' on':''),'aria-label':`${cap(part[f])}, row ${(i/3|0)+1}, column ${i%3+1}: ${name[c]||'empty'}`});
   if(!pick)b.setAttribute('role','img');b.style.background=hex[c]||'';if(c==='?')b.classList.add('none');if(pick){if(i===4)b.disabled=true;else{b.type='button';b.onclick=()=>pick(i)}if(i===spot)b.setAttribute('aria-current','true')}return b}));
  const colours=()=>el('div',{className:'cs-colours',role:'group','aria-label':'Colours'},...[...F].map(c=>{const b=el('button',{type:'button','aria-label':cap(name[c]),onclick:()=>put(c)},el('span',{textContent:cap(name[c])}));b.style.setProperty('--c',hex[c]);return b}));
  const button=(text,onclick,primary)=>el('button',{type:'button',className:'cs-btn'+(primary?' primary':''),textContent:text,onclick});
  const choice=(text,line,onclick,primary)=>{const b=button('',onclick,primary);b.append(el('b',{textContent:text}),el('small',{textContent:line}));return b};
  // Learn only needs the colours, so it never waits for the solver or downloads it.
  const lesson=(cube,entry)=>{stopHunt();teaching=false;start();show();teach({name:entry?.name,cube})};
  const ask=style=>{if(teaching)return lesson(typedCube);stopHunt();manner=style;excluded=0;view='wait';if(broken)return show();show();send({type:'solve',id:++count,cube:typedCube,depth,style})};
  const awake=()=>{if(teaching)return;if(!w)wake();here=true};
  // Each way to scan: its files, and what puts it on the page. They all take {language, onConfirm, onCancel} and return {close}.
  const scanners={faces:{files:['face-scan.js'],mount:(...a)=>FaceScan.mount(...a)},corners:{files:['tracker.js','corner.js'],mount:(...a)=>CubeScan.mount(...a)}};
  // The scanner fills the screen, so nothing else can be tapped while the camera is on. Back and Escape close it.
  // The 2×2 uses the same camera page. It brings its own check of the colours, and has no need of the big solver.
  const openScan=async(kind,small)=>{
   const mine=++visit;if(!small)awake();show('Getting the camera ready…');
   try{await load(...scanners[kind].files)}catch{if(mine===visit&&!shut)show('The scanner needs a connection the first time. You can type the colours instead.');return}
   if(shut||mine!==visit)return;
   const page=el('dialog',{className:'cs-scan','aria-label':'Scan my cube'});page.dataset.user='';document.body.append(page);
   const gone=()=>{scan=null;page.close();page.remove()};
   page.addEventListener('cancel',e=>{e.preventDefault();stopScan()});page.showModal();
   const live=scanners[kind].mount(page,{language:language(),...small&&{size:2,complete:small.complete},onCancel:()=>{gone();show()},
    onConfirm:cube=>{gone();if(small){show();return small.done(cube)}if(CubeComplete.fits(cube).count!==1)return show('Something went wrong. Please scan it again.');typed=[...fromGame(cube)];typedCube=cube;ask('fewest')}});
   scan={close:()=>{live.close();gone()}};
  };
  const stopScan=()=>{if(scan){scan.close();show()}};
  const openRace=async(entry=null,setUp=false)=>{
   const mine=++visit;let seq;if(!setUp)awake();if(shelf)stopShelf();from=entry;show(setUp?'Working out the turns…':'Getting the race ready…');
   if(entry){seq=await makes(entry);if(shut||mine!==visit)return;if(!seq){openShelf(entry.id);return tell(unkept?'Couldn’t save the turns to set it up. Your device may be out of space. Free some up, then try again.':'Couldn’t work out the turns to set it up. Please try again.')}}
   try{await load('race.js')}catch{if(mine===visit&&!shut){if(entry)openShelf(entry.id);show('The race needs a connection the first time.')}return}
   if(shut||mine!==visit)return;
   view='race';show();
   race=CubeRace.mount(host.querySelector('.cs-race'),{...racing,language:language(),depth,
    only:entry?{seq,result:setUp?null:r=>{const at=Date.now(),seen=!!root.CubeLibrary.get(entry.id)?.seen;return ()=>!!root.CubeLibrary.record(entry.id,{kind:'race',at,seen,...r})},seen:()=>root.CubeLibrary.seen(entry.id),setUp:setUp?()=>openShelf(entry.id):null}:undefined,solve:(cube,{depth})=>new Promise((ok,no)=>{
    dropJob();stopHunt();if(!w)wake();if(!w)return no();job={id:++count,ok,no};send({type:'solve',id:count,cube,depth,style:'fewest'})})})
  };
  const dropJob=()=>{if(job){send({type:'cancel',id:job.id});job=null}};
  const stopRace=()=>{race?.close();race=null;dropJob();if(view==='race')view='menu'};
  // My Scrambles. The library shows the list and asks for one of these; afterwards it opens again on the same cube.
  const shown=b=>b.entered.length;
  const better=m=>from.best&&shown(from.best)<m.moves.length?{...m,...from.best,proven:from.excluded>=shown(from.best)-1,excluded:Math.max(m.excluded,from.excluded),back:from.best.moves.filter(x=>x[0]==='B').length}:m;
  // The turns that make a saved cube from a solved one: its own scramble if it came with one. Otherwise some are worked out that don't give the
  // short solution away, and kept with the cube. After that they never change.
  // Only turns that were really kept are given out, or they'd be different next time.
  const making={};let unkept=false;
  const makes=entry=>{
   const good=list=>list&&CubeCheck.replay(CubeCheck.solved,list)===entry.cube?list:null,kept=()=>{const e=root.CubeLibrary.get(entry.id);return good(e?.scramble?.split(' '))||good(e?.setup?.split(' '))},ready=kept();
   if(ready)return Promise.resolve(ready);
   // Asked twice at once, say from the list and then from its button, both get the same turns.
   if(making[entry.id])return making[entry.id];
   let maker;
   const made=new Promise((done,no)=>{
    maker=new Worker(worker.replace('worker.js','setup.js'));maker.onerror=e=>{e.preventDefault();no(e)};maker.onmessage=({data})=>done(good(data.setup));
    maker.postMessage({cube:entry.cube,best:entry.best.entered})
   }).then(list=>{
    unkept=!!list&&!root.CubeLibrary.prepared(entry.id,list.join(' '))&&root.CubeLibrary.lastError==='storage';
    // Another tab may have got there first, and then its turns are the ones.
    return kept()
   }).catch(()=>{unkept=false;return null}).finally(()=>{maker?.terminate();delete making[entry.id]});
   return making[entry.id]=made
  };
  const stopShelf=()=>{shelf?.close();shelf=null;stopHunt();if(view==='shelf')view='menu'};
  // Saved routes, and any that came in with a backup, are replayed before they're used.
  const sound=e=>!!e.best&&CubeCheck.solves(e.cube,e.best.entered)&&CubeCheck.solves(held(e.cube,e.best.hold),e.best.moves);
  // A message above the saved cubes. `show` would draw the page again without them. The next tap clears it.
  const tell=text=>{const n=host.querySelector('.cs-note');n.textContent=text;n.hidden=false;n.scrollIntoView({block:'nearest'});host.querySelector('.cs-shelf').addEventListener('click',()=>{n.hidden=true},{capture:true,once:true})};
  // `as` says where it was opened from: {home}, or {two} for the 2×2's own menu. {master} is Move Master, and `puzzle` is what to begin with.
  const openShelf=(id,enterMoves=false,as)=>{
   if(as)shelfAs=as;
   visit++;stopRace();stopShelf();start();view='shelf';show();
   if(two&&!shelfAs.master)small||needSmall().then(()=>shelf?.ready()).catch(()=>{});
   const pocketed=e=>e.kind==='2x2';
   shelf=root.CubeLibrary.mount(host.querySelector('.cs-shelf'),{language:language()==='en'?'en-GB':language(),art,more,open:id,enterMoves,prepare:e=>sound(e)?makes(e):Promise.resolve(null),search,
    enter:puzzle=>{stopShelf();if(puzzle==='pyraminx'&&pyra)return pyra.enter();if(puzzle==='2x2'&&two)return openTwo();start();show()},
    // My Scrambles reached from Move Master goes back there.
    ...shelfAs.master?{saved:()=>openShelf(undefined,false,{home:true,master:false,puzzle:'3x3'})}:{},
    master:shelfAs.master,puzzle:as?.puzzle,...two?{small:()=>small}:{},...pyra&&!shelfAs.master?{pyra:pyra.shelf}:{},...timer?{timer:(e,list)=>{stopShelf();timer(e,list)}}:{},...raceSaved?{raceSaved:(e,list)=>{stopShelf();raceSaved(e,list)}}:{},
    onClose:()=>{stopShelf();if(shelfAs.master===false)return openShelf(undefined,false,{home:true,master:true});if(shelfAs.home&&home)return home();if(shelfAs.two)return openTwo();show()},
    competition,...speed?{speed:(e,way,compete)=>{stopShelf();speed(e,way,compete)}}:{},taught,...teach?{teach:e=>{stopShelf();if(e.kind==='pyraminx')pyra.teach(e);else if(pocketed(e))two.teach({cube:e.cube,name:e.name});else lesson(e.cube,e)}}:{},
    solve:e=>{stopShelf();if(e.kind==='pyraminx')return pyra.solve(e);if(pocketed(e))return openTwo().then(()=>pocket?.open(e));start();from=sound(e)?e:{...e,best:null};typed=[...fromGame(e.cube)];typedCube=e.cube;awake();ask('fewest')},
    ...own?{play:e=>e.kind==='pyraminx'?(stopShelf(),pyra.play(e)):pocketed(e)?small.answer(e.cube).catch(()=>[]).then(moves=>{if(view!=='shelf'||shut)return;stopShelf();own({...e,moves},{mine:m=>small.keep(e.id,{mine:m,part:null}),part:p=>small.keep(e.id,{part:p}),play:r=>small.play(e.id,r)})}):
     sound(e)?(stopShelf(),own(e,{mine:m=>root.CubeLibrary.keepMine(e.id,m)&&root.CubeLibrary.keepPart(e.id,null),part:p=>root.CubeLibrary.keepPart(e.id,p)})):unsound()}:{},
    ...Object.fromEntries(Object.entries({race:e=>openRace(e),setUp:e=>openRace(e,true)}).map(([k,go])=>[k,e=>sound(e)?go(e):unsound()]))})
  };
  const unsound=()=>tell('Something went wrong with this cube. Solve it again first.');
  // The saved 2×2 cubes.
  let small=null;const needSmall=()=>import('./two/shelf.mjs').then(m=>{small??=m.shelf(localStorage)});
  const keep=()=>{
   shelfAs={puzzle:'3x3'};
   const {entered,moves,hold}=plainAnswer,id=root.CubeLibrary.add({cube:typedCube,best:{entered,moves,hold},excluded:plainAnswer.excluded});
   // Someone who has already watched the answer can't un-see it by saving afterwards.
   if(id&&(watched||taught?.(typedCube)))root.CubeLibrary.seen(id);
   if(id)openShelf(id);else show('Your cube couldn’t be saved. This device may be out of space.')
  };
  const camera=()=>!!root.navigator?.mediaDevices?.getUserMedia;
  const many=n=>`${n} move${n===1?'':'s'}`;
  // Which cube it's for. The 2×2 keeps its own place, so a half-typed cube of either size is still there after looking at the other.
  let pocket,coming=null,wanted=0;const pocketHost=el('div',{className:'cs-two'});
  const chooser=()=>el('div',{className:'cs-size',role:'group','aria-label':'Which cube?'},...[['3×3',false],['2×2',true]].map(([text,small])=>
   el('button',{type:'button',textContent:text,'aria-pressed':String((view==='two')===small),onclick:()=>{if(small?view!=='two':view==='two'||coming){if(small)openTwo();else{visit++;view='menu';show()}}}})));
  const openTwo=async()=>{
   // Tapped again while it's still on its way.
   if(coming&&wanted===visit)return;
   const mine=wanted=++visit;
   if(!pocket){
    show('Getting the 2×2 ready…');
    coming??=Promise.all([import('./two/pocket.mjs'),needSmall()]).then(([{mount}])=>{if(shut)return;const was=view;view='two';try{pocket=mount(pocketHost,{hex,name,el,button,choice,cap,sure,chooser,store:()=>small,saved:id=>openShelf(id,false,{two:true,puzzle:'2x2'}),scan:camera()?small=>openScan('faces',small):null,...two})}finally{view=was}}).finally(()=>{coming=null});
    try{await coming}catch{if(!shut&&mine===visit)show('The 2×2 needs a connection the first time.');return}
   }
   if(shut||mine!==visit||!pocket)return;
   view='two';pocket.show();show()
  };
  const screens={
   two:()=>[pocketHost],
   type:()=>[el('div',{className:'cs-steps'},...[...sides].map((f,i)=>{const b=el('button',{type:'button',className:face===f?'on':'',textContent:full(f)?'✓':i+1,'aria-label':`Side ${i+1}, ${name[f]}`,disabled:!full(f)&&f!==face&&f!==unfinished()&&!again,onclick:()=>{face=f;spot=squares.find(i=>typed[at(f,i)]==='?')??-1;show()}});b.style.setProperty('--c',hex[f]);return b})),
    el('p',{className:'cs-hold',textContent:hold[face]}),grid(face,typed,i=>{spot=i;show()}),
    el('p',{className:'cs-tip',textContent:spot<0?'Tap a square to change it.':'Tap the colour of the outlined square.'}),colours(),
    unfinished()?!again&&full(face)?button('Carry on with side '+(sides.indexOf(unfinished())+1),move,true):null:again?button('Check again',()=>{again=false;move()},true):null],
   ask:doubt=>[el('p',{className:'cs-hold',textContent:hold[face]}),grid(face,typed,()=>{}),el('p',{className:'cs-tip',textContent:'Just this one square. What colour is it?'}),colours(),extras.length?button('Back one square',undo):null,doubt?button('It really is that colour. Check the sides',recheck):null],
   check:()=>{const cube=fits().cubes[0];return [el('p',{className:'cs-hold',textContent:'Does your cube look like this? Check every square.'}),
    el('div',{className:'cs-pair'},...[...'UD'].map(f=>el('figure',{},grid(f,cube),el('figcaption',{textContent:`${cap(part[f])}, with ${name[f==='U'?'B':'F']} at the top edge`})))),
    button('Yes, it matches',()=>{typedCube=toGame(cube);ask('fewest')},true),
    extras.length?button('Change my last square',undo):null,
    button('No, something’s different',recheck)]},
   menu:()=>[two&&!teaching?chooser():null,el('div',{className:'cs-menu'},el('h3',{textContent:teaching?'Put your cube in':'Solve my cube'}),el('p',{textContent:teaching?'I need to see it once. Then I’ll help you solve it, a few turns at a time.':'Got a mixed-up cube? I’ll show you how to solve it.'}),
     ...camera()?[choice('Scan each face','Hold the cube and show one face at a time.',()=>openScan('faces'),true),choice('Scan two views','Rest it on a plain surface in good light. Turn it once.',()=>openScan('corners'))]:[],
     choice('Type in the colours','No camera needed.',()=>{visit++;awake();view='type';show()},!camera()),
     root.CubeLibrary&&!teaching?choice('Type or paste moves','Got a scramble written down? Put it in here.',()=>openShelf(undefined,true,{puzzle:'3x3'})):null),
    ...teaching?[button('Back to Learn',()=>{teaching=false;start();show();teach()})]:[
    el('div',{className:'cs-menu'},el('h3',{textContent:'Race the computer'}),el('p',{textContent:'Mix up a solved cube, then try to beat the computer’s time.'}),button('Race',()=>openRace())),
    here?null:el('p',{className:'cs-tip',textContent:'The first one you choose starts a 30 MB download. After that it works offline.'}),
    root.CubeLibrary?el('div',{className:'cs-menu'},el('h3',{textContent:'My Scrambles'}),el('p',{textContent:'Cubes you’ve saved, and record scrambles to match.'}),button('Open',()=>openShelf(undefined,false,{puzzle:'3x3'}))):null]],
   race:()=>[el('div',{className:'cs-race'}),button(from?'Back to My Scrambles':'Back to My Cube',()=>{if(from)return openShelf(from.id);stopRace();show()})],
   shelf:()=>[el('div',{className:'cs-shelf'})],
   wait:()=>broken?[el('p',{className:'cs-hold',role:'status',textContent:'The solver couldn’t load. Check your connection. Your cube is still here.'}),button('Try again',()=>{wake();ask(manner)},true)]:[el('p',{className:'cs-hold',role:'status',textContent:ready?'Finding the best solution…':'Nearly there. The solver is still downloading.'}),el('p',{id:'cs-far',className:'cs-tip',textContent:far()})],
   answer:()=>{
    const n=answer.moves.length,gentle=answer!==plainAnswer,extra=n-plainAnswer.moves.length;
    if(!n)return [el('h3',{textContent:'It’s already solved!'}),button('Solve another cube',()=>{start();show()},true)];
    const line=gentle?extra?`${many(extra)} longer than the first answer.`:'Just as short as the first answer.':answer.proven?'This is the shortest possible.':answer.excluded>10?`There’s no solution of ${answer.excluded} moves or fewer.`:short?'The full solver didn’t finish downloading, so there may be a shorter one.':'There may be a shorter one.';
    const turns=answer.back?`${answer.back} back turn${answer.back===1?'':'s'}`:'No back turns';
    return [el('h3',{textContent:many(n)}),el('p',{className:'cs-proof',textContent:line}),el('p',{className:'cs-tip',textContent:turns+(gentle&&answer.back?'. That’s the fewest I could find.':'.')}),el('p',{className:'cs-hold',textContent:'Hold your cube with white on top and green facing you.'}),
     button('Show me the turns',()=>{watched=true;root.cubeSeen?.(typedCube);if(from)root.CubeLibrary.seen?.(from.id);play({cube:look(typedCube,green),moves:[...turnTo(answer.hold),...answer.moves],title:many(n),done:()=>{const e=from;start();from=e;view='done';show()}})},true),
     teach?button('Teach me to solve it',()=>lesson(typedCube,from)):null,
     short&&!answer.proven?button('Look for a shorter one',()=>{plainAnswer=null;ask('fewest')}):null,
     gentle?button('Back to the first answer',()=>{answer=plainAnswer;show()}):answer.back?button('Avoid back turns',()=>ask('noBack')):null,
     root.CubeLibrary&&!from?button('Save this cube',keep):null,
     from?button('Back to My Scrambles',()=>openShelf(from.id)):button('Solve another cube',()=>{start();show()})]},
   done:()=>[el('h3',{textContent:'🎉 Solved!'}),from?button('Back to My Scrambles',()=>openShelf(from.id),true):button('Solve another cube',()=>{start();show()},true)]
  };
  const show=(note,doubt)=>{const keep=document.activeElement?.id;host.classList.toggle('cs-bare',view==='race'||view==='shelf');host.replaceChildren(el('p',{className:'cs-note',role:'alert',hidden:!note,textContent:note||''}),...screens[view](doubt).filter(Boolean),...['type','ask','check'].includes(view)?[button(entered()?'Start again':'Back',()=>{const go=()=>{start();show()};if(entered()<9)go();else sure('Clear this cube?','You’ll need to put the colours in again.','Clear it',go)})]:[],...((w||broken)&&!ready&&!['wait','two'].includes(view)||w&&!ready&&view==='wait'?[el('p',{id:'cs-load',className:'cs-tip',role:'status',textContent:loading()})]:[]));if(keep)host.querySelector('#'+keep)?.focus();onView?.(view)};
  start();
  // Already downloaded, or inside the Android app: there is no download to mention.
  (async()=>{here=!!root.CubeAndroid;try{here||=(await(await caches.open('gwil-cube-solver')).keys()).length>0}catch{}if(!shut&&view==='menu')show()})();
  // Busy means there is something the player would be sorry to lose.
  return {busy:()=>entered()>0||!!pocket?.busy(),open:openShelf,
   // The new Home opens one part directly: 'solve', 'race' or 'saved', and may bring a cube to solve. Colours that are half typed are only
   // cleared after asking.
   go:async(name,small,cube,open)=>{
    // Until the 2×2 is ready, a 3×3's answer mustn't show in its place.
    if(name==='saved'||name==='master'){
     // Both sizes are on the page from the start.
     if(two&&name==='saved'){const mine=++visit;await needSmall().catch(()=>{});if(shut||mine!==visit)return}
     const as={home:true,...name==='master'?{master:true}:{puzzle:typeof small==='string'?small:small?'2x2':'3x3'}},begin=()=>{pocket?.clear();openShelf(open,false,as)};
     if(entered()&&typed.join('')!==brought?.colours||pocket?.loses())sure('Clear this cube?','You’ll need to put the colours in again.','Clear it',begin);else begin();
     return
    }
    if(small){host.style.visibility='hidden';try{await openTwo();if(view==='two')pocket?.go(name,cube)}finally{host.style.visibility=''}return}
    if(view==='two'||coming){visit++;view='menu'}
    if(name==='race')return openRace();
    show();if(!cube)return;
    // Home still has a cube it brought, so nothing is lost by moving on from it. The same one again is already here,
    // unless its answer has been put away for the 2×2, a race or the saved cubes. Then it's solved again.
    const kept=typed.join('')===brought?.colours;if(kept&&cube===brought.cube&&name==='solve'&&view!=='menu')return;
    const begin=()=>{start();typed=[...fromGame(cube)];typedCube=cube;brought={cube,colours:typed.join('')};awake();ask('fewest')};
    if(entered()&&!kept)sure('Clear this cube?','You’ll need to put the colours in again.','Clear it',begin);else begin()
   },
   // Learn asks for a cube this way. Anything already typed is kept.
   teach:(on,small)=>{if(small){teaching=false;return openTwo().then(()=>pocket?.teach(on))}pocket?.teach(false);if(teaching===on)return;teaching=on;if(on&&view==='two'){visit++;view='menu'}if(on&&!['menu','type','ask','check'].includes(view)){stopRace();stopShelf();start()}show()},
   leave:()=>{visit++;pocket?.leave();const open=['race','shelf'].includes(view);stopRace();stopShelf();if(open)from=null;if(open||view==='menu')show()},close:()=>{shut=true;pocket?.close();small?.close();clearTimeout(hunt?.timer);scan?.close();stopRace();stopShelf();w?.terminate()}}
 };
 root.CubeSolve=Object.freeze({mount,held})
})(globalThis);

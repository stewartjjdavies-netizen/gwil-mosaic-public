'use strict';
/* My Cube: scan a real cube or type it in and follow its solution, or race the solver.
   CubeSolve.mount(element, {play, colours, load, language}) puts it on the page. Needs cube-check.js, solver/complete.js, enter.js and library.js.
   play({cube, moves, title, done}) shows the turns on the game's own moving cube.
   race holds what Race borrows: paint(canvas, cube, move, progress, view) draws the game's cube and click() is its sound.
   sure(title,detail,action,go) asks before anything is thrown away, and calls go if they agree.
   teach({name,cube}) opens Learn on that cube. teach() goes back there. taught(cube) says whether Learn has started helping with it.
   two={paint(canvas,cube),play} offers the 2×2 as well, and two/pocket.mjs runs it. Without it there's only the 3×3.
   load(...files) fetches a scanner's files or race.js the first time each is opened. language() is the game's.
   Putting one in, by camera, colours or moves, is enter.js's job. */
(root=>{
 const F='URFDLB',plain={U:'#ffffff',R:'#1465cf',F:'#db183b',D:'#ffdf21',L:'#18ae64',B:'#ff8314'};
 // The solver, the scanners and saved cubes call red the front. People see green in front everywhere, as in competitions and the rest of the
 // game. So while colours are being typed, F is green, and `toGame` changes the finished cube back.
 const name={U:'white',R:'red',F:'green',D:'yellow',L:'orange',B:'blue'},green={U:'U',F:'L'},toGame=c=>held(c,{U:'U',F:'R'}),fromGame=c=>held(c,green);
 const depth=15,at=(f,i)=>F.indexOf(f)*9+i;
 const build=(tag,props={},...kids)=>{const n=document.createElement(tag);for(const[k,v]of Object.entries(props))if(k in n)n[k]=v;else n.setAttribute(k,v);n.append(...kids.filter(x=>x!==null));return n};
 const cap=s=>s[0].toUpperCase()+s.slice(1);
 const style=`
.cs-note{background:#fff0c2;border-radius:12px;padding:10px 12px;margin:0 0 12px;font-weight:700}
.cs-hold{margin:0 0 14px;text-align:center;font-weight:700;min-height:2.8em}.cs-tip{margin:12px 0;text-align:center;font-size:15px}
.cs-btn{display:block;width:100%;min-height:50px;margin-top:12px;border:2px solid #182c49;border-radius:14px;background:#fff;box-shadow:0 3px #182c49}
.cs-btn b,.cs-btn small{display:block}.cs-btn small{margin-top:2px;font-size:14px;font-weight:500}.cs-btn.primary{background:#ffe354}.cs-btn:disabled{opacity:.45;cursor:default}
.cs-two-cube{display:block;width:min(72%,230px);height:auto;margin:0 auto}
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
 // Turns written with red in front, for a cube held with green there.
 const facing=list=>list.map(m=>({F:'R',R:'B',B:'L',L:'F'}[m[0]]||m[0])+m.slice(1));
 // Where the saved cubes were opened from, so their way back leads there again after a solve or a race.
 let shelfAs={};
 const mount=(host,{worker='solver/worker.js',play,onView,colours:tints,load,language=()=>'en',race:racing,teach,taught,two,pyra,fullSolve,shape,raceSaved,coached,speed,competition,sending,art,home,more,games,solveOne,replay,sure=(title,detail,action,go)=>go()}={})=>{
  // Everything said here goes through this, so it's in the player's language if learn-words.js has it.
  const say=text=>root.LearnWords?.find(text,language())??text,el=(tag,props={},...kids)=>build(tag,Object.fromEntries(Object.entries(props).map(([k,v])=>[k,typeof v==='string'&&(k==='textContent'||k==='aria-label')?say(v):v])),...kids);
  const hex=(h=>({...h,F:h.L,R:h.F,B:h.R,L:h.B}))({...plain,...tints});if(!document.getElementById('cs-style'))document.head.append(el('style',{id:'cs-style',textContent:style}));
  let view='idle',count=0,answer,excluded,ready=false,w,broken=false,short=false,manner='fewest',share=0,plainAnswer,watched=false,typedCube,shut=false,here=false,scan,race,job,visit=0,shelf,from=null,brought;
  let spoken=language();
  const start=()=>{typedCube=answer=plainAnswer=null;watched=false;from=null;view='idle'};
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
  // However it stops, and whichever screen is showing, the cube is kept and they can try again.
  const fail=()=>{const h=hunt;if(h){clearTimeout(h.timer);hunt=null;h.tell(h.ending?{type:'stopped',id:h.id,ms:performance.now()-h.began}:{type:'error',id:h.id,reason:'engine',ms:0})}w?.terminate();w=null;ready=false;broken=true;share=0;count++;job?.no();job=null;if(view==='wait')show();else{const n=host.querySelector('#cs-load');if(n)n.textContent=loading()}};
  const wake=()=>{broken=short=ready=false;share=0;try{w=new Worker(worker)}catch{return fail()}w.onmessage=({data:m})=>{
   if(hunt&&m.id===hunt.id){const h=hunt;if(['proven','stopped','error'].includes(m.type))endHunt();return h.tell(m)}
   if(m.type==='loading'){share=Math.min(99,Math.round(100*m.bytes/m.total));const n=host.querySelector('#cs-load');if(n)n.textContent=say(loading());return}
   if(m.type==='ready'){ready=true;short=m.coverage!=='exact';if(view==='wait')show();else host.querySelector('#cs-load')?.remove();return}
   if(job&&m.id===job.id&&m.type!=='progress'){const {ok,no}=job;job=null;return m.type==='answer'?ok(m):no()}
   if(m.id!==count||view!=='wait')return;
   if(m.type==='progress'){excluded=m.excluded;const n=host.querySelector('#cs-far');if(n)n.textContent=say(far())}
   if(m.type==='answer'){answer=from&&manner==='fewest'?better(m):m;
    // A shorter answer, or a proof, is worth keeping with the cube.
    if(from&&manner==='fewest')root.CubeLibrary.add({cube:from.cube,best:{entered:answer.entered,moves:answer.moves,hold:answer.hold},excluded:answer.excluded});short=m.coverage!=='exact';plainAnswer??=answer;view='answer';show()}
   if(m.type==='error')openEnter({purpose:'solve',puzzle:'3x3',start:undefined},'Something went wrong. Please put it in again.')
  };w.onerror=e=>{e.preventDefault();fail()};send({type:'load'})};
  const loading=()=>broken?'The solver hasn’t loaded. Carry on, and you can try it again at the end.':ready?'':share?`Getting the solver: ${share}%`:'Getting the solver…';
  const far=()=>excluded>10?`Nothing of ${excluded} moves or fewer.`:'';
  const button=(text,onclick,primary)=>el('button',{type:'button',className:'cs-btn'+(primary?' primary':''),textContent:text,onclick});
  // Learn only needs the colours, so it never waits for the solver or downloads it.
  const lesson=(cube,entry)=>{stopHunt();start();teach({name:entry?.name,cube})};
  const ask=style=>{stopHunt();manner=style;excluded=0;view='wait';if(broken)return show();show();send({type:'solve',id:++count,cube:typedCube,depth,style})};
  const awake=()=>{if(!w)wake();here=true};
  const openRace=async(entry=null,setUp=false)=>{
   const mine=++visit;let seq;if(!setUp)awake();stopShelf();from=entry;show(setUp?'Working out the turns…':'Getting the race ready…');
   if(entry){seq=await makes(entry);if(shut||mine!==visit)return;if(!seq){openShelf(entry.id);return tell(unkept?'Couldn’t save the turns to set it up. Your device may be out of space. Free some up, then try again.':'Couldn’t work out the turns to set it up. Please try again.')}}
   try{await load('race.js')}catch{if(mine===visit&&!shut){if(entry)openShelf(entry.id);show('The race needs a connection the first time.')}return}
   if(shut||mine!==visit)return;
   view='race';show();
   race=CubeRace.mount(host.querySelector('.cs-race'),{...racing,language:language(),depth,
    only:entry?{seq,result:setUp?null:r=>{const at=Date.now(),seen=!!root.CubeLibrary.get(entry.id)?.seen;return ()=>!!root.CubeLibrary.record(entry.id,{kind:'race',at,seen,...r})},seen:()=>root.CubeLibrary.seen(entry.id),setUp:setUp?()=>openShelf(entry.id):null}:undefined,solve:(cube,{depth})=>new Promise((ok,no)=>{
    dropJob();stopHunt();if(!w)wake();if(!w)return no();job={id:++count,ok,no};send({type:'solve',id:count,cube,depth,style:'fewest'})})})
  };
  const dropJob=()=>{if(job){send({type:'cancel',id:job.id});job=null}};
  const stopRace=()=>{race?.close();race=null;dropJob();if(view==='race')view='idle'};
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
  let form=null,times=null;const stopEnter=()=>{form?.close();form=null;times?.close();times=null};
  const stopShelf=()=>{stopEnter();shelf?.close();shelf=null;stopHunt();if(['shelf','enter','times','stats'].includes(view))view='idle'};
  // Saved routes, and any that came in with a backup, are replayed before they're used.
  const sound=e=>!!e?.best&&CubeCheck.solves(e.cube,e.best.entered)&&CubeCheck.solves(held(e.cube,e.best.hold),e.best.moves);
  // Turns for a cube that only has its colours, or null. A worker that won't start gets another go.
  const turnsFor=async cube=>await root.CubeLibrary.madeBy({cube})||root.CubeLibrary.madeBy({cube});
  // A saved cube that has only its colours, as some from before v111 do, gets turns and a first solution before it's used. Or null.
  const mending={},mend=e=>mending[e.id]??=(async()=>{
   const turns=(e.scramble||e.setup)?.split(' ')||await turnsFor(e.cube);if(turns)root.CubeLibrary.mended(e.id,{cube:e.cube,turns});
   const now=root.CubeLibrary.get(e.id);return sound(now)?now:null
  })().finally(()=>{delete mending[e.id]});
  const noTurns={en:'Couldn’t work out the turns to set it up. Please try again.',cy:'Methu cyfrifo’r troeon i’w osod. Rho gynnig arall arni.',es:'No se pudieron calcular los giros para prepararlo. Inténtalo otra vez.','zh-Hans':'无法算出打乱步骤，请再试一次。',ja:'準備の手順を計算できなかったよ。もう一度試してね。'};
  // Nothing opens, and nothing is said, if they've moved on by then.
  const usable=go=>e=>{
   if(sound(e))return go(e);
   const here=shelf,still=here.waiting();mend(e).then(now=>{if(shelf!==here||!still())return;if(now)go(now);else if(root.CubeLibrary.get(e.id))tell(noTurns[language()]||noTurns.en)})
  };
  // A message above the saved cubes. `show` would draw the page again without them. The next tap clears it.
  const tell=text=>{const n=host.querySelector('.cs-note');n.textContent=say(text);n.hidden=false;n.scrollIntoView({block:'nearest'});host.querySelector('.cs-shelf').addEventListener('click',()=>{n.hidden=true},{capture:true,once:true})};
  // `as` says how it was opened. {master} is Move Master, and `puzzle` is what to begin with.
  const openShelf=(id,_,as)=>{
   if(as)shelfAs=as;
   visit++;stopRace();stopShelf();start();view='shelf';show();
   if(two&&!shelfAs.master)small||needSmall().then(()=>shelf?.ready()).catch(()=>{});
   const pocketed=e=>e.kind==='2x2';
   shelf=root.CubeLibrary.mount(host.querySelector('.cs-shelf'),{language:language()==='en'?'en-GB':language(),art,more,open:id,prepare:e=>sound(e)?makes(e):mend(e).then(e=>e&&makes(e)),search,
    enter:puzzle=>openEnter({purpose:'save',puzzle,master:shelfAs.master,start:undefined}),
    // My Scrambles reached from Move Master goes back there.
    ...shelfAs.master?{saved:()=>openShelf(undefined,false,{home:true,master:false,puzzle:'3x3'})}:{},
    master:shelfAs.master,puzzle:as?.puzzle,shape,...two?{small:()=>small}:{},...pyra&&!shelfAs.master?{pyra:pyra.shelf}:{},...fullSolve?{fullSolve:(e,list)=>{stopShelf();fullSolve(e,list)}}:{},...raceSaved?{raceSaved:(e,list)=>{stopShelf();raceSaved(e,list)}}:{},
    onClose:()=>{stopShelf();if(shelfAs.master===false)return openShelf(undefined,false,{home:true,master:true});if(home)return home();another()},
    ...sending?{share:sending}:{},competition,
    // A time for this one, from any timer, and their solution to it, which the coach can learn from.
    addTime:e=>{const puzzle=e.kind||'3x3',id=e.id;openTimes({puzzle,only:{cube:e.cube,id},done:()=>openShelf(id,false,{...shelfAs,puzzle})})},
    solved:(e,turns,helped)=>{const puzzle=e.kind||'3x3';mixOf(puzzle,e.id).then(list=>{if(!list)return;if(!helped)coached?.(puzzle,list,turns);return root.SolveLog?.add({puzzle,cube:e.cube,scramble:list.join(' '),surface:'real',source:'typed',helped,taps:turns.map(m=>[m,0])})}).catch(console.error)},...speed?{speed:(e,way,compete)=>{stopShelf();speed(e,way,compete)}}:{},taught,...teach?{teach:e=>{stopShelf();teachOne(e.kind||'3x3',e.cube,e)}}:{},
    // A solution played over the saved puzzle's own page. A Pyraminx's is played by its own solver.
    watch:(e,list)=>{const title=say(many(list.length));if(e.kind==='pyraminx'){stopShelf();return pyra.solve(e)}if(pocketed(e))return two.play({cube:e.cube,moves:list,title});play({cube:look(e.cube,green),moves:facing(list),title})},
    solve:e=>{stopShelf();if(e.kind==='pyraminx')return pyra.solve(e);if(pocketed(e))return openTwo(p=>p.open(e));start();from=sound(e)?e:{...e,best:null};typedCube=e.cube;awake();ask('fewest')},
    ...Object.fromEntries(Object.entries({race:e=>openRace(e),setUp:e=>openRace(e,true)}).map(([k,go])=>[k,usable(go)]))})
  };
  // The saved 2×2 cubes.
  let small=null;const needSmall=()=>import('./two/shelf.mjs').then(m=>{small??=m.shelf(localStorage)});
  const keep=()=>{
   shelfAs={home:true,puzzle:'3x3'};
   const {entered,moves,hold}=plainAnswer,id=root.CubeLibrary.add({cube:typedCube,best:{entered,moves,hold},excluded:plainAnswer.excluded,mine:true});
   // Someone who has already watched the answer can't un-see it by saving afterwards.
   if(id&&(watched||taught?.(typedCube)))root.CubeLibrary.seen(id);
   if(id)openShelf(id);else show('Your cube couldn’t be saved. This device may be out of space.')
  };
  const camera=()=>!!root.navigator?.mediaDevices?.getUserMedia;
  const another=()=>openEnter({purpose:'solve',puzzle:'3x3',start:undefined});
  const many=n=>`${n} move${n===1?'':'s'}`;
  // Putting one in is a page of its own for all three puzzles, in enter.js. `as` says what it's for, which puzzle to begin with, and where it goes back to.
  let enterAs={purpose:'solve',puzzle:'3x3'};
  // The colours of a half-typed cube. A Pyraminx's are with its own save.
  const typed=puzzle=>{const key='cubeQuest.entry.'+puzzle+'.v1';return {get(){try{return localStorage.getItem(key)}catch{return null}},set(v){try{if(v)localStorage.setItem(key,v);else localStorage.removeItem(key);return true}catch{return false}}}};
  const shelfOf=puzzle=>puzzle==='2x2'?small:pyra.shelf();
  // Saves one that's been put in, and says which it is.
  const addOne=async(puzzle,v)=>{
   if(puzzle==='2x2')return small.add(v.cube,v.scramble);if(puzzle==='pyraminx'){const at=pyra.shelf(),mix=()=>at.mixFor(v.cube);return at.add(v.cube,v.scramble||await mix().catch(mix))}
   // Saved whatever happens. Without its turns it gets them when it's opened.
   const turns=v.text?null:await turnsFor(v.cube),id=root.CubeLibrary.put({cube:v.cube,text:v.text,...turns&&{turns}});if(id&&taught?.(v.cube))root.CubeLibrary.seen(id);return id
  };
  // A starter is an existing, deletable entry, not a made-up time or a hidden replacement.
  const starterFor=puzzle=>{
   const e=root.CubeStarters?.pick(puzzle);if(!e)return null;
   return {label:root.CubeStarters.label(puzzle,e.cube,language()),open:()=>openShelf(e.id,false,{home:true,puzzle})};
  };
  // My Stats, in my-stats.js.
  let statsAs={};
  const openStats=async as=>{
   const mine=++visit;stopRace();stopShelf();start();statsAs={puzzle:'3x3',...as,language:language()};view='stats';show();
   await load('replay.js','my-stats.js').catch(()=>{});if(shut||mine!==visit||view!=='stats')return;
   if(!root.MyStats)return show('This needs a connection the first time.');
   times=root.MyStats.mount(host.querySelector('.cs-times'),{language:language(),more,puzzle:statsAs.puzzle,pyraminx:!!pyra,pick:puzzle=>{statsAs.puzzle=puzzle;root.CubeLibrary.look?.(puzzle);shape?.(puzzle)},back:()=>{stopShelf();if(home)home();else another()},
    starter:starterFor,replay,art,times:(puzzle,way)=>openTimes({puzzle,way,done:()=>openStats({puzzle:timesAs.puzzle})}),solve:puzzle=>solveOne?.(puzzle),games:()=>games?.()})
  };
  // My Times, in my-times.js. {resume} goes back to the time they were adding, once they've put its cube in.
  let timesAs={};
  const whole=(puzzle,id)=>puzzle==='3x3'?root.CubeLibrary.get(id):shelfOf(puzzle).list().find(e=>e.id===id),at=(puzzle,id)=>(puzzle==='3x3'?root.CubeLibrary.list():shelfOf(puzzle).list())?.find(e=>root.ScrambleNames.id(puzzle,e.cube)===id);
  const mixOf=async(puzzle,id)=>puzzle==='3x3'?root.CubeLibrary.path(id):whole(puzzle,id).scramble?.split(' ')||shelfOf(puzzle).prepare(id),inGame=list=>list.map(m=>m.replace(/[FRBL]/,f=>({F:'L',R:'F',B:'R',L:'B'})[f]));
  const backwards=list=>[...list].reverse().map(m=>m.endsWith('2')?m:m.endsWith("'")?m.slice(0,-1):m+"'");
  const openTimes=async as=>{
   const mine=++visit;stopRace();stopShelf();start();timesAs={puzzle:'3x3',...as?.resume?timesAs:{},...as,resume:!!as?.resume,language:language()};view='times';show();
   await Promise.all([two&&needSmall().catch(()=>{}),load('my-times.js')]).catch(()=>{});if(shut||mine!==visit||view!=='times')return;
   if(!root.MyTimes)return show('This needs a connection the first time.');
   times=root.MyTimes.mount(host.querySelector('.cs-times'),{counts:true,language:language(),art,more,sure,puzzle:timesAs.puzzle,way:timesAs.way,resume:timesAs.resume,only:timesAs.only,pyraminx:!!pyra,starter:starterFor,
    pick:puzzle=>{timesAs.puzzle=puzzle;root.CubeLibrary.look?.(puzzle);shape?.(puzzle)},back:()=>{stopShelf();if(timesAs.done)timesAs.done();else if(home)home();else another()},
    enter:(puzzle,got)=>openEnter({purpose:'time',puzzle,got,start:undefined}),
    saved:puzzle=>(puzzle==='3x3'?root.CubeLibrary.list()||[]:shelfOf(puzzle).list()).filter(e=>!e.auto||e.fav||e.attempts?.length||e.real?.length).sort((a,b)=>b.date-a.date),
    // What they turned, from a cube that's the way it was before they began.
    backwards:(puzzle,text)=>{
     const r=root.CubeLibrary.readSolution(puzzle,text);if(r.error)return r;if(!r.turns.length)return {error:'stillSolved'};
     const back=backwards(r.turns).join(' '),v=puzzle==='3x3'?root.CubeLibrary.read(back):readSmall(puzzle,back);return v.error?{error:v.error==='limit'?'mineLong':v.error}:{cube:v.cube,turns:r.turns,back}
    },
    // What they turned, on a cube that's known. `cube` is how it is afterwards.
    tried:(puzzle,cube,text)=>{
     const r=root.CubeLibrary.readSolution(puzzle,text);if(r.error)return r;const end=puzzle==='3x3'?CubeCheck.replay(cube,inGame(r.turns)):shelfOf(puzzle).after(cube,r.turns),n=puzzle==='2x2'?4:9;
     return {turns:r.turns,cube:end,solved:r.turns.length>0&&end.match(RegExp('.{'+n+'}','g')).every(s=>s===s[0].repeat(n))}
    },
    // Puts it in My Scrambles, and gives back the turns that make it. Their own solution backwards would give the answer away, so that's only used
    // if the one that's saved is held another way, as then no other turns go with theirs.
    keep:async(puzzle,v)=>{
     const id=v.id||await addOne(puzzle,v);if(!id)throw Error('storage');const e=whole(puzzle,id),same=e.cube===v.cube,list=await mixOf(puzzle,id);
     if(v.turns&&same&&!e.mine){const own={turns:puzzle==='3x3'?inGame(v.turns):v.turns,at:Date.now(),helped:false};if(puzzle==='3x3')root.CubeLibrary.keepMine(id,own);else shelfOf(puzzle).keep(id,{mine:own})}
     const turns=same||!v.turns?list?.join(' '):v.back;if(!turns)throw Error('turns');return turns
    },
    coached,
    // The same time, in the cube's own list. Taking one away takes the one that took as long.
    time:(puzzle,id,ms,when)=>{const e=at(puzzle,id);if(!e)return;if(puzzle==='3x3')root.CubeLibrary.keepReal({cube:e.cube,best:e.best?.entered||[],ms,auto:e.auto,at:when});else shelfOf(puzzle).time(e.id,ms,when)},
    // Takes away the one that says it was done at that very moment. Without one, nothing's taken away: another that's nearly the same is somebody's other solve.
    untime:(puzzle,id,ms,way,when)=>{
     const e=at(puzzle,id),v=e&&(way==='real'?e.real:e.attempts||e.screen)?.find(v=>v.ms===ms&&v.at===when);if(!v)return;
     const gone=way==='real'?{real:v.at}:{play:puzzle==='3x3'?v.id:v.at};if(puzzle==='3x3')root.CubeLibrary.take(e.id,gone);else shelfOf(puzzle).take(e.id,gone)}
   })
  };
  const openEnter=(as={},note)=>{
   enterAs={...enterAs,sent:undefined,...as,language:language()};visit++;stopRace();stopShelf();start();view='enter';show();const {purpose}=enterAs,{got}=enterAs,done={'3x3':cube=>{start();typedCube=cube;awake();ask('fewest')},'2x2':cube=>openTwo(p=>p.solve(cube)),pyraminx:cube=>pyra.solved(cube)};
   if(two)needSmall().catch(()=>{});
   form=root.CubeEnter.mount(host.querySelector('.cs-enter'),{purpose,note,puzzle:enterAs.puzzle,start:enterAs.start,sent:enterAs.sent,language:language(),art,more,sure,toGame,pyraminx:!!pyra,
    hex:{'3x3':hex,'2x2':hex,pyraminx:{G:hex.F,R:hex.R,B:hex.B,Y:hex.D}},
    files:async puzzle=>puzzle==='2x2'?(await needSmall(),{finish:(await import('./two/pocket.mjs')).finish}):puzzle==='pyraminx'?{P:await root.PyraminxLessons.load()}:{fits:root.CubeComplete.fits},
    // The camera pages are face-scan.js and pyraminx/scan.mjs. A 3×3 comes back with the game's letters, and the other two as they are.
    ...camera()?{scanner:async puzzle=>{await load('face-scan.js');return (box,o)=>root.PuzzleScan.mount(box,{puzzle,language:language(),...o,onConfirm:cube=>o.onConfirm(puzzle==='3x3'?fromGame(cube):cube)})}}:{},
    // The big solver starts loading while they're still putting it in. Only a 3×3 that's wanted solved has any use for it.
    begin:puzzle=>{if(purpose==='solve'&&puzzle==='3x3')awake()},heavy:()=>purpose==='solve'&&!here,guess:cubes=>{if(w)send({type:'guess',depth,cubes:cubes.slice(0,12).map(toGame)})},
    pick:puzzle=>{enterAs.puzzle=puzzle;root.CubeLibrary.look?.(puzzle);shape?.(puzzle)},stored:puzzle=>puzzle==='pyraminx'?pyra?.draft:typed(puzzle),mixed:puzzle=>puzzle==='pyraminx'&&purpose==='solve'&&pyra.mixed?.(),
    read:(puzzle,text)=>puzzle==='3x3'?root.CubeLibrary.read(text):readSmall(puzzle,text),
    find:(puzzle,cube)=>puzzle==='3x3'?root.CubeLibrary.find(cube):shelfOf(puzzle).list().find(e=>root.ScrambleNames.same(puzzle,e.cube,cube)),
    add:addOne,
    saved:(puzzle,id)=>openShelf(id,false,{home:true,puzzle}),
    done:({puzzle,cube,...typed})=>{stopEnter();view='idle';if(purpose==='time'){got({cube,...typed});return openTimes({resume:true})}if(purpose==='teach')return teachOne(puzzle,cube);done[puzzle](cube)},
    back:()=>{const {purpose,puzzle,master}=enterAs;stopEnter();view='idle';if(purpose==='teach')return teach();if(purpose==='time')return openTimes({resume:true});if(purpose==='save')return openShelf(undefined,false,{home:true,master,puzzle});if(home)home();else openEnter({purpose:'solve',start:undefined})}
   })
  };
  const teachOne=(puzzle,cube,row)=>puzzle==='pyraminx'?pyra.teach({cube}):puzzle==='2x2'?two.teach({cube,name:row?.name}):lesson(cube,row);
  // The turns of a 2×2 or a Pyraminx, each with a space after it. On a Pyraminx the small letters are its points.
  const readSmall=(puzzle,text)=>{
   const pyr=puzzle==='pyraminx',list=text.trim().replace(/[‘’′]/g,"'").split(/\s+/);// As many as one that's saved can have, so any that can be sent can be opened as well.
   if(text.length>4096||list.length>(pyr?80:1000)||list.join(' ').length>2000)return {error:'limit'};
   const bad=list.findIndex(m=>!(pyr?/^[ULRBulrb]'?$/:/^[URFDLB](?:2|')?$/).test(m));if(bad>=0)return {error:'badTurn',at:bad+1,token:list[bad].slice(0,24)};
   const cube=pyr?root.PyraminxSaved.replay(root.PyraminxSaved.solved,list):small.from(list),n=pyr?9:4;
   return cube.match(RegExp('.{'+n+'}','g')).every(s=>s===s[0].repeat(n))?{error:'stillSolved'}:{cube,scramble:list.join(' ')}
  };
  // The answer to a 2×2, in two/pocket.mjs.
  let pocket,coming=null;const pocketHost=el('div',{className:'cs-two'});
  const openTwo=async then=>{
   const mine=++visit;stopRace();stopShelf();view='two';
   if(!pocket){
    host.replaceChildren(el('p',{className:'cs-hold',role:'status',textContent:'Getting the 2×2 ready…'}));
    coming??=Promise.all([import('./two/pocket.mjs'),needSmall()]).then(([{mount}])=>{if(!shut)pocket=mount(pocketHost,{hex,name,say,el,button,cap,another:()=>openEnter({purpose:'solve',puzzle:'2x2',start:undefined}),store:()=>small,saved:id=>openShelf(id,false,{home:true,puzzle:'2x2'}),...two})}).finally(()=>{coming=null});
    try{await coming}catch{if(!shut&&mine===visit)openEnter({puzzle:'2x2'},'The 2×2 needs a connection the first time.');return}
   }
   if(shut||mine!==visit||!pocket)return;
   view='two';show();then(pocket)
  };
  const screens={
   idle:()=>[],two:()=>[pocketHost],enter:()=>[el('div',{className:'cs-enter'})],
   race:()=>[el('div',{className:'cs-race'}),button(from?'Back to My Scrambles':'Back',()=>{if(from)return openShelf(from.id);stopRace();if(home)home();else another()})],
   shelf:()=>[el('div',{className:'cs-shelf'})],times:()=>[el('div',{className:'cs-times'})],stats:()=>[el('div',{className:'cs-times'})],
   wait:()=>broken?[el('p',{className:'cs-hold',role:'status',textContent:'The solver couldn’t load. Check your connection. Your cube is still here.'}),button('Try again',()=>{wake();ask(manner)},true)]:[el('p',{className:'cs-hold',role:'status',textContent:ready?'Finding the best solution…':'Nearly there. The solver is still downloading.'}),el('p',{id:'cs-far',className:'cs-tip',textContent:far()})],
   answer:()=>{
    const n=answer.moves.length,gentle=answer!==plainAnswer,extra=n-plainAnswer.moves.length;
    // The first answer is given with green in front all the way, as it's written in My Scrambles. One with no back turns may need the cube held
    // another way, and then it begins by turning it.
    const shown=gentle?[...turnTo(answer.hold),...answer.moves]:facing(answer.entered),back=gentle?answer.back:shown.filter(m=>m[0]==='B').length;
    if(!n)return [el('h3',{textContent:'It’s already solved!'}),button('Solve another cube',another,true)];
    const line=gentle?extra?`${many(extra)} longer than the first answer.`:'Just as short as the first answer.':answer.proven?'This is the shortest possible.':answer.excluded>10?`There’s no solution of ${answer.excluded} moves or fewer.`:short?'The full solver didn’t finish downloading, so there may be a shorter one.':'There may be a shorter one.';
    const turns=back?`${back} back turn${back===1?'':'s'}`:'No back turns';
    return [el('h3',{textContent:many(n)}),el('p',{className:'cs-proof',textContent:line}),el('p',{className:'cs-tip',textContent:turns+(gentle&&answer.back?'. That’s the fewest I could find.':'.')}),el('p',{className:'cs-hold',textContent:'Hold your cube with white on top and green facing you.'}),
     button('Show me the turns',()=>{watched=true;root.cubeSeen?.(typedCube);if(from)root.CubeLibrary.seen?.(from.id);play({cube:look(typedCube,green),moves:shown,title:say(many(n)),done:()=>{const e=from;start();from=e;view='done';show()}})},true),
     teach?button('Teach me to solve it',()=>lesson(typedCube,from)):null,
     short&&!answer.proven?button('Look for a shorter one',()=>{plainAnswer=null;ask('fewest')}):null,
     gentle?button('Back to the first answer',()=>{answer=plainAnswer;show()}):back?button('Avoid back turns',()=>ask('noBack')):null,
     root.CubeLibrary&&!from?button('Save this cube',keep):null,
     from?button('Back to My Scrambles',()=>openShelf(from.id)):button('Solve another cube',another)]},
   done:()=>[el('h3',{textContent:'🎉 Solved!'}),from?button('Back to My Scrambles',()=>openShelf(from.id),true):button('Solve another cube',another,true)]
  };
  const show=note=>{
   const keep=document.activeElement?.id;host.classList.toggle('cs-bare',['race','shelf','enter','times','stats'].includes(view));
   host.replaceChildren(el('p',{className:'cs-note',role:'alert',hidden:!note,textContent:note||''}),...screens[view]().filter(Boolean),...(w||broken)&&!ready&&view==='wait'?[el('p',{id:'cs-load',className:'cs-tip',role:'status',textContent:loading()})]:[]);
   if(keep)host.querySelector('#'+keep)?.focus();onView?.(view)
  };
  start();
  // Already downloaded, or inside the Android app: there is no download to mention.
  (async()=>{here=!!root.CubeAndroid;try{here||=(await(await caches.open('gwil-cube-solver')).keys()).length>0}catch{}if(here)form?.light()})();
  const solvingNow=()=>!!typedCube&&['wait','answer'].includes(view);
  // Nothing is lost by moving on from a cube that Home brought, as Home still has it.
  const loses=()=>solvingNow()&&!from&&typedCube!==brought||!!pocket?.loses(),ask1=go=>loses()?sure('Leave this answer?','You’ll need to put the cube in again to see it.','Leave it',go):go();
  // Busy means there is something the player would be sorry to lose.
  return {get puzzle(){return view==='times'?timesAs.puzzle:view==='stats'?statsAs.puzzle:view==='enter'||!solvingNow()&&!pocket?.busy()?enterAs.puzzle:view==='two'||!solvingNow()?'2x2':'3x3'},same(){if(spoken!==language()){spoken=language();if(['wait','answer','done'].includes(view))show();pocket?.again()}if(view==='enter'&&enterAs.language!==language())openEnter();if(view==='times'&&timesAs.language!==language())openTimes({resume:true});if(view==='stats'&&statsAs.language!==language())openStats({puzzle:statsAs.puzzle});return view!=='idle'},busy:()=>solvingNow()||!!pocket?.busy(),open:id=>openShelf(id),enter:as=>openEnter({start:undefined,...as}),
   // The new Home opens one part directly: 'solve', 'race' or 'saved', and may bring a cube to solve. `small` is '2x2' or 'pyraminx', or just true for a 2×2.
   go:async(name,small,cube,open)=>{
    const puzzle=typeof small==='string'?small:small?'2x2':'3x3';
    if(name==='saved'||name==='master'){
     // Both sizes are on the page from the start.
     if(two&&name==='saved'){const mine=++visit;await needSmall().catch(()=>{});if(shut||mine!==visit)return}
     return ask1(()=>{pocket?.clear();openShelf(open,false,{home:true,...name==='master'?{master:true}:{puzzle}})})
    }
    if(name==='times')return ask1(()=>{pocket?.clear();openTimes({puzzle})});
    if(name==='stats')return ask1(()=>{pocket?.clear();openStats({puzzle})});
    if(name==='race')return openRace();
    if(!cube){if(puzzle==='2x2'?view==='two'&&pocket?.busy():puzzle==='3x3'&&solvingNow())return show();return openEnter({purpose:'solve',puzzle,start:undefined})}
    if(puzzle==='2x2')return openTwo(p=>p.go(cube));
    if(cube===brought&&solvingNow())return show();
    ask1(()=>{start();brought=typedCube=cube;awake();ask('fewest')})
   },
   leave:()=>{visit++;pocket?.leave();stopEnter();stopRace();stopShelf();if(!solvingNow()&&view!=='two'){from=null;view='idle';host.replaceChildren()}},close:()=>{shut=true;pocket?.close();small?.close();clearTimeout(hunt?.timer);stopEnter();stopRace();stopShelf();w?.terminate()}}
 };
 root.CubeSolve=Object.freeze({mount,held})
})(globalThis);

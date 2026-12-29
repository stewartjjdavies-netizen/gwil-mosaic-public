'use strict';
/* The screen for typing in a real cube and following its solution.
   CubeSolve.mount(element, {play, colours}) puts it on the page. Needs cube-check.js and solver/complete.js.
   play({cube, moves, title, done}) shows the turns on the game's own moving cube.
   Four sides are typed in full. After that it only asks for squares that tell the remaining cubes apart, then shows the
   top and bottom it worked out. That last check matters: a wrong colour on a side can still make a real cube, but the
   mistake then always shows on the top or bottom. */
(root=>{
 const F='URFDLB',plain={U:'#ffffff',R:'#1465cf',F:'#db183b',D:'#ffdf21',L:'#18ae64',B:'#ff8314'},name={U:'white',R:'blue',F:'red',D:'yellow',L:'green',B:'orange'};
 const sides='FRBL',depth=15,squares=[0,1,2,3,5,6,7,8],at=(f,i)=>F.indexOf(f)*9+i;
 const hold={F:'Hold the cube with white on top and red facing you.',R:'Turn the whole cube so blue faces you. Keep white on top.',B:'Turn it again so orange faces you. Keep white on top.',L:'Turn it once more so green faces you. Keep white on top.',
  U:'Start with red facing you, then tip the cube so white faces you and orange is at the top.',D:'Start with red facing you, then tip the cube so yellow faces you and red is at the top.'};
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
.cs-sq{aspect-ratio:1;border:0;border-radius:8px;padding:0;display:block}.cs-sq.none{background:#dfe8f2}.cs-sq:disabled{opacity:1;cursor:default}
.cs-sq.on{outline:4px solid #fff;outline-offset:-4px;box-shadow:0 0 0 4px #182c49;z-index:1}
.cs-sq.on.none{animation:cs 1.1s infinite alternate}@keyframes cs{to{background:#9fb8d4}}@media(prefers-reduced-motion:reduce){.cs-sq.on.none{animation:none}}
.cs-colours{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.cs-colours button{min-height:58px;border:2px solid #182c49;border-radius:14px;background:var(--c);padding:0 4px;box-shadow:0 3px #182c49}
.cs-colours button:active{transform:translateY(2px);box-shadow:none}.cs-colours span{background:#fff;border-radius:8px;padding:2px 8px;font-size:14px}
.cs-btn{display:block;width:100%;min-height:50px;margin-top:12px;border:2px solid #182c49;border-radius:14px;background:#fff;box-shadow:0 3px #182c49}
.cs-btn.primary{background:#ffe354}.cs-btn:disabled{opacity:.45;cursor:default}
.cs-pair{display:grid;grid-template-columns:1fr 1fr;gap:14px}.cs-pair figure{margin:0}.cs-pair figcaption{font-size:13px;text-align:center;margin-top:6px}
.cs-proof{text-align:center;margin:2px 0 12px;font-weight:700;color:#006653}
`;
 const mount=(host,{worker='solver/worker.js',play,colours:tints}={})=>{
  const hex={...plain,...tints};if(!document.getElementById('cs-style'))document.head.append(el('style',{id:'cs-style',textContent:style}));
  // `typed` holds only what the player entered, so correcting one square also takes back everything worked out from it.
  let typed,face,spot,view,count=0,answer,excluded,ready=false,w,broken=false,short=false,manner='fewest',extras=[],again=false,share=0,plainAnswer,typedCube,shut=false;
  const start=()=>{typed=[...'?'.repeat(54)];for(const f of F)typed[at(f,4)]=f;face='F';spot=0;view='type';answer=plainAnswer=null;again=false;extras=[]};
  const send=m=>w?.postMessage(m);
  // However it stops, and whichever screen is showing, what the player typed is kept and they can try again.
  const fail=()=>{w?.terminate();w=null;ready=false;broken=true;share=0;count++;if(view==='wait')show();else{const n=host.querySelector('#cs-load');if(n)n.textContent=loading()}};
  const wake=()=>{broken=short=ready=false;share=0;try{w=new Worker(worker)}catch{return fail()}w.onmessage=({data:m})=>{
   if(m.type==='loading'){share=Math.min(99,Math.round(100*m.bytes/m.total));const n=host.querySelector('#cs-load');if(n)n.textContent=loading();return}
   if(m.type==='ready'){ready=true;short=m.coverage!=='exact';if(view==='wait')show();else host.querySelector('#cs-load')?.remove();return}
   if(m.id!==count||view!=='wait')return;
   if(m.type==='progress'){excluded=m.excluded;const n=host.querySelector('#cs-far');if(n)n.textContent=far()}
   if(m.type==='answer'){answer=m;short=m.coverage!=='exact';plainAnswer??=m;view='answer';show()}
   if(m.type==='error'){view='type';show('Something went wrong. Please check the colours and try again.')}
  };w.onerror=e=>{e.preventDefault();fail()};send({type:'load'})};
  const loading=()=>broken?'The solver hasn’t loaded. Carry on, and you can try it again at the end.':ready?'':share?`Getting the solver: ${share}%`:'Getting the solver…';
  const far=()=>excluded>10?`Nothing of ${excluded} moves or fewer.`:'';
  const entered=()=>typed.filter((c,i)=>i%9!==4&&c!=='?').length;
  const full=f=>squares.every(i=>typed[at(f,i)]!=='?'),fits=()=>CubeComplete.fits(typed.join(''),face);
  // What to do next, given everything typed so far.
  const move=()=>{
   const left=[...sides].find(f=>!full(f));
   if(left){if(face!==left||spot<0){face=left}spot=squares.find(i=>typed[at(face,i)]==='?');return show()}
   const r=fits();
   if(!r.count){view='type';face='F';spot=-1;again=true;return show('A real cube can’t have these colours. Check each side and tap any square that’s wrong.')}
   send({type:'guess',depth,cubes:r.cubes.slice(0,12)});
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
  const held=()=>`Hold your cube with ${name[answer.hold.U]} on top and ${name[answer.hold.F]} facing you.`;
  // The cube as the solution wants it held. Colours keep their letters, so only the places change.
  const look=(s,{U,F:front})=>{
   const v={U:[0,1,0],R:[1,0,0],F:[0,0,1],D:[0,-1,0],L:[-1,0,0],B:[0,0,-1]},a=v[U],b=v[front],r=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],net={U:['R','F'],R:['B','D'],F:['R','D'],D:['R','B'],L:['F','D'],B:['L','D']};
   const old=p=>[0,1,2].map(i=>p[0]*r[i]+p[1]*a[i]+p[2]*b[i]),which=p=>[...F].find(f=>v[f].every((x,i)=>x===p[i])),out=[...s];
   for(const f of F)for(let i=0;i<9;i++){
    const c=v[net[f][0]],d=v[net[f][1]],q=old([0,1,2].map(k=>v[f][k]+(i%3-1)*c[k]+((i/3|0)-1)*d[k])),g=which(old(v[f])),dot=x=>x[0]*q[0]+x[1]*q[1]+x[2]*q[2];
    out[at(f,i)]=s[at(g,(dot(v[net[g][1]])+1)*3+dot(v[net[g][0]])+1)]}
   return out.join('')
  };
  const ask=style=>{manner=style;excluded=0;view='wait';if(broken)return show();show();send({type:'solve',id:++count,cube:typedCube,depth,style})};
  const many=n=>`${n} move${n===1?'':'s'}`;
  const screens={
   type:()=>[el('div',{className:'cs-steps'},...[...sides].map((f,i)=>{const b=el('button',{type:'button',className:face===f?'on':'',textContent:full(f)?'✓':i+1,'aria-label':`Side ${i+1}, ${name[f]}`,disabled:!full(f)&&f!==face&&!again,onclick:()=>{face=f;spot=squares.find(i=>typed[at(f,i)]==='?')??-1;show()}});b.style.setProperty('--c',hex[f]);return b})),
    el('p',{className:'cs-hold',textContent:hold[face]}),grid(face,typed,i=>{spot=i;show()}),
    el('p',{className:'cs-tip',textContent:spot<0?'Tap a square to change it.':'Tap the colour of the outlined square.'}),colours(),
    sides.split('').every(full)&&again?button('Check again',()=>{again=false;move()},true):null],
   ask:doubt=>[el('p',{className:'cs-hold',textContent:hold[face]}),grid(face,typed,()=>{}),el('p',{className:'cs-tip',textContent:'Just this one square. What colour is it?'}),colours(),extras.length?button('Back one square',undo):null,doubt?button('It really is that colour. Check the sides',recheck):null],
   check:()=>{const cube=fits().cubes[0];return [el('p',{className:'cs-hold',textContent:'Does your cube look like this? Check every square.'}),
    el('div',{className:'cs-pair'},...[...'UD'].map(f=>el('figure',{},grid(f,cube),el('figcaption',{textContent:`${cap(part[f])}, with ${name[f==='U'?'B':'F']} at the top edge`})))),
    button('Yes, it matches',()=>{typedCube=cube;ask('fewest')},true),
    extras.length?button('Change my last square',undo):null,
    button('No, something’s different',recheck)]},
   get:()=>[el('p',{className:'cs-hold',textContent:'Type in the colours of a mixed-up cube and I’ll show you how to solve it.'}),
    el('p',{className:'cs-tip',textContent:'This needs a 30 MB download the first time. After that it works offline.'}),
    button('Download and start',()=>{view='type';wake();show()},true)],
   wait:()=>broken?[el('p',{className:'cs-hold',role:'status',textContent:'The solver couldn’t load. Check your connection. Your cube is still here.'}),button('Try again',()=>{wake();ask(manner)},true)]:[el('p',{className:'cs-hold',role:'status',textContent:ready?'Finding the best solution…':'Nearly there. The solver is still downloading.'}),el('p',{id:'cs-far',className:'cs-tip',textContent:far()})],
   answer:()=>{
    const n=answer.moves.length,gentle=answer!==plainAnswer,extra=n-plainAnswer.moves.length;
    if(!n)return [el('h3',{textContent:'It’s already solved!'}),button('Solve another cube',()=>{start();show()},true)];
    const line=gentle?extra?`${many(extra)} longer than the first answer.`:'Just as short as the first answer.':answer.proven?'This is the shortest possible.':answer.excluded>10?`There’s no solution of ${answer.excluded} moves or fewer.`:short?'The full solver didn’t finish downloading, so there may be a shorter one.':'There may be a shorter one.';
    const turns=answer.back?`${answer.back} back turn${answer.back===1?'':'s'}`:'No back turns';
    return [el('h3',{textContent:many(n)}),el('p',{className:'cs-proof',textContent:line}),el('p',{className:'cs-tip',textContent:turns+(gentle&&answer.back?'. That’s the fewest I could find.':'.')}),el('p',{className:'cs-hold',textContent:held()}),
     button('Show me the turns',()=>play({cube:look(typedCube,answer.hold),moves:answer.moves,title:many(n),done:()=>{start();view='done';show()}}),true),
     short&&!answer.proven?button('Look for a shorter one',()=>{plainAnswer=null;ask('fewest')}):null,
     gentle?button('Back to the first answer',()=>{answer=plainAnswer;show()}):answer.back?button('Avoid back turns',()=>ask('noBack')):null,
     button('Solve another cube',()=>{start();show()})]},
   done:()=>[el('h3',{textContent:'🎉 Solved!'}),button('Solve another cube',()=>{start();show()},true)]
  };
  const show=(note,doubt)=>{const keep=document.activeElement?.id;host.replaceChildren(el('p',{className:'cs-note',role:'alert',hidden:!note,textContent:note||''}),...screens[view](doubt).filter(Boolean),...['type','ask','check'].includes(view)&&entered()?[button('Start again',()=>{if(entered()<9||confirm('Clear this cube and start again?')){start();show()}})]:[],...((w||broken)&&!ready&&!['get','wait'].includes(view)||w&&!ready&&view==='wait'?[el('p',{id:'cs-load',className:'cs-tip',role:'status',textContent:loading()})]:[]));if(keep)host.querySelector('#'+keep)?.focus()};
  start();view='get';
  // Already downloaded, or inside the Android app: go straight in.
  (async()=>{let here=!!root.CubeAndroid;try{here||=(await(await caches.open('gwil-cube-solver')).keys()).length>0}catch{}if(shut)return;if(here){view='type';wake()}show()})();
  // Busy means there is something the player would be sorry to lose.
  return {busy:()=>entered()>0,close:()=>{shut=true;w?.terminate()}}
 };
 root.CubeSolve=Object.freeze({mount})
})(globalThis);

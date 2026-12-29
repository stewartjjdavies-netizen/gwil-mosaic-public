'use strict';
/* The screen for typing in a real cube and following its solution.
   CubeSolve.mount(element, {worker}) puts it on the page. Needs cube-check.js and solver/complete.js.
   Four sides are typed in full. After that it only asks for squares that tell the remaining cubes apart, then shows the
   top and bottom it worked out. That last check matters: a wrong colour on a side can still make a real cube, but the
   mistake then always shows on the top or bottom. */
(root=>{
 const F='URFDLB',hex={U:'#ffffff',R:'#1465cf',F:'#db183b',D:'#ffdf21',L:'#18ae64',B:'#ff8314'},name={U:'white',R:'blue',F:'red',D:'yellow',L:'green',B:'orange'};
 const sides='FRBL',depth=15,squares=[0,1,2,3,5,6,7,8],at=(f,i)=>F.indexOf(f)*9+i;
 const hold={F:'Hold the cube with white on top and red facing you.',R:'Turn the whole cube so blue faces you. Keep white on top.',B:'Turn it again so orange faces you. Keep white on top.',L:'Turn it once more so green faces you. Keep white on top.',
  U:'Start with red facing you, then tip the cube so white faces you and orange is at the top.',D:'Start with red facing you, then tip the cube so yellow faces you and red is at the top.'};
 const part={U:'top',D:'bottom',F:'front',B:'back',L:'left side',R:'right side'};
 const el=(tag,props={},...kids)=>{const n=document.createElement(tag);for(const[k,v]of Object.entries(props))if(k in n)n[k]=v;else n.setAttribute(k,v);n.append(...kids.filter(x=>x!==null));return n};
 const cap=s=>s[0].toUpperCase()+s.slice(1);
 // The cube seen from above one corner: top, front and right.
 const drawing=cube=>{
  const p=(x,y,z)=>[(x-z)*.866+2.7,(x+z)*.5+(3-y)+.1],faces={U:(c,r)=>[[c,3,r],[c+1,3,r],[c+1,3,r+1],[c,3,r+1]],F:(c,r)=>[[c,3-r,3],[c+1,3-r,3],[c+1,2-r,3],[c,2-r,3]],R:(c,r)=>[[3,3-r,3-c],[3,3-r,2-c],[3,2-r,2-c],[3,2-r,3-c]]};
  let s='';for(const f of'UFR')for(let i=0;i<9;i++)s+=`<polygon points="${faces[f](i%3,i/3|0).map(q=>p(...q).map(n=>n.toFixed(2)).join()).join(' ')}" fill="${hex[cube[at(f,i)]]}"/>`;
  const box=el('div',{className:'cs-cube'});box.innerHTML=`<svg viewBox="0 0 5.4 6.2" aria-hidden="true" stroke="#10233f" stroke-width=".07" stroke-linejoin="round">${s}</svg>`;return box
 };
 const mount=(host,{worker='solver/worker.js'}={})=>{
  // `typed` holds only what the player entered, so correcting one square also takes back everything worked out from it.
  let typed,face,spot,view,count=0,answer,step,excluded,ready=false,w,again=false;
  const start=()=>{typed=[...'?'.repeat(54)];for(const f of F)typed[at(f,4)]=f;face='F';spot=0;view='type';answer=null;again=false};
  const send=m=>w?.postMessage(m);
  const wake=()=>{w=new Worker(worker);w.onmessage=({data:m})=>{
   if(m.type==='ready'){ready=true;return}
   if(m.id!==count||view!=='wait')return;
   if(m.type==='progress'){excluded=m.excluded;const n=host.querySelector('#cs-far');if(n)n.textContent=far()}
   if(m.type==='answer'){answer=m;step=0;view='answer';show()}
   if(m.type==='error'){view='type';show('Something went wrong. Please check the colours and try again.')}
  };w.onerror=()=>{if(view==='wait'){view='type';show('The solver couldn’t start. Please try again.')}};send({type:'load'})};
  const far=()=>excluded>10?`Nothing of ${excluded} moves or fewer.`:'';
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
  const put=colour=>{
   if(spot<0)return;typed[at(face,spot)]=colour;
   if(view==='ask')return move();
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
  const words=m=>`${cap(part[m[0]])} ${m[1]==='2'?'half turn':m[1]==="'"?'anticlockwise':'clockwise'}`;
  const held=()=>`Hold it with ${name[answer.hold.U]} on top and ${name[answer.hold.F]} facing you.`;
  // The player's cube, held as the solution wants it, after the first n moves.
  const after=n=>{const s=CubeCheck.replay(typedCube,answer.entered.slice(0,n));return look(s,answer.hold)};
  let typedCube;
  const look=(s,{U,F:front})=>{
   const v={U:[0,1,0],R:[1,0,0],F:[0,0,1],D:[0,-1,0],L:[-1,0,0],B:[0,0,-1]},a=v[U],b=v[front],r=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],net={U:['R','F'],R:['B','D'],F:['R','D'],D:['R','B'],L:['F','D'],B:['L','D']};
   const old=p=>[0,1,2].map(i=>p[0]*r[i]+p[1]*a[i]+p[2]*b[i]),face=p=>F.split('').find(f=>v[f].every((x,i)=>x===p[i])),out=[...s];
   for(const f of F)for(let i=0;i<9;i++){
    const c=v[net[f][0]],d=v[net[f][1]],place=[0,1,2].map(k=>v[f][k]+(i%3-1)*c[k]+((i/3|0)-1)*d[k]),g=face(old(v[f])),q=old(place),e=v[net[g][0]],h=v[net[g][1]],dot=x=>x[0]*q[0]+x[1]*q[1]+x[2]*q[2];
    out[at(f,i)]=s[at(g,(dot(h)+1)*3+dot(e)+1)]}
   return out.join('')
  };
  const screens={
   type:()=>[el('div',{className:'cs-steps'},...[...sides].map((f,i)=>{const b=el('button',{type:'button',className:face===f?'on':'',textContent:full(f)?'✓':i+1,'aria-label':`Side ${i+1}, ${name[f]}`,disabled:!full(f)&&f!==face&&!again,onclick:()=>{face=f;spot=squares.find(i=>typed[at(f,i)]==='?')??-1;show()}});b.style.setProperty('--c',hex[f]);return b})),
    el('p',{className:'cs-hold',textContent:hold[face]}),grid(face,typed,i=>{spot=i;show()}),
    el('p',{className:'cs-tip',textContent:spot<0?'Tap a square to change it.':'Tap the colour of the outlined square.'}),colours(),
    sides.split('').every(full)&&again?button('Check again',()=>{again=false;move()},true):null],
   ask:()=>[el('p',{className:'cs-hold',textContent:hold[face]}),grid(face,typed,()=>{}),el('p',{className:'cs-tip',textContent:'Just this one square. What colour is it?'}),colours()],
   check:()=>{const cube=fits().cubes[0];return [el('p',{className:'cs-hold',textContent:'Does your cube look like this? Check every square.'}),
    el('div',{className:'cs-pair'},...[...'UD'].map(f=>el('figure',{},grid(f,cube),el('figcaption',{textContent:`${cap(part[f])}, with ${name[f==='U'?'B':'F']} at the top edge`})))),
    button('Yes, it matches',()=>{typedCube=cube;excluded=0;view='wait';show();send({type:'solve',id:++count,cube,depth})},true),
    button('No, something’s different',()=>{again=true;view='type';face='F';spot=-1;for(const f of'UD')for(const i of squares)typed[at(f,i)]='?';show('One of the four sides probably has a wrong colour. Check each one and tap any square that’s wrong.')})]},
   wait:()=>[el('p',{className:'cs-hold',textContent:ready?'Finding the best solution…':'Getting the solver ready. The first time takes a little longer.'}),el('p',{id:'cs-far',className:'cs-tip',textContent:far()})],
   answer:()=>{
    const n=answer.moves.length,end=step===n,line=n?answer.proven?'This is the shortest possible.':answer.excluded>10?`There’s no solution of ${answer.excluded} moves or fewer.`:'There may be a shorter one.':'';
    return [el('h3',{textContent:n?`${n} move${n===1?'':'s'}`:'It’s already solved!'}),line?el('p',{className:'cs-proof',textContent:line}):null,n?el('p',{className:'cs-hold',textContent:held()}):null,drawing(after(step)),
     n?el('p',{className:'cs-now',role:'status',textContent:end?'Solved!':`${step+1}. ${words(answer.moves[step])}`}):null,
     n?el('div',{className:'cs-moves','aria-hidden':'true'},...answer.moves.map((m,i)=>el('span',{className:i<step?'done':i===step?'on':'',textContent:m.replace("'",'′')}))):null,
     n?el('div',{className:'cs-row'},Object.assign(button('Back',()=>{step--;show()}),{disabled:!step}),Object.assign(button(end?'Done':'Next',()=>{if(end){start();show()}else{step++;show()}},true),{id:'cs-next'})):null,
     n?null:button('Another cube',()=>{start();show()},true),
     n?el('p',{className:'cs-tip',textContent:'The picture shows how your cube should look now.'}):null]}
  };
  const show=note=>{const keep=document.activeElement?.id;host.replaceChildren(el('p',{className:'cs-note',role:'alert',hidden:!note,textContent:note||''}),...screens[view]().filter(Boolean));if(keep)host.querySelector('#'+keep)?.focus()};
  start();wake();show();
  return {close:()=>w.terminate(),restart:()=>{start();show()}}
 };
 root.CubeSolve=Object.freeze({mount})
})(globalThis);

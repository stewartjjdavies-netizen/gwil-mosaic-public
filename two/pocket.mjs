// The 2×2 inside My Cube. solve.js mounts it and lends its own buttons and colours, so both sizes look and work alike.
// The game draws the cube: paint(canvas,cube) shows one, and play({cube,moves,title,done}) shows the turns on it.
// A cube is 24 letters, as in model.mjs. The letters are colours, and the places follow however the player holds it.
import {faces,tiles,decode} from './model.mjs';
import {completed,verified} from './input.mjs';

const at=(f,i)=>faces.indexOf(f)*4+i;
const det=([a,b,c])=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
const home=c=>tiles[at(c,0)].normal;
const corners=[0,1,2,3,12,13,14,15].map(cap=>[cap,...tiles.map((t,i)=>i).filter(i=>i!==cap&&tiles[i].point.join()===tiles[cap].point.join())]);
// The four sides show two colours of every corner. Which way round they go settles the third, so the top and bottom can be worked out.
export function finish(typed){
  const all=[...typed];
  for(const [cap,a,b] of corners){
    const way=det([cap,a,b].map(i=>tiles[i].normal));
    all[cap]=[...faces].find(c=>det([c,all[a],all[b]].map(home))===way);
    if(!all[cap])return null;
  }
  const cube=all.join('');
  try{decode(cube);return cube}catch{return null}
}

// Its answer, and the turns. Putting one in is enter.js's job, and `another` goes there.
export function mount(host,{name,say=text=>text,el,button,paint,play,teach,store,saved,another,sure=(title,detail,label,go)=>go(),worker=()=>new Worker(new URL('./worker.mjs',import.meta.url),{type:'module'})}){
  let view='idle',cube=null,scramble=null,moves=null,from=null,w,waiting=0,shut=false,brought=null;
  const fresh=()=>{waiting++;view='idle';cube=scramble=moves=from=null};
  const many=n=>n+' move'+(n===1?'':'s');
  const picture=(state,label)=>{const c=el('canvas',{className:'cs-two-cube',width:420,height:420,role:'img','aria-label':label});paint(c,state);return c};
  function solve(state,text=null,row=null){
    cube=state;scramble=text;from=row;moves=null;view='wait';show();
    const mine=++waiting,fail=()=>{if(mine!==waiting)return;w?.terminate();w=null;view='stuck';if(!shut)show()};
    if(completed(cube)){moves=[];view='answer';return show()}
    try{w??=worker()}catch{return fail()}
    w.onerror=w.onmessageerror=fail;
    w.onmessage=({data})=>{if(mine!==waiting)return;if(!verified(cube,data?.moves))return fail();moves=data.moves;view='answer';if(!shut)show()};
    w.postMessage(cube);
  }
  // Nothing on a 2×2 says which way up it goes, so name the corner to find.
  const nearest=s=>{const [u,f,r]=[at('U',3),at('F',1),at('R',0)].map(i=>name[s[i]]);return 'Find the '+u+', '+f+' and '+r+' corner. Hold it nearest you, with '+u+' on top and '+f+' in front.'};
  // The saved cubes are on their own page, in library.js, along with the 3×3s.
  function save(){
    let id;try{id=store().add(cube,scramble||undefined)}catch{return show('Your cube couldn’t be saved. This device may be out of space.')}
    fresh();saved(id);
  }
  const toSaved=()=>{const id=from.id;fresh();saved(id)},next=()=>{fresh();another()};
  const screens={
    idle:()=>[],
    wait:()=>[el('p',{className:'cs-hold',role:'status',textContent:'Finding the shortest way…'})],
    stuck:()=>[el('p',{className:'cs-hold',role:'status',textContent:'That didn’t work this time. Your cube is still here.'}),button('Try again',()=>solve(cube,scramble,from),true)],
    answer:()=>!moves.length?[el('h3',{textContent:'It’s already solved!'}),button('Solve another cube',next,true)]:
      [el('h3',{textContent:many(moves.length)}),el('p',{className:'cs-proof',textContent:'This is the shortest possible.'}),
        picture(cube,'Your cube'),el('p',{className:'cs-hold',textContent:'Hold your cube like this. '+nearest(cube)}),
        button('Show me the turns',()=>play({cube,moves,title:say(many(moves.length)),done:()=>{const back=from;fresh();from=back;view='done';show()}}),true),
        teach&&moves.length>1?button('Teach me to solve it',()=>{const row=from,state=cube;fresh();show();teach({cube:state,name:row?.name})}):null,
        from?null:button('Save this cube',save),
        from?button('Back to My Scrambles',toSaved):button('Solve another cube',next)],
    done:()=>[el('h3',{textContent:'🎉 Solved!'}),from?button('Back to My Scrambles',toSaved,true):button('Solve another cube',next,true)]
  };
  function show(note){host.replaceChildren(el('p',{className:'cs-note',role:'alert',hidden:!note,textContent:note||''}),...screens[view]().filter(Boolean))}
  show();
  const busy=()=>!!cube&&!from&&['wait','stuck','answer'].includes(view),loses=()=>busy()&&cube!==brought;
  return {busy,loses,solve,again:()=>show(),clear:()=>{fresh();show()},
    // A saved cube, to see its answer. `id` is what brings its own page back afterwards.
    open:row=>solve(row.cube,row.scramble||null,row),
    // The new Home brings one to solve. The same one again is already here.
    go:state=>{if(busy()&&state===brought&&cube===brought)return;const begin=()=>{brought=state;solve(state)};if(loses())sure('Leave this answer?','You’ll need to put the cube in again to see it.','Leave it',begin);else begin()},
    // An answer stays. A saved one's, or one that's finished, doesn't need to.
    leave:()=>{if(!busy()){fresh();show()}},
    close:()=>{shut=true;waiting++;w?.terminate();w=null}};
}

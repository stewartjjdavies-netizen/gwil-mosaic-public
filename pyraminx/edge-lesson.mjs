// Pure Pyraminx edge teaching after the tip/centre milestone.
// Progress is verified at sequence endpoints, not intermediate turns.
import {axes,stickers,apply} from './model.mjs';
import {inspect} from './solver.mjs';
const edges=[];
for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)
  edges.push({a,b,ids:stickers.filter(s=>s.kind==='edge'&&s.bands[a]===1&&s.bands[b]===1).map(s=>s.id)});
const nonEdges=stickers.filter(s=>s.kind!=='edge').map(s=>s.id);
const same=(s,g,e)=>e.ids.every(i=>s[i]===g[i]);
const pair=(s,e)=>e.ids.map(i=>s[i]).sort().join('');
// The reference must remain on its face when the top is lined up.
const reference=(id,bottomFace)=>stickers.find(s=>s.kind==='centre'&&s.face===stickers[id].face&&s.bands[bottomFace]===0).id;
const marker=Array.from({length:36},(_,i)=>String.fromCharCode(65+i)).join('');
const remap=(sequence,frame)=>sequence.split(' ').map(m=>axes[frame[axes.indexOf(m[0])]]+m.slice(1));
const even=frame=>frame.reduce((v,x,i)=>v^frame.slice(i+1).reduce((n,y)=>n^+(x>y),0),0)===0;
function makeMacro(name,frame,body,setup=[]){
  const sequence=remap(body,frame),restore=[]; // Leave the top where it lands.
  const moves=[...setup,...sequence,...restore];
  const map=[...apply(marker,moves)].map(c=>c.charCodeAt(0)-65);
  return {name,frame:frame.map(i=>axes[i]),setup,sequence,restore,moves,
    replay:s=>map.map(i=>s[i]).join('')};
}
function plan(bottomFace){
  let frame=[bottomFace,...[0,1,2,3].filter(i=>i!==bottomFace)];
  if(!even(frame))[frame[1],frame[2]]=[frame[2],frame[1]];
  const frames=[frame,[frame[0],frame[2],frame[3],frame[1]],[frame[0],frame[3],frame[1],frame[2]]];
  const bottom=edges.filter(e=>e.a!==bottomFace&&e.b!==bottomFace);
  const top=edges.filter(e=>e.a===bottomFace||e.b===bottomFace);
  const u=axes[bottomFace];
  const insert=frames.flatMap(f=>[
    ...[[],[u],[u+"'"]].map(s=>makeMacro('righty',f,"R U R' U'",s)),
    ...[[],[u],[u+"'"]].map(s=>makeMacro('lefty',f,"L' U' L U",s))
  ]).sort((a,b)=>a.moves.length-b.moves.length);
  const finish=frames.flatMap(f=>[
    makeMacro('cycle',f,"R U R' U R U R'"),
    makeMacro('flip',f,"R' L R L' U L' U' L")
  ]);
  return {bottom,top,insert,finish};
}
const plans=[0,1,2,3].map(plan);
const mask=(s,g,positions)=>positions.reduce((n,e,i)=>n|(same(s,g,e)?1<<i:0),0);
const preserve=(after,before)=>(after&before)===before;
// Persist bottomFace (0..3, opposite axis) throughout the lesson.
export function edgeLesson(cube,bottomFace=0){
  if(!Number.isInteger(bottomFace)||bottomFace<0||bottomFace>3)
    return {ok:false,reason:'Choose one of the four bottom faces.'};
  const input=inspect(cube);
  if(!input.ok)return {ok:false,reason:input.reason};
  const goal=input.goal;
  // During bottom-edge teaching, the top axial centre and its tip may be
  // rotated together. All other non-edge stickers must already match.
  const u=axes[bottomFace];
  const correction=[[],[u],[u+"'"]].find(moves=>{const aligned=apply(cube,moves);return nonEdges.every(i=>aligned[i]===goal[i]);});
  if(!correction)return {ok:false,reason:'Match tips and centres before the edges.',stage:'early'};
  const {bottom,top,insert,finish}=plans[bottomFace];
  const bm=mask(cube,goal,bottom),tm=mask(cube,goal,top);
  const progress={bottom:bottom.filter(e=>same(cube,goal,e)).length,
    top:top.filter(e=>same(cube,goal,e)).length};
  const result={ok:true,goal,bottomFace,bottomColour:goal[bottomFace*9],progress,
    stage:bm!==7?'bottom-edges':correction.length?'align-top':tm!==7?'last-edges':'solved',solved:cube===goal,next:null};
  if(result.solved)return result;
  // A separate one-turn milestone, with three real centre references.
  if(result.stage==='align-top'){
    const expected=apply(cube,correction),map=[...apply(marker,correction)].map(c=>c.charCodeAt(0)-65);
    const targets=stickers.filter(s=>s.kind==='centre'&&s.bands[bottomFace]===1).map(s=>({sticker:s.id,colour:goal[s.id],reference:reference(s.id,bottomFace),source:map[s.id]}));
    return {...result,next:{name:'align-top',frame:[...plans[bottomFace].insert[0].frame],setup:[],sequence:[...correction],restore:[],moves:[...correction],phase:'align-top',targets,gained:[],expected}};
  }
  let chosen,target,expected,phase;
  if(bm!==7){
    // Keep already solved bottom edges; align the top only once, after
    // all three bottom edges are complete.
    const options=s=>insert.map(m=>({m,state:m.replay(s)}))
      .filter(o=>preserve(mask(o.state,goal,bottom),bm));
    const gain=o=>mask(o.state,goal,bottom)!==bm;
    const direct=options(cube),now=direct.find(gain);
    if(now){
      chosen=now.m;expected=now.state;phase='insert';
      target=bottom.find(e=>!same(cube,goal,e)&&same(expected,goal,e));
    }else{
      // A preparation sequence makes an insertion possible on the
      // following call. It does not claim a completed edge.
      for(const o of direct){
        const after=options(o.state).find(gain);
        if(!after)continue;
        chosen=o.m;expected=o.state;phase='prepare';
        target=bottom.find(e=>!same(cube,goal,e)&&same(after.state,goal,e));break;
      }
    }
  }else{
    // Only the two taught last-edge sequences, in three orientations.
    const queue=[{state:cube,first:null,depth:0}],seen=new Set([cube]);
    for(let i=0;i<queue.length&&!chosen;i++){
      const q=queue[i];if(q.depth>=3)continue;
      for(const m of finish){
        const state=m.replay(q.state);
        if(seen.has(state))continue;
        seen.add(state);
        const first=q.first||m;
        if(state===goal){chosen=first;break;}
        queue.push({state,first,depth:q.depth+1});
      }
    }
    if(chosen){expected=chosen.replay(cube);phase='last';
      target=top.find(e=>!same(cube,goal,e)&&same(expected,goal,e))||top.find(e=>!same(cube,goal,e));}
  }
  if(!chosen||!target)throw Error('No named edge lesson for validated state');
  const source=edges.find(e=>pair(cube,e)===pair(goal,target));
  if(!source)throw Error('Validated edge is missing');
  const targets=target.ids.map(id=>({sticker:id,colour:goal[id],reference:reference(id,bottomFace),
    source:source.ids.find(j=>cube[j]===goal[id])}));
  const gained=bottom.filter(e=>!same(cube,goal,e)&&same(expected,goal,e)).map(e=>[...e.ids]);
  const {name,frame,setup,sequence,restore,moves}=chosen;
  return {...result,next:{name,frame:[...frame],setup:[...setup],sequence:[...sequence],restore:[...restore],
    moves:[...moves],phase,targets,gained,expected}};
}

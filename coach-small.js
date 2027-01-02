// Post-solve recognition of the beginner methods taught for the 2×2 and
// Pyraminx. ES module; no UI, persistence, network, or solution search.
// look(puzzle, cube, turns) takes the actual saved sticker string and
// counted turns (array). Returns null if the evidence is inconclusive.
// A positive observation describes the turns actually used, not what a
// player could have done using a different method. "other" counts unmatched
// moves plus identity-cancelled quarter/turn units; "cancelled" is the
// portion removed before matching. Stage counts include unmatched detours
// but exclude cancelled units; compare uses original elapsed boundaries.
import * as Two from './two/model.mjs';
import * as Pyr from './pyraminx/model.mjs';

const keys={'2x2':['facing'],pyraminx:['bottom-edges']};
const stages={'2x2':['layer','place','twist'],pyraminx:['tips','centres','bottom-edges','last-edges']};
const opposite={U:'D',D:'U',R:'L',L:'R',F:'B',B:'F'};
const quarters=m=>m.endsWith('2')?[m[0],m[0]]:[m];
const repeat=(a,n)=>Array.from({length:n},()=>a).flat();
const matches=(turns,i,seq)=>seq.every((m,k)=>turns[i+k]===m);
const mask=(state,goal,groups)=>groups.reduce((v,ids,i)=>v|(ids.every(j=>state[j]===goal[j])?1<<i:0),0);
const contains=(after,before)=>(after&before)===before;
const sameIds=(s,g,ids)=>ids.map(i=>s[i]).sort().join('')===ids.map(i=>g[i]).sort().join('');

// The 24 proper spatial rotations; using the model's whole rotations keeps
// the actual right/left handedness. Each map renames a taught move in a hold.
const holds=[Two.solved];
for(const s of holds)for(const m of ['x','y','z']){
 const t=Two.turn(s,m);if(!holds.includes(t))holds.push(t);
}
const frames=holds.map(s=>Object.fromEntries([...Two.faces].map((f,i)=>[f,s[i*4]])));
const corners=[...new Set(Two.tiles.map(t=>t.point.join()))].map(p=>Two.tiles.flatMap((t,i)=>t.point.join()===p?[i]:[]));
const cornersOf=f=>corners.filter(ids=>ids.some(i=>Two.faces[i>>2]===f));
const inHold=(seq,map)=>seq.map(m=>map[m[0]]+m.slice(1));
const righty=['R','U',"R'","U'"];
const backwards=['U','R',"U'","R'"];
const niklas=['U','R',"U'","L'",'U',"R'","U'",'L'];
const squarePlans=Object.fromEntries([...Two.faces].map(bottom=>{
 const top=opposite[bottom],up=frames.filter(f=>f.U===top),over=frames.filter(f=>f.U===bottom);
 const base=cornersOf(bottom),last=cornersOf(top);
 return [bottom,{top,base,last,
  insert:up.flatMap(f=>[
   ...[5,3,1].map(n=>({moves:repeat(inHold(righty,f),n),n,back:false})),
   {moves:inHold(backwards,f),n:1,back:true}
  ]).sort((a,b)=>b.moves.length-a.moves.length),
  place:up.map(f=>inHold(niklas,f)),
  twist:over.flatMap(f=>{
   const ids=last.find(c=>[f.D,f.R,f.F].every(face=>c.some(i=>Two.faces[i>>2]===face)));
   const focus=ids.find(i=>Two.faces[i>>2]===top);
   return [4,2].map(n=>({moves:repeat(inHold(righty,f),n),side:f.R,focus}));
  })
 }];
}));

// Regrips in a teaching trace change the names of moves, not the puzzle.
// The game normally records only face turns. Both are supported. Split a
// counted half turn into quarters so adjacent taught sequences still match.
function squareTrace(cube,turns){
 if(typeof cube!=='string'||!/^[URFDLB]{24}$/.test(cube)||holds.includes(cube))return null;
 try{Two.decode(cube)}catch{return null}
 let frame=Two.solved;const q=[],boundaries=[];
 for(const m of turns){
  if(!/^[URFDLBxyz]['2]?$/.test(m))return null;
  if('xyz'.includes(m[0]))frame=Two.turn(frame,m);
  else {q.push(...quarters(frame[Two.faces.indexOf(m[0])*4]+m.slice(1)));boundaries.push(q.length)}
 }
 const s=[cube];for(const m of q)s.push(Two.turn(s.at(-1),m));
 const end=s.at(-1);
 // A finished earlier counted turn would have stopped Full Solve.
 // The first quarter inside a counted half turn isn't a move boundary.
 if(!holds.includes(end)||boundaries.slice(0,-1).some(i=>holds.includes(s[i])))return null;
 return {q,s,goal:end};
}

// Finite forward matching of lesson groups. No branching through possible
// puzzle moves: only groups found in the supplied trace are considered.
// At each group boundary retain the first valid interpretation of that
// stage/hold. Different twist holds and pending preparation stay distinct.
function parse(length,initial,visit,key){
 const at=Array.from({length:length+1},()=>new Map());
 const put=(i,v)=>{if(i<=length&&!at[i].has(key(v)))at[i].set(key(v),v)};
 put(0,initial);
 for(let i=0;i<=length;i++)for(const v of at[i].values())visit(i,v,(end,next)=>put(end,next));
 return [...at[length].values()];
}
const counter=(v,k,n=1)=>({...v,counts:{...v.counts,[k]:(v.counts[k]||0)+n}});
const counted=(v,k,n)=>({...v,turns:{...v.turns,[k]:(v.turns[k]||0)+n}});
const advance=(v,k,n,i,go,extra={})=>go(i+n,{...counted(v,k,n),...extra});
const init=puzzle=>({phase:0,turns:Object.fromEntries(stages[puzzle].map(k=>[k,0])),counts:{},chances:{}});

function squareLook(trace,budget=0){
 const {q,s}=trace,n=q.length;
 // The layer built during the method defines its own hold. On a centreless
 // 2×2 Full Solve may stop one turn before a lesson would finish re-aligning
 // the original hold, so also consider the other proper solved frames.
 for(const goal of [trace.goal,...holds.filter(h=>h!==trace.goal)])for(const bottom of Two.faces){
  const p=squarePlans[bottom],{top,base,last}=p,complete=i=>mask(s[i],goal,base)===15;
  const placed=i=>last.reduce((m,ids,j)=>m|(sameIds(s[i],goal,ids)?1<<j:0),0);
  const housed=i=>last.every(ids=>sameIds(s[i],goal,ids));
  if(!s.some((_,i)=>complete(i)))continue;
  const results=parse(n,init('2x2'),(i,v,go)=>{
   const step=q[i],start=s[i],full=complete(i);
   // Unmatched moves may be a small detour between taught groups, not
   // a different method. They may not advance or lose the established
   // layer/placement evidence. During twisting require exact return.
   const stage=stages['2x2'][v.phase];
   for(let k=1;k<=Math.min(4,budget-(v.counts.other||0),n-i);k++){
    const j=i+k;
    const keep=v.phase===0? !full&&mask(s[j],goal,base)===mask(start,goal,base):
     v.phase===1?full&&complete(j)&&placed(j)===placed(i):s[j]===start;
    if(keep)advance(counter(v,'other',k),stage,k,i,go);
   }
   if(v.phase===0){
    if(full){go(i,{...v,phase:1});return}
    if(step?.[0]===top)advance(v,'layer',1,i,go);
    const before=mask(start,goal,base);
    for(const a of p.insert){
     const j=i+a.moves.length;
     if(!matches(q,i,a.moves)){
      // The last corner may complete the puzzle before the final U'.
      if(v.counts.placed&&n-i>=3&&n-i<a.moves.length&&matches(q,i,a.moves.slice(0,n-i)))
       advance(counter(counter(v,'insert'),'placed'),'layer',n-i,i,go,{phase:2});
      continue
     }
     const after=mask(s[j],goal,base);
     if(!contains(after,before))continue;
     let next=counter(v,'insert');
     if(after!==before)next=counter(next,'placed');
     // The taught five Rightys and one backwards Righty are the same
     // operation. Count it only when exactly one corner is put home
     // from the top, rather than when a corner is lifted from a gap.
     const gain=after^before;
     if(gain&&!(gain&(gain-1))){
      const target=base[Math.log2(gain)],colours=target.map(k=>goal[k]).sort().join('');
      if(last.some(c=>c.map(k=>start[k]).sort().join('')===colours)){
       if(a.n===5)next=counter(next,'facingLong');
       else if(a.back)next=counter(next,'facingQuick');
      }
     }
     advance(next,'layer',a.moves.length,i,go);
    }
   }else if(v.phase===1){
    if(!full)return;
    if(housed(i)){go(i,{...v,phase:2});return}
    if(step?.[0]===top)advance(v,'place',1,i,go);
    for(const a of p.place){
     if(matches(q,i,a)&&complete(i+a.length))advance(counter(v,'niklas'),'place',a.length,i,go);
     else if(n-i>=6&&n-i<a.length&&matches(q,i,a.slice(0,n-i)))
      advance(counter(v,'niklas'),'place',n-i,i,go,{phase:2});
    }
   }else{
    if(step?.[0]===top)advance(v,'twist',1,i,go);
    for(const a of p.twist){
     if(v.side&&v.side!==a.side||start[a.focus]===goal[a.focus])continue;
     if(matches(q,i,a.moves)&&s[i+a.moves.length][a.focus]===goal[a.focus])
      advance(counter(v,'twist'),'twist',a.moves.length,i,go,{side:a.side});
     // The game ends at the first solved orientation, even in the middle
     // of the last pair. At least seven matching turns still demonstrate
     // the taught pattern; the finished sticker state was checked above.
     else if(n-i>=7&&n-i<a.moves.length&&matches(q,i,a.moves.slice(0,n-i)))
      advance(counter(v,'twist'),'twist',n-i,i,go,{side:a.side});
    }
   }
  },v=>v.phase+':'+(v.side||'')+':'+(v.counts.other||0));
  const found=results.sort((a,b)=>(a.counts.other||0)-(b.counts.other||0)).find(v=>v.phase===2&&(v.counts.niklas||v.counts.twist||v.counts.placed>=2)&&
   (mask(s[0],goal,base)===15||v.counts.placed));
  if(!found)continue;
  const {counts,turns}=found,missed=counts.facingLong||0,taken=counts.facingQuick||0;
  return {puzzle:'2x2',method:'beginner',colour:goal[Two.faces.indexOf(bottom)*4],turns,
   chances:{facing:[missed,taken]},patterns:{righty:counts.insert||0,niklas:counts.niklas||0,twist:counts.twist||0},
   suggestion:missed?'facing':'',other:counts.other||0};
 }
 return null;
}

const axis=Pyr.axes;
const edges=[];
for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)
 edges.push({a,b,ids:Pyr.stickers.filter(s=>s.kind==='edge'&&s.bands[a]===1&&s.bands[b]===1).map(s=>s.id)});
const centre=[0,1,2,3].map(i=>Pyr.stickers.filter(s=>s.kind==='centre'&&s.bands[i]===1).map(s=>s.id));
const tips=[0,1,2,3].map(i=>centre[i].map(id=>Pyr.stickers.find(s=>s.kind==='tip'&&s.face===Pyr.stickers[id].face&&s.bands[i]===2).id));
const axial=Pyr.stickers.filter(s=>s.kind!=='edge').map(s=>s.id);
const tipOK=(s,i)=>tips[i].every((id,k)=>s[id]===s[centre[i][k]]);
const centreOK=(s,g,i)=>centre[i].every(id=>s[id]===g[id]);
const even=f=>f.reduce((v,x,i)=>v+f.slice(i+1).filter(y=>x>y).length,0)%2===0;
const pyrPlans=[0,1,2,3].map(bottom=>{
 let f=[bottom,...[0,1,2,3].filter(i=>i!==bottom)];if(!even(f))[f[1],f[2]]=[f[2],f[1]];
 const frames=[f,[f[0],f[2],f[3],f[1]],[f[0],f[3],f[1],f[2]]],
  remap=(seq,f)=>seq.split(' ').map(m=>axis[f[axis.indexOf(m[0])]]+m.slice(1)),u=axis[bottom];
 return {u,bottom:edges.filter(e=>e.a!==bottom&&e.b!==bottom).map(e=>e.ids),
  insert:frames.flatMap(f=>["R U R' U'","L' U' L U"].flatMap(seq=>[[],[u],[u+"'"]].map(setup=>[...setup,...remap(seq,f)]))).sort((a,b)=>b.length-a.length),
  finish:frames.flatMap(f=>["R U R' U R U R'","R' L R L' U L' U' L"].map((seq,i)=>({moves:remap(seq,f),kind:i?'flip':'cycle'})))};
});

function pyrTrace(cube,turns){
 if(typeof cube!=='string'||!/^[YBRG]{36}$/.test(cube)||!turns.every(m=>/^[ULRBulrb]'?$/.test(m)))return null;
 const s=[cube];for(const m of turns)s.push(Pyr.turn(s.at(-1),m));
 const goal=s.at(-1),n=turns.length;
 if(s.slice(0,-1).includes(goal)||!/^(?:([YBRG])\1{8}){4}$/.test(goal)||new Set([goal[0],goal[9],goal[18],goal[27]]).size!==4||cube===goal)return null;
 return {s,goal,n,turns};
}
function pyrLook(trace,budget=0){
 const {s,goal,n,turns}=trace;
 const aligned=i=>axial.every(id=>s[i][id]===goal[id]);
 for(let f=0;f<4;f++){
  const p=pyrPlans[f],axialReady=i=>[[],[p.u],[p.u+"'"]].some(m=>{const t=Pyr.apply(s[i],m);return axial.every(id=>t[id]===goal[id])});
  const complete=i=>mask(s[i],goal,p.bottom)===7;
  const results=parse(n,init('pyraminx'),(i,v,go)=>{
   const m=turns[i],start=s[i],end=s[i+1],a=m?axis.indexOf(m[0].toUpperCase()):-1;
   for(let k=1;k<=Math.min(4,budget-(v.counts.other||0),n-i);k++){
    const j=i+k;
    const keep=v.phase===2?axialReady(i)&&axialReady(j)&&mask(start,goal,p.bottom)===mask(s[j],goal,p.bottom):
      v.phase===3?aligned(i)&&aligned(j)&&complete(i)&&complete(j)&&mask(start,goal,edges.map(e=>e.ids))===mask(s[j],goal,edges.map(e=>e.ids)):
      s[j]===start;
    if(keep)advance(counter(v,'other',k),stages.pyraminx[v.phase],k,i,go);
   }
   if(v.phase===0){
    if(tips.every((_,j)=>tipOK(start,j))){go(i,{...v,phase:1});return}
    if(m&&m[0]===m[0].toLowerCase()&&!tipOK(start,a)&&tipOK(end,a))
     advance(v,'tips',1,i,go);
   }else if(v.phase===1){
    if(axialReady(i))go(i,{...v,phase:2});
    if(m&&m[0]===axis[a]&&!centreOK(start,goal,a)&&centreOK(end,goal,a)&&tipOK(end,a))
     advance(v,'centres',1,i,go);
   }else if(v.phase===2){
    if(!axialReady(i))return;
    if(complete(i)){
     if(aligned(i)&&!v.pending)go(i,{...v,phase:3});
     else if(m?.[0]===p.u&&aligned(i+1)&&!v.pending)advance(v,'bottom-edges',1,i,go);
     return
    }
    const before=mask(start,goal,p.bottom);
    for(const seq of p.insert){
     if(!matches(turns,i,seq)){
      if(v.counts.insert&&n-i>=3&&n-i<seq.length&&matches(turns,i,seq.slice(0,n-i)))
       advance(counter(counter(v,'insert'),v.pending?'prepared':'direct'),'bottom-edges',n-i,i,go,{phase:3,pending:false});
      continue
     }
     const j=i+seq.length,after=mask(s[j],goal,p.bottom);
     if(!axialReady(j)||!contains(after,before))continue;
     // A preparatory taught insertion leaves the solved edges alone.
     // Only count preparation once a later named insertion gains an edge.
     let next=counter(v,'insert');
     if(after===before)next={...next,pending:true};
     else next=counter(next,v.pending?'prepared':'direct');
     advance(next,'bottom-edges',seq.length,i,go,{pending:after===before});
    }
   }else{
    if(!aligned(i)||!complete(i))return;
    for(const a of p.finish){
     const j=i+a.moves.length;
     if(matches(turns,i,a.moves)&&aligned(j)&&complete(j))advance(counter(v,a.kind),'last-edges',a.moves.length,i,go);
     else if(n-i>=(v.counts.insert||v.counts.cycle||v.counts.flip?4:5)&&n-i<a.moves.length&&matches(turns,i,a.moves.slice(0,n-i)))
      advance(counter(v,a.kind),'last-edges',n-i,i,go);
    }
   }
  },v=>v.phase+':'+!!v.pending+':'+(v.counts.other||0));
  const found=results.sort((a,b)=>(a.counts.other||0)-(b.counts.other||0)).find(v=>v.phase===3&&(v.counts.insert||v.counts.cycle||v.counts.flip));
  if(!found)continue;
  const {counts,turns:steps}=found,prep=counts.prepared||0,direct=counts.direct||0;
  return {puzzle:'pyraminx',method:'beginner',colour:goal[f*9],turns:steps,
   chances:{'bottom-edges':[prep,direct]},patterns:{insert:counts.insert||0,cycle:counts.cycle||0,flip:counts.flip||0},
   // Repeated preparation is a possible practice topic, never a missed
   // shortcut: the app's own lesson sometimes requires preparation.
   suggestion:prep?'bottom-edges':'',other:counts.other||0};
 }
 return null
}

// Simplify only adjacent turns of the same face (after fixed-frame
// conversion for a square cube). Keep each residual move's actual original
// quarter-position; a merged group can have an unknown interior boundary.
function simplify(turns,mod){
 const stack=[];
 for(let i=0;i<turns.length;i++){
  const m=turns[i],face=m[0],sign=m.endsWith("'")?-1:1,last=stack.at(-1);
  if(last?.face===face){
   last.sum+=sign;last.positions.push(i+1);last.sign=sign;
   if(last.sum%mod===0)stack.pop();
  }else stack.push({face,sum:sign,positions:[i+1],sign});
 }
 const moves=[],map=[0];
 for(const g of stack){
  const power=(g.sum%mod+mod)%mod,p=g.positions;
  if(mod===4&&power===2){
   const m=g.face+(g.sign<0?"'":"");moves.push(m,m);
   // No invented boundary if three+ contributing turns were combined.
   map.push(p.length===2?p[0]:null,p.at(-1));
  }else{moves.push(g.face+(power===mod-1?"'":""));map.push(p.at(-1))}
 }
 return {moves,map};
}
// Preserve naturally adjacent lesson moves when global joining removes
// their literal pattern. Try a bounded number of selective, provably
// identity cancellations (two opposite turns; four square quarters;
// three Pyr turns), retaining original positions. No new moves are invented.
function* selective(moves,mod,budget){
 const queue=[{moves,map:Array.from({length:moves.length+1},(_,i)=>i),depth:0}],seen=new Set([moves.join(' ')]);let emitted=0;
 const limit=Math.min(128,Math.max(8,Math.floor(12000/moves.length)));
 for(let head=0;head<queue.length&&emitted<limit;head++){
  const x=queue[head];if(x.depth>=3)continue;
  for(let i=0;i<x.moves.length;i++){
   let sum=0;
   for(let j=i;j<Math.min(x.moves.length,i+mod);j++){
    if(x.moves[j][0]!==x.moves[i][0])break;
    sum+=x.moves[j].endsWith("'")?-1:1;
    if(sum%mod!==0)continue;
    const count=j-i+1,removed=moves.length-x.moves.length+count;
    if(removed>budget)continue;
    const next={moves:[...x.moves.slice(0,i),...x.moves.slice(j+1)],
      map:[...x.map.slice(0,i+1),...x.map.slice(j+2)],depth:x.depth+1};
    const key=next.moves.join(' ');if(!next.moves.length||seen.has(key))continue;
    seen.add(key);queue.push(next);yield next;if(++emitted>=limit)return;
   }
  }
 }
}
function analyse(puzzle,cube,turns){
 if(!Array.isArray(turns)||!turns.length||turns.length>1000||![...turns].every(m=>typeof m==='string'&&m.length<=2))return null;
 // Validate the actual trace to its FIRST solved position, before any
 // simplification. Never turn an unfinished or after-finish trace into a solve.
 const square=puzzle==='2x2',raw=square?squareTrace(cube,turns):puzzle==='pyraminx'?pyrTrace(cube,turns):null;
 if(!raw)return null;
 const moves=square?raw.q:raw.turns,budget=Math.min(24,Math.floor(moves.length/4)),cancelBudget=Math.min(24,Math.max(8,budget));
 const clean=simplify(moves,square?4:3),removed=moves.length-clean.moves.length;
 const recognise=(trace,b)=>square?squareLook(trace,b):pyrLook(trace,b);
 const plain=Array.from({length:moves.length+1},(_,i)=>i);
 const reduced=clean.moves.length&&removed<=cancelBudget?(square?squareTrace(cube,clean.moves):pyrTrace(cube,clean.moves)):null;
 // Simplify first, but retain an exact raw interpretation if the
 // player actually performed the complete taught groups. This avoids
 // describing naturally adjacent taught moves as errors.
 let normalized=null;
 if(reduced){const seen=recognise(reduced,0);if(seen)normalized={seen:{...seen,other:removed,cancelled:removed},map:clean.map}}
 const exact=recognise(raw,0);
 if(exact)return {seen:{...exact,cancelled:0},map:plain};
 if(normalized)return normalized;
 for(const x of selective(moves,square?4:3,cancelBudget)){
  const trace=square?squareTrace(cube,x.moves):pyrTrace(cube,x.moves);
  if(!trace)continue;
  const seen=recognise(trace,0),removed=moves.length-x.moves.length;
  if(seen)return {seen:{...seen,other:removed,cancelled:removed},map:x.map};
 }
 if(reduced&&removed<=budget){
  const seen=recognise(reduced,budget-removed);
  if(seen)return {seen:{...seen,other:seen.other+removed,cancelled:removed},map:clean.map};
 }
 const seen=recognise(raw,budget);if(seen)return {seen:{...seen,cancelled:0},map:plain};
 return null;
}
export function look(puzzle,cube,turns){return analyse(puzzle,cube,turns)?.seen??null}

// Same small, bounded observation-list API as CubeCoach. The caller may
// hold or discard the returned notes; this module itself writes nothing.
const few=n=>Number.isSafeInteger(n)&&n>=0&&n<=1000;
export function clean(list){
 if(!Array.isArray(list))return [];
 return list.flatMap(v=>{
  const k=Object.hasOwn(keys,v?.puzzle)?keys[v.puzzle]:null;if(!k||!k.every(x=>Array.isArray(v[x])&&v[x].length===2&&[...v[x]].every(few)))return [];
  return [{puzzle:v.puzzle,...Object.fromEntries(k.map(x=>[x,[...v[x]]]))}];
 }).slice(-12)
}
export function note(list,seen){return clean([...clean(list),...(seen?[{...seen.chances,puzzle:seen.puzzle}]:[])])}
// At least three observed solves needing the topic, and none of the
// last three demonstrating the alternative. The caller can suppress a
// lesson that is already known. Empty string means no recommendation.
export function suggest(puzzle,list,known=()=>false){
 const from=clean(list).filter(v=>v.puzzle===puzzle);
 return (Object.hasOwn(keys,puzzle)?keys[puzzle]:[]).find(k=>!known(k)&&from.filter(v=>v[k][0]>0).length>=3&&from.slice(-3).every(v=>!v[k][1]))||''
}
// Same {k,quick,n,of} summary shape as coach.js. For Pyraminx 'quick'
// means an insertion without a preparatory group, not a speed judgment.
export function noticed(puzzle,list){
 const from=clean(list).filter(v=>v.puzzle===puzzle);
 return (Object.hasOwn(keys,puzzle)?keys[puzzle]:[]).map(k=>{
  const seen=from.filter(v=>v[k].some(Boolean)),long=seen.filter(v=>v[k][0]>0).length,quick=long*2<seen.length;
  return {k,quick,n:quick?seen.length-long:long,of:seen.length};
 }).filter(v=>v.of);
}
// Only current lesson destinations. The Pyraminx teaching UI takes a
// puzzle, and part 2 is its bottom layer (0=points, 1=centres, 3=last edges).
export function lessonFor(puzzle,k){
 if(puzzle==='2x2'&&k==='facing')return {puzzle,skill:'facing'};
 if(puzzle==='pyraminx'&&k==='bottom-edges')return {puzzle,part:2};
 return null;
}
// A short caller-selected before/after sample, with actual elapsed turn
// timestamps (e.g. unpackTurns from the separate history module). Timing
// uses observed stage boundaries only. No estimate from move count, and no
// claim that a lesson caused a change on different scrambles.
const timingTopic={'2x2':{facing:'layer'},pyraminx:{'bottom-edges':'bottom-edges'}};
function timedObservation(puzzle,entry,topic){
 if(!entry||!Array.isArray(entry.turns)||!entry.turns.length||entry.turns.length>1000)return null;
 let last=0,q=0;const times=new Map([[0,0]]),moves=[];
 for(const pair of entry.turns){
  if(!Array.isArray(pair)||pair.length!==2||typeof pair[0]!=='string'||
     !Number.isSafeInteger(pair[1])||pair[1]<last||pair[1]>7*86400000)return null;
  const m=pair[0];
  // History stores face/tip turns only. A rotation or half-turn crossing
  // a stage boundary cannot give an exact timestamp at that boundary.
  if(puzzle==='2x2'&&!/^[URFDLB]['2]?$/.test(m)||puzzle==='pyraminx'&&!/^[ULRBulrb]'?$/.test(m))return null;
  moves.push(m);q+=puzzle==='2x2'?quarters(m).length:1;
  times.set(q,pair[1]);last=pair[1];
 }
 // A shelved canonical ID alone may have a different hold from the
 // recorded turns. Require a starting sticker state in the same frame.
 const result=analyse(puzzle,entry.cube,moves),seen=result?.seen;
 const counts=seen?.chances[topic];
 if(!counts?.some(Boolean))return null;
 const stage=timingTopic[puzzle][topic],i=stages[puzzle].indexOf(stage);
 const start=stages[puzzle].slice(0,i).reduce((n,k)=>n+seen.turns[k],0),end=start+seen.turns[stage];
 // A measured stage time includes pauses after the previous stage's last
 // move, ending at this stage's last move. Never interpolate inside a turn.
 const a=result.map[start],b=result.map[end];
 // All-zero timestamps preserve written move order without measuring speed.
 const ms=last>0&&end>start&&times.has(a)&&times.has(b)?times.get(b)-times.get(a):null;
 return {counts,ms};
}
const median=xs=>{
 if(!xs.length)return null;
 const sorted=[...xs].sort((a,b)=>a-b),i=Math.floor(sorted.length/2);
 return sorted.length%2?sorted[i]:(sorted[i-1]+sorted[i])/2;
};
export function compare(puzzle,before,after,topic){
 if(!lessonFor(puzzle,topic)||!Array.isArray(before)||!Array.isArray(after))return null;
 function sample(entries){
  const evidence=entries.slice(-12).map(e=>timedObservation(puzzle,e,topic)).filter(Boolean);
  const times=evidence.map(e=>e.ms).filter(n=>n!==null);
  return {observed:evidence.length,used:evidence.filter(e=>e.counts[1]>0).length,
   preparation:evidence.reduce((n,e)=>n+e.counts[0],0),direct:evidence.reduce((n,e)=>n+e.counts[1],0),
   timed:times.length,medianMs:median(times)};
 }
 const earlier=sample(before),later=sample(after);
 if(!earlier.observed||!later.observed)return null;
 return {puzzle,topic,stage:timingTopic[puzzle][topic],before:earlier,after:later,
  // At least two actually timed observations on each side, not a single
  // faster solve. Differences are descriptive, not proof of improvement.
  deltaMs:earlier.timed>=2&&later.timed>=2?later.medianMs-earlier.medianMs:null};
}
export default Object.freeze({look,clean,note,suggest,noticed,lessonFor,compare});

// Low-level comparison only. The Coach must use recommendMethod in
// coach-methods.mjs for eligibility, consent and repeat observations.
// Work at boundaries between *recorded* moves, never inside a double turn.
// Keep the original hold in the answer so it can be replayed on that state.
export function smallFinish(puzzle,cube,turns,lastEdgeCase){
 const seen=look(puzzle,cube,turns);
 if(!seen||seen.other||!seen.turns)return null;
 if(puzzle==='pyraminx'){
  if(!seen.patterns.insert||!seen.turns['last-edges'])return null;
  const start=turns.length-seen.turns['last-edges'];
  if(start<=0)return null;
  const at=Pyr.apply(cube,turns.slice(0,start)),goal=Pyr.apply(at,turns.slice(start));
  const bottom=goal.indexOf(seen.colour)/9;
  const plan=lastEdgeCase(at,bottom);
  if(plan?.stage!=='last-edges'||Pyr.apply(at,plan.moves)!==goal)return null;
  return {start,cases:[plan.id],moves:plan.moves};
 }
 if(!seen.patterns.righty||(!seen.patterns.niklas&&!seen.patterns.twist))return null;
 const ortega=globalThis.TwoOrtegaCases;
 if(!ortega||turns.some(m=>!/^([URFDLB])['2]?$/.test(m)))return null;
 // Ortega can start at a single solid face, before the side colours match.
 // Follow only the colour on which this player's beginner method was built.
 const face=seen.colour.repeat(4);
 const side=s=>[0,4,8,12,16,20].find(i=>s.slice(i,i+4)===face);
 if(side(cube)!==undefined)return null;
 let at=cube;
 for(let start=1;start<turns.length;start++){
  at=Two.turn(at,turns[start-1]);
  const i=side(at);
  if(i===undefined)continue;
  const rotation=['','x',"x'",'x2','z',"z'"].find(m=>Two.replay(at,m).slice(12,16)===face);
  if(rotation===undefined)return null;
  let held=Two.replay(at,rotation);
  const frame=Two.replay(Two.solved,rotation),cases=[],moves=[];
  for(let k=0;k<2;k++){
   const step=ortega.next(held,Two.replay);
   if(!step)return null;
   if(step.id)cases.push(step.id);
   const seq=[...step.lead,...step.moves,...step.finish];
   held=Two.replay(held,seq);
   moves.push(...seq.map(m=>frame[4*Two.faces.indexOf(m[0])]+m.slice(1)));
   if(holds.includes(held))break;
  }
  if(!cases.length||!holds.includes(Two.replay(at,moves)))return null;
  return {start,cases,moves};
 }
 return null;
}

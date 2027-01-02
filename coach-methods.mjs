// Read-only Coach API. Pass the newest-first result of SolveLog.turned(puzzle).
// The caller must confirm the beginner lessons are finished and the player
// hasn't declined this topic. Unknown status keeps the Coach quiet.
// Use {beginnerComplete:true,disagreed:false} only once confirmed for
// this puzzle and topic. inLesson, known or said:'no' also suppress it.
// Each example refers to one recorded solve by ID. start indexes its
// turns array. Keep the prefix up to (excluding) start and play moves
// instead of the suffix. Never add these examples to solve history.
// Result counts use face turns within the suffix, not seconds or taps.
import {smallFinish} from './coach-small.js';
import {lastLayerFinish} from './coach-last-layer.mjs';
import {lastEdgeCase} from './pyraminx/last-edge-cases.mjs';
import * as Two from './two/model.mjs';
import * as Pyr from './pyraminx/model.mjs';

const methods={'2x2':'ortega',pyraminx:'last-edges','3x3':'last-layer'};
// Same face-turn measure on both sides. U2 counts once. Don't advertise
// savings from a turn immediately undone or from two taps for one half turn.
function count(moves,order){
 const stack=[];
 for(const m of moves){
  const face=m[0],last=stack.at(-1);
  let n=m[1]==="'"?order-1:m[1]==='2'?2:1;
  if(last?.face===face)n=(stack.pop().n+n)%order;
  if(n)stack.push({face,n});
 }
 return stack.length;
}
function observation(puzzle,r,turns){
 if(typeof r.scramble!=='string'||r.scramble.length>4096||!Array.isArray(turns)||!turns.length||turns.length>1000)return null;
 const scramble=r.scramble.split(' '),pyra=puzzle==='pyraminx',big=puzzle==='3x3';
 const valid=pyra?/^[ULRBulrb]'?$/:/^[URFDLB]['2]?$/;
 if(![...scramble,...turns].every(m=>typeof m==='string'&&valid.test(m)))return null;
 const model=pyra?Pyr:big?globalThis.CubeCheck:Two,N=globalThis.ScrambleNames;
 if(!model||!N)return null;
 const cube=(pyra?Pyr.apply:model.replay)(model.solved,scramble);
 if(N.id(puzzle,N.shelved(puzzle,cube))!==r.positionId)return null;
 const plan=big?lastLayerFinish(cube,turns):smallFinish(puzzle,cube,turns,lastEdgeCase);
 if(!plan)return null;
 const actual=count(turns.slice(plan.start),pyra?3:4),alternative=count(plan.moves,pyra?3:4);
 return {id:r.id,...plan,actual,alternative,saved:actual-alternative};
}
export function recommendMethod(puzzle,rows,status){
 if(!Object.hasOwn(methods,puzzle)||!Array.isArray(rows)||status?.beginnerComplete!==true||
    status.disagreed!==false||status.known===true||status.said==='no'||status.inLesson===true)return null;
 const ids=new Set(),positions=new Set(),examples=[];
 let considered=0,recognised=0;
 for(const item of rows){
  const r=item?.r;
  if(!r||r.puzzle!==puzzle||!['full-solve','my-scrambles','wca','typed'].includes(r.source)||
     !['screen','real'].includes(r.surface)||!Array.isArray(item.turns)||!item.turns.length||
     !['competition','practice'].includes(r.mode)||r.counted===false||r.helped!==false||
     r.outcome!=='solved'||(r.penalty!==undefined&&r.penalty!=='plus2')||
     typeof r.id!=='string'||!r.id||ids.has(r.id)||
     !r.positionId||positions.has(r.positionId))continue;
  ids.add(r.id);positions.add(r.positionId);considered++;
  const evidence=observation(puzzle,r,item.turns);
  if(evidence){
   recognised++;
   if(evidence.saved>0)examples.push(evidence);
  }
  if(considered===12)break;
 }
 // Require a pattern on different positions, a majority of recognised
 // teaching sequences and a real gain on the most recent attempt too.
 if(examples.length<3||recognised*2<=considered||examples[0].id!==ids.values().next().value)return null;
 return {puzzle,method:methods[puzzle],considered,recognised,examples};
}

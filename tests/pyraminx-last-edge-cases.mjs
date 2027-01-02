// Data-only regression for the quicker last-three-edge lesson.
// node tests/pyraminx-last-edge-cases.mjs
import assert from 'node:assert/strict';
import {axes,faceColours,stickers,solved,moves,apply,inverse} from '../pyraminx/model.mjs';
import {inspect,exactSolve} from '../pyraminx/solver.mjs';
import {earlyLesson} from '../pyraminx/early-lesson.mjs';
import {edgeLesson} from '../pyraminx/edge-lesson.mjs';
import {lastEdgeCases,lastEdgeCase} from '../pyraminx/last-edge-cases.mjs';

const permute=rest=>rest.length===0?[[]]:rest.flatMap((x,i)=>permute(rest.filter((_,j)=>j!==i)).map(t=>[x,...t]));
const frames=permute([0,1,2,3]).filter(p=>p.reduce((sum,x,i)=>sum+p.slice(i+1).filter(y=>x>y).length,0)%2===0);
const schemes=permute([...faceColours]);
const recolour=(s,scheme)=>[...s].map(c=>scheme[faceColours.indexOf(c)]).join('');
// Independent generation from geometry: choose exactly the three upper edges,
// enumerate all six permutations and eight flips, and let inspect enforce legality.
function allPositions(bottom){
  const edges=[0,1,2,3].filter(v=>v!==bottom).map(v=>stickers.filter(s=>s.kind==='edge'&&s.bands[bottom]===1&&s.bands[v]===1).map(s=>s.id));
  assert(edges.every(e=>e.length===2));
  const positions=[];
  for(const order of permute([0,1,2]))for(let flips=0;flips<8;flips++){
    const arr=[...solved];
    edges.forEach((e,i)=>e.forEach((id,j)=>arr[id]=solved[edges[order[i]][j^((flips>>i)&1)]]));
    const s=arr.join('');
    if(inspect(s).ok)positions.push(s);
  }
  assert.equal(positions.length,12,'exactly 12 legal aligned last-edge states');
  assert.equal(new Set(positions).size,12);
  return positions;
}

// Fixed view sticker order from the model's coordinates (U apex).
// A second route to check the prose: rotate the whole sticker geometry
// mathematically, then read the six actual positions and their face centres.
const index=new Map(stickers.map(s=>[s.face+':'+s.corners.map(c=>c.join('')).sort().join('/'),s.id]));
const rotate=(s,frame)=>{
  const out=[];
  for(const sticker of stickers){
    const corners=sticker.corners.map(c=>{
      const next=[];for(let i=0;i<4;i++)next[frame[i]]=c[i];return next.join('');
    }).sort().join('/');
    const id=index.get(frame[sticker.face]+':'+corners);
    assert.notEqual(id,undefined);out[id]=s[sticker.id];
  }
  return out.join('');
};
const ids=[31,22,30,13,21,12];
const faceNames=['front','left','front','right','left','right'];
const edgeNames=['front-left','front-left','front-right','front-right','back','back'];
const goalFaces=ids.map(i=>stickers[i].face);
const signature=s=>{
  const goal=inspect(s).goal;
  const labels=new Map([[goal[27],'F'],[goal[18],'L'],[goal[9],'R']]);
  return ids.map(i=>labels.get(s[i])).join('').match(/../g).join(' ');
};
// Evaluate what the *English sentence* asserts, not the machine signature.
// All three phrasings are parsed so an accidentally incorrect cue fails.
function matchesProse(words,state){
  const {goal}=inspect(state);
  const actual=ids.map(i=>state[i]),wanted=goalFaces.map(i=>goal[i*9]);
  const equal=actual.map((x,i)=>x===wanted[i]);
  if(words==='Each edge has the right colour pair for its place. Both front edges are reversed.'){
    const inPlace=[0,2,4].every(i=>actual.slice(i,i+2).sort().join('')===wanted.slice(i,i+2).sort().join(''));
    return inPlace&&equal.slice(0,4).every(x=>!x)&&equal.slice(4).every(Boolean);
  }
  let m=words.match(/^None of the six top edge stickers matches its face centre\. The front-left edge shows the (left|right) face colour on the front\.$/);
  if(m)return equal.every(x=>!x)&&actual[0]===wanted[m[1]==='left'?1:3];
  m=words.match(/^Only two top edge stickers match their face centres: the (front|left|right) of the (front-left|front-right) edge and the (front|left|right) of the (front-left|front-right) edge\.$/);
  assert(m,'unrecognised recognition sentence: '+words);
  const matches=(face,edge)=>faceNames.findIndex((f,i)=>f===face&&edgeNames[i]===edge);
  const expected=[matches(m[1],m[2]),matches(m[3],m[4])];
  assert(expected.every(i=>i>=0)&&expected[0]!==expected[1]);
  return equal.every((x,i)=>x===expected.includes(i));
}
const fixed=allPositions(0);
assert.equal(lastEdgeCases.length,5);
const names=new Set(lastEdgeCases.map(e=>e.id));
assert.equal(names.size,5);
for(const e of lastEdgeCases){
  assert(e.moves.every(m=>/^[ULRB]'?$/.test(m)),'side turns only');
  assert.deepEqual(e.setup,e.moves.slice().reverse().map(inverse));
  const start=apply(solved,e.setup);
  assert.notEqual(start,solved);
  assert(fixed.includes(start),e.id+' begins at the exact aligned legal milestone');
  assert.equal(signature(start),e.cue);
  assert.equal(apply(start,e.moves),solved,e.id);
  assert.equal(e.moves.length,exactSolve(start).coreLength,e.id+' optimal core length');
  assert.deepEqual(fixed.filter(s=>matchesProse(e.look,s)),[start],e.id+' unique recognition in fixed hold');
}
const counts={};let quicker=0,oldTotal=0,newTotal=0,nonSolved=0;
for(let bottom=0;bottom<4;bottom++)for(const state of allPositions(bottom)){
  const result=lastEdgeCase(state,bottom);
  assert(result,'complete last-edge coverage');
  if(state===solved){
    assert.equal(result.stage,'done');
    assert.equal(result.moves.length,0);
  }else{
    assert.equal(result.stage,'last-edges');
    assert(names.has(result.id));
    assert.equal(apply(state,result.moves),solved);
    assert.equal(result.moves.length,exactSolve(state).coreLength);
    const held=frames.filter(fr=>fr[bottom]===0).map(fr=>rotate(state,fr));
    assert.equal(held.length,3);
    // No unrelated case's cue can match in any of the three regripped views.
    const matched=held.flatMap(s=>lastEdgeCases.filter(e=>matchesProse(e.look,s)).map(e=>e.id));
    assert.deepEqual([...new Set(matched)],[result.id],state+' unique cue across all three holds');
    counts[result.id]=(counts[result.id]||0)+1;
    nonSolved++;
    let prior=state,n=0;
    for(let step=0;prior!==solved;step++){
      assert(step<4,'existing teaching sequence terminates');
      const lesson=edgeLesson(prior,bottom);
      assert.equal(lesson.stage,'last-edges');
      n+=lesson.next.moves.length;
      prior=apply(prior,lesson.next.moves);
    }
    assert(result.moves.length<=n,'no slower than previous lesson');
    quicker+=+(result.moves.length<n);oldTotal+=n;newTotal+=result.moves.length;
  }
  for(const scheme of schemes){
    const colourState=recolour(state,scheme),got=lastEdgeCase(colourState,bottom);
    assert(got);
    assert.equal(got.id,result.id);
    assert.deepEqual(got.moves,result.moves,'colour independent');
    assert.equal(apply(colourState,got.moves),recolour(solved,scheme));
    if(got.stage==='last-edges'){
      const inHold=got.frame.map(a=>axes.indexOf(a));
      const toTeaching=[0,1,2,3].map(a=>inHold.indexOf(a));
      const view=rotate(colourState,toTeaching);
      assert.equal(signature(view),got.case.cue,'returned frame has exact matching view');
      assert(matchesProse(got.case.look,view),'prose matches the returned frame in every colour scheme');
    }
  }
}
assert.deepEqual(counts,{'flip-front':12,'cycle-right':4,'cycle-left':4,'mixed-right':12,'mixed-left':12});
console.log('5 non-solved cases; 12 legal positions × 4 bottom faces × 24 colour schemes = 1,152 physical states.');
console.log('All five prose cues identify their own case across every hold. All '+nonSolved+' mixed aligned positions solved in one optimal sequence; '+quicker+' shorter than basic lesson ('+oldTotal+' → '+newTotal+' turns total).');

// Follow the existing lesson pipeline on independently scrambled puzzles,
// including tips: don't offer a last-edge case until the legal milestone.
let seed=0x5249a7b1,random=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
let reached=0,earlySolved=0;const seen=new Set();
for(let trial=0;trial<256;trial++){
  const bottom=trial%4,scheme=schemes[trial%schemes.length];
  let cube=recolour(apply(solved,Array.from({length:19},()=>moves[random(moves.length)])),scheme);
  const goal=inspect(cube).goal;
  assert.equal(lastEdgeCase(cube,-1),null);
  assert.equal(lastEdgeCase(cube,4),null);
  for(let step=0;;step++){
    assert(step<30,'basic learner reaches an aligned stage');
    const early=earlyLesson(cube);
    if(!early.milestoneComplete){
      assert.equal(lastEdgeCase(cube,bottom),null,'not before centre/tip alignment');
      cube=apply(cube,[early.next.move]);continue;
    }
    if(cube===goal){earlySolved++;break;}
    const edge=edgeLesson(cube,bottom);
    if(edge.stage==='last-edges'){
      const found=lastEdgeCase(cube,bottom);
      assert(found);
      assert.equal(apply(cube,found.moves),goal);
      seen.add(found.id);reached++;break;
    }
    assert.equal(lastEdgeCase(cube,bottom),null,'not before bottom edges + top alignment');
    cube=apply(cube,edge.next.moves);
  }
}
assert.equal(reached+earlySolved,256);
assert.deepEqual([...seen].sort(),[...names].sort());
assert.equal(lastEdgeCase('bad'),null);
let illegal=[...solved];[illegal[31],illegal[22]]=[illegal[22],illegal[31]];
assert.equal(lastEdgeCase(illegal.join('')),null,'single flipped edge is illegal');
console.log('256 mixed puzzles passed through the existing tips, centres, bottom edges and alignment lessons: '+reached+' finished with a single new sequence, '+earlySolved+' solved earlier; all five cases reached.');

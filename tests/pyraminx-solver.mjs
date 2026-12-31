import assert from 'node:assert/strict';
import {axes,faceColours,stickers,solved,turn,apply,moves} from '../pyraminx/model.mjs';
import {STATE_COUNT,coreMoves,distances,inspect,exactSolve,nextIndex} from '../pyraminx/solver.mjs';
const {d,histogram}=distances();
assert.equal(STATE_COUNT,933120);
assert.equal(histogram.reduce((s,x)=>s+x),STATE_COUNT);
assert.equal(histogram.length,12);
assert.equal(histogram[0],1);
assert.equal(histogram[1],8);
let edgeChecks=0;
for(let i=0;i<d.length;i++){
  let descent=i===0;
  for(let m=0;m<8;m++){
    const j=nextIndex(i,m);
    assert(Math.abs(d[i]-d[j])<=1);
    assert.equal(nextIndex(j,m^1),i);
    descent||=d[j]===d[i]-1;edgeChecks++;
  }
  assert(descent);
}
const replace=(s,a,b)=>{const p=[...s];[p[a],p[b]]=[p[b],p[a]];return p.join('')};
const tip=stickers.filter(s=>s.bands[0]===2).map(s=>s.id);
const edge=stickers.filter(s=>s.kind==='edge'&&s.bands[0]===1&&s.bands[1]===1).map(s=>s.id);
assert.equal(tip.length,3);assert.equal(edge.length,2);
assert.match(inspect(replace(solved,tip[0],tip[1])).reason,/mirrored/i);
assert.match(inspect(replace(solved,edge[0],edge[1])).reason,/odd number of edges/i);
assert.match(inspect(solved.slice(1)).reason,/36/);
assert.match(inspect(solved.replace('Y','G')).reason,/nine/);
const secondEdge=stickers.filter(s=>s.kind==='edge'&&s.bands[0]===1&&s.bands[2]===1).map(s=>s.id);
let odd=solved;
for(let i=0;i<2;i++)odd=replace(odd,edge[i],secondEdge[i]);
assert.match(inspect(odd).reason,/odd edge permutation/i);
let seed=123456;
const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed>>>8;};
const schemes=[];
function perm(prefix,rest){if(!rest.length)schemes.push(prefix);else [...rest].forEach((a,i)=>perm(prefix+a,rest.slice(0,i)+rest.slice(i+1)));}
perm('',faceColours);
// Validate independent actual sticker turns against rank transitions,
// then solve all these states, also under arbitrary colour conventions.
let n=0;
for(let i=0;i<2400;i++){
  let state=solved;
  for(let j=0;j<32;j++){
    const m=moves[random()%moves.length],index=inspect(state).index;
    state=turn(state,m);
    const result=inspect(state);assert(result.ok,JSON.stringify(result));
    const core=coreMoves.indexOf(m);
    assert.equal(result.index,core<0?index:nextIndex(index,core));
  }
  const scheme=schemes[i%schemes.length];
  const coloured=[...state].map(c=>scheme[faceColours.indexOf(c)]).join('');
  const result=exactSolve(coloured);
  assert(result.ok);assert.equal(result.coreLength,d[inspect(coloured).index]);
  assert.equal(result.tipLength,result.moves.length-result.coreLength);
  assert.equal(apply(coloured,result.moves),result.goal);
  assert.equal(result.goal,[...scheme].map(c=>c.repeat(9)).join(''));
  n++;
}
for(const m of moves){const result=exactSolve(turn(solved,m));assert.equal(result.moves.length,1);}
for(const a of axes.toLowerCase())for(const p of ['',"'"]){
  const result=exactSolve(turn(solved,a+p));
  assert.equal(result.coreLength,0);assert.equal(result.tipLength,1);
}
console.log('PASS',edgeChecks,'edges;',n,'seeded sticker solves across all 24 colour schemes; invalid cases and separate tips');
console.log('histogram',histogram.join(','));

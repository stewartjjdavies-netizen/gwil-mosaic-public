// Replay every entry with the current physical model and independently follow
// the actual teaching adviser, including each individual tip and edge step.
// Run: node tests/solve-a-pyraminx-bank.mjs
import assert from 'node:assert/strict';
import * as M from '../pyraminx/model.mjs';
import * as S from '../pyraminx/solver.mjs';
import * as E from '../pyraminx/early-lesson.mjs';
import * as L from '../pyraminx/edge-lesson.mjs';
globalThis.CubeGames={add(){}};
await import('../games/pyraminx.js');
await import('../games/solve-a-pyraminx-bank.js');
const P={...M,...S,...E,...L},bank=globalThis.SolveAPyraminxBank,advise=globalThis.PyraminxLessons.advise;
assert(Object.isFrozen(bank));
assert.deepEqual(Object.keys(bank),['easy','medium','hard']);
const core=s=>M.stickers.filter(t=>t.kind!=='tip').map(t=>s[t.id]).join('');
const edges=[];
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)edges.push(M.stickers.filter(s=>s.kind==='edge'&&s.bands[i]===1&&s.bands[j]===1).map(s=>s.id));
const displaced=s=>edges.filter(pair=>pair.some(i=>s[i]!==M.solved[i])).length;
const bands={easy:[17,25],medium:[30,36],hard:[40,50]},seen=new Set(),paths=new Set(),details={};
for(const [level,[lo,hi]] of Object.entries(bands)){
 const entries=bank[level].split('|');assert(entries.length>=100);
 let previous=[0,0,0];const totals=[];
 for(const text of entries){
  assert(!paths.has(text),'duplicate scramble');paths.add(text);
  const path=text.split(' '),big=path.slice(0,11),tips=path.slice(11);
  assert.equal(big.length,11);assert(big.every(m=>/^[ULRB]'?$/.test(m)));assert(big.every((m,i)=>i===0||m[0]!==big[i-1][0]));
  assert(tips.length>=2&&tips.length<=4);assert(tips.every(m=>/^[ulrb]'?$/.test(m)));assert.equal(new Set(tips.map(m=>m[0])).size,tips.length);
  let cube=M.apply(M.solved,path);assert(!seen.has(core(cube)),'duplicate underlying puzzle');seen.add(core(cube));
  const check=S.inspect(cube);assert(check.ok);assert.equal(check.goal,M.solved);
  assert(displaced(cube)>=4);for(let f=0;f<4;f++)assert(new Set(cube.slice(f*9,f*9+9)).size>1);
  let counts=[0,0,0,0],part=-1;
  for(let step=0;step<100;step++){
   const a=advise(P,cube);
   if(a.part===4){assert.equal(cube,M.solved);part=4;break}
   assert(a.part>=part&&a.part>=0&&a.part<4);part=a.part;
   assert(Array.isArray(a.moves)&&a.moves.length>0&&a.moves.every(m=>M.moves.includes(m)));
   counts[a.part]+=a.moves.length;cube=M.apply(cube,a.moves);
  }
  assert.equal(part,4,'lesson did not finish');assert.equal(counts[0],tips.length,'the independent tip turns must all be solved');
  const total=counts.reduce((a,b)=>a+b,0);
  assert(total>=lo&&total<=hi,level+': '+total);
  const score=[total,counts[3],counts[2]],i=score.findIndex((v,i)=>v!==previous[i]);assert(i===-1||score[i]>previous[i],'stable kindest-first order');
  previous=score;totals.push(total);
 }
 details[level]={count:entries.length,min:Math.min(...totals),max:Math.max(...totals)};
}
assert.equal(seen.size,paths.size);
console.log('Passed actual lesson replay, valid full-puzzle states, stable grading, and distinct main puzzles:',details);

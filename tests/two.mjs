import assert from 'node:assert/strict';
import {faces,solved,replay,turn,decode} from '../two/model.mjs';
import {index,build,solve} from '../two/solver.mjs';
const odd='UUUUBFRRFRFFDDDDLLLLRBBB';
decode(odd);
for(const [moves,result] of [['R','UFUFRRRRFDFDDBDBLLLLUBUB'],["R U' F2",'FFBDLDBRDFLLUUDBURLFRRUB'],["R U' F2 x2",'UUDBRBDLBURRFFBDFLRULLFD']]){
  assert.equal(replay(solved,moves),result);
}
const change=ids=>{
  const a=[...solved];ids.forEach((i,k)=>a[i]=solved[ids[(k+1)%ids.length]]);return a.join('');
};
assert.throws(()=>decode(change([3,4,9])),/twist/);
assert.throws(()=>decode(change([4,9])),/corner/);
assert.throws(()=>decode(solved.slice(1)),/colours/);
const holds=new Set([solved]);
for(const h of holds)for(const r of 'xyz')holds.add(turn(h,r));
assert.equal(holds.size,24);
console.time('build');
const table=build();
console.timeEnd('build');
const counts=Array(12).fill(0);
for(const d of table)counts[d]++;
console.log(counts);
assert.deepEqual(counts,[1,9,54,321,1847,9992,50136,227536,870072,1887748,623800,2644]);
let seed=21;
function random(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed*n/2**32)}
for(const h of holds){
  assert.equal(index(h),0);
  let s=odd;
  for(let k=0;k<100;k++){
    for(let t=0;t<10;t++)s=turn(s,faces[random(6)]+['','2',"'"][random(3)]);
    const held=[...s].map(c=>h[4*faces.indexOf(c)]).join('');
    const a=solve(held,table);
    assert.equal(a.length,table[index(s)]);
    assert(holds.has(replay(held,a)));
    for(const r of 'xyz')assert.equal(table[index(turn(held,r))],a.length);
  }
}
console.log('PASS references, invalid inputs, odd swap, all holds and 2400 seeded solves');

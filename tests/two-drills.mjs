import assert from 'node:assert/strict';
import {examples,session,achievement} from '../two/drills.mjs';
import {solved,decode,turn,replay} from '../two/model.mjs';

const holds=new Map([[solved,[]]]);
for(const [s,moves] of holds)for(const r of 'xyz'){
  const t=turn(s,r);
  if(!holds.has(t))holds.set(t,[...moves,r]);
}
assert.equal(holds.size,24);
const odd='UUUUBFRRFRFFDDDDLLLLRBBB';
decode(odd);
for(const view of holds.values()){
  assert.equal(achievement(replay(odd,view)),'face');
  assert.equal(achievement(replay(solved,view)),'solved');
  for(const [level,example] of examples.entries()){
    decode(example.start);
    const practice=session(level);
    let canonical=example.start;
    for(const m of view)practice.move(m);
    assert.equal(practice.read().state,['partial','layer','placed'][level]);
    for(const [i,m] of example.moves.entries()){
      const before=practice.read();
      assert.equal(before.step.at,i);
      assert.equal(before.position,replay(canonical,view));
      const after=practice.move(before.step.move);
      canonical=turn(canonical,m);
      assert.equal(after.position,replay(canonical,view));
      assert.equal(after.position,replay(after.start,after.turns));
      assert.equal(after.done,i===example.moves.length-1);
      assert.deepEqual(practice.undo(),before);
      assert.deepEqual(practice.move(before.step.move),after);
    }
    assert.equal(practice.read().state,['layer','placed','solved'][level]);
    if(level===0)assert.equal(canonical,examples[1].start);
    if(level===1)assert.equal(turn(canonical,'x2'),examples[2].start);
  }
}
for(let level=0;level<3;level++){
  const ex=session(level);
  const start=ex.read();
  assert.deepEqual(ex.undo(),start);
  for(const m of ['x','z',"y'","x'",'z2','y2'])ex.move(m);
  for(let n=0;n<40&&!ex.read().done;n++){
    const before=ex.read();
    ex.move('F2');assert.deepEqual(ex.undo(),before);
    ex.move('y');ex.move(ex.read().step.move);
  }
  assert(ex.read().done);
  assert.equal(ex.read().position,replay(start.start,ex.read().turns));
}
const test=session(0);
assert.equal(test.move('F').step,undefined);
assert.deepEqual(test.undo(),session(0).read());
console.log('PASS physical goals, 3 exercises in 24 holds, interrupted patterns, regrips and undo');

// All cubes with four white stickers together, across six directions.
// Independently generate them by permuting the four white pieces and
// four yellow pieces. A layer requires cyclic order on the white side.
// Placement requires the same cyclic shift above and below.
const white=[[3,4,9],[2,8,17],[0,16,21],[1,20,5]];
const yellow=[[13,11,6],[12,19,10],[14,23,18],[15,7,22]];
function arrange(left){
  if(!left.length)return [[]];
  return left.flatMap(x=>arrange(left.filter(n=>n!==x)).map(a=>[x,...a]));
}
const permutations=arrange([0,1,2,3]),counts={face:0,layer:0,placed:0,solved:0};
for(const w of permutations)for(const y of permutations)for(let k=0;k<27;k++){
  const layer=w.every((x,i)=>x===(i+w[0])%4);
  const placed=layer&&w.every((x,i)=>x===y[i]);
  const expected=placed?k?'placed':'solved':layer?'layer':'face';
  const offsets=[k%3,Math.floor(k/3)%3,Math.floor(k/9)];
  offsets.push((9-offsets[0]-offsets[1]-offsets[2])%3);
  const s=[...solved];
  white.forEach((t,i)=>t.forEach((j,b)=>s[j]=solved[white[w[i]][b]]));
  yellow.forEach((t,i)=>t.forEach((j,b)=>s[j]=solved[yellow[y[i]][(b+offsets[i])%3]]));
  const fixed=s.join('');decode(fixed);
  for(const view of ['', 'x', "x'", 'x2', 'z', "z'"]){
    const result=achievement(replay(fixed,view));
    assert.equal(result,expected);counts[result]++;
  }
}
assert.deepEqual(counts,{face:77760,layer:14904,placed:624,solved:24});
console.log('PASS correctly distinguished all 93,312 positions with a white face');

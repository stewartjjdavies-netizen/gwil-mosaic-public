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

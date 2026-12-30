import assert from 'node:assert/strict';
import {replay,solved,turn} from '../two/model.mjs';
import {coaching} from '../two/coaching.mjs';
const start=replay(solved,"R U' F2");
const calls=[];
function example(s,t){
  calls.push([s,t.slice()]);
  const pos=replay(s,t);
  // A caller accidentally mutating the turn array must have no effect.
  t.push('L');
  const lost=pos!==start&&pos!==turn(start,'F2');
  return {stage:'layer',say:lost?'lost':'insert',moves:lost?[]:pos===start?['F2','U',"R'"]:['U',"R'"],
    at:lost||pos===start?0:1,of:lost?0:3,ring:[3,4,9],done:[],back:lost?['x']:[]};
}
const c=coaching(start,example);
assert.deepEqual(calls[0],[start,[]]);
const first=c.read();
assert.equal(first.position,start);
assert.deepEqual(c.undo(),first);
const m=first.moves.shift();first.ring.pop();
assert.equal(c.read().moves.length,3);
assert.deepEqual(c.read().ring,[3,4,9]);
const second=c.move(m);
assert.deepEqual(second.turns,['F2']);
assert.equal(second.at,1);
assert.equal(c.move('x').say,'lost');
assert.deepEqual(calls.at(-1),[start,['F2','x']]);
assert.deepEqual(c.undo(),second);
assert.equal(c.undo().position,start);
for(const m of ['x2','y',"z'",'B','L2',"D'"])c.move(m);
const before=c.read(),again=c.resume();
assert.deepEqual(calls.at(-1),[before.position,[]]);
assert.equal(again.position,before.position);
assert.equal(c.undo().position,again.position);
assert.equal(c.reset().position,start);
for(const m of ['F2','U',"R'"])c.move(m);
assert.equal(c.read().position,solved);
assert.equal(c.read().say,'solved');
assert.equal(c.undo().position,turn(solved,'R'));
assert.equal(coaching(turn(solved,'z'),null).read().say,'solved');
for(const broken of [null,()=>{throw Error()},()=>({...example(start,[]),ring:[24]}),
  ()=>({...example(start,[]),moves:['M']}),()=>({...example(start,[]),say:'solved'}),()=>({...example(start,[]),stage:'',done:true})]){
  assert.equal(coaching(start,broken).read().say,'unavailable');
}
assert.throws(()=>coaching(solved.slice(1),example));
console.log('PASS held positions, regrips, grouped turns, undo, restart at current or original, unavailable advice');

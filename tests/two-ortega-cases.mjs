// Run with node tests/two-ortega-cases.mjs
import assert from 'node:assert/strict';
import {solved, replay, decode} from '../two/model.mjs';
import '../two-ortega-cases.js';

const {oll, pbl, next} = globalThis.TwoOrtegaCases;
assert.equal(oll.length, 7);
assert.equal(pbl.length, 5);
const all = [...oll, ...pbl];
for (const field of ['id', 'name', 'cue']) assert.equal(new Set(all.map(e => e[field])).size, 12);
const legal = turns => turns.every(m => /^[URFDLB][2']?$/.test(m));
const sides = [4, 8, 16, 20];
const flat = (s, i) => new Set(s.slice(i, i+4)).size === 1;
const finished = s => [0, 12, ...sides].every(i => flat(s, i));
const count = (s, offset) => sides.filter(i => s[i+offset] === s[i+offset+1]).length;
const signature = s => [count(s,0), count(s,2)].sort().join('');
const pblIds = {'00':'diagonal-both','01':'adjacent-diagonal','04':'diagonal-one',
  '11':'adjacent-both','14':'adjacent-one'};
const apply = (s, plan) => {
  const turns = [...plan.lead, ...plan.moves, ...plan.finish];
  assert(legal(turns));
  return replay(s, turns);
};
assert.equal(next(replay(solved, ['F']), replay).stage, 'face');
assert.equal(next('bad', replay), null);

// All 24 choices of colours, using the model to pick a hold before scrambling.
const holds = new Set([solved]);
for (const s of holds) for (const axis of ['x','y']) holds.add(replay(s, [axis]));
assert.equal(holds.size, 24);
for (const start of holds) for (const e of all) {
  assert(legal(e.setup) && legal(e.moves));
  const s = replay(start, e.setup);
  decode(s);
  assert(!finished(s) && flat(s, 12));
  assert.equal(replay(s, e.moves), start, e.name);
  const plan = next(s, replay);
  assert.equal(plan.id, e.id);
  assert.deepEqual(plan.lead, []);
  assert.deepEqual(plan.moves, e.moves);
  assert.equal(apply(s, plan), start);
}

// Every legal state with D on the bottom: each layer has 4! arrangements
// and the top has 3^3 independent twists. The last twist balances the rest.
const corners = [[3,4,9],[2,8,17],[0,16,21],[1,20,5],[13,11,6],[12,19,10],[15,7,22],[14,23,18]];
function permutations(a) {
  return a.length ? a.flatMap(x => permutations(a.filter(v => v !== x)).map(p => [x,...p])) : [[]];
}
const seen = new Set(), classes = new Map(), layers = new Set();
for (const hi of permutations([0,1,2,3])) for (const lo of permutations([4,5,6,7])) {
  for (let n = 0; n < 27; n++) {
    const twists = [n%3, Math.floor(n/3)%3, Math.floor(n/9)];
    twists.push((9-twists.reduce((a,b)=>a+b))%3);
    const a = [...solved];
    [...hi, ...lo].forEach((piece,i) => corners[i].forEach((j,k) => {
      a[j] = solved[corners[piece][(k+(twists[i]||0))%3]];
    }));
    let s = a.join('');
    decode(s);
    seen.add(s);
    let plan = next(s, replay);
    if (n) {
      // Independent orbit key from the four twists up to cyclic order.
      const word = twists.join('');
      const orbit = twists.map((_,i) => (word+word).slice(i,i+4)).sort()[0];
      assert.equal(plan.stage, 'oll');
      if (!classes.has(orbit)) classes.set(orbit, plan.id);
      assert.equal(classes.get(orbit), plan.id);
      s = apply(s, plan);
      assert.equal(s.slice(0,4), 'UUUU');
      assert.equal(s.slice(12,16), 'DDDD');
      plan = next(s, replay);
    }
    const key = signature(s);
    if (key === '44') assert.equal(plan.stage, finished(s) ? 'done' : 'align');
    else {
      assert.equal(plan.stage, 'pbl');
      assert.equal(plan.id, pblIds[key]);
      layers.add(plan.id);
    }
    assert(finished(apply(s, plan)), s);
  }
}
assert.equal(seen.size, 15552);
assert.equal(classes.size, 7);
assert.deepEqual(new Set(classes.values()), new Set(oll.map(e => e.id)));
assert.deepEqual(layers, new Set(pbl.map(e => e.id)));
console.log('PASS 7 OLL and 5 PBL, 288 setup replays in 24 holds, 15,552 legal first-face states, no rotation moves');

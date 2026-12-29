import assert from 'node:assert/strict';
import '../cube-check.js';
import '../scan-core.js';

const {balance,repair,turn}=ScanCore;
const faces='URFDLB';
const locked=[...faces.repeat(8)].slice(2);
// Both samples prefer U. The second has much more to lose by switching.
assert.deepEqual(balance([[1,2,9,9,9,9],[0,8,9,9,9,9]],locked),['R','U']);
assert.equal(balance([],Array(48).fill('R')),null);
assert.equal(repair(CubeCheck.solved),null);
let cube=CubeCheck.replay(CubeCheck.solved,"B2 L D R' U F2 L2 D'");
function rotate(s,i,k){
  return s.slice(0,i)+turn([...s.slice(i,i+9)],k).join('')+s.slice(i+9);
}
for(let i=0;i<54;i+=9)for(let k=1;k<=3;k++){
  const input=rotate(cube,i,k);
  const r=repair(input);
  assert.equal(r?.cube,cube);
  assert.equal(r.turns[i/9],4-k);
}
assert.equal(repair(rotate(rotate(cube,0,1),36,2)).cube,cube);
const flipped=[...CubeCheck.solved];
[flipped[5],flipped[10]]=[flipped[10],flipped[5]];
assert.equal(repair(flipped.join('')),null);
console.log('PASS assignment, fixed edits, rotations and impossible input');

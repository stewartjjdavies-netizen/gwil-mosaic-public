import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import '../games/cube-slider-core.js';
import '../games/triangle-slider-core.js';
import {make,shapes} from '../games/mosaic-pyraminx-faces.mjs';
const S=globalThis.CubeSliderCore,T=globalThis.TriangleSliderCore;
const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const squareHashes=['4861493f94f7452fe7de9fc3e1a96ed9871ec3d4072b96807ad7cef6aabb7541','64468c26b4564c07a2bc6d0190a3207b31582eb1278299a90bcab06de2957ac0','f58ee8c8181938edd64d44b326b8a4b7605275c24f024f6d5a68adf86fb6c9df'];
const triangleHashes=['e02e13b120d1e45ba2e15115a99d3c99b515fc9e43556ea3691fd01266f985d1','d704daeebfd5b461c64e6c5758fcd6ce33093c0a29f1c855d19f40902b5dcf01','deb31042480af1dab19650e962362c9bfa8a5cf136ca93cbb9260f1578097f3e'];
const registered={};globalThis.CubeGames={add:g=>registered[g.id]=g};await import('../games/cube-slider.js');
const centroid=ps=>ps.reduce(([x,y],[a,b])=>[x+a/ps.length,y+b/ps.length],[0,0]);
const physicalOrder=shapes.pinwheel.find(p=>p.up).cells.map((p,i)=>[centroid(p),i]).sort((a,b)=>Math.round(a[0][1]*1e4)-Math.round(b[0][1]*1e4)||a[0][0]-b[0][0]).map(x=>x[1]);
for(const n of S.SIZES){
 assert.equal(hash(Array.from({length:80},(_,i)=>S.bankPuzzle(n,i))),squareHashes[n-2]);
 const size=S.bankSize(n);assert(size>3000);const ids=new Set(),keys=new Set();
 for(let i=0;i<size;i++){const p=S.bankPuzzle(n,i);const k=p.target+'|'+p.start;assert(!keys.has(k));keys.add(k);
  let b=p.start;for(const move of p.solution){assert(!S.won(b,n,p.target));b=S.slide(b,p.width,move);assert(b)}assert(S.won(b,n,p.target));}
 let a=null,first;
 for(let i=0;i<size;i++){
  a=S.nextAttempt(n,a,'new',445233);if(i===0)first=a.bankIndex;assert(!ids.has(a.bankIndex));ids.add(a.bankIndex);
  assert(S.validAttempt(a,n));assert.deepEqual(S.nextAttempt(n,a,'restart'),a);
  a=S.restore({version:1,active:n,attempts:{[n]:a}}).data.attempts[n];assert(a);
 }
 assert.equal(S.nextAttempt(n,a,'new').bankIndex,first);
 const saved=S.nextAttempt(n,S.createBank(n,13),'new',22);assert.notEqual(saved.bankIndex,13);
 const migrated=registered.cubeSlider.join({version:1,active:n,attempts:{[n]:saved}},null);assert.deepEqual(migrated.attempts[n],saved);
 const wrong={...saved,deckTurn:saved.deckTurn+1};assert(!S.validAttempt(wrong,n));
 console.log('Square',n,size,'unique; original IDs, all paths, full shuffle/restore/restart passed');
}
for(const l of T.LEVELS){
 const size=T.bankSize(l);assert(size>=1900);assert.equal(hash(Array.from({length:12},(_,i)=>{const p=T.puzzle(l,i);return [p.pattern,p.start,p.path]})),triangleHashes[l]);
 const ids=new Set(),keys=new Set();let a=null,first;
 for(let i=0;i<size;i++){
  const p=T.puzzle(l,i);const k=p.pattern+'|'+p.start;assert(!keys.has(k));keys.add(k);
  const mapped=Array(9);physicalOrder.forEach((j,k)=>mapped[j]=p.pattern[k]);assert(make(mapped.join('')));
  a=T.nextAttempt(l,a,'new',998342);if(i===0)first=a.index;assert(!ids.has(a.index));ids.add(a.index);assert(T.valid(a,l));assert.deepEqual(T.nextAttempt(l,a,'restart'),a);
  a=T.restore({version:1,active:l,attempts:{[l]:a}}).data.attempts[l];assert(a);
 }
 assert.equal(T.nextAttempt(l,a,'new').index,first);
 const saved=T.nextAttempt(l,T.create(l,3),'new',887);assert.notEqual(saved.index,3);assert.deepEqual(T.join({version:1,active:l,attempts:{[l]:saved}},null).attempts[l],saved);
 assert(!T.valid({...saved,deckTurn:saved.deckTurn+1},l));
 console.log('Triangle',l,size,'unique; original IDs, legal faces, full shuffle/restore/restart passed');
}
function squareFinish(a){const p=S.puzzleFor(a);for(const i of p.solution)a=S.step(a,i,p);return a}
function triangleFinish(a){for(const i of T.puzzle(a.level,a.index).path)a=T.step(a,i);return a}
for(const n of S.SIZES){
 const a=squareFinish(S.createBank(n,3)),b=squareFinish(S.nextAttempt(n,a,'new',999)),c=squareFinish(S.nextAttempt(n,b,'new'));
 const state=a=>({version:1,active:n,attempts:{[n]:a}});
 assert.deepEqual(registered.cubeSlider.join(state(a),state(b)).attempts[n],b);
 assert.deepEqual(registered.cubeSlider.join(state(b),state(c)).attempts[n],c);
 assert.equal(registered.cubeSlider.join(state(S.nextAttempt(n,b,'restart')),state(c)).attempts[n].finished,false);
}
for(const l of T.LEVELS){
 const a=triangleFinish(T.create(l,3)),b=triangleFinish(T.nextAttempt(l,a,'new',999)),c=triangleFinish(T.nextAttempt(l,b,'new'));
 const state=a=>({version:1,active:l,attempts:{[l]:a}});
 assert.deepEqual(T.join(state(a),state(b)).attempts[l],b);assert.deepEqual(T.join(state(b),state(c)).attempts[l],c);
}
console.log('Legacy/new and same-deck backup merges passed');

import assert from 'node:assert/strict';
let game;
globalThis.CubeGames={add:g=>game=g};
await import('../games/unfolded-pyraminx-model.js');
await import('../games/unfolded-pyraminx.js');
await import('../games/unfolded.js');
await import('../games/unfolded-levels.js');
const {Unfolded:C,UnfoldedPyraminx:P,UnfoldedLevels:L}=globalThis;
let seed=197;
const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
let count=0;
for(const p of game.puzzles){
 const tri=p==='pyraminx',engine=tri?P:C;
 const old=tri?P.fresh(4,random):C.newPuzzle(+p[0],3,random);
 old.history=[tri?'r':p==='3x3'?'M':'R'];
 const raw=L.put(null,p,0,old);
 let local=raw,remote=null;
 for(let l=1;l<=5;l++){
  for(let i=0;i<100;i++){
   const a=L.generate(p,l,random);
   assert.equal(a.scramble.length,L.lengths[p][l-1]);
   if(l===1)assert.deepEqual(a.scramble,['R']);
   assert.equal(a.scramble.some(m=>/^[MES]/.test(m)),p==='3x3'&&l===5);
   assert.equal(a.scramble.some(m=>/^[ulrb]/.test(m)),tri&&l>=4);
   assert(!engine.done(a));
   assert.deepEqual(L.read(L.put(raw,p,l,a),p,l),a);
   const path=engine.solvePath(a);
   assert(path.every(m=>L.allowed(p,l,m)));
   assert(engine.done({...a,history:path}));
   count++;
  }
  const a=L.generate(p,l,random);
  if(l%2)local=L.put(local,p,l,a);else remote=L.put(remote,p,l,a);
  if(l<=3&&p!=='2x2'){
   const bad={...a,history:[tri?'l':'S']};
   assert.equal(L.read(L.put(raw,p,l,bad),p,l),null);
  }
 }
 const merged=game.join(local,remote,p);
 assert.deepEqual(L.read(merged,p,0),old);
 for(let l=1;l<=5;l++)assert.deepEqual(L.read(merged,p,l),L.read(l%2?local:remote,p,l));
 const demo={...L.read(merged,p,2),assisted:true,shown:true};
 const after=L.put(merged,p,2,demo);
 assert.deepEqual(L.read(game.join(null,after,p),p,2),demo);
 assert.deepEqual(L.read(after,p,0),old);
}
const a=L.generate('3x3',5,random),b=L.generate('2x2',3,random);
const together=game.join(L.put(null,'3x3',5,a),L.put(null,'2x2',3,b),'3x3');
assert.deepEqual(L.read(together,'2x2',3),b);
assert.deepEqual(L.read(together,'3x3',5),a);
console.log('PASS',count,'Unfolded starts and solutions, legal inputs, separate saves, legacy and backup joins');

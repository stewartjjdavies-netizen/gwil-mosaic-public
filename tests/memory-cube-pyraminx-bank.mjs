import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {solved,moves,apply,inverse} from '../pyraminx/model.mjs';
import {inspect,exactSolve} from '../pyraminx/solver.mjs';
const base=new URL('../',import.meta.url),path=new URL('games/memory-cube-pyraminx-bank.js',base);
if(process.argv.includes('--generate')){
 let seed=0x4d454d50;const random=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;};
 const levels=Array.from({length:5},(_,i)=>{
  const d=i+1;if(d===1)return moves.map(m=>({route:m,cube:apply(solved,[m])}));
  const seen=new Set(),rows=[];
  while(rows.length<40){
   const route=[];while(route.length<d){const m=moves[random(moves.length)];if(route.at(-1)?.[0]!==m[0])route.push(m);}
   const cube=apply(solved,route);
   if(seen.has(cube)||exactSolve(cube).moves.length!==d)continue;
   seen.add(cube);rows.push({route:route.join(' '),cube});
  }
  return rows;
 });
 fs.writeFileSync(path,"// Exact Pyraminx Memory Cube targets (layer and tip turns). Generate: node tests/memory-cube-pyraminx-bank.mjs --generate\n(function(root){'use strict';root.MemoryCubePyraminxBank="+JSON.stringify({version:1,levels},null,1)+";})(globalThis);\n");
}
const ctx=vm.createContext({});
vm.runInContext(fs.readFileSync(new URL('games/unfolded-pyraminx-model.js',base),'utf8'),ctx);
vm.runInContext(fs.readFileSync(path,'utf8'),ctx);
const sync=ctx.UnfoldedPyraminxModel;
let n=0;for(const [i,rows] of ctx.MemoryCubePyraminxBank.levels.entries()){
 assert.equal(rows.length,i===0?16:40);const seen=new Set();
 for(const {route,cube} of rows){
  const seq=route.split(' '),check=inspect(cube),answer=exactSolve(cube);
  assert.equal(seq.length,i+1);assert.ok(check.ok);assert.equal(check.goal,solved);
  assert.equal(apply(solved,seq),cube);assert.equal(sync.replay(sync.solved,seq),cube);
  assert.equal(apply(cube,seq.slice().reverse().map(inverse)),solved);
  assert.equal(answer.moves.length,i+1);assert.equal(apply(cube,answer.moves),solved);
  assert.ok(!seen.has(cube));seen.add(cube);n++;
 }
}
console.log(n,'unique exact Pyraminx Memory targets and synchronous model replays passed.');

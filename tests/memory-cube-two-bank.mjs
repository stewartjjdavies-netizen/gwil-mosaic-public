import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {solved,replay,decode} from '../two/model.mjs';
import {build,index,solve} from '../two/solver.mjs';
const root=new URL('../',import.meta.url),bankPath=new URL('games/memory-cube-two-bank.js',root);
const moves=[...'URFDLB'].flatMap(f=>[f,f+'2',f+"'"]),table=build();
if(process.argv.includes('--generate')){
 let seed=0x4d454d32;const random=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;};
 const levels=Array.from({length:5},(_,i)=>{
  const d=i+1;if(d===1)return moves.map(m=>({route:m,cube:replay(solved,[m])}));
  const seen=new Set(),rows=[];
  while(rows.length<40){
   const route=[];while(route.length<d){const m=moves[random(18)];if(route.at(-1)?.[0]!==m[0])route.push(m)}
   const cube=replay(solved,route);if(seen.has(cube)||table[index(cube)]!==d)continue;
   seen.add(cube);rows.push({route:route.join(' '),cube});
  }
  return rows;
 });
 fs.writeFileSync(bankPath,'// Exact 2×2 Memory Cube target bank. Generate: node tests/memory-cube-two-bank.mjs --generate\n(function(root){\'use strict\';root.MemoryCubeTwoBank='+JSON.stringify({version:1,levels},null,1)+';})(globalThis);\n');
}
const ctx=vm.createContext({});vm.runInContext(fs.readFileSync(bankPath,'utf8'),ctx);
let n=0;for(const [i,rows] of ctx.MemoryCubeTwoBank.levels.entries()){
 const seen=new Set();assert.equal(rows.length,i===0?18:40);
 for(const {route,cube} of rows){
  assert.equal(route.split(' ').length,i+1);
  assert.equal(replay(solved,route),cube);decode(cube);
  assert.equal(table[index(cube)],i+1);assert.equal(solve(cube,table).length,i+1);
  assert.ok(!seen.has(cube));seen.add(cube);n++;
 }
}
console.log(n,'unique, exact distance 2×2 Memory Cube targets.');

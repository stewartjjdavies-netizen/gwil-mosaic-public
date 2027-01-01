import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
import {solved,replay} from '../two/model.mjs';import {build,index} from '../two/solver.mjs';
const root=new URL('../',import.meta.url),read=p=>fs.readFileSync(new URL(p,root),'utf8');
const ctx=vm.createContext({});for(const p of ['games/pocket-model.js','games/blind-spot-two-math.js'])vm.runInContext(read(p),ctx);
const M=ctx.BlindSpotTwoMath,C=ctx.CubeGameTwo,moves=[...'URFDLB'].flatMap(f=>[f,f+'2',f+"'"]),table=build();
const mins=[2,4,6,8,10],maxs=[3,5,7,9,12],file=new URL('games/blind-spot-two-bank.js',root);
assert.equal(M.analyze('?'.repeat(24)).count,88179840n);assert.equal(M.analyze(solved).count,1n);
if(process.argv.includes('--generate')){
 let seed=0x424c4432;const random=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;};const seen=new Set();
 const levels=mins.map((min,l)=>{
  const rows=[];while(rows.length<30){
   const route=[];while(route.length<l+2){const m=moves[random(18)];if(route.at(-1)?.[0]!==m[0])route.push(m)}
   const cube=replay(solved,route);if(seen.has(cube)||table[index(cube)]!==l+2)continue;
   const n=min+rows.length%(maxs[l]-min+1),p=Array.from({length:24},(_,i)=>i);
   for(let j=23;j;j--){const k=random(j+1);[p[j],p[k]]=[p[k],p[j]]}
   const mask=[];for(const i of p){if(M.analyze(M.partial(cube,[...mask,i])).count===1n)mask.push(i);if(mask.length===n)break}
   if(mask.length!==n)continue;
   seen.add(cube);rows.push({cube,mask:mask.sort((a,b)=>a-b),route:route.join(' ')});
  }return rows;
 });
 fs.writeFileSync(file,"// Exact 2×2 Blind Spot targets and certified unique masks.\n(function(root){'use strict';root.BlindSpotTwoBank="+JSON.stringify({version:1,levels},null,1)+";})(globalThis);\n");
}
vm.runInContext(fs.readFileSync(file,'utf8'),ctx);let n=0,checks=0;
const seen=new Set();for(const [l,rows] of ctx.BlindSpotTwoBank.levels.entries()){
 assert.equal(rows.length,30);
 for(const r of rows){assert.equal(replay(solved,r.route),r.cube);assert.equal(table[index(r.cube)],l+2);assert.ok(!seen.has(r.cube));seen.add(r.cube);
  assert.ok(r.mask.length>=mins[l]&&r.mask.length<=maxs[l]);assert.equal(M.analyze(M.partial(r.cube,r.mask)).count,1n);
  const mask=M.makeMask(r.cube,r.mask);let cube=r.cube;
  for(const m of [...moves,...r.route.split(' ').reverse().map(x=>x.endsWith('2')?x:x.endsWith("'")?x[0]:x+"'")]){
   cube=C.replay(cube,[m]);const p=M.partial(cube,mask(cube));assert.equal(M.analyze(p).count,1n);assert.equal(M.visibleSolved(p),M.isSolved(cube));checks++;
  }
  n++;
 }
}
console.log(n,'exact 2×2 Blind Spot targets; '+checks+' dynamic unique-completion checks.');

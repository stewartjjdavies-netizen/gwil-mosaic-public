import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {solved,moves,apply,stickers} from '../pyraminx/model.mjs';
import {inspect,exactSolve} from '../pyraminx/solver.mjs';
const base=new URL('../',import.meta.url),file=new URL('games/plot-twist-pyraminx-bank.js',base);
const depths=[3,4,5,6,8],edges=[];
for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)
 edges.push(stickers.filter(s=>s.kind==='edge'&&s.bands[a]===1&&s.bands[b]===1).map(s=>s.id));
const surprises=[];
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
 const mark=[...edges[i],...edges[j]].sort((a,b)=>a-b),state=[...solved];
 for(const [a,b] of [edges[i],edges[j]])[state[a],state[b]]=[state[b],state[a]];
 const cube=state.join(''),answer=exactSolve(cube);
 assert.ok(answer.ok);assert.equal(answer.goal,solved);assert.equal(answer.moves.length,8);assert.equal(apply(cube,answer.moves),solved);
 surprises.push({cube,mark,distance:8});
}
assert.equal(surprises.length,15);
if(process.argv.includes('--generate')){
 let seed=0x50545750;const random=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;};
 const levels=depths.map(d=>{
  const seen=new Set(),rows=[];
  while(rows.length<40){
   const route=[];while(route.length<d+2){const m=moves[random(moves.length)];if(route.at(-1)?.[0]!==m[0])route.push(m);}
   const cubes=[0,1,2].map(k=>apply(solved,route.slice(0,d+k)));
   if(cubes.some((s,k)=>seen.has(s)||exactSolve(s).moves.length!==d+k))continue;
   cubes.forEach(s=>seen.add(s));rows.push({route:route.join(' '),cubes});
  }
  return rows;
 });
 fs.writeFileSync(file,"// Pyraminx Plot Twist: exact layer+tip distances; expert surprises flip two legal edges.\n(function(root){'use strict';root.PlotTwistPyraminxBank="+JSON.stringify({version:1,levels,surprises},null,1)+";})(globalThis);\n");
}
const ctx=vm.createContext({});vm.runInContext(fs.readFileSync(new URL('games/unfolded-pyraminx-model.js',base),'utf8'),ctx);vm.runInContext(fs.readFileSync(file,'utf8'),ctx);
const M=ctx.UnfoldedPyraminxModel,bank=ctx.PlotTwistPyraminxBank;
let total=0;for(const [i,rows] of bank.levels.entries()){
 assert.equal(rows.length,40);const seen=new Set();
 for(const row of rows){
  const route=row.route.split(' ');assert.equal(route.length,depths[i]+2);
  for(let k=0;k<3;k++){
   const s=row.cubes[k],seq=route.slice(0,depths[i]+k),answer=exactSolve(s);
   assert.ok(inspect(s).ok);assert.equal(answer.goal,solved);assert.equal(apply(solved,seq),s);assert.equal(M.replay(solved,seq),s);
   assert.equal(answer.moves.length,depths[i]+k);assert.equal(apply(s,answer.moves),solved);assert.ok(!seen.has(s));seen.add(s);total++;
  }
 }
}
assert.deepEqual(JSON.parse(JSON.stringify(bank.surprises)),surprises);
for(const row of bank.surprises){assert.deepEqual([...row.cube].flatMap((c,i)=>c!==solved[i]?[i]:[]),[...row.mark]);assert.equal(M.replay(row.cube,exactSolve(row.cube).moves),solved);}
console.log(total,'exact stages and',surprises.length,'legal exactly eight-turn, four-sticker surprises.');

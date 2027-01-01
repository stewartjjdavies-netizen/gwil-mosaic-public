import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {solved,replay,decode} from '../two/model.mjs';
import {build,index} from '../two/solver.mjs';
const root=new URL('../',import.meta.url),file=new URL('games/plot-twist-two-bank.js',root);
const moves=[...'URFDLB'].flatMap(f=>[f,f+'2',f+"'"]),depths=[3,4,5,6,8],table=build();
const permutations=[];function perm(a,r){if(!r.length){permutations.push(a);return}r.forEach((n,i)=>perm([...a,n],r.filter((_,j)=>j!==i)))}
perm([],[0,1,2,3]);
function surprises(){
 const seen=new Set(),rows=[];
 for(let a=0;a<24;a++)for(let b=a+1;b<24;b++)for(let c=b+1;c<24;c++)for(let d=c+1;d<24;d++){
  const mark=[a,b,c,d],v=mark.map(i=>solved[i]);
  for(const p of permutations){
   if(p.some((j,i)=>v[j]===v[i]))continue;
   const s=[...solved];p.forEach((j,i)=>s[mark[i]]=v[j]);const cube=s.join('');
   if(seen.has(cube))continue;
   try{decode(cube);seen.add(cube);rows.push({cube,mark,distance:table[index(cube)]})}catch{}
  }
 }
 return rows;
}
const expected=surprises();assert.equal(expected.length,36);assert.equal(expected.filter(x=>x.distance===10).length,24);assert.equal(expected.filter(x=>x.distance===11).length,12);
if(process.argv.includes('--generate')){
 let seed=0x50545732;const random=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;};
 const levels=depths.map(d=>{
  const seen=new Set(),rows=[];
  while(rows.length<40){
   const route=[];while(route.length<d+2){const m=moves[random(18)];if(route.at(-1)?.[0]!==m[0])route.push(m)}
   const cubes=[0,1,2].map(k=>replay(solved,route.slice(0,d+k)));
   if(cubes.some((s,k)=>seen.has(s)||table[index(s)]!==d+k))continue;
   cubes.forEach(s=>seen.add(s));rows.push({route:route.join(' '),cubes});
  }
  return rows;
 });
 fs.writeFileSync(file,"// 2×2 Plot Twist exact bank (all distances modulo free whole-cube regrips).\n(function(root){'use strict';root.PlotTwistTwoBank="+JSON.stringify({version:1,levels,surprises:expected},null,1)+";})(globalThis);\n");
}
const ctx=vm.createContext({});vm.runInContext(fs.readFileSync(file,'utf8'),ctx);
const bank=ctx.PlotTwistTwoBank;let n=0;
for(const [i,rows] of bank.levels.entries()){
 const seen=new Set();assert.equal(rows.length,40);
 for(const row of rows){
  const route=row.route.split(' ');assert.equal(route.length,depths[i]+2);
  for(let k=0;k<3;k++){
   const s=row.cubes[k];assert.equal(replay(solved,route.slice(0,depths[i]+k)),s);decode(s);
   assert.equal(table[index(s)],depths[i]+k);assert.ok(!seen.has(s));seen.add(s);n++;
  }
 }
}
assert.deepEqual(JSON.parse(JSON.stringify(bank.surprises)),expected);
console.log(n,'exact stages,',expected.length,'four-sticker surprises (24 at 10, 12 at 11).');

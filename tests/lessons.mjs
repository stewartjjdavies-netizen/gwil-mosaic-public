// node tests/lessons.mjs [--prepare] — offline check, no app or browser required.
import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const file=new URL('../quest.js',import.meta.url),source=readFileSync(file,'utf8');
function part(a,b){
 const start=source.indexOf(a),end=source.indexOf(b,start);
 assert(start>=0&&end>start,a);
 return source.slice(start,end)
}
// Use the production permutations and packed routes without starting the UI.
const api=vm.runInNewContext([
 'const Math=globalThis.Math,col={};',
 part('const bank =','const strings='),
 part('suffix=[',';\nconst angles').replace('suffix=', 'const suffix=')+';',
 part('const dailyCodes =','const total=times'),
 part('const decodeRoute=','// Preserve any Par Five'),
 part('const lessonCodes=', 'function stepLabel'),
 part('const frames=', 'const pendingTotals='),
 '({bank,dailyCodes,decodeRoute,standard,indexRoutes,effort,faceIndex,lessonPath,findPath,lessonCodes,moveScore,solve:p=>face(p.reduce(turn,solved))})'
].join('\n'));
const {bank,dailyCodes,decodeRoute,standard,indexRoutes,effort,faceIndex,lessonPath,findPath,lessonCodes,moveScore,solve}=api;
const tokens=[...'RLUDFBz'].flatMap(f=>['','2',"'"].map(s=>f+s));
const encode=path=>path.map(m=>String.fromCharCode(65+tokens.indexOf(m))).join('');
const targets=[...bank,...dailyCodes.flatMap(pool=>pool.split(' ').map(decodeRoute))];
const prepare=process.argv.includes('--prepare');
const search=prepare?indexRoutes(5):null,packed=new Map();
let improved=0;
for(const [target,path] of targets){
 const key=standard(target);
 const next=prepare?search(key,path):lessonPath(target,path);
 assert.equal(solve(next),key);
 assert.equal(moveScore(next),moveScore(path));
 assert(effort(next)<=effort(path));
 assert(next.every(m=>tokens.includes(m)));
 if(effort(next)<effort(path))improved++;
 packed.set(faceIndex(target),encode(next))
}
const result=Array.from(packed,([id,code])=>id.toString(36).padStart(4,'0')+code).join(' ');
if(prepare)writeFileSync(file,source.replace('const lessonCodes="'+lessonCodes+'"','const lessonCodes="'+result+'"'));
else assert.equal(result,lessonCodes,'Regenerate with node tests/lessons.mjs --prepare');
console.log(targets.length,'lessons checked,',improved,'lower effort');
if(!prepare){
 // Independent enumeration of all short sequences, without the solver's
 // pruning, including all four final orientations.
 const best=new Map(),outer=tokens.slice(0,18);
 function visit(path){
  for(const spin of [[],['z'],["z'"],['z2']]){
   const route=path.concat(spin),target=solve(route);
   const cost=100*moveScore(route)+effort(route);
   if(!best.has(target)||cost<best.get(target))best.set(target,cost)
  }
  if(path.length<3)for(const m of outer)visit(path.concat(m))
 }
 visit([]);
 for(const [target,cost] of best){
  const path=lessonPath(target,findPath(target));
  assert.equal(100*moveScore(path)+effort(path),cost,target);
  assert.equal(solve(path),target)
 }
 console.log(best.size,'short targets match exhaustive enumeration');
 for(const [target,n] of [['BBBBBBRBB',3],['BBBBBBBRB',4],['BRBBRBBRB',2]]){
  const path=lessonPath(target,findPath(target));
  assert.equal(moveScore(path),n);
  assert.equal(solve(path),standard(target));
  if(n===4)assert.deepEqual([...path],["R'",'F',"B'",'D'])
 }
 // Exercise the on-device search even for faces that have a prebuilt lesson.
 const custom=indexRoutes();
 for(const [target,path] of targets.filter((_,i)=>i%31===0)){
  if(moveScore(path)>8)continue;
  const key=standard(target),actual=custom(key,path);
  assert.equal(solve(actual),key);
  assert.equal(moveScore(actual),moveScore(path));
  assert.equal(effort(actual),effort(lessonPath(target,path)))
 }
}

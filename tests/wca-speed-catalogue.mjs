// Run: node tests/wca-speed-catalogue.mjs
// WCA notation is preserved. Test actual independent solver/model replay,
// without application UI, storage, or a network request.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import '../cube-check.js';
import '../wca-speed-catalogue.js';
import * as T from '../two/model.mjs';
import * as TS from '../two/solver.mjs';
import * as P from '../pyraminx/model.mjs';
import * as PS from '../pyraminx/solver.mjs';
const M=createRequire(import.meta.url)('../solver/min2phase.js');
const C=globalThis.CubeCheck,W=globalThis.WCASpeedCatalogue;
const inverse=path=>[...path].reverse().map(m=>m.endsWith('2')?m:m.endsWith("'")?m[0]:m+"'");
const table=TS.build(),seen=new Set(),ids=new Set(),summary={};
assert(Object.isFrozen(W));assert(Object.isFrozen(W.competitions));
assert(W.attribution.includes('https://worldcubeassociation.org/results'));
assert(W.comparisonNote.includes('extra scramble'));
assert.deepEqual(Object.keys(W.lists),['3x3','2x2','pyraminx']);
for(const [puzzle,entries] of Object.entries(W.lists)){
 assert(Object.isFrozen(entries));assert.equal(entries.length,15);
 const bests=[],scrambles=new Set();
 for(const e of entries){
  assert(Object.isFrozen(e));assert(Object.isFrozen(e.results));assert(!ids.has(e.id));ids.add(e.id);
  assert.equal(e.puzzle,puzzle);assert.equal(e.round,'Final');assert.equal(e.group,'A');
  assert(e.number>=1&&e.number<=5);assert.equal(e.resultsKind,'published-attempt-slot');
  const comp=W.competitions[e.competition];assert(comp);assert.equal(e.date,comp.date);assert.equal(e.event,comp.event);
  assert(comp.scrambles.endsWith('/'+e.competition+'/scrambles'));assert(comp.results.endsWith('/'+e.competition+'/results/all'));
  const eventId={'3x3':'333','2x2':'222',pyraminx:'pyram'}[puzzle];
  assert.equal(e.id,'wca-'+e.competition+'-'+eventId+'-final-A-'+e.number);
  assert(e.results.length>=2&&e.results.length<=3);const places=new Set();
  for(const r of e.results){assert(Object.isFrozen(r));assert(r.name);assert(Number.isInteger(r.ms)&&r.ms>0&&r.ms%10===0);assert([1,2,3].includes(r.place));assert(!places.has(r.place));places.add(r.place)}
  assert(!scrambles.has(e.scramble));scrambles.add(e.scramble);const path=e.scramble.split(' ');let state,answer;
  if(puzzle==='3x3'){
   assert(path.every(m=>/^[URFDLB]['2]?$/.test(m)));state=C.replay(C.solved,path);assert(C.check(state).ok);assert.notEqual(state,C.solved);
   assert.equal(M.fromScramble(e.scramble),state,'independent WCA facelet replay: '+e.id);
   answer=M.solve(state).trim().split(/\s+/);assert(C.solves(state,answer),e.id);assert(C.solves(state,inverse(path)));
   assert(answer.length>=2);
  }else if(puzzle==='2x2'){
   assert(path.every(m=>/^[URF]['2]?$/.test(m)));assert.equal(path.length,11);
   state=T.replay(T.solved,path);assert.notEqual(state,T.solved);T.decode(state);
   answer=TS.solve(state,table);assert(answer.length>=4&&answer.length<=11);
   assert.equal(T.replay(state,answer),T.solved,'same fixed hold');assert.equal(T.replay(state,inverse(path)),T.solved);
  }else{
   assert(path.every(m=>/^[ULRBulrb]'?$/.test(m)));assert.equal(path.filter(m=>m[0]===m[0].toUpperCase()).length,11);
   state=P.apply(P.solved,path);assert(PS.inspect(state).ok);assert.notEqual(state,P.solved);
   // Both known red/blue colour conventions with the same green-front/yellow-underneath axes.
   for(const letters of ['YBRG','YRBG']){
    const base=[...letters].map(x=>x.repeat(9)).join(''),mixed=P.apply(base,path),r=PS.exactSolve(mixed);
    assert(r.ok,e.id);assert(r.coreLength>=6&&r.coreLength<=11,e.id);
    assert.equal(P.apply(mixed,r.moves),base);assert.equal(P.apply(mixed,inverse(path)),base);answer=r.moves;
   }
  }
  const key=puzzle+':'+state;assert(!seen.has(key),'duplicate state '+e.id);seen.add(key);bests.push(answer.length);
 }
 for(const comp of Object.keys(W.competitions))assert.deepEqual(entries.filter(e=>e.competition===comp).map(e=>e.number),[1,2,3,4,5]);
 summary[puzzle]={entries:entries.length,solutionRange:[Math.min(...bests),Math.max(...bests)]};
}
// Anchor the published results including the DNF omitted from an otherwise valid record.
const lookup=id=>Object.values(W.lists).flat().find(v=>v.id===id);
assert.deepEqual(lookup('wca-WC2025-333-final-A-2').results[0],{name:'Yiheng Wang (王艺衡)',place:1,ms:3800});
assert.deepEqual(lookup('wca-WC2025-222-final-A-4').results[0],{name:'Sujan Feist',place:1,ms:810});
assert.deepEqual(lookup('wca-WC2025-pyram-final-A-4').results[0],{name:'Ezra Shere',place:1,ms:1460});
assert.equal(lookup('wca-Euro2026-222-final-A-5').results.length,2);
assert.equal(lookup('wca-KewbzUKChampionship2026-pyram-final-A-1').results[0].ms,1640);
console.log('PASS 45 distinct WCA final states; every facelet replay and independent solution verified:',summary);

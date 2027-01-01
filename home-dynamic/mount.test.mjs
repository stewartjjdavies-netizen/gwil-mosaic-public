import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {cubes,selected,storePut} from './puzzles.mjs';
import {geometry} from './cubes.mjs';
import {localise} from './words.mjs';
import {CubeHome,homePuzzles,availablePuzzles} from './mount.mjs';
import * as pyra from '../pyraminx/model.mjs';
import {projectCatalogue} from './catalog.mjs';
import data from './design/tiles.json' with {type:'json'};
const here=new URL('.',import.meta.url);
const ctx={};
vm.runInNewContext(fs.readFileSync(new URL('../cube-check.js',here),'utf8'),ctx);
const pocket=process.argv[2]?await import(new URL(process.argv[2],'file://'+process.cwd()+'/')):null;
const db=new Map(),storage={setItem:(k,v)=>db.set(k,v),getItem:k=>db.get(k)};
assert.equal(typeof CubeHome.mount,'function');
assert.deepEqual([...cubes.keys()],['3x3','2x2']);
assert.deepEqual([...homePuzzles.keys()],['3x3','2x2','pyraminx']);
const hostOrder=['3x3','2x2','pyraminx'], gate=can=>({puzzles:()=>hostOrder,can});
assert.deepEqual(availablePuzzles(data,gate(()=>true)),hostOrder);
assert.deepEqual(availablePuzzles(data,gate(()=>false)),hostOrder.slice(0,2));
assert.deepEqual(availablePuzzles(data,gate(()=>undefined)),hostOrder.slice(0,2));
assert.deepEqual(availablePuzzles(data,gate(()=>{throw Error('no host')})),hostOrder.slice(0,2));
for(const lang of ['en-GB','cy','es','zh-Hans','ja']){
  const t=localise({},lang);
  for(const tile of data.rows.flatMap(r=>r.tiles))assert.notEqual(t('tile.'+tile.id),'tile.'+tile.id);
}
// New entries remain hidden unless the host explicitly supports them.
const newIds={
 draw:['3x3','2x2','pyraminx'],mosaics:['3x3','2x2','pyraminx'],chameleon:['3x3','2x2'],
 plotTwist:['3x3','2x2','pyraminx'],solveACube:['3x3','2x2','pyraminx'],
 blindSpots:['3x3','2x2','pyraminx'],memoryCube:['3x3','2x2','pyraminx'],
 unfolded:['3x3','2x2','pyraminx']
};
const projection=(p,can)=>projectCatalogue(data,p,{can});
for(const [id,sizes] of Object.entries(newIds)){
 const tile=data.rows.flatMap(r=>r.tiles).find(t=>t.id===id);
 assert.deepEqual(tile.puzzles,sizes);
 for(const p of data.puzzles){
  assert.equal(projection(p,()=>false).menu.some(x=>x.id===id),false);
  assert.equal(projection(p,()=>undefined).menu.some(x=>x.id===id),false);
  assert.equal(projection(p,()=>undefined).unknown.includes(id),sizes.includes(p));
  assert.equal(projection(p,k=>k===id).menu.filter(x=>x.id===id).length,+sizes.includes(p));
 }
 for(const lang of ['en','cy','es','zh','ja'])assert.notEqual(localise({},lang)('tile.'+id),'tile.'+id);
}
assert.equal(localise({},'cy')('tile.unfolded'),'Dadblygu');
for(const p of ['2x2','pyraminx']){
 const tile=projection(p,k=>k==='solveACube').menu[0];
 assert.equal(tile.titleKey,'home.tile.solveACube.'+p);
 for(const lang of ['en','cy','es','zh','ja']){
  const key='tile.solveACube.'+p;
  assert.notEqual(localise({},lang)(key),key);
 }
}
const primary=projection('3x3',k=>['race','learn','rateMe','solveACube'].includes(k)).rows.filter(r=>r.section==='primary');
assert.deepEqual(primary.map(r=>r.tiles.map(t=>t.id)),[['race','learn'],['rateMe','solveACube']]);
assert.equal(primary[1].tiles[1].family,'orange');
assert.equal(primary[1].tiles[1].icon,'solveACube');
assert.deepEqual(['en','cy','es','zh','ja'].map(lang=>localise({},lang)('tile.solveACube')),['Full Solve','Datrysiad Llawn','Solución completa','完整还原','フルソルブ']);
for(const p of ['3x3','2x2','pyraminx']){
 const both=projection(p,k=>['draw','mosaics'].includes(k)).rows.find(r=>r.section==='pictures');
 assert.deepEqual(both.tiles.map(t=>t.id),['mosaics','draw']);
 assert.equal(both.columns,2);
 for(const id of ['mosaics','draw'])assert.equal(projection(p,k=>k===id).rows.find(r=>r.section==='pictures').columns,1);
}
assert.equal(localise({text:key=>key==='home.solve'?'Test':null},'cy')('solve'),'Test');
assert.equal(localise({},'cy')('solve'),'Datrys');
storePut(storage,'selected','pyraminx');
assert.equal(selected([...cubes.keys()],storage),'3x3');
assert.equal(selected([...homePuzzles.keys()],storage),'pyraminx');
storePut(storage,'selected','2x2');
assert.equal(selected([...cubes.keys()],storage),'2x2');
let count=0;
for(const [id,create] of cubes){
 const model=geometry(Number(id[0])),game=create(id,storage);
 const original=game.position;
 assert.equal(original.slice(0,model.n**2*3),id==='3x3'?'UUUUUUUUURRRRRRRRRFBFFFFFFF':'UUUURRRRFFBF');
 assert(!game.changed);
 const check=()=>{
   const before=game.position;
   const restored=create(id,storage);
   assert.equal(restored.position,before);
   const frames=restored.finish();
   let s=before;
   for(const f of frames){assert.equal(f.from,s);s=model.turn(s,f.move);assert.equal(s,f.to)}
   assert(model.completed(s));
   assert.equal(restored.position,before);
   if(id==='3x3'){
     const labels=Object.fromEntries([...model.faces].map((f,i)=>[before[9*i+4],f]));
     assert(ctx.CubeCheck.check([...before].map(c=>labels[c]).join('')).ok);
   }else if(pocket)pocket.decode(before);
   count++;
 };
 check();
 for(const m of game.allowed){
   assert(game.move(m));check();
   if(id==='2x2'&&pocket)assert.equal(game.position,pocket.turn(original,m));
   game.undo();assert.equal(game.position,original);
 }
 for(let k=0;k<100;k++){game.move(game.allowed[(k*7+Math.floor(k/4))%game.allowed.length]);check()}
 const back=create(id,storage);assert(back.canUndo);back.undo();game.undo();assert.equal(back.position,game.position);
 game.reset();check();assert(!game.canUndo);
 for(const invalid of ['oops', '{}','["x"]','[null]','["R2"]','["R","S","bad"]',JSON.stringify(Array(4097).fill('R'))]){
   storePut(storage,id,invalid);
   assert.equal(create(id,storage).position,original);
 }
 const noSave=create(id,{getItem(){throw Error()},setItem(){throw Error()}});
 assert.equal(noSave.move('R'),false);assert(noSave.changed);
 assert.throws(()=>noSave.move('invalid'));
}
// Exercise the actual registered tetrahedral adapter separately: unlike
// the cubes, it has 120-degree tips/layers and a different canonical string.
{
 const create=homePuzzles.get('pyraminx'),id='pyraminx',game=create(id,storage),original=pyra.apply(pyra.solved,["b'"]);
 assert.equal(game.position,original);assert.deepEqual(game.allowed,pyra.moves);assert(!game.changed);
 function check(){
  const before=game.position,restored=create(id,storage);
  assert.equal(restored.position,before);let state=before;
  for(const f of restored.finish()){assert.equal(f.from,state);state=pyra.turn(state,f.move);assert.equal(f.to,state);}
  assert.equal(state,pyra.solved);assert.equal(restored.position,before);count++;
 }
 check();
 for(const m of game.allowed){assert(game.move(m));assert.equal(game.position,pyra.turn(original,m));check();game.undo();assert.equal(game.position,original);}
 for(let i=0;i<100;i++){game.move(game.allowed[(i*7+Math.floor(i/4))%game.allowed.length]);check();}
 const restored=create(id,storage);assert(restored.canUndo);restored.undo();game.undo();assert.equal(restored.position,game.position);
 game.reset();check();assert(!game.canUndo);
 for(const invalid of ['oops','{}','["x"]','[null]','["R2"]','["R","S","bad"]',JSON.stringify(Array(4097).fill('R'))]){
  storePut(storage,id,invalid);assert.equal(create(id,storage).position,original);
 }
 const noSave=create(id,{getItem(){throw Error()},setItem(){throw Error()}});
 assert.equal(noSave.move('R'),false);assert(noSave.changed);assert.throws(()=>noSave.move('invalid'));
}
assert([...db.keys()].every(k=>k.startsWith('csp.home.v1.')));
console.log(count,'Home state, restore and solve cases. External pocket comparison:',!!pocket);


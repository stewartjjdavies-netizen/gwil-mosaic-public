import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {cubes,selected,storePut} from './puzzles.mjs';
import {geometry} from './cubes.mjs';
import {localise} from './words.mjs';
import {CubeHome} from './mount.mjs';
import {projectCatalogue} from './catalog.mjs';
import data from './design/tiles.json' with {type:'json'};
const here=new URL('.',import.meta.url);
const ctx={};
vm.runInNewContext(fs.readFileSync(new URL('../cube-check.js',here),'utf8'),ctx);
const pocket=process.argv[2]?await import(new URL(process.argv[2],'file://'+process.cwd()+'/')):null;
const db=new Map(),storage={setItem:(k,v)=>db.set(k,v),getItem:k=>db.get(k)};
assert.equal(typeof CubeHome.mount,'function');
assert.deepEqual([...cubes.keys()],['3x3','2x2']);
for(const lang of ['en-GB','cy','es','zh-Hans','ja']){
  const t=localise({},lang);
  for(const tile of data.rows.flatMap(r=>r.tiles))assert.notEqual(t('tile.'+tile.id),'tile.'+tile.id);
}
// New entries remain hidden unless the host explicitly supports them.
const newIds=['draw','plotTwist','chameleon','solveACube','blindSpots'];
const projection=(p,can)=>projectCatalogue(data,p,{can});
for(const id of newIds){
 const tile=data.rows.flatMap(r=>r.tiles).find(t=>t.id===id);
 assert.deepEqual(tile.puzzles,['3x3']);
 assert.equal(projection('3x3',()=>false).menu.some(x=>x.id===id),false);
 assert.equal(projection('3x3',()=>undefined).menu.some(x=>x.id===id),false);
 assert.equal(projection('3x3',()=>undefined).unknown.includes(id),true);
 assert.equal(projection('3x3',k=>k===id).menu.filter(x=>x.id===id).length,1);
 for(const p of ['2x2','pyraminx'])assert.equal(projection(p,()=>true).menu.some(x=>x.id===id),false);
 for(const lang of ['en','cy','es','zh','ja'])assert.ok(localise({},lang)('tile.'+id));
}
// Unfolded is a flat net game, enabled only on the two cube sizes.
const unfolded=data.rows.flatMap(r=>r.tiles).find(t=>t.id==='unfolded');
assert.deepEqual(unfolded.puzzles,['3x3','2x2']);
for(const puzzle of ['3x3','2x2']){
 assert.equal(projection(puzzle,k=>k==='unfolded').menu.filter(x=>x.id==='unfolded').length,1);
 assert.equal(projection(puzzle,()=>false).menu.some(x=>x.id==='unfolded'),false);
 assert.equal(projection(puzzle,()=>undefined).unknown.includes('unfolded'),true);
}
assert.equal(projection('pyraminx',()=>true).menu.some(x=>x.id==='unfolded'),false);
for(const lang of ['en','cy','es','zh','ja'])assert.notEqual(localise({},lang)('tile.unfolded'),'tile.unfolded');
assert.equal(localise({},'cy')('tile.unfolded'),'Dadblygu');
const primary=projection('3x3',k=>['race','learn','rateMe','solveACube'].includes(k)).rows.filter(r=>r.section==='primary');
assert.deepEqual(primary.map(r=>r.tiles.map(t=>t.id)),[['race','learn'],['rateMe','solveACube']]);
assert.equal(primary[1].tiles[1].family,'orange');
assert.equal(primary[1].tiles[1].icon,'solveACube');
assert.deepEqual(['en','cy','es','zh','ja'].map(lang=>localise({},lang)('tile.solveACube')),['Solve a Cube','Datrys Ciwb','Resuelve un cubo','还原魔方','キューブを解く']);
const both=projection('3x3',k=>['draw','mosaics'].includes(k)).rows.find(r=>r.section==='pictures');
assert.deepEqual(both.tiles.map(t=>t.id),['mosaics','draw']);
assert.equal(both.columns,2);
assert.equal(projection('3x3',k=>k==='mosaics').rows.find(r=>r.section==='pictures').columns,1);
assert.equal(localise({text:key=>key==='home.solve'?'Test':null},'cy')('solve'),'Test');
assert.equal(localise({},'cy')('solve'),'Datrys');
storePut(storage,'selected','pyraminx');
assert.equal(selected([...cubes.keys()],storage),'3x3');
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
assert([...db.keys()].every(k=>k.startsWith('csp.home.v1.')));
console.log(count,'Home state, restore and solve cases. External pocket comparison:',!!pocket);


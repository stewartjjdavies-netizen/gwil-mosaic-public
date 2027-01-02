import assert from 'node:assert/strict';
import '../games/pocket-model.js';
import '../pyraminx/saved.js';
import '../games/mosaic-two.js';
import '../games/mosaic-pyraminx.js';
import '../games/one-face-small.js';
import {make,shows} from '../games/mosaic-pyraminx-faces.mjs';
const {CubeOneFace:G,CubeMosaicTwo:M2,CubeMosaicPyraminx:MP,CubeGameTwo:C,PyraminxSaved:P}=globalThis;
const [two,pyra]=['2x2','pyraminx'].map(G.bank);assert.equal(two.length,4);assert.equal(pyra.length,5);
let n=0;
for(const [p,levels] of [['2x2',two],['pyraminx',pyra]]){
 const all=levels.flat();assert.equal(new Set(all).size,all.length);assert(levels.every(g=>g.length>0));
 for(const [i,g] of levels.entries())for(const s of g){const m=G.minimum(p,s);assert(m>=i+1);if(i<levels.length-1)assert.equal(m,i+1);
  if(p==='2x2'){const route=M2.ways().get(s);assert(route.length===m);assert(C.check(C.replay(C.solved,route)).ok);assert(M2.sidesOf(C.replay(C.solved,route)).includes(s));}
  else {const r=make(s);assert(r);assert.equal(r.moves.length,m);assert(shows(P.replay(r.goal,r.moves),s));}
  n++;
 }
 const s=all[0],a={version:1,records:{[s]:{moves:3,ms:2000}}},b={version:1,records:{[s]:{moves:2,ms:3000}}};assert.deepEqual(G.join(a,b,p).records[s],{moves:2,ms:2000});assert(!G.join({version:1,records:{[s]:{moves:0,ms:1}}},null,p));assert.equal(G.note(a,p),'1 / '+all.length);const physical={version:1,records:{[s]:{moves:null,ms:null,real:true}}};assert.deepEqual(G.join(null,physical,p).records[s],{moves:null,ms:null,real:true});assert.deepEqual(G.join(physical,a,p).records[s],{moves:3,ms:2000,real:true});
}
console.log(n+' legal One Face targets & separate record merges passed; levels '+two.map(a=>a.length)+' / '+pyra.map(a=>a.length));
import fs from 'node:fs';import {projectCatalogue} from '../home-dynamic/catalog.mjs';import {arrange,logoOf} from '../home-dynamic/layout.mjs';
const catalogue=JSON.parse(fs.readFileSync(new URL('../home-dynamic/design/tiles.json',import.meta.url)));
for(const p of ['3x3','2x2','pyraminx']){const view=projectCatalogue(catalogue,p,{can:()=>true}),play=arrange(view,p).doors.find(d=>d.id==='play'),group=play.groups.find(g=>g.name==='pictures');assert(group.tiles.some(t=>t.id==='oneFace'));assert.equal(group.tiles.findIndex(t=>t.id==='oneFace'),2);assert.equal(logoOf(group.tiles[2],p),p==='2x2'?'faceTwo':p==='pyraminx'?'facePyra':'face')}
console.log('Same Home pictures-row position and correct logo for all three puzzles');
for(const [p,s,m] of [['2x2','GRYY',2],['pyraminx','BBBBBBBBG',6]]){
 assert(!G.bank(p).flat().includes(s));assert.equal(G.minimum(p,s),m);
 const r={version:1,records:{[s]:{moves:m,ms:1500}}};assert.deepEqual(G.join(null,r,p),r);assert.equal(G.note(r,p),'');
 assert.equal(G.join(null,{version:1,records:{[s]:{moves:m-1,ms:1500}}},p),null);
}
console.log('Unlisted valid patterns retain records without inflating challenge progress');

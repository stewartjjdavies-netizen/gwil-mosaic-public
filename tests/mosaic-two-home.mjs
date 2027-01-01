// Capability gating and the parrot's exact stickers; real browser layout is
// checked on the combined host candidate, not assumed from this canvas spy.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {validateCatalogue,projectCatalogue} from '../home-dynamic/catalog.mjs';
import {localise} from '../home-dynamic/words.mjs';
import {makeStickers} from '../home-dynamic/stickers.mjs';
import {ink} from '../home-dynamic/cubes.mjs';

const data=JSON.parse(fs.readFileSync(new URL('../home-dynamic/design/tiles.json',import.meta.url),'utf8'));
validateCatalogue(data);
const tile=data.rows.flatMap(r=>r.tiles).find(t=>t.id==='mosaics');
assert.deepEqual(tile.puzzles,['3x3','2x2','pyraminx']);
assert.equal(tile.icon,'mosaic');assert.equal(tile.iconByPuzzle,true);
for(const p of data.puzzles)for(const answer of [true,false,undefined]){
 const r=projectCatalogue(data,p,{can:k=>k==='mosaics'?answer:k==='draw'?true:false});
 assert.equal(r.menu.filter(x=>x.id==='mosaics').length,+(answer===true));
 assert.equal(r.menu.filter(x=>x.id==='draw').length,1);
 assert.deepEqual(r.unknown,answer===undefined?['mosaics']:[]);
}
for(const lang of ['en','cy','es','zh','ja']){
 const t=localise({},lang);assert.notEqual(t('tile.mosaics'),'tile.mosaics');assert.notEqual(t('hint.mosaics'),'hint.mosaics');assert.notEqual(t('hint.mosaics.pyraminx'),'hint.mosaics.pyraminx');
}

let canvases=[];
class Canvas{
 constructor(){
  this.fills=[];this.attrs={};const me=this;
  this.ctx=new Proxy({},{get(o,k){
   if(k==='getImageData')return ()=>({data:new Uint8ClampedArray(me.width*me.height*4).fill(255)});
   if(k==='roundRect')return (...r)=>{me.rect=r;};
   if(k==='fill')return ()=>me.fills.push({rect:me.rect,ink:o.fillStyle});
   if(k in o)return o[k];return ()=>{};
  },set(o,k,v){o[k]=v;return true;}});
 }
 getContext(){return this.ctx;}setAttribute(k,v){this.attrs[k]=v;}
}
globalThis.document={createElement(tag){assert.equal(tag,'canvas');const c=new Canvas();canvases.push(c);return c;}};
function art(n){
 canvases=[];const icon=makeStickers({n},{},'')('mosaic');
 assert.equal(icon.width,212);assert.equal(icon.height,212);assert.equal(icon.attrs['aria-hidden'],'true');
 return canvases.find(c=>c.width===552).fills;
}
const oldRows=['....rrrrr....','...rrrwwrr...','..rrrwwbwryy.','..rrrwwwwyy..','..rrrrrrr....','..oryyyrr....','..oymmmmr....','..mmmmmbb....','..bbbbbbr....','..bbbrro.....','.bbb..oo.....','.bb..........','..b..........'];
const colours={r:ink.red,y:ink.yellow,m:ink.green,b:ink.blue,o:ink.orange,w:ink.white};
assert.deepEqual(art(3).map(x=>x.ink),[...oldRows.join('')].filter(c=>c!=='.').map(c=>colours[c]));
// The 2×2's is the same parrot, cut out with nothing behind it, so it can sit on any colour.
assert.deepEqual(art(2).map(x=>x.ink),art(3).map(x=>x.ink));
console.log('Mosaic Home tile: gating, five languages, the same cut-out parrot for the 2×2 and 3×3, Draw gating maintained.');

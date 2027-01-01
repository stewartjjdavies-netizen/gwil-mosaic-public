// Capability gating and exact physical tile faces; real browser layout is
// checked on the combined host candidate, not assumed from this canvas spy.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {validateCatalogue,projectCatalogue} from '../home-dynamic/catalog.mjs';
import {localise} from '../home-dynamic/words.mjs';
import {makeStickers} from '../home-dynamic/stickers.mjs';
import {ink} from '../home-dynamic/cubes.mjs';
import {solved,turn,replay,decode} from '../two/model.mjs';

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
const names={r:'L',y:'U',m:'F',b:'B',o:'R',w:'D'};
assert.deepEqual(art(3).map(x=>x.ink),[...oldRows.join('')].filter(c=>c!=='.').map(c=>colours[c]));
const small=art(2);
assert.equal(small.length,36*5);
const targets=[],byInk=Object.fromEntries(Object.entries(colours).map(([k,v])=>[v,names[k]]));
for(let i=0;i<36;i++){
 const [g,...pixels]=small.slice(i*5,i*5+5);
 assert.equal(g.ink,'#b1bbc8');
 const [x,y,w,h]=g.rect;assert(w>0&&h>0);
 assert(pixels.every(({ink,rect:[a,b,c,d]})=>byInk[ink]&&a>x&&b>y&&a+c<x+w&&b+d<y+h));
 assert(pixels[0].rect[0]<pixels[1].rect[0]&&pixels[0].rect[1]===pixels[1].rect[1]);
 assert(pixels[2].rect[0]===pixels[0].rect[0]&&pixels[2].rect[1]>pixels[0].rect[1]);
 targets.push(pixels.map(z=>byInk[z.ink]).join(''));
}
// Independent face-target BFS, all legal cube turns from solved, matching
// either any of the six faces or one of its four physical rotations.
const pending=new Set(targets),witness=new Map(),visited=new Set([solved]),rot=s=>s[2]+s[0]+s[3]+s[1];
const moves=[...'URF'].flatMap(f=>[f,f+'2',f+"'"]);
let layer=[{s:solved,path:[]}];
for(let depth=0;pending.size&&depth<=4;depth++){
 const next=[];
 for(const {s,path} of layer){
  for(let f=0;f<6;f++){
   let p=s.slice(f*4,f*4+4);
   for(let r=0;r<4;r++){if(pending.delete(p))witness.set(p,{path,f,r});p=rot(p);}
  }
  if(depth<4)for(const m of moves){
   const state=turn(s,m);if(visited.has(state))continue;
   visited.add(state);next.push({s:state,path:[...path,m]});
  }
 }
 layer=next;
}
assert.equal(pending.size,0);
for(const t of targets){
 const {f,r,path}=witness.get(t),state=replay(solved,path);
 decode(state);
 let p=state.slice(f*4,f*4+4);for(let i=0;i<r;i++)p=rot(p);
 assert.equal(p,t);assert(path.length<=4);
}
console.log('2×2 mosaic Home tile: gating, five languages, 36 complete physical faces (max '+Math.max(...[...witness.values()].map(v=>v.path.length))+' turns), unchanged 3×3 parrot paint, Draw gating maintained.');

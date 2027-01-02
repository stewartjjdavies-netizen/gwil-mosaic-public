// Pure contract/art check. The combined candidate still needs real browser checks.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {validateCatalogue,projectCatalogue} from '../home-dynamic/catalog.mjs';
import {localise} from '../home-dynamic/words.mjs';
import {makeStickers} from '../home-dynamic/stickers.mjs';
import {ink} from '../home-dynamic/cubes.mjs';
import {solved,turn,replay,decode} from '../two/model.mjs';

const read=name=>fs.readFileSync(new URL('../'+name,import.meta.url),'utf8');
const data=JSON.parse(read('home-dynamic/design/tiles.json'));
validateCatalogue(data);
const tile=data.rows.flatMap(r=>r.tiles).find(t=>t.id==='draw');
assert.deepEqual(tile.puzzles,['3x3','2x2','pyraminx']);
assert.equal(tile.icon,'draw');assert.equal(tile.iconByPuzzle,true);
assert.equal(tile.route,'draw');
for(const lang of ['en','cy','es','zh','ja']){
 const t=localise({},lang);assert.notEqual(t('tile.draw'),'tile.draw');assert.notEqual(t('hint.draw'),'hint.draw');
}
for(const p of data.puzzles)for(const draw of [true,false,undefined])for(const mosaic of [true,false,undefined]){
 const r=projectCatalogue(data,p,{can:id=>id==='draw'?draw:id==='mosaics'?mosaic:false});
 const want=[...(mosaic===true?['mosaics']:[]),...(draw===true?['draw']:[])];
 assert.deepEqual(r.menu.map(t=>t.id),want);
 const row=r.rows.find(r=>r.section==='pictures');
 assert.equal(row?.columns,want.length||undefined);
 assert.deepEqual(r.unknown,[...(mosaic===undefined?['mosaics']:[]),...(draw===undefined?['draw']:[])]);
}
// Use the real independent game registration and the existing host route expression.
const source=read('quest.js');
const route=source.match(/^ draw:(.*),oneFace:/m)?.[1];
assert.ok(route,'Draw host route exists');
// A missing Pyraminx mosaic dependency must not expose a broken Draw route.
// Load the actual scripts in their index.html order when the dependency exists.
for(const withPyraminx of [false,true]){
 const games3=new Map(),opened=[];
 const sandbox=vm.createContext({CubeGames:{add:g=>games3.set(g.id,g)}});
 if(withPyraminx)vm.runInContext(read('games/mosaic-pyraminx.js'),sandbox);
 vm.runInContext(read('games/draw-two.js'),sandbox);
 assert.deepEqual(Array.from(games3.get('draw').puzzles),withPyraminx?['2x2','pyraminx']:['2x2']);
 const host={games3,gamePuzzles:id=>games3.get(id)?.puzzles||[],boardUp:null,
  fromMosaics:arg=>opened.push(['original',arg]),openGame:(id,opts)=>opened.push([id,opts.puzzle])};
 const routes=vm.runInNewContext(route,host);
 assert.equal(typeof routes['3x3'],'function');assert.equal(typeof routes['2x2'],'function');
 assert.equal(typeof routes.pyraminx,withPyraminx?'function':'boolean');
 if(!withPyraminx)assert.equal(routes.pyraminx,false);
 routes['3x3']();routes['2x2']();if(withPyraminx)routes.pyraminx();
 assert.deepEqual(opened,[['original','drawOwn'],['draw','2x2'],...(withPyraminx?[['draw','pyraminx']]:[])]);
 assert.equal(host.boardUp,'home');
 games3.delete('draw');assert.equal(routes['2x2'],false);assert.equal(routes.pyraminx,false);
 assert.equal(typeof routes['3x3'],'function');
}

// Record the actual canvas paint calls, including the original 3×3 artwork.
let canvases=[];
class Canvas{
 constructor(){
  const me=this;this.fills=[];this.attrs={};
  this.ctx=new Proxy({},{get(o,k){
   if(k==='getImageData')return ()=>({data:new Uint8ClampedArray(me.width*me.height*4).fill(255)});
   if(k==='roundRect')return (...r)=>{me.rect=r};
   if(k==='fill')return p=>me.fills.push({rect:p?null:me.rect,ink:o.fillStyle,path:p?.d});
   if(k in o)return o[k];return ()=>{};
  },set(o,k,v){o[k]=v;return true}});
 }
 getContext(){return this.ctx}setAttribute(k,v){this.attrs[k]=v}
}
globalThis.Path2D=class{constructor(d){this.d=d}};
globalThis.document={createElement(tag){assert.equal(tag,'canvas');const c=new Canvas();canvases.push(c);return c}};
function art(n){
 canvases=[];const icon=makeStickers({n},{},'')('draw');
 assert.equal(icon.width,212);assert.equal(icon.height,212);assert.equal(icon.attrs['aria-hidden'],'true');
 return canvases.find(c=>c.width===552).fills;
}
const colours={r:ink.red,y:ink.yellow,m:ink.green,b:ink.blue,o:ink.orange,w:ink.white};
const old=art(3),oldRows=['..yy.','.yyyy','yymy.','.mmm.','..mb.'];
assert.deepEqual(old.map(x=>x.ink),['w',...[...oldRows.join('')].filter(c=>c!=='.'),'o','r','y','r','y','r'].map(c=>colours[c]));
const small=art(2);
assert.deepEqual(small[0],old[0]);assert.deepEqual(small.slice(-6),old.slice(-6));
assert.equal(small.length,1+9*5+6);
const names={r:'L',y:'U',m:'F',b:'B',o:'R',w:'D'};
const byInk=Object.fromEntries(Object.entries(colours).map(([k,v])=>[v,names[k]])),targets=[];
for(let i=0;i<9;i++){
 const [g,...pixels]=small.slice(1+i*5,1+i*5+5);
 assert.equal(g.ink,'#b1bbc8');
 const [x,y,w,h]=g.rect;
 assert.deepEqual([x,y,w,h],[7+(i%3)*17,27+Math.floor(i/3)*17,16,16]);
 assert(pixels.every(({ink,rect:[a,b,c,d]})=>byInk[ink]&&a>x&&b>y&&a+c<x+w&&b+d<y+h));
 assert(pixels[0].rect[0]<pixels[1].rect[0]&&pixels[0].rect[1]===pixels[1].rect[1]);
 assert(pixels[2].rect[0]===pixels[0].rect[0]&&pixels[2].rect[1]>pixels[0].rect[1]);
 targets.push(pixels.map(z=>byInk[z.ink]).join(''));
}
// Independent legal-turn witness search, allowing all visible faces and rotations.
const pending=new Set(targets),witness=new Map(),seen=new Set([solved]),rot=s=>s[2]+s[0]+s[3]+s[1];
const moves=[...'URF'].flatMap(f=>[f,f+'2',f+"'"]);
let layer=[{s:solved,path:[]}];
for(let depth=0;pending.size&&depth<=4;depth++){
 const next=[];
 for(const {s,path} of layer){
  for(let f=0;f<6;f++){
   let p=s.slice(f*4,f*4+4);
   for(let r=0;r<4;r++){if(pending.delete(p))witness.set(p,{path,f,r});p=rot(p)}
  }
  if(depth<4)for(const m of moves){
   const state=turn(s,m);if(seen.has(state))continue;
   seen.add(state);next.push({s:state,path:[...path,m]});
  }
 }
 layer=next;
}
assert.equal(pending.size,0);
for(const t of targets){
 const {f,r,path}=witness.get(t),state=replay(solved,path);decode(state);
 let p=state.slice(f*4,f*4+4);for(let i=0;i<r;i++)p=rot(p);
 assert.equal(p,t);assert(path.length<=4);
}
console.log('Draw Home: 27 capability cases, five languages, real registration and routing, nine complete legal 2×2 faces (max '+Math.max(...[...witness.values()].map(w=>w.path.length))+' turns), preserved 3×3 colours and shared crayon.');

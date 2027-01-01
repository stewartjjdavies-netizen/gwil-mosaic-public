// Pure Home contract and Pyraminx drawing call regression. Browser integration
// runs separately against Claude's combined candidate.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {validateCatalogue,projectCatalogue} from '../home-dynamic/catalog.mjs';
import {localise} from '../home-dynamic/words.mjs';
import {pyraminx,large} from '../home-dynamic/pyraminx.mjs';
import {solved,apply} from '../pyraminx/model.mjs';
import {camera,projectedStickers} from '../pyraminx/board.mjs';
const root=new URL('../',import.meta.url),read=p=>fs.readFileSync(new URL(p,root),'utf8'),data=JSON.parse(read('home-dynamic/design/tiles.json'));
validateCatalogue(data);
const langs=['en','cy','es','zh','ja'];
const source=read('games/solve-a-cube.js');
const actualTitles={
 '3x3':source.match(/\btitle:'([^']+)'/)[1].split('|'),
 '2x2':source.match(/'2x2_title':'([^']+)'/)[1].split('|'),
 pyraminx:source.match(/pyraminx_title:'([^']+)'/)[1].split('|')
};
for(const puzzle of data.puzzles)for(const can of [false,undefined,true]){
 const result=projectCatalogue(data,puzzle,{can:key=>key==='solveACube'?can:['myArt','myStats'].includes(key)});
 const e=result.menu.find(x=>x.id==='solveACube');
 assert.equal(!!e,can===true);
 for(const id of ['myArt','myStats'])assert.equal(result.menu.find(x=>x.id===id).shared,true);
 if(!e)continue;
 assert.equal(e.icon,'solveACube');assert.equal(e.iconByPuzzle,true);assert.equal(e.shared,undefined);
 for(let i=0;i<langs.length;i++){
  const t=localise({},langs[i]);const label=t(e.titleKey.slice(5),e.label);
  // Home already says which puzzle it is, so the button is the 3×3's name for all three, and the pages add the puzzle.
  assert.equal(label,actualTitles['3x3'][i]);assert(puzzle==='3x3'||i===3||actualTitles[puzzle][i].startsWith(label));
  assert.notEqual(t('shared'),'shared');
 }
}
const mount=read('home-dynamic/mount.mjs');
assert.ok(mount.includes("t(entry.titleKey.slice('home.'.length),entry.label)"));
// A mock canvas verifies that the Pyraminx path paints the legal state's
// actual projected sticker colours and adds a check, not a 3×3 fallback.
const canvases=[];
class Canvas{
 constructor(){this.calls=[];const me=this;this.ctx=new Proxy({},{
  get(o,k){if(k in o)return o[k];return (...args)=>me.calls.push([k,...args,k==='fill'?o.fillStyle:k==='stroke'?o.strokeStyle:null])},
  set(o,k,v){o[k]=v;return true}
 });}
 getContext(){return this.ctx;}setAttribute(){}
}
globalThis.document={createElement(tag){assert.equal(tag,'canvas');const c=new Canvas();canvases.push(c);return c;}};
const icon=pyraminx('pyraminx',null).icon('solveACube');
assert.equal(icon.width,212);assert.equal(icon.height,212);assert.equal(canvases.length,2);
const mini=canvases[1];assert.equal(mini.width,198);
// Home holds its Pyraminx like the logo: green left, red right, yellow behind, blue underneath.
const state=apply(solved,['U','R','L',"b'"]),paint={Y:'#40b4fd',R:'#77e37a',G:'#fe7364',B:'#ffe062'};
const expected=projectedStickers(camera(198,198,{...large,zoom:1.7,reach:2.65,room:5}),'',0).filter(c=>c.id>=0).map(c=>paint[state[c.id]]);
const fills=mini.calls.filter(x=>x[0]==='fill'&&x.at(-1)!=='#fff').map(x=>x.at(-1));
assert.deepEqual(fills,expected);
assert.ok(new Set(fills).size>=3);assert.ok(icon.calls.some(x=>x[0]==='drawImage'&&x[1]===mini));
assert.equal(icon.calls.filter(x=>x[0]==='arc').length,2);assert.ok(icon.calls.some(x=>x[0]==='stroke'&&x.at(-1)==='#fff'));
console.log('Solve tile: three puzzles, five languages, capability gating, shared labels and actual Pyraminx geometry paint passed.');

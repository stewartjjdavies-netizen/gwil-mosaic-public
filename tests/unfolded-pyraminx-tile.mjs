import assert from 'node:assert/strict';
import fs from 'node:fs';
import {projectCatalogue} from '../home-dynamic/catalog.mjs';
import {pyraminx} from '../home-dynamic/pyraminx.mjs';
import {solved,apply} from '../pyraminx/model.mjs';
import {net} from '../pyraminx/net.mjs';
const data=JSON.parse(fs.readFileSync(new URL('../home-dynamic/design/tiles.json',import.meta.url),'utf8'));
for(const puzzle of data.puzzles)for(const enabled of [true,false,undefined]){
 const e=projectCatalogue(data,puzzle,{can:id=>id==='unfolded'?enabled:false}).menu.find(e=>e.id==='unfolded');
 assert.equal(!!e,enabled===true);if(e){assert.equal(e.icon,'unfolded');assert.equal(e.iconByPuzzle,true);}
}
class Canvas{
 constructor(){this.calls=[];const me=this;this.ctx=new Proxy({},{
 get(o,k){if(k in o)return o[k];return (...args)=>me.calls.push([k,...args,k==='fill'?o.fillStyle:null]);},
 set(o,k,v){o[k]=v;return true;}
 });}
 getContext(){return this.ctx;}setAttribute(){}
}
globalThis.document={createElement(){return new Canvas();}};
const icon=pyraminx('pyraminx',null).icon('unfolded'),state=apply(solved,['U','R','L',"b'"]),ink={Y:'#ffe062',R:'#fe7364',G:'#77e37a',B:'#40b4fd'};
assert.equal(icon.width,212);assert.equal(icon.height,212);
assert.deepEqual(icon.calls.filter(c=>c[0]==='fill').map(c=>c.at(-1)),net.map(s=>ink[state[s.id]]));
assert.equal(icon.calls.filter(c=>c[0]==='stroke').length,40);
console.log('Pyraminx Unfolded tile is capability-gated and paints the exact legal 36-sticker triangular net.');

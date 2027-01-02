import assert from 'node:assert/strict';
import fs from 'node:fs';import vm from 'node:vm';
import {pyraminx} from '../home-dynamic/pyraminx.mjs';
import {camera,projectedStickers} from '../pyraminx/board.mjs';
import {projectCatalogue} from '../home-dynamic/catalog.mjs';
const root=new URL('../',import.meta.url),read=p=>fs.readFileSync(new URL(p,root),'utf8'),ctx=vm.createContext({});
for(const p of ['games/unfolded-pyraminx-model.js','games/blind-spot-pyraminx-math.js','games/blind-spot-pyraminx-bank.js'])vm.runInContext(read(p),ctx);
const data=JSON.parse(read('home-dynamic/design/tiles.json')),r=ctx.BlindSpotPyraminxBank.levels[3][0],M=ctx.BlindSpotPyraminxMath;
for(const puzzle of data.puzzles)for(const can of [true,false,undefined]){
 const t=projectCatalogue(data,puzzle,{can:id=>id==='blindSpots'?can:false}).menu.find(e=>e.id==='blindSpots');
 assert.equal(!!t,can===true);if(t)assert.equal(t.icon,'blind');
}
class Canvas{
 constructor(){this.calls=[];const me=this;this.ctx=new Proxy({},{
 get(o,k){if(k in o)return o[k];return (...args)=>me.calls.push([k,...args,k==='fill'?o.fillStyle:null]);},
 set(o,k,v){o[k]=v;return true;}
 });}
 getContext(){return this.ctx;}setAttribute(){}
}
globalThis.document={createElement(){return new Canvas();}};
const c=pyraminx('pyraminx',null).icon('blind');
const [draw]=c.calls.filter(x=>x[0]==='drawImage');
assert.equal(draw[1].width,196); assert.equal(c.width,212);assert.equal(c.height,212);
// Home holds its Pyraminx like the logo: green left, red right, yellow behind, blue underneath.
const state=M.partial(r.cube,r.mask),ink={Y:'#40b4fd',R:'#77e37a',G:'#fe7364',B:'#ffe062','?':'#9ca3af'};
const expected=projectedStickers(camera(196,196,{yaw:-Math.PI/3,pitch:.25}),'',0).filter(x=>x.id>=0).map(x=>ink[state[x.id]]);
const painted=draw[1].calls.filter(x=>x[0]==='fill'&&x.at(-1)!=='#fff').map(x=>x.at(-1));
assert.deepEqual(painted,expected);assert.ok(painted.includes(ink['?']));assert.ok(painted.some(c=>c!==ink['?']));
assert.deepEqual(c.calls.filter(x=>x[0]==='fill').map(x=>x.at(-1)),['#40b4fd','#fff']);
console.log('Blind Spot tile uses exact certified bank state and mask; visible neutral stickers and eye motif.');

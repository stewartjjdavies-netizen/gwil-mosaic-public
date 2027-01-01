import assert from 'node:assert/strict';
import {pyraminx} from '../home-dynamic/pyraminx.mjs';
import {solved,apply} from '../pyraminx/model.mjs';
import {camera,projectedStickers} from '../pyraminx/board.mjs';
class Canvas{
 constructor(){this.calls=[];const me=this;this.ctx=new Proxy({},{
 get(o,k){if(k in o)return o[k];return (...args)=>me.calls.push([k,...args,k==='fill'?o.fillStyle:null]);},
 set(o,k,v){o[k]=v;return true;}
 });}
 getContext(){return this.ctx;}setAttribute(){}
}
globalThis.document={createElement(){return new Canvas();}};
const c=pyraminx('pyraminx',null).icon('memory');
assert.equal(c.width,212);assert.equal(c.height,212);
const [draw]=c.calls.filter(x=>x[0]==='drawImage');
assert.equal(draw[1].width,190);assert.deepEqual(draw.slice(2,4),[12,46]);
// Home holds its Pyraminx like the logo: green left, red right, yellow behind, blue underneath.
const state=apply(solved,['R','U']),ink={Y:'#40b4fd',R:'#77e37a',G:'#fe7364',B:'#ffe062'};
const expected=projectedStickers(camera(190,190,{yaw:-Math.PI/3,pitch:.25}),'',0).filter(x=>x.id>=0).map(x=>ink[state[x.id]]);
assert.deepEqual(draw[1].calls.filter(x=>x[0]==='fill'&&x.at(-1)!=='#fff').map(x=>x.at(-1)),expected);
assert.deepEqual(c.calls.filter(x=>x[0]==='fill').map(x=>x.at(-1)),['#fff','#fe7364','#ffe062','#40b4fd','#fff','#fff']);
console.log('Memory tile paints a verified legal Pyraminx with thought-bubble motif.');

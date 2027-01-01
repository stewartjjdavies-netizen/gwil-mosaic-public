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
const c=pyraminx('pyraminx',null).icon('plotTwist');
assert.equal(c.width,212);assert.equal(c.height,212);
const [draw]=c.calls.filter(x=>x[0]==='drawImage');
assert.equal(draw[1].width,196);assert.deepEqual(draw.slice(2,4),[8,33]);
const state=apply(solved,['R','U','l']),ink={Y:'#ffe062',R:'#fe7364',G:'#77e37a',B:'#40b4fd'};
const expected=projectedStickers(camera(196,196,{yaw:-Math.PI/3,pitch:.25}),'',0).filter(x=>x.id>=0).map(x=>ink[state[x.id]]);
assert.deepEqual(draw[1].calls.filter(x=>x[0]==='fill'&&x.at(-1)!=='#fff').map(x=>x.at(-1)),expected);
assert.deepEqual(c.calls.filter(x=>x[0]==='fill').map(x=>x.at(-1)),[ink.R]);
assert.equal(c.calls.filter(x=>x[0]==='bezierCurveTo').length,2);
console.log('Plot Twist tile paints a verified legal Pyraminx with red turning arrow.');

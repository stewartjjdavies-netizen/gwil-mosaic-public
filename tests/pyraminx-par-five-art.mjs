import assert from 'node:assert/strict';
import {pyraminx,large} from '../home-dynamic/pyraminx.mjs';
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
// Home holds its Pyraminx like the logo: green left, red right, yellow behind, blue underneath.
const adapter=pyraminx('pyraminx',null),ink={Y:'#40b4fd',R:'#77e37a',G:'#fe7364',B:'#ffe062'};
const colours=[];
for(const [id,state] of [['fiveMix',apply(solved,['U','R','L'])],['fiveSolve',solved]]){
 const icon=adapter.icon(id);
 assert.equal(icon.width,212);assert.equal(icon.height,212);
 const minis=icon.calls.filter(c=>c[0]==='drawImage');assert.equal(minis.length,1);
 const [,mini,x,y]=minis[0];assert.equal(mini.width,167);assert.deepEqual([x,y],[5,45]);
 const expected=projectedStickers(camera(167,167,{...large,zoom:1.65,room:3,reach:2.45}),'',0).filter(c=>c.id>=0).map(c=>ink[state[c.id]]);
 const actual=mini.calls.filter(c=>c[0]==='fill'&&c.at(-1)!=='#fff').map(c=>c.at(-1));
 assert.deepEqual(actual,expected);colours.push(actual);
 assert.deepEqual(icon.calls.filter(c=>c[0]==='fill').map(c=>c.at(-1)),['#fe7364','#fff']);
 assert.equal(icon.calls.filter(c=>c[0]==='bezierCurveTo').length,4);
 assert.equal(icon.calls.filter(c=>c[0]==='stroke').length,2);
}
assert.notDeepEqual(...colours);
const ordinary=adapter.icon('solve');assert.equal(ordinary.calls.filter(c=>c[0]==='drawImage').length,0);
assert.equal(adapter.icon('race').calls.filter(c=>c[0]==='drawImage').length,2);
assert.equal(adapter.icon('solveACube').calls.filter(c=>c[0]==='drawImage').length,1);
console.log('Both Pyraminx Par Five tiles use distinct verified legal model states, larger artwork and the vector red five flag; existing artwork branches remain distinct.');

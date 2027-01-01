// Run: node tests/pyraminx-primary-art.mjs
import assert from 'node:assert/strict';
import {pyraminx} from '../home-dynamic/pyraminx.mjs';
import {solved,apply} from '../pyraminx/model.mjs';
import {camera,projectedStickers} from '../pyraminx/board.mjs';

// Record the real painter's path and colour operations without a DOM or
// platform canvas dependency. The separate browser suite checks actual layout.
class Canvas{
 constructor(){
  this.calls=[];const me=this;
  this.ctx=new Proxy({},{
   get(o,k){return k in o?o[k]:(...args)=>me.calls.push([k,...args,k==='fill'?o.fillStyle:null]);},
   set(o,k,v){o[k]=v;return true;}
  });
 }
 getContext(){return this.ctx;}
 setAttribute(){}
}
globalThis.document={createElement:()=>new Canvas()};
// Home holds its Pyraminx like the logo: green left, red right, yellow behind, blue underneath.
const adapter=pyraminx('pyraminx',null),colours={Y:'#40b4fd',R:'#77e37a',G:'#fe7364',B:'#ffe062'};
const initial=apply(solved,["b'"]),view={yaw:-Math.PI/3,pitch:.25,zoom:1.7,drop:.52,reach:2.65,room:5};
function checkPaint(canvas,state,x=0,y=0){
 const cells=projectedStickers(camera(canvas.width,canvas.height,view)).filter(c=>c.id>=0);
 assert.deepEqual(canvas.calls.filter(c=>c[0]==='fill'&&c.at(-1)!=='#fff').map(c=>c.at(-1)),cells.map(c=>colours[state[c.id]]));
 // Check the actual colour geometry fits the local canvas and final icon.
 // The triangle is not square; compare visible span, not total square pixels.
 const points=cells.flatMap(c=>c.points);
 const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
 const [l,t,r,b]=[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];
 assert(l>1&&t>1&&r<canvas.width-1&&b<canvas.height-1);
 assert(l+x>1&&t+y>1&&r+x<211&&b+y<211);
 assert(r-l>=canvas.width*.8&&b-t>=canvas.height*.73);
}
let icon=adapter.icon('learn');
assert.equal(icon.width,212);assert.equal(icon.height,212);
checkPaint(icon,initial);
for(const id of ['race','raceLight']){
 icon=adapter.icon(id);
 const minis=icon.calls.filter(c=>c[0]==='drawImage');
 assert.equal(minis.length,2);
 for(const [,c,x,y] of minis){assert.equal(c.width,165);checkPaint(c,solved,x,y);}
 assert.deepEqual(minis.map(c=>c.slice(2,4)),[[47,0],[0,47]]);
}
icon=adapter.icon('rate');
let minis=icon.calls.filter(c=>c[0]==='drawImage');
assert.equal(minis.length,1);
let [,c,x,y]=minis[0];
assert.equal(c.width,190);checkPaint(c,initial,x,y);
assert.equal(icon.calls.filter(v=>v[0]==='fill'&&v.at(-1)==='#ffe062').length,3);
icon=adapter.icon('solveACube');
minis=icon.calls.filter(c=>c[0]==='drawImage');assert.equal(minis.length,1);
[,c,x,y]=minis[0];
assert.equal(c.width,198);checkPaint(c,apply(solved,['U','R','L',"b'"]),x,y);
assert.deepEqual(icon.calls.filter(v=>v[0]==='fill').map(v=>v.at(-1)),['#fff','#77e37a']);
console.log('Four large Pyraminx primary tiles: real legal states, colour paths and unclipped physical silhouettes; stars and check retained.');

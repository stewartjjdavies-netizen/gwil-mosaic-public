// Plot Twist's Pyraminx picture: the real puzzle with its top two rows off and spinning.
import assert from 'node:assert/strict';
import {pyraminx} from '../home-dynamic/pyraminx.mjs';
import {pyraminxTwist} from '../home-dynamic/spin.mjs';
class Canvas{
 constructor(){this.calls=[];const me=this;this.ctx=new Proxy({},{
 get(o,k){if(k in o)return o[k];return (...args)=>me.calls.push([k,...args,k==='fill'?o.fillStyle:null]);},
 set(o,k,v){o[k]=v;return true;}
 });}
 getContext(){return this.ctx;}setAttribute(){}
}
globalThis.document={createElement(){return new Canvas();}};globalThis.Path2D=class{constructor(d){this.d=d}};
// Green on the left, red on the right and yellow behind, as Home holds it.
const ink={left:'#77e37a',right:'#fe7364',back:'#ffe062',dash:'#40b4fd'},shapes=pyraminxTwist(ink),c=pyraminx('pyraminx',null).icon('plotTwist');
assert.equal(c.width,212);assert.equal(c.height,212);
assert.deepEqual(c.calls.filter(x=>x[0]==='fill').map(x=>[x[1].d,x.at(-1)]),shapes.filter(s=>s.fill).map(s=>[s.d,s.fill]),'it paints every shape');
const filled=colour=>shapes.filter(s=>s.fill===colour).length;
// The bottom row stays where it is, with five stickers on each side that shows. The loose piece has its own two rows, four a side.
assert.deepEqual([filled(ink.left),filled(ink.right)].map(n=>n>=5&&n<=9),[true,true]);assert(filled(ink.back)>0,'the loose piece has turned, so the back shows');
assert(filled('#16181d')>0,'the cut shows');assert.equal(shapes.filter(s=>s.line===ink.dash).length,1,'one set of small spin lines');
// Nothing is cut off at the edge.
const points=shapes.flatMap(s=>[...s.d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map(m=>[m[1]*1.85+18.6,m[2]*1.85+7.8]));
assert(points.every(([x,y])=>x>0&&x<212&&y>0&&y<212));
console.log('Plot Twist tile: every shape painted in Home’s colours, the top two rows off and turned, and nothing clipped.');

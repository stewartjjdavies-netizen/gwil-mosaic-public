import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {solved,moves,permutation,turn,apply,stickers} from '../pyraminx/model.mjs';
import {net,gestures,faces,width,height} from '../pyraminx/net.mjs';
const root=new URL('../',import.meta.url);
const pmap=Object.fromEntries(moves.map(m=>[m,permutation(m)]));
const outlines=faces.map(f=>Object.values(f).map(p=>p.map(n=>Math.round(n*1e6)/1e6)));
const content=`// Generated exact synchronous game model: node tests/unfolded-pyraminx-model.mjs --generate
// Backup joins can replay without loading any asynchronous rule modules.
(function(root){'use strict';
 const solved=${JSON.stringify(solved)},moves=Object.freeze(${JSON.stringify(moves)});
 const maps=${JSON.stringify(pmap)};
 const net=${JSON.stringify(net)};
 const gestures=${JSON.stringify(gestures)};
 const outlines=${JSON.stringify(outlines)};
 const inverse=m=>m.endsWith("'")?m[0]:m+"'";
 function turn(s,m){
  if(typeof s!=='string'||s.length!==36||!moves.includes(m))throw Error('Invalid Pyraminx turn');
  const a=Array(36);maps[m].forEach((to,from)=>a[to]=s[from]);return a.join('');
 }
 const replay=(s,path)=>path.reduce(turn,s);
 const affected=m=>maps[m].flatMap((i,src)=>src===i?[]:[src]);
 function swipe(id,dx,dy){
  const len=Math.hypot(dx,dy),gs=gestures[id];if(!gs||!Number.isFinite(len)||len<13)return '';
  const ranked=gs.map(({move,vector})=>{const s=(dx*vector[0]+dy*vector[1])/len;return {move:s<0?inverse(move):move,score:Math.abs(s)}}).sort((a,b)=>b.score-a.score);
  if(!ranked.length||ranked[0].score<(gs.length===2?.60:.50)||ranked[1]&&ranked[0].score-ranked[1].score<.12)return '';
  return ranked[0].move;
 }
 root.UnfoldedPyraminxModel=Object.freeze({solved,moves,net,gestures,outlines,turn,replay,inverse,affected,swipe});
})(globalThis);
`;
const path=new URL('games/unfolded-pyraminx-model.js',root);
if(process.argv.includes('--generate'))fs.writeFileSync(path,content);
assert.equal(fs.readFileSync(path,'utf8'),content);
const ctx=vm.createContext({});vm.runInContext(content,ctx);const M=ctx.UnfoldedPyraminxModel;
assert.equal(M.solved,solved);assert.equal(M.net.length,36);
const edges=new Map(),area=p=>Math.abs(p.reduce((n,v,i)=>n+v[0]*p[(i+1)%3][1]-v[1]*p[(i+1)%3][0],0))/2;
let sum=0;
const key=p=>p.map(x=>Math.round(x*10000)).join(',');
for(const c of net){
 assert.equal(c.points.length,3);sum+=area(c.points);
 for(let i=0;i<3;i++){
  const a=c.points[i],b=c.points[(i+1)%3],k=[key(a),key(b)].sort().join('|');
  edges.set(k,(edges.get(k)||0)+1);
 }
}
assert.ok(Math.abs(sum-width*height/2)<.001,'outer triangle completely tiled');
assert.equal(edges.size,63);assert.equal([...edges.values()].filter(n=>n===1).length,18);assert.equal([...edges.values()].filter(n=>n===2).length,45);assert.ok([...edges.values()].every(n=>n<=2));
for(let f=0;f<4;f++)assert.equal(net.filter(s=>s.face===f).length,9);
let seed=17;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;};
let state=solved,swipes=0;
for(let i=0;i<1000;i++){
 for(const m of moves){
  assert.equal(M.turn(state,m),turn(state,m));assert.equal(M.turn(M.turn(state,m),M.inverse(m)),state);
 }
 state=turn(state,moves[rand(moves.length)]);
}
for(const s of net){
 for(const {move,vector:[x,y]} of gestures[s.id]){
  assert.ok(M.affected(move).includes(s.id));
  assert.equal(M.swipe(s.id,x*40,y*40),move);
  assert.equal(M.swipe(s.id,-x*40,-y*40),M.inverse(move));swipes+=2;
  assert.equal(M.swipe(s.id,x*3,y*3),'');
  assert.equal(s.kind==='tip',move===move.toLowerCase());
 }
}
for(const m of moves){
 const labels=Array.from({length:36},(_,i)=>String.fromCharCode(65+i)).join('');
 assert.equal(M.replay(labels,[m,m,m]),labels);
 assert.equal(M.turn(labels,m),turn(labels,m));
 assert.deepEqual([...M.affected(m)],permutation(m).flatMap((v,i)=>v===i?[]:[i]));
}
console.log('Pyraminx net: 36 exact triangles, 63 geometric edges, 16,000 move comparisons and',swipes,'signed swipe cases passed.');

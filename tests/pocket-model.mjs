import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {solved,turn,replay,decode} from '../two/model.mjs';
const root=new URL('../',import.meta.url),read=p=>fs.readFileSync(new URL(p,root),'utf8');
const F='URFDLB',moves=[...F].flatMap(f=>[f,f+'2',f+"'"]);
const labels=Array.from({length:24},(_,i)=>String.fromCharCode(65+i)).join('');
const maps=[...F].map(f=>[...turn(labels,f)].map(c=>c.charCodeAt(0)-65));
if(process.argv.includes('--generate')){
 const src=`// Synchronous 2×2 sticker model for game state validation and backups.
 // Base move maps generated from two/model.mjs by tests/pocket-model.mjs.
 (function(root){
 'use strict';
 const faces='URFDLB',solved='UUUURRRRFFFFDDDDLLLLBBBB';
 const groups=[[3,4,9],[2,8,17],[0,16,21],[1,20,5],[13,11,6],[12,19,10],[15,7,22],[14,23,18]];
 const triples=s=>groups.map(g=>g.map(i=>s[i]).join('')),home=triples(solved);
 const maps=${JSON.stringify(maps)};
 function check(s){
  if(typeof s!=='string'||s.length!==24||[...faces].some(f=>s.split(f).length!==5))return {ok:false};
  const seen=new Set();let sum=0;
  for(const t of triples(s)){
   const j=home.findIndex(h=>(h+h).includes(t));
   if(j<0||seen.has(j))return {ok:false};
   seen.add(j);sum+=(home[j]+home[j]).indexOf(t);
  }
  return {ok:sum%3===0};
 }
 function replay(s,route){
  if(!check(s).ok)throw TypeError('Invalid 2×2');
  if(typeof route==='string')route=route.trim()?route.trim().split(/\\s+/):[];
  if(!Array.isArray(route))throw TypeError('Invalid route');
  for(const m of route){
   if(typeof m!=='string'||!(/^[URFDLB](?:2|')?$/).test(m))throw TypeError('Invalid turn');
   const map=maps[faces.indexOf(m[0])];
   for(let n=m[1]==='2'?2:m[1]?3:1;n;n--)s=map.map(i=>s[i]).join('');
  }
  return s;
 }
 root.CubeGameTwo=Object.freeze({check,replay,solved});
 })(globalThis);
 `;
 fs.writeFileSync(new URL('games/pocket-model.js',root),src);
}
const ctx=vm.createContext({console});vm.runInContext(read('games/pocket-model.js'),ctx);const C=ctx.CubeGameTwo;
assert.equal(C.solved,solved);
let state=solved,seed=0x706f636b;const random=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;};
for(let i=0;i<4000;i++){
 assert.ok(C.check(state).ok);decode(state);
 for(const m of moves)assert.equal(C.replay(state,[m]),turn(state,m));
 const bad=[...state];let a=random(24),b=random(24);[bad[a],bad[b]]=[bad[b],bad[a]];
 let ok=true;try{decode(bad.join(''))}catch{ok=false}
 assert.equal(C.check(bad.join('')).ok,ok);
 state=turn(state,moves[random(18)]);
}
assert.throws(()=>C.replay(solved,['M']));
assert.throws(()=>C.replay(solved+'U',[]));
console.log('Pocket model: 72,000 exact move comparisons + 4,000 validation comparisons passed.');

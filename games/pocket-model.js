// Synchronous 2×2 sticker model for game state validation and backups.
 // Base move maps generated from two/model.mjs by tests/pocket-model.mjs.
 (function(root){
 'use strict';
 const faces='URFDLB',solved='UUUURRRRFFFFDDDDLLLLBBBB';
 const groups=[[3,4,9],[2,8,17],[0,16,21],[1,20,5],[13,11,6],[12,19,10],[15,7,22],[14,23,18]];
 const triples=s=>groups.map(g=>g.map(i=>s[i]).join('')),home=triples(solved);
 const maps=[[2,0,3,1,20,21,6,7,4,5,10,11,12,13,14,15,8,9,18,19,16,17,22,23],[0,9,2,11,6,4,7,5,8,13,10,15,12,22,14,20,16,17,18,19,3,21,1,23],[0,1,19,17,2,5,3,7,10,8,11,9,6,4,14,15,16,12,18,13,20,21,22,23],[0,1,2,3,4,5,10,11,8,9,18,19,14,12,15,13,16,17,22,23,20,21,6,7],[23,1,21,3,4,5,6,7,0,9,2,11,8,13,10,15,18,16,19,17,20,14,22,12],[5,7,2,3,4,15,6,14,8,9,10,11,12,13,16,18,1,17,0,19,22,20,23,21]];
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
  if(typeof route==='string')route=route.trim()?route.trim().split(/\s+/):[];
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
 
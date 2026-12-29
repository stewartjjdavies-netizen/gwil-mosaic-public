/* Works out which legal cubes fit the stickers seen so far. Load cube-check.js first.

   CubeComplete.fits(facelets, prefer = '', cap = 1000): 54 letters in URFDLB order, with ? for a sticker nobody has read yet.
     {count: 0, cubes: []}                 nothing legal fits, so something was read wrongly
     {count, cubes, known, ask}            every cube that fits. `known` is the facelets with the stickers all of them share
                                           filled in. `ask` is the most useful sticker to read next, or -1 when one cube is left.
                                           If several are equally useful it picks one on the `prefer` face, such as 'U'
     {count: null}                         too many to list, or too little seen to be worth counting */
(root=>{
 'use strict';
 const corners=[[8,9,20],[6,18,38],[0,36,47],[2,45,11],[29,26,15],[27,44,24],[33,53,42],[35,17,51]];
 const edges=[[5,10],[7,19],[3,37],[1,46],[32,16],[28,25],[30,43],[34,52],[23,12],[21,41],[50,39],[48,14]];
 const solved=[...'URFDLB'].map(f=>f.repeat(9)).join(''),EFFORT=20000;
 // Every way to put the pieces in these places, split by whether the swap count is even or odd.
 const place=(seen,places)=>{
  const n=places.length,turns=places[0].length,pieces=places.map(p=>p.map(i=>solved[i])),out=[[],[]];let effort=0;
  const options=places.map(p=>pieces.flatMap((q,piece)=>Array.from({length:turns},(_,twist)=>({piece,twist,look:p.map((_,j)=>q[(j+turns-twist)%turns])}))).filter(o=>p.every((i,j)=>seen[i]==='?'||seen[i]===o.look[j])));
  const order=places.map((_,i)=>i).sort((a,b)=>options[a].length-options[b].length),got=Array(n);
  const next=(k,used,twist)=>{
   if(++effort>EFFORT)return false;
   if(k===n){if(twist%turns)return true;let odd=0;for(let i=0;i<n;i++)for(let j=0;j<i;j++)odd^=got[j].piece>got[i].piece;out[odd].push(got.map(o=>o.look));return true}
   for(const o of options[order[k]])if(!(used>>o.piece&1)){got[order[k]]=o;if(!next(k+1,used|1<<o.piece,twist+o.twist))return false}
   return true
  };
  return next(0,0,0)?out:null
 };
 const fits=(facelets,prefer='',cap=1000)=>{
  if(typeof facelets!=='string'||!/^[URFDLB?]{54}$/.test(facelets))throw new TypeError('Expected 54 stickers');
  if([4,13,22,31,40,49].some(i=>facelets[i]!=='?'&&facelets[i]!==solved[i]))return {count:0,cubes:[]};
  const c=place(facelets,corners),e=c&&(c[0].length||c[1].length)?place(facelets,edges):c;
  if(!c||!e)return {count:null};
  const count=c[0].length*e[0].length+c[1].length*e[1].length;if(count>cap)return {count:null};
  const cubes=[];
  for(const odd of[0,1])for(const a of c[odd])for(const b of e[odd]){
   const s=[...solved];corners.forEach((p,i)=>p.forEach((x,j)=>s[x]=a[i][j]));edges.forEach((p,i)=>p.forEach((x,j)=>s[x]=b[i][j]));
   const cube=s.join('');if(root.CubeCheck.check(cube).ok)cubes.push(cube)
  }
  if(!cubes.length)return {count:0,cubes};
  const known=[...cubes[0]].map((x,i)=>cubes.every(q=>q[i]===x)?x:'?').join('');
  // The best sticker to read next splits the cubes into the smallest groups.
  let ask=-1,best=Infinity;
  for(let i=0;i<54;i++)if(known[i]==='?'){
   const groups={};for(const q of cubes)groups[q[i]]=(groups[q[i]]||0)+1;
   const score=Object.values(groups).reduce((t,n)=>t+n*n,0);if(score<best||score===best&&solved[i]===prefer&&solved[ask]!==prefer){best=score;ask=i}
  }
  return {count:cubes.length,cubes,known,ask}
 };
 root.CubeComplete=Object.freeze({fits})
})(globalThis);

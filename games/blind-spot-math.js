// Blind Spot legality certificate. URFDLB facelets, centres never masked.
(function(root){
 'use strict';
 const C=root.CubeCheck;
 const groups=Object.freeze([
  [[8,9,20],[6,18,38],[0,36,47],[2,45,11],[29,26,15],[27,44,24],[33,53,42],[35,17,51]],
  [[5,10],[7,19],[3,37],[1,46],[32,16],[28,25],[30,43],[34,52],[23,12],[21,41],[50,39],[48,14]]
 ].map(g=>Object.freeze(g.map(Object.freeze))));
 const pieces=groups.map(g=>g.map(ids=>ids.map(i=>C.solved[i]).join('')));
 const parity=a=>a.reduce((p,x,i)=>p^a.slice(i+1).filter(y=>y<x).length%2,0);
 const pop=n=>{let k=0;while(n){n&=n-1;k++}return k};
 // Exact BigInt counts of each permutation parity, conditioned on orientation sum zero.
 function kind(partial,g){
  const slots=groups[g],k=slots[0].length;
  const opts=slots.map(ids=>pieces[g].flatMap((a,p)=>Array.from({length:k},(_,t)=>{
   const q=t?a.slice(-t)+a.slice(0,-t):a;
   return ids.every((id,i)=>partial[id]==='?'||partial[id]===q[i])?[p,t]:null;
  }).filter(Boolean)));
  const order=opts.map((_,i)=>i).sort((a,b)=>opts[a].length-opts[b].length),corr=parity(order);
  const memo=new Map();
  function go(mask,ori,par){
   const i=pop(mask);if(i===opts.length)return ori?[0n,0n]:par===corr?[1n,0n]:[0n,1n];
   const key=(mask*k+ori)*2+par;if(memo.has(key))return memo.get(key);
   let a=0n,b=0n;
   for(const [p,t] of opts[order[i]])if(!(mask&(1<<p))){
    const [x,y]=go(mask|1<<p,(ori+t)%k,par^(pop(mask>>(p+1))%2));a+=x;b+=y;
   }
   const v=[a,b];memo.set(key,v);return v;
  }
  return go(0,0,0);
 }
 function analyze(partial){
  if(typeof partial!=='string'||! /^[URFDLB?]{54}$/.test(partial)||[...'URFDLB'].some((f,i)=>partial[9*i+4]!==f))
   return {count:0n,beforeParity:0n};
  const [a,b]=kind(partial,0),[x,y]=kind(partial,1);
  return {count:a*x+b*y,beforeParity:(a+b)*(x+y)};
 }
 const partial=(cube,mask)=>{const m=new Set(mask);return [...cube].map((c,i)=>m.has(i)?'?':c).join('')};
 function validMask(mask){return Array.isArray(mask)&&mask.length>0&&new Set(mask).size===mask.length&&mask.every(i=>Number.isInteger(i)&&i>=0&&i<54&&i%9!==4)}
 // A sticker is identified by its physical cubie (unordered colour set) and its own colour.
 // This identity is unchanged by turns and centre-normalised regrips, even for a fully masked cubie.
 const keys=cube=>{
  const a=Array(54).fill(null);
  for(const ids of groups.flat()){
   const piece=ids.map(i=>cube[i]).sort().join('');
   for(const i of ids)a[i]=piece+':'+cube[i];
  }
  return a;
 };
 function makeMask(cube,mask){
  if(!C.check(cube).ok||!validMask(mask)||analyze(partial(cube,mask)).count!==1n)throw Error('Uncertified Blind Spot mask');
  const initial=keys(cube),hidden=new Set(mask.map(i=>initial[i]));
  return position=>{
   if(!C.check(position).ok)throw Error('Invalid Blind Spot cube');
   return keys(position).flatMap((id,i)=>hidden.has(id)?[i]:[]);
  };
 }
 const visibleSolved=p=>typeof p==='string'&&p.length===54&&[...p].every((c,i)=>c==='?'||c===C.solved[i]);
 root.BlindSpotMath=Object.freeze({groups,analyze,partial,validMask,makeMask,visibleSolved});
})(globalThis);

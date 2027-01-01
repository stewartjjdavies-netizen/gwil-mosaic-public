// 2×2 Blind Spot: exact legal corner completions; no centre/parity shortcut.
(function(root){
 'use strict';
 const C=root.CubeGameTwo;
 const groups=[[3,4,9],[2,8,17],[0,16,21],[1,20,5],[13,11,6],[12,19,10],[15,7,22],[14,23,18]];
 const pieces=groups.map(g=>g.map(i=>C.solved[i]).join(''));
 function analyze(p){
  if(typeof p!=='string'||!/^[URFDLB?]{24}$/.test(p))return {count:0n};
  const opts=groups.map(ids=>pieces.flatMap((s,j)=>[0,1,2].flatMap(t=>{
   const q=s.slice(t)+s.slice(0,t);
   return ids.every((id,i)=>p[id]==='?'||p[id]===q[i])?[[j,t]]:[];
  }))).sort((a,b)=>a.length-b.length);
  const memo=new Map();
  function go(i,used,ori){
   if(i===8)return ori?0n:1n;
   const k=used*3+ori;if(memo.has(k))return memo.get(k);
   let n=0n;for(const [j,t] of opts[i])if(!(used&(1<<j)))n+=go(i+1,used|(1<<j),(ori+t)%3);
   memo.set(k,n);return n;
  }
  return {count:go(0,0,0)};
 }
 const partial=(cube,mask)=>{const m=new Set(mask);return [...cube].map((c,i)=>m.has(i)?'?':c).join('')};
 function validMask(mask){return Array.isArray(mask)&&mask.length>0&&new Set(mask).size===mask.length&&mask.every(i=>Number.isInteger(i)&&i>=0&&i<24)}
 const keys=cube=>{
  const a=Array(24);for(const ids of groups){const piece=ids.map(i=>cube[i]).sort().join('');
   for(const i of ids)a[i]=piece+':'+cube[i];
  }return a;
 };
 function makeMask(cube,mask){
  if(!C.check(cube).ok||!validMask(mask)||analyze(partial(cube,mask)).count!==1n)throw Error('Uncertified 2×2 Blind Spot mask');
  const initial=keys(cube),hidden=new Set(mask.map(i=>initial[i]));
  return p=>{if(!C.check(p).ok)throw Error('Invalid 2×2 Blind Spot cube');return keys(p).flatMap((id,i)=>hidden.has(id)?[i]:[])};
 }
 // A 2×2 has no centres. Enumerate the 24 legal whole cube orientations,
 // rather than demanding the one initial hold or accepting arbitrary colours.
 const poses=new Set([C.solved]),q=[C.solved];
 for(let i=0;i<q.length;i++)for(const route of [['R',"L'"],['U',"D'"],['F',"B'"]]){
  const p=C.replay(q[i],route);if(!poses.has(p)){poses.add(p);q.push(p);}
 }
 if(poses.size!==24)throw Error('2×2 holding orientations');
 const isSolved=c=>poses.has(c);
 const visibleSolved=p=>typeof p==='string'&&p.length===24&&q.some(s=>[...p].every((x,i)=>x==='?'||x===s[i]));
 root.BlindSpotTwoMath=Object.freeze({groups,analyze,partial,validMask,makeMask,visibleSolved,isSolved});
})(globalThis);

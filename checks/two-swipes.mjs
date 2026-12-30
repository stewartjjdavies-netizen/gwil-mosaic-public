// Is every swipe on a visible 2×2 sticker the turn that follows the finger most closely?  TWO=/path/to/two node checks/two-swipes.mjs
import {pathToFileURL} from 'node:url';
const {swipe}=await import(pathToFileURL(process.env.TWO+'/board.mjs').href);
const n={U:[0,1,0],R:[1,0,0],F:[0,0,1],D:[0,-1,0],L:[-1,0,0],B:[0,0,-1]},v={U:[[1,0,0],[0,0,1]],R:[[0,0,-1],[0,-1,0]],F:[[1,0,0],[0,-1,0]]},idx={U:0,R:4,F:8};
const D=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),C=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],N=a=>a.map(x=>x/Math.hypot(...a)),e=N([.8,.69,1]),X=N(C([0,1,0],e)),Y=C(e,X),sc=q=>[D(q,X),-D(q,Y)];
let same=0,diff=0,worst=1,layer=0,centre=0;const ex=[];
for(const f of 'URF')for(let k=0;k<4;k++){const P=[0,1,2].map(i=>n[f][i]+v[f][0][i]*(k%2?1:-1)+v[f][1][i]*(k>1?1:-1));
 for(let g=0;g<360;g++){const s=[Math.cos(g*Math.PI/180),Math.sin(g*Math.PI/180)],m=swipe(idx[f]+k,s[0]*50,s[1]*50);if(!m)continue;
  // Which way does the turn carry the touched face's own surface, and is another turn closer to the finger?
  const go=t=>{const w=n[t[0]].map(x=>x*(t[1]?1:-1));return C(w,n[f])},cos=t=>D(N(sc(go(t))),s);
  if(D(P,n[m[0]])!==1)layer++;const all=[...'URFDLB'].filter(a=>a!==f&&D(P,n[a])===1&&D(n[a],n[f])===0).flatMap(a=>[a,a+"'"]);const best=all.reduce((a,b)=>cos(b)>cos(a)+1e-9?b:a);
  if(best===m)same++;else{diff++;ex.push([f,k,g,m,best])}worst=Math.min(worst,cos(m))}}
console.log({same,diff,wrongLayer:layer,worst:+worst.toFixed(2)},ex.slice(0,5));

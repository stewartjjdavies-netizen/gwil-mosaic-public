// Fit a perspective cube to colour edges, then follow its projected sticker grid.
(function(root){
'use strict';
const n=144,N=n*n;
// Coordinates from the near upper corner along left, right, down.
const corners=[[1,1,0],[0,1,0],[0,1,1],[0,0,1],[1,0,1],[1,0,0],[0,0,0]];
function camera([x,y,g,h,a,t,d]){
 const ca=Math.cos(a),sa=Math.sin(a),ch=Math.cos(h),sh=Math.sin(h),ct=Math.cos(t),st=Math.sin(t);
 const ox=x*n,oy=y*n,scale=g*n;
 return (i,j,k)=>{
  const u=(.5-i)*ca-(.5-j)*sa,v=((.5-i)*sa+(.5-j)*ca)*sh+(k-.5)*ch;
  const z=1-d*(((.5-i)*sa+(.5-j)*ca)*ch+(.5-k)*sh);
  return [ox+scale*(u*ct-v*st)/z,oy+scale*(v*ct+u*st)/z];
 };
}
function polygon(p){
 const project=camera(p);return corners.map(c=>project(...c).map(x=>x/n));
}
const lines=[];
for(let a=0;a<3;a++)for(let b=0;b<3;b++)if(a!==b){
 for(let j=0;j<=3;j++){
  if(j===0&&b!==(a+1)%3)continue;
  const start=[0,0,0],end=[0,0,0];start[b]=end[b]=j/3;end[a]=1;
  lines.push([start,end,j===3?2.3:j===0?1.6:1]);
 }
}
function blur(src,r){
 const tmp=new Float32Array(N),out=new Float32Array(N);
 for(let k=0;k<2;k++){
   const s=k?tmp:src,d=k?out:tmp,step=k?n:1;
   for(let i=0;i<n;i++){
     const a=k?i:i*n;let sum=0;
     for(let j=-r;j<n;j++){
       if(j+r<n)sum+=s[a+(j+r)*step];
       if(j>r)sum-=s[a+(j-r-1)*step];
       if(j>=0)d[a+j*step]=sum/(r*2+1);
     }
   }
 }
 return out;
}
function features(data,size){
 const channels=[0,1,2].map(()=>new Float32Array(N)),edge=new Float32Array(N);
 const s=size/n;
 for(let y=0,k=0;y<n;y++)for(let x=0;x<n;x++,k++){
   const i=4*(Math.floor((y+.5)*s)*size+Math.floor((x+.5)*s));
   const h=4*Math.floor(s/3),v=h*size;
   for(let c=0;c<3;c++)channels[c][k]=(data[i+c]*2+data[i+c-h]+data[i+c+h]+data[i+c-v]+data[i+c+v])/6;
 }
 for(let i=n+1;i<N-n-1;i++){
  let e=0;
  for(const ch of channels)e+=Math.abs(ch[i+1]-ch[i-1])+Math.abs(ch[i+n]-ch[i-n]);
  edge[i]=Math.min(1,Math.max(0,e-42)/200);
 }
 const fine=blur(edge,1),medium=blur(fine,2),wide=blur(medium,3);
 wide.rgb=channels.map(c=>blur(c,3));wide.rad=5.8;
 medium.rgb=channels.map(c=>blur(c,2));medium.rad=4;
 fine.rgb=channels.map(c=>blur(c,1));fine.rad=2.7;
 return {fine,medium,wide,channels};
}
const neutral=[.5,.5,.51,.54,Math.PI/4,0,.36];
function score(p,map){
 if(p[2]<.225||p[2]>.72||p[3]<.22||p[3]>.92||p[4]<.35||p[4]>1.23||Math.abs(p[5])>.33||p[6]<.03||p[6]>.69)return -1;
 // A visible face must point towards the lens even at close range.
 // Exclude collapsed projections before they can displace a usable fit.
 const ch=Math.cos(p[3]),facing=Math.min(Math.sin(p[3]),ch*Math.sin(p[4]),ch*Math.cos(p[4]))-p[6]/2;
 if(facing<.1)return -1;
 const project=camera(p);
 let total=0;
 const [red,green,blue]=map.rgb;
 for(const [a,b,w] of lines){
   const [x,y]=project(...a),[xx,yy]=project(...b);
   if(x<1||x>=n-1||y<1||y>=n-1||xx<1||xx>=n-1||yy<1||yy>=n-1)return -1;
   const dx=(xx-x)/9,dy=(yy-y)/9;
   const mag=map.rad/Math.sqrt(dx*dx+dy*dy),u=-dy*mag,v=dx*mag;
   let s=0;
   for(let i=.5;i<9;i++){
     const X=x+dx*i,Y=y+dy*i;
     if(X<6||X>=n-6||Y<6||Y>=n-6)continue;
     const l=(X+u|0)+n*(Y+v|0),r=(X-u|0)+n*(Y-v|0),m=(X|0)+n*(Y|0);
     const jump=Math.abs(red[l]-red[r])+Math.abs(green[l]-green[r])+Math.abs(blue[l]-blue[r]);
     s+=Math.min(1,jump/170)+map[m]*.4;
   }
   total+=s*w;
 }
 return total/297+.17*(p[2]-.5)-.75*Math.max(0,.23-facing);
}
// Compare the 27 reprojected sticker patches with the last accepted frame.
// Cap individual costs to tolerate a moving hand or a specular highlight.
const sites=[];
for(const axis of [2,1,0])for(let i=0;i<3;i++)for(let j=0;j<3;j++){
 const c=[(i+.5)/3,(j+.5)/3];c.splice(axis,0,0);sites.push(c);
}
function patches(p,map,prior,out){
 const project=camera(p),[r,g,b]=map.rgb;
 let sum=0,k=0;
 for(const c of sites){
  const [x,y]=project(...c),i=(x|0)+(y|0)*n;
  if(out)out.push(r[i],g[i],b[i]);
  if(prior)sum+=Math.min(1,(Math.abs(prior[k]-r[i])+Math.abs(prior[k+1]-g[i])+Math.abs(prior[k+2]-b[i]))/160);
  k+=3;
 }
 return sum/27;
}
function distance(a,b){
 const A=polygon(a),B=polygon(b);
 return Math.max(...A.map(([x,y],i)=>Math.hypot(x-B[i][0],y-B[i][1])));
}
function create(){
 let misses=0,pending=null,state=null,prior=null,frames=0,seed=1257;
 function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 function fit(data,size,anchor){
  const f=features(data,size),start=state||neutral;
  const search=!state||misses>=2||frames++%10===0;
  let pool=[{p:start},{p:neutral}];
  // Expand acquisition only after ordinary fits fail. Avoid letting
  // individual colourful patches compete with a well-tracked full cube.
  const distant=state?state[2]<.34:misses>=2;
  function metric(p,map){
    if(!distant&&p[2]<.34)return -1;
    let value=score(p,map);
    // Centre colours are only a tie-breaker for reacquisition. A large
    // bonus can align a false grid with neighbouring stickers when real
    // centres are hidden. Let the outline and grid edges dominate.
    if(anchor&&distant&&value>0){
      const project=camera(p),[r,g,b]=f.fine.rgb;
      let hits=0;
      for(let i=0;i<3;i++){
        const [x,y]=project(...sites[4+9*i]),k=(x|0)+(y|0)*n;
        if(anchor(i,r[k],g[k],b[k]))hits++;
      }
      if(hits>=2)value+=hits===3?.025:.012;
    }
    return prior&&misses<2&&value>0?value-.24*patches(p,map,prior):value;
  }
  const sizes=[.16,.14,.16,.26,.28,.19,.32];
  for(let i=0;i<(search?900:60);i++)pool.push({p:neutral.map((v,j)=>v+sizes[j]*(rand()*2-1))});
  if(search&&distant){
    for(let i=0;i<320;i++){
      const p=neutral.map((v,j)=>v+sizes[j]*(rand()*2-1));
      p[2]=.235+rand()*.145;p[6]=.09+rand()*.24;
      pool.push({p});
    }
  }
  for(const [map,width,keep,cycles] of (search?[[f.wide,.55,32,5],[f.medium,.24,14,5],[f.fine,.11,6,7]]:[[f.wide,.24,8,4],[f.medium,.15,6,4],[f.fine,.09,4,5]])){
   for(const q of pool)q.v=metric(q.p,map);
   for(let i=0;i<cycles;i++){
    pool.sort((a,b)=>b.v-a.v);pool.length=Math.min(pool.length,keep);
    for(const q of pool.slice())for(let j=0;j<7;j++){
     const p=q.p.map((v,k)=>v+sizes[k]*width*(rand()*2-1)*(1-i/cycles*.78));
     const v=metric(p,map);
     if(v>0)pool.push({p,v});
    }
   }
  }
  pool.sort((a,b)=>b.v-a.v);
  let best=pool[0].p,quality=score(best,f.fine);
  // Recover translation against the last 27-patch template when the
  // edge fit drops out. Never reuse an old pose without fresh evidence.
  if(state&&prior&&misses<2&&(quality<.56||patches(best,f.fine,prior)>.35)){
    let high=.46;
    for(let x=-3;x<=3;x++)for(let y=-3;y<=3;y++){
      const p=state.slice();p[0]+=x*.014;p[1]+=y*.014;
      const q=score(p,f.fine);if(q<.49)continue;
      const diff=patches(p,f.fine,prior);
      if(diff<.13&&q-.5*diff>high){high=q-.5*diff;best=p;quality=q}
    }
  }
  const residual=patches(best,f.fine,prior);
  const points=polygon(best);
  const follows=state&&misses<2&&quality>=.49&&residual<.13&&distance(state,best)<.06;
  if((quality<.56&&!follows)||(residual>.63&&misses<2)){
    misses++;pending=null;return null;
  }
  // Require a second independent fit before moving the sticker grid
  // to a new location. Keep the previous template through brief dropouts.
  if(state&&(distance(state,best)>Math.max(.063,best[2]*.23)||misses>=2)){
    if(!pending||distance(pending,best)>.045){pending=best;misses++;return null}
  }
  pending=null;misses=0;
  state=best;prior=[];patches(best,f.fine,null,prior);
  return {points,quality,residual,scale:best[2]};
 }
 return {fit,reacquire(){state=prior=pending=null;misses=2},reset(){state=prior=pending=null;misses=0}};
}
  // Unit square to a planar quadrilateral, preserving perspective.
  function project([a,b,c,d]){
    const [x,y]=a,dx=b[0]-c[0],dy=b[1]-c[1],ex=d[0]-c[0],ey=d[1]-c[1];
    const sx=x-b[0]+c[0]-d[0],sy=y-b[1]+c[1]-d[1],det=dx*ey-dy*ex;
    const g=(sx*ey-sy*ex)/det,h=(dx*sy-dy*sx)/det;
    return (u,v)=>a.map((z,i)=>(z+(b[i]*(1+g)-z)*u+(d[i]*(1+h)-z)*v)/(1+u*g+v*h));
  }
root.GridTrack=Object.freeze({create,project});
})(globalThis);

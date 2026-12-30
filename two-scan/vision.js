/* 2×2 face-by-face trial. Centre-free version of the v79 planar crop. */
(function(root){'use strict';
const N=180,faces='URFDLB',order='FRBLUD';
const holds=Object.freeze({F:[],R:['y'],B:['y','y'],L:['y','y','y'],U:["x'"],D:['x']});
function locate(data,prev){
 if(!data||data.length!==N*N*4)throw Error('180px RGBA crop required');
 const planes=[new Float32Array(N*N),new Float32Array(N*N)];
 for(let y=2;y<N-2;y++)for(let x=2;x<N-2;x++){const i=y*N+x;
  for(let a=0;a<2;a++){const step=a?N:1,lo=(i-step)*4,hi=(i+step)*4;
   planes[a][a?x*N+y:i]=Math.min(1,(Math.abs(data[hi]-data[lo])+Math.abs(data[hi+1]-data[lo+1])+Math.abs(data[hi+2]-data[lo+2]))/105)}}
 function axis(a){let best={score:-Infinity};
  for(let k=-4;k<=4;k++){const tilt=k*.05,h=new Float32Array(N);
   for(let y=44;y<137;y+=2){const off=y*N+Math.round((y-90)*tilt);for(let x=3;x<177;x++)h[x]+=planes[a][off+x]||0}
   const v=h.map((t,i)=>Math.min(1,(t+.55*((h[i-1]||0)+(h[i+1]||0)))/49));
   for(let c=64;c<=116;c++)for(let r=24;r<=39;r++){
    if(c-2*r<3||c+2*r>176)continue;
    const mid=v[c],left=v[c-2*r],right=v[c+2*r],extra=Math.max(v[c-4*r]||0,v[c+4*r]||0);
    const score=mid+.75*(left+right)+.25*Math.min(left,right)-.35*extra-.005*Math.abs(c-90)-.006*Math.abs(r-32)-.01*Math.abs(k)-
      (prev?.[a]?Math.min(.14,.007*Math.abs(prev[a].c-c)+.012*Math.abs(prev[a].r-r)):0);
    if(score>best.score)best={score,c,r,tilt,mid,left,right,extra}
   }}return best}
 const x=axis(0),y=axis(1),point=(i,j)=>{const a=x.c-90+i*x.r,b=y.c-90+j*y.r,d=1-x.tilt*y.tilt;return [90+(a+x.tilt*b)/d,90+(b+y.tilt*a)/d]};
 const ok=[x,y].every(a=>a.mid>.34&&a.left>.27&&a.right>.27&&a.score>1.05&&a.extra<.65)&&Math.abs(x.tilt+y.tilt)<=.25&&Math.abs(x.r-y.r)<=7;
 return {axes:[x,y],point,ok}
}
// Physical colours, NOT the older 3×3 solver frame: U white/R red/F green/D yellow/L orange/B blue.
function colour([r,g,b]){
 const hi=Math.max(r,g,b),lo=Math.min(r,g,b),delta=hi-lo,sat=delta/(hi||1);
 let h=hi===r?(g-b)/(delta||1):hi===g?2+(b-r)/(delta||1):4+(r-g)/(delta||1);h=(h*60+360)%360;
 const id=sat<.27?'U':h<13||h>=333?'R':h<39?'L':h<78?'D':h<173?'F':'B';
 const weak=hi<55||(sat>.19&&sat<.35)||id==='U'&&hi<100||[13,39,78,173,333].some(t=>Math.abs(h-t)<5);
 return {id,weak}
}
function sample(data,g,i){
 const votes=Object.fromEntries([...faces].map(f=>[f,0])),rgb=[0,0,0];let count=0;
 for(let u=-3;u<=3;u++)for(let v=-3;v<=3;v++){const [x,y]=g.point((i%2?1:-1)+u*.16,(i<2?-1:1)+v*.16),a=Math.round(x),b=Math.round(y);
  if(a<0||a>=N||b<0||b>=N)continue;
  const p=4*(N*b+a),triplet=[data[p],data[p+1],data[p+2]],{id,weak}=colour(triplet);votes[id]+=weak?.45:1;triplet.forEach((t,j)=>rgb[j]+=t);count++}
 const [id,alt]=[...faces].sort((a,b)=>votes[b]-votes[a]);return {id,alt,q:votes[id]/Math.max(1,count),rgb:rgb.map(t=>Math.round(t/Math.max(1,count)))}
}
function read(data,previous){const grid=locate(data,previous);return {grid,tiles:grid.ok?Array.from({length:4},(_,i)=>sample(data,grid,i)):[]}}
function stabilizer(){
 let recent=[],last=null,time=-Infinity;
 function reset(){recent=[];last=null;time=-Infinity}
 const empty=()=>({ready:false,colours:['?','?','?','?'],count:0});
 function observe(frame,ms){
  if(!Number.isFinite(ms)||ms<=time)return empty();time=ms;
  if(!frame?.grid?.ok||frame.tiles?.length!==4){recent=[];last=null;return empty()}
  const axes=frame.grid.axes;if(last&&axes.some((v,k)=>Math.abs(v.c-last[k].c)>8||Math.abs(v.r-last[k].r)>4||Math.abs(v.tilt-last[k].tilt)>.1))recent=[];
  last=axes;recent=recent.filter(x=>ms-x.ms<=850);recent.push({ms,tiles:frame.tiles});if(recent.length>6)recent.shift();
  const stable=recent.length>=3&&ms-recent[0].ms>=180;
  const colours=Array.from({length:4},(_,i)=>{if(!stable)return '?';const cur=frame.tiles[i];if(cur.q<.68||!faces.includes(cur.id))return '?';
   return recent.filter(x=>x.tiles[i].id===cur.id&&x.tiles[i].q>=.68).length>=3&&recent.every(x=>x.tiles[i].q<.68||x.tiles[i].id===cur.id)?cur.id:'?'});
  const count=colours.filter(c=>c!=='?').length;return {ready:stable&&count>=2,colours,count}
 }
 return {observe,reset}
}
function collection(decode){
 if(typeof decode!=='function')throw Error('exact 2x2 decoder required');const values=Array(24).fill('?'),confirmed=new Set();
 const validFace=f=>typeof f==='string'&&f.length===1&&faces.includes(f);
 function face(f){if(!validFace(f))throw Error('face');const a=4*faces.indexOf(f);return values.slice(a,a+4)}
 function setFace(f,row){if(!validFace(f)||!Array.isArray(row)||row.length!==4||row.some(c=>typeof c!=='string'||c.length!==1||!faces.includes(c)))throw Error('Confirm all four colours');
  values.splice(4*faces.indexOf(f),4,...row);confirmed.add(f);return status()}
 function status(){const counts=Object.fromEntries([...faces].map(f=>[f,values.filter(c=>c===f).length])),complete=confirmed.size===6;let error='',position=null;
  if(complete){if(Object.values(counts).some(n=>n!==4))error='colours';else try{decode(values.join(''));position=values.join('')}catch(e){error=e.message||'corner'}}
  return {complete,confirmed:[...confirmed],counts,error,position,values:[...values]}}
 return {face,setFace,status}
}
root.CubeTwoVision=Object.freeze({N,faces,order,holds,locate,colour,read,stabilizer,collection});
})(globalThis);

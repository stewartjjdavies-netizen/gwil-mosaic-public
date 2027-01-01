// Deterministic outline regression: no browser or photographs needed.
// The camera-level regression in corner.py stays unchanged.
import assert from 'node:assert/strict';
import '../tracker.js';
import '../cube-check.js';
const {create,project}=globalThis.GridTrack, {replay,solved}=globalThis.CubeCheck;
const size=720,faces='URFDLB';
const rgb=[[255,255,255],[20,101,207],[219,24,59],[255,223,37],[24,174,100],[255,131,20]];
const quads=[[0,1,6,5],[5,6,3,4],[6,1,2,3]],base=[[.50,.08],[.91,.25],[.89,.73],[.5,.93],[.11,.73],[.09,.25],[.5,.46]];
const moves="B2 L D R' U F2 L2 D'";
let cube=solved;
for(let i=0;i<1;i++)cube=replay(cube,moves);
// This is the fixture chosen by corner.py's unique-bottom path.
assert.equal(cube,'RBBUUDUFFDBULRFFRULLLDFUDRUBFLBDDBUFDBBRLLRLLRRFDBURFD');
function canvas(colour){
 const data=new Uint8ClampedArray(size*size*4);
 for(let i=0;i<data.length;i+=4){data[i]=colour[0];data[i+1]=colour[1];data[i+2]=colour[2];data[i+3]=255;}
 return data;
}
function polygon(data,pts,colour){
 const left=Math.max(0,Math.floor(Math.min(...pts.map(p=>p[0])))),right=Math.min(size-1,Math.ceil(Math.max(...pts.map(p=>p[0]))));
 const top=Math.max(0,Math.floor(Math.min(...pts.map(p=>p[1])))),bottom=Math.min(size-1,Math.ceil(Math.max(...pts.map(p=>p[1]))));
 for(let y=top;y<=bottom;y++)for(let x=left;x<=right;x++){
  if(!pts.every(([a,b],i)=>{const [c,d]=pts[(i+1)%pts.length];return (c-a)*(y+.5-b)-(d-b)*(x+.5-a)>=0}))continue;
  const k=4*(y*size+x);data[k]=colour[0];data[k+1]=colour[1];data[k+2]=colour[2];
 }
}
function picture({masked=[],second=false,shift=0,tilt=0,zoom=1,tint=[1,1,1],shade=1,background=[20,23,27],state=cube}={}){
 const points=base.map(([x,y])=>[.5+(x-.5)*zoom+shift,.5+(y-.5+tilt*(x-.5))*zoom]);
 const data=canvas(background),hold=second?'URB':'ULF';
 quads.forEach((ids,f)=>{
  const A=ids.map(i=>points[i]),off=9*faces.indexOf(hold[f]);
  for(let j=0;j<9;j++){
   function pos(u,v){const x=(j%3+u)/3,y=(Math.floor(j/3)+v)/3,weights=[(1-x)*(1-y),x*(1-y),x*y,(1-x)*y];return [0,1].map(k=>size*A.reduce((t,p,i)=>t+weights[i]*p[k],0));}
   const index=f?j:(second?[6,3,0,7,4,1,8,5,2]:[2,5,8,1,4,7,0,3,6])[j];
   const colour=(masked.includes(f*9+j)?[5,5,5]:rgb[faces.indexOf(state[off+index])]).map((c,i)=>Math.round(c*tint[i]*(f===2?shade:1)));
   polygon(data,[pos(.01,.01),pos(.99,.01),pos(.99,.99),pos(.01,.99)],colour);
  }
 });
 return {data,points,hold};
}
function hue(r,g,b){
 const hi=Math.max(r,g,b),lo=Math.min(r,g,b),c=hi-lo;
 if(hi<42)return hi>=25&&g>=1.65*Math.max(r,b)?'L':null;
 if(c/hi<.21&&hi>=72)return 'U';if(c<18||c/hi<.27)return null;
 const h=((hi===r?(g-b)/c:hi===g?2+(b-r)/c:4+(r-g)/c)*60+360)%360;
 return h>=194&&h<=252?'R':h>=78&&h<=162?'L':h>=43&&h<=69&&c/hi>.49?'D':h>=19&&h<=38&&c/hi>.53?'B':h>=327||h<=16?'F':null;
}
const wall=canvas([255,255,255]);
function centres(result,data){
 return quads.map(ids=>{const [x,y]=project(ids.map(i=>result.points[i]))(.5,.5),k=4*(Math.floor(y*size)*size+Math.floor(x*size));return [...data.slice(k,k+3)]});
}
function check(frame,wallFrames,{masked=[],maxError=.062,frames=9,strict=true}={}){
 const tracker=create(),anchor=(f,r,g,b)=>hue(r,g,b)===frame.hold[f];
 for(let i=0;i<wallFrames;i++)assert.equal(tracker.fit(wall,size,anchor),null,'wall cannot be a cube');
 let last=null,settled=false,accepted=0;
 for(let j=0;j<frames;j++){
  const fit=tracker.fit(frame.data,size,last?null:anchor);
  if(!fit)continue;
  const current=centres(fit,frame.data);
  const hasAnchor=current.some((c,f)=>hue(...c)===frame.hold[f]);
  const stable=last&&fit.points.every(([x,y],i)=>Math.hypot(x-last[i][0],y-last[i][1])<.065);
  last=hasAnchor?fit.points:null;
  if(!hasAnchor||!stable)continue;
  settled=true;accepted++;
  const error=Math.max(...fit.points.map(([x,y],i)=>Math.hypot(x-frame.points[i][0],y-frame.points[i][1])));
  assert(error<maxError,`false outline after ${wallFrames} wall frames: error ${error.toFixed(3)}`);
  for(const i of masked.filter(i=>i%9===4)){
   const c=current[(i-4)/9];assert(Math.max(...c)<35,`hidden centre ${i} sampled a neighbour: ${c}`);
  }
 }
 if(strict)assert(settled,`no settled outline after ${wallFrames} wall frames`);
 return accepted;
}
const obscured=picture({masked:[4,13,0,11]});
let total=0;
for(let n=0;n<=24;n++)total+=check(obscured,n,{masked:[4,13]});
console.log('PASS 25 wall/acquisition sequences with obscured centres; '+total+' correctly aligned frames');
for(const opt of [{},{second:true},{shift:.012},{tilt:.045},{tint:[1,.8,.5]},{shade:.85},{masked:[0,9,17,26]},{masked:[22,0,11]},{background:[225,225,225]},{zoom:.8},{zoom:.65},{second:true,zoom:.65}]){
 const frame=picture(opt);
 for(const n of [0,4,9])check(frame,n,{masked:opt.masked||[],maxError:opt.zoom&&opt.zoom<.8?.06:.062,frames:12});
}
console.log('PASS clean, second view, shifted, tilted, warm, shadow, partial, light-background and smaller outlines');

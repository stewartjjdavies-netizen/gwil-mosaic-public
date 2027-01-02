// The new Home's cubes and icons, for the pages styled to match it. A picture is drawn once and copied after that.
import {geometry,renderer} from './home-dynamic/cubes.mjs';
import {makeStickers} from './home-dynamic/stickers.mjs';
import {cubes} from './home-dynamic/puzzles.mjs';
import {pyraminx as homePyraminx} from './home-dynamic/pyraminx.mjs';
import {camera,projectedStickers,roundedSticker} from './pyraminx/board.mjs';
const sizes=new Map(),pictures=new Map();
const surface=(w,h=w)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
function size(n){
 if(!sizes.has(n)){
  const model=geometry(n),view=renderer(model,()=>true),c=view.snapshot(surface(670),model.solved),d=c.getContext('2d').getImageData(0,0,670,670).data;
  // The outline is the same whatever the colours, so it's only measured once.
  let l=670,t=670,r=0,b=0;
  for(let i=3,k=0;i<d.length;i+=4,k++)if(d[i]>48){const x=k%670,y=k/670|0;l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)}
  sizes.set(n,{model,view,l,t,w:r+1-l,h:b+1-t})
 }
 return sizes.get(n)
}
// Home calls yellow the top and orange the right. These letters have white on top, green in front and red on the right.
const letters={U:'D',R:'L',F:'F',D:'U',L:'R',B:'B'};
// A Pyraminx, point up with green in front, cropped like the cubes. With `inks` it's in those colours with dark lines, and it can be from behind and below.
const soft={Y:'#ffe062',R:'#fe7364',G:'#77e37a',B:'#40b4fd','?':'#d0d7df'};
export function pyraminx(canvas,cube,inks,back){
 const p=shape(cube,inks,back);fit(canvas,p)
}
const fit=(canvas,p)=>{const c=canvas.getContext('2d'),k=Math.min(canvas.width/p.width,canvas.height/p.height);c.clearRect(0,0,canvas.width,canvas.height);c.imageSmoothingQuality='high';c.drawImage(p,(canvas.width-p.width*k)/2,(canvas.height-p.height*k)/2,p.width*k,p.height*k)};
function shape(cube,inks=soft,back=false){
 const all=surface(670),c=all.getContext('2d'),path=ps=>{c.beginPath();ps.forEach((p,i)=>c[i?'lineTo':'moveTo'](...p));c.closePath()};c.lineJoin='round';let l=670,t=670,r=0,b=0;
 for(const {id,points} of projectedStickers(camera(670,670,back?{yaw:-.72+Math.PI,pitch:-.6}:{yaw:-.72,pitch:.25}))){
  for(const [x,y] of points){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)}
  path(points);c.fillStyle=c.strokeStyle=inks===soft?'#fff':'#191b20';c.lineWidth=4;c.fill();c.stroke();
  c.beginPath();roundedSticker(points).forEach(({from,corner,to},i)=>{c[i?'lineTo':'moveTo'](...from);c.quadraticCurveTo(...corner,...to)});c.closePath();c.fillStyle=inks[cube[id]];c.fill()
 }
 const w=Math.ceil(r-l)+4,h=Math.ceil(b-t)+4,crop=surface(w,h);crop.getContext('2d').drawImage(all,2-l,2-t);return crop
}
export function drawCube(canvas,cube){
 if(cube.length===36){
  if(!pictures.has(cube))pictures.set(cube,shape(cube));
  return fit(canvas,pictures.get(cube))
 }
 const n=cube.length===24?2:3,{view,l,t,w,h}=size(n);
 if(!pictures.has(cube)){
  if(pictures.size>150)pictures.clear();
  const crop=surface(w,h);crop.getContext('2d').drawImage(view.snapshot(surface(670),[...cube].map(c=>letters[c]).join('')),-l,-t);pictures.set(cube,crop)
 }
 const c=canvas.getContext('2d'),k=Math.min(canvas.width/w,canvas.height/h);
 c.clearRect(0,0,canvas.width,canvas.height);c.imageSmoothingQuality='high';
 c.drawImage(pictures.get(cube),(canvas.width-w*k)/2,(canvas.height-h*k)/2,w*k,h*k)
}
// One with no colours yet.
export const plain=(canvas,puzzle)=>drawCube(canvas,puzzle==='pyraminx'?'?'.repeat(36):'U'.repeat(puzzle==='2x2'?24:54));
const icons={};
// A small canvas, or null for an icon Home hasn't got.
// The 2×2's and the Pyraminx's are the ones Home has for them.
export function icon(key,puzzle='3x3'){
 if(puzzle==='2x2')return (icons['2x2']??=cubes.get('2x2')('2x2',null).icon)(key);
 if(puzzle==='pyraminx')return (icons.pyraminx??=homePyraminx('pyraminx',null).icon)(key);
 const {model,view}=size(3);
 return (icons['3x3']??=makeStickers(model,view,model.replay(model.solved,"U' M2 U' M U2 M' U' M2 U")))(key)
}

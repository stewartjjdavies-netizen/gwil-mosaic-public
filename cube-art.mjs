// The new Home's cubes and icons, for the pages styled to match it. A picture is drawn once and copied after that.
import {geometry,renderer} from './home-dynamic/cubes.mjs';
import {makeStickers} from './home-dynamic/stickers.mjs';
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
export function drawCube(canvas,cube){
 const n=cube.length===24?2:3,{view,l,t,w,h}=size(n);
 if(!pictures.has(cube)){
  if(pictures.size>150)pictures.clear();
  const crop=surface(w,h);crop.getContext('2d').drawImage(view.snapshot(surface(670),[...cube].map(c=>letters[c]).join('')),-l,-t);pictures.set(cube,crop)
 }
 const c=canvas.getContext('2d'),k=Math.min(canvas.width/w,canvas.height/h);
 c.clearRect(0,0,canvas.width,canvas.height);c.imageSmoothingQuality='high';
 c.drawImage(pictures.get(cube),(canvas.width-w*k)/2,(canvas.height-h*k)/2,w*k,h*k)
}
let icons;
// A small canvas, or null for an icon Home hasn't got.
export function icon(key){
 const {model,view}=size(3);
 icons??=makeStickers(model,view,model.replay(model.solved,"U' M2 U' M U2 M' U' M2 U"));
 return icons(key)
}

import {axes,vertices,stickers,solved,apply} from './model.mjs';
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const sub=(a,b)=>a.map((v,i)=>v-b[i]);
export function parseMoves(value){
  if(typeof value!=='string')throw Error('Enter a sequence of Pyraminx turns.');
  const source=value.replace(/[‘’′]/g,"'");
  let index=0;const seq=[];
  while(index<source.length){
    if(/\s/.test(source[index])){index++;continue;}
    const m=/^[ULRBulrb]'?/.exec(source.slice(index));
    if(!m)throw Error('Invalid turn at character '+(index+1)+'. Use U L R B, lowercase tips, and apostrophes.');
    seq.push(m[0]);index+=m[0].length;
    if(seq.length>1000)throw Error('Use no more than 1,000 turns.');
  }
  return seq;
}
export function fromMoves(value){return apply(solved,parseMoves(value));}
// Flatten one outward-facing triangle; choose U at the top on each side,
// and rotate the underside so the original front edge stays at the top.
export function flatFace(face){
  if(!Number.isInteger(face)||face<0||face>3)throw Error('Invalid face');
  const top=face===0?3:0;
  let [left,right]=[0,1,2,3].filter(i=>i!==face&&i!==top);
  if(dot(cross(sub(vertices[right],vertices[left]),sub(vertices[top],vertices[left])),vertices[face])>0)
    [left,right]=[right,left];
  const point=w=>{
    const p=[(w[top]*.5+w[right])/3,(w[left]+w[right])/3];
    return face===0?p.map(v=>1-v):p;
  };
  return {top,left,right,inverted:face===0,cells:stickers.filter(s=>s.face===face).map(s=>({id:s.id,points:s.corners.map(point)}))};
}
export const faceNames=['Underneath','Right','Left','Front'];
export const names={Y:'Yellow',B:'Blue',R:'Red',G:'Green','?':'Blank'};

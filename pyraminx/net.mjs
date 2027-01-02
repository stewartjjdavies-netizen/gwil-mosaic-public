// Exact flattening of the model's barycentric sticker coordinates.
// Four small equilateral faces make one large equilateral triangle.
// Face opposite B is inverted in the centre. Each outer face is hinged
// along its actual shared edge with the central face.
import {vertices,stickers,axes} from './model.mjs';
import {candidates} from './board.mjs';
const h=300*Math.sqrt(3),mid=h/2;
export const width=600,height=h;
const hinge={0:[300,h],1:[150,mid],2:[450,mid]};
const outside=[[300,0],[600,h],[0,h]];
export const faces=Object.freeze([...axes].map((_,face)=>{
 const map=Object.fromEntries([0,1,2,3].filter(i=>i!==face).map(i=>[i,i===3?outside[face]:hinge[i]]));
 return Object.freeze(map);
}));
const points=(face,weights)=>[0,1].map(dim=>weights.reduce((n,w,i)=>n+w*(faces[face][i]?.[dim]??0)/3,0));
const round=x=>Math.round(x*1e6)/1e6;
export const net=Object.freeze(stickers.map(s=>Object.freeze({
 id:s.id,face:s.face,kind:s.kind,points:s.corners.map(w=>points(s.face,w).map(round))
})));
const sub=(a,b)=>a.map((v,i)=>v-b[i]),dot=(a,b)=>a.reduce((n,v,i)=>n+v*b[i],0);
function projection(face){
 const [a,b,c]=[0,1,2,3].filter(i=>i!==face);
 const e=sub(vertices[b],vertices[a]),f=sub(vertices[c],vertices[a]),g11=dot(e,e),g12=dot(e,f),g22=dot(f,f),det=g11*g22-g12*g12;
 const u=sub(faces[face][b],faces[face][a]),v=sub(faces[face][c],faces[face][a]);
 return {vector:x=>{
  const de=dot(x,e),df=dot(x,f),s=(de*g22-df*g12)/det,t=(df*g11-de*g12)/det;
  return u.map((n,i)=>n*s+v[i]*t);
 }};
}
// Same signed physical row/tangent classifier as the 3D board, viewed
// directly perpendicular to each unfolded face (no foreshortening).
export const gestures=Object.freeze(net.map(s=>candidates(s.id,projection(s.face)).map(g=>({move:g.move,vector:g.vector.map(round)}))));

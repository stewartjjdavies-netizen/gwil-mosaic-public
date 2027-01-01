// Whole-puzzle regrip guidance, not a layer turn. Final projection uses
// the exact same outward orientation and sticker addresses as flatFace.
import {vertices,stickers} from './model.mjs';
import {flatFace} from './input.mjs';
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k);
const unit=v=>mul(v,1/Math.hypot(...v)),mean=ps=>ps[0].map((_,i)=>ps.reduce((s,p)=>s+p[i],0)/ps.length);
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
export function basis(face){
 const {top,left,right,inverted}=flatFace(face);
 const x=mul(unit(sub(vertices[right],vertices[left])),inverted?-1:1);
 const y=mul(unit(sub(vertices[top],mean([vertices[left],vertices[right]]))),inverted?-1:1);
 return [x,y,unit(cross(x,y))]
}
// A unit quaternion for the rotation matrix whose rows are the camera basis.
function quat(m){
 const t=m[0][0]+m[1][1]+m[2][2];let q;
 if(t>0){const s=Math.sqrt(t+1)*2;q=[s/4,(m[2][1]-m[1][2])/s,(m[0][2]-m[2][0])/s,(m[1][0]-m[0][1])/s]}
 else if(m[0][0]>m[1][1]&&m[0][0]>m[2][2]){const s=Math.sqrt(1+m[0][0]-m[1][1]-m[2][2])*2;q=[(m[2][1]-m[1][2])/s,s/4,(m[0][1]+m[1][0])/s,(m[0][2]+m[2][0])/s]}
 else if(m[1][1]>m[2][2]){const s=Math.sqrt(1+m[1][1]-m[0][0]-m[2][2])*2;q=[(m[0][2]-m[2][0])/s,(m[0][1]+m[1][0])/s,s/4,(m[1][2]+m[2][1])/s]}
 else{const s=Math.sqrt(1+m[2][2]-m[0][0]-m[1][1])*2;q=[(m[1][0]-m[0][1])/s,(m[0][2]+m[2][0])/s,(m[1][2]+m[2][1])/s,s/4]}
 return unit(q)
}
function matrix([w,x,y,z]){
 return [[1-2*(y*y+z*z),2*(x*y-w*z),2*(x*z+w*y)],[2*(x*y+w*z),1-2*(x*x+z*z),2*(y*z-w*x)],[2*(x*z-w*y),2*(y*z+w*x),1-2*(x*x+y*y)]]
}
export function turnBasis(from,to,t){
 const a=quat(basis(from));let b=quat(basis(to)),d=dot(a,b);if(d<0){b=mul(b,-1);d=-d}
 if(d>.9995)return matrix(unit(a.map((v,i)=>v+(b[i]-v)*t)));
 const angle=Math.acos(Math.min(1,d)),s=Math.sin(angle);
 return matrix(a.map((v,i)=>(v*Math.sin((1-t)*angle)+b[i]*Math.sin(t*angle))/s))
}
export function projected(b,width=260,height=220){
 // Face-on size is fixed, while the rotation remains a rigid 3D projection.
 const scale=Math.min(width/6.5,height/6),project=p=>[width/2+dot(p,b[0])*scale,height/2-dot(p,b[1])*scale];
 return stickers.filter(s=>dot(mul(unit(vertices[s.face]),-1),b[2])>1e-5).map(s=>({id:s.id,face:s.face,depth:dot(mean(s.points),b[2]),points:s.points.map(project)})).sort((a,b)=>a.depth-b.depth)
}

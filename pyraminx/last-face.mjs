// The last face, worked out from the other three. A scan never has to show the underside.
// Nearly always only one fits. For 1 in 40 there are three, and any one of its three edge stickers tells them apart.
import {stickers} from './model.mjs';
import {inspect} from './solver.mjs';
const colours='YBRG',axisOf=(s,n)=>s.bands.indexOf(n);
const piece=(kind,axis)=>stickers.filter(s=>s.kind===kind&&axisOf(s,kind==='tip'?2:1)===axis);
const orders=a=>a.length<2?[a]:[...new Set(a)].flatMap(c=>{const rest=a.slice();rest.splice(a.indexOf(c),1);return orders(rest).map(r=>[c,...r])});
// Every real Pyraminx that has these colours on the other three faces.
export function lastFaces(state,face=0){
 const known=[...state].map((c,i)=>stickers[i].face===face?'?':c);if(known.some((c,i)=>stickers[i].face!==face&&!colours.includes(c)))return [];
 const corners=[0,1,2,3].filter(a=>a!==face).map(a=>[piece('centre',a),piece('tip',a)]),edges=stickers.filter(s=>s.face===face&&s.kind==='edge').map(s=>s.id),out=[];
 // A corner has every colour but one, and so has its tip. What can be seen of the two usually says which one.
 const fill=(k,cube,used)=>{
  if(k<corners.length){for(const missing of colours){if(used.includes(missing))continue;const next=cube.slice();
   if(corners[k].every(part=>{const seen=part.filter(s=>s.face!==face).map(s=>cube[s.id]),left=[...colours].filter(c=>c!==missing&&!seen.includes(c));if(seen.includes(missing)||left.length!==1)return false;next[part.find(s=>s.face===face).id]=left[0];return true}))fill(k+1,next,used+missing)}return}
  const left=[...colours].flatMap(c=>{const n=9-cube.filter(x=>x===c).length;return n<0?[null]:Array(n).fill(c)});if(left.includes(null)||left.length!==edges.length)return;
  for(const o of orders(left)){const cubeNow=cube.slice();edges.forEach((id,i)=>cubeNow[id]=o[i]);const s=cubeNow.join('');if(inspect(s).ok)out.push(s)}
 };
 fill(0,known,'');return out
}
// Single stickers that would make sense of it if they were another colour. Only ever a hint: the player decides which face to look at.
export function suspects(state,face=0){
 const out=new Set();for(const {id,face:f} of stickers)if(f!==face)for(const c of colours)if(c!==state[id]&&lastFaces(state.slice(0,id)+c+state.slice(id+1),face).length)out.add(id);
 return out
}

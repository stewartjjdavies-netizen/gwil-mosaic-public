// What one Pyraminx face can show, how to make it, and the pictures. Rules worked out in the project's own study of Pyraminx mosaics.
import {stickers,faceColours,turn,apply} from '../../pyraminx/model.mjs';
import {front,table} from './table.mjs';
export const C=[...faceColours];
const perms=a=>a.length?a.flatMap(x=>perms(a.filter(y=>y!==x)).map(p=>[x,...p])):[[]];
const even=p=>p.reduce((n,x,i)=>n+p.slice(i+1).filter(y=>y<x).length,0)%2===0;
const turnings=perms([0,1,2,3]).filter(even);
// The face that's towards you, in the order its colours are written.
export const face=stickers.filter(s=>s.face===3);
const key=(f,cs)=>f+':'+cs.map(c=>c.join('')).sort().join('/'),ids=new Map(stickers.map(s=>[key(s.face,s.corners),s.id]));
// The same nine places on every face, each way round.
const looks=turnings.map(p=>face.map(s=>ids.get(key(p[s.face],s.corners.map(c=>{const q=[0,0,0,0];c.forEach((v,i)=>q[p[i]]=v);return q})))));
export const shows=(cube,pattern)=>looks.some(l=>l.every((id,i)=>cube[id]===pattern[i]));
const tips=[0,1,2].map(a=>({name:'ulr'[a],tip:face.findIndex(s=>s.kind==='tip'&&s.bands[a]===2),next:face.findIndex(s=>s.kind==='centre'&&s.bands[a]===1)}));
const at=front.map(id=>face.findIndex(s=>s.id===id)),known=new Map();
// A short way to make a face, with the fewest big turns first, or null if it can’t be made. `goal` is how to hold a solved one to begin.
function way(pattern){
 if(known.has(pattern))return known.get(pattern);let best=null;
 for(const p of turnings){
  const goal=p.map(i=>C[i].repeat(9)).join(''),back=c=>C[p.indexOf(C.indexOf(c))],path=table[at.map(i=>back(pattern[i])).join('')];if(path===undefined)continue;
  let cube=apply(goal,[...path].map(m=>m===m.toLowerCase()?m.toUpperCase()+"'":m)),moves=[...path].map(m=>m===m.toLowerCase()?m.toUpperCase()+"'":m),ok=true;
  for(const t of tips){const m=['',t.name,t.name+"'"].find(m=>(m?turn(cube,m):cube)[face[t.tip].id]===pattern[t.tip]);if(m===undefined){ok=false;break}if(m){cube=turn(cube,m);moves.push(m)}}
  if(ok&&(!best||moves.length<best.moves.length))best={goal,moves};
 }
 known.set(pattern,best);return best;
}
// Some are made with their colours going round the other way. What one of those can show is the mirror image of what the other can, turned the mirrored way.
const swap=s=>s.corners.map(c=>[c[0],c[2],c[1]].join('')).sort().join('/'),place=face.map(s=>s.corners.map(c=>c.slice(0,3).join('')).sort().join('/')),across=face.map(s=>place.indexOf(swap(s)));
const reflect=m=>({L:'R',R:'L',l:'r',r:'l'}[m[0]]||m[0])+(m[1]?'':"'");
export function make(pattern,other=false){
 if(!other)return way(pattern);const w=way(across.map(i=>pattern[i]).join(''));
 return w&&{goal:[0,2,1,3].map(f=>w.goal.slice(f*9,f*9+9)).join(''),moves:w.moves.map(reflect)};
}
// A picture is a list of puzzles, each pointing up or down. Places are in puzzle widths, with y going down.
const H=Math.sqrt(3)/2,mix=(w,ps)=>[0,1].map(d=>w.slice(0,3).reduce((n,v,i)=>n+v*ps[i][d],0)/3);
export function grid(inside,n){
 const out=[];for(let r=-n;r<n;r++)for(let c=-2*n;c<2*n;c++)for(const up of [true,false]){
  const x=c+r/2+.5,y=r*H,ps=up?[[x+.5,y],[x,y+H],[x+1,y+H]]:[[x+1,y+H],[x+1.5,y],[x+.5,y]],mid=mix([1,1,1],ps);
  if(inside(mid[0],mid[1]))out.push({up,ps,mid,cells:face.map(s=>s.corners.map(w=>mix(w,ps)))});
 }return out.sort((a,b)=>Math.round((a.mid[1]-b.mid[1])*3)||a.mid[0]-b.mid[0]);
}
const hex=n=>(x,y)=>Math.abs(y)<n*H&&Math.abs(y)+2*H*Math.abs(x)<2*n*H;
const up3=(x,y)=>y<4*H&&y-2*H*Math.abs(x)>-4*H,star=n=>(x,y)=>{const t=(a,b)=>b<n*H&&b-2*H*Math.abs(a)>-2*n*H;return t(x,y)||t(x,-y)};
const middle=cs=>mix([1,1,1],cs),hyp=Math.hypot;
const scenes={
 pinwheel:{shape:hex(1),n:1,at:(x,y)=>{const r=hyp(x,y),a=(Math.atan2(y,x)*3/Math.PI+12)%1;return r<.3?'Y':r>.72?'B':a<.5?'R':'G'}},
 mountain:{shape:up3,n:4,at:(x,y)=>{
  const z=y/H;if(hyp(x,y+1.73)<.62)return 'Y';
  const ridge=Math.min(-.7+Math.abs(x+.8)*1.9,-.05+Math.abs(x-.95)*1.7,1.25);
  if(z<ridge)return 'B';if(z<1.95)return 'R';
  return Math.abs(x-.1-.45*Math.sin((z-1.6)*1.7))<.2+(z-1.9)*.16?'B':'G'}},
 flower:{shape:hex(3),n:3,at:(x,y)=>{
  if(hyp(x,y)<.62)return 'Y';for(let k=0;k<6;k++){const a=Math.PI/3*k;if(hyp(x-1.28*Math.cos(a),y-1.28*Math.sin(a))<.63)return 'R'}
  for(let k=0;k<6;k++){const a=Math.PI/3*k+Math.PI/6;if(hyp(x-1.45*Math.cos(a),y-1.45*Math.sin(a))<.52)return 'G'}return 'B'}},
 star:{shape:star(2),n:4,at:(x,y)=>{const t=(k)=>{const f=(a,b)=>b<k*H&&b-2*H*Math.abs(a)>-2*k*H;return f(x,y)||f(x,-y)};return t(.67)?'R':t(1.34)?'Y':'B'}},
 fish:{shape:hex(4),n:4,at:(x,y)=>{
  const X=x+.5,body=(X/2.1)**2+(y/1.5)**2;
  if(hyp(x+1.5,y+.289)<.25)return 'B';
  if(body<1)return X<-.5?'Y':X<.05?'R':X<.6?'Y':X<1.15?'R':'Y';
  if(X>1.6&&X<3.1&&Math.abs(y)<(X-1.25)*.85)return X>2.55?'R':'Y';
  if(y<-1&&y>-2.25&&X>-.7&&X<1.2&&y>-2.3+Math.abs(X-.5)*.9)return 'R';
  if(y>2.5+.3*Math.sin(x*2.3))return 'G';
  return y>.3&&Math.abs(x+2.5-.2*Math.sin(y*3.2))<.2||y>.9&&Math.abs(x-1.9-.2*Math.sin(y*3.2))<.2?'G':'B'}}
,
 // The world, each continent in a colour of its own, from the Natural Earth coastline. Written out puzzle by puzzle, left to right from the top.
 world:{shape:(x,y)=>Math.abs(y)<3*H&&Math.abs(y)+2*H*Math.abs(x)<10*H,n:5,drawn:'BBBBBBBBBBYYBBRBYYYYYYYYYYYBBBBBBBBBBBBBBBBBBBBBBBGBBYBBBBBBBBBRRBBBBBBBRRRBBBRRBYBYYBYYBYBBYBYBBBBBBBBBBBBBGGBBBBGBBGGGBBBBGBBBBBBBBBBRRRRRBRRRRRRRBRRRRYYYBBBBYBYYRBBBYBBBBBRRRRRRBBBGGGGGGBBBGGGGGGBBBGGBGGBBBBBBRBBRRRRRRRRRRBRRRBRRRRBBBBBBBBBRRRRBRRRRGRRGRRRRRGGGGGGGGGBGGBGGGGGBBBBBBBBBBBBBBBBBBRRRRRRRRRRRBBBBRBBBBBBBBBBBRRRYBYRRYRRGGGGGGGGGGGGGGGGGGBGBGGBBBBBBBBBBBBBBBBBBBBRBBRBBRBBBBBBRRBBRBBBBBBBBBYYBYBBYBRGYYGBGGYGGGGGGGGGGGGGGGGGGGBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBRBBBGBBBBBBBBBGBBBBYYBYBYYBYYGYYYYYYGBGBBBBBBBGBBBBGBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBGGGGGBGGGBBGBBBBBBYYBYBYYBYBBYBYGBBYBBBBBBBBBRBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBGGBGBGGBGBBBBBGBBBBYBYBBYBYBBBBBBBBBBBBBBBBBBBBRRRRRRBBBBBBBBBBBBBBBBBBBBBBBBBBBBGGGGGBGGBBBBBBBBBBBBBYYBYYBBBBBBBBBRBBRBBRBBBBRBBBBBBBBBBBBBBBBBBBBBBBBGBBGBBGBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB'}
};
// A face that can’t be made needs one sticker changed. Choose the change that's nearest to what's around it.
function repair(pattern,t,all,other){
 let best=null;for(let i=0;i<9;i++)for(const c of C)if(c!==pattern[i]){const next=pattern.slice(0,i)+c+pattern.slice(i+1);if(!make(next,other))continue;
  const m=middle(t.cells[i]);let near=0;for(const s of all){const d=hyp(s.m[0]-m[0],s.m[1]-m[1]);if(d>.01&&d<.5)near+=(s.c===c?1:0)/(d+.1)}if(!best||near>best.near)best={near,pattern:next,i}}return best;
}
export const shapes=Object.fromEntries(Object.entries(scenes).map(([id,s])=>[id,grid(s.shape,s.n+1)]));
// What was asked for, and the same with every puzzle one that can really be made.
export function legal(tiles,asked,other=false){const all=tiles.flatMap((t,k)=>t.cells.map((c,i)=>({m:middle(c),c:asked[k][i]})));return asked.map((p,k)=>{if(make(p,other))return {pattern:p,asked:p,fixed:-1};const r=repair(p,tiles[k],all,other);return {pattern:r.pattern,asked:p,fixed:r.i}})}
export const picture=(id,other=false)=>{const tiles=shapes[id];return legal(tiles,tiles.map((t,k)=>scenes[id].drawn?scenes[id].drawn.slice(k*9,k*9+9):t.cells.map(c=>scenes[id].at(...middle(c))).join('')),other)};

// Hints for a whole 3×3: following them always solves it, however it's held, and each star joins where it says it will. Run with: node tests/hint.mjs
import assert from 'node:assert/strict';import '../learn.js';import '../hint.js';
// A separate cube: stickers are points in space, and a turn is a rotation of the ones in that layer.
const points=[];for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)for(let z=-2;z<=2;z++)if([x,y,z].filter(v=>Math.abs(v)===2).length===1)points.push([x,y,z]);
const at=new Map(points.map((p,i)=>[p.join(),i])),spin={x:([x,y,z])=>[x,z,-y],y:([x,y,z])=>[-z,y,x],z:([x,y,z])=>[y,-x,z]};
const layer={R:['x',p=>p[0]>0,1],L:['x',p=>p[0]<0,3],U:['y',p=>p[1]>0,1],D:['y',p=>p[1]<0,3],F:['z',p=>p[2]>0,1],B:['z',p=>p[2]<0,3],x:['x',()=>true,1],y:['y',()=>true,1],z:['z',()=>true,1]};
const times=m=>layer[m[0]][2]*(m.endsWith("'")?3:m.endsWith('2')?2:1)%4,move=(p,m)=>{const [axis,on]=layer[m[0]];if(!on(p))return p;for(let k=times(m);k--;)p=spin[axis](p);return p};
function turn(s,m){const out=s.slice();points.forEach((p,i)=>{out[at.get(move(p,m).join())]=s[i]});return out}
// Directions turn with the layer their sticker's in.
const swing=(v,m,p)=>{const [axis,on]=layer[m[0]];if(!on(p))return v;for(let k=times(m);k--;)v=spin[axis](v);return v.map(n=>n||0)};
const solved=points.map(p=>{const k=p.findIndex(v=>Math.abs(v)===2);return ['RO','WY','GB'][k][+(p[k]<0)]}),lessons=CubeLearn.lessons({points,turn,solved}),H=CubeHint.create({points,turn,lessons});
let seed=11;const random=()=>(seed=seed*16807%2147483647)/2147483647,pick=l=>l[random()*l.length|0],holds=['','x','x2',"x'",'z',"z'"].flatMap(a=>['','y','y2',"y'"].map(b=>[a,b].filter(Boolean)));
const plain=s=>points.every((p,i)=>{const k=p.findIndex(v=>Math.abs(v)===2),q=[0,0,0];q[k]=p[k];return s[i]===s[at.get(q.join())]}),touch=(p,q)=>p.filter((v,k)=>Math.abs(v-q[k])===1).length===1&&p.every((v,k)=>Math.abs(v-q[k])<2);
const order=['cross','corner','middle','yellow','edges','place','twist'],count=Number(process.env.N)||240,t0=Date.now();let most=0,total=0,starred=0;const stages={};
for(let n=0;n<count;n++){
 let s=solved;for(let k=0;k<25;k++)s=turn(s,pick([...'URFDLB'])+pick(['',"'",'2']));for(const m of holds[n%24])s=turn(s,m);
 let way=null,turns=0,last=0;
 while(!plain(s)){
  let h=way&&H.at(way,s);if(!h){way=H.plan(s);h=H.at(way,s)}
  assert(/^[URFDLB][2']?$/.test(h.move),'only ever one side: '+h.move);const now=order.indexOf(h.stage);assert(now>=last,h.stage+' after '+order[last]);last=now;stages[h.stage]=(stages[h.stage]||0)+1;
  if(['cross','corner','middle'].includes(h.stage)&&h.stars){
   starred++;const [a,b]=h.stars;assert.equal(s[a.n],s[b.n],'both halves are on the same colour');if(h.stage==='cross')assert.equal(s[a.n],'W');
   // Made with the rest of its turns, the halves are side by side, on one face, and each points at the other.
   let marks=h.stars.map(v=>({p:points[v.n],d:v.d,a:v.a})),q=s;const k=way.states.findLastIndex((v,i)=>i<way.turns.length&&H.same(v,s));
   for(const m of way.turns.slice(k,k+h.left)){marks=marks.map(v=>({p:move(v.p,m),d:swing(v.d,m,v.p),a:swing(v.a,m,v.p)}));q=turn(q,m)}
   const [u,v]=marks;assert(touch(u.p,v.p),h.stage+' meets');assert.deepEqual(v.p.map((c,i)=>c-u.p[i]||0),u.d);assert.deepEqual(u.p.map((c,i)=>c-v.p[i]||0),v.d);assert.deepEqual(u.a.map(Math.abs),v.a.map(Math.abs));assert.equal(u.a.reduce((t,c,i)=>t+c*u.d[i],0),0)
  }
  s=turn(s,h.move);turns++;assert(turns<500,'it ends');
  // Some go their own way for a turn now and then, and it starts again from there.
  if(n%3===0&&turns<150&&random()<.04){s=turn(s,pick([...'URFDLB'])+pick(['',"'"]));last=0}
 }
 if(n%3){most=Math.max(most,turns);total+=turns}
}
assert.equal(H.plan(solved),null);console.log('ok   '+count+' cubes in all 24 holds, '+Math.round(total/(count*2/3))+' turns each, '+most+' at most, '+starred+' stars that join',JSON.stringify(stages),Math.round((Date.now()-t0)/count)+' ms each');

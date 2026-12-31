import assert from 'node:assert/strict';
import {axes,vertices,stickers,solved,moves,permutation,turn,inverse,apply} from '../pyraminx/model.mjs';
const labels='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
assert.equal(stickers.length,36);
for(let face=0;face<4;face++){
  const side=stickers.filter(s=>s.face===face);
  assert.equal(side.length,9);
  for(const kind of ['tip','centre','edge'])assert.equal(side.filter(s=>s.kind===kind).length,3);
  for(const s of side)for(const p of s.corners){
    assert.equal(p[face],0);assert.equal(p.reduce((a,b)=>a+b),3);
  }
}
const dot=(a,b)=>a.reduce((sum,v,i)=>sum+v*b[i],0);
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
for(const m of moves){
  const p=permutation(m),axis=axes.indexOf(m[0].toUpperCase()),tip=m[0]===m[0].toLowerCase();
  const affected=p.filter((to,from)=>to!==from).length;
  assert.equal(new Set(p).size,36);
  assert.equal(affected,tip?3:12);
  for(const s of stickers){
    assert.equal(stickers[p[s.id]].kind,s.kind);
    assert.equal(stickers[p[s.id]].bands[axis],s.bands[axis]);
    if(s.face===axis)assert.equal(p[s.id],s.id);
    if(p[s.id]!==s.id){
      const dest=stickers[p[s.id]];
      // Independent Rodrigues rotation of the actual vertices, not the
      // barycentric permutation used by the production model.
      const n=vertices[axis].map(x=>x/Math.hypot(...vertices[axis]));
      const angle=(m.length===1?-1:1)*2*Math.PI/3;
      for(const v of s.points){
        const w=v.map((x,i)=>x*Math.cos(angle)+cross(n,v)[i]*Math.sin(angle)+n[i]*dot(n,v)*(1-Math.cos(angle)));
        assert(dest.points.some(q=>Math.hypot(...q.map((x,i)=>x-w[i]))<1e-8),m+' geometry');
      }
    }
  }
  assert.equal(apply(labels,[m,m,m]),labels);
  assert.equal(apply(labels,[m,inverse(m)]),labels);
  assert.equal([...turn(solved,m)].sort().join(''),[...solved].sort().join(''));
}
for(const a of axes.toLowerCase())for(const b of moves){
  assert.equal(apply(labels,[a,b]),apply(labels,[b,a]),'independent tip turns commute');
}
let seed=9865412;
const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed};
for(let i=0;i<1000;i++){
  const seq=Array.from({length:40},()=>moves[random()%moves.length]);
  const state=apply(labels,seq);
  assert.equal(new Set(state).size,36);
  assert.equal(apply(state,seq.slice().reverse().map(inverse)),labels);
}
for(const bad of ['X','U2','u2',"L''",''])assert.throws(()=>turn(solved,bad),/Invalid Pyraminx/);
console.log('PASS 36 stickers, 16 legal turns, independent 120° geometry, tips, 1000 scramble/reverse checks');

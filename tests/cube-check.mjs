import assert from 'node:assert/strict';
import '../cube-check.js';
const {check,solved,replay,solves}=globalThis.CubeCheck;
const faces='URFDLB';
const cycle=(s,...ids)=> {
  const a=[...s];
  ids.forEach((i,n)=>a[i]=s[ids[(n+1)%ids.length]]);
  return a.join('');
};
for (const [s,code] of [[null,'length'],[solved.slice(1),'length'],['?'+solved.slice(1),'symbol'],
  [cycle(solved,4,13),'centre'],['D'+solved.slice(1),'count'],
  [cycle(solved,5,10),'edge-orientation'],[cycle(solved,8,9,20),'corner-orientation'],
  [cycle(solved,9,20),'corner'],[cycle(solved,10,19),'parity'],
  [cycle(solved,10,43),'duplicate-edge'],[cycle(solved,10,30),'edge']]) {
  assert.equal(check(s).code,code);
}
assert(solves(solved,[]));
assert(!solves(solved,'U'));
for(const m of ['U3','x','M','R2x','RR',[1],null]) assert(!solves(solved,m));

// Independent geometric rotation model for the reference search.
const vectors=[[0,1,0],[1,0,0],[0,0,1],[0,-1,0],[-1,0,0],[0,0,-1]];
const right=[1,5,1,1,2,4], down=[2,3,3,5,3,3];
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const sites=vectors.flatMap((n,f)=>Array.from({length:9},(_,i)=>[
  n.map((v,j)=>v+(i%3-1)*vectors[right[f]][j]+(Math.floor(i/3)-1)*vectors[down[f]][j]),n]));
const lookup=new Map(sites.map((pair,i)=>[String(pair),i]));
const moves=[];
vectors.forEach((axis,f)=>{
  const rot=v=>axis.map((a,i)=>a*dot(axis,v)+v[(i+1)%3]*axis[(i+2)%3]-v[(i+2)%3]*axis[(i+1)%3]);
  const p=[];
  sites.forEach(([v,n],i)=>p[dot(v,axis)===1?lookup.get(String([rot(v),rot(n)])):i]=i);
  let q=p;
  for (const suffix of ['','2',"'"]) {
    moves.push({token:faces[f]+suffix,p:q,f});
    q=q.map(i=>p[i]);
  }
});
function apply(s,m) {
  let out='';
  for (const i of m.p) out+=s[i];
  return out;
}
let seed=871, state=solved;
for(let i=0;i<10000;i++){
  const m=moves[(seed=seed*16807%2147483647)%18];
  const next=apply(state,m);
  assert.equal(replay(state,[m.token]),next);
  assert(check(next).ok);
  state=next;
}
console.log('Invalid inputs and 10,000 independent sticker transitions passed');
if(process.argv.includes('--ten')){
  // Every shortest path can omit adjacent turns of the same face.
  // Keep full sticker keys so distinct states cannot become false hits.
  const dist=new Map();
  function walk(s,d,last,visit){
    visit(s,d);
    if(d===5)return;
    for(const m of moves) if(m.f!==last)walk(apply(s,m),d+1,m.f,visit);
  }
  walk(solved,0,-1,(s,d)=>{if((dist.get(s)??6)>d)dist.set(s,d)});
  const counts=Array(6).fill(0);
  for(const d of dist.values())counts[d]++;
  assert.deepEqual(counts,[1,18,243,3240,43239,574908]);
  const args=process.argv.slice(process.argv.indexOf('--ten')+1);
  const cases=args.length?args:[replay(solved,"F U2 L' D B2 R F2 D' L U")];
  for(const s of cases){
    assert(check(s).ok);
    let best=dist.get(s)??11;
    if(best>5)walk(s,0,-1,(t,d)=>{best=Math.min(best,d+(dist.get(t)??11))});
    console.log(s,best===11?'>10':best);
    if(!args.length)assert.equal(best,10);
  }
}

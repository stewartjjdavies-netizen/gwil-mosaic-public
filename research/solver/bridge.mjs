// node bridge.mjs /path/to/min2phase.js seed probes [twists] : stickers to engine answer, reversed, to exact search.
// Every step is replayed on a sticker-level cube that shares no code with either solver.
import {readFileSync} from 'node:fs';
const F='URFDLB',st=[],mk={U:(r,c)=>[c-1,1,r-1,0,1,0],R:(r,c)=>[1,1-r,1-c,1,0,0],F:(r,c)=>[c-1,1-r,1,0,0,1],D:(r,c)=>[c-1,-1,1-r,0,-1,0],L:(r,c)=>[-1,1-r,c-1,-1,0,0],B:(r,c)=>[1-c,1-r,-1,0,0,-1]};
for(const f of F)for(let r=0;r<3;r++)for(let c=0;c<3;c++)st.push(mk[f](r,c));
const ix=new Map(st.map((v,i)=>[v.join(),i])),ax={R:[0,1],L:[0,-1],U:[1,1],D:[1,-1],F:[2,1],B:[2,-1]};
const rot=(v,a,q)=>{const [i,j]=[[1,2],[2,0],[0,1]][a],w=[...v];while(q--){const t=w[i];w[i]=-w[j]||0;w[j]=t}return w.map(x=>x||0)};
const P=[];for(const f of F)for(const n of [1,2,3]){const [a,d]=ax[f],q=d>0?(4-n)%4:n,p=[];st.forEach((v,i)=>{p[v[a]===d?ix.get([...rot(v.slice(0,3),a,q),...rot(v.slice(3),a,q)].join()):i]=i});P.push(p)}
const solved=[...F].map(f=>f.repeat(9)).join(''),go=(s,m)=>P[m].map(i=>s[i]).join('');
const {instance}=await WebAssembly.instantiate(readFileSync('exact.wasm')),X=instance.exports;let at=(X.__heap_base.value+15)&~15;
const put=n=>{const u=readFileSync(n),a=at;new Uint8Array(X.memory.buffer).set(u,a);at=(at+u.length+15)&~15;return a};X.setup(put('dist.bin'),put('cls.bin'),put('small.bin'));

import {createRequire} from 'node:module';const M=createRequire(import.meta.url)(process.argv[2]);M.initFull();
let sd=+process.argv[3];const R=k=>(sd=sd*48271%2147483647)%k,names=[...F].flatMap(f=>['','2',"'"].map(t=>f+t)),inv=a=>a.map(m=>m-m%3+2-m%3).reverse(),run=(s,a)=>a.reduce(go,s);
const probes=+process.argv[4],out={cubes:0,engineWrong:0,bridgeWrong:0,answerWrong:0,longerThanTwists:0},U={},ms={engine:[],exact:[]};const t0=Date.now();
while(Date.now()-t0<20000){const k=process.argv[5]?+process.argv[5]:R(15);let s=solved,l=-1;for(let i=0;i<k;i++){let f;do f=R(6);while(f===l||l>=3&&f+3===l);l=f;s=go(s,3*f+R(3))}
 let a=performance.now();const e=new M.Search().solution(s,21,1e9,probes,0).trim().split(/\s+/).filter(Boolean).map(x=>names.indexOf(x));ms.engine.push(performance.now()-a);
 if(run(s,e)!==solved)out.engineWrong++;const back=inv(e);if(run(solved,back)!==s)out.bridgeWrong++;
 a=performance.now();X.begin();for(const m of back)X.twist(m);let d=0;while(d<e.length&&!X.iter(d))d++;ms.exact.push(performance.now()-a);const ans=d<e.length?Array.from({length:d},(_,i)=>X.move(i)):e;
 if(run(s,ans)!==solved)out.answerWrong++;if(ans.length>k)out.longerThanTwists++;const g=e.length-ans.length;U[g]=(U[g]||0)+1;out.cubes++}
const q=a=>{a.sort((x,y)=>x-y);return [.5,.95,1].map(p=>Math.round(a[Math.min(a.length-1,Math.floor(a.length*p))])).join('/')};
console.log('probes',probes,process.argv[5]?'14 twists':'0-14 twists',JSON.stringify(out),'engine longer by',JSON.stringify(U),'ms median/p95/worst engine',q(ms.engine),'exact',q(ms.exact));
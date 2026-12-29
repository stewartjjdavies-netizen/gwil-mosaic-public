// node verify.mjs — checks the exact search against a second method that shares none of its code.
// Second method: a sticker-level cube and a two-ended search, good for anything up to eight moves.
import {readFileSync} from 'node:fs';
const F='URFDLB',st=[],mk={U:(r,c)=>[c-1,1,r-1,0,1,0],R:(r,c)=>[1,1-r,1-c,1,0,0],F:(r,c)=>[c-1,1-r,1,0,0,1],D:(r,c)=>[c-1,-1,1-r,0,-1,0],L:(r,c)=>[-1,1-r,c-1,-1,0,0],B:(r,c)=>[1-c,1-r,-1,0,0,-1]};
for(const f of F)for(let r=0;r<3;r++)for(let c=0;c<3;c++)st.push(mk[f](r,c));
const ix=new Map(st.map((v,i)=>[v.join(),i])),ax={R:[0,1],L:[0,-1],U:[1,1],D:[1,-1],F:[2,1],B:[2,-1]};
const rot=(v,a,q)=>{const [i,j]=[[1,2],[2,0],[0,1]][a],w=[...v];while(q--){const t=w[i];w[i]=-w[j]||0;w[j]=t}return w.map(x=>x||0)};
const P=[];for(const f of F)for(const n of [1,2,3]){const [a,d]=ax[f],q=d>0?(4-n)%4:n,p=[];st.forEach((v,i)=>{p[v[a]===d?ix.get([...rot(v.slice(0,3),a,q),...rot(v.slice(3),a,q)].join()):i]=i});P.push(p)}
const solved=[...F].map(f=>f.repeat(9)).join(''),go=(s,m)=>P[m].map(i=>s[i]).join('');
const dist=new Map([[solved,0]]);let layer=[solved];for(let d=1;d<5;d++){const n=[];for(const s of layer)for(let m=0;m<18;m++){const t=go(s,m);if(!dist.has(t)){dist.set(t,d);n.push(t)}}layer=n;console.log(d,'moves from solved:',n.length,'positions')}
const second=s=>{if(dist.has(s))return dist.get(s);let l=[s];const seen=new Set(l);for(let d=1;d<5;d++){const n=[];let hit=99;for(const x of l)for(let m=0;m<18;m++){const t=go(x,m);if(seen.has(t))continue;seen.add(t);if(dist.has(t))hit=Math.min(hit,d+dist.get(t));n.push(t)}if(hit<99)return hit;l=n}return null};
const {instance}=await WebAssembly.instantiate(readFileSync('exact.wasm')),X=instance.exports;let at=(X.__heap_base.value+15)&~15;
const put=n=>{const u=readFileSync(n),a=at;new Uint8Array(X.memory.buffer).set(u,a);at=(at+u.length+15)&~15;return a};X.setup(put('dist.bin'),put('cls.bin'),put('small.bin'));
const R=k=>Math.floor(Math.random()*k),by={};let n=0,differ=0,wrong=0,deep=0;const t0=Date.now();
while(Date.now()-t0<40000){const k=n%5===4?9+R(5):1+R(8);X.begin();let s=solved;for(let i=0;i<k;i++){const m=R(18);X.twist(m);s=go(s,m)}let d=0;while(!X.iter(d))d++;let e=s;for(let i=0;i<d;i++)e=go(e,X.move(i));if(e!==solved)wrong++;if(d>k)differ++;if(k<9){if(second(s)!==d)differ++;by[d]=(by[d]||0)+1}else deep++;n++}
console.log(n,'cubes; answers that fail to solve:',wrong,'; lengths that disagree or exceed the twists:',differ,'; by length up to 8',JSON.stringify(by),'; plus',deep,'cubes given 9 to 13 twists');if(wrong||differ)process.exit(1);

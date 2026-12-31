// An independent 2×2: stickers in space, turned as solid layers. Compares every position with ChatGPT's table.
// TWO=/path/to/two node --max-old-space-size=3000 checks/two-positions.mjs 0 3   (then 1 3 and 2 3)
import {pathToFileURL} from 'node:url';
const from=f=>import(pathToFileURL(process.env.TWO+'/'+f).href),{index,build,solve}=await from('solver.mjs'),{decode,turn:theirTurn}=await from('model.mjs');
const part=+process.argv[2],of=+process.argv[3],C='URFDLB';
const n={U:[0,1,0],R:[1,0,0],F:[0,0,1],D:[0,-1,0],L:[-1,0,0],B:[0,0,-1]},v={U:[[1,0,0],[0,0,1]],R:[[0,0,-1],[0,-1,0]],F:[[1,0,0],[0,-1,0]],D:[[1,0,0],[0,0,-1]],L:[[0,0,1],[0,-1,0]],B:[[-1,0,0],[0,-1,0]]};
const P=[];for(const f of C)for(const r of [-1,1])for(const c of [-1,1]){const [a,b]=v[f];P.push({p:[0,1,2].map(i=>n[f][i]+a[i]*c+b[i]*r+0),n:n[f]})}
const id=(p,q)=>p.map(x=>x+0).join()+'|'+q.map(x=>x+0).join(),at=new Map(P.map((x,i)=>[id(x.p,x.n),i]));
const cw={U:([x,y,z])=>[-z,y,x],R:([x,y,z])=>[x,z,-y],F:([x,y,z])=>[y,-x,z]},ax={U:1,R:0,F:2};
const make=(k,rot)=>{const m=Array(24);P.forEach((x,j)=>{m[rot||x.p[ax[k]]>0?at.get(id(cw[k](x.p),cw[k](x.n))):j]=j});return m};
const then=(a,b)=>b.map(i=>a[i]),M=[],R=['R','U','F'].map(k=>make(k,true));for(const k of 'URF'){const m=make(k);M.push(m,then(m,m),then(then(m,m),m))}
// Each corner's three stickers, by where they are. Two of its colours, in order, say which corner it is and how it's twisted.
const spots=[];P.forEach((x,i)=>{const c=x.p.map(Math.sign).join();(spots.find(s=>s.c===c)||(spots.push({c,i:[]}),spots.at(-1))).i.push(i)});
// Read every corner the same way round.
for(const s of spots){const [a,b,c]=s.i.map(k=>P[k].n),d=a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);if(d<0)s.i=[s.i[0],s.i[2],s.i[1]]}
const dbl=spots.find(s=>s.c==='-1,-1,-1'),free=spots.filter(s=>s!==dbl),home=Uint8Array.from(P,(_,i)=>i>>2);
const code=new Int8Array(36).fill(-1);let codes=0;
{const seen=[home],mark=s=>free.forEach(({i})=>{const c=s[i[0]]*6+s[i[1]];if(code[c]<0)code[c]=codes++});mark(home);for(let k=0;k<seen.length&&k<3000;k++)for(const m of M){const t=Uint8Array.from(m,i=>seen[k][i]);mark(t);if(seen.length<3000)seen.push(t)}}
const key=(s,o=0)=>{let k=0;for(let j=0;j<6;j++){const {i}=free[j],c=code[s[o+i[0]]*6+s[o+i[1]]];if(c<0)return -1;k=k*21+c}return k};
const T=3674160,states=new Uint8Array(24*T),deep=new Uint8Array(21**6).fill(255),mine=new Uint8Array(T);states.set(home);deep[key(home)]=0;let end=1;const t=new Uint8Array(24);
for(let q=0;q<end;q++)for(const m of M){for(let i=0;i<24;i++)t[i]=states[24*q+m[i]];const k=key(t);if(deep[k]===255){deep[k]=mine[q]+1;mine[end]=mine[q]+1;states.set(t,24*end++)}}
if(end!==T||codes!==21)throw Error('my model: '+end+' '+codes);const table=build(),text=o=>{let s='';for(let i=0;i<24;i++)s+=C[states[o+i]];return s};let wrong=0,done=0;const hit=new Uint8Array(T);
for(let q=Math.floor(T*part/of);q<Math.floor(T*(part+1)/of);q++){const i=index(text(24*q));if(table[i]!==mine[q]||hit[i]++)wrong++;done++}
console.log(`part ${part+1}: my positions ${end}, corner kinds ${codes}, compared ${done}, wrong or repeated ${wrong}`);
// Wrong entries: is each one accepted exactly when a real 2×2 could look like that, whichever way it's held?
const legal=s=>{const seen=new Set([s.join('')]),list=[s];for(const x of list){if(dbl.i.every(i=>x[i]===home[i])){const k=key(x);if(k>=0&&deep[k]<255&&free.every(({i})=>code[x[i[0]]*6+x[i[1]]]>=0)){const y=[];for(let i=0;i<24;i++)y.push(x[i]);return full(y)?deep[k]:-1}}for(const m of R){const y=m.map(i=>x[i]);if(!seen.has(y.join(''))){seen.add(y.join(''));list.push(y)}}}return -1};
const solvedKinds=new Set(spots.flatMap(({i})=>{const a=i.map(k=>home[k]);return [a.join()]}));
const full=x=>{for(const {i} of spots){const set=i.map(k=>x[k]).sort().join();if(![...solvedKinds].some(a=>a.split(',').sort().join()===set))return false}
 // Same turning direction as a real corner: find it among the positions reached.
 const want=key(x);for(const {i} of free)if(code[x[i[0]]*6+x[i[1]]]<0)return false;return third(x)};
const thirds=new Map();for(let q=0;q<20000;q++)for(const {i} of free)thirds.set(free.findIndex(f=>f.i===i)+':'+states[24*q+i[0]]+states[24*q+i[1]],states[24*q+i[2]]);
const third=x=>free.every(({i},j)=>thirds.get(j+':'+x[i[0]]+x[i[1]])===x[i[2]]);
let seed=part*999+7;const rnd=k=>(seed=seed*16807%2147483647)%k;let yes=0,no=0,bad=0,short=0;
for(let z=0;z<4000;z++){const o=24*rnd(T);let s=[...states.subarray(o,o+24)];for(let k=rnd(4);k--;)s=R[rnd(3)].map(i=>s[i]);
 const kind=z%4;if(kind){for(let k=kind;k--;){const a=rnd(24),b=rnd(24);[s[a],s[b]]=[s[b],s[a]]}}
 const str=s.map(c=>C[c]).join('');let got;try{decode(str);got=table[index(str)]}catch{got=-1}const want=legal(s);if(got!==want){if(!bad++)console.log('DIFFERS',str,got,want)}want<0?no++:yes++;
 if(want>=0&&z%8===0){let u=str,a=solve(str,table);for(const m of a)u=theirTurn(u,m);if(a.length!==want||!/^(.)\1{3}(.)\2{3}(.)\3{3}(.)\4{3}(.)\5{3}(.)\6{3}$/.test(u))short++}}
console.log(`entries: ${yes} real, ${no} impossible, judged differently ${bad}, solutions wrong ${short}`);

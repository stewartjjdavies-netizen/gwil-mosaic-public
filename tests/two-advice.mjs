// The 2×2 teaching advice, checked against a 2×2 written separately. Run with: node tests/two-advice.mjs [how many cubes]
import assert from 'node:assert/strict';
import '../learn.js';import '../two/advice.js';
const {advise,real}=globalThis.TwoAdvice(globalThis.CubeLearn),N=+process.argv[2]||600,C='URFDLB';
// Stickers in space, turned as solid layers.
const n={U:[0,1,0],R:[1,0,0],F:[0,0,1],D:[0,-1,0],L:[-1,0,0],B:[0,0,-1]},v={U:[[1,0,0],[0,0,1]],R:[[0,0,-1],[0,-1,0]],F:[[1,0,0],[0,-1,0]],D:[[1,0,0],[0,0,-1]],L:[[0,0,1],[0,-1,0]],B:[[-1,0,0],[0,-1,0]]};
const P=[...C].flatMap(f=>[-1,1].flatMap(r=>[-1,1].map(c=>({p:[0,1,2].map(i=>n[f][i]*2+v[f][0][i]*c+v[f][1][i]*r),n:n[f]})))),id=p=>p.map(x=>x+0).join(),at=new Map(P.map((x,i)=>[id(x.p),i]));
const cw={x:([x,y,z])=>[x,z,-y],y:([x,y,z])=>[-z,y,x],z:([x,y,z])=>[y,-x,z]},how={U:['y',1,1],D:['y',-1,3],R:['x',1,1],L:['x',-1,3],F:['z',1,1],B:['z',-1,3],x:['x',0,1],y:['y',0,1],z:['z',0,1]},M={};
for(const [k,[a,side,times]] of Object.entries(how)){let m=P.map((_,i)=>i);const i='xyz'.indexOf(a),one=P.map((_,j)=>j);P.forEach((x,j)=>{if(!side||x.p[i]*side>0)one[at.get(id(cw[a](x.p)))]=j});
 const then=(p,q)=>q.map(j=>p[j]);for(let t=times;t--;)m=then(m,one);M[k]=m;M[k+'2']=then(m,m);M[k+"'"]=then(then(m,m),m)}
const turn=(s,m)=>M[m].map(i=>s[i]).join(''),go=(s,l)=>l.reduce(turn,s),solved=[...C].map(f=>f.repeat(4)).join(''),done=s=>[0,4,8,12,16,20].every(k=>s.slice(k,k+4)===s[k].repeat(4));
let seed=5;const random=()=>(seed=seed*16807%2147483647)/2147483647,pick=l=>l[random()*l.length|0],mix=k=>Array.from({length:k},()=>pick([...C])+pick(['',"'",'2']));
const spins=[[],['x'],["x'"],['x2'],['z'],["z'"]].flatMap(a=>[[],['y'],['y2'],["y'"]].map(b=>[...a,...b])),cube=()=>go(solved,[...mix(20),...pick(spins)]);
// A white layer: one face all white, and each side of it a matching pair.
const whiteLayer=s=>spins.some(p=>{const t=go(s,p);return t.slice(12,16)==='UUUU'&&[4,8,16,20].every(k=>t[k+2]===t[k+3])});
const says=new Set(['hold','line','spin','righty','stuck','lift','top','swap','none','over','twist','next','finish']);
// Do as it says, a turn at a time, until it's solved.
const follow=(start,turns=[],check=()=>{})=>{
 let s=go(start,turns),n=0,last='';const order=['','layer','place','twist'];
 for(;;){const a=advise(start,turns);if(a.say==='solved'){assert(done(s));return {n,turns}}
  assert(a.moves.length,a.say);assert(says.has(a.say),'new message '+a.say);assert.equal(a.at+a.moves.length,a.of);assert(a.ring.every(i=>Number.isInteger(i)&&i>=0&&i<24));
  if(a.stage!=='layer'&&a.at===0&&a.stage==='place')assert(whiteLayer(s),'the layer is whole');
  assert(order.indexOf(a.stage)>=order.indexOf(last),a.stage+' after '+last);last=a.stage;check(a,s);
  const m=a.moves[0];turns=[...turns,m];s=turn(s,m);if('URFDLB'.includes(m[0]))n++;assert(turns.length<400,'never ends')}
};
const tests={
 'every cube, held any way, ends solved':()=>{const list=[];for(let k=0;k<N;k++)list.push(follow(cube()).n);list.sort((a,b)=>a-b);console.log('   turns: middle '+list[N>>1]+', longest '+list.at(-1))},
 'one turn from solved takes one turn':()=>{for(const f of C)for(const e of ['',"'",'2'])for(const p of spins){const s=go(solved,[f+e,...p]),a=advise(s);assert.equal(a.say,'finish');assert.equal(follow(s).n,e==='2'?2:1)}
  // ChatGPT's two: the lessons alone would take 68 and 69.
  assert.equal(follow('DDDDLLRRFFBBUUUURRLLBBFF').n,2);assert.equal(follow('DDDDFFRRRRBBUUUUBBLLLLFF').n,1)},
 'a white layer that’s already there is kept, whichever way it’s held':()=>{let odd=0;for(let k=0;k<200;k++){
   // Take a solved cube apart only above the white layer.
   const top=["R U R' U R U2 R'","F R U R' U' F'","U R U' L' U R' U' L",'U'].map(m=>m.split(' '));let s=turn(solved,'x2');for(let j=9;j--;)s=go(s,pick(top));s=go(s,pick(spins));if(done(s)||!whiteLayer(s))continue;
   const a=advise(s);assert.notEqual(a.stage,'layer');assert.deepEqual(a.done,a.stage?['layer','place'].slice(0,a.stage==='place'?1:2):[]);follow(s,[],a=>{assert.notEqual(a.stage,'layer');if(a.say==='top')odd+=a.odd})}assert(odd>20)},
 'turning the whole cube, or using the opposite side, never loses the thread':()=>{
  const other={U:'D',D:'U',R:'L',L:'R',F:'B',B:'F'};
  for(let k=0;k<N/4;k++){const start=cube();let turns=[],s=start,n=0;const limit=follow(start).n;
   for(;;){if(random()<.25){const m=pick(['x',"x'",'y',"y'",'z',"z'"]);turns.push(m);s=turn(s,m)}const a=advise(start,turns);if(a.say==='solved')break;assert.notEqual(a.say,'lost','after '+turns);let m=a.moves[0];if(random()<.3&&other[m[0]])m=other[m[0]]+m.slice(1);turns.push(m);s=turn(s,m);if(C.includes(m[0]))n++;assert(n<limit+260,'never ends')}
   assert(done(s))}},
 'a wrong turn: the way back works, and so does starting again':()=>{let lost=0;for(let k=0;k<N/3;k++){
   const start=cube(),plan=follow(start).turns,cut=random()*plan.length|0,wrong=Array.from({length:1+(random()*3|0)},()=>pick([...C])+pick(['',"'"])),turns=[...plan.slice(0,cut),...wrong],a=advise(start,turns);
   if(a.say==='lost'){lost++;
    // Turning the whole cube while lost: the way back is no longer, and still works from the new hold.
    const held=[...turns,...Array.from({length:3},()=>pick(['x',"y'",'z','y2']))],h=advise(start,held);assert.equal(h.say,'lost');assert.equal(h.back.length,a.back.length);assert(h.back.every(m=>C.includes(m[0])));assert.notEqual(advise(start,[...held,...h.back]).say,'lost');follow(start,[...held,...h.back]);
    assert.equal(a.moves.length,0);const on=advise(start,[...turns,...a.back]);assert.notEqual(on.say,'lost');follow(start,[...turns,...a.back]);follow(go(start,turns))}
   else if(a.say!=='solved')follow(start,turns)}assert(lost>N/20,'lost '+lost)},
 'Rightys for one corner are counted off, with nothing in between':()=>{let five=0;for(let k=0;k<200;k++){let last=null;follow(cube(),[],a=>{if(a.at)return;if(last?.say==='righty'&&last.go<last.goes){assert.equal(a.say,'righty');assert.equal(a.go,last.go+1);assert.equal(a.goes,last.goes)}else if(a.say==='righty')assert.equal(a.go,1);if(a.goes===5&&a.go===5)five++;last=a})}assert(five>20)},
 'undo gives the same advice as before':()=>{for(let k=0;k<60;k++){const start=cube(),{turns}=follow(start),cut=random()*turns.length|0,a=advise(start,turns.slice(0,cut));advise(start,[...turns.slice(0,cut),'F']);assert.deepEqual(advise(start,turns.slice(0,cut)),a);advise(solved);assert.deepEqual(advise(start,turns.slice(0,cut)),a)}},
 'the marked stickers are real corners':()=>{const corner=i=>P[i].p.map(Math.sign).join();for(let k=0;k<100;k++)follow(cube(),[],(a,s)=>{const by={};for(const i of a.ring)(by[corner(i)]??=[]).push(i);if(a.stage==='layer'&&['line','spin','righty','stuck','lift'].includes(a.say)&&a.at===0){assert(a.ring.length>0,a.say);assert(a.ring.some(i=>s[i]==='U'),'white is marked')}if(a.say!=='top')assert(Object.values(by).every(l=>l.length===3),a.say+' '+a.ring)})},
 'a cube that can’t be real says so':()=>{
  const swap=(s,...l)=>{const t=[...s];l.forEach((i,k)=>{t[i]=s[l[(k+1)%l.length]]});return t.join('')};
  for(let k=0;k<200;k++){const s=cube();assert(real(s));for(const bad of [swap(s,3,4,9),swap(s,3,9),s.slice(1),s.replace('U','R'),s.slice(0,23)+'?','',null]){if(bad===s)continue;assert(!real(bad),String(bad));const a=advise(bad);assert.equal(a.say,'impossible');assert.deepEqual(a.moves,[])}}}
};
let bad=0;for(const [name,run] of Object.entries(tests)){const t=performance.now();try{run();console.log('ok '+name+' ('+Math.round(performance.now()-t)+' ms)')}catch(e){bad++;console.log('FAIL '+name+' | '+(e.stack||e).slice(0,500))}}
console.log(bad?bad+' failed':Object.keys(tests).length+' passed');process.exit(bad?1:0);

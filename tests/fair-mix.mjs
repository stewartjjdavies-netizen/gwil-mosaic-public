// A random 2×2 needs at least four turns, and a random Pyraminx at least six without its points. Run: node tests/fair-mix.mjs
// The fewest turns are worked out here from the start, with the puzzles' own models and not with what the game uses.
import assert from 'node:assert/strict';
globalThis.localStorage={getItem(){return null},setItem(){}};
for(const f of ['cube-check.js','scramble-names.js','games/pocket-model.js','pyraminx/saved.js','games/solve-a-cube-bank.js','games/solve-a-pyraminx-bank.js','games/solve-a-cube.js'])await import('../'+f);
const T=await import('../two/model.mjs'),P=await import('../pyraminx/model.mjs'),{puzzles}=globalThis.SolveACube;
const tips=new Set(P.stickers.filter(s=>s.kind==='tip').map(s=>s.id)),core=s=>[...s].filter((_,i)=>!tips.has(i)).join('');
const within=(start,turns,go,key,depth)=>{const seen=new Map([[key(start),0]]);let edge=[start];for(let n=1;n<=depth;n++){const next=[];for(const s of edge)for(const t of turns){const c=go(s,t),k=key(c);if(!seen.has(k)){seen.set(k,n);next.push(c)}}edge=next}return seen};
// U, R and F reach every 2×2, as one corner can always be the one that's held still.
const kinds={'2x2':{least:4,easy:within(T.solved,['U','R','F'].flatMap(m=>[m,m+"'",m+'2']),(s,t)=>T.replay(s,[t]),s=>s,3),see:p=>T.replay(T.solved,p)},pyraminx:{least:6,easy:within(P.solved,[...'ULRB'].flatMap(m=>[m,m+"'"]),(s,t)=>P.apply(s,[t]),core,5),see:p=>core(P.apply(P.solved,p))}};
assert.equal(kinds['2x2'].easy.size,385);assert.equal(kinds.pyraminx.easy.size,11969);
// A random number that can be had again, so that a failure can be.
const seeded=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296};
for(const [z,{least,easy,see}] of Object.entries(kinds)){
 const random=seeded(20270102),seen=new Set;for(let i=0;i<20000;i++){const path=puzzles[z].mix(random),k=see(path);assert(!easy.has(k),z+' '+path.join(' ')+' needs only '+easy.get(k));seen.add(k)}
 console.log('ok   20,000 of the '+z+', all needing '+least+' turns or more, and '+seen.size+' of them different')
}
// One that comes out nearly solved is passed over for the next. These are the turns that gave somebody a 2×2 one turn from solved.
const script=(faces,ends,path)=>path.flatMap(m=>[(faces.indexOf(m[0])+.5)/faces.length,(ends.indexOf(m.slice(1))+.5)/ends.length]);
for(const [z,faces,ends,bad] of [['2x2','URF',["","'",'2'],"U R F2 U2 F2 R F2 U2 F2 U' F2"],['pyraminx','ULRB',['',"'"],"U L U' L' U L U' L' U L R"]]){
 const list=script(faces,ends,bad.split(' ')),rest=seeded(7);let n=0;assert(kinds[z].easy.has(kinds[z].see(bad.split(' '))),z);const path=puzzles[z].mix(()=>n<list.length?list[n++]:rest());
 assert.equal(n,list.length,'it was made first');assert(!kinds[z].easy.has(kinds[z].see(path)));assert.notEqual(path.slice(0,11).join(' '),bad)
}
console.log('ok   a nearly solved one is passed over');

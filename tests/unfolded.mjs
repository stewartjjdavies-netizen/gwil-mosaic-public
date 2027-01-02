import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
let game;const ctx={console,CubeGames:{add:g=>game=g}};vm.runInNewContext(fs.readFileSync(new URL('../games/unfolded.js',import.meta.url),'utf8'),ctx);
const E=ctx.Unfolded;let swipes=0,puzzles=0,turns=0;
let seed=982398;const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
for(const n of [2,3]){
 const m=E.MODELS[n],ids=Array.from({length:m.tiles.length},(_,i)=>String.fromCharCode(65+i)).join('');
 for(const f of m.faces+(n===3?'MES':'')){assert.equal(m.replay(ids,[f,f,f,f]),ids);assert.equal(m.replay(ids,[f,E.inverse(f)]),ids);assert.equal(new Set(E.moveMap(m,f)).size,m.tiles.length)}
 for(let i=0;i<m.tiles.length;i++)for(const [dx,dy] of [[20,0],[-20,0],[0,20],[0,-20]]){
  const move=E.netSwipe(m,i,dx,dy);assert.ok(move);assert.equal(E.netSwipe(m,i,-dx,-dy),E.inverse(move));
  const a=m.tiles[i],b=m.tiles[E.moveMap(m,move).indexOf(i)],t=Math.abs(dx)>Math.abs(dy)?a.right.map(x=>x*Math.sign(dx)):a.up.map(x=>-x*Math.sign(dy));
  assert.equal(t.reduce((s,v,j)=>s+v*b.normal[j],0),1);swipes++;
 }
 for(let round=0;round<10;round++)for(let k=0;k<100;k++){
  const a=E.newPuzzle(n,round,random);assert.equal(E.done(a),false);puzzles++;
  const moves=m.faces+(n===3?'MES':'');
  for(let x=0;x<15;x++){const f=moves[Math.floor(random()*moves.length)];a.history.push(f+['',"'","2"][Math.floor(random()*3)]);turns++;}
  const s=E.stateOf(a);assert.equal(m.replay(s,E.solvePath(a)),m.solved);for(const f of m.faces)assert.equal([...s].filter(c=>c===f).length,n*n);
  const r=E.restore({version:1,size:n,attempts:{[n]:a}}).attempts[n];assert.equal(E.stateOf(r),s);
 }
}
assert.equal(E.netSwipe(E.MODELS[2],0,1,1),'');
const valid=E.newPuzzle(3,0,random),bad=E.newPuzzle(2,0,random);bad.history=['M'];
const restored=E.restore({version:1,size:3,attempts:{2:bad,3:valid}});assert.equal(restored.attempts[2],undefined);assert.ok(restored.attempts[3]);
class Element{
 constructor(){this.children=[];this.dataset={};this.style={setProperty(){}};this.events={};this.classList={add(){},remove(){},toggle(){}}}
 append(e){this.children.push(e);e.parent=this}
 replaceChildren(){this.children=[]}setAttribute(k,v){this[k]=v}addEventListener(k,v){this.events[k]=v}remove(){}
 querySelectorAll(q){return this.children.filter(e=>e.className==='uf-face')}
 setPointerCapture(){}
 closest(q){return q==='.uf-sticker'?this.className==='uf-sticker'?this:null:q==='.uf-face'?this.className==='uf-face'?this:this.parent:null}
}
function fixture(raw=null,sleep=()=>Promise.resolve(),saveResult=true,puzzle,switchPuzzle){
 const parts=Object.fromEntries(['net','hint','count','state','undo','reset','mix','ccw','cw','keys','slices','solve','warning'].map(k=>[k,new Element()]));
 const tabs=(switchPuzzle?[2,3,"pyraminx"]:[2,3]).map(n=>{let e=new Element();e.dataset.size=n;return e});
 const box=new Element();box.ownerDocument={createElement:()=>new Element()};box.querySelector=q=>parts[q.match(/"([^"]+)"/)[1]];
 box.querySelectorAll=q=>q==='[data-size]'?tabs:[...parts.keys.children,...parts.slices.children,parts.ccw,parts.cw];
 // Re-reading storage must see the last successful write, as in the browser.
 const saves=[];const session=E.mount(box,{puzzle,switchPuzzle,load:()=>raw,save:v=>{saves.push(v);if(saveResult)raw=v;return saveResult},random,reduce:()=>true,sleep});
 return {parts,tabs,session,saves,a:()=>session.snapshot().attempts[session.snapshot().size]};
}
let f=fixture();assert.equal(f.a().n,2);assert.equal(f.parts.net.children.length,6);
const start=E.stateOf(f.a());await f.parts.cw.onclick();assert.notEqual(E.stateOf(f.a()),start);assert.equal(f.a().history.length,1);
await f.parts.undo.onclick();assert.equal(E.stateOf(f.a()),start);
await f.parts.cw.onclick();const saved=E.stateOf(f.a());f.tabs[1].onclick();assert.equal(f.a().n,3);assert.equal(f.parts.slices.hidden,false);
f.tabs[0].onclick();assert.equal(E.stateOf(f.a()),saved);
await f.parts.solve.onclick();assert.equal(f.a().shown,true);assert.equal(f.a().assisted,true);assert.equal(E.done(f.a()),true);
const round=f.a().round;f.parts.solve.onclick();assert.equal(f.a().round,round);assert.equal(f.a().assisted,false);
const original=f.a();for(const m of E.solvePath(original)){const key=f.parts.keys.children.find(e=>e.dataset.move===m);assert.ok(key);await key.onclick();}
assert.equal(E.done(f.a()),true);f.parts.solve.onclick();assert.equal(f.a().round,round+1);
f.session.leave();let resumed=fixture(f.saves.at(-1));assert.equal(E.stateOf(resumed.a()),E.stateOf(f.a()));
let resolve;const paused=fixture(null,()=>new Promise(r=>{resolve=r}));const before=E.stateOf(paused.a()),playing=paused.parts.solve.onclick();await Promise.resolve();await Promise.resolve();assert.equal(paused.a().assisted,true);paused.parts.solve.onclick();resolve();await playing;assert.equal(E.stateOf(paused.a()),before);assert.equal(paused.a().shown,false);
let release;const leave=fixture(null,()=>new Promise(r=>{release=r}));const pending=leave.parts.solve.onclick();await Promise.resolve();await Promise.resolve();leave.session.leave();release();await pending;assert.equal(leave.a().shown,false);
assert.equal(fixture(null,undefined,false).parts.warning.hidden,false);
// Host entry size beats remembered tab, while both attempts survive.
const old=fixture();await old.parts.cw.onclick();old.tabs[1].onclick();await old.parts.cw.onclick();old.tabs[0].onclick();
const prior=old.session.snapshot();
const from3=fixture(prior,undefined,true,'3x3');assert.equal(from3.a().n,3);
assert.deepEqual(from3.session.snapshot().attempts,prior.attempts);
const from2=fixture(from3.session.snapshot(),undefined,true,'2x2');assert.equal(from2.a().n,2);
assert.deepEqual(from2.session.snapshot().attempts,prior.attempts);
assert.equal(fixture(null,undefined,true,'3x3').a().n,3);
assert.equal(fixture(from3.session.snapshot(),undefined,true,'pyraminx').a().n,3);
assert.equal(E.words('cy')('title'),'Dadblygu');
const css=E.markup(E.words('en'));
assert.match(css,/\[data-unfolded\]\{width:100%;min-width:0;max-width:540px/);
assert.match(css,/#solo#solo#solo \[data-unfolded\] button\.uf-primary\{background:#191b20/);
assert.match(css,/#solo#solo#solo \[data-unfolded\] \.uf-tabs button\[aria-pressed=true\]\{background:#fff/);

for(const lang of ['en','cy','es','zh','ja'])assert.ok(E.markup(E.words(lang)).includes('data-unfolded'));
console.log(swipes+' swipe mappings, '+puzzles+' legal puzzles, '+turns+' random turns and exact animated-solve reversals; size, undo, guided solve, progression, save/restore, stop, leave, storage failure and five languages passed.');

// Backup and restore (#100).
{
 const {join}=game,plain=v=>JSON.parse(JSON.stringify(v));
 const check=(got,want)=>assert.deepEqual(plain(got),plain(want));
 const pack=(size,attempts)=>({version:1,size,attempts});
 const two=E.newPuzzle(2,1,random),three=E.newPuzzle(3,4,random);
 const a=pack(2,{2:two}),b=pack(3,{2:E.newPuzzle(2,2,random),3:three});
 const mixed=pack(2,{2:two,3:three});
 assert.equal(join(),null);assert.equal(join({version:2},pack(2,{2:{...two,history:['M']}})),null);
 check(join(a),a);check(join(null,b),b);check(join(a,b),mixed);
 check(join(join(a,b),b),mixed);
 check(join(a,pack(3,{2:{...two,shown:true},3:three})),mixed);
 const result={...two,history:E.solvePath(two)},helped={...two,assisted:true,shown:true};
 check(join(pack(2,{2:helped}),pack(2,{2:result})),pack(2,{2:result}));
 check(join(pack(2,{2:result}),b),pack(2,b.attempts));
 const out=join(a,b);out.attempts[3].history.push('U');assert.equal(three.history.length,0);
}
console.log('Unfolded two-size merge, assistance, damaged moves and repeat passed.');

// The extra tab delegates only the cross-model switch. The two square attempts remain intact.
{
 const requests=[],f=fixture(null,undefined,true,'2x2',p=>requests.push(p));
 await f.parts.cw.onclick();f.tabs[1].onclick();await f.parts.cw.onclick();
 const prior=f.session.snapshot();f.tabs[2].onclick();assert.deepEqual(requests,['pyraminx']);
 assert.deepEqual(f.session.snapshot(),prior);f.session.leave();f.tabs[2].onclick();assert.deepEqual(requests,['pyraminx']);
 assert.match(E.markup(E.words('en'),true),/data-size="pyraminx"/);
}

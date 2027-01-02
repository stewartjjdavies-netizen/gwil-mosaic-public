import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const base=new URL('../',import.meta.url),read=p=>fs.readFileSync(new URL(p,base),'utf8');
const ctx=vm.createContext({console});
vm.runInContext(read('games/cube-slider-core.js'),ctx);
const E=ctx.CubeSliderCore,clone=x=>JSON.parse(JSON.stringify(x)),same=(a,b)=>assert.deepEqual(clone(a),clone(b));
const hist=new Map(),counts=s=>Object.fromEntries([...new Set(s)].sort().map(c=>[c,[...s].filter(x=>x===c).length]));
const reverseWalk=p=>{
 let board=p.goal,previous=[];
 for(const i of p.walk){previous.push(board.indexOf('.'));board=E.slide(board,p.width,i);assert.ok(board);}
 assert.equal(board,p.start);return previous.reverse();
};
// Exact easy difficulty: all 30 valid buffer arrangements with fixed corner
// are sources. Each BFS edge is a legal 3x3 slide. Colour relabeling makes
// every possible 2x2 target equivalent to WRGY.
const canonical='WRGY',easyGoal=E.goalFor(2,canonical);
const buffer=[2,5,6,7,8],perms=new Set();
function generatePerms(prefix,remaining){
 if(!remaining.length){perms.add(prefix);return;}
 for(let i=0;i<remaining.length;i++)generatePerms(prefix+remaining[i],remaining.slice(0,i)+remaining.slice(i+1));
}
generatePerms('','OOBB.');assert.equal(perms.size,30);
const distances=new Map(),queue=[];
for(const s of perms){const a=[...easyGoal];buffer.forEach((i,k)=>a[i]=s[k]);const b=a.join('');distances.set(b,0);queue.push(b);assert.ok(E.won(b,2,canonical));}
for(let j=0;j<queue.length;j++){
 const b=queue[j],d=distances.get(b);
 for(const i of E.adjacent(3,b.indexOf('.'))){
  const v=E.slide(b,3,i);if(!distances.has(v)){distances.set(v,d+1);queue.push(v);}
 }
}
assert.equal(distances.size,90720);
let verified=0,walks=0,earlySuccess=0;
for(const n of E.SIZES){
 const w=n+1,seen=new Set();let min=Infinity,max=0,minMismatch=Infinity;
 for(let k=0;k<1200;k++){
  const seed=(Math.imul(k+1,0x9e3779b1)>>>0)||1,p=E.generate(n,seed);
  assert.equal(p.start.length,w*w);assert.equal(p.target.length,n*n);
  assert.equal((p.target.match(/[WRGY]/g)||[]).length,n*n);
  const c=counts(p.start);assert.equal(c['.'],1);assert.equal(c.O,n);assert.equal(c.B,n);
  same(c,counts(p.goal));assert.ok(!E.won(p.start,n,p.target));assert.ok(E.won(p.goal,n,p.target));
  assert.ok(p.walk.length<=E.SETTINGS[n].steps);
  const reversed=reverseWalk(p);let board=p.start;
  for(const i of reversed){board=E.slide(board,w,i);assert.ok(board);walks++;}
  assert.equal(board,p.goal);
  // Actual game stops at the first matching corner, possibly before the
  // known complete-board route has been reversed.
  let a=E.create(n,seed);assert.ok(E.validAttempt(a,n));
  for(const i of reversed){if(a.finished)break;a=E.step(a,i,p);assert.ok(a);}
  assert.ok(a.finished);assert.ok(E.validAttempt(a,n));assert.ok(a.moves<=p.walk.length);
  if(a.moves<p.walk.length)earlySuccess++;
  seen.add(p.start+'/'+p.target);minMismatch=Math.min(minMismatch,E.mismatch(p.start,n,p.target));
  if(n===2){
   const colourMap=Object.fromEntries([...p.target].map((v,j)=>[v,canonical[j]]));
   const key=[...p.start].map(c=>colourMap[c]||c).join('');
   const d=distances.get(key);assert.ok(d>=1&&d<=E.SETTINGS[n].steps);
   min=Math.min(min,d);max=Math.max(max,d);hist.set(d,(hist.get(d)||0)+1);
  }
  verified++;
 }
 assert.ok(seen.size>(n===2?300:1000),'seed variety '+seen.size);
 console.log(w+'x'+w,seen.size,'distinct sampled starts; minimum target mismatch',minMismatch,n===2?'exact easy distances '+min+'–'+max:'');
}
console.log('Verified',verified,'generated boards,',walks,'legal inverse steps,',earlySuccess,'finished before full-board restoration.');
console.log('Easy optimal goal histogram:',JSON.stringify(Object.fromEntries([...hist].sort((a,b)=>a[0]-b[0]))));
// Wrong adjacency, row wrapping, invalid coordinate and gap moves rejected.
for(const n of E.SIZES){
 const p=E.generate(n,13),w=p.width;
 same(E.adjacent(w,w-1),[w-2,2*w-1]);
 assert.ok(!E.adjacent(w,w-1).includes(w));
 for(const bad of [-1,w*w,1.1,'1',p.start.indexOf('.')])assert.equal(E.slide(p.start,w,bad),null);
 for(let i=0;i<w*w;i++)if(!E.adjacent(w,p.start.indexOf('.')).includes(i))assert.equal(E.step(E.create(n,13),i,p),null);
 // Moving the gap within buffer preserves exact corner and wins even when
 // spare colours are out of their original positions.
 const alt=E.slide(p.goal,w,w*w-2);
 assert.notEqual(alt,p.goal);assert.ok(E.won(alt,n,p.target));
 // Moving a spare tile into target or leaving the gap within it cannot win.
 const first=E.slide(p.goal,w,w*w-1-w),second=E.slide(first,w,w*w-2-w);
 assert.ok(!E.won(second,n,p.target));
}
let game;ctx.CubeGames={add:g=>{assert.equal(g.id,'cubeSlider');game=g;}};
vm.runInContext(read('games/slider-visibility.js'),ctx);vm.runInContext(read('games/cube-slider.js'),ctx);
class Stage{
 constructor(storage={value:null},lang='en'){
  this.storage=storage;this.lang=lang;this.ms=0;this.running=false;this.closed=false;this.pages=0;
  this.time={start:()=>{assert.ok(!this.running);this.running=true;},stop:()=>{assert.ok(this.running);this.running=false;}};
  Object.defineProperty(this.time,'ms',{get:()=>this.ms});
 }
 save(x){if(this.fail)return false;this.storage.value=structuredClone(x);}
 load(){return structuredClone(this.storage.value);}
 page(o){this.options=o;this.pages++;this.html=o.html;}
 leave(){this.closed=true;}
 tick(ms){if(this.running)this.ms+=ms;}
 get state(){return this.storage.value;}
 get current(){return this.state?.attempts[this.state.active];}
 async action(k,el={}){const cb=this.options.on[k];assert.equal(typeof cb,'function',k);return cb(el);}
}
async function start(n,stage=new Stage()){
 const session=game.open(stage);assert.match(stage.html,/gameRow/);assert.doesNotMatch(stage.html,/data-act="home"/);await stage.action('size'+n);return {stage,session};
}
const movable=a=>E.adjacent(a.n+1,a.board.indexOf('.'));
const nonwinning=a=>movable(a).find(i=>!E.won(E.slide(a.board,a.n+1,i),a.n,E.puzzleFor(a).target));
async function solve(stage){
 const p=E.puzzleFor(stage.current),route=p.solution??reverseWalk(p);
 // This helper expects the original start.
 assert.equal(stage.current.board,p.start);
 for(const i of route){if(stage.current.finished)break;await stage.action('slide'+i);}
 assert.ok(stage.current.finished);assert.ok(E.validAttempt(stage.current,p.n));
}
let cases=0;
for(const n of E.SIZES){
 const {stage,session}=await start(n);
 const a=clone(stage.current),p=E.puzzleFor(a);
 assert.equal((stage.html.match(/data-act="slide\d+"/g)||[]).length,p.width**2);
 assert.match(stage.html,new RegExp(n+' × '+n+' target'));
 assert.match(stage.html,/gameNumbers/);assert.match(stage.html,new RegExp('<small>Target</small><b>'+p.minimum+'</b>'));assert.doesNotMatch(stage.html,/data-act="(?:levels|home)"/);
 for(const tile of stage.html.matchAll(/style="--cs-col:(#[0-9a-f]{6});background-color:(#[0-9a-f]{6})!important"/g))assert.equal(tile[1],tile[2]);
 assert.equal((stage.html.match(/background-color:#[0-9a-f]{6}!important/g)||[]).length,p.width**2+2*n**2);
 const bad=[...Array(p.width**2).keys()].find(i=>!movable(a).includes(i));
 await stage.action('slide'+bad);same(stage.current,a);
 const i=nonwinning(a);assert.notEqual(i,undefined);
 stage.tick(500);await stage.action('slide'+i);
 assert.equal(stage.current.board,E.slide(a.board,p.width,i));assert.equal(stage.current.moves,1);
 stage.tick(300);await stage.action('undo');
 assert.equal(stage.current.board,a.board);assert.equal(stage.current.moves,0);assert.equal(stage.current.history.length,0);
 assert.equal(stage.current.elapsed,800);stage.tick(150);
 await stage.action('restart');
 assert.equal(stage.current.seed,a.seed);assert.equal(stage.current.board,a.board);
 assert.equal(stage.current.moves,0);assert.equal(stage.current.elapsed,0);
 await solve(stage);assert.match(stage.html,/Picture matched!/);assert.equal(stage.running,false);
 assert.doesNotMatch(stage.html,/data-act="copy"|Copy test result|textarea/);
 assert.match(stage.html,/Moves: /);
 const finished=clone(stage.current),oldSeed=finished.seed;session.leave();
 const resume=new Stage(stage.storage),next=game.open(resume);
 assert.match(resume.html,/Picture matched!/);same(resume.current,finished);
 await resume.action('again');assert.equal(resume.current.seed,oldSeed);assert.equal(resume.current.board,p.start);assert.equal(resume.current.moves,0);
 await solve(resume);await resume.action('next');assert.notEqual(resume.current.seed,oldSeed);assert.equal(resume.current.moves,0);
 next.leave();cases++;
}
// Keep three independent attempts, clocks and histories. External leave
// checkpoints active time; stage menu does not run the clock.
{
 const {stage,session}=await start(2);
 await stage.action('slide'+nonwinning(stage.current));stage.tick(1234);
 await stage.action('back');assert.equal(stage.running,false);stage.tick(9999);
 const easy=clone(stage.state.attempts[2]);assert.equal(easy.elapsed,1234);
 await stage.action('size3');stage.tick(4321);await stage.action('slide'+nonwinning(stage.current));
 await stage.action('levels');const mid=clone(stage.state.attempts[3]);assert.equal(mid.elapsed,4321);
 await stage.action('size4');stage.tick(700);await stage.action('slide'+nonwinning(stage.current));
 stage.tick(300);session.leave();const expert=clone(stage.state.attempts[4]);assert.equal(expert.elapsed,1000);
 const next=new Stage(stage.storage),resume=game.open(next);same(next.current,expert);assert.match(next.html,/Carry on/);assert.equal(next.running,false);await next.action('size4');same(next.current,expert);
 await next.action('back');await next.action('size2');same(next.current,easy);
 await next.action('undo');assert.equal(next.current.moves,0);assert.equal(next.current.board,E.puzzleFor(easy).start);
 await next.action('levels');await next.action('size3');same(next.current,mid);resume.leave();cases++;
}
// Isolated DOM patch: no full stage.page call/scroll after a slide, and
// focus moves to the newly slid tile when keyboard focus was on the button.
{
 const {stage,session}=await start(4);const old=stage.current,pages=stage.pages;
 const i=nonwinning(old),gap=old.board.indexOf('.');let focused=false,selector='';
 const body={innerHTML:'',querySelector:s=>{if(s==='[data-slider-visibility]')return null;selector=s;return {focus:o=>{assert.equal(o.preventScroll,true);focused=true;}}}};
 const el={closest:s=>{assert.equal(s,'[data-cube-slider]');return {querySelector:q=>{assert.equal(q,'[data-slider-body]');return body;}}}};
 ctx.document={activeElement:el};
 await stage.action('slide'+i,el);delete ctx.document;
 assert.equal(stage.pages,pages);assert.match(body.innerHTML,/<small>Moves<\/small><b>1<\/b>/);
 assert.ok(focused);assert.match(selector,new RegExp('slide'+gap));
 session.leave();cases++;
}
// Replayed state and count validation. Corruption of one slot cannot erase
// the other valid slots or turn arbitrary facelets into a solvable claim.
{
 const a=E.create(2,2),b=E.create(3,3),c=E.create(4,4);
 for(const bad of [
  x=>{x.board=x.board.replace('.', 'O');},x=>{x.moves=1;},x=>{x.history=[999];},x=>{x.finished=true;},
  x=>{x.seed=0;},x=>{x.elapsed=-1;},x=>{x.board=x.board.slice(1)+x.board[0];}
 ]){
  const broken=clone(b);bad(broken);assert.equal(E.validAttempt(broken,3),false);
  const raw={version:E.VERSION,active:3,attempts:{2:a,3:broken,4:c}};
  const {data,invalid}=E.restore(raw);assert.equal(data.active,null);same(invalid,[3]);same(data.attempts[2],a);same(data.attempts[4],c);assert.ok(!data.attempts[3]);
  const stage=new Stage({value:raw}),session=game.open(stage);
  assert.match(stage.html,/could not be read/);same(stage.state,raw);
  await stage.action('size4');same(stage.current,c);same(stage.state.attempts[2],a);session.leave();
 }
 cases++;
}
// Stale button callbacks after changing pages or leaving do nothing.
{
 const {stage,session}=await start(2),old=stage.options.on;
 const before=clone(stage.current);await stage.action('levels');await stage.action('size4');
 const snapshot=clone(stage.state);await old['slide'+nonwinning(before)]({});await old.restart({});
 same(stage.state,snapshot);session.leave();const final=clone(stage.state);await old.home({});same(stage.state,final);cases++;
}
// Storage failure is reported without accessing other storage; test
// fallback UI and all five language paths. No board/solver APIs required.
{
 const stage=new Stage();stage.fail=true;const session=game.open(stage);
 await stage.action('size2');assert.match(stage.html,/Progress could not be saved/);
 session.leave();cases++;
}
for(const lang of ['cy','es','zh','ja']){
 const {stage,session}=await start(3,new Stage({value:null},lang));
 assert.doesNotMatch(stage.html,/Moves:|Match the outlined corner/);
 assert.equal((stage.html.match(/data-act="slide\d+"/g)||[]).length,16);
 await stage.action('home');assert.ok(stage.closed);session.leave();cases++;
}
console.log('Passed',cases,'UI/session scenarios.');

// Home's existing stable catalogue ID stays capability gated and available
// on whichever puzzle context the host explicitly supports. This is an
// independent tile game, not a 3x3 cube renderer.
const {projectCatalogue}=await import('../home-dynamic/catalog.mjs');
const {localise}=await import('../home-dynamic/words.mjs');
const catalogue=JSON.parse(read('home-dynamic/design/tiles.json'));
const tile=catalogue.rows.flatMap(r=>r.tiles).find(t=>t.id==='cubeSlider');
assert.equal(tile.icon,'slider');assert.equal(tile.family,'coral');
for(const p of catalogue.puzzles){
 for(const can of [false,undefined,true]){
  const result=projectCatalogue(catalogue,p,{can:id=>id==='cubeSlider'?can:false});
  assert.equal(result.menu.some(e=>e.id==='cubeSlider'),can===true);
 }
}
for(const lang of ['en','cy','es','zh','ja']){
 const name=localise({},lang)('tile.cubeSlider');assert.ok(name&&name!=='tile.cubeSlider');
}
console.log('Home capability and 5-language label checks passed.');
// Live target comparison, global symbol option, accepted-only feedback, and
// animation is presentation-only: progress is saved before it completes.
{
 const {stage,session}=await start(2);stage.marks=false;
 assert.match(stage.html,/You have/);assert.doesNotMatch(stage.html,/class="cs-symbol"/);
 const base=clone(stage.current);let sound=0,resolve,frames;
 stage.moveSound=()=>sound++;
 const target={style:{},getBoundingClientRect:()=>({left:80,top:80}),animate:(f,o)=>{frames=f;assert.equal(o.duration,270);return {finished:new Promise(r=>resolve=r),cancel(){resolve()}}}};
 const body={innerHTML:'',querySelector:s=>s==='[data-slider-visibility]'?null:target};
 const el={closest:()=>({querySelector:()=>body})};
 const i=nonwinning(base);await stage.action('slide'+i,el);
 assert.equal(sound,1);assert.equal(stage.current.moves,1);assert.equal(frames.length,2);
 await stage.action('slide'+movable(stage.current)[0],el);assert.equal(stage.current.moves,1);
 resolve();await Promise.resolve();await Promise.resolve();
 stage.marks=true;await stage.action('undo',el);
 assert.match(body.innerHTML,/class="cs-symbol"/);assert.equal(stage.current.board,base.board);assert.equal(sound,2);
 session.leave();assert.equal(stage.current.moves,0);
}
// A game saved when undo still cost a move opens, and keeps what it was charged. Undo takes off only the move it takes back.
{
 const {stage,session}=await start(3);await stage.action('slide'+nonwinning(stage.current));session.leave();
 const old=clone(stage.state);old.attempts[3].moves+=2;assert.ok(E.validAttempt(old.attempts[3],3));
 const next=new Stage({value:old}),resume=game.open(next);await next.action('size3');assert.equal(next.current.moves,3);
 await next.action('undo');assert.equal(next.current.moves,2);assert.ok(E.validAttempt(next.current,3));
 await next.action('undo');assert.equal(next.current.moves,2);resume.leave();cases++;
}
// Real UI across a difficulty boundary, including a page reload, restart,
// and the legacy saved-game route (no unproven move target is displayed).
for(const n of E.SIZES){
 const a=E.createBank(n,7),p=E.puzzleFor(a),stage=new Stage({value:{version:1,active:n,attempts:{[n]:a}}});
 let session=game.open(stage);await stage.action('size'+n);
 assert.match(stage.html,new RegExp('<small>Target</small><b>'+p.minimum+'</b>'));
 await stage.action('slide'+p.solution[0]);const snapshot=clone(stage.current);session.leave();
 session=game.open(stage);await stage.action('size'+n);same(stage.current,snapshot);
 while(!stage.current.finished){await stage.action('slide'+p.solution[stage.current.history.length])}
 assert.match(stage.html,/Picture matched!/);
 await stage.action('next');assert.notEqual(stage.current.bankIndex,7);assert.ok(E.validAttempt(stage.current,n));assert.match(stage.html,new RegExp('<small>Target</small><b>'+E.puzzleFor(stage.current).minimum+'</b>'));
 const saved=clone(stage.current);await stage.action('restart');same(stage.current,saved);session.leave();
 const old=E.create(n,123),oldStage=new Stage({value:{version:1,active:n,attempts:{[n]:old}}});
 session=game.open(oldStage);await oldStage.action('size'+n);same(oldStage.current,old);
 assert.match(oldStage.html,/<small>Target<\/small><b>—<\/b>/);
 assert.match(oldStage.html,/Move target available on your next puzzle/);session.leave();
}
console.log('Three UI difficulty boundaries, legacy carry-on, and target label passed.');

// Backup and restore (#100).
{
 const {join}=game,pack=(active,attempts)=>({version:E.VERSION,active,attempts});
 const two=E.createBank(2,0),three=E.createBank(3,17),four=E.create(4,99);
 const a=pack(2,{2:two,4:four}),b=pack(3,{2:E.createBank(2,3),3:three});
 const mixed=pack(2,{2:two,3:three,4:four});
 assert.equal(join(),null);assert.equal(join({version:4},pack(2,{2:{...two,board:'?'}})),null);
 same(join(a),a);same(join(undefined,b),b);same(join(a,b),mixed);
 same(join(join(a,b),b),mixed);
 same(join(a,pack(3,{2:{...two,moves:1},3:three})),mixed);
 const out=join(a,b);out.attempts[2].history.push(-1);assert.equal(two.history.length,0);
 const complete=index=>{
  const p=E.bankPuzzle(2,index);
  return p.solution.reduce((slot,i)=>E.step(slot,i,p),E.createBank(2,index));
 };
 const earlier=pack(2,{2:complete(1)}),later=pack(2,{2:complete(12)});
 same(join(earlier,later),later);same(join(later,earlier),later);
 same(join(later,b),pack(2,b.attempts));
}
console.log('Per-size backup conflicts, bank progress, legacy attempts and repeat passed.');

import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const base=new URL('../',import.meta.url),read=p=>fs.readFileSync(new URL(p,base),'utf8');
const ctx=vm.createContext({console});
vm.runInContext(read('cube-check.js'),ctx);
const small=process.argv.includes('--two'),pyra=process.argv.includes('--pyraminx'),puzzle=pyra?'pyraminx':small?'2x2':'3x3';
const M=pyra?await import('../pyraminx/model.mjs'):null;
const S=pyra?await import('../pyraminx/solver.mjs'):null;
if(small||pyra)vm.runInContext(read('games/pocket-model.js'),ctx);
const C=pyra?{solved:M.solved,replay:M.apply,check:S.inspect}:small?ctx.CubeGameTwo:ctx.CubeCheck,F='URFDLB',solved=C.solved;
const moves=pyra?M.moves:[...F].flatMap(f=>[f,f+'2',f+"'"]);
const inverse=m=>m.endsWith('2')?m:m.endsWith("'")?m[0]:m+"'";
const undo=a=>Array.from(a).reverse().map(inverse);
const depths=[1,2,3,4,5],limits=[15,15,20,25,30];
const clone=x=>JSON.parse(JSON.stringify(x)),same=(a,b)=>assert.deepEqual(clone(a),clone(b));
let bank;
if(!small&&!pyra){
// Exhaustive face-turn ball to radius three, then search one move from
// five-turn targets to exclude any <=4 solution. Route gives upper bound.
const dist=new Map([[solved,0]]);let frontier=[solved];
for(let d=1;d<=3;d++){
 const next=[];
 for(const s of frontier)for(const m of moves){const v=C.replay(s,[m]);if(!dist.has(v)){dist.set(v,d);next.push(v);}}
 assert.equal(next.length,[0,18,243,3240][d]);frontier=next;
}
assert.equal(dist.size,3502);
function within(s,bound){
 if(bound<=3)return (dist.get(s)??Infinity)<=bound;
 assert.equal(bound,4);
 return dist.has(s)||moves.some(m=>dist.has(C.replay(s,[m])));
}
if(process.argv.includes('--generate')){
 let seed=0x4d454d31;
 const random=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;};
 const levels=depths.map(d=>{
  if(d===1)return moves.map(m=>({route:m,cube:C.replay(solved,[m])}));
  const rows=[],seen=new Set();
  while(rows.length<40){
   const route=[];
   while(route.length<d){const m=moves[random(18)];if(route.at(-1)?.[0]!==m[0])route.push(m);}
   const cube=C.replay(solved,route);
   if(seen.has(cube)||within(cube,d-1))continue;
   seen.add(cube);rows.push({route:route.join(' '),cube});
  }
  return rows;
 });
 fs.writeFileSync(new URL('games/memory-cube-bank.js',base),"// Memory Cube exact target bank. Generate: node tests/memory-cube.mjs --generate\n(function(root){'use strict';root.MemoryCubeBank="+JSON.stringify({version:1,levels},null,1)+";})(globalThis);\n");
}
vm.runInContext(read('games/memory-cube-bank.js'),ctx);
bank=ctx.MemoryCubeBank;
let proven=0;
for(let l=0;l<5;l++){
 const seen=new Set();assert.equal(bank.levels[l].length,l===0?18:40);
 for(const row of bank.levels[l]){
  const route=row.route.split(' ');
  assert.equal(route.length,depths[l]);assert.ok(C.check(row.cube).ok);
  assert.equal(C.replay(solved,route),row.cube);
  assert.equal(C.replay(row.cube,undo(route)),solved);
  assert.ok(!within(row.cube,depths[l]-1),'not exact '+row.route);
  assert.ok(!seen.has(row.cube));seen.add(row.cube);proven++;
 }
}
console.log('Proved',proven,'exact Memory Cube targets.');
if(process.argv.includes('--generate'))process.exit(0);

}else if(pyra){
 vm.runInContext(read('games/memory-cube-bank.js'),ctx);
 vm.runInContext(read('games/memory-cube-two-bank.js'),ctx);
 vm.runInContext(read('games/unfolded-pyraminx-model.js'),ctx);
 vm.runInContext(read('games/memory-cube-pyraminx-bank.js'),ctx);
 bank=ctx.MemoryCubePyraminxBank;
 for(const [i,rows] of bank.levels.entries())for(const row of rows){assert.equal(row.route.split(' ').length,i+1);assert.equal(C.replay(solved,row.route.split(' ')),row.cube);assert.ok(C.check(row.cube).ok);assert.equal(S.exactSolve(row.cube).moves.length,i+1);}
}else{
 if(process.argv.includes('--generate'))throw Error('Use tests/memory-cube-two-bank.mjs --generate');
 vm.runInContext(read('games/memory-cube-bank.js'),ctx);
 vm.runInContext(read('games/memory-cube-two-bank.js'),ctx);
 bank=ctx.MemoryCubeTwoBank;
 for(const [i,rows] of bank.levels.entries())for(const row of rows){assert.equal(row.route.split(' ').length,i+1);assert.equal(C.replay(solved,row.route),row.cube);assert.ok(C.check(row.cube).ok);}
}
// Deterministic clock and stage stand-in. Real study timer callbacks are
// exercised without waiting minutes or depending on a browser.
let wall=1_800_000_000_000,nextTimer=0,timers=new Map(),listeners=new Set();
ctx.Date={now:()=>wall};
ctx.setTimeout=(fn,ms)=>{const id=++nextTimer;timers.set(id,{fn,at:wall+ms});return id;};
ctx.clearTimeout=id=>timers.delete(id);
ctx.document={hidden:false,documentElement:{lang:'en'},
 addEventListener:(name,fn)=>{assert.equal(name,'visibilitychange');listeners.add(fn);},
 removeEventListener:(name,fn)=>{assert.equal(name,'visibilitychange');listeners.delete(fn);}
};
function advance(ms){
 const end=wall+ms;
 for(;;){
  const upcoming=[...timers].filter(([,v])=>v.at<=end).sort((a,b)=>a[1].at-b[1].at)[0];
  if(!upcoming)break;
  const [id,v]=upcoming;wall=Math.max(wall,v.at);timers.delete(id);v.fn();
 }
 wall=end;
}
const visible=()=>{for(const f of [...listeners])f();};
let game;
ctx.CubeGames={add:g=>{assert.equal(g.id,'memoryCube');game=g;}};
vm.runInContext(read('games/memory-cube.js'),ctx);
class Stage{
 constructor(storage={value:null},lang='en'){
  this.storage=storage;this.lang=lang;this.puzzle=puzzle;this.ms=0;this.running=false;this.closed=false;this.boards=[];
  this.time={start:()=>{assert.ok(!this.running);this.running=true;},stop:()=>{assert.ok(this.running);this.running=false;}};
  Object.defineProperty(this.time,'ms',{get:()=>this.ms});
 }
 tick(ms){if(this.running)this.ms+=ms;}
 save(s){if(this.fail)return false;this.storage.value=structuredClone(s);}
 load(){return structuredClone(this.storage.value);}
 leave(){this.closed=true;}
 get state(){return this.storage.value;}
 get html(){return this.pageOptions?.html||this.boardOptions.head+' '+this.boardOptions.foot;}
 page(o){this.pageOptions=o;this.boardOptions=null;}
 board(o){
  this.pageOptions=null;this.boardOptions=o;
  const b={cube:o.cube,locked:false,history:structuredClone(o.undoHistory||[]),
   look:v=>{b.orbit=b.locked=v;},lock:v=>{b.orbit=false;b.locked=v;},head:h=>{o.head=h;},foot:f=>{o.foot=f;}};
  this.b=b;this.boards.push(b);return b;
 }
 async action(k){const o=this.pageOptions||this.boardOptions;assert.equal(typeof o.on[k],'function',k);return o.on[k]({textContent:''});}
 turn(turns,{cost=turns.length,back=false,half=null}={}){
  const b=this.b,o=this.boardOptions,a={turns,cost,undo:back};
  if(b.locked||!o.allow(a))return false;
  if(turns.length){
   b.cube=C.replay(b.cube,back?undo(b.history.at(-1).turns):turns);
   if(back)b.history.pop();else b.history.push({turns:turns.slice(),cost});
  }
  o.turned({...a,cube:b.cube,half});return true;
 }
 undo(){const a=this.b.history.at(-1);return a?this.turn(undo(a.turns),{back:true,cost:a.cost}):false;}
}
async function start(l,index=null,stage=new Stage()){
 const session=game.open(stage);
 if(index!==null){ctx.Math=Object.create(Math);ctx.Math.random=()=> (index+.2)/bank.levels[l].length;}
 assert.match(stage.html,/gameRow/);if(l===0&&stage.lang==='en')assert.match(stage.html,/1 move from solved/);assert.doesNotMatch(stage.html,/1 moves from solved|data-act="home"/);await stage.action('level'+l);delete ctx.Math;
 return {stage,session};
}
const row=s=>bank.levels[s.level][s.index];
const realTwo=small?await import('../two/model.mjs'):null;
const orientations=new Map([[solved,[]]]);
if(small)for(const [p,r] of orientations)for(const m of ['x','y','z']){
 const n=realTwo.turn(p,m);if(!orientations.has(n))orientations.set(n,[...r,m]);
}
if(small)assert.equal(orientations.size,24);
const equiv=(a,b)=>small?[...orientations.values()].some(r=>realTwo.replay(a,r)===b):a===b;
function wrong(stage,double=false){
 const opts=double&&!pyra?[['U','D'],['R','L'],['F','B']]:moves.map(m=>[m]);
 return opts.find(a=>!equiv(C.replay(stage.b.cube,a),row(stage.state).cube));
}
function checkStudy(stage){
 assert.equal(stage.state.phase,'study');assert.equal(stage.state.cube,solved);
 assert.equal(stage.b.cube,row(stage.state).cube);assert.equal(stage.b.locked,true);assert.equal(stage.b.orbit,true);
 assert.equal(stage.running,false);assert.equal(stage.state.total,0);
 assert.equal(stage.boardOptions.allow({turns:['R'],cost:1,undo:false}),false);
 assert.equal(stage.turn(['R']),false);
}
function checkRecall(stage){
 assert.equal(stage.state.phase,'recall');assert.equal(stage.b.cube,stage.state.cube);
 assert.equal(stage.b.locked,false);assert.equal(stage.running,true);
 assert.doesNotMatch(stage.html,/Study the target|seconds left/);
 assert.ok(!stage.html.includes(row(stage.state).cube));
}
function finish(stage){
 for(const m of row(stage.state).route.split(' '))assert.equal(stage.turn([m]),true);
 assert.equal(stage.state.phase,'done');assert.equal(stage.state.cube,row(stage.state).cube);
}
function clean(){assert.equal(timers.size,0);assert.equal(listeners.size,0);}
let cases=0;
// Full countdown and recall on every level. Study clock is not charged to
// reconstruction. All 54 letters match, not just a solved face or pattern.
for(let l=0;l<5;l++){
 const {stage,session}=await start(l,0);
 checkStudy(stage);assert.match(stage.html,new RegExp(limits[l]+' seconds left'));
 advance(1000);assert.match(stage.html,new RegExp(limits[l]-1+' seconds left'));
 advance((limits[l]-1)*1000-1);checkStudy(stage);assert.match(stage.html,/1 second left/);
 advance(1);checkRecall(stage);assert.equal(stage.b.cube,solved);assert.equal(stage.state.elapsed,0);
 stage.tick(1234);finish(stage);
 assert.equal(stage.state.total,depths[l]);assert.equal(stage.state.elapsed,1234);
 assert.match(stage.html,/Position matched!/);assert.equal(stage.running,false);
 session.leave();clean();cases++;
}
// Ready immediately switches to the solved reconstruction. Stale timers
// and study callbacks cannot restore target after the transition.
{
 const {stage,session}=await start(2);
 const stale=stage.boardOptions.on.ready,fn=[...timers.values()][0].fn;
 advance(4500);await stage.action('ready');checkRecall(stage);
 const state=clone(stage.state);advance(90000);stale();fn();same(stage.state,state);
 assert.equal(stage.b.cube,solved);session.leave();clean();cases++;
}
// Only Level 1 shows the board turning back to solved. The
// clock waits, leaving is safe, and being away gives no second look.
class Moving extends Stage{board(o){const b=super.board(o);b.play=(turns,opts)=>{b.played=[...turns];b.pace=opts.pace;b.cube=C.replay(b.cube,b.played);return new Promise(r=>{b.end=r;});};return b;}}
const settle=()=>new Promise(r=>setImmediate(r));
for(const trigger of ['timeout','ready','leave'])for(let l=0;l<5;l++){
 if(trigger==='leave'&&l!==0)continue;
 const {stage,session}=await start(l,0,new Moving()),target=stage.b;
 if(trigger==='ready')await stage.action('ready');else advance(limits[l]*1000);
 if(l===0){
  assert.equal(stage.b,target);assert.equal(target.cube,solved);assert.equal(target.played.length,1);assert.ok(target.pace<620);
  assert.equal(stage.state.phase,'recall');assert.equal(stage.state.cube,solved);assert.equal(target.locked,true);assert.equal(stage.running,false);assert.doesNotMatch(stage.html,/data-act="ready"|seconds? left/);
  if(trigger==='leave'){session.leave();target.end();await settle();assert.equal(stage.b,target);assert.equal(stage.running,false);clean();cases++;continue;}
  target.end();await settle();
 }else assert.equal(target.played,undefined,'no route on level '+(l+1)+' via '+trigger);
 assert.notEqual(stage.b,target);checkRecall(stage);assert.equal(stage.b.cube,solved);assert.equal(stage.state.elapsed,0);finish(stage);session.leave();clean();cases++;
}
for(const away of ['hidden','late']){
 const {stage,session}=await start(0,0,new Moving()),target=stage.b;
 if(away==='hidden'){ctx.document.hidden=true;advance(limits[0]*1000);ctx.document.hidden=false;}else{timers.clear();wall+=60_000;visible();}
 assert.equal(target.played,undefined);assert.notEqual(stage.b,target);checkRecall(stage);session.leave();timers.clear();clean();cases++;
}
// Away for a moment across the deadline, with timers held back until they return:
// no second look, however short. Back before time is up, it turns as usual.
for(const late of [-200,10,500,1450]){
 const {stage,session}=await start(0,0,new Moving()),target=stage.b;
 advance(limits[0]*1000-500);const held=timers;timers=new Map();
 ctx.document.hidden=true;visible();timers.clear();
 wall+=500+late;ctx.document.hidden=false;visible();for(const [id,v] of held)timers.set(id,v);
 if(late<0){checkStudy(stage);advance(-late);assert.equal(target.played.length,depths[0],'back in time');target.end();await settle();}
 else assert.equal(target.played,undefined,late+' ms late');
 assert.notEqual(stage.b,target);checkRecall(stage);session.leave();timers.clear();clean();cases++;
}
// Leave partway through study: absolute deadline persists, no extra time.
// Call old timer/ready after reopening to prove generation guards.
{
 const {stage,session}=await start(0);
 advance(6000);const deadline=stage.state.deadline,oldTick=[...timers.values()][0].fn,oldReady=stage.boardOptions.on.ready;
 session.leave();clean();assert.equal(stage.state.phase,'study');
 advance(3000);
 const next=new Stage(stage.storage),resume=game.open(next);
 assert.match(next.html,/Carry on/);assert.equal(next.boards.length,0);await next.action('level0');checkStudy(next);assert.equal(next.state.deadline,deadline);assert.match(next.html,/6 seconds left/);
 oldTick();oldReady();checkStudy(next);
 advance(6000);checkRecall(next);assert.equal(next.b.cube,solved);
 resume.leave();clean();cases++;
}
// Background timer throttling: after deadline, visibility event switches
// to recall before any further study event. Expired saved study never
// displays target, even immediately after reopening.
{
 const {stage,session}=await start(1);
 ctx.document.hidden=true;wall+=30000;ctx.document.hidden=false;visible();
 checkRecall(stage);assert.equal(stage.b.cube,solved);clean();
 session.leave();const old=clone(stage.state);
 const next=new Stage(stage.storage),resume=game.open(next);
 assert.match(next.html,/Carry on/);assert.equal(next.boards.length,0);await next.action('level1');assert.equal(next.boards.length,1);assert.equal(next.boards[0].cube,solved);same(next.state,old);
 resume.leave();clean();cases++;
}
{
 const {stage,session}=await start(3);session.leave();advance(26000);
 const next=new Stage(stage.storage),resume=game.open(next);
 assert.match(next.html,/Carry on/);assert.equal(next.boards.length,0);await next.action('level3');checkRecall(next);assert.equal(next.boards.length,1);assert.equal(next.boards[0].cube,solved);
 resume.leave();clean();cases++;
}
// Back during study does not pause deadline. Returning from the levels
// menu after expiry starts reconstruction without showing target again.
{
 const {stage,session}=await start(0);advance(4000);await stage.action('levels');clean();
 assert.match(stage.html,/Carry on/);advance(12000);await stage.action('level0');
 checkRecall(stage);assert.equal(stage.b.cube,solved);
 session.leave();clean();cases++;
}
// Clock rollback fails closed, including when reopened from local storage.
{
 const {stage,session}=await start(0);advance(5000);session.leave();wall-=3000;
 const next=new Stage(stage.storage),resume=game.open(next);assert.match(next.html,/Carry on/);await next.action('level0');checkRecall(next);
 assert.equal(next.boards.length,1);assert.equal(next.boards[0].cube,solved);
 resume.leave();clean();cases++;
}
// Reopening recall keeps cube, history, half continuation and active
// reconstruction time; zero-cost quarter/Undo follows the host score.
if(!pyra){
 const {stage,session}=await start(4);await stage.action('ready');
 const a=wrong(stage,true),before=stage.state.cube;
 stage.turn(a,{cost:2,half:a});
 const mid=stage.state.cube;
 stage.tick(2500);session.leave();clean();
 const next=new Stage(stage.storage),resume=game.open(next);
 assert.match(next.html,/Carry on/);await next.action('level4');checkRecall(next);assert.equal(next.state.cube,mid);same(next.boardOptions.half,a);
 assert.equal(next.state.total,2);assert.equal(next.state.elapsed,2500);
 assert.ok(next.turn(a,{cost:0}));assert.equal(next.state.total,2);
 assert.ok(next.undo());assert.equal(next.state.total,2);assert.equal(next.state.cube,mid);
 assert.ok(next.undo());assert.equal(next.state.total,0);assert.equal(next.state.cube,before);
 const state=clone(next.state);assert.ok(next.turn([]));same(next.state,state);
 next.tick(300);resume.leave();assert.equal(next.state.elapsed,2800);clean();cases++;
}
if(pyra){
 const {stage,session}=await start(4,0);await stage.action('ready');
 const before=clone(stage.state),a=wrong(stage);
 assert.ok(stage.turn(a,{half:a[0]}));stage.tick(2500);session.leave();clean();
 const next=new Stage(stage.storage),resume=game.open(next);await next.action('level4');checkRecall(next);
 assert.equal(next.state.total,1);assert.equal(next.state.elapsed,2500);
 assert.ok(next.undo());assert.equal(next.state.total,0);assert.equal(next.state.cube,before.cube);
 assert.equal(next.turn([], {cost:0}),false);
 finish(next);resume.leave();clean();cases++;
}
// Hidden-only mismatch: the target's three invisible edge pieces can be
// legally cycled, leaving the first 27 facelets identical. A forged board
// callback with this discrepancy must not award completion or save it.
{
 const {stage,session}=await start(2,0);await stage.action('ready');
 const wanted=row(stage.state).cube,a=[...wanted],ids=[[30,43],[34,52],[50,39]];
 let hidden;
 if(!small&&!pyra){
  for(let i=0;i<3;i++)for(let j=0;j<2;j++)a[ids[i][j]]=wanted[ids[(i+1)%3][j]];
  hidden=a.join('');assert.equal(hidden.slice(0,27),wanted.slice(0,27));
 }else{
  // 2×2 has no edge cubies; use a different legal state.
  hidden=C.replay(wanted,[pyra?'b':'D']);
 }
 assert.ok(C.check(hidden).ok);assert.notEqual(hidden,wanted);
 const route=row(stage.state).route.split(' ');
 for(const m of route.slice(0,-1))assert.ok(stage.turn([m]));
 const before=clone(stage.state);
 stage.boardOptions.turned({turns:[route.at(-1)],cost:1,undo:false,cube:hidden,half:null});
 checkRecall(stage);same(stage.state,before);assert.match(stage.html,/could not be verified/);
 assert.ok(stage.turn([route.at(-1)]));assert.equal(stage.state.phase,'done');
 session.leave();clean();cases++;
}
// Explicit Study again resets reconstruction but repeats the selected target,
// counts exposure, and has a new full study window. It is not a free reveal.
{
 const {stage,session}=await start(3);await stage.action('ready');
 const before=clone(stage.state);stage.turn(wrong(stage));stage.tick(5000);
 await stage.action('studyAgain');checkStudy(stage);
 assert.equal(stage.state.index,before.index);assert.equal(stage.state.studies,2);
 assert.equal(stage.state.elapsed,0);assert.equal(stage.state.history.length,0);
 assert.equal(stage.state.deadline-wall,25000);
 await stage.action('ready');finish(stage);assert.match(stage.html,/Studies: 2/);
 assert.doesNotMatch(stage.html,/data-act="copy"|Copy test result|textarea/);
 session.leave();const snapshot=clone(stage.state);
 const next=new Stage(stage.storage),resume=game.open(next);
 assert.match(next.html,/gameRow/);assert.doesNotMatch(next.html,/Position matched!/);same(next.state,snapshot);
 await next.action('level'+snapshot.level);assert.notEqual(next.state.index,snapshot.index);assert.equal(next.state.studies,1);
 checkStudy(next);resume.leave();clean();cases++;
}
// Malformed persisted target, timing, phase, cube/history or counts fails
// validation rather than exposing a new study window or touching any other key.
{
 const {stage,session}=await start(1);await stage.action('ready');stage.turn(wrong(stage));session.leave();
 for(const bad of [s=>{s.index=999;},s=>{s.deadline+=1000;},s=>{s.phase='done';},s=>{s.cube=solved;},
  s=>{s.total++;},s=>{s.history=[];},s=>{s.studies=0;},s=>{s.elapsed=-1;}]){
  const value=clone(stage.state);bad(value);
  const next=new Stage({value}),resume=game.open(next);
  assert.match(next.html,/could not be read/);same(next.state,value);assert.equal(next.boards.length,0);resume.leave();clean();
 }
 cases++;
}
// All language paths, storage error, direct leave. Host receives only the
// game-local state, never an operation on a library or daily record.
for(const lang of ['cy','es','zh','ja']){
 const {stage,session}=await start(1,null,new Stage({value:null},lang));
 assert.doesNotMatch(stage.html,/Study the target|seconds left/);await stage.action('ready');
 assert.doesNotMatch(stage.html,/Recreate from memory/);await stage.action('home');assert.ok(stage.closed);
 session.leave();clean();cases++;
}
{
 const {stage,session}=await start(1);stage.fail=true;
 await stage.action('ready');assert.match(stage.html,/Progress could not be saved/);session.leave();clean();cases++;
}
console.log('Passed',cases,'Memory Cube timer, rule and resume scenarios.');

// Home retains stable route identity and fails closed until integration.
// The host owns the catalogue integration; no unsupported puzzle can open.
const {projectCatalogue}=await import('../home-dynamic/catalog.mjs');
const {localise}=await import('../home-dynamic/words.mjs');
const catalogue=JSON.parse(read('home-dynamic/design/tiles.json'));
const tile=catalogue.rows.flatMap(r=>r.tiles).find(t=>t.id==='memoryCube');
assert.equal(tile.icon,'memory');assert.equal(tile.family,'green');assert.ok(tile.puzzles.includes('3x3'));assert.ok(tile.puzzles.every(p=>game.puzzles.includes(p)));
for(const p of catalogue.puzzles)for(const can of [false,undefined,true]){
 const result=projectCatalogue(catalogue,p,{can:id=>id==='memoryCube'?can:false});
 assert.equal(result.menu.some(e=>e.id==='memoryCube'),tile.puzzles.includes(p)&&can===true);
}
for(const lang of ['en','cy','es','zh','ja'])assert.notEqual(localise({},lang)('tile.memoryCube'),'tile.memoryCube');
console.log('Home capability and 5-language labels passed.');

// Backup and restore (#100).
{
 const join=(a,b)=>game.join(a,b,puzzle);
 const {stage,session}=await start(1,0),study=structuredClone(stage.state);
 session.leave();clean();
 assert.equal(join(),null);
 assert.equal(game.join(study,null,small||pyra?'3x3':'2x2'),null);assert.equal(join({...study,deadline:study.deadline+1}),null);
 same(join(undefined,study),study);same(join({version:2},study),study);
 const other={...study,index:1};
 same(join(study,other),study);same(join(join(study,other),other),study);
 const recall={...study,phase:'recall'};
 same(join(recall,study),recall);
 assert.equal(join(study,recall).phase,'recall');
 assert.equal(join(null,{...study,observedAt:wall+1}).phase,'recall');
 wall=study.deadline-1;assert.equal(join(study).phase,'study');
 wall++;const expired=join(undefined,study);
 assert.equal(expired.phase,'recall');assert.equal(study.phase,'study');
 same(join(expired,study),expired);
 const resumed=new Stage({value:expired}),g=game.open(resumed);
 await resumed.action('level1');checkRecall(resumed);finish(resumed);
 same(join(resumed.state,study),resumed.state);
 g.leave();clean();
}
console.log('Backup study deadline, rollback, conflicts and hidden recall passed.');
// Switching puzzle variants ends the previous live session. The host
// supplies distinct storage slots; late callbacks can't mutate either.
if(small){
 const {stage,session}=await start(2,0);const stale=stage.boardOptions.on.ready;
 const before=clone(stage.state),other=new Stage({value:null});other.puzzle='3x3';
 const next=game.open(other);await other.action('level1');
 assert.equal(other.state.cube.length,54);assert.equal(stage.state.cube.length,24);
 stale();same(stage.state,before);assert.equal(other.state.phase,'study');
 assert.equal(game.join(stage.state,other.state,'2x2').cube.length,24);
 assert.equal(game.join(stage.state,other.state,'3x3').cube.length,54);
 session.leave();next.leave();clean();
 console.log('Cross-size state and stale callbacks isolated.');
}

// Independently derive all 24 whole rotations with the actual ESM model.
// A legal rotated hold must win and survive both backup join and reopen.
if(small){
 const layer={x:['R',"L'"],y:['U',"D'"],z:['F',"B'"]};
 let checked=0;
 for(let l=0;l<5;l++)for(const [pose,rot] of orientations){
  const {stage,session}=await start(l,0);await stage.action('ready');
  for(const m of rot)assert.ok(stage.turn(layer[m]));
  const target=row(stage.state),route=target.route.split(' ');
  for(const m of route){
   const face=F[[...F].findIndex((f,i)=>pose[i*4]===m[0])];
   assert.ok(stage.turn([face+m.slice(1)]));
  }
  assert.equal(stage.state.cube,realTwo.replay(target.cube,rot));
  assert.equal(stage.state.phase,'done');assert.match(stage.html,/Position matched!/);
  session.leave();const snapshot=clone(stage.state);
  same(game.join(null,snapshot,'2x2'),snapshot);
  const next=new Stage(stage.storage),resume=game.open(next);
  assert.match(next.html,/gameRow/);assert.doesNotMatch(next.html,/Position matched!/);same(next.state,snapshot);resume.leave();clean();checked++;
 }
 const rIndex=bank.levels[0].findIndex(r=>r.route==='R');
 assert.ok(rIndex>=0);
 const {stage,session}=await start(0,rIndex);await stage.action('ready');
 assert.ok(stage.turn(["L'"]));assert.equal(stage.state.phase,'recall');assert.ok(stage.undo());
 assert.ok(stage.turn(["L"]));assert.equal(stage.state.phase,'done');
 assert.notEqual(stage.state.cube,row(stage.state).cube);session.leave();clean();
 console.log(checked,'rotated target completions/reopens/backups plus direct R vs L (and L-prime rejection) passed.');
}

if(pyra){
 const {stage,session}=await start(0,8);checkStudy(stage);
 assert.equal(stage.boardOptions.locked,true);assert.match(stage.html,/all four faces/);assert.doesNotMatch(stage.html,/Hidden faces/);
 assert.equal(row(stage.state).route,'u');
 const snapshot=clone(stage.state),stale=stage.boardOptions.on.ready;
 // A backup or a simultaneous tab has already moved this study to recall.
 stage.storage.value={...snapshot,phase:'recall',observedAt:wall};
 stale();assert.match(stage.html,/Progress changed in another tab/);assert.equal(stage.state.phase,'recall');
 await stage.action('reload');assert.match(stage.html,/Carry on/);await stage.action('level0');checkRecall(stage);
 assert.equal(stage.b.cube,solved);assert.ok(stage.turn(['u'],{half:'u'}));assert.equal(stage.state.phase,'done');
 session.leave();clean();
 assert.equal(game.join(null,stage.state,'3x3'),null);assert.equal(game.join(null,stage.state,'2x2'),null);
 same(game.join(null,stage.state,'pyraminx'),stage.state);
 // A leave from a stale board cannot overwrite a newly restored run.
 const {stage:other,session:g}=await start(3,0);await other.action('ready');const old=clone(other.state);
 other.storage.value={...old,elapsed:54321};
 g.leave();clean();assert.equal(other.state.elapsed,54321);
 // A blocked write before study must not display the target.
 const full=new Stage();full.fail=true;const blocked=game.open(full);await full.action('level0');
 assert.equal(full.boards.length,0);assert.match(full.html,/Progress could not be saved/);blocked.leave();clean();
 // Compare all the stickers: wrong tip on an otherwise matching state cannot win.
 const {stage:tip,session:h}=await start(0,0);await tip.action('ready');
 assert.ok(tip.turn(['b']));assert.equal(tip.state.phase,'recall');assert.ok(tip.undo());finish(tip);h.leave();clean();
 console.log('Pyraminx live-save conflict, stale callbacks, initial storage failure, locked study, tip exact matching and cross-size backup passed.');
}

// Physical mode has a separate saved attempt and self-reported results. It
// never gives the route while studying or recalling, and never counts moves.
{
 const {stage,session}=await start(0,0);await stage.action('ready');await stage.action('levels');
 const old=clone(stage.state);
 await stage.action('modereal');
 for(let l=0;l<5;l++){
  await stage.action('level'+l);await stage.action('start');
  const real=()=>stage.state.realMode.run;
  const current=row(real());const studying=clone(stage.state);
  assert.equal(real().phase,'study');assert.equal(stage.b.cube,current.cube);
  assert.ok(stage.b.locked&&stage.b.orbit);assert.doesNotMatch(stage.html,/gameTurns|data-act="done"/);
  advance(limits[l]*1000-1);assert.equal(real().phase,'study');
  advance(1);assert.equal(real().phase,'recall');assert.equal(stage.boardOptions,null);assert.doesNotMatch(stage.html,/gameTurns|data-cube|<canvas/);
  advance(2300);await stage.action('done');assert.equal(real().phase,'compare');assert.equal(stage.b.cube,current.cube);
  assert.doesNotMatch(stage.html,/gameTurns/);
  await stage.action(l%2?'no':'yes');
  assert.equal(real().phase,'done');assert.equal(real().matched,l%2===0);assert.equal(real().elapsed,2300);
  assert.match(stage.html,/gameTurns/);assert.doesNotMatch(stage.html,/Moves:|movesLabel/);
  assert.equal(C.replay(current.cube,undo(current.route.split(' '))),solved);
  assert.equal(real().moves,undefined);assert.equal(stage.state.realMode.results[l].moves,undefined);
  assert.equal(stage.state.realMode.results[l].matched,l%2===0);
  same(game.join(studying,stage.state,puzzle).realMode,stage.state.realMode);
  same(game.join(stage.state,studying,puzzle).realMode,stage.state.realMode);
  same(Object.fromEntries(Object.entries(stage.state).filter(([k])=>k!=='realMode')),old);
  await stage.action('levels');
 }
 await stage.action('modescreen');assert.match(stage.html,/Carry on/);
 await stage.action('level0');checkRecall(stage);finish(stage);
 const after=clone(stage.state);assert.equal(after.realMode.results[4].matched,true);
 session.leave();clean();
 const next=new Stage(stage.storage),g=game.open(next);
 await next.action('modereal');await next.action('last');assert.match(next.html,/gameTurns/);g.leave();clean();
 // Backup with physical-only data and with screen-only data joins both ways.
 const realOnly={realMode:after.realMode};
 same(game.join(realOnly,old,puzzle).realMode,after.realMode);
 same(game.join(old,realOnly,puzzle).realMode,after.realMode);
 // Reload after expiry cannot expose the target and stale callbacks are inert.
 const freshStage=new Stage(),h=game.open(freshStage);
 await freshStage.action('modereal');await freshStage.action('level2');await freshStage.action('start');
 const realStudy=clone(freshStage.state),oldTick=[...timers.values()][0].fn;
 h.leave();clean();advance(24000);
 const late=new Stage(freshStage.storage),j=game.open(late);
 await late.action('modereal');await late.action('level2');assert.equal(late.state.realMode.run.phase,'recall');assert.equal(late.boardOptions,null);
 oldTick();assert.equal(late.state.realMode.run.phase,'recall');
 // A stale tab/backup cannot resurrect study after recall.
 same(game.join(realStudy,late.state,puzzle).realMode,late.state.realMode);
 j.leave();clean();
 const blocked=new Stage(),k=game.open(blocked);await blocked.action('modereal');await blocked.action('level0');blocked.fail=true;
 await blocked.action('start');assert.equal(blocked.boards.length,0);assert.equal(blocked.state,null);assert.match(blocked.html,/could not be saved/);k.leave();clean();
 console.log('Real Memory Cube: five levels, concealed recall, yes/no, inverse, separate screen save, backup, expired reload and failed storage passed.');
}

import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
const base = new URL('../', import.meta.url);
const read = path => fs.readFileSync(new URL(path, base), 'utf8');
const context = vm.createContext({ console });
vm.runInContext(read('cube-check.js'), context);
const small=process.argv.includes('--two');
if(small)vm.runInContext(read('games/pocket-model.js'),context);
const C=small?context.CubeGameTwo:context.CubeCheck,solved=C.solved;
const isSolved=s=>small?[0,4,8,12,16,20].every(i=>new Set(s.slice(i,i+4)).size===1):s===solved;
const depths=[3,4,5,6,8];let bank,finishFinder;
const faces = 'URFDLB';
const moves = [...faces].flatMap(f => [f, f+'2', f+"'"]);
const inverse = m => m.endsWith('2') ? m : m.endsWith("'") ? m[0] : m+"'";
const undoRoute = route => route.slice().reverse().map(inverse);

if(!small){
// Independent geometric facelet model (not CubeCheck's strip tables). All 18
// permutations are compared with CubeCheck on generated and arbitrary states.
const axes = {
 U:[[0,1,0],[1,0,0],[0,0,1]], R:[[1,0,0],[0,0,-1],[0,-1,0]],
 F:[[0,0,1],[1,0,0],[0,-1,0]], D:[[0,-1,0],[1,0,0],[0,0,-1]],
 L:[[-1,0,0],[0,0,1],[0,-1,0]], B:[[0,0,-1],[-1,0,0],[0,-1,0]]
};
const points = [...faces].flatMap(f => {
 const [n,r,d] = axes[f];
 return Array.from({length:9},(_,i)=>[n.map((x,j)=>x+(i%3-1)*r[j]+(Math.floor(i/3)-1)*d[j]),n]);
});
const key = (p,n) => p.join(',')+'|'+n.join(',');
const indices = new Map(points.map(([p,n],i)=>[key(p,n),i]));
function rotate(p,a,s){
 const v=p.slice(),j=(a+1)%3,k=(a+2)%3;
 v[j]=-s*p[k]; v[k]=s*p[j]; return v;
}
const perms = moves.map(m => {
 const n=axes[m[0]][0], a=n.findIndex(x=>x!==0), sign=n[a];
 const times=m.endsWith('2')?2:m.endsWith("'")?3:1;
 const perm=Array(54);
 points.forEach(([p,v],i)=>{
  if(p[a]===sign) for(let j=0;j<times;j++){p=rotate(p,a,-sign);v=rotate(v,a,-sign)}
  perm[indices.get(key(p,v))]=i;
 });
 return perm;
});
const apply=(s,i)=>perms[i].map(j=>s[j]).join('');
const replay=(s,route)=>route.reduce((v,m)=>apply(v,moves.indexOf(m)),s);
let checkState=solved;
for(let i=0;i<90;i++){
 for(let j=0;j<18;j++) assert.equal(apply(checkState,j),C.replay(checkState,[moves[j]]));
 checkState=apply(checkState,(i*7+3)%18);
}

// Exhaustive HTM ball through depth five, including all 18 face turns.
const distances = new Map([[solved,0]]);
let frontier=[solved];
for(let depth=1;depth<=5;depth++){
 const next=[];
 for(const s of frontier) for(let i=0;i<18;i++){
  const t=apply(s,i);
  if(!distances.has(t)){distances.set(t,depth);next.push(t)}
 }
 frontier=next;
 assert.equal(frontier.length,[0,18,243,3240,43239,574908][depth]);
}
assert.equal(distances.size,621649);
console.log('Exact depth-five ball:',distances.size,'states');
// If shortest <= bound, split a shortest path at at most five moves from
// solved. Look for an intersection within bound-5 turns from the other end.
// Consecutive turns of the same face combine; commuting opposites can be
// canonically ordered, so neither pruning removes any shortest path.
function within(s,bound){
 if(bound<0)return false;
 if(bound<=5)return (distances.get(s)??Infinity)<=bound;
 function visit(v,remaining,last){
  const d=distances.get(v);
  if(d!==undefined && d<=5)return true;
  if(!remaining)return false;
  for(let i=0;i<18;i++){
   const f=Math.floor(i/3);
   if(f===last || (last!==-1 && Math.abs(f-last)===3 && f<last))continue;
   if(visit(apply(v,i),remaining-1,f))return true;
  }
  return false;
 }
 return visit(s,bound-5,-1);
}

function combinations(ids){
 return ids.flatMap((x,i)=>ids.slice(i+1).map(y=>[x,y]));
}
function surprises(){
 const result=[];
 for(let f=0;f<3;f++){
  const opposite=f+3;
  const slots=g=>Array.from({length:9},(_,i)=>g*9+i).filter(i=>i%9!==4);
  for(const a of combinations(slots(f)))for(const b of combinations(slots(opposite))){
   const t=[...solved];
   for(let i=0;i<2;i++)[t[a[i]],t[b[i]]]=[t[b[i]],t[a[i]]];
   const cube=t.join('');
   if(C.check(cube).ok)result.push({cube,mark:[...a,...b]});
  }
 }
 return result;
}
if(process.argv.includes('--generate')){
 let randomState=0x50545731;
 function random(n){randomState^=randomState<<13;randomState^=randomState>>>17;randomState^=randomState<<5;return(randomState>>>0)%n}
 const levels=depths.map(d=>{
  const rows=[],seen=new Set();
  while(rows.length<40){
   const route=[];
   while(route.length<d+2){
    const m=moves[random(18)];
    if(route.at(-1)?.[0]!==m[0])route.push(m);
   }
   const end=replay(solved,route);
   if(within(end,d+1))continue;
   // Exact endpoint implies every prefix is also geodesic.
   const cubes=[0,1,2].map(k=>C.replay(solved,route.slice(0,d+k)));
   if(cubes.some(x=>seen.has(x)))continue;
   cubes.forEach(x=>seen.add(x));
   rows.push({route:route.join(' '),cubes});
  }
  return rows;
 });
 const bank={version:1,levels,surprises:surprises()};
 const source="// Plot Twist bank v1; regenerate with node tests/plot-twist.mjs --generate.\n"+
  "// All three states are independently proven exact in tests/plot-twist.mjs.\n"+
  "(function(root){'use strict';root.PlotTwistBank="+JSON.stringify(bank,null,1)+";})(globalThis);\n";
 fs.writeFileSync(new URL('games/plot-twist-bank.js',base),source);
 console.log('Generated',levels.flat().length,'starts and',bank.surprises.length,'surprises');
}
vm.runInContext(read('games/plot-twist-bank.js'),context);
bank=context.PlotTwistBank;
assert.equal(bank.version,1);
assert.equal(bank.levels.length,5);
let proven=0;
for(let l=0;l<5;l++){
 const seen=new Set(),d=depths[l];
 assert.equal(bank.levels[l].length,40);
 for(const row of bank.levels[l]){
  const route=row.route.split(' ');
  assert.equal(route.length,d+2);
  assert.equal(row.cubes.length,3);
  for(let twist=0;twist<3;twist++){
   const n=d+twist, s=row.cubes[twist];
   assert.ok(!seen.has(s));seen.add(s);
   assert.ok(C.check(s).ok);
   assert.equal(C.replay(solved,route.slice(0,n)),s);
   assert.equal(replay(solved,route.slice(0,n)),s);
   assert.equal(C.replay(s,undoRoute(route.slice(0,n))),solved);
   assert.ok(!within(s,n-1),'not exact: '+row.route+' at '+n);
   if(twist)assert.equal(C.replay(row.cubes[twist-1],[route[n-1]]),s);
   proven++;
  }
 }
}
const expected=surprises();
assert.equal(expected.length,18);
assert.equal(bank.surprises.length,18);
assert.deepEqual(JSON.parse(JSON.stringify(bank.surprises)),expected);
for(const {cube,mark} of bank.surprises){
 assert.ok(C.check(cube).ok);
 assert.deepEqual([...cube].flatMap((c,i)=>c===solved[i]?[]:[i]),[...mark].sort((a,b)=>a-b));
 assert.ok(!within(cube,5));
 assert.ok(within(cube,6),'surprise must be six away');
}
console.log('Proved',proven,'stage states and',bank.surprises.length,'six-away surprises exactly.');
if(process.argv.includes('--generate'))process.exit(0);
finishFinder=s=>{const out=[];while(s!==solved){const n=distances.get(s)??6;const i=moves.findIndex((_,i)=>distances.get(apply(s,i))===n-1);assert.ok(i>=0);out.push(moves[i]);s=apply(s,i)}return out};

}else{
 if(process.argv.includes('--generate'))throw Error('Use tests/plot-twist-two-bank.mjs --generate');
 vm.runInContext(read('games/plot-twist-bank.js'),context);vm.runInContext(read('games/plot-twist-two-bank.js'),context);bank=context.PlotTwistTwoBank;
 const {build,solve,index}=await import('../two/solver.mjs');const table=build();finishFinder=s=>{const route=solve(s,table);assert.ok(isSolved(C.replay(s,route)));return route};
 for(const [i,rows] of bank.levels.entries())for(const row of rows)for(let k=0;k<3;k++)assert.equal(table[index(row.cubes[k])],depths[i]+k);
}
// Stand-in for Claude's stage interface. Programmatic play/show never charges.
// The fake implements optional undoHistory and a controllable interrupted show.
let game;
context.CubeGames={add:g=>{assert.equal(g.id,'plotTwist');game=g;}};
vm.runInContext(read('games/plot-twist.js'),context);
// Exercise the real pause without sleeping through each bank replay.
context.setTimeout=(resolve,ms)=>{assert.ok(ms>=1500);resolve()};
async function continueTwist(stage){
 assert.equal(stage.saved.pending,'twist');
 assert.ok(stage.b.locked&&!stage.running);
 assert.match(stage.html,/data-act="continueTwist"/);
 assert.equal(await stage.turn(['U']),false);
 const before=structuredClone(stage.saved);
 await stage.action('continueTwist');
 assert.equal(stage.saved.pending,null);
 assert.equal(stage.saved.total,before.total);
 assert.equal(stage.saved.cube,before.cube);
 assert.ok(!stage.b.locked&&stage.running);
}
class FakeStage {
 constructor(storage={value:null},lang='en'){
  this.storage=storage;this.lang=lang;this.puzzle=small?'2x2':'3x3';this.events=[];this.ms=0;this.running=false;
  this.time={start:()=>{assert.ok(!this.running);this.running=true;},stop:()=>{assert.ok(this.running);this.running=false;}};
  Object.defineProperty(this.time,'ms',{get:()=>this.ms});
  this.closed=false;this.pendingShow=null;this.delayNextShow=false;
 }
 save(value){this.storage.value=structuredClone(value);}
 load(){return structuredClone(this.storage.value);}
 leave(){this.closed=true;}
 tick(ms){if(this.running)this.ms+=ms;}
 page(options){this.pageOptions=options;this.boardOptions=null;}
 board(options){
  const stage=this;
  this.boardOptions=options;this.pageOptions=null;
  const b={
   cube:options.cube,locked:false,history:structuredClone(options.undoHistory||[]),
   head:html=>{options.head=html;},foot:html=>{options.foot=html;},
   lock:locked=>{b.locked=locked;},clearUndo:()=>{b.history=[];},
   play:async (turns,{pace})=>{assert.ok(pace>=1200);assert.ok(!stage.running&&b.locked);stage.events.push(['play',Array.from(turns)]);b.cube=C.replay(b.cube,Array.from(turns));},
   show:async(cube,{mark})=>{
    stage.events.push(['show',cube,Array.from(mark)]);
    if(stage.delayNextShow){stage.delayNextShow=false;await new Promise(resolve=>{stage.pendingShow=resolve;});}
    b.cube=cube;
   }
  };
  this.b=b;return b;
 }
 get saved(){return this.storage.value;}
 get html(){return this.pageOptions?.html||this.boardOptions?.head+' '+this.boardOptions?.foot;}
 async action(name){const on=(this.pageOptions||this.boardOptions).on;assert.ok(on[name],name);return on[name]({textContent:''});}
 async turn(turns,{undo=false,cost=turns.length,half=null}={}){
  const b=this.b,opts=this.boardOptions;
  const desc={turns,cost,undo};
  if(b.locked||!opts.allow(desc))return false;
  const actual=undo&&turns.length?undoRoute(b.history.at(-1).turns):turns;
  if(turns.length){b.cube=C.replay(b.cube,actual);if(undo)b.history.pop();else b.history.push({turns:turns.slice(),cost});}
  await opts.turned({...desc,cube:b.cube,half});
  if(!this.pauseAtTwist&&this.saved.pending==='twist'&&this.html.includes('data-act="continueTwist"'))await continueTwist(this);
  return true;
 }
 async undo(){const a=this.b.history.at(-1);return a?this.turn(undoRoute(a.turns),{undo:true,cost:a.cost}):false;}
}
async function start(l,lang='en'){
 const stage=new FakeStage(),session=game.open(stage);
 assert.match(stage.html,/Level 1/);
 await stage.action('level'+l);stage.lang=lang;
 return {stage,session};
}
const stateRoute=s=>bank.levels[s.level][s.index].route.split(' ').slice(0,depths[s.level]+s.twists);
async function solveOrdinary(stage){
 for(const m of undoRoute(stateRoute(stage.saved)))assert.equal(await stage.turn([m]),true);
}
function safeWrong(stage,preferTwo=false){
 const b=stage.b.cube;
 const candidates=preferTwo?[['U','D'],['R','L2'],['F2','B']]:moves.map(m=>[m]);
 return candidates.find(a=>!isSolved(C.replay(b,a)));
}
async function wrong(stage,n){
 for(let i=0;i<n;i++) assert.equal(await stage.turn(safeWrong(stage)),true);
}
const finishRoute=s=>finishFinder(s);
const surpriseDistance=s=>bank.surprises[s.surpriseIndex].distance??6;
const flush=async()=>{for(let i=0;i<12;i++)await Promise.resolve();};
// Leaving while the new Continue button is in view must not charge the
// extra turn again, advance the clock or let the old screen resume play.
{
 const {stage,session}=await start(0);stage.pauseAtTwist=true;
 await wrong(stage,7);
 assert.match(stage.html,/used your 7 moves/);
 const stale=stage.boardOptions.on.continueTwist;
 const snapshot=structuredClone(stage.saved);
 stage.tick(3000);session.leave();
 const resumed=new FakeStage(stage.storage),next=game.open(resumed);
 await resumed.action('carryOn');
 await flush();
 stale();assert.deepEqual(resumed.saved,snapshot);
 await continueTwist(resumed);next.leave();
}

let cases=0;
// All five levels are available, no timer limit, and a zero-cost regrip
// cannot charge/trigger anything. Each optimal start solves or surprises.
for(let l=0;l<5;l++){
 const {stage,session}=await start(l);
 assert.equal(await stage.turn([]),true);assert.equal(stage.saved.total,0);
 stage.tick(53123);
 await solveOrdinary(stage);
 if(l===4){
  assert.equal(stage.saved.bonus,true);assert.equal(stage.saved.finished,false);
  assert.match(stage.html,new RegExp('Solve in</small><b>'+surpriseDistance(stage.saved)+'</b>'));
  for(const m of finishRoute(stage.saved.cube))assert.equal(await stage.turn([m]),true);
 }
 assert.equal(stage.saved.finished,true);
 assert.equal(stage.saved.total,depths[l]+(l===4?surpriseDistance(stage.saved):0));
 assert.equal(stage.saved.elapsed,53123);
 assert.match(stage.html,/You won!/);session.leave();cases++;
}
// Last allowed move wins, two charged moves per wrong turn and undo, no
// ordinary twist at a solved limit.
{
 const {stage,session}=await start(0);
 for(let i=0;i<2;i++){
  assert.equal(await stage.turn(safeWrong(stage)),true);
  assert.equal(await stage.undo(),true);
 }
 assert.equal(stage.saved.stageMoves,4);
 await solveOrdinary(stage);
 assert.equal(stage.saved.total,7);assert.equal(stage.saved.twists,0);
 assert.match(stage.html,/You won!/);session.leave();cases++;
}
// Two-cost Undo/turn with one left refused, one-cost turn triggers twist;
// neither old history nor programmatic turn can be charged afterwards.
{
 const {stage,session}=await start(1);
 await wrong(stage,3);assert.equal(await stage.turn(safeWrong(stage,true)),true);
 assert.equal(stage.saved.stageMoves,5);
 const prior=structuredClone(stage.saved),before=stage.b.cube;
 assert.equal(await stage.turn(safeWrong(stage,true)),false);
 assert.equal(await stage.undo(),false);
 assert.deepEqual(stage.saved,prior);assert.equal(stage.b.cube,before);
 await wrong(stage,1);
 assert.equal(stage.saved.twists,1);assert.equal(stage.saved.total,6);
 assert.equal(stage.saved.stageMoves,0);assert.equal(stage.saved.cube,bank.levels[1][prior.index].cubes[1]);
 assert.equal(stage.b.history.length,0);assert.equal(await stage.undo(),false);
 assert.equal(stage.events.filter(e=>e[0]==='play').length,1);
 // The turn is all there is to see in an ordinary twist. Only the surprise marks its stickers.
 assert.ok(!stage.events.some(e=>e[0]==='show'&&e[2].length>0));
 await wrong(stage,7);assert.equal(stage.saved.twists,2);assert.equal(stage.saved.total,13);
 assert.match(stage.html,/No more twists/);
 // Spend 4 moves without changing the cube, then exceed the 8-move limit.
 for(let i=0;i<2;i++){await stage.turn(safeWrong(stage));await stage.undo();}
 await solveOrdinary(stage);
 assert.equal(stage.saved.total,23);assert.equal(stage.saved.twists,2);
 assert.equal(stage.saved.finished,true);assert.match(stage.html,/Cube finished!/);
 session.leave();cases++;
}
// One-point Undo itself can use final allowance and cause a twist.
{
 const {stage,session}=await start(1);
 await wrong(stage,5);
 assert.equal(await stage.undo(),true);assert.equal(stage.saved.total,6);
 assert.equal(stage.saved.twists,1);assert.equal(stage.saved.stageMoves,0);
 session.leave();cases++;
}
// A cost-two middle layer and its Undo cost four, but return to start.
{
 const {stage,session}=await start(0);
 const orig=stage.saved.cube;
 assert.equal(await stage.turn(safeWrong(stage,true)),true);
 assert.equal(await stage.undo(),true);
 assert.equal(stage.saved.cube,orig);assert.equal(stage.saved.stageMoves,4);
 session.leave();cases++;
}
// A late Expert solve after the cap still gets its once-only surprise.
{
 const {stage,session}=await start(4);
 await wrong(stage,9);await wrong(stage,10);
 assert.equal(stage.saved.twists,2);
 for(let i=0;i<2;i++){await stage.turn(safeWrong(stage));await stage.undo();}
 await solveOrdinary(stage);
 assert.equal(stage.saved.bonus,true);assert.equal(stage.saved.ordinaryMoves,14);
 assert.equal(stage.saved.stageMoves,0);assert.equal(stage.saved.total,33);
 assert.match(stage.html,/No move limit/);assert.equal(stage.saved.pending,null);
 const surprise=stage.saved.cube;
 const route=finishRoute(surprise);
 await stage.turn([route[0]]);await stage.undo();
 for(const m of route)assert.equal(await stage.turn([m]),true);
 assert.equal(stage.saved.finished,true);assert.equal(stage.saved.total,35+surpriseDistance(stage.saved));
 assert.match(stage.html,/Cube finished!/);assert.equal(stage.saved.twists,2);
 session.leave();cases++;
}
// Save play state and time, resume with the same cube/seed/counters and Undo
// history, even if a regrip occurred. Restart uses same original bank entry.
{
 const {stage,session}=await start(0);
 stage.tick(2354);await stage.turn(safeWrong(stage,true));stage.tick(1200);
 const cube=stage.saved.cube;session.leave();
 const saved=structuredClone(stage.saved),next=new FakeStage(stage.storage),resume=game.open(next);
 assert.match(next.html,/Carry on/);await next.action('carryOn');
 assert.equal(next.saved.cube,cube);assert.equal(next.b.cube,cube);
 assert.equal(next.saved.elapsed,3554);assert.equal(next.saved.index,saved.index);
 assert.equal(await next.undo(),true);assert.equal(next.saved.total,4);
 next.tick(300);await next.action('again');
 assert.equal(next.saved.index,saved.index);assert.equal(next.saved.total,0);
 assert.equal(next.saved.elapsed,0);assert.equal(next.saved.twists,0);
 assert.equal(next.saved.cube,bank.levels[0][saved.index].cubes[0]);
 resume.leave();cases++;
}
// Interrupt each ordinary twist partway through show. Saved destination is
// already atomic; reopening plays from the same start and does not re-charge.
// Finish stale promise *after* reopening, assert it cannot clobber new storage.
{
 let {stage,session}=await start(1);
 for(let twist=1;twist<=2;twist++){
  await wrong(stage,5+twist-1);
  stage.delayNextShow=true;
  const pending=stage.turn(safeWrong(stage));
  assert.equal(stage.saved.twists,twist);assert.equal(stage.saved.pending,'twist');
  assert.ok(stage.b.locked);assert.equal(await stage.turn(['U']),false);
  await flush();const old=stage,oldSession=session;
  oldSession.leave();const snapshot=structuredClone(old.saved);
  stage=new FakeStage(old.storage);session=game.open(stage);await stage.action('carryOn');await flush();
  await continueTwist(stage);assert.equal(stage.saved.pending,null);assert.equal(stage.saved.cube,snapshot.cube);
  assert.equal(stage.saved.total,snapshot.total);assert.equal(stage.saved.twists,twist);
  assert.equal(stage.b.cube,snapshot.cube);assert.equal(stage.b.locked,false);
  const resumed=structuredClone(stage.saved);old.pendingShow();await pending;
  assert.deepEqual(stage.saved,resumed);
 }
 session.leave();cases++;
}
// Interrupt Expert surprise, reload, complete exactly once, then revisit result.
{
 let {stage,session}=await start(4);
 const route=undoRoute(stateRoute(stage.saved));
 for(const m of route.slice(0,-1))await stage.turn([m]);
 stage.delayNextShow=true;const pending=stage.turn([route.at(-1)]);
 assert.equal(stage.saved.pending,'surprise');assert.equal(stage.saved.bonus,true);
 const old=stage;session.leave();const saved=structuredClone(stage.saved);
 stage=new FakeStage(old.storage);session=game.open(stage);await stage.action('carryOn');await flush();
 assert.equal(stage.saved.pending,null);assert.equal(stage.saved.cube,saved.cube);
 assert.equal(stage.saved.total,8);assert.equal(stage.b.cube,saved.cube);
 old.pendingShow();await pending;
 for(const m of finishRoute(stage.saved.cube))await stage.turn([m]);
 assert.equal(stage.saved.finished,true);assert.equal(stage.saved.total,8+surpriseDistance(stage.saved));
 assert.match(stage.html,/You won!/);
 // Clipboard failure is user-readable instead of losing the report.
 await stage.action('copy');assert.match(stage.html,/Select and copy/);
 assert.match(stage.html,new RegExp('Total moves: '+(8+surpriseDistance(stage.saved))));
 session.leave();const last=structuredClone(stage.saved);
 // A finished cube has nothing to carry on with.
 stage=new FakeStage(old.storage);session=game.open(stage);
 assert.match(stage.html,/Level 1/);assert.doesNotMatch(stage.html,/Carry on/);assert.deepEqual(stage.saved,last);
 session.leave();cases++;
}
// Invalid or inconsistent isolated storage is not used, does not crash and
// never gets proactively overwritten just by opening.
{
 const {stage,session}=await start(2);await stage.turn(safeWrong(stage));session.leave();
 const original=structuredClone(stage.saved);
 const corruptions=[
  x=>{x.total++;},x=>{x.cube=solved;},x=>{x.history=[];},x=>{x.index=99;},
  x=>{x.pending='surprise';},x=>{x.twists=2;},x=>{x.elapsed=-1;},x=>{x.version=99;}
 ];
 for(const corrupt of corruptions){
  const value=structuredClone(original);corrupt(value);
  const next=new FakeStage({value}),resume=game.open(next);
  assert.match(next.html,/could not be read/);assert.deepEqual(next.saved,value);
  resume.leave();
 }
 cases++;
}
// Each language renders an actual localized page and board; native review
// remains necessary. All levels and all start/restart callbacks remain usable.
for(const lang of ['cy','es','zh','ja']){
 const stage=new FakeStage({value:null},lang),session=game.open(stage);
 assert.doesNotMatch(stage.html,/Choose level|Solve before the move limit/);
 await stage.action('level0');assert.doesNotMatch(stage.html,/Moves this stage|Solve in /);
 await stage.action('again');assert.equal(stage.saved.stageMoves,0);
 await stage.action('home');assert.equal(stage.closed,true);
 session.leave();cases++;
}


// Half-turn rules added to #67: the free second quarter changes the actual
// cube; Undo of that free quarter is free and the first quarter still costs 1.
{
 const {stage,session}=await start(0);
 const orig=stage.saved.cube;
 const m=moves.filter(m=>m.length===1).find(m=>C.replay(orig,[m,m])!==solved&&C.replay(orig,[m])!==solved);
 assert.equal(await stage.turn([m],{cost:1,half:m}),true);
 const quarter=stage.saved.cube;
 assert.equal(await stage.turn([m],{cost:0}),true);
 assert.equal(stage.saved.total,1);assert.equal(stage.saved.cube,C.replay(orig,[m,m]));
 assert.equal(await stage.undo(),true);assert.equal(stage.saved.total,1);assert.equal(stage.saved.cube,quarter);
 assert.equal(await stage.undo(),true);assert.equal(stage.saved.total,2);assert.equal(stage.saved.cube,orig);
 session.leave();cases++;
}
// Force a certified row with a final half-turn in the solution, spend four
// extra moves, then stop after the first quarter of that winning half.
async function halfAtLimit(){
 const index=bank.levels[0].findIndex(row=>row.route.split(' ')[0].endsWith('2'));
 assert.ok(index>=0);
 context.Math=Object.create(Math);
 context.Math.random=()=> (index+0.25)/40;
 const {stage,session}=await start(0);delete context.Math;
 assert.equal(stage.saved.index,index);
 for(let i=0;i<2;i++){await stage.turn(safeWrong(stage));await stage.undo();}
 const route=undoRoute(stateRoute(stage.saved));
 for(const m of route.slice(0,-1))assert.equal(await stage.turn([m]),true);
 const m=route.at(-1)[0];
 assert.equal(await stage.turn([m],{cost:1,half:m}),true);
 assert.equal(stage.saved.stageMoves,7);assert.equal(stage.saved.twists,0);
 assert.equal(stage.saved.finished,false);assert.equal(stage.saved.pending,null);
 assert.equal(C.replay(stage.saved.cube,[m]),solved);
 return {stage,session,m};
}
// Free winning quarter at limit, including leaving and coming back while
// waiting, must win with no twist or extra charge.
{
 const {stage,session,m}=await halfAtLimit();session.leave();
 const next=new FakeStage(stage.storage),resume=game.open(next);await next.action('carryOn');
 assert.deepEqual(Array.from(next.boardOptions.half),[m]);
 assert.equal(next.saved.stageMoves,7);
 assert.equal(await next.turn([m],{cost:0}),true);
 assert.equal(next.saved.finished,true);assert.equal(next.saved.total,7);assert.equal(next.saved.twists,0);
 assert.match(next.html,/You won!/);resume.leave();cases++;
}
// If a different charged action is attempted instead, refuse it and twist.
{
 const {stage,session}=await halfAtLimit();
 assert.equal(await stage.turn(safeWrong(stage)),false);await flush();await continueTwist(stage);
 assert.equal(stage.saved.twists,1);assert.equal(stage.saved.total,7);
 assert.equal(stage.saved.stageMoves,0);assert.equal(stage.b.cube,stage.saved.cube);
 session.leave();cases++;
}
// Free second quarter of a middle layer charges 0 and changes both sides;
// undo of the free batch is free and undo of the first batch costs 2.
{
 const {stage,session}=await start(0);
 const orig=stage.saved.cube;
 const m=[['U','D'],['R','L'],['F','B']].find(a=>C.replay(orig,a)!==solved&&C.replay(orig,[...a,...a])!==solved);
 await stage.turn(m,{cost:2,half:m});
 const middle=stage.saved.cube;
 await stage.turn(m,{cost:0});
 assert.equal(stage.saved.total,2);
 assert.equal(stage.saved.cube,C.replay(orig,[...m,...m]));
 await stage.undo();assert.equal(stage.saved.total,2);assert.equal(stage.saved.cube,middle);
 await stage.undo();assert.equal(stage.saved.total,4);assert.equal(stage.saved.cube,orig);
 session.leave();cases++;
}
console.log('Passed',cases,'rule/session scenarios.');

// Backup and restore (#100).
{
 const join=(a,b)=>game.join(a,b,small?'2x2':'3x3'),plain=v=>JSON.parse(JSON.stringify(v));
 const check=(result,want)=>assert.deepEqual(plain(result),plain(want));
 const {stage,session}=await start(0);
 await stage.turn(['U'],{cost:1,half:['U']});
 const local=structuredClone(stage.saved);session.leave();
 const other=await start(1),file=structuredClone(other.stage.saved);
 await solveOrdinary(other.stage);
 const finished=structuredClone(other.stage.saved);other.session.leave();
 assert.ok(finished.finished||finished.done);
 const broken={...local,cube:'?'};
 assert.equal(join(),null);assert.equal(game.join(local,null,small?'3x3':'2x2'),null);assert.equal(join(broken,{version:0}),null);
 check(join(broken,file),file);check(join(undefined,local),local);
 check(join(local,broken),local);check(join(local,file),local);
 check(join(finished,local),local);check(join(finished),finished);
 check(join(join(local,file),file),local);
 const out=join({...local,extra:'discard'});
 check(out,local);out.history[0].turns[0]='bad';
 assert.notEqual(local.history[0].turns[0],'bad');
 assert.equal(join(out),null);
}
console.log('Backup validation, conflict, isolation and repeated restore passed.');

if(small){
 const {stage,session}=await start(1);const stale=stage.boardOptions.turned;const before=structuredClone(stage.saved);
 const other=new FakeStage({value:null});other.puzzle='3x3';const next=game.open(other);await other.action('level0');
 assert.equal(other.saved.cube.length,54);assert.equal(stage.saved.cube.length,24);
 await stale({turns:['R'],cost:1,undo:false,cube:C.replay(before.cube,['R'])});assert.deepEqual(stage.saved,before);
 assert.equal(game.join(stage.saved,other.saved,'2x2').cube.length,24);assert.equal(game.join(stage.saved,other.saved,'3x3').cube.length,54);
 session.leave();next.leave();console.log('Cross-size records and stale callbacks isolated.');
}

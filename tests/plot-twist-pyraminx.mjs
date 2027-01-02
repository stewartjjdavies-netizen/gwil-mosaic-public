import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {solved,moves,apply,inverse} from '../pyraminx/model.mjs';
import {inspect,exactSolve} from '../pyraminx/solver.mjs';
const base=new URL('../',import.meta.url),read=p=>fs.readFileSync(new URL(p,base),'utf8'),context=vm.createContext({console});
for(const p of ['cube-check.js','games/pocket-model.js','games/unfolded-pyraminx-model.js','games/plot-twist-bank.js','games/plot-twist-two-bank.js','games/plot-twist-pyraminx-bank.js'])vm.runInContext(read(p),context);
const C={solved,replay:apply},depths=[3,4,5,6,8],bank=context.PlotTwistPyraminxBank;
const isSolved=s=>s===solved,undoRoute=route=>route.slice().reverse().map(inverse),finishFinder=s=>exactSolve(s).moves;
let game;context.CubeGames={add:g=>{assert.equal(g.id,'plotTwist');game=g;}};vm.runInContext(read('games/plot-twist.js'),context);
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
  this.storage=storage;this.lang=lang;this.puzzle='pyraminx';this.events=[];this.ms=0;this.running=false;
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
  if(this.saved.pending==='twist'&&this.html.includes('data-act="continueTwist"'))await continueTwist(this);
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
 const candidates=moves.map(m=>[m]);
 return candidates.find(a=>!isSolved(C.replay(b,a)));
}
async function wrong(stage,n){
 for(let i=0;i<n;i++) assert.equal(await stage.turn(safeWrong(stage)),true);
}
const finishRoute=s=>finishFinder(s);
const surpriseDistance=s=>bank.surprises[s.surpriseIndex].distance??6;
const flush=async()=>{for(let i=0;i<12;i++)await Promise.resolve();};
let cases=0;

// Optimal starts, including all 15 exact legal surprise choices.
for(let l=0;l<5;l++){
 const {stage,session}=await start(l);assert.equal(await stage.turn([]),false);
 assert.equal(await stage.turn(['U','L']),false);assert.equal(await stage.turn(['U'],{cost:0}),false);
 stage.tick(53123);await solveOrdinary(stage);
 if(l===4){
  assert.equal(stage.saved.bonus,true);assert.equal(stage.saved.finished,false);
  assert.match(stage.html,/Solve in<\/small><b>8<\/b>/);
  assert.deepEqual(stage.events.at(-1)[2],[...bank.surprises[stage.saved.surpriseIndex].mark]);
  for(const m of finishRoute(stage.saved.cube))assert.equal(await stage.turn([m]),true);
 }
 assert.equal(stage.saved.finished,true);assert.equal(stage.saved.total,depths[l]+(l===4?8:0));
 assert.equal(stage.saved.elapsed,53123);assert.match(stage.html,/You won!/);session.leave();cases++;
}
// Exactly on budget, using wrong move + Undo, is a win.
{
 const {stage,session}=await start(0);
 for(let i=0;i<2;i++){await stage.turn(safeWrong(stage));await stage.undo();}
 await solveOrdinary(stage);assert.equal(stage.saved.total,7);assert.equal(stage.saved.twists,0);assert.match(stage.html,/You won!/);session.leave();cases++;
}
// The host reports a half field for last Pyraminx turn, but there is no free
// second quarter: the twist happens immediately, regardless of last-turn field.
for(let l=0;l<5;l++){
 const {stage,session}=await start(l);const limit=[7,6,7,8,9][l],row=bank.levels[l][stage.saved.index];
 for(let i=0;i<limit;i++){const m=safeWrong(stage)[0];assert.ok(await stage.turn([m],{half:m}));}
 assert.equal(stage.saved.twists,1);assert.equal(stage.saved.stageMoves,0);assert.equal(stage.saved.total,limit);assert.equal(stage.saved.cube,row.cubes[1]);
 await wrong(stage,limit+1);assert.equal(stage.saved.twists,2);assert.equal(stage.saved.total,2*limit+1);assert.equal(stage.saved.cube,row.cubes[2]);
 await solveOrdinary(stage);if(l===4){assert.ok(stage.saved.bonus);for(const m of finishRoute(stage.saved.cube))await stage.turn([m]);}
 assert.equal(stage.saved.finished,true);session.leave();cases++;
}
// Interrupted twist/surprise, save before animation, stale callback after reopening.
for(const kind of ['twist','surprise']){
 const {stage,session}=await start(kind==='twist'?1:4);
 const route=kind==='twist'?Array(6).fill(null):undoRoute(stateRoute(stage.saved));
 for(const m of route.slice(0,-1))await stage.turn(m?[m]:safeWrong(stage));
 stage.delayNextShow=true;const task=stage.turn(route.at(-1)?[route.at(-1)]:safeWrong(stage));
 await flush();assert.equal(stage.saved.pending,kind);assert.ok(stage.b.locked);
 const snapshot=structuredClone(stage.saved);session.leave();
 const next=new FakeStage(stage.storage),resume=game.open(next);await next.action('carryOn');await flush();
 if(kind==='twist')await continueTwist(next);
 assert.equal(next.saved.pending,null);assert.equal(next.saved.cube,snapshot.cube);assert.equal(next.saved.total,snapshot.total);
 const after=structuredClone(next.saved);stage.pendingShow();await task;await flush();assert.deepEqual(next.saved,after);
 resume.leave();cases++;
}
// Preserve the newer local/backup run when a stale board turns, or leaves.
{
 const {stage,session}=await start(1);stage.tick(4321);await stage.turn(safeWrong(stage));
 const newer={...structuredClone(stage.saved),elapsed:101010};stage.storage.value=newer;
 assert.equal(await stage.turn(safeWrong(stage)),false);assert.match(stage.html,/Progress changed in another tab/);assert.deepEqual(stage.saved,newer);
 await stage.action('reload');await stage.action('carryOn');assert.equal(stage.saved.elapsed,101010);
 const restored={...structuredClone(stage.saved),elapsed:202020};stage.storage.value=restored;session.leave();assert.deepEqual(stage.saved,restored);cases++;
}
// Backup validity, malformed history, mixed-size rejection, repeated restore.
{
 const {stage,session}=await start(3);await stage.turn(safeWrong(stage));session.leave();
 const state=structuredClone(stage.saved),join=(a,b)=>JSON.parse(JSON.stringify(game.join(a,b,'pyraminx')));
 assert.deepEqual(join(null,state),state);assert.deepEqual(join(state,state),state);assert.equal(join(null,{...state,cube:solved}),null);
 assert.equal(join(null,{...state,history:[{turns:['D'],cost:1}]}),null);assert.equal(join(null,{...state,history:[{turns:['U'],cost:0}]}),null);
 assert.equal(game.join(null,state,'3x3'),null);assert.equal(game.join(null,state,'2x2'),null);
 const next=new FakeStage({value:join(state,state)}),resume=game.open(next);await next.action('carryOn');
 assert.equal(next.b.cube,state.cube);assert.ok(await next.undo());resume.leave();cases++;
}
for(const lang of ['cy','es','zh','ja']){
 const stage=new FakeStage({value:null},lang),g=game.open(stage);assert.doesNotMatch(stage.html,/Solve the Pyraminx before/);await stage.action('level0');g.leave();cases++;
}
console.log(cases,'Pyraminx Plot Twist scenarios passed, including exact cap, no free half-turn, both interrupted changes, stale-tab and mixed backup.');

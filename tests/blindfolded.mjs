import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const base=new URL('../',import.meta.url),load=f=>fs.readFileSync(new URL(f,base),'utf8');
const ctx=vm.createContext({console,crypto:{randomUUID:()=>String(++ids)},CubeGames:{add:g=>game=g}});
let game,ids=0;
for(const f of ['cube-check.js','games/pocket-model.js','games/unfolded-pyraminx-model.js','games/memory-cube-bank.js','games/memory-cube-two-bank.js','games/memory-cube-pyraminx-bank.js','games/memory-cube.js','games/blindfolded.js'])vm.runInContext(load(f),ctx);
const copy=x=>JSON.parse(JSON.stringify(x)),inv=m=>m.endsWith('2')?m:m.endsWith("'")?m[0]:m+"'";
for(const [puzzle,model,bank] of [['3x3',ctx.CubeCheck,ctx.MemoryCubeBank],['2x2',ctx.CubeGameTwo,ctx.MemoryCubeTwoBank],['pyraminx',ctx.UnfoldedPyraminxModel,ctx.MemoryCubePyraminxBank]]){
 let saved=null,opts,kind,locked,ms=0,running=false,session,refuse=false;
 const stage={puzzle,lang:'en',load:()=>saved,save:s=>{if(refuse)return false;saved=copy(s);return true;},leave(){},time:{start(){running=true},stop(){running=false},get ms(){return ms}},
  page(o){kind='page';opts=o;},board(o){kind='board';opts=o;locked=o.locked;return {lock:v=>locked=v,look:v=>locked=v,head:v=>opts.head=v,foot:v=>opts.foot=v}}};
 const open=()=>session=game.open(stage);
 const turn=(turns,undo=false,cost=1,half=null)=>{
  const a={turns,cost,undo,half,cube:model.replay(saved.cube,turns)};
  assert.equal(opts.allow(a),true);opts.turned(a);
 };
 for(let level=0;level<5;level++){
  saved=null;open();assert.equal(kind,'page');opts.on['level'+level]();
  assert.equal(kind,'board');assert.equal(locked,true);assert.equal(saved.phase,'study');
  assert.equal(opts.hideAll(),false);assert.equal(running,false);
  assert.equal(opts.allow({turns:[saved.route[0]],cost:1,undo:false}),false);
  const start=saved.cube,study=copy(saved),route=saved.route.slice();
  assert.equal(model.replay(model.solved,route),start);
  if(level<4)assert.ok(bank.levels[level+1].some(x=>x.cube===start&&x.route===route.join(' ')));
  else assert.equal(route.length,puzzle==='3x3'?25:puzzle==='2x2'?15:12);
  // Ready must be irreversible; no colours or turns during a failed durable write.
  refuse=true;opts.on.ready();assert.equal(saved.phase,'study');assert.equal(locked,true);refuse=false;
  opts.on.ready();assert.equal(saved.phase,'solve');assert.equal(saved.cube,start);assert.equal(opts.hideAll(),true);assert.equal(locked,false);assert.equal(running,true);
  assert.equal(game.join(copy(saved),study,puzzle).phase,'solve');assert.equal(game.join(study,copy(saved),puzzle).phase,'solve');
  // First take one move away, then undo it. A resumed board is still masked.
  const wrong=route.at(-1);
  turn([wrong]);assert.equal(saved.moves,1);if(saved.phase==='done'){session.leave();continue;}
  turn([inv(wrong)],true);assert.equal(saved.cube,start);assert.equal(saved.moves,0);
  ms+=1350;session.leave();assert.equal(running,false);open();assert.equal(kind,'page');opts.on.resume();
  assert.equal(opts.hideAll(),true);assert.equal(locked,false);assert.equal(saved.elapsed,1350);
  const oldCallback=opts.on.ready;oldCallback();assert.equal(saved.phase,'solve');
  for(const m of route.slice().reverse().map(inv)){if(saved.phase==='done')break;turn([m]);}
  assert.equal(saved.phase,'done');assert.equal(locked,true);assert.equal(opts.hideAll(),false);assert.equal(running,false);assert.match(opts.head,/Solved blindfolded/);
  assert.equal(game.join(study,saved,puzzle).phase,'done');
  assert.equal(game.join({...saved,cube:'bogus'},null,puzzle),null);
  if(level<4){assert.match(opts.foot,/Next level/);opts.on.next();assert.equal(saved.level,level+1);assert.equal(saved.phase,'study');assert.equal(locked,true);}
  else assert.doesNotMatch(opts.foot,/Next level/);
  session.leave();
 }
 console.log(puzzle+': five levels, exact bank selection, locked study, failed save, hidden solve, undo, resume, win and backup checks passed');
}
const q=load('quest.js'),mini=vm.createContext({});
// Full concealment must preserve blanks used to recognise a 2×2; it must not call gameFrame.
vm.runInContext(q.slice(q.indexOf('function gameDisplay(state)'),q.indexOf('// One tap, as turns of the sides'))+';this.render=gameDisplay;',mini);
mini.gameRun={o:{hideAll:()=>true}};assert.deepEqual(Array.from(mini.render(['W','R','','G'])),['?','?','','?']);
assert.ok(q.includes("if(!run.showing&&o.hideAll?.())return '?'.repeat(state.length)"));
assert.ok(q.includes("if(o.hideAll)view.show(seen(run.state()))"));
console.log('Shared cube and Pyraminx mask checks passed');

// Real mode: an exact 2–5-turn scramble, a concealed clock and self-report.
// Simulated time and pointer events also exercise a held finger and retry.
{
 let wall=1800000000000,seq=0;const timers=new Map(),events=new Map();
 ctx.Date={now:()=>wall};
 ctx.setTimeout=(fn,ms)=>{const id=++seq;timers.set(id,{fn,at:wall+ms});return id;};
 ctx.clearTimeout=id=>timers.delete(id);
 ctx.document={
  addEventListener(n,f){if(!events.has(n))events.set(n,new Set());events.get(n).add(f);},
  removeEventListener(n,f){events.get(n)?.delete(f);},querySelector(){return null;}
 };
 const fire=(type,more={})=>{const e={type,...more,preventDefault(){this.prevented=true;},stopImmediatePropagation(){this.stopped=true;}};for(const f of [...events.get(type)||[]])f(e);return e;};
 const advance=ms=>{const end=wall+ms;while(true){const next=[...timers].filter(([,t])=>t.at<=end).sort((a,b)=>a[1].at-b[1].at)[0];if(!next)break;timers.delete(next[0]);wall=Math.max(wall,next[1].at);next[1].fn();}wall=end;};
 for(const [puzzle,model,bank] of [['3x3',ctx.CubeCheck,ctx.MemoryCubeBank],['2x2',ctx.CubeGameTwo,ctx.MemoryCubeTwoBank],['pyraminx',ctx.UnfoldedPyraminxModel,ctx.MemoryCubePyraminxBank]]){
  let saved=null,opts,kind,refuse=false;
  const stage={puzzle,lang:'en',load:()=>saved,save:s=>{if(refuse)return false;saved=copy(s);return true;},leave(){},time:{start(){},stop(){},ms:0},
   page(o){kind='page';opts=o;},board(o){kind='board';opts=o;return {lock(){},look(){},head(){},foot(){}};}};
  let session=game.open(stage);opts.on.level0();opts.on.back();const screen=copy(saved);
  opts.on.modereal();assert.doesNotMatch(opts.html,/data-act="level4"/);
  for(let level=0;level<4;level++){
   opts.on['level'+level]();const r=()=>saved.realMode.run,route=bank.levels[level+1][r().index].route.split(' ');
   assert.equal(route.length,level+2);assert.notEqual(model.replay(model.solved,route),model.solved);assert.match(opts.html,/gameTurns/);
   const setup=copy(saved);
   opts.on.start();assert.equal(r().phase,'solve');assert.doesNotMatch(opts.html,/gameTurns|<canvas|data-act="yes"/);
   assert.equal(game.join(setup,saved,puzzle).realMode.run.phase,'solve');
   advance(1700);const press=fire('pointerdown',{pointerId:9});assert.ok(press.prevented&&press.stopped);
   assert.equal(r().phase,'confirm');assert.equal(r().elapsed,1700);
   advance(800);assert.doesNotMatch(opts.html,/data-act="yes"/,'hold does not reveal answers');
   fire('pointerup',{pointerId:9});assert.ok(fire('click').prevented);advance(450);assert.match(opts.html,/Is your puzzle solved/);
   opts.on[level%2?'no':'yes']();assert.equal(r().phase,'done');assert.equal(r().solved,level%2===0);assert.equal(r().moves,undefined);
   assert.equal(saved.realMode.results[level].elapsed,1700);assert.equal(saved.realMode.results[level].moves,undefined);
   assert.equal(game.join(setup,saved,puzzle).realMode.run.phase,'done');assert.equal(game.join(saved,setup,puzzle).realMode.run.phase,'done');
   assert.deepEqual(Object.fromEntries(Object.entries(saved).filter(([k])=>k!=='realMode')),screen);
   opts.on.levels();
  }
  opts.on.level0();opts.on.start();advance(1000);
  session.leave();assert.equal(events.get('pointerdown')?.size,0);assert.equal(timers.size,0);
  session=game.open(stage);opts.on.modereal();opts.on.level0();assert.equal(saved.realMode.run.phase,'solve');assert.doesNotMatch(opts.html,/gameTurns/);
  advance(1500);refuse=true;opts.on.stop();advance(450);assert.match(opts.html,/Try saving again/);
  refuse=false;opts.on.retry();assert.equal(saved.realMode.run.elapsed,2500);assert.equal(saved.realMode.run.phase,'confirm');opts.on.yes();
  const final=copy(saved);session.leave();assert.equal(timers.size,0);
  assert.deepEqual(copy(game.join(null,final,puzzle)).realMode,final.realMode);
  assert.deepEqual(copy(game.join(screen,{realMode:final.realMode},puzzle)).realMode,final.realMode);
  console.log(puzzle+': four real levels, exact scramble, stop anywhere and held finger, reports, failed save retry, reload and separate backup passed');
 }
}

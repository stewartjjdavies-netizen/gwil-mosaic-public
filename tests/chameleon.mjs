import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const base=new URL('../',import.meta.url);
const read=p=>fs.readFileSync(new URL(p,base),'utf8');
const ctx=vm.createContext({console});
vm.runInContext(read('cube-check.js'),ctx);
vm.runInContext(read('games/chameleon-bank.js'),ctx);
const C=ctx.CubeCheck,bank=ctx.ChameleonBank,F='URFDLB',solved=C.solved;
const moves=[...F].flatMap(f=>[f,f+'2',f+"'"]);
const inverse=m=>m.endsWith('2')?m:m.endsWith("'")?m[0]:m+"'";
const undo=a=>Array.from(a).reverse().map(inverse);
const depths=[4,5,6];
// Exhaustive 3-turn ball, then at most two from each candidate. For exact
// six, rule out <=5 by meeting in the middle; known route proves upper bound.
const dist=new Map([[solved,0]]);let q=[solved];
for(let d=1;d<=3;d++){
 const next=[];
 for(const s of q)for(const m of moves){const v=C.replay(s,[m]);if(!dist.has(v)){dist.set(v,d);next.push(v);}}
 assert.equal(next.length,[0,18,243,3240][d]);q=next;
}
assert.equal(dist.size,3502);
function within(s,bound){
 if(bound<=3)return (dist.get(s)??Infinity)<=bound;
 if(dist.has(s))return true;
 let q=[s],seen=new Set(q);
 for(let d=1;d<=bound-3;d++){
  const next=[];
  for(const v of q)for(const m of moves){
   const n=C.replay(v,[m]);if(dist.has(n))return true;
   if(!seen.has(n)){seen.add(n);next.push(n);}
  }
  q=next;
 }
 return false;
}
assert.equal(bank.levels.length,3);
let proven=0;
for(let l=0;l<3;l++){
 const rows=bank.levels[l],seen=new Set();
 assert.equal(rows.length,40);
 for(const row of rows){
  const route=row.route.split(' ');
  assert.equal(route.length,depths[l]);assert.ok(C.check(row.cube).ok);
  assert.equal(C.replay(solved,route),row.cube);
  assert.equal(C.replay(row.cube,undo(route)),solved);
  assert.ok(!within(row.cube,depths[l]-1),'not optimal: '+row.route);
  assert.ok(!seen.has(row.cube));seen.add(row.cube);proven++;
 }
}
console.log('Proved',proven,'exact starting positions.');
let game;
ctx.CubeGames={add:g=>{assert.equal(g.id,'chameleon');game=g;}};
vm.runInContext(read('games/chameleon.js'),ctx);
const identity=()=>Object.fromEntries([...F].map(f=>[f,f]));
const equal=(a,b)=>assert.deepEqual(structuredClone(a),structuredClone(b));
const palette={U:'custom white',R:'custom red',F:'custom green',D:'custom yellow',L:'custom orange',B:'custom blue'};
class Stage{
 constructor(storage={value:null},lang='en',supported=true){
  this.storage=storage;this.lang=lang;this.supported=supported;this.ms=0;this.running=false;this.closed=false;
  this.time={start:()=>{assert.ok(!this.running);this.running=true;},stop:()=>{assert.ok(this.running);this.running=false;}};
  Object.defineProperty(this.time,'ms',{get:()=>this.ms});
  this.colourChanges=[];
 }
 tick(ms){if(this.running)this.ms+=ms;}
 save(s){this.storage.value=structuredClone(s);}
 load(){return structuredClone(this.storage.value);}
 leave(){this.closed=true;}
 get state(){return this.storage.value;}
 get html(){return this.pageOptions?.html||this.boardOptions.head+' '+this.boardOptions.foot;}
 page(o){this.pageOptions=o;this.boardOptions=null;}
 board(o){
  this.pageOptions=null;this.boardOptions=o;
  const stage=this,b={cube:o.cube,locked:false,history:structuredClone(o.undoHistory||[]),map:structuredClone(o.colourMap),
   lock:v=>{b.locked=v;},head:h=>{o.head=h;},foot:f=>{o.foot=f;},
   get display(){return [...b.cube].map(f=>palette[b.map[f]]);},
   get symbols(){return [...b.cube].map(f=>b.map[f]);},
   get labels(){return [...F];}
  };
  if(this.supported)b.colours=(map,options)=>{
   if(options?.animate)stage.animated=(stage.animated||0)+1;
   assert.equal(Object.keys(map).length,6);assert.equal(new Set(Object.values(map)).size,6);
   assert.ok([...F].every(f=>F.includes(map[f])));
   const before=b.cube;b.map=structuredClone(map);
   stage.colourChanges.push(b.map);assert.equal(b.cube,before);assert.ok(C.check(before).ok);
  };
  this.b=b;return b;
 }
 async action(k){const o=this.pageOptions||this.boardOptions;assert.ok(o.on[k]);await o.on[k]({textContent:''});}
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
async function start(level,lang='en',supported=true){
 const stage=new Stage({value:null},lang,supported),session=game.open(stage);
 assert.match(stage.html,/gameRow/);assert.doesNotMatch(stage.html,/data-act="home"/);await stage.action('level'+level);assert.match(stage.html,/gameNumbers|not available/);return {stage,session};
}
const route=s=>undo(bank.levels[s.level][s.index].route.split(' '));
function wrong(s,double=false){
 const opts=double?[['U','D'],['R','L'],['F','B']]:moves.map(m=>[m]);
 return opts.find(a=>C.replay(s.b.cube,a)!==solved);
}
function assertDisplay(stage){
 const s=stage.state,b=stage.b;assert.equal(b.cube,s.cube);
 assert.ok(C.check(s.cube).ok);equal(b.map,s.map);
 assert.equal(b.display.length,54);
 // Includes hidden sides and centres; actual palette is user's, symbols
 // follow palette entries, physical face letters never change.
 for(let i=0;i<54;i++){assert.equal(b.display[i],palette[s.map[s.cube[i]]]);assert.equal(b.symbols[i],s.map[s.cube[i]]);}
 equal(b.labels,[...F]);
 assert.deepEqual([...F].map((_,i)=>b.cube[i*9+4]),[...F]);
}
let cases=0;
// All levels, exact optimal solves, first colour change before finish, no
// extra swap at completion and no mutation after display update.
for(let l=0;l<3;l++){
 const {stage,session}=await start(l);
 assertDisplay(stage);stage.tick(12345);
 const solution=route(stage.state);
 for(const m of solution.slice(0,-1)){assert.ok(stage.turn([m]));assertDisplay(stage);}
 assert.ok(stage.state.swaps>0);
 const before=stage.state.map,count=stage.state.swaps,cube=stage.state.cube;
 assert.equal(stage.turn([solution.at(-1)]),true);
 assert.equal(C.replay(cube,[solution.at(-1)]),solved);assert.equal(stage.state.cube,solved);
 assert.equal(stage.state.finished,true);equal(stage.state.map,before);assert.equal(stage.state.swaps,count);
 assert.equal(stage.state.total,depths[l]);assert.equal(stage.state.elapsed,12345);
 assert.match(stage.html,/Cube solved!/);session.leave();cases++;
}
// Level 1 exactly every three charged moves, no free turn or regrip event.
// Undo rolls back the previous palette, cadence and canonical position.
{
 const {stage,session}=await start(0);
 for(let i=0;i<2;i++){stage.turn(wrong(stage));equal(stage.state.map,identity());}
 const before=structuredClone(stage.state);
 stage.turn(wrong(stage));assert.equal(stage.state.swaps,1);assert.equal(stage.animated,1);assert.match(stage.html,/aria-label="White ↔ Yellow"/);
 equal(stage.state.map,{...identity(),U:'D',D:'U'});assertDisplay(stage);
 assert.ok(stage.turn([],{cost:0}));assert.equal(stage.state.swaps,1);
 assert.ok(stage.undo());assert.equal(stage.state.cube,before.cube);
 equal(stage.state.map,before.map);assert.equal(stage.state.swaps,0);
 assert.equal(stage.state.total,4);
 stage.turn(wrong(stage));assert.equal(stage.state.swaps,1);
 assertDisplay(stage);session.leave();cases++;
}
// Level 2 opposite pairs cycle; two-point slice can cross two boundaries.
// Zero cost second quarter changes cube without palette event. Free Undo
// rolls back cube while leaving mapping unchanged; paid Undo restores both.
{
 const {stage,session}=await start(1);
 const original=stage.state.cube;
 const a=wrong(stage,true);
 stage.turn(a,{cost:2,half:a});
 equal(stage.state.map,{...identity(),U:'D',D:'U',R:'L',L:'R'});
 const before=structuredClone(stage.state);
 stage.turn(a,{cost:0});assert.equal(stage.state.swaps,2);
 equal(stage.state.map,before.map);assertDisplay(stage);
 assert.ok(stage.undo());assert.equal(stage.state.total,2);assert.equal(stage.state.cube,before.cube);
 assert.ok(stage.undo());assert.equal(stage.state.total,4);assert.equal(stage.state.cube,original);
 equal(stage.state.map,identity());assert.equal(stage.state.swaps,0);assertDisplay(stage);
 session.leave();cases++;
}
// Independent reference permutation: read actual announced pair from current
// heading and exchange those displayed palette values, check every event
// over multiple cycles and verify no consecutive duplicate pair. (Expert
// result uses deterministic seed and does not depend on a timer or reload.)
{
 const {stage,session}=await start(2);
 let expected=identity(),last='';
 const names={White:'U',Red:'R',Green:'F',Yellow:'D',Orange:'L',Blue:'B'};
 for(let n=0;n<76;n++){
  const before=stage.state.cube,a=wrong(stage);
  assert.equal(stage.turn(a),true);assert.equal(stage.state.cube,C.replay(before,a));
  const m=stage.html.match(/Last swap: (\w+) ↔ (\w+)/);assert.ok(m);
  const pair=names[m[1]]+names[m[2]];assert.notEqual(pair,last);last=pair;
  for(const f of F){if(expected[f]===pair[0])expected[f]=pair[1];else if(expected[f]===pair[1])expected[f]=pair[0];}
  equal(stage.state.map,expected);assertDisplay(stage);
 }
 assert.equal(stage.state.swaps,76);assert.match(stage.html,/Next swap in 1 move\b/);assert.doesNotMatch(stage.html,/Next swap in 1 moves/);
 const saved=structuredClone(stage.state);session.leave();
 const next=new Stage(stage.storage),resumed=game.open(next);
 equal(next.state,saved);assert.match(next.html,/Carry on/);await next.action('carry');assertDisplay(next);
 const a=wrong(next);next.turn(a);const upcoming=structuredClone(next.state);
 assert.ok(next.undo());equal(next.state.map,saved.map);assert.equal(next.state.cube,saved.cube);
 next.turn(a);equal(next.state.map,upcoming.map);assert.equal(next.state.swaps,upcoming.swaps);
 resumed.leave();cases++;
}
// Resume time, Undo history, seed, palette and a zero-cost half continuation.
// Start again repeats exact original seed, zero counts, identity palette.
{
 const {stage,session}=await start(1);
 stage.tick(2000);const a=wrong(stage);stage.turn(a,{cost:1,half:a[0]});
 stage.tick(1350);session.leave();const saved=structuredClone(stage.state);
 assert.equal(saved.elapsed,3350);
 const next=new Stage(stage.storage),resume=game.open(next);
 equal(next.state,saved);assert.match(next.html,/Carry on/);await next.action('carry');equal(next.boardOptions.half,[a[0]]);assertDisplay(next);
 next.turn(a,{cost:0});assert.equal(next.state.swaps,saved.swaps);assert.equal(next.state.total,saved.total);
 await next.action('restart');
 assert.equal(next.state.index,saved.index);assert.equal(next.state.seed,saved.seed);
 assert.equal(next.state.total,0);assert.equal(next.state.elapsed,0);assert.equal(next.state.swaps,0);equal(next.state.map,identity());
 assertDisplay(next);resume.leave();cases++;
}
// Missing host rendering capability fails closed instead of remapping the
// canonical cube or falsely offering an ordinary solve.
{
 const {stage,session}=await start(0,'en',false);
 assert.match(stage.html,/not available/);assert.equal(stage.state.cube,bank.levels[0][stage.state.index].cube);
 assert.equal(stage.state.total,0);assert.ok(stage.b.locked);session.leave();cases++;
}
// Save corruption: hidden face, centre symbols, mapping, counts, seed or
// illegal history all fail validation, without rewriting the saved entry.
{
 const {stage,session}=await start(1);stage.turn(wrong(stage));session.leave();
 for(const corrupt of [
  s=>{s.map.U=s.map.R;},s=>{s.map=identity();},s=>{s.cube=s.cube.slice(0,53)+'?';},
  s=>{s.swaps++;},s=>{s.total++;},s=>{s.seed=0;},s=>{s.history[0].turns=['x'];},s=>{s.elapsed=-1;}
 ]){
  const value=structuredClone(stage.state);corrupt(value);
  const next=new Stage({value}),resume=game.open(next);
  assert.match(next.html,/could not be read/);equal(next.state,value);resume.leave();
 }
 cases++;
}
// Reopening completed game is still a result, with no tester controls,
// Play again chooses another bank entry; back to levels / Carry on preserves.
{
 const {stage,session}=await start(0);
 for(const m of route(stage.state))stage.turn([m]);
 const old=structuredClone(stage.state);session.leave();
 const next=new Stage(stage.storage),resume=game.open(next);
 assert.match(next.html,/Cube solved!/);equal(next.state,old);
 assert.doesNotMatch(next.html,/data-act="(?:copy|levels|home)"|Copy test result|textarea/);
 assert.deepEqual(Object.keys(next.pageOptions.on).sort(),['again','back']);

 await next.action('again');assert.notEqual(next.state.index,old.index);
 next.turn(wrong(next));const mid=structuredClone(next.state);
 await next.action('back');await next.action('carry');equal(next.state,mid);assertDisplay(next);
 resume.leave();cases++;
}
for(const lang of ['cy','es','zh','ja']){
 const {stage,session}=await start(0,lang);
 assert.doesNotMatch(stage.html,/Next swap in|Moves:/);assertDisplay(stage);
 await stage.action('home');assert.equal(stage.closed,true);session.leave();cases++;
}
assert.ok(game.tint.page);console.log('Passed',cases,'Chameleon rule/session scenarios.');

// Backup and restore (#100).
{
 const {join}=game,plain=v=>JSON.parse(JSON.stringify(v));
 const check=(result,want)=>assert.deepEqual(plain(result),plain(want));
 const {stage,session}=await start(0);
 for(let i=0;i<3;i++)stage.turn(wrong(stage));
 const local=structuredClone(stage.state);session.leave();
 assert.ok(local.swaps>0);
 const other=await start(1),file=structuredClone(other.stage.state);
 for(const m of route(file))other.stage.turn([m]);
 const finished=structuredClone(other.stage.state);other.session.leave();
 assert.ok(finished.finished||finished.done);
 const broken={...local,cube:'?'};
 assert.equal(join(),null);assert.equal(join(broken,{version:0}),null);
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

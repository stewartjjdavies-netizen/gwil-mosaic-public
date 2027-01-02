import assert from 'node:assert/strict';
import fs from 'node:fs';import vm from 'node:vm';
import {moves,solved,apply,inverse as inv,permutation} from '../pyraminx/model.mjs';
import {exactSolve} from '../pyraminx/solver.mjs';
const dir=new URL('../',import.meta.url),read=p=>fs.readFileSync(new URL(p,dir),'utf8');let game;
const ctx={CubeGames:{add:g=>game=g},Math:Object.create(Math)};ctx.Math.random=()=>0;
for(const p of ['cube-check.js','games/blind-spot-math.js','games/blind-spot-bank.js','games/pocket-model.js','games/blind-spot-two-math.js','games/blind-spot-two-bank.js','games/unfolded-pyraminx-model.js','games/blind-spot-pyraminx-math.js','games/blind-spot-pyraminx-bank.js','games/blind-spot.js'])vm.runInNewContext(read(p),ctx);
const C={solved,replay:apply},M=ctx.BlindSpotPyraminxMath,B=ctx.BlindSpotPyraminxBank,clone=x=>JSON.parse(JSON.stringify(x)),isSolved=c=>c===solved;
function stage(saved=null,lang='en',fail=false){
 let data=clone(saved),ms=0,board=null,page=null,history=[],dead=false,running=false;
 const o={masking:true,puzzle:'pyraminx',lang,get saved(){return data},get pageData(){return page},get boardData(){return board},
  get dead(){return dead},get running(){return running},
  time:{start(){running=true},stop(){running=false},get ms(){return ms}},
  advance(n){if(running)ms+=n},save(v){if(fail)return false;data=clone(v);return true},load(){return clone(data)},restore(v){data=clone(v)},
  leave(){dead=true},page(p){page=p;board=null},board(p){page=null;let cube=p.cube;history=clone(p.undoHistory);board={...p,footerHtml:p.foot,locked:!!p.locked,get cube(){return cube},set cube(v){cube=v},
   head(h){this.header=h},foot(f){this.footer=f},lock(v){this.locked=v}};return board},
  act(k){const p=page??board;assert.ok(p.on[k],k);p.on[k]()},
  turn(m){const p=board;if(p.locked)return false;const turns=Array.isArray(m)?m:[m],last=history.at(-1),cost=turns.length;
   const a={turns,cost,undo:false};if(!p.allow(a))return false;const cube=C.replay(p.cube,turns);p.cube=cube;history.push({turns,cost});p.turned({...a,cube});return true},
  undo(){const p=board,last=history.at(-1);if(!last||p.locked)return false;const turns=last.turns.slice().reverse().map(inv),a={turns,cost:last.cost,undo:true};if(!p.allow(a))return false;history.pop();const cube=C.replay(p.cube,turns);p.cube=cube;p.turned({...a,cube});return true}
 };return o;
}

let n=0;assert.throws(()=>game.open({masking:false}));
for(let l=0;l<5;l++){
 let a=stage(),g=game.open(a);assert.match(a.pageData.html,/Look around all four faces/);a.act('level'+l);
 const r=B.levels[l][0],start=a.saved;assert.deepEqual(clone(a.boardData.mask(start.cube)),clone(r.mask));
 const m=moves.find(m=>!isSolved(apply(start.cube,[m])));
 a.advance(1234);g.save();assert.equal(a.saved.elapsed,1234);
 assert.ok(a.turn(m));const after=a.saved;assert.equal(after.total,1);assert.deepEqual([...a.boardData.mask(after.cube)].sort((a,b)=>a-b),[...r.mask].map(i=>permutation(m)[i]).sort((a,b)=>a-b));
 a.act('back');a.act('carry');assert.equal(a.boardData.cube,after.cube);g.leave();
 a=stage(after);g=game.open(a);a.act('carry');assert.ok(a.undo());assert.equal(a.saved.cube,start.cube);assert.equal(a.saved.total,0);
 assert.deepEqual(clone(a.boardData.mask(start.cube)),clone(r.mask));
 for(const m of exactSolve(a.saved.cube).moves)assert.ok(a.turn(m));
 assert.ok(a.saved.done);assert.equal(a.saved.cube,solved);assert.equal(a.boardData.mask(solved).length,0);assert.ok(a.boardData.locked&&!a.running);
 g.leave();const finished=a.saved;a=stage(finished);g=game.open(a);assert.ok(a.saved.done);assert.match(a.pageData.html,/gameRow/);a.act('level'+finished.level);assert.notEqual(a.saved.index,finished.index);g.leave();n++;
}
for(const lang of ['cy','es','zh-Hans','ja']){const a=stage(null,lang),g=game.open(a);assert.match(a.pageData.html,/gameRow/);assert.doesNotMatch(a.pageData.html,/Look around all four faces/);a.act('level0');assert.ok(a.boardData.blankLabel);g.leave();n++;}
{
 const a=stage(),g=game.open(a);a.act('level3');const before=a.saved;
 // 120-degree Pyraminx turns always charge one, including successive same-axis turns.
 assert.ok(a.turn('u'));assert.ok(a.turn('u'));assert.equal(a.saved.total,2);assert.ok(a.undo());assert.ok(a.undo());assert.equal(a.saved.total,0);assert.equal(a.saved.cube,before.cube);
 assert.equal(a.boardData.allow({turns:['u'],cost:0,undo:false}),false);
 assert.equal(a.boardData.allow({turns:['u','R'],cost:2,undo:false}),false);
 const old=a.saved;a.boardData.turned({turns:['R'],cost:1,undo:false,cube:solved});assert.deepEqual(a.saved,old);assert.equal(a.boardData.cube,old.cube);
 // Bad host frame must fail closed, rather than expose colour data.
 assert.throws(()=>a.boardData.mask('?'.repeat(36)));
 g.leave();n++;
}
{
 const a=stage(),g=game.open(a);a.act('level1');a.turn('R');const old=a.saved;
 const newer={...old,elapsed:54321};a.restore(newer);
 assert.equal(a.turn('l'),false);assert.match(a.pageData.html,/Progress changed in another tab/);assert.deepEqual(a.saved,newer);
 a.act('reload');a.act('carry');assert.equal(a.saved.elapsed,54321);
 const restored={...a.saved,elapsed:98765};a.restore(restored);g.leave();assert.deepEqual(a.saved,restored);n++;
}
{
 const a=stage(),g=game.open(a);a.act('level2');a.turn('u');g.leave();const local=a.saved;
 const join=(a,b)=>clone(game.join(a,b,'pyraminx'));
 assert.deepEqual(join(null,local),local);assert.deepEqual(join(local,local),local);assert.equal(join(null,{...local,total:local.total+2}),null);
 assert.equal(join(null,{...local,cube:solved}),null);assert.equal(game.join(null,local,'2x2'),null);assert.equal(game.join(null,local,'3x3'),null);
 const b=stage(join(local,local)),h=game.open(b);b.act('carry');assert.ok(b.undo());h.leave();n++;
 const broken=stage({...local,cube:solved}),k=game.open(broken);assert.match(broken.pageData.html,/could not be read/);k.leave();n++;
 const full=stage(null,'en',true),j=game.open(full);full.act('level0');assert.match(full.boardData.footerHtml,/could not be saved/);j.leave();n++;
}
console.log(n,'Pyraminx Blind Spot game scenarios including turns, physical masking, solved reveal, backup, stale write, invalid save and storage failure.');

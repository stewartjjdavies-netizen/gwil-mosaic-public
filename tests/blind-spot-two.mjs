import assert from 'node:assert/strict';
import fs from 'node:fs';import vm from 'node:vm';
const dir=new URL('../',import.meta.url),read=p=>fs.readFileSync(new URL(p,dir),'utf8');
let game;
const ctx={CubeGames:{add:g=>game=g},Math:Object.create(Math)};
ctx.Math.random=()=>0;
const small=!process.argv.includes('--three');
for(const p of ['cube-check.js','games/blind-spot-math.js','games/blind-spot-bank.js','games/pocket-model.js','games/blind-spot-two-math.js','games/blind-spot-two-bank.js','games/blind-spot.js'])vm.runInNewContext(read(p),ctx);
const C=small?ctx.CubeGameTwo:ctx.CubeCheck,M=small?ctx.BlindSpotTwoMath:ctx.BlindSpotMath,B=small?ctx.BlindSpotTwoBank:ctx.BlindSpotBank,clone=x=>JSON.parse(JSON.stringify(x));
const moves=[...'URFDLB'].flatMap(f=>[f,f+"'",f+'2']);
const inv=m=>m.endsWith('2')?m:m.endsWith("'")?m[0]:m+"'";
const route=r=>r.route.split(' ');
const inverse=r=>route(r).reverse().map(inv);
const isSolved=c=>small?M.isSolved(c):c===C.solved;
// Simulated stage contract including actual half-turn charge, undo, menu and persisted reload.
function stage(saved=null,lang='en',fail=false){
 let data=clone(saved),ms=0,board=null,page=null,history=[],dead=false,running=false;
 const o={masking:true,puzzle:small?'2x2':'3x3',lang,get saved(){return data},get pageData(){return page},get boardData(){return board},
  get dead(){return dead},get running(){return running},
  time:{start(){running=true},stop(){running=false},get ms(){return ms}},
  advance(n){if(running)ms+=n},save(v){if(fail)return false;data=clone(v);return true},load(){return clone(data)},
  leave(){dead=true},page(p){page=p;board=null},board(p){page=null;let cube=p.cube;history=clone(p.undoHistory);board={...p,footerHtml:p.foot,locked:!!p.locked,get cube(){return cube},set cube(v){cube=v},
   head(h){this.header=h},foot(f){this.footer=f},lock(v){this.locked=v}};return board},
  act(k){const p=page??board;assert.ok(p.on[k],k);p.on[k]()},
  turn(m){const p=board;if(p.locked)return false;const turns=Array.isArray(m)?m:[m],last=history.at(-1),cost=last&&last.cost>0&&last.turns.join()===turns.join()?0:turns.length;
   const a={turns,cost,undo:false};if(!p.allow(a))return false;const cube=C.replay(p.cube,turns);p.cube=cube;history.push({turns,cost});p.turned({...a,cube});return true},
  undo(){const p=board,last=history.at(-1);if(!last||p.locked)return false;const turns=last.turns.slice().reverse().map(inv),a={turns,cost:last.cost,undo:true};if(!p.allow(a))return false;history.pop();const cube=C.replay(p.cube,turns);p.cube=cube;p.turned({...a,cube});return true}
 };return o;
}
let checks=0;assert.throws(()=>game.open({masking:false}));
for(let l=0;l<5;l++){
 let a=stage(),g=game.open(a);assert.match(a.pageData.html,/Some stickers are hidden\. When every colour you can see is in place, the cube is solved\./);assert.doesNotMatch(a.pageData.html,/legal interpretation/);a.act('level'+l);const r=B.levels[l][0],start=a.saved;
 assert.equal(start.cube,r.cube);assert.deepEqual(clone(a.boardData.mask(start.cube)),clone(r.mask));
 a.advance(1234);g.save();assert.equal(a.saved.elapsed,1234);
 // First move, then leave via arrow and resume with the same masks and undo stack.
 const m=moves.find(m=>!m.endsWith('2')&&!isSolved(C.replay(start.cube,[m])));
 assert.ok(a.turn(m));let saved=a.saved;assert.equal(saved.total,1);
 a.act('back');assert.ok(a.pageData.html.includes('Carry on'));a.act('carry');assert.equal(a.boardData.cube,saved.cube);
 g.leave();a=stage(saved);g=game.open(a);assert.ok(a.pageData.html.includes('Carry on'));a.act('carry');
 assert.ok(a.undo());assert.equal(a.saved.cube,r.cube);assert.equal(a.saved.total,0);
 assert.deepEqual(clone(a.boardData.mask(a.saved.cube)),clone(r.mask));
 for(const v of inverse(r)){const turns=v.endsWith('2')?[v[0],v[0]]:[v];for(const t of turns)assert.ok(a.turn(t))}
 assert.ok(a.saved.done);assert.ok(isSolved(a.saved.cube));assert.equal(a.boardData.mask(C.solved).length,0);
 assert.ok(a.boardData.locked&&!a.running);assert.equal(a.turn('U'),false);
 g.leave();a=stage(a.saved);g=game.open(a);assert.ok(a.boardData.locked);assert.equal(a.boardData.mask(C.solved).length,0);a.act('again');assert.notEqual(a.saved.index,saved.index);g.leave();checks++;
}
for(const lang of ['cy','es','zh-Hans','ja']){const a=stage(null,lang);const g=game.open(a);assert.ok(a.pageData.html.includes('gameRow'));a.act('level0');assert.ok(a.boardData.blankLabel&&a.boardData.mask(a.saved.cube).length>=2);g.leave();checks++}
{
 const a=stage(),g=game.open(a);a.act('level1');const m='R';assert.ok(a.turn(m));assert.ok(a.turn(m));assert.equal(a.saved.total,1);assert.ok(a.undo());assert.equal(a.saved.total,1);assert.ok(a.undo());assert.equal(a.saved.total,0);g.leave();checks++;
 const b=stage(a.saved);const h=game.open(b);b.act('carry');const old=b.saved;b.boardData.turned({turns:['R'],cost:1,undo:false,cube:C.solved});assert.deepEqual(b.saved,old);assert.equal(b.boardData.cube,old.cube);h.leave();checks++;
 const broken=clone(a.saved);broken.cube=C.solved;const c=stage(broken);const i=game.open(c);assert.ok(c.pageData.html.includes('could not be read'));i.leave();checks++;
 const d=stage(null,'en',true);const j=game.open(d);d.act('level0');assert.ok(d.boardData.footerHtml.includes('could not be saved'));j.leave();checks++;
}
console.log(checks+' game session scenarios (five levels, half turns, undo, resume, solved reveal, invalid save and storage failure).');

// Backup and restore (#100).
{
 const join=(a,b)=>game.join(a,b,small?'2x2':'3x3'),plain=v=>JSON.parse(JSON.stringify(v));
 const check=(result,want)=>assert.deepEqual(plain(result),plain(want));
 const a=stage(),g=game.open(a);a.act('level1');a.turn('R');
 const local=a.saved;g.leave();
 const b=stage(),h=game.open(b);b.act('level0');const file=b.saved;
 for(const m of inverse(B.levels[0][0]))for(const m1 of m.endsWith('2')?[m[0],m[0]]:[m])b.turn(m1);
 const finished=b.saved;h.leave();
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
 const a=stage(),first=game.open(a);a.act('level1');const stale=a.boardData.turned,before=a.saved;
 const b=stage();b.puzzle='3x3';const second=game.open(b);b.act('level1');
 assert.equal(a.saved.cube.length,24);assert.equal(b.saved.cube.length,54);
 stale({turns:['R'],cost:1,undo:false,cube:C.replay(before.cube,['R'])});assert.deepEqual(a.saved,before);
 assert.equal(game.join(a.saved,b.saved,'2x2').cube.length,24);assert.equal(game.join(a.saved,b.saved,'3x3').cube.length,54);
 first.leave();second.leave();
 console.log('Cross-size state and stale callbacks isolated.');
}

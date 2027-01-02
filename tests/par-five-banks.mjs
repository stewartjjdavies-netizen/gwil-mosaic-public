/* Rebuild with --generate. Exact breadth-first traversal of the actual
 * models, independent comparison with the project's optimal solvers.
 * Existing 3×3 daily code is deliberately not touched. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import * as two from '../two/model.mjs';
import {build,index,solve} from '../two/solver.mjs';
import * as pyr from '../pyraminx/model.mjs';
import {exactSolve,inspect} from '../pyraminx/solver.mjs';
const root=new URL('../',import.meta.url);
const names=['2x2','pyraminx'];
const twoMoves=[...two.faces].flatMap(f=>[f,f+'2',f+"'"]);
const identity=s=>s;
const spec={
 '2x2':{model:two,moves:twoMoves,key:index,counts:[9,54,321,1847,9992]},
 pyraminx:{model:pyr,moves:pyr.moves,key:identity,counts:[16,136,896,5456,32296]}
};
const inverse=m=>m.endsWith('2')?m:m.endsWith("'")?m[0]:m+"'";
const back=path=>path.slice().reverse().map(inverse);
function rng(seed){return n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}}
function shuffled(xs,random){
 const a=[...xs];for(let i=a.length-1;i;i--){const j=random(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;
}
const pools={},maps={};
for(const puzzle of names){
 const {model,moves,key,counts}=spec[puzzle],random=rng(puzzle==='2x2'?0x70617235:0x70797235);
 const seen=new Map([[key(model.solved),0]]);
 let edge=[{cube:model.solved,route:[]}];const levels=[];
 for(let depth=1;depth<=5;depth++){
  const next=[];
  // Shuffling both the predecessor order and the move order gives
  // a reproducible mixture of axes, rather than favouring the first U turn.
  for(const {cube,route} of shuffled(edge,random))for(const m of shuffled(moves,random)){
   const s=model.turn(cube,m),k=key(s);if(seen.has(k))continue;
   seen.set(k,depth);next.push({cube:s,route:[...route,m]});
  }
  assert.equal(next.length,counts[depth-1],puzzle+' exact depth '+depth);
  // Keep some tip-only beginner targets, but for higher tiers choose
  // real layer work as well. The exact bound still comes from full BFS.
  const candidates=puzzle==='pyraminx'&&depth>=3?next.filter(x=>x.route.filter(m=>/^[ULRB]/.test(m)).length>=depth-2):next;
  levels.push(shuffled(candidates,random).slice(0,512).map(({route})=>route.join(' ')));
  edge=next;
 }
 pools[puzzle]=levels;maps[puzzle]=seen;
}
const wrapper=`// Frozen v1 daily turn pools for the other two puzzles. Rebuild:
// node tests/par-five-banks.mjs --generate
// Do not reorder released pools: UTC day indices must remain stable.
(function(root){'use strict';
 const pools=${JSON.stringify(pools)};
 for(const levels of Object.values(pools)){for(const row of levels)Object.freeze(row);Object.freeze(levels);}
 Object.freeze(pools);
 const inverse=m=>m.endsWith('2')?m:m.endsWith("'")?m[0]:m+"'";
 function entry(puzzle,day,level,mode){
  if(puzzle==='3x3'&&root.daySolves){const {path}=root.daySolves(mode==='solve'?day:day+50000)[level-1];return {mix:path.slice().reverse().map(inverse),solve:path.slice(),par:level}}
  if(!Object.hasOwn(pools,puzzle)||!Number.isSafeInteger(day)||!Number.isInteger(level)||level<1||level>5||!['scramble','solve'].includes(mode))throw Error('Invalid Par Five bank request');
  const row=pools[puzzle][level-1],offset=mode==='solve'?Math.floor(row.length/2):0;
  const i=((day%row.length+row.length)%row.length+offset)%row.length;
  const mix=row[i].split(' ');
  return {mix,solve:mix.slice().reverse().map(inverse),par:level};
 }
 root.CubeParFiveBanks=Object.freeze({version:1,pools,entry});
})(globalThis);
`;
const bankPath=new URL('games/par-five-banks.js',root);
if(process.argv.includes('--generate'))fs.writeFileSync(bankPath,wrapper);
assert.equal(fs.readFileSync(bankPath,'utf8'),wrapper,'bank must reproduce exactly');
const ctx=vm.createContext({});vm.runInContext(wrapper,ctx);const banks=ctx.CubeParFiveBanks;
const table=build();
let count=0;
for(const puzzle of names){
 const {model,key,moves}=spec[puzzle];const seen=maps[puzzle];
 const replay=puzzle==='2x2'?model.replay:model.apply;
 for(let i=0;i<5;i++){
  const unique=new Set();
  for(const route of banks.pools[puzzle][i]){
   const path=route.split(' '),cube=replay(model.solved,path);
   assert.equal(path.length,i+1);assert.ok(path.every(m=>moves.includes(m)));
   assert.equal(seen.get(key(cube)),i+1);assert.ok(!unique.has(key(cube)));unique.add(key(cube));
   assert.equal(replay(cube,back(path)),model.solved);
   if(puzzle==='2x2'){
    assert.equal(table[index(cube)],i+1);
    assert.equal(index(replay(cube,solve(cube,table))),0);
   }else{
    assert.ok(inspect(cube).ok);
    const result=exactSolve(cube);assert.ok(result.ok);assert.equal(result.moves.length,i+1);
    assert.equal(replay(cube,result.moves),model.solved);
   }
   count++;
  }
  for(let day=20000;day<20366;day++){
   const a=banks.entry(puzzle,day,i+1,'scramble'),b=banks.entry(puzzle,day,i+1,'solve');
   assert.equal(a.par,i+1);assert.equal(b.par,i+1);
   assert.notEqual(key(replay(model.solved,a.mix)),key(replay(model.solved,b.mix)));
   assert.equal(JSON.stringify(a),JSON.stringify(banks.entry(puzzle,day,i+1,'scramble')));
   assert.equal(replay(replay(model.solved,b.mix),b.solve),model.solved);
   assert.equal(JSON.stringify(a),JSON.stringify(banks.entry(puzzle,day+banks.pools[puzzle][i].length,i+1,'scramble')));
  }
 }
 console.log(puzzle,'pool sizes:',banks.pools[puzzle].map(x=>x.length).join(', '));
}
for(const args of [['3x3',1,1,'solve'],['2x2',NaN,1,'solve'],['2x2',1,0,'solve'],['pyraminx',1,6,'solve'],['2x2',1,3,'bad'],['constructor',1,1,'solve']])assert.throws(()=>banks.entry(...args));
const day=banks.entry('2x2',20819,5,'solve');day.mix[0]='bad';
assert.notEqual(banks.entry('2x2',20819,5,'solve').mix[0],'bad');
console.log(count,'legal unique exact routes, inverse/optimal solver replays, daily stability and isolation passed.');

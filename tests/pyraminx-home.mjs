import assert from 'node:assert/strict';
import {pyraminx,large} from '../home-dynamic/pyraminx.mjs';
import {homePuzzles,availablePuzzles} from '../home-dynamic/mount.mjs';
import {localise} from '../home-dynamic/words.mjs';
import {solved,moves,turn,apply,inverse} from '../pyraminx/model.mjs';
import {camera,projectedStickers,candidates} from '../pyraminx/board.mjs';
const data={puzzles:['3x3','2x2','pyraminx']};
for(const result of [false,undefined,1,true]){
  assert.deepEqual(availablePuzzles(data,{puzzles:()=>data.puzzles,can:()=>result}),
    result===true?data.puzzles:data.puzzles.slice(0,2));
}
assert.deepEqual(availablePuzzles(data,{puzzles:()=>data.puzzles,can(){throw Error()}}),data.puzzles.slice(0,2));
assert.deepEqual([...homePuzzles.keys()],data.puzzles);
for(const l of ['en','cy','es','zh','ja'])assert.notEqual(localise({},l)('puzzle.pyraminx'),'puzzle.pyraminx');
const db=new Map([['saved-cubes','keep'],['streak','keep'],['csp.home.v1.2x2','keep']]);
const store={getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)};
const create=()=>pyraminx('pyraminx',store);
const game=create(),initial=game.position;
// One twist from solved, with the blue on the green side as in the logo.
assert.equal(initial,turn(solved,"b'"));assert(!game.changed);
for(const m of moves){assert(game.move(m));assert.equal(game.position,turn(initial,m));assert(game.undo());assert.equal(game.position,initial)}
let rng=12345,state=initial;
for(let i=0;i<1000;i++){
  rng=(Math.imul(rng,1664525)+1013904223)>>>0;
  const m=moves[(rng>>>16)%moves.length];game.move(m);state=turn(state,m);
  assert.equal(game.position,state);assert.equal(create().position,state);
  let s=state;for(const f of game.finish()){assert.equal(f.from,s);s=turn(s,f.move);assert.equal(s,f.to)}
  assert.equal(s,solved);assert.equal(game.position,state);
}
game.reset();game.move('b');assert(game.solved);assert.deepEqual(game.finish(),[]);
game.reset();for(let i=0;i<4096;i++)assert(game.move('R'));const atLimit=game.position;
assert.equal(game.move('U'),null);assert.equal(game.position,atLimit);assert(game.move("R'"));assert(game.move('U'));
for(const bad of ['oops','{}','[null]','["R2"]',JSON.stringify(Array(4097).fill('R'))]){
  store.setItem('csp.home.v1.pyraminx.2',bad);assert.equal(create().position,initial);
}
// Turns kept from the old starting place are left alone and not replayed from the new one.
db.delete('csp.home.v1.pyraminx.2');store.setItem('csp.home.v1.pyraminx','["R","U"]');assert.equal(create().position,initial);assert.equal(db.get('csp.home.v1.pyraminx'),'["R","U"]');
assert.equal(db.get('saved-cubes'),'keep');assert.equal(db.get('streak'),'keep');assert.equal(db.get('csp.home.v1.2x2'),'keep');
assert.equal(pyraminx('pyraminx',{getItem(){throw Error()},setItem(){throw Error()}}).move('R'),false);
// Exercise actual adapter pointer lifecycle and animation using a minimal canvas stand-in.
let events=new Map(),disconnected=0,raf=0,frames=new Map();
globalThis.ResizeObserver=class{observe(){}disconnect(){disconnected++}};
globalThis.requestAnimationFrame=fn=>{frames.set(++raf,fn);return raf};
globalThis.cancelAnimationFrame=id=>frames.delete(id);
const ctx=new Proxy({}, {get:(t,k)=>t[k]??(()=>{}),set:(t,k,v)=>(t[k]=v,true)});
const canvas={clientWidth:320,clientHeight:280,dataset:{},getContext:()=>ctx,
  setAttribute(){},getBoundingClientRect:()=>({left:0,top:0}),setPointerCapture(){},
  addEventListener:(k,f)=>events.set(k,f),removeEventListener:(k,f)=>{assert.equal(events.get(k),f);events.delete(k)}};
let turns=[],switches=[];
const board=game.board(canvas,m=>turns.push(m),d=>switches.push(d));
board.show(initial);assert.equal(canvas.dataset.cube,initial);
const cam=camera(320,280,large);
const cell=projectedStickers(cam).find(c=>candidates(c.id,cam).length===1);
const cand=candidates(cell.id,cam)[0],p=cell.centre;
const e=(x,y)=>({button:0,isPrimary:true,pointerId:1,clientX:x,clientY:y});
events.get('pointerdown')(e(...p));events.get('pointerup')(e(p[0]+cand.vector[0]*40,p[1]+cand.vector[1]*40));
assert.deepEqual(turns,[cand.move]);
events.get('pointerdown')(e(5,5));events.get('pointerup')(e(65,5));assert.deepEqual(switches,[-1]);
events.get('pointerdown')(e(5,5));events.get('pointercancel')();events.get('pointerup')(e(65,5));assert.equal(switches.length,1);
const next=turn(initial,'U'),pending=board.animate(initial,'U',next);
assert.equal(frames.size,1);board.settle();await pending;assert.equal(frames.size,0);assert.equal(canvas.dataset.cube,next);
board.close();assert.equal(disconnected,1);assert.equal(events.size,0);
console.log('Pyraminx Home: 1000 replay/solve cases, limits, cross-storage isolation, capability gates, gestures and disposal pass.');

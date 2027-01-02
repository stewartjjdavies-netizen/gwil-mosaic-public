import assert from 'node:assert/strict';
import '../games/cube-slider-core.js';
import '../games/triangle-slider-core.js';
const E=globalThis.TriangleSliderCore;
assert.equal(E.cells.length,24);assert.equal(E.target.length,9);
for(let i=0;i<24;i++)for(const j of E.adj[i]){assert(E.adj[j].includes(i));assert.equal(E.shared(i,j).length,2)}
function shortest(p){const seen=new Set([p.start]),queue=[[p.start,0]];for(let n=0;n<queue.length;n++){const [b,d]=queue[n];if(E.won(b,p.pattern))return d;if(d>=p.minimum)continue;for(const i of E.adj[b.indexOf('.')]){const next=E.slide(b,i);if(!seen.has(next)){seen.add(next);queue.push([next,d+1])}}}}
let count=0;
for(const l of E.LEVELS)for(let i=0;i<E.bankSize(l);i++){
 const p=E.puzzle(l,i),a=E.create(l,i);assert.equal(shortest(p),p.minimum);assert(!E.won(a.board,p.pattern));
 let s=a;for(const move of p.path){const prev=s;s=E.step(s,move);assert(s);assert.deepEqual(E.undo(s).board,prev.board)}
 assert(s.finished);assert(E.valid(s,l));assert.equal(s.moves,p.minimum);assert(!E.step(s,0));assert(!E.slide(a.board,a.board.indexOf('.')));
 const v={version:E.VERSION,active:l,attempts:{[l]:s}};assert.deepEqual(E.restore(v).data.attempts[l],s);count++;
}
console.log(count+' exact minimal triangle parses and solves; adjacency, undo and save validation pass');

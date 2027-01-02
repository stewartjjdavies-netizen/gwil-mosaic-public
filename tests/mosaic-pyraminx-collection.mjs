// Play the entire gallery without a browser. Only the page, drawing surface and
// storage are stand-ins. Use the real game, generated turns, model and win checks.
import assert from 'node:assert/strict';
import {turn} from '../pyraminx/model.mjs';
import {make} from '../games/mosaic-pyraminx-faces.mjs';
import '../games/mosaic-pyraminx.js';
import '../games/mosaic-two.js';

const M=globalThis.CubeMosaicPyraminx;
const page={querySelector:q=>elements[q]};
const ctx={clearRect(){},beginPath(){},moveTo(){},lineTo(){},closePath(){},fill(){}};
const canvas={width:360,height:310,getContext:()=>ctx};
let elements,actions,html,board;
Object.assign(globalThis,{
 tr:s=>s,levels:['Easy','Medium','Hard','Expert','Special Challenge'],
 document:{querySelector:q=>q==='#solo .gamePage'?page:elements[q.replace(/^#solo (?:\.gamePage )?/,'')]}
});
const rows=()=>[...html.matchAll(/data-act="(pic\d+)"[^>]*>.*?<b>([^<]+)<\/b>/g)].map(m=>m.slice(1));
const tick=()=>new Promise(resolve=>setImmediate(resolve));
async function play(other){
 let saved={version:1,now:'',pics:{},...other?{other}:{}},writes=0;
 const game=M.open({
  lang:'en',paint:{},mosaicPaint:{Y:'#ffe062',B:'#40b4fd',R:'#fe7364',G:'#77e37a'},
  mosaicMix(){assert.fail('No sound without animation frames')},shareButton:'',load:()=>structuredClone(saved),
  save(v){saved=structuredClone(v);writes++},
  page(o){
   html=o.html;actions=o.on;
   elements={'.mosaicShelf':{querySelectorAll:()=>[]},'.mosaicLevel':{focus(){}},'.mosaicBoard canvas':canvas};
  },
  board(o){
   const pattern=o.head.match(/aria-label="([YBRG ]+)"/)[1].replaceAll(' ','');
   actions=o.on;
   board={pattern,cube:o.cube,head(){},foot(){},lock(v){this.won=v},turned:o.turned};
   return board
  },
  on(on){actions=on}
 });
 await M.faces();await tick();
 assert.equal(rows().length,108);
 const chooseLevel=value=>{
  const select=elements['.mosaicLevel'];
  select.value=String(value);select.onchange()
 };
 for(const n of [6,36,96]){
  actions['size'+n]();
  const original=rows();
  assert.equal(original.length,36);
  const options=html.match(/<select class="mosaicLevel".*?<\/select>/)[0];
  const found=[];
  for(const [,v] of options.matchAll(/value="(\d+)"/g)){
   chooseLevel(v);assert(rows().length);found.push(...rows())
  }
  assert.deepEqual(found.sort(),original.sort());chooseLevel(-1)
 }
 actions.size6();chooseLevel(0);actions.size96();assert.equal(rows().length,36);
 assert.equal(writes,0);
 let count=0;
 for(const n of [6,36,96]){
  actions['size'+n]();
  const ids=Object.keys(M.art).filter(id=>M.art[id].length===n*9);
  for(const [i,id] of ids.entries()){
   assert.equal(rows()[i][1],M.words[id].split('|')[0]);
   actions['pic'+i]();assert.equal(saved.now,id);
   const needed=new Set(M.piecesOf(id).filter(p=>!M.plain(p)));
   assert(needed.size);
   while(needed.size){
    actions.next();
    const b=board,w=make(b.pattern,other);
    assert.equal(b.cube,w.goal);
    assert(needed.delete(M.same(b.pattern)),id);
    for(const m of w.moves){
     b.cube=turn(b.cube,m);b.turned({turns:[m],cost:1})
    }
    assert(b.won,id);assert.equal(saved.pics[id][M.same(b.pattern)],w.moves.length);count++
   }
   actions.picture();assert(html.includes('You built it!'),id);
   assert.equal(M.note(saved),'✓ '+n+' / '+n);actions.choose()
  }
 }
 assert.deepEqual(M.read(saved),saved);assert.deepEqual(M.join(saved,saved),saved);
 game.leave();
 console.log('ok   108 completed mosaics, '+count+' face solves, other='+other)
}
await play(false);
await play(true);

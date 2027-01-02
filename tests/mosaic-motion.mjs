// node tests/mosaic-motion.mjs — deterministic frame clock, no browser required.
import assert from 'node:assert/strict';
import '../games/mosaic-two.js';

const shelf=globalThis.MosaicShelf;
globalThis.tr=s=>s;
let now=0,serial=0,reduce=false;
const pending=new Map();
globalThis.performance={now:()=>now};
globalThis.requestAnimationFrame=fn=>{pending.set(++serial,fn);return serial};
globalThis.cancelAnimationFrame=id=>pending.delete(id);
globalThis.matchMedia=()=>({matches:reduce});
function step(ms){
 now+=ms;
 const callbacks=[...pending.values()];pending.clear();
 for(const fn of callbacks)fn(now)
}

for(const current of ['3x3','2x2','pyraminx']){
 const html=shelf.tabs(current),strip={isConnected:true},calls=[];
 assert.equal((html.match(/aria-pressed="true"/g)||[]).length,1);
 assert(html.includes('data-mosaic-puzzle="'+current+'" aria-pressed="true"'));
 const parent={querySelector:()=>strip};
 shelf.bindTabs(parent,current,p=>calls.push(p));
 const click=id=>strip.onclick({target:{closest:()=>({dataset:{mosaicPuzzle:id}})}});
 for(const id of ['3x3','2x2','pyraminx','other'])click(id);
 strip.isConnected=false;click('2x2');
 assert.deepEqual(calls,['3x3','2x2','pyraminx'].filter(p=>p!==current))
}
const events=[];
globalThis.cubeHost={can:(id,next)=>id==='mosaics'&&next!=='unknown',go:(id,{puzzle})=>events.push([id,puzzle])};
const stage={leave:()=>events.push('leave')};
shelf.switchGame(stage,'unknown');shelf.switchGame(stage,'3x3');
assert.deepEqual(events,['leave',['mosaics','3x3']]);

for(const positions of [[[1,0],[0,0],[0,1]],[[.5,-.28],[-.5,-.28],[-.5,.28]]]){
 // Zero is the sound being stopped. Anything else is how long the sweep it goes with will take.
 const sound=[],stage={mosaicMix:(ms,elapsed)=>sound.push(ms?[Math.round(ms),Math.round(elapsed)]:0)},heard=()=>sound.splice(0);
 const motion=shelf.motion(stage),canvas={isConnected:true},button={setAttribute(k,v){this[k]=v}};
 let drawn;
 const show=done=>motion.show({canvas,id:'example',px:'same',done,positions,button,render:state=>{drawn=state.slice()}});
 show([false,true,false]);
 assert.deepEqual(drawn,[0,0,0]);step(410);assert.deepEqual(drawn,[0,0,0]);assert.deepEqual(heard(),[]);
 step(130);assert(drawn[0]>0&&drawn[0]<1);assert.equal(drawn[1],0);assert.equal(drawn[2],0);
 assert.equal(sound.length,1);assert(sound[0][0]>sound[0][1]);step(20);assert.equal(heard().length,1);
 const partial=drawn.slice();
 button.onclick();assert.deepEqual(heard(),[0]);assert.deepEqual(drawn,partial);assert.equal(button['aria-pressed'],'true');
 step(120);assert(drawn[0]<partial[0]);assert.equal(heard().length,1);step(1800);assert.deepEqual(drawn,[0,0,0]);assert.deepEqual(heard(),[0]);
 button.onclick();step(1800);assert.deepEqual(drawn,[1,0,1]);assert.equal(pending.size,0);
 button.onclick();step(140);assert(drawn[2]<1&&drawn[0]===1);
 assert(Array.isArray(sound.at(-1)));motion.stop();assert.equal(pending.size,0);assert.equal(heard().at(-1),0);motion.stop();assert.deepEqual(heard(),[]);
 show([true,true,false]);assert.deepEqual(drawn,[1,0,1]);step(180);assert(drawn[0]>0&&drawn[0]<1);assert.equal(drawn[2],1);
 step(1000);assert.deepEqual(drawn,[0,0,1]);
 show([true,true,true]);step(700);assert.deepEqual(drawn,[0,0,0]);
 motion.reset();heard();reduce=true;
 show([false,true,false]);assert.deepEqual(drawn,[1,0,1]);button.onclick();assert.deepEqual(drawn,[0,0,0]);assert.equal(pending.size,0);assert.deepEqual(heard(),[]);
 // The game's own switch for less movement counts as well as the phone's.
 reduce=false;stage.reducedMotion=true;motion.reset();show([false,true,false]);assert.deepEqual(drawn,[1,0,1]);assert.deepEqual(heard(),[]);stage.reducedMotion=false;
 motion.reset();show([false,true,false]);step(560);assert.equal(heard().length,1);
 canvas.isConnected=false;step(20);assert.equal(pending.size,0);assert.deepEqual(heard(),[0]);
 motion.reset()
}
console.log('ok   mosaic tabs, both wave directions, interruptions, completed faces, one sound for each sweep, reduced motion and cleanup');

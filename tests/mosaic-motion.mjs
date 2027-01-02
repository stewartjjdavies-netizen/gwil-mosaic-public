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
 const audio=[],host={reducedMotion:false,mosaicMix(ms,elapsed){audio.push(ms?'start':'stop');if(ms)assert(elapsed>=0&&elapsed<ms)}};
 const sounds=(...expected)=>assert.deepEqual(audio.splice(0),expected);
 const motion=shelf.motion(host),canvas={isConnected:true},button={setAttribute(k,v){this[k]=v}};
 let drawn;
 const show=done=>motion.show({canvas,id:'example',px:'same',done,positions,button,render:state=>{drawn=state.slice()}});
 show([false,true,false]);
 assert.deepEqual(drawn,[0,0,0]);step(410);sounds();assert.deepEqual(drawn,[0,0,0]);
 step(130);assert(drawn[0]>0&&drawn[0]<1);assert.equal(drawn[1],0);assert.equal(drawn[2],0);
 step(20);sounds('start');
 const partial=drawn.slice();
 button.onclick();sounds('stop');assert.deepEqual(drawn,partial);assert.equal(button['aria-pressed'],'true');
 step(120);assert(drawn[0]<partial[0]);step(1800);assert.deepEqual(drawn,[0,0,0]);
 sounds('start','stop');
 button.onclick();step(16);step(16);step(1800);sounds('start','stop');assert.deepEqual(drawn,[1,0,1]);assert.equal(pending.size,0);
 button.onclick();step(140);assert(drawn[2]<1&&drawn[0]===1);
 motion.stop();sounds('start','stop');assert.equal(pending.size,0);
 show([true,true,false]);assert.deepEqual(drawn,[1,0,1]);step(180);assert(drawn[0]>0&&drawn[0]<1);assert.equal(drawn[2],1);
 step(1000);sounds('start','stop');assert.deepEqual(drawn,[0,0,1]);
 show([true,true,true]);step(100);step(600);sounds('start','stop');assert.deepEqual(drawn,[0,0,0]);
 motion.reset();reduce=true;
 show([false,true,false]);assert.deepEqual(drawn,[1,0,1]);button.onclick();assert.deepEqual(drawn,[0,0,0]);assert.equal(pending.size,0);
 sounds();reduce=false;motion.reset();show([false,true,false]);step(460);
 host.reducedMotion=true;button.onclick();sounds('start','stop');
 assert.equal(pending.size,0);assert.deepEqual(drawn,[0,0,0]);
 host.reducedMotion=false;motion.reset();show([false,true,false]);step(450);
 motion.reset();sounds('start','stop');assert.equal(pending.size,0);
 show([false,true,false]);step(460);
 canvas.isConnected=false;step(600);sounds('start','stop');assert.equal(pending.size,0);
 motion.reset()
}
console.log('ok   mosaic tabs, both wave directions, interruptions, completed faces, reduced motion and cleanup');

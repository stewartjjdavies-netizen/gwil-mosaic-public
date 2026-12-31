// Run with node tests/feedback.mjs and Playwright Chromium.
// Trace real Web Audio calls. Vibration is simulated.
import {createRequire} from 'node:module';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright');
const root=new URL('../',import.meta.url),types={html:'text/html',js:'text/javascript',webmanifest:'application/json',png:'image/png'};
const server=createServer(async(q,s)=>{
 const name=new URL(q.url,'http://x').pathname.slice(1)||'index.html';
 try{if(name.includes('..'))throw 0;const body=await readFile(new URL(name,root));s.setHeader('Content-Type',types[name.split('.').pop()]||'text/plain');s.end(body)}
 catch{s.statusCode=404;s.end()}
}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));
const url='http://127.0.0.1:'+server.address().port+'/';
const browser=await chromium.launch();
const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,serviceWorkers:'block'});
const errors=[];
page.on('pageerror',e=>errors.push(e.message));
page.setDefaultTimeout(12000);
await page.addInitScript(()=>{
 window.notes=[];window.pulses=[];
 Object.defineProperty(navigator,'vibrate',{value:ms=>{pulses.push(ms);return true}});
 const proto=AudioBufferSourceNode.prototype,play=proto.start,stop=proto.stop;
 proto.start=function(...args){
  notes.push({offset:args[1],time:performance.now(),duration:args[2],rate:this.playbackRate.value});
  this.lastNote=notes.at(-1);return play.apply(this,args)
 };
 proto.stop=function(...args){if(this.lastNote)this.lastNote.stopped=true;return stop.apply(this,args)};
});
const click=s=>page.tap(s),sounds=()=>page.evaluate(()=>notes.map(n=>n.offset)),buzz=()=>page.evaluate(()=>pulses);
const sound='[data-feedback=sound]',vibration='[data-feedback=buzz]';
try{
 await page.goto(url);assert.deepEqual(await sounds(),[]);
 await click('[data-do=mosaics]');await click('.gap');await page.waitForTimeout(1450);
 assert.deepEqual(await sounds(),[]);assert.deepEqual(await buzz(),[]);
 await page.keyboard.press('ArrowLeft');await page.waitForTimeout(300);
 await page.keyboard.press('ArrowRight');await page.waitForSelector('#solo .go');
 const turn=await sounds();
 assert.equal(turn.filter(x=>x<.8).length,2);
 assert.deepEqual(turn.slice(2).map(Math.floor),[2,3,3]);assert((await buzz()).length>=3);
 console.log('ok recorded turns, match, landing and completion');
 await click('#solo .go');
 await page.waitForFunction(()=>notes.some(n=>n.offset>=.83&&n.offset<2));
 await page.click('[data-do=carryOn]');
 const grid=await page.locator('#grid').boundingBox();
 await page.touchscreen.tap(grid.x+grid.width/2,grid.y+grid.height/6);
 await page.waitForSelector('#tileChallenge[open] [data-do=solvePrefs]');
 assert(await page.evaluate(()=>notes.find(n=>n.offset>=.83&&n.offset<2).stopped));
 console.log('ok the first rocket sweep plays once and stops on a tap');
 await page.waitForSelector('#soloTime');
 const rect=await page.locator('#solo .viewport canvas').boundingBox();
 const spinStart=await sounds(),spinBuzz=await buzz();
 const image=()=>page.evaluate(()=>document.querySelector('#solo .viewport canvas').toDataURL());
 const original=await image();
 await page.mouse.move(rect.x+5,rect.y+5);await page.mouse.down();
 await page.mouse.move(rect.x+rect.width*.28,rect.y+5,{steps:6});await page.mouse.up();
 assert.notEqual(await image(),original);
 assert.deepEqual(await sounds(),spinStart);assert.deepEqual(await buzz(),spinBuzz);
 await click('#solo [data-do=orient]');
 console.log('ok spinning the camera changes the view silently');
 // A second 3D turn can replace the first canvas before its 165 ms animation finishes.
 await click('#solo [data-do=solvePrefs]');await click('#solvePrefs [data-do=buttons]');
 await click('#solvePrefs .apply');await page.waitForSelector('#solo .turnKeys');
 const rapid=await page.evaluate(async()=>{
  const start=notes.length,v=pulses.length,wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  for(let i=0;i<8;i++){
   document.querySelector('#solo [data-do=side0]').click();
   await wait(130)
  }
  await wait(200);
  return {sounds:notes.slice(start).filter(n=>n.offset<.8).length,buzzes:pulses.length-v}
 });
 assert.deepEqual(rapid,{sounds:8,buzzes:8});
 const clicks=await page.evaluate(()=>notes.filter(n=>n.offset<.8));
 assert.equal(new Set(clicks.map(n=>n.offset)).size,3);
 assert(clicks.every(n=>n.duration===.08&&n.rate===1),'all three turns play for 80 ms at their original pitch');
 console.log('ok all eight fast 3D turns have sound and vibration');
 await page.keyboard.press('r');await page.keyboard.press('u');await page.keyboard.press('f');
 const mark=await sounds(),vib=await buzz();
 await click('#solo [data-do=reset]');
 await page.waitForSelector('.resetReplay',{state:'detached'});
 const resetSounds=(await sounds()).slice(mark.length);
 assert(resetSounds.length>0&&resetSounds.length<=3&&resetSounds.every(x=>x<.8));
 assert.deepEqual(await buzz(),vib);
 console.log('ok reset makes only fast turn sounds');
 await click('#solo [data-do=solvePrefs]');await click('#solvePrefs '+sound);
 await click('#solvePrefs .apply');await page.waitForSelector('#solo .solveArena');
 const before=await sounds(),n=(await buzz()).length;
 await page.keyboard.press('r');await page.waitForTimeout(400);
 assert.deepEqual(await sounds(),before);assert((await buzz()).length>n);
 await click('#solo [data-do=reset]');await page.waitForTimeout(250);
 assert.deepEqual(await sounds(),before);
 await click('#solo [data-do=picture]');await click('#solo [data-do=discardTile]');
 // On the drawing board, Settings is in the ••• menu.
 await click('#extrasHome');await click('#menuSettings');
 assert.equal(await page.getAttribute('#settings '+sound,'aria-pressed'),'false');
 await click('#settings '+vibration);await click('#settings '+sound);
 assert.equal(await page.getAttribute('#settings '+vibration,'aria-pressed'),'false');
 console.log('ok sound off leaves vibration active and switches stay in sync');
 await page.reload();await click('#options');
 assert.equal(await page.getAttribute('#settings '+vibration,'aria-pressed'),'false');
 assert.equal(await page.getAttribute('#settings '+sound,'aria-pressed'),'true');
 await click('#settings [data-close]');
 await page.evaluate(()=>{document.querySelector('#miniSize').click();next='Little rocket';start()});
 await page.waitForFunction(()=>notes.length===1);
 await page.waitForTimeout(1800);
 assert.deepEqual(await buzz(),[]);assert.equal((await sounds()).length,1);
 assert.deepEqual(errors,[]);
 console.log('ok vibration off leaves sound active after reload');
 // Watch a solution at both speeds. The notes also record when each layer snaps.
 const watch=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,serviceWorkers:'block'});
 watch.on('pageerror',e=>errors.push(e.message));watch.setDefaultTimeout(12000);
 await watch.addInitScript(()=>{
  window.notes=[];window.pulses=[];localStorage.setItem('cubeQuest.firstMosaic.v1','1');
  Object.defineProperty(navigator,'vibrate',{value:ms=>{pulses.push(ms);return true}});
  const proto=AudioBufferSourceNode.prototype,play=proto.start;
  proto.start=function(...args){notes.push({offset:args[1],rate:this.playbackRate.value});return play.apply(this,args)}
 });
 await watch.goto(url);
 const lesson=async(face,slow)=>{
  await watch.evaluate(face=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());document.querySelector('#miniSize').click();
   const rows=[0,3,6].map(i=>face.slice(i,i+3)+'R'.repeat(6));loadBoard(rows.join('')+'R'.repeat(54),{name:'Test'})},face);
  const r=await watch.locator('#grid').boundingBox();await watch.touchscreen.tap(r.x+r.width/6,r.y+r.height/6);
  await watch.waitForSelector('#solo[data-phase=play] [data-do=watch]');await watch.waitForTimeout(500);
  await watch.evaluate(()=>{notes.length=pulses.length=0});
  await watch.tap('#solo [data-do=watch]');if(!slow)await watch.tap('button[data-pace=normal]');
  await watch.tap('#lessonPlay');await watch.waitForFunction(()=>document.querySelector('#lessonPlay').textContent.startsWith('↻'));
  const out=await watch.evaluate(()=>({notes:notes.slice(),pulses:pulses.length}));
  await watch.tap('#lessonClose');await watch.evaluate(()=>document.querySelector('#solo [data-do=picture]').click());await watch.tap('#solo [data-do=discardTile]');return out
 };
 for(const slow of [false,true]){
  // One quarter turn, one half turn, then two outer turns and a silent whole-cube rotation.
  for(const [face,clicks] of [['WWRWWRWWR',1],['WWYWWYWWY',2],['BRBBRBBRB',2]]){
   const got=await lesson(face,slow);
   assert.equal(got.notes.length,clicks,face+(slow?' slow':''));assert.equal(got.pulses,0);
   assert(got.notes.every(n=>n.offset<.8&&(slow?n.rate>.4&&n.rate<.7:n.rate===1)))
  }
 }
 console.log('ok solutions click as each layer snaps, deeper in slow mode, without vibration');
 await watch.close();
 const silent=await browser.newPage({serviceWorkers:'block',reducedMotion:'reduce'});
 silent.on('pageerror',e=>errors.push(e.message));
 silent.setDefaultTimeout(10000);
 await silent.addInitScript(()=>{
  for(const key of ['AudioContext','webkitAudioContext'])Object.defineProperty(window,key,{value:undefined});
  Object.defineProperty(navigator,'vibrate',{value:undefined})
 });
 await silent.goto(url);await silent.click('[data-do=mosaics]');await silent.click('.gap');
 await silent.keyboard.press('ArrowLeft');await silent.keyboard.press('ArrowRight');
 await silent.click('#solo .go');await silent.click('#options');
 assert.equal(await silent.locator('#settings [data-feedback]').count(),0);
 assert.deepEqual(errors,[]);
 console.log('ok a browser without sound or vibration can still finish the intro');
}finally{await browser.close();server.close()}

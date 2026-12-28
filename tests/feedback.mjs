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
 await click('.gap');await page.waitForTimeout(1450);
 assert.deepEqual(await sounds(),[]);assert.deepEqual(await buzz(),[]);
 await page.keyboard.press('ArrowLeft');await page.waitForTimeout(300);
 await page.keyboard.press('ArrowRight');await page.waitForSelector('#solo .go');
 const turn=await sounds();
 assert.equal(turn.filter(x=>x<.8).length,2);
 assert.deepEqual(turn.slice(2).map(Math.floor),[2,3,3]);assert((await buzz()).length>=3);
 console.log('ok recorded turns, match, landing and completion');
 await click('#solo .go');
 await page.waitForFunction(()=>notes.some(n=>n.offset>=.83&&n.offset<2));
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
 await click('#solo [data-do=picture]');await click('#options');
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
 const silent=await browser.newPage({serviceWorkers:'block',reducedMotion:'reduce'});
 silent.on('pageerror',e=>errors.push(e.message));
 silent.setDefaultTimeout(10000);
 await silent.addInitScript(()=>{
  for(const key of ['AudioContext','webkitAudioContext'])Object.defineProperty(window,key,{value:undefined});
  Object.defineProperty(navigator,'vibrate',{value:undefined})
 });
 await silent.goto(url);await silent.click('.gap');
 await silent.keyboard.press('ArrowLeft');await silent.keyboard.press('ArrowRight');
 await silent.click('#solo .go');await silent.click('#options');
 assert.equal(await silent.locator('#settings [data-feedback]').count(),0);
 assert.deepEqual(errors,[]);
 console.log('ok a browser without sound or vibration can still finish the intro');
}finally{await browser.close();server.close()}

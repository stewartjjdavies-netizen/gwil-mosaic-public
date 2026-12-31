// Plays Par Five Scramble in a simulated phone browser. Run: node tests/daily.mjs
// Needs Playwright with Chromium. The clock is simulated, so it finishes quickly.
import {createRequire} from 'node:module';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {readFileSync} from 'node:fs';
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
const now=new Date('2026-12-28T10:00:00Z'),day=Math.floor(now/86400000);
const pools=JSON.parse(readFileSync(new URL('quest.js',root),'utf8').split('const dailyCodes = ')[1].split(';')[0]).map(l=>l.split(' '));
// Button presses for the stored shortest solution. Free whole-cube rotations are left out.
const route=i=>[...pools[i][day%pools[i].length]].flatMap(c=>{
 const m=c.charCodeAt(0)-65,f=Math.floor(m/3);
 return f>5?[]:m%3===1?['side'+f,'side'+f]:[(m%3?'prime':'side')+f]
});
const browser=await chromium.launch();
async function game(run){
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,locale:'en-GB',timezoneId:'Europe/London',serviceWorkers:'block',reducedMotion:'reduce'});
 const errors=[];
 await context.clock.install({time:now});
 const open=async()=>{
 const page=await context.newPage();
 await page.addInitScript(()=>addEventListener('storage',e=>{if(window.holdStorage)e.stopImmediatePropagation()},true));
 page.on('pageerror',e=>errors.push(e.message));
 // Daily suite represents a returning player. The first visit has its own suite.
 await page.addInitScript(()=>localStorage.setItem('cubeQuest.firstMosaic.v1','1'));
 await page.goto(url);
 const g={page,open,
  wait:ms=>page.clock.runFor(ms),
  has:s=>page.evaluate(s=>[...document.querySelectorAll(s)].some(e=>e.checkVisibility()),s),
  text:()=>page.evaluate(()=>([...document.querySelectorAll('dialog[open]')].at(-1)||document.body).innerText),
  async tap(s){assert(await page.evaluate(s=>{const e=[...document.querySelectorAll(s)].find(e=>e.checkVisibility());e?.click();return !!e},s),'missing '+s);await page.clock.runFor(700)},
  async begin(i){await g.tap(i?'[data-do=nextDayLevel]':'[data-do=daily0]');if(await g.has('dialog[open] #ok'))await g.tap('dialog[open] #ok');assert(await g.has('[data-do=physical]'),'level '+(i+1)+' did not open')},
  async solve(i){for(const m of route(i))await g.tap(`[data-do=${m}]`);await g.wait(1500)},
  async end(){await g.tap('[data-do=endDay]');await g.tap('dialog[open] #ok')},
  saved:()=>page.evaluate(()=>JSON.parse(localStorage.getItem('studio3.single.v1'))),
  slots:async()=>(await g.saved()).official[day]};
 await g.wait(500);if(await g.has('[data-do=dailyFive]'))await g.tap('[data-do=dailyFive]');return g
 };
 const g=await open();
 try{await run(g);assert.deepEqual(errors,[])}finally{await context.close()}
}
const tests={
 'reset keeps Daily time running and the next input interrupts the animation':async g=>{
  await g.begin(0);
  const key=['side0','side1','side2'].find(k=>!route(0).includes(k));
  await g.tap('[data-do='+key+']');await g.wait(2000);
  const before=await g.page.innerText('#soloTime');
  await g.page.emulateMedia({reducedMotion:'no-preference'});
  assert(await g.page.evaluate(()=>{document.querySelector('[data-do=reset]').click();return !!document.querySelector('.resetReplay')}));
  await g.tap('[data-do='+key+']');assert(!await g.has('.resetReplay'));
  await g.wait(250);assert((await g.page.innerText('#soloTime'))<before);
  assert.match(await g.page.innerText('.solveTrack'),/Moves 1/);
  await g.tap('[data-do=reset]');await g.wait(300);
  await g.solve(0);assert((await g.slots())[0]>=2500)
 },
 'the start message warns that running out of time ends the day':async g=>{
  await g.tap('[data-do=daily0]');assert.match(await g.text(),/If time runs out, today’s challenge ends\./)},
 'running out of time ends the day':async g=>{
  await g.begin(0);await g.wait(301000);assert.match(await g.text(),/Time’s up!/);assert(!await g.has('[data-do=nextDayLevel]'))},
 'a mistaken tap can be taken back, and the time since the tap counts':async g=>{
  await g.begin(0);await g.tap('[data-do=physical]');
  assert.equal(typeof (await g.slots())[0],'number');
  await g.wait(30000);await g.tap('[data-do=notFinished]');
  assert.equal(typeof (await g.slots())[0],'object');
  const left=await g.page.locator('#soloTime').innerText();assert.match(left,/^04:2\d/);
  await g.solve(0);assert.match(await g.text(),/Solved on screen/);assert.match(await g.text(),/Perfect so far!/)},
 'going back keeps the turns already made':async g=>{
  await g.begin(0);await g.solve(0);await g.begin(1);await g.tap('[data-do='+route(1)[0]+']');await g.tap('[data-do=physical]');await g.tap('[data-do=notFinished]');
  assert.match(await g.text(),/Moves 1/)},
 'going back is not offered after continuing, or for a screen solve':async g=>{
  await g.begin(0);await g.tap('[data-do=physical]');await g.begin(1);await g.solve(1);assert(!await g.has('[data-do=notFinished]'));
  assert.equal(typeof (await g.slots())[0],'number')},
 'taking back a finish after the level limit removes it and ends the day':async g=>{
  await g.begin(0);await g.solve(0);await g.begin(1);await g.wait(290000);await g.tap('[data-do=physical]');await g.wait(12000);
  await g.tap('[data-do=notFinished]');assert.match(await g.text(),/this level won’t count/);await g.tap('dialog[open] #ok');
  const d=await g.saved();assert(d.official[day][0]);assert.equal(d.official[day][1],0);assert(!d.dailyLog[day][1]);assert.deepEqual(d.dailyEnd,{day,reason:'timeout'});
  assert.match(await g.text(),/Time’s up!/);assert.match(await g.text(),/Easy crown · 1 \/ 5/)},
 'taking back a finish after the total limit removes it and ends the day':async g=>{
  for(let i=0;i<2;i++){await g.begin(i);await g.wait(280000);await g.tap('[data-do=physical]')}
  await g.begin(2);await g.wait(20000);await g.tap('[data-do=physical]');await g.wait(20000);
  await g.tap('[data-do=notFinished]');await g.tap('dialog[open] #ok');
  const d=await g.saved();assert.deepEqual(d.official[day].map(Boolean),[true,true,false,false,false]);assert.equal(d.dailyEnd.reason,'timeout')},
 'a fifth level taken back too late stops counting':async g=>{
  for(let i=0;i<4;i++){await g.begin(i);await g.solve(i)}
  await g.begin(4);await g.tap('[data-do=physical]');await g.wait(301000);await g.tap('[data-do=notFinished]');await g.tap('dialog[open] #ok');
  assert.equal((await g.slots())[4],0);assert.match(await g.text(),/Expert crown · 4 \/ 5/)},
 'a real finish stands if the player decides not to go back':async g=>{
  await g.begin(0);await g.tap('[data-do=physical]');await g.wait(301000);await g.tap('[data-do=notFinished]');await g.tap('dialog[open] [data-close]');
  assert.equal(typeof (await g.slots())[0],'number');assert(!(await g.saved()).dailyEnd);assert(!await g.has('[data-do=notFinished]'))},
 'another tab finishing a later level cancels going back':async g=>{
  for(let i=0;i<3;i++){await g.begin(i);await g.solve(i)}
  await g.begin(3);await g.tap('[data-do=physical]');
  const other=await g.open();await other.tap('[data-do=daily4]');if(await other.has('dialog[open] #ok'))await other.tap('dialog[open] #ok');await other.tap('[data-do=physical]');
  await g.wait(500);assert(!await g.has('[data-do=notFinished]'));
  assert((await g.slots()).every(v=>typeof v==='number'))},
 'another tab starting a later level cancels going back':async g=>{
  await g.begin(0);await g.tap('[data-do=physical]');
  // Hold back the storage message, so the check made at the press is what counts.
  await g.page.evaluate(()=>{window.holdStorage=true});
  const other=await g.open();await other.tap('[data-do=daily1]');if(await other.has('dialog[open] #ok'))await other.tap('dialog[open] #ok');
  await g.tap('[data-do=notFinished]');const row=await g.slots();assert.equal(typeof row[0],'number');assert.equal(typeof row[1],'object')},
 'the last level can be taken back until another button is pressed':async g=>{
  for(let i=0;i<4;i++){await g.begin(i);await g.solve(i)}
  await g.begin(4);await g.tap('[data-do=physical]');assert(await g.has('[data-do=notFinished]'));
  await g.tap('[data-do=notFinished]');assert(await g.has('[data-do=physical]'));
  await g.tap('[data-do=physical]');await g.tap('[data-do=daily4]');await g.tap('[data-do=hub]');assert(!await g.has('[data-do=notFinished]'))},
 'the crown is named after the highest perfect level':async g=>{
  for(let i=0;i<3;i++){await g.begin(i);await g.solve(i)}
  assert(!/Hard crown/.test(await g.text()));await g.end();
  assert.match(await g.text(),/Hard crown · 3 \/ 5/);assert.match(await g.text(),/Minimum moves on every level you solved/)},
 'all five earn gold':async g=>{
  for(let i=0;i<5;i++){await g.begin(i);await g.solve(i)}
  assert.match(await g.text(),/Gold crown · 5 \/ 5/);assert.match(await g.text(),/All five in the minimum moves!/)},
 'extra moves lose the crown':async g=>{
  await g.begin(0);await g.solve(0);await g.begin(1);
  // Three turns the wrong way end in the same place as one the right way.
  const [first,...rest]=route(1),wrong=first.startsWith('side')?first.replace('side','prime'):first.replace('prime','side');
  for(const m of [wrong,wrong,wrong,...rest])await g.tap(`[data-do=${m}]`);await g.wait(1500);
  assert.match(await g.text(),/Solved on screen/);assert.match(await g.text(),/Moves 4\s+Minimum moves 2/);
  assert(!/Perfect so far/.test(await g.text()));await g.end();assert(!/crown/i.test(await g.text().then(t=>t.split('How to play')[0])))},
 'a real-cube level means no crown':async g=>{
  await g.begin(0);await g.solve(0);await g.begin(1);await g.tap('[data-do=physical]');await g.end();
  assert(!/crown/i.test((await g.text()).split('How to play')[0]))},
 'perfect levels before time runs out still earn a crown':async g=>{
  await g.begin(0);await g.solve(0);await g.begin(1);await g.solve(1);await g.begin(2);await g.wait(301000);
  assert.match(await g.text(),/Time’s up!/);assert.match(await g.text(),/Medium crown · 2 \/ 5/)},
 'colour symbols appear on the target':async g=>{
  await g.tap('#options');await g.tap('#marks');await g.page.evaluate(()=>document.querySelector('#settings').close());
  await g.begin(0);assert.match(await g.page.locator('.solveGoal .face').innerText(),/[●▲★◆■○]/)}
};
let failed=0;
await Promise.all([0,1,2,3,4,5].map(async n=>{for(const [i,[name,run]] of Object.entries(tests).entries())if(i%6===n)try{await game(run);console.log('ok   '+name)}catch(e){failed++;console.log('FAIL '+name+'\n     '+e.message.split('\n').slice(0,6).join('\n     '))}}));
await browser.close();server.close();
console.log(failed?failed+' failed':Object.keys(tests).length+' passed');process.exitCode=failed?1:0;

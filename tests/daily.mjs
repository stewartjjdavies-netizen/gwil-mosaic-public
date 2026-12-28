// Plays Daily Five in a simulated phone browser. Run: node tests/daily.mjs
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
 const page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.clock.install({time:now});await page.goto(url);
 const g={page,
  wait:ms=>page.clock.runFor(ms),
  has:s=>page.evaluate(s=>[...document.querySelectorAll(s)].some(e=>e.checkVisibility()),s),
  text:()=>page.evaluate(()=>([...document.querySelectorAll('dialog[open]')].at(-1)||document.body).innerText),
  async tap(s){assert(await page.evaluate(s=>{const e=[...document.querySelectorAll(s)].find(e=>e.checkVisibility());e?.click();return !!e},s),'missing '+s);await page.clock.runFor(700)},
  async begin(i){await g.tap(i?'[data-do=nextDayLevel]':'[data-do=daily0]');if(await g.has('dialog[open] #ok'))await g.tap('dialog[open] #ok');assert(await g.has('[data-do=physical]'),'level '+(i+1)+' did not open')},
  async solve(i){for(const m of route(i))await g.tap(`[data-do=${m}]`);await g.wait(1500)},
  async end(){await g.tap('[data-do=endDay]');await g.tap('dialog[open] #ok')},
  slots:()=>page.evaluate(d=>JSON.parse(localStorage.getItem('studio3.single.v1')).official[d],day)};
 await g.wait(500);
 try{await run(g);assert.deepEqual(errors,[])}finally{await context.close()}
}
const tests={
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
 'going back too late leaves the level finished':async g=>{
  await g.begin(0);await g.tap('[data-do=physical]');await g.wait(300000);await g.tap('[data-do=notFinished]');
  assert.equal(typeof (await g.slots())[0],'number');assert(!/Time’s up/.test(await g.text()))},
 'the last level can be taken back until another button is pressed':async g=>{
  for(let i=0;i<4;i++){await g.begin(i);await g.solve(i)}
  await g.begin(4);await g.tap('[data-do=physical]');assert(await g.has('[data-do=notFinished]'));
  await g.tap('[data-do=notFinished]');assert(await g.has('[data-do=physical]'));
  await g.tap('[data-do=physical]');await g.tap('[data-do=daily4]');await g.tap('[data-do=hub]');assert(!await g.has('[data-do=notFinished]'))},
 'the crown is named after the highest perfect level':async g=>{
  for(let i=0;i<3;i++){await g.begin(i);await g.solve(i)}
  assert(!/Hard crown/.test(await g.text()));await g.end();
  assert.match(await g.text(),/Hard crown · 3 \/ 5/);assert.match(await g.text(),/Every level in the minimum moves!/)},
 'all five earn gold':async g=>{
  for(let i=0;i<5;i++){await g.begin(i);await g.solve(i)}
  assert.match(await g.text(),/Gold crown · 5 \/ 5/);assert.match(await g.text(),/All five in the minimum moves!/)},
 'extra moves lose the crown':async g=>{
  await g.begin(0);await g.solve(0);await g.begin(1);
  // Turning the back face never changes the front, so it only adds a move.
  const [first,...rest]=route(1);await g.tap(`[data-do=${first}]`);await g.tap('[data-do=side5]');for(const m of rest)await g.tap(`[data-do=${m}]`);await g.wait(1500);
  if(await g.has('[data-do=physical]')){await g.tap('[data-do=physical]')}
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
await Promise.all([0,1,2,3].map(async n=>{for(const [i,[name,run]] of Object.entries(tests).entries())if(i%4===n)try{await game(run);console.log('ok   '+name)}catch(e){failed++;console.log('FAIL '+name+'\n     '+e.message.split('\n').slice(0,6).join('\n     '))}}));
await browser.close();server.close();
console.log(failed?failed+' failed':Object.keys(tests).length+' passed');process.exitCode=failed?1:0;

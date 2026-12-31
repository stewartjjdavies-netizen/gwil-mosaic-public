// Rate me: the deciding part on its own, then played in the real game. Run with: node tests/rate.mjs [folder for pictures]. ONLY=<part of a name> runs one.
import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';import {createServer} from 'node:http';import {createRequire} from 'node:module';
import '../learn.js';
const {CubeLearn:L}=globalThis,{chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),shots=process.argv[2];
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1)||'index.html';try{s.setHeader('Content-Type',{html:'text/html',js:'text/javascript'}[n.split('.').pop()]||'application/octet-stream');s.end(await readFile(new URL(n,root)))}catch{s.statusCode=404;s.end()}}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));const browser=await chromium.launch();
const places=[...L.stages.map(v=>v[1]),''];
async function game({size=[390,844],lang,learn}={}){
 const context=await browser.newContext({viewport:{width:size[0],height:size[1]},reducedMotion:'reduce',hasTouch:true,serviceWorkers:'block',deviceScaleFactor:shots?2:1}),errors=[];context.setDefaultTimeout(9000);
 // Keep a copy of each cube, so the test can work out an answer.
 await context.addInitScript(()=>Object.defineProperty(window,'CubeLearn',{configurable:true,set(v){const plan=v.lessons;v.lessons=kit=>{const r=plan(kit);window.kit=kit;for(const c of Object.values(r)){const f=c.fresh;if(f)c.fresh=(...a)=>{window.rules=c;return window.example=f(...a)}}return r};Object.defineProperty(window,'CubeLearn',{value:v})}}));
 const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');await page.waitForSelector('.versus');
 if(lang)await page.evaluate(l=>document.querySelector('#language button[lang="'+l+'"]').click(),lang);
 const t={page,errors,tap:s=>page.tap(`#solo [data-do=${s}]`),text:()=>page.innerText('#solo'),saved:()=>page.evaluate(()=>window.single.backup().learn),shot:n=>shots&&page.screenshot({path:`${shots}/rate-${n}.png`}),
  press:async m=>{if(m==='x2')return t.tap('learnOver');for(let n=m.endsWith('2')?2:1;n--;)await t.tap(m[0]==='y'?'learnSpin'+(m==="y'"?1:0):(m.endsWith("'")?'prime':'side')+'RLUDFB'.indexOf(m[0]))},
  solve:async()=>{for(const m of await page.evaluate(()=>{const {start,goal}=window.example,out=[];let s=start;while(!rules.passed(start,s,goal))for(const m of rules.advise(s,start,goal).moves){out.push(m);s=kit.turn(s,m)}return out}))await t.press(m);await page.waitForSelector('.learnNext')},
  // Every solve goes on to the next cube, or to the result.
  did:async(n=1)=>{while(n--){await t.solve();await t.tap('learnNext')}},
  begin:async k=>{await t.tap('learn');await t.tap('learnRate');await t.tap('learnRate'+k);await t.tap('learnRateSkip')},
  done:async()=>{assert.deepEqual(errors,[]);await context.close()}};return t}
const tests={
 'someone who can do everything up to one stage is always placed there':()=>{
  for(let can=0;can<=7;can++)for(const start of [1,2,3]){
   let r=L.rating(start);while(r.place===undefined){assert(r.cubes<14);r=L.rate(r,r.at<can?'did':'no')}
   assert.equal(r.place,places[can],`can ${can}, from ${start}`);assert.equal(r.reached,can);
   // The stage they're placed after was done twice. The one they're sent to was refused.
   if(can)assert(r.got[can-1]>=2);if(can<7)assert(r.missed[can]>=2);assert(r.cubes<=7,`${r.cubes} cubes`)}
  // The best solver, starting where "I can solve the whole cube" starts, does five.
  let r=L.rating(3);while(r.place===undefined)r=L.rate(r,'did');assert.equal(r.cubes,5)},
 'one bad cube doesn’t send anyone down':()=>{
  for(let can=1;can<=7;can++)for(let slip=0;slip<5;slip++){let r=L.rating(2),n=0;while(r.place===undefined)r=L.rate(r,n++===slip&&r.at<can?'another':r.at<can?'did':'no');assert.equal(r.place,places[can])}},
 'any mixture of answers comes to an end somewhere sensible':()=>{
  let seed=5;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;let most=0;
  for(let k=0;k<20000;k++){let r=L.rating(1+k%3);while(r.place===undefined){r=L.rate(r,['did','another','real','no'][rnd()*4|0]);assert(r.cubes<40)}
   most=Math.max(most,r.cubes);const i=places.indexOf(r.place);assert(i>=0);if(i)assert(r.got[i-1]>1||r.real[i-1],'nobody is placed above something they never showed');if(i<7)assert(r.missed[i]>1)}
  assert(most<=24,most+' cubes')},
 'their word for a real cube is taken, but isn’t called From memory':async()=>{
  let r=L.rating(2);r=L.rate(r,'real');assert.equal(r.at,3);r=L.rate(r,'no');assert.equal(r.place,'yellow');
  const t=await game();await t.begin(2);await t.tap('learnRateReal');await t.tap('learnRateNo');assert.match(await t.text(),/You can solve two layers[^]*Yellow cross[^]*taken your word/);
  const s=await t.saved();assert.equal(s.rate.place,'yellow');assert.equal(s.best?.middle,undefined);await t.done()},
 'the latest answer stands, whichever order saves are joined in':()=>{
  const a={rate:{place:'sune',at:5}},b={rate:{place:'',at:9}},m=L.merge(a,b);assert.deepEqual(m.rate,{place:'',at:9});assert.deepEqual(L.merge(b,a),m);assert.deepEqual(L.merge(m,{}),m);
  const x={rate:{place:'sune',at:5}},y={rate:{place:'lefty',at:5}};assert.deepEqual(L.merge(x,y),L.merge(y,x));assert.equal(L.merge({},{}).rate,undefined);assert(!('rate' in L.clean({})))},
 'a new player can say so and go straight to Daisy':async()=>{
  const t=await game();await t.tap('learn');assert.match(await t.text(),/Start\s*Daisy[^]*Solved one before\? Rate me/);await t.shot('learn');await t.tap('learnRate');await t.shot('ask');await t.tap('learnRateNever');assert.match(await t.text(),/Where you’re aiming/);
  await t.page.tap('#solo .bar button');await t.page.tap('#dailyLaunch');assert.match(await t.text(),/Start\s*Daisy/);assert.doesNotMatch(await t.text(),/Solved one before|Skipped/);assert.match(await t.text(),/Rate me\s*Find my place/);await t.done()},
 'a solver warms up, does five cubes and is told so':async()=>{
  const t=await game();await t.tap('learn');await t.tap('learnRate');await t.tap('learnRate3');assert.match(await t.text(),/Warm up[^]*Two turns from solved/);await t.shot('warm');
  await t.press("R'");await t.press("F'");await t.page.waitForSelector('.learnNext');assert.match(await t.text(),/how it turns/);assert.equal(await t.saved(),undefined,'the warm-up is not kept');await t.tap('learnNext');
  assert.match(await t.text(),/Make a yellow cross on top/);assert.doesNotMatch(await t.text(),/Hint|Righty|Sune|Niklas|\d:\d\d/);await t.shot('cube');await t.did(4);assert.match(await t.text(),/Solve the cube/);await t.did(1);
  assert.match(await t.text(),/You can solve a cube![^]*Try Par Five Solve/);assert.doesNotMatch(await t.text(),/taken your word|name Righty/);await t.shot('solver');
  const s=await t.saved();assert.equal(s.rate.place,'');assert(s.best.twist.memory);assert.equal(s.best.yellow?.memory,undefined,'once isn’t From memory');
  await t.tap('learn');assert.match(await t.text(),/1\. Daisy\s*Skipped[^]*12\. Twist the corners\s*✓ From memory/);await t.page.tap('#dailyLaunch');assert.match(await t.text(),/Learn\s*Solved!/);await t.done()},
 'someone stuck half way is placed there, and Learn carries on from it':async()=>{
  const t=await game();await t.begin(2);assert.match(await t.text(),/Finish the middle layer/);await t.tap('learnRateAnother');assert.match(await t.text(),/Finish the middle layer/,'another of the same');
  await t.did(1);assert.match(await t.text(),/yellow cross on top/);await t.tap('learnRateNo');assert.match(await t.text(),/Finish the middle layer/,'one more to be sure');await t.did(1);
  assert.match(await t.text(),/You can solve two layers[^]*Your next lesson is Yellow cross[^]*name Righty\. That’s R U R′ U′/);await t.shot('placed');assert((await t.saved()).best.middle.memory);
  await t.page.reload();await t.page.waitForSelector('.versus');assert.match(await t.text(),/Learn\s*Yellow cross/);await t.tap('learn');assert.match(await t.text(),/Start\s*Yellow cross[^]*1\. Daisy\s*Skipped[^]*6\. Middle layer\s*✓ From memory[^]*7\. Yellow cross\s*New/);
  // A skipped lesson still opens, and the whole thing can be done again from the start.
  await t.tap('learnOpen2');await t.tap('learnGo');assert.match(await t.text(),/Righty/);await t.page.tap('#dailyLaunch').catch(()=>{});await t.done()},
 'leaving part way keeps the place, and they can start from the beginning':async()=>{
  const t=await game();await t.begin(1);assert.match(await t.text(),/Put a white corner in/);await t.did(1);await t.page.tap('#solo .bar button');assert.match(await t.text(),/Carry on where I was/);await t.tap('learnRateOn');assert.match(await t.text(),/Finish the middle layer/);
  await t.tap('learnRateNo');await t.did(1);assert.match(await t.text(),/You can finish the white layer[^]*Your next lesson is Lefty/);await t.tap('learnRateNever');assert.match(await t.text(),/Where you’re aiming/);assert.equal((await t.saved()).rate.place,'daisy');await t.done()},
 'solving it another way counts too':async()=>{
  const t=await game();await t.begin(3);
  // Go all round the houses first: turns that undo themselves, then the answer.
  for(const m of ['B','L',"L'","B'",'U',"U'"])await t.press(m);await t.did(1);assert.match(await t.text(),/Match the sides/);await t.done()},
 'it fits small screens':async()=>{
  for(const [size,lang] of [[[320,568]],[[360,740],'cy'],[[844,390]]]){const t=await game({size,lang}),fit=async n=>{assert(await t.page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),n+' '+size);await t.shot(n+'-'+size[0])};
   await t.tap('learn');await fit('page');await t.tap('learnRate');await fit('ask');await t.tap('learnRate3');await fit('warm');await t.tap('learnRateSkip');await fit('cube');
   if(size[0]===360)assert(await t.page.evaluate(()=>[...document.querySelectorAll('.rateTools button')].every(b=>b.getBoundingClientRect().bottom<=innerHeight+90)),'the last buttons are close by');
   await t.tap('learnRateReal');await t.tap('learnRateNo');await fit('placed');await t.done()}},
};
let bad=0;const list=Object.entries(tests).filter(([n])=>!process.env.ONLY||n.includes(process.env.ONLY)),total=list.length;
await Promise.all([0,1,2].map(async()=>{while(list.length){const [name,run]=list.shift();try{await run();console.log('ok '+name)}catch(e){bad++;console.log('FAIL '+name+' | '+(e.stack||e).slice(0,700))}}}));
console.log(bad?bad+' failed':total+' passed');await browser.close();server.close();process.exit(bad?1:0);

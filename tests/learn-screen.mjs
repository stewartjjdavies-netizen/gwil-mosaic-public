// Plays the lessons in the real game. Run with: node tests/learn-screen.mjs [folder for pictures]
import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';import {createServer} from 'node:http';import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),shots=process.argv[2];
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1)||'index.html';try{s.setHeader('Content-Type',{html:'text/html',js:'text/javascript'}[n.split('.').pop()]||'application/octet-stream');s.end(await readFile(new URL(n,root)))}catch{s.statusCode=404;s.end()}}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));const url='http://127.0.0.1:'+server.address().port+'/',browser=await chromium.launch(),DAY=86400000,noon=Date.UTC(2026,11,29,12);
async function player({width=390,height=844,now=noon,lang}={}){
 const context=await browser.newContext({viewport:{width,height},reducedMotion:'reduce',hasTouch:true,timezoneId:'UTC'}),errors=[];context.setDefaultTimeout(15000);
 // Keep a copy of each example, so the test can work out an answer without pressing Hint.
 await context.addInitScript(()=>Object.defineProperty(window,'CubeLearn',{configurable:true,set(v){
  const plan=v.lessons;v.lessons=kit=>{const r=plan(kit);window.kit=kit;for(const c of Object.values(r))for(const k of ['make','fresh']){const f=c[k];c[k]=(...a)=>{window.rules=c;return window.example=f(...a)}}return r};
  Object.defineProperty(window,'CubeLearn',{value:v})}}));
 const tab=async()=>{const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));await page.clock.install({time:now});await page.goto(url);await page.waitForSelector('.versus');if(lang)await page.evaluate(l=>document.querySelector('#language button[lang="'+l+'"]').click(),lang);
  const t={page,tap:s=>page.tap(`#solo [data-do=${s}]`),text:()=>page.innerText('#solo'),seen:s=>page.isVisible(s),saved:()=>page.evaluate(()=>window.single.backup().learn),
   later:days=>page.clock.setFixedTime(now+days*DAY),
   // Press whatever is lit until the corner is in.
   follow:async()=>{for(let n=0;n<80&&!await page.locator('.learnNext').count();n++){const k=page.locator('#solo .learnNow');if(await k.count())await k.tap();else await page.clock.runFor(300)}assert(await page.locator('.learnNext').count(),'never finished')},
   answer:()=>page.evaluate(()=>{const {start,goal}=window.example,out=[];let s=start;while(!rules.passed(start,s,goal))for(const m of rules.advise(s).moves){out.push(m);s=kit.turn(s,m)}return out}),
   press:async m=>{for(let n=m.endsWith('2')?2:1;n--;)await t.tap(m[0]==='y'?'learnSpin'+(m==="y'"?1:0):(m.endsWith("'")?'prime':'side')+'RLUDFB'.indexOf(m[0]))},
   alone:async()=>{assert(!await page.locator('.learnNow').count(),'no prompts');for(const m of await t.answer())await t.press(m);await page.clock.runFor(1300);await page.waitForSelector('.learnNext')},
   open:async(skill='corner')=>{await t.tap('learn');await t.tap('learnOpen'+['daisy','cross','corner'].indexOf(skill))},
   lessonTo:async(step,skill)=>{await t.open(skill);await t.tap('learnGo');for(let k=0;k<step;k++){await t.follow();await t.tap('learnNext')}}};return t};
 return {tab,context,errors,close:async()=>{assert.deepEqual(errors,[]);await context.close()}}
}
const tests={
 'the whole lesson, to From memory':async()=>{
  const p=await player(),t=await p.tab();await t.open();assert.match(await t.text(),/White corners[^]*Start\s*6 short steps/);await t.tap('learnGo');assert.match(await t.text(),/Put this corner in the gap/);
  await t.tap('prime0');assert.match(await t.text(),/Not that one/);await t.follow();assert.match(await t.text(),/That was one Righty/);assert.equal((await t.saved()).best.corner.step,1);await t.tap('learnNext');
  for(let k=1;k<5;k++){await t.follow();await t.tap('learnNext')}
  assert.match(await t.text(),/No prompts this time/);await t.alone();assert.match(await t.text(),/One more like that/);await t.tap('learnNext');await t.alone();await t.tap('learnNext');assert.match(await t.text(),/From memory!/);
  await t.tap('learn');assert.match(await t.text(),/3\. White corners\s*✓ From memory/);await t.tap('learnOpen2');assert.match(await t.text(),/On screen\s*From memory/);assert.match(await t.text(),/Come back tomorrow/);assert(!await t.seen('.hubLead'),'nothing to nag about');
  const {best,log}=await t.saved();assert.equal(best.corner.step,6);assert.equal(Object.values(log).filter(v=>v.kind==='g').length,5);assert.equal(Object.values(log).filter(v=>v.kind==='o'&&v.ok).length,2);
  await t.page.tap('#dailyLaunch');await t.page.tap('#dailyLaunch');assert.match(await t.text(),/Learn\s*Daisy/);assert.match(await t.text(),/Start a streak/,'learning leaves the streak alone');await p.close()},
 'daisy, then white cross, from nothing to From memory':async()=>{
  const p=await player(),t=await p.tab();assert.match(await t.text(),/Learn\s*Daisy/);await t.tap('learn');assert.match(await t.text(),/Start\s*Daisy[^]*1\. Daisy\s*New[^]*2\. White cross\s*New[^]*3\. White corners\s*New/);await t.tap('learnGo');
  assert.match(await t.text(),/One petal is missing/);await t.tap('side2');assert.match(await t.text(),/Not that one/);await t.follow();assert.match(await t.text(),/Just like that/);await t.tap('learnNext');
  assert.match(await t.text(),/Make room first/);for(let k=1;k<5;k++){await t.follow();await t.tap('learnNext')}
  for(let k=0;k<2;k++){assert.match(await t.text(),/Make a daisy/);await t.alone();assert.match(await t.text(),/It’s a daisy/);await t.tap('learnNext')}
  assert.match(await t.text(),/From memory![^]*Next: White cross/);await t.tap('learnOn');assert.match(await t.text(),/Turn this petal down/);
  for(let k=0;k<4;k++){await t.follow();await t.tap('learnNext')}
  assert.match(await t.text(),/The daisy is ready/);await t.alone();await t.tap('learnNext');assert.match(await t.text(),/all mixed up/);await t.alone();await t.tap('learnNext');assert.match(await t.text(),/From memory![^]*Next: White corners/);
  const {best}=await t.saved();assert.deepEqual([best.daisy.step,best.cross.step,best.corner],[6,5,undefined]);await t.tap('learn');assert.match(await t.text(),/1\. Daisy\s*✓ From memory[^]*2\. White cross\s*✓ From memory/);
  await t.page.tap('#dailyLaunch');assert.match(await t.text(),/Learn\s*White corners/);await t.tap('dailyStats');assert.match(await t.page.innerText('#scoreHub'),/Learn\s*2 \/ 3 · White corners/);await p.close()},
 'daisy and cross: your own way, half turns, hints, undo and very fast taps':async()=>{
  const p=await player(),t=await p.tab();await t.open('cross');await t.tap('learnGo');await t.page.evaluate(()=>{for(let n=5;n--;)document.querySelector('#solo [data-do=side4]').click()});await t.page.clock.runFor(1300);assert.match(await t.text(),/One petal is down/);await t.tap('learnNext');
  for(let k=1;k<4;k++){await t.follow();await t.tap('learnNext')}
  // Turning the front the other way twice is just as good, and a hint half way down finishes the job.
  await t.press("F'");await t.tap('undo');await t.press('F');await t.tap('reset');
  const way=await t.answer();assert(way.length);for(const m of way.slice(0,way.indexOf('F2')))await t.press(m);await t.press("F'");await t.tap('learnHint');assert.match(await t.text(),/And once more/);await t.follow();assert.match(await t.text(),/doesn’t count/);
  assert.equal(Object.values((await t.saved()).log).filter(v=>v.skill==='cross'&&v.kind==='o'&&!v.ok).length,1);
  await t.page.tap('#solo .bar button');await t.tap('learnCube');assert.match(await t.text(),/white cross/);await t.tap('learnYes');assert.match(await t.text(),/White cross[^]*✓ Done/);await p.close()},
 'a hint shows the way but never counts, even if you leave':async()=>{
  const p=await player(),t=await p.tab();await t.lessonTo(5);await t.tap('learnHint');assert(await t.page.locator('.learnNow').count());let log=Object.values((await t.saved()).log);assert.equal(log.filter(v=>v.kind==='o'&&!v.ok).length,1);
  await t.follow();assert.match(await t.text(),/doesn’t count/);await t.tap('learnNext');assert.match(await t.text(),/No prompts/);await t.page.tap('#solo .bar button');assert.match(await t.text(),/On screen\s*Followed/);
  log=Object.values((await t.saved()).log);assert(!log.some(v=>v.kind==='o'&&v.ok));await p.close()},
 'any way of putting it in counts, and undo, reset and the keyboard work':async()=>{
  const p=await player(),t=await p.tab();await t.lessonTo(5);const path=await t.answer(),keys=async m=>{for(let n=m.endsWith('2')?2:1;n--;)await t.page.keyboard.press((m.endsWith("'")?'Shift+':'')+m[0].toLowerCase())};
  await keys('F');await keys('D');assert.match(await t.text(),/cross is broken/);await t.page.keyboard.press('Backspace');await t.tap('undo');assert(await t.page.isDisabled('#solo [data-do=undo]'));
  await keys('B');await t.tap('reset');assert(await t.page.isDisabled('#solo [data-do=undo]'));
  for(const m of path)if(m[0]==='y')await t.press(m);else await keys(m);await t.page.clock.runFor(1300);assert.match(await t.text(),/No help at all/);
  // A corner whose white faces the front goes in with Righty backwards too.
  for(let k=0;k<40;k++){await t.page.tap('#solo .bar button');await t.tap('learnGo');const way=await t.page.evaluate(()=>{const {start}=window.example,a=rules.advise(start);if(a.say!=='righty'||a.goes!==5)return;return rules.passed(start,['U','R',"U'","R'"].reduce(kit.turn,start))});if(way===undefined)continue;assert(way);for(const m of ['U','R',"U'","R'"])await t.press(m);await t.page.clock.runFor(1300);assert.match(await t.text(),/The corner is in/);break}
  await p.close()},
 'stopping part way carries on from the same step':async()=>{
  const p=await player(),t=await p.tab();await t.lessonTo(2);await t.page.reload();await t.page.waitForSelector('.versus');assert.match(await t.text(),/Learn\s*Carry on/);await t.tap('learn');assert.match(await t.text(),/White corners · step 3 of 6/);await t.tap('learnGo');assert.match(await t.text(),/Find its gap/);await p.close()},
 'the next day it asks once, and remembering is kept':async()=>{
  const p=await player(),t=await p.tab();await t.lessonTo(5);for(let k=0;k<2;k++){await t.alone();await t.tap('learnNext')}
  await t.later(1);await t.page.reload();await t.page.waitForSelector('.versus');assert.match(await t.text(),/Learn\s*Daisy/,'the next lesson leads');await t.tap('learn');assert.match(await t.text(),/Practise again\s*White corners/);await t.tap('learnDue');
  for(let k=0;k<2;k++){await t.alone();await t.tap('learnNext')}assert.match(await t.text(),/Remembered!/);await t.tap('learn');assert(!await t.seen('#solo [data-do=learnDue]'));await t.tap('learnOpen2');assert.match(await t.text(),/in 2 days/);
  // Forgetting on day 3 takes nothing away, and comes round again the next day.
  await t.later(3);await t.page.reload();await t.page.waitForSelector('.versus');await t.tap('learn');await t.tap('learnDue');await t.tap('learnHint');await t.follow();await t.tap('learnNext');for(let k=0;k<2;k++){await t.alone();await t.tap('learnNext')}
  assert.match(await t.text(),/Nearly/);await t.tap('learn');await t.tap('learnOpen2');assert.match(await t.text(),/On screen\s*Remembered/);assert.match(await t.text(),/tomorrow/);await p.close()},
 'two tabs, a backup and a restore all agree':async()=>{
  const p=await player(),a=await p.tab();await a.lessonTo(5);for(let k=0;k<2;k++){await a.alone();await a.tap('learnNext')}
  await a.later(1);await a.page.reload();await a.page.waitForSelector('.versus');const b=await p.tab();await b.later(1);
  for(const t of [a,b]){await t.page.reload();await t.page.waitForSelector('.versus');await t.open();await t.tap('learnCheck')}
  await b.tap('learnHint');for(let k=0;k<2;k++){await a.alone();await a.tap('learnNext')}
  await b.page.reload();await b.page.waitForSelector('.versus');await b.open();assert.match(await b.text(),/tomorrow/,'the miss in the other tab still counts');
  // The other way round: passed in one tab first, then missed in the one still open.
  {const w=await player(),x=await w.tab();await x.lessonTo(5);for(let k=0;k<2;k++){await x.alone();await x.tap('learnNext')}const y=await w.tab();
   for(const t of [x,y]){await t.later(1);await t.page.reload();await t.page.waitForSelector('.versus');await t.open();await t.tap('learnCheck')}
   for(let k=0;k<2;k++){await x.alone();await x.tap('learnNext')}await y.tap('learnHint');await y.page.reload();await y.page.waitForSelector('.versus');await y.open();assert.match(await y.text(),/tomorrow/,'a later miss counts too');assert.match(await y.text(),/On screen\s*Remembered/);await w.close()}
  const saved=await a.page.evaluate(()=>window.single.backup()),q=await player({now:noon+DAY}),c=await q.tab();for(let k=0;k<2;k++)await c.page.evaluate(s=>window.single.restore(s),saved);
  assert.deepEqual(await c.saved(),saved.learn);await c.page.reload();await c.page.waitForSelector('.versus');assert.deepEqual(await c.saved(),saved.learn);await q.close();await p.close()},
 'a real cube is your own word, kept apart from the screen':async()=>{
  const p=await player(),t=await p.tab();await t.open();await t.tap('learnCube');assert.match(await t.text(),/Do Righty three times/);await t.tap('learnNo');assert.match(await t.text(),/Keep trying/);await t.tap('learnCube');await t.tap('learnYes');assert.match(await t.text(),/On my own cube\s*✓ Done/);assert(!/On screen/.test(await t.text()));
  await t.page.tap('#dailyLaunch');await t.page.tap('#dailyLaunch');assert.match(await t.text(),/Learn\s*Daisy/);await p.close()},
 'settings, language and leaving part way are safe':async()=>{
  const p=await player(),t=await p.tab();await t.lessonTo(2);await t.press("U'");await t.tap('solvePrefs');await t.page.tap('#solvePrefs .apply');assert.match(await t.text(),/Now do Righty/,'the cube is still where it was');
  await t.page.evaluate(()=>document.querySelector('#language button[lang=cy]').click());await t.page.tap('#solo .bar button');assert.match(await t.text(),/Dim ond yn Saesneg/);await t.tap('learnGo');assert.match(await t.text(),/Dim ond yn Saesneg/);await t.page.tap('#solo .bar button');await t.page.tap('#dailyLaunch');assert.match(await t.text(),/Dysgu[^]*Llygad y dydd/);await t.page.tap('#dailyLaunch');assert(await t.seen('.versus'));await t.tap('dailyStats');assert.match(await t.page.innerText('#scoreHub'),/Dysgu/);await t.page.click('#scoreHub [data-do=learn]');assert.match(await t.text(),/Dysgu/);await t.page.tap('#dailyLaunch');await t.tap('solves');await t.tap('cube0');await t.page.keyboard.press('r');assert.match(await t.text(),/Moves|Troadau/);await p.close()},
 'an extra tap at the end can’t get you stuck, with or without animation':async()=>{
  for(const reducedMotion of ['reduce','no-preference']){const p=await player(),t=await p.tab();await t.page.emulateMedia({reducedMotion});await t.open();await t.tap('learnGo');
   await t.page.evaluate(()=>{for(const k of ['side0','side2','prime0','prime2','side0','prime0','side2'])document.querySelector('#solo [data-do='+k+']').click()});
   assert.match(await t.text(),/Righty complete/);assert.equal(await t.page.locator('.learnNow').count(),0);await t.page.keyboard.press('r');await t.page.clock.runFor(1300);assert.match(await t.text(),/That was one Righty/);
   await t.tap('learnNext');assert.match(await t.text(),/Sometimes it takes three/);await p.close()}},
 'a clock put right after being wrong keeps the level and carries on':async()=>{
  const p=await player({now:noon+200*DAY}),t=await p.tab();await t.lessonTo(5);for(let k=0;k<2;k++){await t.alone();await t.tap('learnNext')}const backup=await t.page.evaluate(()=>window.single.backup());
  await t.later(-200);await t.page.reload();await t.page.waitForSelector('.versus');await t.open();assert.match(await t.text(),/tomorrow/);for(let k=0;k<2;k++)await t.page.evaluate(b=>window.single.restore(b),backup);
  await t.later(-199);await t.page.reload();await t.page.waitForSelector('.versus');await t.tap('learn');assert.match(await t.text(),/From memory[^]*Practise again/);await p.close()},
 'fits small phones':async()=>{
  await Promise.all([[320,568],[360,740],[390,844]].map(async([width,height])=>{
   const p=await player({width,height}),t=await p.tab(),fit=async(name,tall)=>{const r=await t.page.evaluate(()=>({wide:document.documentElement.scrollWidth-innerWidth,small:[...document.querySelectorAll('#solo button')].filter(b=>b.checkVisibility()).map(b=>{const r=b.getBoundingClientRect();return [b.innerText,r.width,r.height,r.right,b.scrollWidth-b.clientWidth]}).filter(([,w,h,r,o])=>w<43||h<43||r>innerWidth||o>1),end:document.querySelector('#solo').getBoundingClientRect().bottom,view:innerHeight}));if(shots)await t.page.screenshot({path:`${shots}/${width}-${name}.png`});assert(r.wide<=0,name+' too wide');assert.deepEqual(r.small,[],name);if(tall)assert(r.end<=r.view+2,name+' at '+width+' ends at '+r.end)};
   await t.tap('learn');await fit('page');
   for(const [n,skill,led] of [[0,'daisy',5],[1,'cross',4]]){await t.tap('learnOpen'+n);await fit(skill);await t.tap('learnGo');
    for(let k=0;k<led;k++){await fit(skill+(k+1),height>700);if(k===led-1&&height>700)for(let j=0;j<10&&await t.page.locator('#solo .learnNow').count();j++){await t.page.locator('#solo .learnNow').tap();await fit(skill+(k+1)+'-'+j,true)}await t.follow();if(k===0)await fit(skill+'-done',height>700);await t.tap('learnNext')}
    await fit(skill+'-own',height>700);await t.page.tap('#solo .bar button');await t.tap('learnCube');await fit(skill+'-cube');await t.page.tap('#dailyLaunch')}
   await t.tap('learnOpen2');await t.tap('learnGo');for(let k=0;k<5;k++){await fit('step'+(k+1),height>700);await t.follow();await t.tap('learnNext')}await fit('own',height>700);await t.tap('learnHint');await fit('hint');await t.page.tap('#solo .bar button');await t.tap('learnCube');await fit('cube');await p.close()}))}
};
const list=Object.entries(tests);let bad=0;
await Promise.all([0,1,2].map(async()=>{while(list.length){const [name,run]=list.shift();try{await run();console.log('ok '+name)}catch(e){bad++;console.log('FAIL '+name+' | '+(e.stack||e).slice(0,600))}}}));
console.log(bad?bad+' failed':Object.keys(tests).length+' passed');await browser.close();server.close();process.exit(bad?1:0);

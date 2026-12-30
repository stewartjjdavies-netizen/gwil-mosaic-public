// Plays the lessons in the real game. Run with: node tests/learn-screen.mjs [folder for pictures]
// It's long, so it can be shared out: PART=1/3, PART=2/3 and PART=3/3 between them run everything.
import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';import {createServer} from 'node:http';import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),shots=process.argv[2];
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1)||'index.html';try{s.setHeader('Content-Type',{html:'text/html',js:'text/javascript'}[n.split('.').pop()]||'application/octet-stream');s.end(await readFile(new URL(n,root)))}catch{s.statusCode=404;s.end()}}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));const url='http://127.0.0.1:'+server.address().port+'/',browser=await chromium.launch(),DAY=86400000,noon=Date.UTC(2026,11,29,12);
const order=['daisy','cross','righty','corner','lefty','middle','yellow','sune','edges','niklas','place','twist'];
async function player({width=390,height=844,now=noon,lang}={}){
 const context=await browser.newContext({viewport:{width,height},reducedMotion:'reduce',hasTouch:true,timezoneId:'UTC'}),errors=[];context.setDefaultTimeout(15000);
 // Keep a copy of each example, so the test can work out an answer without pressing Hint.
 await context.addInitScript(()=>Object.defineProperty(window,'CubeLearn',{configurable:true,set(v){
  const plan=v.lessons;v.lessons=kit=>{const r=plan(kit),find=r.own?.find;window.kit=kit;if(find)r.own.find=(now,...a)=>{window.held=now;return find(now,...a)};for(const c of Object.values(r))for(const k of ['make','fresh']){const f=c[k];c[k]=(...a)=>{window.rules=c;return window.example=f(...a)}}return r};
  Object.defineProperty(window,'CubeLearn',{value:v})}}));
 const tab=async()=>{const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));await page.clock.install({time:now});await page.goto(url);await page.waitForSelector('.versus');if(lang)await page.evaluate(l=>document.querySelector('#language button[lang="'+l+'"]').click(),lang);
  const t={page,keepAim:false,
   // Each lesson opens with where it's heading. Go past that, unless it's what's being tested. Buttons that go on wait a moment, in case of a double tap.
   tap:async(s,timeout)=>{await page.tap(`#solo [data-do=${s}]`,timeout?{timeout}:{});if(['learnGo','learnFirst','learnNext','learnOn','learnHint'].includes(s))await t.past()},
   // Each piece is introduced on a page of its own, too.
   past:async()=>{for(let n=0;!t.keepAim&&n<20&&await page.locator('#solo [data-do=learnReady]').count();n++){await page.evaluate(()=>document.querySelector('#solo [data-do=learnReady]')?.click());await page.clock.runFor(400)}},text:()=>page.innerText('#solo'),seen:s=>page.isVisible(s),saved:()=>page.evaluate(()=>window.single.backup().learn),
   // The sequence being done and its letters, whether it's on the path or, on your own, in blocks.
   row:()=>page.evaluate(()=>{const now=document.querySelector('#solo .trailNow');if(now)return now.innerText+(document.querySelector('#solo .trailTurns').innerText?':'+document.querySelector('#solo .trailTurns').innerText.replace(/\s+/g,''):'');return [...document.querySelectorAll('.learnRun>*')].map(e=>e.matches('.learnBlock')?e.querySelector('b').innerText+(e.matches('.open')?':'+[...e.querySelectorAll('span')].map(v=>v.innerText).join(''):''):e.innerText).join(' ')}),
   later:days=>page.clock.setFixedTime(now+days*DAY),
   // Press whatever is lit until the corner is in.
   follow:async hint=>{for(let n=0;n<80&&!await page.locator('.learnNext').count();n++){const k=page.locator('#solo .learnNow'),show=page.locator('#solo [data-do=learnShow]'),ready=page.locator('#solo [data-do=learnReady]');if(await ready.count()){await ready.tap();await page.clock.runFor(400)}else if(await k.count())await pressLit(t);else if(await show.count())await show.tap();else if(hint&&await page.locator('#solo [data-do=learnHint]:enabled').count())await page.tap('#solo [data-do=learnHint]');else await page.clock.runFor(300)}assert(await page.locator('.learnNext').count(),'never finished')},
   // What the chain says comes next, without pressing Show me.
   next:async()=>{await t.past();return page.evaluate(()=>{const el=(document.querySelector('#solo .learnRun .now')||document.querySelector('#solo .trailTurns .now')||document.querySelector('#solo .trailNow'))?.innerText.replace(/ cube| ×2/g,''),lit=document.querySelector('#solo .learnNow')?.dataset.do||{'⟲':'learnSpin0','⟳':'learnSpin1'}[document.querySelector('.learnBig b')?.innerText];
    // A page that's only for turning the whole cube has no path on it, just the lit key.
    if(!el&&lit)return {learnSpin0:'y',learnSpin1:"y'",learnOver:'x2'}[lit]||'RLUDFB'[lit.at(-1)]+(lit.startsWith('prime')?"'":'');return {'⟲':'y','⟳':"y'",'⇅':'x2'}[el]||el?.replace('′',"'")})},
   answer:()=>page.evaluate(()=>{const {start,goal}=window.example,out=[];let s=start;while(!rules.passed(start,s,goal))for(const m of rules.advise(s,start,goal).moves){out.push(m);s=kit.turn(s,m)}return out}),
   press:async(m,timeout)=>{await t.past();if(m==='x2')return t.tap('learnOver',timeout);for(let n=m.endsWith('2')?2:1;n--;)await t.tap(m[0]==='y'?'learnSpin'+(m==="y'"?1:0):(m.endsWith("'")?'prime':'side')+'RLUDFB'.indexOf(m[0]),timeout)},
   alone:async()=>{assert(!await page.locator('.learnNow').count(),'no prompts');for(const m of await t.answer()){if(await page.locator('.learnNext').count())break;await t.press(m,3000).catch(async e=>{if(!await page.locator('.learnNext').count())throw e})}await page.clock.runFor(1300);await page.waitForSelector('.learnNext')},
   open:async(skill='corner')=>{await t.tap('learn');await t.tap('learnOpen'+order.indexOf(skill))},
   lessonTo:async(step,skill)=>{await t.open(skill);await t.tap('learnGo');for(let k=0;k<step;k++){await t.follow();await t.tap('learnNext')}}};return t};
 return {tab,context,errors,close:async()=>{assert.deepEqual(errors,[]);await context.close()}}
}
// The corner is in before the last turn of its Righty, so the page can be over before that key is pressed. That's not a fault either.
// A step can finish between seeing the lit key and pressing it, and then the key is gone. Anything else is a fault.
const pressLit=t=>t.page.locator('#solo .learnNow').tap({timeout:3000}).then(()=>true,async e=>{if(await t.page.locator('.learnNext').count())return false;throw e});
const tests={
 'the whole lesson, to From memory':async()=>{
  const p=await player(),t=await p.tab();await t.open();assert.match(await t.text(),/White corners[^]*Start\s*6 short steps/);await t.tap('learnGo');assert.match(await t.text(),/Put it in the gap/);
  await t.tap('prime0');assert.match(await t.text(),/Not that one/);await t.follow();assert.match(await t.text(),/That was one Righty/);assert.equal((await t.saved()).best.corner.step,1);await t.tap('learnNext');
  for(let k=1;k<5;k++){await t.follow();await t.tap('learnNext')}
  assert.match(await t.text(),/No prompts this time/);await t.alone();assert.match(await t.text(),/One more like that/);await t.tap('learnNext');await t.alone();await t.tap('learnNext');assert.match(await t.text(),/From memory!/);
  await t.tap('learn');assert.match(await t.text(),/4\. White corners\s*✓ From memory/);await t.tap('learnOpen3');assert.match(await t.text(),/On screen\s*From memory/);assert.match(await t.text(),/Come back tomorrow/);assert(!await t.seen('.hubLead'),'nothing to nag about');
  const {best,log}=await t.saved();assert.equal(best.corner.step,6);assert.equal(Object.values(log).filter(v=>v.kind==='g').length,5);assert.equal(Object.values(log).filter(v=>v.kind==='o'&&v.ok).length,2);
  await t.page.tap('#dailyLaunch');await t.page.tap('#dailyLaunch');assert.match(await t.text(),/Learn\s*Daisy/);assert.match(await t.text(),/Start a streak/,'learning leaves the streak alone');await p.close()},
 'daisy, then white cross, from nothing to From memory':async()=>{
  const p=await player(),t=await p.tab();assert.match(await t.text(),/Learn\s*Daisy/);await t.tap('learn');assert.match(await t.text(),/Start\s*Daisy[^]*1\. Daisy\s*New[^]*2\. White cross\s*New[^]*3\. Righty\s*New[^]*4\. White corners\s*New[^]*5\. Lefty\s*New[^]*6\. Middle layer\s*New[^]*7\. Yellow cross\s*New[^]*8\. Sune\s*New[^]*9\. Match the edges\s*New[^]*10\. Niklas\s*New[^]*11\. Corners home\s*New[^]*12\. Twist the corners\s*New/);await t.tap('learnGo');
  assert.match(await t.text(),/One petal is missing/);await t.tap('side2');assert.match(await t.text(),/Not that one/);await t.follow();assert.match(await t.text(),/Just like that/);await t.tap('learnNext');
  assert.match(await t.text(),/Make room first/);for(let k=1;k<5;k++){await t.follow();await t.tap('learnNext')}
  for(let k=0;k<2;k++){assert.match(await t.text(),/Make a daisy/);await t.alone();assert.match(await t.text(),/It’s a daisy/);await t.tap('learnNext')}
  assert.match(await t.text(),/From memory![^]*Next: White cross/);await t.tap('learnOn');assert.match(await t.text(),/Now turn it down/);
  for(let k=0;k<4;k++){await t.follow();await t.tap('learnNext')}
  assert.match(await t.text(),/The daisy is ready/);await t.alone();await t.tap('learnNext');assert.match(await t.text(),/all mixed up/);await t.alone();await t.tap('learnNext');assert.match(await t.text(),/From memory![^]*Next: Righty/);
  const {best}=await t.saved();assert.deepEqual([best.daisy.step,best.cross.step,best.corner],[6,5,undefined]);await t.tap('learn');assert.match(await t.text(),/1\. Daisy\s*✓ From memory[^]*2\. White cross\s*✓ From memory/);
  await t.page.tap('#dailyLaunch');assert.match(await t.text(),/Learn\s*Righty/);await t.tap('dailyStats');assert.match(await t.page.innerText('#scoreHub'),/Learn\s*2 \/ 12 · Righty/);await p.close()},
 'daisy and cross: your own way, half turns, hints, undo and very fast taps':async()=>{
  const p=await player(),t=await p.tab();await t.open('cross');await t.tap('learnGo');await t.page.evaluate(()=>{for(let n=5;n--;)document.querySelector('#solo [data-do=side4]').click()});await t.page.clock.runFor(1300);assert.match(await t.text(),/One petal is down/);await t.tap('learnNext');
  for(let k=1;k<4;k++){await t.follow();await t.tap('learnNext')}
  // Turning the front the other way twice is just as good, and a hint half way down finishes the job.
  await t.press("F'");await t.tap('undo');await t.press('F');await t.tap('reset');
  const way=await t.answer();assert(way.length);for(const m of way.slice(0,way.indexOf('F2')))await t.press(m);await t.press("F'");await t.tap('learnHint');assert.match(await t.text(),/And once more/);
  // It helps with the one piece, then it's their go again. Asking each time gets to the end.
  for(let n=0;n<4&&!/Your go again/.test(await t.text());n++){if(await t.page.locator('#solo .learnNow').count())await pressLit(t);else await t.page.clock.runFor(1700)}assert.match(await t.text(),/Your go again/);await t.follow(true);assert.match(await t.text(),/doesn’t count/);
  assert.equal(Object.values((await t.saved()).log).filter(v=>v.skill==='cross'&&v.kind==='o'&&!v.ok).length,1);
  await t.page.tap('#solo .bar button');await t.tap('learnCube');assert.match(await t.text(),/white cross/);await t.tap('learnYes');assert.match(await t.text(),/White cross[^]*✓ Done/);await p.close()},
 'the help moves with the turn, stays for beginners, and can ease off in later lessons':async()=>{
  const p=await player(),t=await p.tab(),look=()=>t.page.evaluate(()=>({big:document.querySelector('.learnBig b')?.innerText||'',key:document.querySelector('#solo .learnNow')?.dataset.do||'',chain:document.querySelectorAll('.learnRun span,.trailRow li').length,now:document.querySelectorAll('.learnRun .now,.trailNow').length,show:!!document.querySelector('#solo [data-do=learnShow]')}));
  await t.page.emulateMedia({reducedMotion:'no-preference'});await t.open('daisy');await t.tap('learnGo');assert.deepEqual(await look(),{big:'R',key:'side0',chain:1,now:1,show:false});
  // The letter and its key grow while the cube rocks, and rest while it rests.
  const beats=await t.page.evaluate(()=>window.beats=[]);assert.deepEqual(beats,[]);await t.page.evaluate(()=>{new MutationObserver(()=>window.beats.push([document.querySelector('.learnBig').classList.contains('beat'),document.querySelector('#solo .learnNow').classList.contains('beat')].join())).observe(document.querySelector('.learnBig'),{attributes:true,attributeFilter:['class']})});
  for(let n=40;n--;)await t.page.clock.runFor(100);const seen=await t.page.evaluate(()=>window.beats);assert(seen.length>=3,'it keeps going');seen.forEach((v,k)=>assert.equal(v,k%2?'false,false':'true,true'));
  await t.page.emulateMedia({reducedMotion:'reduce'});await t.follow();await t.tap('learnNext');for(let k=1;k<5;k++){while(!await t.page.locator('.learnNext').count()){const m=await t.next();if(!m){await t.page.clock.runFor(300);continue}const v=await look();assert(v.big&&v.key&&!v.show,'full help on step '+k);await t.press(m)}await t.tap('learnNext')}
  // Easing off is for later lessons, so set it here: full help, then the side marked, then only the letter.
  await t.page.tap('#solo .bar button');await t.page.tap('#dailyLaunch');await t.tap('learnOpen1');await t.tap('learnGo');await t.page.evaluate(()=>{rules.steps[3].help=[1,2,2,3];let s=11;Math.random=()=>(s=s*16807%2147483647)/2147483647});for(let k=0;k<3;k++){await t.follow();await t.tap('learnNext')}
  const shapes=[];for(const again of [0,1]){while(!await t.page.locator('.learnNext').count()){if(again&&shapes.at(-1)==='show')break;const m=await t.next();if(!m){await t.page.clock.runFor(300);continue}const v=await look();assert(v.big);if(!again)shapes.push((v.key?'key':'')+(v.show?'show':''));else if(v.show)break;await t.press(m)}
   if(!again){assert.deepEqual([...new Set(shapes)],['key','keyshow','show']);shapes.length=0;await t.page.tap('#solo .bar button');await t.tap('learnFirst');for(let k=0;k<3;k++){await t.follow();await t.tap('learnNext')}}}
  // A wrong turn or Show me brings everything back for that piece.
  await t.tap('learnShow');let v=await look();assert(v.key&&!v.show);while(!(await look()).show)await t.press(await t.next());
  await t.press("R");v=await look();assert(v.key&&v.big&&!v.show,'help is back after a wrong turn');await t.follow();await t.tap('learnNext');
  // The barest two, kept for later lessons.
  await t.page.tap('#solo .bar button');await t.page.evaluate(()=>{rules.steps[2].help=[4];rules.steps[3].help=[5]});await t.tap('learnFirst');for(let k=0;k<2;k++){await t.follow();await t.tap('learnNext')}
  v=await look();assert.deepEqual([v.big,v.key,v.now,v.show],['','',1,true]);await t.follow();await t.tap('learnNext');v=await look();assert.deepEqual([v.big,v.key,v.show],['','',true]);assert(v.chain);await p.close()},
 'on your own, the big letter comes straight after each turn':async()=>{
  const p=await player(),t=await p.tab();for(const [skill,steps] of [['daisy',5],['corner',5]]){await t.lessonTo(steps,skill);
   const big=()=>t.page.evaluate(()=>[document.querySelector('.learnBig b')?.innerText||'',document.querySelector('.learnBig small')?.innerText||'',document.querySelectorAll('#solo .learnNow,.learnRun').length].join('|'));
   // What they've done has to look different from what to do.
   const did=()=>t.page.evaluate(()=>[document.querySelector('.learnBig i')?.innerText||'',!!document.querySelector('.learnBig.after')].join('|'));
   assert.equal(await big(),'||0','nothing before the first turn');const keys=()=>t.page.evaluate(()=>document.querySelector('#solo [data-do=side0]').getBoundingClientRect().top),top=await keys();if(skill==='daisy'){await t.press('U');assert(Math.abs(await keys()-top)<1,'the keys stay put');await t.tap('undo')}for(const [m,say] of [['R','R|right side up|0'],["R'",'R′|right side down|0'],['L','L|left side down|0'],["D'",'D′|bottom to the left|0'],['B','B|back to the left|0'],['y','⟲|turn the cube left|0'],["y'",'⟳|turn the cube right|0']]){await t.press(m);assert.equal(await big(),say);assert.equal(await did(),'You did|true')}
   await t.tap('undo');assert.equal(await big(),'||0');await t.tap('reset');assert.equal(await big(),'||0');await t.press('U');await t.tap('learnHint');assert(await t.page.locator('#solo .learnNow').count(),'a hint puts the letter first again');assert.equal(await did(),'|false','and then it’s something to do');assert(await t.page.locator('.learnBig').count());
   await t.page.tap('#solo .bar button');await t.page.tap('#dailyLaunch');await t.page.tap('#dailyLaunch')}await p.close()},
 'Righty, Lefty, the middle layer and the yellow cross, each to From memory':async()=>{
  const p=await player(),t=await p.tab();
  for(const [skill,open,led,after] of [['righty',/This is Righty/,3,/Next: Daisy/],['lefty',/This is Lefty[^]*Righty in a mirror/,3,/Next: Daisy/],['middle',/It belongs on the right[^]*opposite way: left/,5,/Two layers done/],['yellow',/A line, left to right[^]*turns a line into the cross/,4,/whatever it started as/]]){
   await t.open(skill);await t.tap('learnGo');assert.match(await t.text(),open);for(let k=0;k<led;k++){await t.follow();if(['righty','lefty'].includes(skill)&&k===2)assert.match(await t.text(),/solved again/);await t.tap('learnNext')}
   for(let k=0;k<2;k++){if(k&&['righty','lefty'].includes(skill))assert.match(await t.text(),/Do three/);await t.alone();await t.tap('learnNext')}assert.match(await t.text(),/From memory!/);assert.match(await t.text(),after);await t.tap('learnCube');await t.tap('learnYes');assert.match(await t.text(),/On my own cube\s*✓ Done/);await t.page.tap('#dailyLaunch');await t.page.tap('#dailyLaunch')}
  const {best}=await t.saved();assert.deepEqual([best.righty.step,best.lefty.step,best.middle.step,best.yellow.step],[4,4,6,5]);await p.close()},
 'the names Righty and Lefty only appear once they’ve been taught':async()=>{
  const p=await player(),t=await p.tab(),blocks=()=>t.page.evaluate(()=>[...document.querySelectorAll('.learnRun>*')].map(e=>e.matches('.learnBlock')?e.querySelector('b').innerText+(e.matches('.open')?':'+[...e.querySelectorAll('span')].map(v=>v.innerText).join(''):''):e.innerText).join(' ')),big=()=>t.page.evaluate(()=>document.querySelector('.learnBig b')?.innerText||'');
  // On your own, four turns that make the pattern get its name. In the daisy they're still just four turns.
  for(const [skill,steps,right,left] of [['daisy',5,'U′','U'],['corner',5,'Righty','U'],['middle',5,'Righty','Lefty'],['yellow',4,'Righty','Lefty']]){await t.lessonTo(steps,skill);for(const m of ['R','U',"R'","U'"])await t.press(m);assert.equal(await big(),right,skill);await t.tap('reset');for(const m of ["L'","U'",'L','U'])await t.press(m);assert.equal(await big(),left,skill);await t.page.tap('#solo .bar button');await t.page.tap('#dailyLaunch');await t.page.tap('#dailyLaunch')}
  // In the chain a pattern is one named block, which opens when you get there.
  const trail=()=>t.page.evaluate(()=>[...document.querySelectorAll('.trailRow')].map(r=>r.querySelector('b').innerText+': '+[...r.querySelectorAll('li')].map(l=>(l.className==='trailNow'?'*':'')+l.innerText).join(' ')).join(' / ')+(document.querySelector('.trailTurns')?.innerText?' = '+document.querySelector('.trailTurns').innerText:''));
  await t.open('middle');await t.tap('learnFirst');assert.equal(await trail(),'Sequence: *U Righty ⟲ cube Lefty');await t.press('U');assert.equal(await trail(),'Sequence: U *Righty ⟲ cube Lefty = R U R′ U′');assert.match(await t.text(),/Now Righty/);await t.press('L');assert.match(await t.text(),/Not that one/);
  for(const m of ['R','U',"R'","U'"])await t.press(m);assert.equal(await trail(),'Sequence: U Righty *⟲ cube Lefty');assert.match(await t.text(),/After a Righty, turn left/);await t.press('y');assert.equal(await trail(),'Sequence: U Righty ⟲ cube *Lefty = L′ U′ L U');await t.follow();await t.tap('learnNext');assert.equal(await trail(),'The mirror: *U′ Lefty ⟳ cube Righty');
  await t.page.tap('#solo .bar button');await t.page.tap('#dailyLaunch');await t.tap('learnOpen6');await t.tap('learnFirst');assert.equal(await trail(),'Sequence: *F Righty F′');await t.press('F');assert.equal(await trail(),'Sequence: F *Righty F′ = R U R′ U′');for(const m of ['R','U',"R'","U'"])await t.press(m);assert.match(await t.text(),/Put the front back/);
  await t.page.tap('#solo .bar button');await t.page.tap('#dailyLaunch');await t.tap('learnOpen2');await t.tap('learnGo');assert.equal(await blocks(),'Righty:RUR′U′');await t.follow();await t.tap('learnNext');await t.follow();await t.tap('learnNext');assert.equal(await blocks(),'Righty 3 of 6:RUR′U′');for(const m of ['R','U',"R'","U'"])await t.press(m);assert.equal(await blocks(),'Righty 4 of 6:RUR′U′');await p.close()},
 'Righty plays as one flowing move, and starting it part way through is safe':async()=>{
  const p=await player(),t=await p.tab();await t.page.emulateMedia({reducedMotion:'no-preference'});await t.open('righty');await t.tap('learnGo');
  await t.page.evaluate(()=>{window.seen=[];const big=document.querySelector('.learnBig b'),start=performance.now();new MutationObserver(()=>{const k=[...document.querySelectorAll('.learnBlock span')].findIndex(e=>e.matches('.beat'));window.seen.push({at:Math.round(performance.now()-start),letter:big.innerText,tile:k,key:document.querySelector('#solo .learnPad .beat')?.dataset.do||'',next:document.querySelector('#solo .learnNow').dataset.do})}).observe(big.parentElement,{subtree:true,childList:true})});
  for(let n=60;n--;)await t.page.clock.runFor(50);const seen=await t.page.evaluate(()=>window.seen.filter((v,k,a)=>!k||v.letter!==a[k-1].letter||v.tile!==a[k-1].tile));
  assert.deepEqual(seen.slice(0,5).map(v=>[v.letter,v.tile,v.key]),[['R',0,'side0'],['U',1,'side2'],['R′',2,'prime0'],['U′',3,'prime2'],['R',-1,'']]);assert(seen.every(v=>v.next==='side0'),'the yellow key never leaves the turn to make');
  assert(seen[3].at-seen[0].at<1100,'four turns in a row: '+(seen[3].at-seen[0].at)+'ms');
  // Start while it's playing: the player's own cube is what counts.
  await t.page.clock.runFor(1700);await t.tap('side0');assert.match(await t.text(),/top goes to the left/);await t.page.clock.runFor(900);assert.equal(await t.page.evaluate(()=>document.querySelector('.learnBig b').innerText),'U','then only the next turn rocks');
  for(const k of ['side2','prime0','prime2'])await t.tap(k);await t.page.clock.runFor(1300);assert.match(await t.text(),/That’s Righty/);await p.close()},
 'on your own: a slip in a pattern, and hints part way through the middle layer':async()=>{
  const p=await player(),t=await p.tab();await t.lessonTo(3,'righty');await t.press('R');await t.press("U'");assert.match(await t.text(),/isn’t part of it/);await t.tap('undo');assert(!/isn’t part/.test(await t.text()));await t.press("U'");await t.tap('learnHint');assert.match(await t.text(),/Not quite/);await t.tap('undo');await t.follow();assert.match(await t.text(),/doesn’t count/);await t.page.tap('#solo .bar button');await t.page.tap('#dailyLaunch');await t.page.tap('#dailyLaunch');
  await t.lessonTo(5,'middle');const way=await t.answer(),at=way.length-6;for(const m of way.slice(0,at))await t.press(m);await t.tap('learnHint');await t.follow();assert.match(await t.text(),/doesn’t count/);await t.tap('learnNext');
  // Breaking the white layer says so, and undoing it carries on.
  await t.press('R');await t.press('F');await t.press('D');await t.tap('learnHint');assert.match(await t.text(),/white layer is out of place/);for(let k=0;k<3;k++)await t.tap('undo');await t.follow();
  // The yellow cross: a hint at every point of the six turns still gets there.
  await t.page.tap('#solo .bar button');await t.page.tap('#dailyLaunch');await t.page.tap('#dailyLaunch');await t.lessonTo(4,'yellow');
  for(let n=1;n<7;n++){const way=await t.answer();for(const m of way.slice(0,Math.max(0,way.length-n)))await t.press(m);await t.tap('learnHint');await t.follow();assert.match(await t.text(),/doesn’t count/);await t.tap('learnNext')}
  await t.page.tap('#solo .bar button');await t.page.tap('#dailyLaunch');await t.tap('learnOpen5');await t.tap('learnGo');
  // A led step in the middle layer survives a wrong turn part way through.
  await t.page.tap('#solo .bar button');await t.tap('learnFirst');for(let k=0;k<2;k++){await t.follow();await t.tap('learnNext')}for(let k=0;k<5;k++)await t.press(await t.next());await t.press('U');for(let k=0;k<9&&!await t.page.locator('#solo .learnNow').count();k++)await t.tap('undo');await t.follow();assert.match(await t.text(),/That’s the one/);await p.close()},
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
  for(let k=0;k<2;k++){await t.alone();await t.tap('learnNext')}assert.match(await t.text(),/Remembered!/);await t.tap('learn');assert(!await t.seen('#solo [data-do=learnDue]'));await t.tap('learnOpen3');assert.match(await t.text(),/in 2 days/);
  // Forgetting on day 3 takes nothing away, and comes round again the next day.
  await t.later(3);await t.page.reload();await t.page.waitForSelector('.versus');await t.tap('learn');await t.tap('learnDue');await t.tap('learnHint');await t.follow();await t.tap('learnNext');for(let k=0;k<2;k++){await t.alone();await t.tap('learnNext')}
  assert.match(await t.text(),/Nearly/);await t.tap('learn');await t.tap('learnOpen3');assert.match(await t.text(),/On screen\s*Remembered/);assert.match(await t.text(),/tomorrow/);await p.close()},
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
  const p=await player(),t=await p.tab();await t.open();await t.tap('learnCube');assert.match(await t.text(),/one, three or five times[^]*stuck/);await t.tap('learnNo');assert.match(await t.text(),/Keep trying/);await t.tap('learnCube');await t.tap('learnYes');assert.match(await t.text(),/On my own cube\s*✓ Done/);assert(!/On screen/.test(await t.text()));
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
 'Sune and matching the edges, each to From memory':async()=>{
  const p=await player(),t=await p.tab();await t.open('sune');await t.tap('learnGo');assert.match(await t.text(),/This is Sune[^]*starts like Righty/);await t.tap('prime2');assert.match(await t.text(),/Not that one/);
  await t.follow();assert.match(await t.text(),/seven moves/);await t.tap('learnNext');assert.match(await t.text(),/And again/);await t.follow();await t.tap('learnNext');assert.match(await t.text(),/Sune 5 of 6[^]*six in a row/);await t.follow();assert.match(await t.text(),/solved again/);await t.tap('learnNext');
  assert.match(await t.text(),/Seven moves, from memory/);await t.alone();await t.tap('learnNext');assert.match(await t.text(),/Do two Sunes/);await t.alone();await t.tap('learnNext');assert.match(await t.text(),/From memory![^]*matches the yellow edges/);await t.tap('learnCube');assert.match(await t.text(),/U2 means the top goes round twice/);await t.tap('learnYes');await t.page.tap('#dailyLaunch');await t.page.tap('#dailyLaunch');
  await t.open('edges');await t.tap('learnGo');assert.match(await t.text(),/Now Sune[^]*at the back and on the right/);await t.follow();assert.match(await t.text(),/All four sides match/);await t.tap('learnNext');
  assert.match(await t.text(),/Find two that match[^]*sides match their centres/);await t.follow();await t.tap('learnNext');await t.press(await t.next());await t.page.clock.runFor(300);
  while(!/side by side/.test(await t.text()))await t.press(await t.next());await t.follow();await t.tap('learnNext');assert.match(await t.text(),/opposite each other/);await t.follow();await t.tap('learnNext');
  for(let k=0;k<2;k++){assert.match(await t.text(),/Match all four sides/);await t.alone();await t.tap('learnNext')}assert.match(await t.text(),/From memory!/);await t.tap('learnCube');await t.tap('learnYes');assert.match(await t.text(),/On my own cube\s*✓ Done/);
  const {best}=await t.saved();assert.deepEqual([best.sune.step,best.edges.step],[4,5]);await p.close()},
 'Sune: U2 is one tile for two turns, and it plays as one move':async()=>{
  const p=await player(),t=await p.tab(),look=()=>t.page.evaluate(()=>[[...document.querySelectorAll('.learnBlock.open span')].map(e=>e.innerText).join(' '),document.querySelector('.learnRun .now')?.innerText,document.querySelector('.learnBig b')?.innerText,document.querySelector('.learnBig small')?.innerText]);
  await t.open('sune');await t.tap('learnGo');assert.deepEqual(await look(),['R U R′ U R U2 R′','R','R','right side up']);for(const m of ['R','U',"R'",'U','R'])await t.press(m);
  assert.deepEqual(await look(),['R U R′ U R U2 R′','U2','U2','top left, twice']);await t.press('U');assert.deepEqual(await look(),['R U R′ U R U2 R′','U2','U2','and once more']);assert.match(await t.text(),/second half of U2/);await t.press('U');assert.deepEqual((await look()).slice(1),['R′','R′','right side down']);await t.press("R'");await t.page.clock.runFor(600);await t.tap('learnNext');
  await t.page.emulateMedia({reducedMotion:'no-preference'});await t.follow();await t.tap('learnNext');
  await t.page.evaluate(()=>{window.seen=[];const big=document.querySelector('.learnBig b'),start=performance.now();new MutationObserver(()=>window.seen.push({at:Math.round(performance.now()-start),letter:big.innerText,tile:[...document.querySelectorAll('.learnBlock.open span')].findIndex(e=>e.matches('.beat'))})).observe(big.parentElement,{subtree:true,childList:true})});
  for(let n=70;n--;)await t.page.clock.runFor(50);const seen=await t.page.evaluate(()=>window.seen.filter((v,k,a)=>!k||v.tile!==a[k-1].tile));assert.deepEqual(seen.slice(0,8).map(v=>[v.letter,v.tile]),[['R',0],['U',1],['R′',2],['U',3],['R',4],['U2',5],['R′',6],['R',-1]]);assert(seen[6].at-seen[0].at<1900,'seven in a row: '+(seen[6].at-seen[0].at)+'ms');await p.close()},
 'Sune on your own: named when it’s done, either way round the U2, and a hint at any point':async()=>{
  const p=await player(),t=await p.tab(),big=()=>t.page.evaluate(()=>['small','b'].map(k=>document.querySelector('.learnBig '+k)).filter(Boolean).map(e=>e.innerText).join('|')),out=async()=>{await t.page.tap('#solo .bar button');await t.page.tap('#dailyLaunch');await t.page.tap('#dailyLaunch')};
  // Before its own lesson, Sune is just turns.
  await t.lessonTo(4,'yellow');for(const m of ['R','U',"R'",'U','R','U2',"R'"])await t.press(m);assert.equal(await big(),'right side down|R′');await out();
  await t.lessonTo(3,'sune');for(const m of ['R','U',"R'",'U','R',"U'"])await t.press(m);assert(!/isn’t part/.test(await t.text()),'the other way round the half turn is fine so far');await t.press('R');assert.match(await t.text(),/isn’t part of it/);await t.tap('undo');await t.press("U'");await t.press("R'");await t.page.clock.runFor(600);assert.match(await t.text(),/That’s Sune/);await t.tap('learnNext');
  for(const m of ['R','U',"R'",'U','R','U2',"R'"])await t.press(m);assert.equal(await big(),'R U R′ U R U2 R′|Sune');
  // One turn into the second one looks just like one turn from the end of the first. The next turn has to be U.
  await t.press('R');await t.tap('learnHint');assert.equal(await t.next(),'U');await t.follow();assert.match(await t.text(),/doesn’t count/);await t.tap('learnNext');await out();
  await t.lessonTo(4,'edges');
  for(let n=1;n<11;n++){const way=(await t.answer()).flatMap(m=>m[1]==='2'?[m[0],m[0]]:[m]);for(const m of way.slice(0,Math.max(0,way.length-n)))await t.press(m);await t.tap('learnHint');let left=0;while(!await t.page.locator('.learnNext').count()){const lit=t.page.locator('#solo .learnNow');if(await lit.count()){if(await pressLit(t))left++}else await t.page.clock.runFor(300)}assert(left<=n,'finishes from '+n+' away in '+left);assert.match(await t.text(),/doesn’t count/);await t.tap('learnNext')}
  await t.press('R');await t.press('F');await t.press('D');await t.tap('learnHint');assert.match(await t.text(),/yellow cross is out of place/);await p.close()},
 'Niklas, then twisting the corners, to the first solve':async()=>{
  const p=await player(),t=await p.tab(),row=t.row,big=()=>t.page.evaluate(()=>['small','b'].map(k=>document.querySelector('.learnBig '+k)).filter(Boolean).map(e=>e.innerText).join('|'));
  await t.open('niklas');await t.tap('learnGo');assert.match(await t.text(),/This is Niklas[^]*take it in turns/);await t.follow();await t.tap('learnNext');await t.follow();await t.tap('learnNext');assert.match(await t.text(),/Niklas 2 of 3[^]*three in a row/);assert.equal(await row(),'Niklas 2 of 3:URU′L′UR′U′L');await t.follow();assert.match(await t.text(),/solved again/);await t.tap('learnNext');
  await t.alone();await t.tap('learnNext');assert.match(await t.text(),/Do two Niklases/);for(const m of ['U','R',"U'","L'",'U',"R'","U'",'L'])await t.press(m);assert.equal(await big(),'U R U′ L′ U R′ U′ L|Niklas');for(const m of ['U','R',"U'","L'",'U',"R'","U'",'L'])await t.press(m);await t.page.clock.runFor(1300);await t.tap('learnNext');assert.match(await t.text(),/From memory![^]*Niklas by heart/);await t.tap('learn');await t.page.tap('#dailyLaunch');
  await t.open('twist');await t.tap('learnGo');assert.match(await t.text(),/Twist this corner[^]*Yellow faces right[^]*two Rightys/);assert.equal(await row(),'Righty 1 of 2:RUR′U′');for(const m of ['R','U',"R'","U'"])await t.press(m);assert.equal(await row(),'Righty 2 of 2:RUR′U′');assert.match(await t.text(),/always come in twos/);await t.follow();await t.tap('learnNext');
  assert.match(await t.text(),/faces the front[^]*four Rightys/);await t.follow();await t.tap('learnNext');assert.match(await t.text(),/Turn the cube over/);assert.equal(await t.next(),'x2');assert.equal(await t.page.locator('#solo [data-do=learnSpin0]').count(),0,'nothing to turn the whole cube by mistake');
  await t.tap('learnOver');await t.past();assert.equal(await row(),'Righty 1 of 2:RUR′U′');let warned=0;for(let n=0;n<60&&!await t.page.locator('.learnNext').count();n++){const m=await t.next();if(!m){await t.page.clock.runFor(300);continue}if(/that’s normal/.test(await t.text()))warned++;await t.press(m[1]==='2'&&m[0]!=='x'?m[0]:m)}assert(warned,'warned about the mess');assert.match(await t.text(),/You solved it!/);await t.tap('learnNext');
  for(let k=0;k<2;k++){assert.match(await t.text(),/Solve the cube/);await t.alone();assert.match(await t.text(),/The cube is solved!/);await t.tap('learnNext')}
  assert.match(await t.text(),/You can solve a cube!/);assert(!/From memory!/.test(await t.text()));await t.tap('learnCube');assert.match(await t.text(),/no turns can fix that[^]*Don’t force it/);await t.tap('learnYes');assert.match(await t.text(),/You solved your cube!/);await t.tap('learn');assert.match(await t.text(),/12\. Twist the corners\s*✓ From memory/);
  const {best}=await t.saved();assert.deepEqual([best.niklas.step,best.twist.step],[4,4]);await p.close()},
 'a glance shows what’s out of sight, then comes straight back':async()=>{
  const p=await player(),t=await p.tab(),pg=t.page,on=()=>pg.locator('.glancing').count(),label=()=>pg.evaluate(()=>document.querySelector('.learnGlance')?.textContent||''),picture=()=>pg.evaluate(()=>document.querySelector('.viewport canvas').toDataURL()),wait=async want=>{for(let k=0;k<60;k++){if(!!await on()===want)return;await pg.clock.runFor(50)}assert.fail('the glance never '+(want?'started':'ended'))};
  // Daisy, step 3: white is underneath. With reduced motion it cuts there and back once.
  await t.lessonTo(2,'daisy');await wait(true);await wait(false);await pg.clock.runFor(12000);assert.equal(await on(),0);await pg.tap('#solo .bar button');await pg.tap('#dailyLaunch');await pg.tap('#dailyLaunch');
  await pg.emulateMedia({reducedMotion:'no-preference'});await t.open('daisy');
  // Hold the clock before the step opens, well ahead, so nothing moves between looking and comparing, however busy the computer is.
  await pg.clock.pauseAt(await pg.evaluate(()=>Date.now()+60000));await t.tap('learnGo');assert.equal(await label(),'The white is underneath');assert.match(await t.text(),/It’s under the front edge/);const still=await picture();await wait(true);await pg.clock.runFor(500);assert.notEqual(await picture(),still);await wait(false);for(let k=0;k<30&&await picture()!==still;k++)await pg.clock.runFor(20);assert.equal(await picture(),still,'back where it was');await pg.clock.resume();
  // It comes round again for anyone who missed it. A turn in the middle of it still counts.
  await pg.clock.runFor(7000);await wait(true);await t.press('F');assert.equal(await on(),0);assert.match(await t.text(),/And once more/);assert.equal(await label(),'','not again half way through');await t.press('F');await t.follow();await t.tap('learnNext');
  await pg.tap('#solo .bar button');await pg.tap('#dailyLaunch');await pg.tap('#dailyLaunch');
  // Touching the cube stops it.
  await t.lessonTo(1,'cross');assert.match(await label(),/on the left/);await wait(true);const box=await pg.locator('.viewport canvas').boundingBox();await pg.mouse.move(box.x+4,box.y+box.height-4);await pg.mouse.down();assert.equal(await on(),0);await pg.mouse.up();await pg.clock.runFor(9000);assert.equal(await on(),0);
  await pg.tap('#solo .bar button');await pg.tap('#dailyLaunch');await pg.tap('#dailyLaunch');
  await pg.emulateMedia({reducedMotion:'reduce'});
  // Every label along the way really does get shown. Righty has nothing hidden, and working alone has no glances until there's a hint.
  const said=new Set();for(const [skill,steps] of [['daisy',5],['cross',4],['corner',5],['lefty',1],['righty',3]]){
   await t.open(skill);await t.tap(await pg.locator('#solo [data-do=learnFirst]').count()?'learnFirst':'learnGo');for(let k=0;k<steps;k++){let last='';for(let j=0;j<80;j++){await t.past();const say=await label(),done=await pg.locator('.learnNext').count();if(say&&say!==last&&!said.has(skill+say)){await wait(true);said.add(skill+say);await wait(false)}last=say;if(done)break;const lit=pg.locator('#solo .learnNow');if(await lit.count())await lit.tap();else await pg.clock.runFor(300)}await t.tap('learnNext')}
   await pg.tap('#solo .bar button');await pg.tap('#dailyLaunch');await pg.tap('#dailyLaunch')}
  for(const want of ['daisyThe white is underneath','crossWhite is underneath','crossThis side isn’t done','cornerWhite is underneath','leftyThis is the left side'])assert(said.has(want),want);assert([...said].some(v=>/^cross\w+ is (on the left|at the back)/.test(v)));assert(![...said].some(v=>v.startsWith('righty')));
  await t.open('daisy');await t.tap('learnGo');assert.equal(await label(),'','nothing given away when working alone');await p.close()},
 'a glance names the right side however the cube has been turned to look at it':async()=>{
  const p=await player(),t=await p.tab(),pg=t.page,label=()=>pg.evaluate(()=>document.querySelector('.learnGlance')?.textContent||'');
  // Drag in the empty margin, as a share of the cube's width.
  const orbit=async(dx,dy)=>{const b=await pg.locator('.viewport canvas').boundingBox(),x=b.x+(dx<0?b.width-4:4),y=b.y+(dy<0?b.height-4:4);await pg.mouse.move(x,y);await pg.mouse.down();await pg.mouse.move(x+dx*b.width/2,y+dy*b.height/2);await pg.mouse.move(x+dx*b.width,y+dy*b.height);await pg.mouse.up()};
  // White cross, step 2, looking from underneath: once it's matched, the petal is still on top.
  await t.lessonTo(1,'cross');await orbit(0,-.31);await t.press("U'");assert.equal(await label(),'The white is on top');await t.press('F');assert.equal(await label(),'');await t.press('F');await t.follow();assert.equal(await label(),'','it can be seen from here already');
  await pg.tap('#solo .bar button');await pg.tap('#dailyLaunch');await pg.tap('#dailyLaunch');
  // Every label, from every side, against where the sticker really is.
  const side=v=>{const k=v.findIndex(n=>Math.abs(n)===2);return [['on the right','on the left'],['on top','underneath'],['at the front','at the back']][k][+(v[k]<0)]},heard={};
  // The cubes are random, so go round again if one of the six sides hasn't come up.
  for(let round=0;round<5&&Object.keys(heard).length<6;round++)for(const [skill,step] of [['daisy',4],['cross',3]])for(const [dx,dy] of [[0,-.31],[-.7,0],[.35,0],[-.35,0],[-.7,-.31]]){
   await t.open(skill);if(await pg.locator('#solo [data-do=learnFirst]').count())await t.tap('learnFirst');else await t.tap('learnGo');for(let k=0;k<step;k++){await t.follow();await t.tap('learnNext')}await orbit(dx,dy);
   for(let j=0;j<60&&!await pg.locator('.learnNext').count();j++){
    // The view goes back to the front after a star, so look from the side again.
    const star=await pg.locator('.learnSay.good').count();await t.past();if(star&&!await pg.locator('.learnNext').count())await orbit(dx,dy);const say=await label(),now=await pg.evaluate(say=>{
     // The piece the page is about is the one it draws. The label names its white, or the side that has to match.
     const s=window.held,at=window.kit.points,letter={white:'W',yellow:'Y',red:'R',orange:'O',green:'G',blue:'B'},own=document.querySelector('.learnSay .pieceArt')?.getAttribute('aria-label')||'',of=letter[say.split(' is ')[0].toLowerCase()];
     const other=Object.keys(letter).find(k=>k!=='white'&&own.includes(k));mate=p=>s[at.findIndex(q=>q.every((v,k)=>v===(p[k]?Math.sign(p[k])*(3-Math.abs(p[k])):0)))];return {say:own,at:at.find((p,n)=>p.filter(v=>!v).length===1&&(of?s[n]===of&&mate(p)==='W':s[n]==='W'&&mate(p)===letter[other]))}},say);
    if(/ is /.test(say)){const want=side(now.at);assert(say.endsWith(' is '+want),skill+' '+now.say+': '+say+', but it’s '+want);heard[want]=1}
    const lit=pg.locator('#solo .learnNow');if(await lit.count())await pressLit(t);else await pg.clock.runFor(300)}
   await pg.tap('#solo .bar button');await pg.tap('#dailyLaunch');await pg.tap('#dailyLaunch')}
  assert.deepEqual(Object.keys(heard).sort(),['at the back','at the front','on the left','on the right','on top','underneath']);await p.close()},
 'the goal’s yellow centre still looks yellow':async()=>{
  const p=await player(),t=await p.tab();t.keepAim=true;await t.open('daisy');await t.tap('learnGo');assert.match(await t.text(),/Where you’re aiming/);
  // The goal is grey apart from its petals and centres, so all the yellow in it is the top's centre. The cube beside it is drawn the same size.
  const share=await t.page.evaluate(()=>{const c=[...document.querySelectorAll('#solo canvas')].at(-1),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let yellow=0,all=0;for(let i=0;i<d.length;i+=4)if(d[i+3]>200){all++;yellow+=d[i]>230&&d[i+1]>190&&d[i+2]<110}return yellow/all});
  // It measures 1.6% with only the letter on it, and measured 0.15% when a ring covered it too.
  assert(share>.012,'yellow is '+(share*100).toFixed(2)+'% of the picture');await p.close()},
 'in a lesson, dragging the picture turns the whole cube on the pages that ask for it':async()=>{
  const p=await player(),t=await p.tab(),pg=t.page,lit=()=>pg.evaluate(()=>document.querySelector('#solo .learnNow')?.dataset.do||'');
  const drag=async way=>{const b=await pg.locator('.viewport canvas').boundingBox(),y=b.y+b.height/2,x=b.x+b.width/2;await pg.mouse.move(x-way*b.width*.3,y);await pg.mouse.down();await pg.mouse.move(x,y);await pg.mouse.move(x+way*b.width*.3,y);await pg.mouse.up()};
  // A dozen fresh cubes are plenty to come across a page that asks for a single turn of the cube.
  for(let tries=0,key='';;tries++){assert(tries<12,'a page that turns the cube');await t.open('cross');await t.tap(await pg.locator('#solo [data-do=learnFirst]').count()?'learnFirst':'learnGo');for(let k=0;k<3;k++){await t.follow();await t.tap('learnNext')}for(let n=0;n<40&&!await pg.locator('.learnNext').count();n++){await t.past();key=await lit();if(/^learnSpin/.test(key))break;await pressLit(t)}
   const say=await t.text(),way=key==='learnSpin1'?1:-1;if(!/^learnSpin/.test(key)||/opposite|half way/i.test(say)){await pg.tap('#solo .bar button');await pg.tap('#dailyLaunch');await pg.tap('#dailyLaunch');continue}
   await drag(-way);assert.match(await t.text(),/The other way/);assert.equal(await lit(),key,'still asking');await drag(way);assert.doesNotMatch(await t.text(),/The other way/);assert.notEqual(await lit(),key,'that was it');break}
  await t.follow();await t.tap('learnNext');await p.close()},
 'middle layer alone: a hint after the first turn carries on from it':async()=>{
  const p=await player(),t=await p.tab();await t.lessonTo(5,'middle');let checked=0;
  for(let n=0;n<4;n++){
   const way=await t.answer(),flat=way.flatMap(m=>m[1]==='2'&&m[0]!=='x'?[m[0],m[0]]:[m]),at=flat.length-10;assert(at>=0);for(const m of flat.slice(0,at+1))await t.press(m);
   await t.tap('learnHint');assert.match(await t.text(),/Now (Righty|Lefty)/);assert(!/Match the front/.test(await t.text()));assert.equal(await t.next(),flat[at+1]);checked++;
   let left=0;while(!await t.page.locator('.learnNext').count()){const lit=t.page.locator('#solo .learnNow');if(await lit.count()){if(await pressLit(t))left++}else await t.page.clock.runFor(300)}assert(left<=9,'took '+left);await t.tap('learnNext')}
  assert.equal(checked,4);await p.close()},
 'twisting alone: a hint at any point, and turning the whole cube by mistake':async()=>{
  const p=await player(),t=await p.tab(),chain=()=>t.page.evaluate(()=>[...document.querySelectorAll('.learnRun span')].map(e=>e.innerText).join(' '));await t.lessonTo(3,'twist');
  for(const n of [1,2,3,5,6,7,9,14,19,23]){const way=(await t.answer()).flatMap(m=>m[1]==='2'&&m[0]!=='x'?[m[0],m[0]]:[m]);for(const m of way.slice(0,way.length-n))await t.press(m);await t.tap('learnHint');let left=0;while(!await t.page.locator('.learnNext').count()){const lit=t.page.locator('#solo .learnNow');if(await lit.count()){if(await pressLit(t))left++}else await t.page.clock.runFor(300)}assert(left<=n,n+' to go took '+left);await t.tap('learnNext')}
  await t.tap('learnOver');for(const m of ['R','U',"R'","U'",'R','U',"R'","U'",'y'])await t.press(m);await t.tap('learnHint');assert.match(await t.text(),/whole cube has turned/);assert.equal(await t.next(),"y'");await t.press("y'");assert(!/whole cube has turned/.test(await t.text()));await t.follow();assert.match(await t.text(),/doesn’t count/);await t.tap('learnNext');
  await t.tap('learnOver');for(const m of ['R','U',"R'","U'",'F'])await t.press(m);await t.tap('learnHint');assert.match(await t.text(),/out of place[^]*Undo one turn/);await t.tap('undo');assert.match(await t.text(),/Righty again/);assert(!/out of place/.test(await t.text()));await p.close()},
 'corners home, to From memory, with a slip of the top and a hint at any point':async()=>{
  const p=await player(),t=await p.tab(),row=t.row;
  await t.open('place');await t.tap('learnGo');assert.match(await t.text(),/One corner is home[^]*front right/);assert.equal(await row(),'Niklas:URU′L′UR′U′L');await t.follow();assert.match(await t.text(),/One Niklas, and all four/);await t.tap('learnNext');
  assert.match(await t.text(),/Find the one that’s home/);await t.press(await t.next());await t.past();assert.match(await t.text(),/One corner is home/);await t.follow();await t.tap('learnNext');await t.press(await t.next());await t.past();assert.match(await t.text(),/takes two Niklases/);await t.follow();await t.tap('learnNext');
  assert.match(await t.text(),/None are home yet/);await t.follow();await t.tap('learnNext');for(let k=0;k<2;k++){assert.match(await t.text(),/Twisted is fine/);await t.alone();await t.tap('learnNext')}assert.match(await t.text(),/From memory![^]*solve the whole cube/);
  await t.tap('learnCube');assert.match(await t.text(),/Niklas, up to three times/);await t.tap('learnYes');assert.equal((await t.saved()).best.place.step,5);await t.page.tap('#dailyLaunch');assert.match(await t.text(),/11\. Corners home\s*✓ From memory/);
  // On your own again, from the lesson's last step.
  const q=await player(),u=await q.tab();await u.lessonTo(4,'place');const chain=()=>u.page.evaluate(()=>[...document.querySelectorAll('.learnRun span')].map(e=>e.innerText).join(' '));
  await u.press("U'");await u.tap('learnHint');assert.match(await u.text(),/top has slipped round/);await u.tap('undo');await u.follow();await u.tap('learnNext');
  for(let n=1;n<9;n++){const way=(await u.answer()).flatMap(m=>m[1]==='2'?[m[0],m[0]]:[m]);for(const m of way.slice(0,way.length-n))await u.press(m);await u.tap('learnHint');assert.equal(await chain(),'U R U′ L′ U R′ U′ L'.split(' ').slice(-n).join(' '),n+' to go');await u.follow();assert.match(await u.text(),/doesn’t count/);await u.tap('learnNext')}
  await u.press('R');await u.press('F');await u.tap('learnHint');assert.match(await u.text(),/yellow edges are out of place/);await q.close();await p.close()},
 'yellow cross: Hint and Undo keep their place just before the front goes back':async()=>{
  // Five turns into an L, the cube looks just like one turn into the next go. (Found by ChatGPT.)
  const p=await player(),t=await p.tab(),row=()=>t.page.evaluate(()=>[...document.querySelectorAll('.learnRun span')].map(e=>e.innerText).join(' ')),leave=async()=>{await t.page.tap('#solo .bar button');await t.tap('learnGo')};
  const toL=async()=>{for(let n=0;n<40;n++){const way=await t.page.evaluate(()=>{let s=window.example.start;const out=[];for(;;){const a=rules.advise(s);if(a.say==='done')return null;if(a.say==='crown'&&a.shape==='bend')return out;for(const m of a.moves){out.push(m);s=kit.turn(s,m)}}});if(way){for(const m of way)await t.press(m);return}await leave()}assert.fail('no L came up')};
  await t.lessonTo(4,'yellow');await toL();for(const m of ['F','R','U',"R'","U'"])await t.press(m);
  await t.tap('learnHint');assert.equal(await row(),'F′');assert.match(await t.text(),/Put the front back/);
  await t.tap('undo');assert.equal(await row(),'U′ F′');await t.tap('undo');assert.equal(await row(),'R′ U′ F′');await t.press("R'");await t.press("U'");assert.equal(await t.next(),"F'");
  await t.press("F'");assert.match(await t.text(),/You have a line|A line, left to right/);await t.tap('undo');assert.equal(await row(),'F′','undoing the last turn comes back to the same place');await t.follow();assert.match(await t.text(),/doesn’t count/);await p.close();
  // The same in a led step, where the whole chain is on show.
  const q=await player(),u=await q.tab(),marks=()=>u.page.evaluate(()=>[document.querySelector('.trailNow').innerText,document.querySelector('.trailTurns .now')?.innerText].join(' '));await u.lessonTo(2,'yellow');for(let n=0;n<12&&await u.next()!=='F';n++)await u.press(await u.next());for(const m of ['F','R','U',"R'","U'"])await u.press(m);assert.equal(await u.next(),"F'");
  await u.tap('undo');assert.equal(await marks(),'Righty U′');await u.press("U'");assert.equal(await u.next(),"F'");await u.follow();assert.match(await u.text(),/An L takes two goes/);await q.close()},
 'Righty, Lefty, white corners and the middle layer fit small phones':async()=>{
  await Promise.all([[320,568],[360,740],[390,844]].map(async([width,height])=>{
   const p=await player({width,height}),t=await p.tab(),fit=async(name,tall)=>{const r=await t.page.evaluate(()=>({wide:document.documentElement.scrollWidth-innerWidth,small:[...document.querySelectorAll('#solo button')].filter(b=>b.checkVisibility()).map(b=>{const r=b.getBoundingClientRect();return [b.innerText,r.width,r.height,r.right,b.scrollWidth-b.clientWidth]}).filter(([,w,h,r,o])=>w<43||h<43||r>innerWidth||o>1),end:document.querySelector('#solo').getBoundingClientRect().bottom,view:innerHeight}));if(shots)await t.page.screenshot({path:`${shots}/${width}-${name}.png`});assert(r.wide<=0,name+' too wide');assert.deepEqual(r.small,[],name);assert(await t.page.evaluate(()=>{
    // The big letter and its words must stay off the cube.
    const big=document.querySelector('.learnBig'),c=document.querySelector('.learnArena canvas');if(!big||!c)return true;
    const r=c.getBoundingClientRect(),k=c.width/r.width,g=c.getContext('2d');return [...big.children].every(el=>{const n=document.createRange();n.selectNodeContents(el);return [...n.getClientRects()].every(b=>{const x=Math.max(b.left,r.left),w=b.right-x;if(w<=0)return true;const d=g.getImageData((x-r.left)*k,Math.max(0,(b.top+4-r.top)*k),w*k,Math.max(1,(b.height-8)*k)).data;for(let i=3;i<d.length;i+=4)if(d[i]>60)return false;return true})})}),name+': letter over the cube at '+width);if(tall)assert(r.end<=r.view+2,name+' at '+width+' ends at '+r.end)};
   await t.tap('learn');for(const [n,skill,led] of [[2,'righty',3],[4,'lefty',3],[5,'middle',5],[6,'yellow',4]]){await t.tap('learnOpen'+n);await fit(skill);await t.tap('learnGo');
    for(let k=0;k<led;k++){const tops=[];await fit(skill+(k+1),height>700);if(skill==='middle'||skill==='yellow'&&k>1)for(let j=0;j<(skill==='middle'?26:10)&&!await t.page.locator('.learnNext').count();j++){if(await t.page.locator('[data-do=learnReady]').count()){await t.tap('learnReady');await fit(skill+(k+1)+'-ready',height>700)}const m=await t.next();if(!m){await t.page.clock.runFor(300);continue}await t.press(m);await fit(skill+(k+1)+'-'+j,height>700);const y=await t.page.evaluate(()=>document.querySelector('#solo .learnPad')?.getBoundingClientRect().top),same=await t.page.locator('.learnNext').count();if(!same&&y!==undefined&&width>350){tops.push(y);assert(Math.abs(y-tops[0])<2,'the keys moved by '+(y-tops[0])+' at '+width)}}await t.follow();await t.tap('learnNext')}
    await fit(skill+'-own',height>700);for(const m of skill==='lefty'?["L'","U'",'L','U']:['R','U',"R'","U'"])await t.press(m);await fit(skill+'-own-named',height>700);await t.page.tap('#solo .bar button');await t.tap('learnCube');await fit(skill+'-cube');await t.page.tap('#dailyLaunch')}
   await t.tap('learnOpen3');await t.tap('learnGo');for(let k=0;k<5;k++){await fit('step'+(k+1),height>700);await t.follow();await t.tap('learnNext')}await fit('own',height>700);await t.tap('learnHint');await fit('hint');await t.page.tap('#solo .bar button');await t.tap('learnCube');await fit('cube');await p.close()}))},
 'Sune and matching the edges fit small phones':async()=>{
  await Promise.all([[320,568],[360,740],[390,844]].map(async([width,height])=>{
   const p=await player({width,height}),t=await p.tab(),fit=async(name,tall)=>{const r=await t.page.evaluate(()=>({wide:document.documentElement.scrollWidth-innerWidth,small:[...document.querySelectorAll('#solo button')].filter(b=>b.checkVisibility()).map(b=>{const r=b.getBoundingClientRect();return [b.innerText,r.width,r.height,r.right,b.scrollWidth-b.clientWidth]}).filter(([,w,h,r,o])=>w<43||h<43||r>innerWidth||o>1),end:document.querySelector('#solo').getBoundingClientRect().bottom,view:innerHeight}));if(shots)await t.page.screenshot({path:`${shots}/${width}-${name}.png`});assert(r.wide<=0,name+' too wide');assert.deepEqual(r.small,[],name);assert(await t.page.evaluate(()=>{
    // The big letter and its words must stay off the cube.
    const big=document.querySelector('.learnBig'),c=document.querySelector('.learnArena canvas');if(!big||!c)return true;
    const r=c.getBoundingClientRect(),k=c.width/r.width,g=c.getContext('2d');return [...big.children].every(el=>{const n=document.createRange();n.selectNodeContents(el);return [...n.getClientRects()].every(b=>{const x=Math.max(b.left,r.left),w=b.right-x;if(w<=0)return true;const d=g.getImageData((x-r.left)*k,Math.max(0,(b.top+4-r.top)*k),w*k,Math.max(1,(b.height-8)*k)).data;for(let i=3;i<d.length;i+=4)if(d[i]>60)return false;return true})})}),name+': letter over the cube at '+width);if(tall)assert(r.end<=r.view+2,name+' at '+width+' ends at '+r.end)};
   await t.tap('learn');await fit('list');for(const [n,skill,led] of [[7,'sune',3],[8,'edges',4]]){await t.tap('learnOpen'+n);await fit(skill);await t.tap('learnGo');
    for(let k=0;k<led;k++){const tops=[];await fit(skill+(k+1),height>700);if(k!==1&&!(skill==='sune'&&k))for(let j=0;j<24&&!await t.page.locator('.learnNext').count();j++){const m=(await t.next())?.replace('2','');if(!m){await t.page.clock.runFor(300);continue}await t.press(m);await fit(skill+(k+1)+'-'+j,height>700);const y=await t.page.evaluate(()=>document.querySelector('#solo .learnPad')?.getBoundingClientRect().top);if(!await t.page.locator('.learnNext').count()&&y!==undefined&&width>350){tops.push(y);assert(Math.abs(y-tops[0])<2,'the keys moved by '+(y-tops[0])+' at '+width)}}await t.follow();await t.tap('learnNext')}
    await fit(skill+'-own',height>700);for(const m of ['R','U',"R'",'U','R','U2',"R'"])await t.press(m);await fit(skill+'-own-named',height>700);await t.page.tap('#solo .bar button');await t.tap('learnCube');await fit(skill+'-cube');await t.page.tap('#dailyLaunch')}
   await p.close()}))},
 'Niklas, corners home and twisting fit small phones':async()=>{
  await Promise.all([[320,568],[360,740],[390,844]].map(async([width,height])=>{
   const p=await player({width,height}),t=await p.tab(),fit=async(name,tall)=>{const r=await t.page.evaluate(()=>({wide:document.documentElement.scrollWidth-innerWidth,small:[...document.querySelectorAll('#solo button')].filter(b=>b.checkVisibility()).map(b=>{const r=b.getBoundingClientRect();return [b.innerText,r.width,r.height,r.right,b.scrollWidth-b.clientWidth]}).filter(([,w,h,r,o])=>w<43||h<43||r>innerWidth||o>1),end:document.querySelector('#solo').getBoundingClientRect().bottom,view:innerHeight}));if(shots)await t.page.screenshot({path:`${shots}/${width}-${name}.png`});assert(r.wide<=0,name+' too wide');assert.deepEqual(r.small,[],name);assert(await t.page.evaluate(()=>{
    // The big letter and its words must stay off the cube.
    const big=document.querySelector('.learnBig'),c=document.querySelector('.learnArena canvas');if(!big||!c)return true;
    const r=c.getBoundingClientRect(),k=c.width/r.width,g=c.getContext('2d');return [...big.children].every(el=>{const n=document.createRange();n.selectNodeContents(el);return [...n.getClientRects()].every(b=>{const x=Math.max(b.left,r.left),w=b.right-x;if(w<=0)return true;const d=g.getImageData((x-r.left)*k,Math.max(0,(b.top+4-r.top)*k),w*k,Math.max(1,(b.height-8)*k)).data;for(let i=3;i<d.length;i+=4)if(d[i]>60)return false;return true})})}),name+': letter over the cube at '+width);if(tall)assert(r.end<=r.view+2,name+' at '+width+' ends at '+r.end)};
   await t.tap('learn');for(const [n,skill,led] of [[9,'niklas',3],[10,'place',4],[11,'twist',3]]){await t.tap('learnOpen'+n);await fit(skill);await t.tap('learnGo');
    for(let k=0;k<led;k++){const tops=[];await fit(skill+(k+1),height>700);if(k!==1&&!(skill==='niklas'&&k))for(let j=0;j<30&&!await t.page.locator('.learnNext').count();j++){const m=(await t.next())?.replace(/^([^x])2/,'$1');if(!m){await t.page.clock.runFor(300);continue}await t.press(m);await fit(skill+(k+1)+'-'+j,height>700);const y=await t.page.evaluate(()=>document.querySelector('#solo .learnPad')?.getBoundingClientRect().top);if(!await t.page.locator('.learnNext').count()&&y!==undefined&&width>350){tops.push(y);assert(Math.abs(y-tops[0])<2,'the keys moved by '+(y-tops[0])+' at '+width)}}await t.follow();await t.tap('learnNext')}
    await fit(skill+'-own',height>700);for(const m of ['R','U',"R'",'U','R','U2',"R'"])await t.press(m);await fit(skill+'-own-named',height>700);await t.page.tap('#solo .bar button');await t.tap('learnCube');await fit(skill+'-cube');await t.page.tap('#dailyLaunch')}
   await t.tap('learnOpen11');await t.tap('learnCube');await t.tap('learnYes');await fit('party',height>700);await p.close()}))},
 'fits small phones':async()=>{
  await Promise.all([[320,568],[360,740],[390,844]].map(async([width,height])=>{
   const p=await player({width,height}),t=await p.tab(),fit=async(name,tall)=>{const r=await t.page.evaluate(()=>({wide:document.documentElement.scrollWidth-innerWidth,small:[...document.querySelectorAll('#solo button')].filter(b=>b.checkVisibility()).map(b=>{const r=b.getBoundingClientRect();return [b.innerText,r.width,r.height,r.right,b.scrollWidth-b.clientWidth]}).filter(([,w,h,r,o])=>w<43||h<43||r>innerWidth||o>1),end:document.querySelector('#solo').getBoundingClientRect().bottom,view:innerHeight}));if(shots)await t.page.screenshot({path:`${shots}/${width}-${name}.png`});assert(r.wide<=0,name+' too wide');assert.deepEqual(r.small,[],name);assert(await t.page.evaluate(()=>{
    // The big letter and its words must stay off the cube.
    const big=document.querySelector('.learnBig'),c=document.querySelector('.learnArena canvas');if(!big||!c)return true;
    const r=c.getBoundingClientRect(),k=c.width/r.width,g=c.getContext('2d');return [...big.children].every(el=>{const n=document.createRange();n.selectNodeContents(el);return [...n.getClientRects()].every(b=>{const x=Math.max(b.left,r.left),w=b.right-x;if(w<=0)return true;const d=g.getImageData((x-r.left)*k,Math.max(0,(b.top+4-r.top)*k),w*k,Math.max(1,(b.height-8)*k)).data;for(let i=3;i<d.length;i+=4)if(d[i]>60)return false;return true})})}),name+': letter over the cube at '+width);if(tall)assert(r.end<=r.view+2,name+' at '+width+' ends at '+r.end)};
   await t.tap('learn');await fit('page');
   for(const [n,skill,led] of [[0,'daisy',5],[1,'cross',4]]){await t.tap('learnOpen'+n);await fit(skill);await t.tap('learnGo');
    for(let k=0;k<led;k++){await fit(skill+(k+1),height>700);if(k===led-1&&height>700)for(let j=0;j<12&&!await t.page.locator('.learnNext').count();j++){const m=await t.next();if(!m){await t.page.clock.runFor(300);continue}await t.press(m);await fit(skill+(k+1)+'-'+j,true)}await t.follow();if(k===0)await fit(skill+'-done',height>700);await t.tap('learnNext')}
    await fit(skill+'-own',height>700);for(const m of ['F',"D'",'y']){await t.press(m);await fit(skill+'-own-'+m[0],height>700)}await t.page.tap('#solo .bar button');await t.tap('learnCube');await fit(skill+'-cube');await t.page.tap('#dailyLaunch')}
   await p.close()}))}
};
const [part,parts]=(process.env.PART||'1/1').split('/').map(Number),list=Object.entries(tests).filter(([n],k)=>k%parts===part-1&&n.includes(process.env.ONLY||'')),total=list.length;let bad=0;
await Promise.all([0,1,2].map(async()=>{while(list.length){const [name,run]=list.shift();try{await run();console.log('ok '+name)}catch(e){bad++;console.log('FAIL '+name+' | '+(e.stack||e).slice(0,600))}}}));
console.log(bad?bad+' failed':total+' passed');await browser.close();server.close();process.exit(bad?1:0);

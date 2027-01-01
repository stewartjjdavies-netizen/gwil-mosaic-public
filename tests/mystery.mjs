// Run with node tests/mystery.mjs and Playwright Chromium.
import {createRequire} from 'node:module';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright');
const root=new URL('../',import.meta.url),types={html:'text/html',js:'text/javascript',webmanifest:'application/json',png:'image/png'};
const server=createServer(async(q,s)=>{
 const name=new URL(q.url,'http://x').pathname.slice(1)||'index.html';
 try{
  if(name.includes('..'))throw 0;
  const body=await readFile(new URL(name,root));
  s.setHeader('Content-Type',types[name.split('.').pop()]||'text/plain');s.end(body)
 }catch{s.statusCode=404;s.end()}
}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));
const url='http://127.0.0.1:'+server.address().port+'/',browser=await chromium.launch();
const runs='studio3.pictureRuns.v1',hidden='cubeQuest.mystery.v1';
// The game opens on Home, so a build is picked up again from the Mosaic page.
const carryOn=async p=>{await p.tap('[data-do=mosaics]');await p.tap('[data-do=carryOn]')};
async function open(size='#miniSize',options={reducedMotion:'reduce'}){
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:'block',...options});
 const page=await context.newPage(),errors=[];page.setDefaultTimeout(7000);
 page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>{errors.push('system pop-up: '+d.message());d.accept()});
 await page.addInitScript(()=>{
  localStorage.setItem('cubeQuest.firstMosaic.v1','1');
  // Look for the hidden picture in every canvas, on every frame, from the first one.
  window.leaks=[];
  const match=(c,art)=>{
   const n=Math.sqrt(art.length);if(!c.width||c.width!==c.height)return false;
   let wrong=0;const d=c.getContext('2d').getImageData(0,0,c.width,c.width).data,s=c.width/n;
   for(let i=0;i<art.length;i++){
    const x=Math.floor((i%n+.5)*s),y=Math.floor((Math.floor(i/n)+.5)*s),o=(y*c.width+x)*4,v=col[art[i]];
    if([0,1,2].some(j=>Math.abs(d[o+j]-parseInt(v.slice(1+2*j,3+2*j),16))>12)&&++wrong>art.length*.06)return false
   }
   return true
  };
  window.lookForLeaks=()=>{
   // Every size, whether or not the board still counts as a mystery, so a painted copy is caught too.
   try{for(const m of Object.values(mysteries))if(!m.ended)for(const c of document.querySelectorAll('canvas'))if(match(c,m.pixels))leaks.push(c.id||c.className||'canvas')}catch{}
  };
  (function watch(){lookForLeaks();requestAnimationFrame(watch)})()
 });
 await page.goto(url);await page.tap('[data-do=mosaics]');await page.evaluate(s=>document.querySelector(s).click(),size);
 const whole=async()=>{await page.waitForTimeout(80);assert.deepEqual(await page.evaluate(()=>{
    const c=document.querySelector('.playBoard'),d=c.getContext('2d'),s=c.width/side;
    return [c.hidden,[...pixels].filter((v,i)=>{const q=d.getImageData((i%side+.5)*s,(Math.floor(i/side)+.5)*s,1,1).data;return [0,1,2].some(j=>Math.abs(q[j]-parseInt(col[v].slice(1+2*j,3+2*j),16))>12)}).length]}),[false,0])};
 const t={page,context,errors,
  tile:async()=>{await page.tap('#nextPicture');await page.locator('#mystery').scrollIntoViewIfNeeded()},
  start:async()=>{await t.tile();await page.tap('#mystery');await page.waitForFunction(()=>mystery())},
  // Give cubes a saved result, as solving them does.
  build:async list=>{await page.evaluate(([key,list])=>{
    const all=JSON.parse(localStorage.getItem(key)||'{}'),row=all[pixels]||[];for(const k of list)row[k]={ms:900,moves:2,help:false};
    all[pixels]=Array.from(row,v=>v||null);localStorage.setItem(key,JSON.stringify(all));dispatchEvent(new StorageEvent('storage',{key}))},[runs,list])},
  tap:async k=>{const r=await page.locator('#grid').boundingBox(),n=await page.evaluate(()=>side/3);await page.touchscreen.tap(r.x+r.width*(k%n+.5)/n,r.y+r.height*(Math.floor(k/n)+.5)/n)},
  whole,
  lost:async name=>{await page.waitForSelector('#mysteryGuess [data-act=again]');const text=await page.innerText('#mysteryGuess');
   assert(text.includes(name));assert.match(text,/No score/);assert.doesNotMatch(text,/\d \/ \d/);await whole();
   assert.deepEqual(await page.evaluate(n=>[mystery(),journal.unlocked.includes(n)],name),[null,false])},
  state:()=>page.evaluate(()=>mystery()),
  clean:async()=>{await page.waitForTimeout(80);assert.deepEqual(await page.evaluate(()=>[...new Set(leaks)]),[])}};
 return t
}
const tests={
 'the hidden picture is never drawn before it is solved':async()=>{
  const t=await open('#small',{}),p=t.page;await t.start();
  assert.deepEqual(await p.evaluate(()=>[document.querySelector('#pictureGoal').hidden,document.querySelector('#guessKey').hidden,document.querySelector('#quick').checkVisibility()]),[true,false,false]);
  await p.waitForTimeout(1700);await t.build([0,7,20]);await t.clean();
  assert.deepEqual((await p.locator('#pictureRun button:visible').allInnerTexts()).map(v=>v.replace(/\s/g,'')),['3/36','↻6']);
  // Every other way to see, save, share or paint the board.
  const code=await p.evaluate(()=>{
   showDesignPreview();document.querySelector('#designPreview').close();zoom(true);document.querySelector('#enlarge').close();
   choose('R');setBoardInk(true);openRace();openLibrary();document.querySelector('[data-list="2"]').click();lookForLeaks();
   const cards=document.querySelectorAll('#cabinet canvas').length;document.querySelector('#libraryBox').close();
   return {ink:inkEnabled,race:document.querySelector('#race').open,cards,saved:activeDesign()===pixels,name:document.body.innerText.includes(mystery().name)}});
  assert.deepEqual(code,{ink:false,race:false,cards:0,saved:false,name:false});
  // Undo, redo, another size and back, and a reload.
  await p.evaluate(()=>{document.querySelector('#undo').onclick();document.querySelector('#redo').onclick()});assert(await t.state());
  await p.evaluate(()=>document.querySelector('#large').click());assert.equal(await t.state(),null);assert(await p.evaluate(()=>pixels!==artFor(30)[mysteries[18].name]));
  await p.evaluate(()=>document.querySelector('#small').click());assert(await t.state());await t.clean();
  await p.reload();await carryOn(p);await p.waitForTimeout(500);assert(await t.state());assert.equal(await p.evaluate(()=>cubesBuilt(pixels)),3);return t},
 'guessing scores the cubes used and adds four for each wrong answer':async()=>{
  const t=await open(),p=t.page;await t.start();const m=await t.state();
  assert.equal(new Set(m.options).size,4);assert(await p.evaluate(o=>o.every(n=>secretNames.includes(n)),m.options));
  await p.tap('#guessKey');assert.equal(await p.locator('[data-guess]:enabled').count(),0);await p.tap('#mysteryGuess [data-act=close]');
  await t.build([4,5]);await p.tap('#guessKey');
  await p.tap('[data-guess="'+m.options.findIndex(n=>n!==m.name)+'"]');assert.equal(await p.locator('[data-guess]:enabled').count(),3);
  await p.reload();await carryOn(p);await p.tap('#guessKey');assert.equal(await p.locator('[data-guess]:enabled').count(),3);
  await p.tap('[data-guess="'+m.options.indexOf(m.name)+'"]');assert.equal((await t.state()).score,6);
  // Carry on without looking, then reveal it.
  await p.tap('#mysteryGuess [data-act=close]:not([aria-label])');await t.build([4,5,6]);assert.equal((await t.state()).score,6);await t.clean();
  await p.tap('#guessKey');await p.tap('[data-act=reveal]');await p.waitForSelector('#mysteryGuess [data-act=again]');
  assert.match(await p.innerText('#mysteryGuess'),/6 \/ 9/);assert.equal(await t.state(),null);
  assert.equal(await p.evaluate(()=>journal.unlocked.length),1);
  // That is the end. The whole picture stays, even after a reload or a trip to another size.
  assert.equal(await p.locator('#mysteryGuess button').count(),2);await p.tap('#mysteryGuess [data-act=close]');await t.whole();
  await t.tap(8);await p.waitForSelector('#mysteryGuess[open]');assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('dialog[open]')].map(d=>d.id)),['mysteryGuess']);
  await p.tap('#mysteryGuess [data-act=close]');await p.evaluate(()=>document.querySelector('#small').click());await p.evaluate(()=>document.querySelector('#miniSize').click());await t.whole();
  await p.reload();await carryOn(p);await p.waitForTimeout(500);await t.whole();
  // Choosing the same picture on purpose plays it normally, with its cubes kept.
  await p.evaluate(()=>{const n=mysteries[9].name;loadBoard(design(n),{name:n});paintPlayBoard()});
  assert.deepEqual(await p.evaluate(()=>[boardMystery(),cubesBuilt(pixels),document.querySelector('#pictureGoal').hidden]),[null,3,false]);
  await p.evaluate(()=>startMystery(-1));const b=await t.state();assert.notEqual(b.name,m.name);
  // Reaching the total is allowed. Going past it ends the mystery with no score.
  await t.build([0]);await p.tap('#guessKey');const wrong=b.options.filter(n=>n!==b.name),pick=n=>p.tap('[data-guess="'+b.options.indexOf(n)+'"]');
  await pick(wrong[0]);await pick(wrong[1]);assert(await t.state());assert.match(await p.innerText('#mysteryGuess'),/9 \/ 9/);
  assert.match(await p.innerText('#pictureRun'),/9\/9/);await pick(wrong[2]);await t.lost(b.name);
  // On a bigger picture the same guesses leave room to carry on.
  await p.tap('#mysteryGuess [data-act=close]');await p.evaluate(()=>document.querySelector('#small').click());await p.evaluate(()=>startMystery(-1));await t.build([0]);await p.tap('#guessKey');
  const c=await t.state();for(const n of c.options.filter(n=>n!==c.name))await p.tap('[data-guess="'+c.options.indexOf(n)+'"]');
  await p.tap('[data-guess="'+c.options.indexOf(c.name)+'"]');assert.equal((await t.state()).score,13);return t},
 'one cube too many ends the mystery, unless the picture has been named':async()=>{
  const t=await open('#miniSize',{}),p=t.page;
  for(const named of [false,true]){
   await p.evaluate(()=>startMystery(-1));await p.waitForTimeout(1700);const m=await t.state();await t.build([0,1,2,3,4]);await p.tap('#guessKey');
   await p.tap('[data-guess="'+m.options.findIndex(n=>n!==m.name)+'"]');if(named)await p.tap('[data-guess="'+m.options.indexOf(m.name)+'"]');
   await p.tap('#mysteryGuess [data-act=close]');await p.waitForTimeout(150);await t.tap(8);await p.waitForSelector('#tileChallenge[open]');await p.waitForTimeout(1300);
   if(await p.locator('#solo [data-do=physical]').count())await p.tap('#solo [data-do=physical]');
   if(!named){await t.lost(m.name);assert.equal(await p.evaluate(()=>cubesBuilt(pixels)),6);await p.tap('#mysteryGuess [data-act=close]')}
   else{await p.waitForSelector('#tileChallenge',{state:'hidden'});await p.waitForTimeout(500);assert.equal((await t.state()).score,9);assert(!await p.locator('#pictureJump').count())}
  }return t},
 'solving the last cube reveals the picture':async()=>{
  const t=await open(),p=t.page;await t.start();const name=(await t.state()).name;
  await t.build([0,1,2,3,4,5,6,7]);const r=await p.locator('#grid').boundingBox();await p.touchscreen.tap(r.x+r.width*5/6,r.y+r.height*5/6);
  await p.waitForFunction(()=>document.querySelector('#tileChallenge').open);await p.waitForTimeout(700);
  if(await p.locator('#solo [data-do=physical]').count())await p.tap('#solo [data-do=physical]');
  await p.waitForSelector('#mysteryGuess [data-act=scores]');assert((await p.innerText('#mysteryGuess')).includes(name));
  assert.deepEqual(await p.evaluate(()=>[mystery(),journal.unlocked,journal.done.length]),[null,[name],1]);
  await p.tap('#mysteryGuess [data-act=scores]');assert(await p.isVisible('#pictureResults'));return t},
 'giving up shows the picture without unlocking it':async()=>{
  const t=await open(),p=t.page;await t.start();await p.tap('#guessKey');await p.tap('[data-act=giveUp]');await p.tap('#ok');
  await p.waitForSelector('#mysteryGuess [data-act=again]');assert.deepEqual(await p.evaluate(()=>[mystery(),journal.unlocked]),[null,[]]);
  await p.tap('#mysteryGuess [data-act=close]');await t.whole();await p.tap('#guessKey');assert(await t.state());return t},
 'a part-built mystery can be continued or replaced, and level filters count':async()=>{
  const t=await open(),p=t.page;await t.start();const first=(await t.state()).name;await t.build([3]);
  await p.evaluate(()=>{next='Fox';start()});assert.equal(await t.state(),null);
  await t.tile();assert.match(await p.innerText('#mystery .tileProgress'),/1\/9/);await p.tap('#mystery');await p.tap('#mysteryContinue');
  assert.equal((await t.state()).name,first);assert.equal(await p.evaluate(()=>cubesBuilt(pixels)),1);
  await p.tap('#nextPicture');await p.tap('#filters .l3');await p.locator('#mystery').scrollIntoViewIfNeeded();await p.tap('#mystery');await p.tap('#mysteryNew');
  const next=(await t.state()).name;assert.notEqual(next,first);assert.equal(await p.evaluate(n=>ratings[9][n],next),3);await t.clean();
  // Another one keeps the chosen level.
  await p.tap('#guessKey');await p.tap('[data-act=giveUp]');await p.tap('#ok');await p.tap('#mysteryGuess [data-act=again]');
  const third=(await t.state()).name;assert.notEqual(third,next);assert.equal(await p.evaluate(n=>ratings[9][n],third),3);return t},
 'every mystery comes up once before any repeats, and a repeat starts empty':async()=>{
  const t=await open(),p=t.page;await t.start();const seen=[(await t.state()).name];await t.build([0]);
  for(let i=1;i<26;i++){await p.evaluate(()=>startMystery(-1));seen.push((await t.state()).name)}
  assert.equal(new Set(seen.slice(0,25)).size,25);assert.equal(await p.evaluate(()=>cubesBuilt(pixels)),0);return t},
 'a drawing is not replaced without asking, and damaged data is ignored':async()=>{
  const t=await open(),p=t.page;await p.evaluate(()=>loadBoard('RG'.repeat(41).slice(0,81),null));
  await t.tile();await p.tap('#mystery');assert(await p.evaluate(()=>document.querySelector('#confirmBox').open&&!mystery()));
  await p.tap('#ok');assert(await t.state());
  for(const bad of ['null','5','{"9":{"name":"Fox"}}','{bad','{"9":{"name":"A","pixels":"'+'W'.repeat(81)+'","options":["B"]}}']){
   await p.evaluate(([k,v])=>localStorage.setItem(k,v),[hidden,bad]);await p.reload();assert.equal(await t.state(),null)
  }return t}
};
tests['revealing turns the hidden cubes into the picture, and a tap skips it']=async()=>{
  const t=await open('#small',{}),p=t.page;await t.start();await t.build([0,8]);await p.waitForTimeout(1900);
  // Plain cubes on the board, part way through, that are neither the picture nor a question mark.
  const run=async tap=>{
   await p.tap('#guessKey');await p.tap('[data-act=giveUp]');await p.tap('#ok');await p.waitForTimeout(700);
   const mid=await p.evaluate(()=>({sweeping:!!document.querySelector('#pictureJump'),ended:mysteries[18].ended}));
   assert.deepEqual(mid,{sweeping:true,ended:'gaveUp'});await assert.rejects(t.whole());
   if(tap)await p.touchscreen.tap(190,400);
   await p.waitForSelector('#mysteryGuess [data-act=again]',{timeout:tap?600:4000});await t.whole()
  };
  await run(false);await p.tap('#mysteryGuess [data-act=again]');await p.waitForTimeout(1900);await run(true);
  // Closing the game half way through still leaves it revealed.
  await p.tap('#mysteryGuess [data-act=again]');await p.waitForTimeout(1900);await p.tap('#guessKey');await p.tap('[data-act=giveUp]');await p.tap('#ok');await p.waitForTimeout(500);
  await p.reload();await carryOn(p);await p.waitForTimeout(500);await t.whole();return t
};
tests['times and a paused build from the old Mystery are kept, and pictures can still be timed']=async()=>{
  const t=await open(),p=t.page,old={id:'abcdefgh1',key:'M:9:2:1',ms:61000,at:1790000000000,practice:false};
  const paused=JSON.stringify({name:'Magnifier',index:3,mode:2,order:[0,1,2,3,4,5,6,7,8],elapsed:9000,practice:false});
  await p.evaluate(([t,m])=>{localStorage.setItem('studio2.times',JSON.stringify([t]));localStorage.setItem('public-mystery-9',m)},[old,paused]);
  await p.reload();await p.waitForTimeout(400);await p.evaluate(()=>document.querySelector('#miniSize').click());await t.start();assert.equal(await p.evaluate(()=>cubesBuilt(pixels)),0);
  await p.evaluate(()=>{loadBoard(design('Fox'),{name:'Fox'});openRace()});await p.tap('#raceStart');await p.waitForSelector('#raceStop:visible');
  await p.tap('#racePause');assert(await p.isVisible('#pictureCover'));await p.tap('#racePause');await p.waitForTimeout(150);await p.tap('#raceStop');
  await p.waitForSelector('#raceShare:visible');assert.match(await p.innerText('#raceSummary'),/New personal best/);
  const times=await p.evaluate(()=>storedTimes());assert.equal(times.length,2);assert.deepEqual(times.find(v=>v.id===old.id),old);
  assert.equal(await p.evaluate(()=>localStorage.getItem('public-mystery-9')),paused);return t
};
const pickName=async(p,right)=>p.tap('[data-guess="'+await p.evaluate(r=>mystery().options.findIndex(n=>(n===mystery().name)===r),right)+'"]');
tests['Paint goes off whenever a hidden picture comes back']=async()=>{
  const t=await open(),p=t.page,ink=()=>p.evaluate(()=>[!!mystery(),inkEnabled]),paint=()=>p.tap('#workModes button:nth-child(2)');
  const dab=async()=>{await t.tap(0);await p.waitForTimeout(120)},shut=async()=>{
   // Leave as a player would. A plain cube closes itself.
   for(let i=0;i<40&&await p.evaluate(()=>document.querySelector('#tileChallenge').open);i++){
    await p.evaluate(()=>(document.querySelector('#solo [data-do=discardTile]')||document.querySelector('#solo .bar [data-do=picture]'))?.click());await p.waitForTimeout(100)
   }assert(!await p.evaluate(()=>document.querySelector('#tileChallenge').open))};
  await t.start();const art=(await t.state()).pixels;
  // Undo, using the real controls.
  await p.evaluate(()=>{next='Gwil';start()});await paint();assert.deepEqual(await ink(),[false,true]);await p.tap('#undo');assert.deepEqual(await ink(),[true,false]);
  assert(await p.locator('#workModes button:nth-child(2)').isDisabled());await dab();await shut();assert.equal((await t.state()).pixels,art);
  // Redo: go back before the mystery, paint nothing, then forward again.
  await p.evaluate(()=>document.querySelector('#undo').onclick());assert.equal((await ink())[0],false);await paint();await p.tap('#redo');
  assert.deepEqual(await ink(),[true,false]);await dab();await shut();assert.equal((await t.state()).pixels,art);
  // Another size and back.
  await p.evaluate(()=>document.querySelector('#small').click());await paint();assert.deepEqual(await ink(),[false,true]);await p.evaluate(()=>document.querySelector('#miniSize').click());assert.deepEqual(await ink(),[true,false]);
  // The toolbox and brushes refuse too, even if called directly.
  await p.evaluate(()=>{for(const n of ['Rotate','Flip across','Flip down'])rearrange(n);inkEnabled=true;paintPoint(1,1);inkEnabled=false});
  assert.equal((await t.state()).pixels,art);await t.clean();return t
};
tests['closing the game on the last result cannot rescue or lose a mystery']=async()=>{
  const t=await open(),p=t.page;
  // Over the limit: five cubes, a wrong guess, then a sixth cube and a reload while its result is showing.
  await t.start();const lost=(await t.state()).name;
  const order=await p.evaluate(()=>{const f=k=>cubeFace(pixels,k),flat=k=>f(k)===f(k)[4].repeat(9);return [...Array(9).keys()].sort((a,b)=>flat(b)-flat(a))});
  await t.build(order.slice(0,5));await p.tap('#guessKey');await pickName(p,false);await p.tap('#mysteryGuess [data-act=close]');
  await t.tap(order[8]);await p.waitForSelector('#solo [data-do=physical]');await p.waitForTimeout(500);await p.tap('#solo [data-do=physical]');await p.waitForTimeout(150);
  assert.equal(await p.evaluate(()=>cubesBuilt(pixels)),6);await p.reload();await carryOn(p);await p.waitForTimeout(400);
  assert.deepEqual(await p.evaluate(()=>[mystery(),boardMystery().ended,boardMystery().score,journal.unlocked]),[null,'over',null,[]]);await t.whole();
  await t.tap(0);await t.lost(lost);
  // Every cube saved, but closed before the finish. This one counts.
  await p.tap('#mysteryGuess [data-act=again]');const won=(await t.state()).name;await t.build([0,1,2,3,4,5,6,7,8]);await p.reload();await carryOn(p);await p.waitForTimeout(400);
  assert.deepEqual(await p.evaluate(()=>[mystery(),journal.unlocked,journal.done.length]),[null,[won],1]);await t.whole();
  // A score already secured is safe, however many cubes follow.
  await p.evaluate(()=>startMystery(-1));await t.build([0,1,2]);await p.tap('#guessKey');await pickName(p,false);await pickName(p,true);
  await t.build([3,4,5,6]);await p.reload();await carryOn(p);await p.waitForTimeout(400);assert.equal((await t.state()).score,7);return t
};
tests['guesses in two tabs share one count']=async()=>{
  const t=await open(),a=t.page;await t.start();await t.build([0]);
  const b=await t.context.newPage();b.setDefaultTimeout(7000);b.on('pageerror',e=>t.errors.push(e.message));await b.goto(url);await b.waitForTimeout(500);
  if(!await b.evaluate(()=>mystery()))await b.evaluate(()=>document.querySelector('#miniSize').click());await b.tap('[data-do=mosaics]');await b.tap('[data-do=carryOn]');
  await a.tap('#guessKey');await b.tap('#guessKey');await pickName(a,false);
  // The other tab’s open guess screen catches up.
  await b.waitForFunction(()=>document.querySelectorAll('[data-guess]:disabled').length===1);assert.match(await b.innerText('#mysteryGuess'),/5 \/ 9/);
  // Even if the message between tabs never arrives, the saved state wins.
  await b.evaluate(()=>{window.addEventListener('storage',e=>e.stopImmediatePropagation(),true);window.refreshGuess=()=>{}});
  await a.evaluate(()=>{const m=mystery(),n=m.options.find(n=>n!==m.name&&!m.wrong.includes(n));storeMystery(9,{...m,wrong:[...m.wrong,n]})});
  await pickName(b,true);if(!(await b.evaluate(()=>mystery()?.score)))await pickName(b,true);
  assert.equal(await b.evaluate(()=>mystery().score),9);assert.equal(await b.evaluate(()=>mystery().wrong.length),2);return t
};
// Four at a time. Every page does its own start-up work, so opening them all at once can take longer than a page is given.
let bad=0;const waiting=Object.entries(tests);
await Promise.all(Array.from({length:4},async()=>{for(;;){const next=waiting.shift();if(!next)return;const [name,run]=next;
 let t;try{t=await run();await t.clean();assert.deepEqual(t.errors,[]);console.log('ok  ',name)}
 catch(e){bad++;console.log('FAIL',name+'\n    ',e.message.split('\n').slice(0,14).join('\n     '))}
}}));
await browser.close();server.close();console.log(bad?bad+' failed':Object.keys(tests).length+' passed');process.exitCode=bad?1:0;

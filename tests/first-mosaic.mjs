// Run with node tests/first-mosaic.mjs and Playwright Chromium.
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
let count=0;
async function check(name,run,width=390,height=844,reducedMotion='reduce'){
 const page=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true,serviceWorkers:'block',reducedMotion});
 const errors=[];
 page.setDefaultTimeout(8000);
 page.on('pageerror',e=>errors.push(e.message));
 try{
  await run(page);
  assert.deepEqual(errors,[]);
  console.log('ok',name);count++
 }finally{await page.close()}
}
const shown=p=>p.locator('#tileChallenge[open][data-intro]').isVisible();
// A new player starts on the home screen. The parrot comes the first time they open Pictures.
const open=async(p,again)=>{if(!again)await p.goto(url);assert(!await shown(p));await p.click('[data-do=mosaics]');assert(await shown(p))};
const step=p=>p.innerText('#solo .topline b');
const marker=p=>p.evaluate(()=>localStorage.getItem('cubeQuest.firstMosaic.v1'));
async function swipe(p,selector,x,y,end){
 const r=await p.locator(selector).boundingBox(),session=await p.context().newCDPSession(p);
 for(let i=0;i<=9;i++){
  const point={x:r.x+r.width*(x+(end-x)*i/8),y:r.y+r.height*y};
  await session.send('Input.dispatchTouchEvent',{type:i===0?'touchStart':i===9?'touchEnd':'touchMove',touchPoints:i===9?[]:[point]})
 }
 await session.detach()
}
async function fits(p){
 const box=await p.locator('#tileChallenge').evaluate(e=>[e.clientWidth,e.scrollWidth,e.clientHeight,e.scrollHeight]);
 assert(box[0]>=box[1]-1&&box[2]>=box[3]-1,'overflow '+box)
}
async function noScore(p){
 assert.deepEqual(await p.evaluate(()=>Object.keys(localStorage).filter(k=>k.startsWith('studio3.')||k==='studio2.times')),[])
}
async function keyboard(p){
 for(const key of ['ArrowLeft','ArrowRight'])await p.keyboard.press(key);
 await p.waitForSelector('#solo .go')
}
try{
 for(const [lang,word] of Object.entries({en:'parrot',cy:'parot',es:'loro','zh-Hans':'鹦鹉',ja:'オウム'})){
  await check('finish without scoring, then nine cubes and reload '+lang,async p=>{
   await p.goto(url);assert(await p.isVisible('.versus'));await open(p,true);
   await p.selectOption('#solo select',lang);
   assert((await p.innerText('#soloHeading')).includes(word));
   assert.equal(await p.locator('.macaw canvas').count(),1);
   assert.equal(await p.locator('.macaw .gap').count(),1);
   assert(await p.locator('.macaw canvas').evaluate(c=>{
    const ctx=c.getContext('2d'),sample=(x,y)=>ctx.getImageData(x,y,1,1).data[0];
    return sample(126,342)>sample(144,342)&&sample(324,36)===sample(325,36)
   }));
   assert.equal(await marker(p),'0');await fits(p);await noScore(p);
   await p.tap('.gap');await p.waitForSelector('#solo .viewport canvas');await fits(p);
   assert.equal(await p.locator('#solo #spinTip,#solo time,#solo [data-do=side0],#solo [data-do=solvePrefs],#solo [data-do=undo]').count(),0);
   assert(!await p.isVisible('#dragTip .keyHint'));
   assert.match(await step(p),/1 *\/ *2/);
   await swipe(p,'#solo canvas',.48,.445,.1);assert.match(await step(p),/2 *\/ *2/);
   await swipe(p,'#solo canvas',.27,.72,.69);await p.waitForSelector('#solo .go');
   assert.equal(await p.innerText('.takeOff'),({en:'Take off with your next challenge!',cy:'I ffwrdd â ti at yr her nesaf!',es:'¡Despega hacia tu próximo reto!','zh-Hans':'向下一个挑战出发！',ja:'次のチャレンジへ出発！'})[lang]);
   assert.equal(await p.innerText('#solo .go'),({en:'Build the rocket',cy:'Adeilada’r roced',es:'Construye el cohete','zh-Hans':'拼出火箭',ja:'ロケットを組み立てよう'})[lang]);
   assert.match(await p.innerText('.victory'),/36\/36/);assert.equal(await marker(p),'1');
   await fits(p);await noScore(p);await p.waitForSelector('#pictureJump',{state:'detached'});await p.tap('#solo .go');await p.waitForSelector('#tileChallenge[open]',{state:'hidden'});
   assert(!await shown(p));assert(await p.evaluate(()=>side===9&&pixels===miniArt['Little rocket']));
   // Mosaic comes first, with its sizes, and the rocket is ready to start.
   assert.equal(await p.locator('#solo [data-do^=size]').count(),3);assert.equal(await p.getAttribute('[data-do=size9]','aria-pressed'),'true');await p.tap('[data-do=carryOn]');assert(await p.isVisible('#grid'));
   await noScore(p);await p.reload();assert(!await shown(p))
  },320,568)
 }
 await check('wrong direction and row, keyboard, replay and landscape',async p=>{
  await open(p);await fits(p);await p.tap('.gap');await p.waitForSelector('#solo .viewport canvas');await fits(p);
  await swipe(p,'#solo canvas',.33,.445,.8);await swipe(p,'#solo canvas',.28,.72,.65);
  assert.match(await step(p),/1 *\/ *2/);
  await p.keyboard.press('ArrowLeft');await p.keyboard.press('ArrowRight');await p.waitForSelector('#solo .go');
  await fits(p);await p.waitForSelector('#pictureJump',{state:'detached'});await p.tap('.againBird');await p.waitForSelector('.gap');await p.tap('.gap');await p.waitForSelector('#solo .viewport canvas');await keyboard(p);await noScore(p)
 },844,390);
 await check('turns from white to yellow without a drag, then lands',async p=>{
  await open(p);
  const front=()=>Array.from(document.querySelector('#solo .viewport canvas').getContext('2d').getImageData(306,478,1,1).data);
  await p.evaluate(()=>document.querySelector('.gap').click());
  assert((await p.evaluate(front))[2]>210,'starts on white');
  await p.waitForTimeout(1400);
  const [r,g,b]=await p.evaluate(front);
  assert(r>210&&g>170&&b<100,'yellow is ready');
  await p.evaluate(()=>{
   window.celebration=[];
   new MutationObserver(records=>{
    for(const record of records)for(const el of record.addedNodes){
     if(el.id==='pictureJump')celebration.push('leap');
     if(el.classList?.contains('land'))celebration.push('land');
     if(el.querySelector?.('.victory'))celebration.push(document.querySelector('#pictureJump,.macaw .land')?'early':'trophy')
    }
   }).observe(document.body,{childList:true,subtree:true})
  });
  await keyboard(p);
  const order=await p.evaluate(()=>celebration);
  assert.deepEqual(order,['land','leap','trophy']);
  await noScore(p)
 },390,844,'no-preference');
 const desktop=await browser.newPage({viewport:{width:1024,height:768},serviceWorkers:'block',reducedMotion:'reduce'});
 try{
  await open(desktop);await desktop.click('.gap');
  for(const [key,arrow] of [['ArrowLeft','←'],['ArrowRight','→']]){
   await desktop.waitForSelector('#dragTip kbd');
   assert.equal(await desktop.innerText('#dragTip kbd'),arrow);await fits(desktop);
   await desktop.keyboard.press(key)
  }
  await desktop.waitForSelector('#solo .go');count++;console.log('ok desktop arrow prompts match the working keys')
 }finally{await desktop.close()}
 await check('interrupted parrot comes back with Pictures until it is finished',async p=>{
  await open(p);await p.tap('.gap');await p.waitForSelector('#solo .viewport canvas');await p.reload();assert(await p.isVisible('.versus'));await open(p,true);
  await p.tap('.gap');await p.waitForSelector('#solo .viewport canvas');await keyboard(p);await p.reload();assert(!await shown(p));if(await p.isVisible('.versus'))await p.click('[data-do=mosaics]');assert(!await shown(p));await noScore(p)
 });
 await check('skip leaves the player in Pictures, and it isn’t shown again',async p=>{
  await open(p);await p.click('#solo [data-do=skip]');assert(!await shown(p));assert(await p.isVisible('[data-do=carryOn]'));await p.click('#dailyLaunch');await p.click('[data-do=mosaics]');
  await noScore(p);await p.reload();assert(!await shown(p))
 });
 await check('the dailies, drawing and solving never bring up the parrot',async p=>{
  await p.goto(url);for(const key of ['dailyFive','solves','faces']){await p.click('[data-do='+key+']');assert(!await shown(p),key);await p.click('#dailyLaunch')}
  await p.reload();assert(!await shown(p));await open(p,true)
 });
 await check('the first finished picture leads Home, where anything untried says New',async p=>{
  const news=()=>p.evaluate(()=>[...document.querySelectorAll('.half em')].map(e=>e.parentElement.dataset.do)),rest=['dailyFive','faces','solves','learn','realCube'];
  const finish=async()=>{await p.evaluate(k=>{const v=JSON.stringify({...JSON.parse(localStorage.getItem(k)||'{}'),[pixels]:Array.from({length:side*side/9},()=>({ms:1000,moves:4,at:Date.now()}))});localStorage.setItem(k,v);dispatchEvent(new StorageEvent('storage',{key:k,newValue:v}))},'studio3.pictureRuns.v1');
   await p.click('button[aria-label^="Cube breakdown"]');await p.locator('#pictureResults [data-view=result]').click()};
  await p.goto(url);assert.deepEqual(await news(),[],'nothing is marked before anything has been played');await open(p,true);await p.tap('.gap');await keyboard(p);await p.click('#solo .go');await p.click('[data-do=carryOn]');
  await finish();assert(await p.isVisible('#pictureResults [data-view=tour].primary'));assert(await p.isVisible('#pictureResults .biggerKey:not(.primary)'));
  await p.click('#pictureResults [data-view=close]');await p.waitForSelector('.versus');assert.deepEqual(await news(),rest);
  await p.click('[data-do=learn]');await p.click('#dailyLaunch');assert.deepEqual(await news(),rest.filter(k=>k!=='learn'));await p.reload();await p.waitForSelector('.versus');assert.deepEqual(await news(),rest.filter(k=>k!=='learn'));
  // From now on a finished picture offers the same one bigger, and closing it stays put.
  await p.click('[data-do=mosaics]');await p.click('[data-do=carryOn]');await finish();assert.equal(await p.locator('#pictureResults [data-view=tour]').count(),0);
  await p.click('#pictureResults .biggerKey.primary');assert(await p.evaluate(()=>side===18&&pixels===templates['Rocket launch']));assert(await p.isVisible('#grid'));
  await finish();assert.match(await p.innerText('.biggerKey'),/100 cubes/);await p.click('#pictureResults [data-view=close]');assert(await p.isVisible('#grid'))
 });
 await check('someone who already played isn’t told Mosaic and the Daily are new',async p=>{
  await p.addInitScript(()=>localStorage.setItem('studio3.pictureRuns.v1','{}'));await p.goto(url);assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('.half em')].map(e=>e.parentElement.dataset.do)),['solves','learn','realCube'])
 });
 await check('the picture list has every size, and switching loses nothing',async p=>{
  await p.addInitScript(()=>localStorage.setItem('public445-draft-9','Y'.repeat(81)));await p.goto(url);await p.click('[data-do=mosaics]');await p.click('[data-do=size9]');await p.click('[data-do=carryOn]');await p.click('#nextPicture');
  const size=()=>p.getAttribute('#gallerySizes [aria-pressed=true]','data-size'),many=()=>p.evaluate(()=>galleryItems('All pictures').length);assert.equal(await size(),'9');const few=await many();
  await p.click('#topics [data-category=Animals]');await p.click('#gallerySizes [data-size="18"]');assert.equal(await size(),'18');assert(await many()>2*few);assert.equal(await p.innerText('#galleryTitle'),'Animals');assert.match(await p.innerText('#found'),/36 cubes/);
  await p.click('#gallerySizes [data-size="30"]');assert.match(await p.innerText('#found'),/100 cubes/);await p.click('#gallerySizes [data-size="9"]');await p.click('#closeGallery');assert(await p.evaluate(()=>side===9&&pixels==='Y'.repeat(81)));
  // One Face has just the one size.
  await p.click('#dailyLaunch');await p.click('#dailyLaunch');await p.click('[data-do=faces]');await p.click('[data-do=faceLevel0]');assert(!await p.isVisible('#gallerySizes'))
 });
 await check('shared link bypasses introduction',async p=>{
  await p.goto(url+'#invalid');assert(!await shown(p))
 });
 await check('blocked storage skips introduction',async p=>{
  await p.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw Error('storage unavailable')}}));
  await p.goto(url);assert(!await shown(p));assert(await p.isVisible('[data-do=dailyFive]'));await p.click('[data-do=mosaics]');assert(!await shown(p))
 });
 await check('only the game’s own storage signals a prior visit',async p=>{
  await p.addInitScript(()=>localStorage.setItem('unrelated-app','1'));
  await open(p);await p.reload();await open(p,true)
 });
 await check('read-only storage skips the tutorial',async p=>{
  await p.addInitScript(()=>{Storage.prototype.setItem=()=>{throw Error('full')}});
  await p.goto(url);assert(!await shown(p));assert(await p.isVisible('[data-do=dailyFive]'));await p.click('[data-do=mosaics]');assert(!await shown(p))
 });
 await check('old HTML with new script uses the original landing flow',async p=>{
  await p.route(url,async route=>{
   const response=await route.fetch();
   await route.fulfill({response,body:(await response.text()).replace('const newMosaicPlayer=', 'const unusedFlag=')})
  });
  await p.goto(url);assert(!await shown(p));assert(await p.isVisible('[data-do=dailyFive]'));await p.click('[data-do=mosaics]');assert(!await shown(p))
 });
 await check('the game opens on Home, and Mosaic carries on with a saved drawing',async p=>{
  await p.addInitScript(()=>{
   const now=new Date(),day=Math.floor((now.getTime()-now.getTimezoneOffset()*60000)/86400000);
   localStorage.setItem('cubeQuest.landing.v1',JSON.stringify({day,tab:9,size:9}));
   localStorage.setItem('public445-draft-9','Y'.repeat(81))
  });
  await p.goto(url);assert(!await shown(p));assert(await p.isVisible('.versus'));await p.click('[data-do=mosaics]');assert(!await shown(p));await p.click('[data-do=size9]');await p.click('[data-do=carryOn]');assert(await p.isVisible('#grid'));assert(await p.evaluate(()=>side===9&&pixels==='Y'.repeat(81)))
 });
 const prior={
  'public445-draft-9':'R'.repeat(81),
  'studio3.single.v1':JSON.stringify({drawing:'WWWWWWRRR',records:{0:{moves:1}},official:{20001:[1500,0,0,0,0]}}),
  'studio3.pictureRuns.v1':'{}',
  'public445-shelf-v1':'[]',
  'studio2.settings':'{"lang":"cy"}',
  'cubeQuest.landing.v1':'{"tab":9,"day":20001,"size":9}'
 };
 for(const [key,value] of Object.entries(prior)){
  await check('existing '+key,async p=>{
   await p.addInitScript(([k,v])=>localStorage.setItem(k,v),[key,value]);
   await p.goto(url);assert(!await shown(p));
   if(key!=='cubeQuest.landing.v1')assert.equal(await p.evaluate(k=>localStorage.getItem(k),key),value)
  })
 }
 await check('interrupted introduction keeps an existing nine-cube drawing',async p=>{
  await open(p);
  await p.evaluate(()=>localStorage.setItem('public445-draft-9','G'.repeat(80)+'R'));
  await p.reload();await open(p,true);await p.tap('.gap');await keyboard(p);await p.click('#solo .go');
  await p.click('#ask #no');await p.waitForSelector('#solo [data-do^=size]');
  assert(await p.evaluate(()=>pixels==='G'.repeat(80)+'R'&&localStorage.getItem('public445-draft-9')===pixels))
 });
 await check('Little rocket stays in the nine-cube gallery only',async p=>{
  await open(p);await p.tap('.gap');await keyboard(p);await p.click('#solo .go');
  assert(await p.evaluate(()=>{
   const space=()=>galleryItems('Space & Science'),name='Little rocket';
   if(space().at(-1)!==name||!space().includes('Rocket launch')||galleryItems('All pictures').length!==197)return false;
   for(const size of [18,30]){
    const original=drafts[size];changeSize(size);
    if(pixels!==original||space().includes(name)||!space().includes('Rocket launch'))return false;
    changeSize(9);if(pixels!==miniArt[name])return false
   }
   return true
  }))
 });
 const snapshot=p=>p.evaluate(()=>({
  save:Object.entries(localStorage).sort(),side,pixels,hidden:document.querySelector('#solo').hidden,
  solo:document.querySelector('#solo').innerHTML
 }));
 const returning=async p=>{
  await p.addInitScript(()=>localStorage.setItem('public445-draft-9','R'.repeat(81)));
  await p.goto(url);assert(!await shown(p))
 };
 await check('Settings > How to play covers every page, and the replay returns to it with storage untouched',async p=>{
  await returning(p);
  await p.click('#options');await p.click('#helpButton');
  assert.deepEqual((await p.$$eval('#guideBody>details>summary',s=>s.map(e=>e.textContent))).slice(0,4),['Par Five Scramble','One Face','Mosaic','Par Five Solve']);
  await p.click('#guideBody summary:text-is("Mosaic")');assert.match(await p.innerText('#replayIntro'),/Replay mosaic intro/);
  const before=await snapshot(p);
  await p.click('#replayIntro');await p.tap('.gap');await p.waitForSelector('#solo .viewport canvas');
  await keyboard(p);assert.match(await p.innerText('#solo .go'),/Back to Help/);
  assert.equal(await p.locator('.takeOff').count(),0);
  await p.click('#solo .go');assert(await p.isVisible('#intro[open]'));
  assert.deepEqual(await snapshot(p),before);
  await p.click('#intro [data-close]');await p.click('#settings [data-close]');assert(await p.isVisible('[data-do=dailyFive]'))
 });
 await check('each page explains itself, and Home has no help link',async p=>{
  await returning(p);
  assert.equal(await p.locator('#solo [data-do=soloGuide]').count(),0);
  for(const [go,title] of [['dailyFive','Par Five Scramble'],['faces','One Face'],['mosaics','Mosaic'],['solves','Par Five Solve']]){
   await p.click('#solo [data-do='+go+']');await p.click('#solo [data-do=soloGuide]');
   assert.equal(await p.innerText('#guideBody h3'),title);assert.equal(await p.locator('#replayIntro').count(),+(go==='mosaics'));
   await p.click('#intro [data-close]');await p.click('#dailyLaunch')
  }
 });
 await check('More > Help replay can be skipped or cancelled over an existing drawing',async p=>{
  await returning(p);await p.click('[data-do=mosaics]');await p.click('[data-do=size9]');await p.click('[data-do=carryOn]');
  await p.click('#extrasHome');await p.click('#guideMe');
  const before=await snapshot(p);
  await p.click('#replayIntro');await p.click('#solo [data-do=skip]');
  assert.deepEqual(await snapshot(p),before);
  await p.click('#replayIntro');await p.click('.gap');await p.keyboard.press('Escape');
  assert(await p.isVisible('#intro[open]'));assert.deepEqual(await snapshot(p),before);
  await p.click('#intro [data-close]');assert(await p.isVisible('#grid'))
 });
 console.log(count+' passed')
}finally{await browser.close();server.close()}

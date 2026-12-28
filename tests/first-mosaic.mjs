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
async function check(name,run,width=390,height=844){
 const page=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'});
 const errors=[];
 page.setDefaultTimeout(4000);
 page.on('pageerror',e=>errors.push(e.message));
 try{
  await run(page);
  assert.deepEqual(errors,[]);
  console.log('ok',name);count++
 }finally{await page.close()}
}
async function swipe(page,row=.84,direction=-1){
 const r=await page.locator('#firstMosaic .middle').boundingBox();
 const session=await page.context().newCDPSession(page);
 const touch=(type,p)=>session.send('Input.dispatchTouchEvent',{type,touchPoints:p==null?[]:[{x:r.x+r.width*p,y:r.y+row*r.height}]});
 await touch('touchStart',direction<0 ? .85 : .15);
 await touch('touchMove',.5);
 await touch('touchMove',direction<0 ? .10 : .90);
 await touch('touchEnd');
 await session.detach()
}
const shown=p=>p.locator('#firstMosaic[open]').isVisible();
async function fits(page){
 const box=await page.locator('#firstMosaic').evaluate(e=>[e.clientWidth,e.scrollWidth,e.clientHeight,e.scrollHeight]);
 assert(box[0]>=box[1]-1&&box[2]>=box[3]-1,'overflow '+box)
}
async function noScore(page){
 assert.deepEqual(await page.evaluate(()=>Object.keys(localStorage).filter(k=>k.startsWith('studio3.')||k==='studio2.times')),[])
}
try{
 for(const [lang,word] of Object.entries({en:'smile',cy:'wên',es:'robot','zh-Hans':'机器人',ja:'ロボット'})){
  await check('touch, layout, no score, reload '+lang,async p=>{
   await p.goto(url);assert(await shown(p));
   await p.selectOption('#firstMosaic select',lang);
   assert((await p.innerText('#smileTitle')).includes(word));
   assert.equal(await p.locator('#firstMosaic .robot>.chunk').count(),9);
   assert.equal(await p.locator('dialog[open] time,dialog[open] [data-do=side0]').count(),0);
   await fits(p);await noScore(p);
   await swipe(p);
   await p.waitForSelector('#tryMosaic');
   await fits(p);await noScore(p);
   assert.equal(await p.locator('#firstMosaic.done').count(),1);
   assert.equal(await p.locator('#firstMosaic .middle .track i:last-child').evaluate(e=>e.style.background),await p.locator('#firstMosaic .goalRow i:last-child').evaluate(e=>e.style.background));
   await p.click('#tryMosaic');
   assert(!await shown(p));
   assert(await p.evaluate(()=>side===9&&pixels===miniArt.Gwil));
   await noScore(p);await p.reload();assert(!await shown(p));
   assert(await p.evaluate(()=>side===9&&pixels===miniArt.Gwil));
  },320,568)
 }
 await check('wrong row, wrong direction, then mouse drag and Daily',async p=>{
  await p.goto(url);await fits(p);
  await swipe(p,.17);await swipe(p,.82,1);
  assert(await p.isVisible('#trySwipe'));await noScore(p);
  const r=await p.locator('#firstMosaic .middle').boundingBox();
  await p.mouse.move(r.x+r.width*.85,r.y+r.height*.83);await p.mouse.down();
  await p.mouse.move(r.x,r.y+r.height*.83,{steps:4});await p.mouse.up();
  await fits(p);await p.click('#tryDaily');assert(await p.isVisible('[data-do=daily0]'));
  await noScore(p)
 },844,390);
 await check('keyboard alternative',async p=>{
  await p.goto(url);await p.press('#firstMosaic .middle','ArrowLeft');
  assert(await p.isVisible('#tryMosaic'));await noScore(p)
 });
 await check('skip opens Daily without starting an attempt',async p=>{
  await p.goto(url);await p.click('#skipMosaic');assert(await p.isVisible('[data-do=daily0]'));
  await noScore(p);await p.reload();assert(!await shown(p))
 });
 await check('shared link bypasses introduction',async p=>{
  await p.goto(url+'#invalid');assert(!await shown(p))
 });
 await check('blocked storage skips introduction',async p=>{
  await p.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw Error('storage unavailable')}}));
  await p.goto(url);assert(!await shown(p));assert(await p.isVisible('[data-do=daily0]'))
 });
 await check('only the game’s own storage signals a prior visit',async p=>{
  await p.addInitScript(()=>localStorage.setItem('unrelated-app','1'));
  await p.goto(url);assert(await shown(p));
  await p.reload();assert(!await shown(p))
 });
 await check('read-only storage skips the tutorial',async p=>{
  await p.addInitScript(()=>{Storage.prototype.setItem=()=>{throw Error('full')}});
  await p.goto(url);assert(!await shown(p));assert(await p.isVisible('[data-do=daily0]'))
 });
 await check('old HTML with new script uses the original landing flow',async p=>{
  await p.route(url,async route=>{
   const response=await route.fetch();
   await route.fulfill({response,body:(await response.text()).replace('const newMosaicPlayer=', 'const unusedFlag=')})
  });
  await p.goto(url);assert(!await shown(p));assert(await p.isVisible('[data-do=daily0]'))
 });
 await check('a saved drawing still opens on its own tab',async p=>{
  await p.addInitScript(()=>{
   const now=new Date(),day=Math.floor((now.getTime()-now.getTimezoneOffset()*60000)/86400000);
   localStorage.setItem('cubeQuest.landing.v1',JSON.stringify({day,tab:9,size:9}));
   localStorage.setItem('public445-draft-9','Y'.repeat(81))
  });
  await p.goto(url);assert(!await shown(p));assert(await p.evaluate(()=>side===9&&pixels==='Y'.repeat(81)))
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
 console.log(count+' passed')
}finally{await browser.close();server.close()}

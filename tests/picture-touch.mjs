// ChatGPT's tests/picture-touch.py for the combined game, starting from the new home screen. Run: node tests/picture-touch.mjs
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url);
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1);try{if(n.includes('..'))throw 0;s.setHeader('Content-Type',{html:'text/html',js:'text/javascript'}[n.split('.').pop()]||'application/octet-stream');s.end(await readFile(new URL(n,root)))}catch{s.statusCode=404;s.end()}}).listen(0,'127.0.0.1');await new Promise(r=>server.once('listening',r));
const browser=await chromium.launch(),context=await browser.newContext({viewport:{width:360,height:760},hasTouch:true}),page=await context.newPage(),errors=[];page.setDefaultTimeout(6000);page.on('pageerror',e=>errors.push(e.message));
await page.addInitScript(()=>localStorage.setItem('cubeQuest.firstMosaic.v1','1'));await page.goto('http://127.0.0.1:'+server.address().port+'/index.html');
const session=await context.newCDPSession(page),down=(x,y)=>session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]}),up=()=>session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
const press=async s=>{const e=page.locator(s);await e.scrollIntoViewIfNeeded();const r=await e.boundingBox();await down(r.x+r.width/2,r.y+r.height/2)};
await page.click('[data-do=pictures]').catch(async()=>{console.log(await page.$$eval('#solo [data-do]',b=>b.map(x=>x.dataset.do)))});
for(const [n,size] of ['#miniSize','#small','#large'].entries()){
 await page.click(size);await page.evaluate('openRace()');await page.tap('#raceStart');await page.tap('#countNumber');await page.waitForSelector('#raceStop:visible');await page.tap('#racePause');await page.tap('#pictureCover');assert(await page.evaluate('runClock.frozen'));await page.tap('#racePause');await page.waitForTimeout(220);
 if(n===1)await down(2,2);else await press(n?'#raceStop':'#raceImage');assert(await page.isVisible('#raceSummary'));const shown=await page.innerText('#raceSummary');await page.waitForTimeout(300);await up();await page.waitForTimeout(100);
 assert.equal(await page.innerText('#raceSummary'),shown);assert.equal(await page.evaluate('storedTimes().length'),n+1);await page.tap('#raceClose');console.log('ok',size)}
await page.evaluate('openRace()');await page.tap('#raceStart');await page.waitForSelector('#raceStop:visible');await page.keyboard.press('Tab');await page.focus('#raceStop');await page.waitForTimeout(100);await page.keyboard.press('Enter');assert(await page.isVisible('#raceSummary'));assert.equal(await page.evaluate('storedTimes().length'),4);await page.tap('#raceClose');console.log('ok keyboard');
assert.deepEqual(errors,[]);console.log('4 passed');await browser.close();server.close();

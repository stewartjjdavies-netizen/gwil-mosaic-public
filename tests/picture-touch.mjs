// The timer over a mosaic, by touch, from the Home everyone sees: every check ChatGPT's tests/picture-touch.py made, and the keyboard. Run: node tests/picture-touch.mjs
// ROOT=<folder> checks another copy of the game.
import {pathToFileURL} from 'node:url';
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright'),root=process.env.ROOT?pathToFileURL(process.env.ROOT+'/'):new URL('../',import.meta.url);
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1);try{if(n.includes('..'))throw 0;s.setHeader('Content-Type',{html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',json:'application/json',svg:'image/svg+xml'}[n.split('.').pop()]||'application/octet-stream');s.end(await readFile(new URL(n,root)))}catch{s.statusCode=404;s.end()}}).listen(0,'127.0.0.1');await new Promise(r=>server.once('listening',r));
const browser=await chromium.launch(),context=await browser.newContext({viewport:{width:360,height:760},hasTouch:true}),page=await context.newPage(),errors=[];page.setDefaultTimeout(6000);page.on('pageerror',e=>errors.push(e.message));
await page.addInitScript(()=>localStorage.setItem('cubeQuest.firstMosaic.v1','1'));const url='http://127.0.0.1:'+server.address().port+'/index.html';
const session=await context.newCDPSession(page),down=(x,y)=>session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]}),up=()=>session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
const press=async s=>{const e=page.locator(s);await e.scrollIntoViewIfNeeded();const r=await e.boundingBox();await down(r.x+r.width/2,r.y+r.height/2)};
const stored=()=>page.evaluate('storedTimes()');
// Home, Mosaics, a size, Start: the way anyone gets there.
const mosaic=async cubes=>{await page.goto(url);await page.waitForSelector('.newHome .ch-door');assert.equal(await page.locator('[data-do=mosaics]').count(),0,'the new Home, not the old one');await page.tap('.newHome [data-door=play] .ch-doorhead');await page.tap('.newHome [data-action=mosaics]');await page.tap('#solo [data-do=size'+cubes+']');await page.tap('#solo [data-do=carryOn]');await page.waitForSelector('#grid:visible')};
for(const [n,cubes] of [9,18,30].entries()){
 await mosaic(cubes);await page.evaluate('openRace()');assert.match(await page.innerText('#raceHelp'),/anywhere/);await page.tap('#raceStart');await page.tap('#countNumber');await page.waitForSelector('#raceStop:visible');
 assert.equal((await stored()).length,n,'nothing is saved before it’s finished');await page.tap('#racePause');await page.tap('#pictureCover');assert(await page.evaluate('runClock.frozen'));await page.tap('#racePause');await page.waitForTimeout(220);
 if(n===1)await down(2,2);else await press(n?'#raceStop':'#raceImage');assert(await page.isVisible('#raceSummary'));assert.equal(await page.evaluate('runClock===null'),true,'and the clock has gone');assert.equal((await stored())[0].key.split(':')[1],String(cubes));
 const shown=await page.innerText('#raceSummary');await page.waitForTimeout(300);await up();await page.waitForTimeout(100);assert.equal(await page.innerText('#raceSummary'),shown);assert.equal((await stored()).length,n+1);assert(await page.isVisible('#raceSummary'));await page.tap('#raceClose');console.log('ok',cubes,'wide, one time saved')}
// Giving one up part way through, and saying yes to that, saves nothing and leaves no clock.
const three=JSON.stringify(await stored());await page.evaluate('openRace()');await page.tap('#raceStart');await page.waitForSelector('#raceStop:visible');await page.tap('#raceClose');await page.tap('#confirmBox #ok');assert.equal(JSON.stringify(await stored()),three);assert.equal(JSON.parse(three).length,3);assert.equal(await page.evaluate('!runClock'),true);console.log('ok given up: still three times, and no clock');
await page.evaluate('openRace()');await page.tap('#raceStart');await page.waitForSelector('#raceStop:visible');await page.keyboard.press('Tab');await page.focus('#raceStop');await page.waitForTimeout(100);await page.keyboard.press('Enter');assert(await page.isVisible('#raceSummary'));assert.equal(await page.evaluate('storedTimes().length'),4);await page.tap('#raceClose');console.log('ok keyboard');
await mosaic(9);
await page.click('#workModes button:first-child');
const tile=await page.evaluate(()=>Array.from({length:9},(_,i)=>i).find(i=>new Set(cubeFace(pixels,i)).size>1));
assert.notEqual(tile,undefined);
const grid=page.locator('#grid');
await grid.scrollIntoViewIfNeeded();
const rect=await grid.boundingBox();
await page.touchscreen.tap(rect.x+rect.width*(tile%3+.5)/3,rect.y+rect.height*(Math.floor(tile/3)+.5)/3);
const physical='button[data-do=physical]';
await page.waitForSelector(physical);
await page.tap('#solo .solveActions',{position:{x:1,y:1}});
assert(await page.isVisible(physical));
await press(physical);
assert(!await page.isVisible(physical),'tile finishes before release');
await up();
assert.equal(await page.evaluate('storedTimes().length'),4);
assert.deepEqual(errors,[]);console.log('ok one cube of it finishes on first contact');console.log('6 passed');await browser.close();server.close();

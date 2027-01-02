// Actual offline Home route and physical Blindfolded on each puzzle.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {extname} from 'node:path';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url);
const types={'.js':'text/javascript','.mjs':'text/javascript','.html':'text/html','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.wasm':'application/wasm','.woff2':'font/woff2'};
const server=createServer(async(q,r)=>{try{const f=new URL('.'+decodeURIComponent(q.url.split('?')[0]),root);r.writeHead(200,{'content-type':types[extname(f.pathname)]||'application/octet-stream'});r.end(await readFile(f));}catch{r.end();}}).listen(0);
await new Promise(r=>server.once('listening',r));const url='http://127.0.0.1:'+server.address().port+'/index.html';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox']});
try{
 await Promise.all(['3x3','2x2','pyraminx'].map(async puzzle=>{
  const c=await browser.newContext({viewport:{width:320,height:640},reducedMotion:'reduce'}),p=await c.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(30000);
  await p.addInitScript(()=>{if(!localStorage.seeded){localStorage.seeded=1;localStorage.setItem('cubeQuest.firstMosaic.v1','1');}});
  await p.goto(url);await p.waitForSelector('.newHome .ch-door');
  await p.evaluate(()=>navigator.serviceWorker.ready);await p.reload();await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
  await c.setOffline(true);await p.reload();await p.waitForSelector('.newHome .ch-door');
  const open=async()=>{await p.evaluate(z=>cubeHost.go('blindfolded',{puzzle:z}),puzzle);await p.locator('#solo [data-act=modereal]').click();};
  const act=k=>p.locator('#solo [data-act="'+k+'"]').click(),key='cubeQuest.game.blindfolded'+(puzzle==='3x3'?'':'.'+puzzle)+'.v1';
  const state=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
  await open();assert.equal(await p.locator('#solo .gameRow').count(),4);await act('level0');
  assert.equal((await state()).realMode.run.phase,'setup');assert.equal(await p.locator('#solo .gameTurns li').count(),2);
  await act('start');await p.waitForSelector('#solo [data-physical-clock]');const start=await state();
  assert.equal(start.realMode.run.phase,'solve');assert.equal(await p.locator('#solo .gameTurns,#solo .viewport canvas,#solo .pyrBoard').count(),0);
  // Clock and concealment survive an offline reload while the eyes are shut.
  await p.reload();await p.waitForSelector('.newHome .ch-door');await open();await act('level0');
  assert.equal((await state()).realMode.run.started,start.realMode.run.started);assert.equal(await p.locator('#solo .gameTurns').count(),0);
  // Tap the top-left corner, away from the stop button. Keep holding long
  // enough to cross the click-guard delay; the release must not answer Yes.
  await p.mouse.move(5,5);await p.mouse.down();
  await p.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).realMode.run.phase==='confirm',key);
  await p.waitForTimeout(650);assert.equal(await p.locator('#solo [data-act=yes]').count(),0);
  await p.mouse.up();await p.waitForSelector('#solo [data-act=yes]');
  const stopped=await state();assert.equal(stopped.realMode.run.phase,'confirm');assert.ok(stopped.realMode.run.elapsed>0);
  assert.equal(await p.locator('#solo .gameTurns').count(),0);await act(puzzle==='2x2'?'no':'yes');
  const result=await state();assert.equal(result.realMode.run.phase,'done');assert.equal(result.realMode.run.solved,puzzle!=='2x2');assert.equal(result.realMode.run.moves,undefined);
  assert.equal(result.realMode.run.elapsed,stopped.realMode.run.elapsed);
  assert.doesNotMatch(await p.locator('#solo').innerText(),/Moves:/);
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await act('levels');await act('modescreen');await act('level1');await p.waitForSelector('#solo [data-act=ready]');
  const both=await state();assert.equal(both.phase,'study');assert.deepEqual(both.realMode.results,result.realMode.results);
  await p.reload();await p.waitForSelector('.newHome .ch-door');await p.evaluate(()=>cubeHost.go('settings'));await p.click('#openBackup');
  const [dl]=await Promise.all([p.waitForEvent('download'),p.click('#backup')]),file=await readFile(await dl.path()),backup=JSON.parse(file);
  const saved=backup.games[puzzle==='3x3'?'blindfolded':'blindfolded@'+puzzle];
  assert.deepEqual(saved.realMode.results,result.realMode.results);assert.equal(saved.phase,'study');
  const fresh=await browser.newContext({viewport:{width:320,height:640}}),f=await fresh.newPage();
  await f.goto(url);await f.waitForSelector('.newHome .ch-door');await f.evaluate(()=>cubeHost.go('settings'));await f.click('#openBackup');
  await f.setInputFiles('#backupFile',{name:'restore.json',mimeType:'application/json',buffer:file});await f.waitForSelector('#confirmBox[open]');await f.click('#ok');
  await f.waitForFunction(()=>/^Restored/.test(document.querySelector('#backupNote').textContent));
  const restored=await f.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);assert.deepEqual(restored.realMode.results,result.realMode.results);
  assert.equal(restored.phase,'study');await fresh.close();
  assert.deepEqual(errors,[]);await c.close();console.log(puzzle+': offline setup, concealed clock, held tap anywhere, report, backup and separate screen save passed');
 }));
}finally{await browser.close();server.close();}

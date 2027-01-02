// Actual offline Home route and physical Memory Cube on each puzzle.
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
  const open=async()=>{await p.evaluate(z=>cubeHost.go('memoryCube',{puzzle:z}),puzzle);await p.locator('#solo [data-act=modereal]').click();};
  const act=k=>p.locator('#solo [data-act="'+k+'"]').click(),key='cubeQuest.game.memoryCube'+(puzzle==='3x3'?'':'.'+puzzle)+'.v1';
  const state=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
  await open();await act('level0');await act('start');await p.waitForSelector('#solo [role=timer]');
  const s=await state();assert.equal(s.realMode.run.phase,'study');assert.equal(await p.locator('#solo .gameTurns').count(),0);
  assert.ok(await p.locator('#solo .viewport canvas,#solo .pyrBoard').count());
  // Dial the wall clock forward only after a real locked target has appeared.
  await p.evaluate(()=>{const prev=Date.now;Date.now=()=>prev()+16000;document.dispatchEvent(new Event('visibilitychange'));});
  await p.waitForSelector('#solo [data-act=done]');assert.equal((await state()).realMode.run.phase,'recall');
  assert.equal(await p.locator('#solo .viewport canvas,#solo .pyrBoard,#solo .gameTurns').count(),0);
  await p.reload();await p.waitForSelector('.newHome .ch-door');await open();await act('level0');
  assert.equal((await state()).realMode.run.phase,'recall');assert.equal(await p.locator('#solo .viewport canvas,#solo .pyrBoard').count(),0);
  await act('done');assert.equal((await state()).realMode.run.phase,'compare');assert.equal(await p.locator('#solo .gameTurns').count(),0);
  await act(puzzle==='2x2'?'no':'yes');const result=await state();
  assert.equal(result.realMode.run.phase,'done');assert.equal(result.realMode.run.matched,puzzle!=='2x2');assert.equal(result.realMode.run.moves,undefined);
  assert.ok(await p.locator('#solo .gameTurns li').count());assert.doesNotMatch(await p.locator('#solo').innerText(),/Moves:/);
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await act('levels');await act('modescreen');await act('level1');await p.waitForSelector('#solo [data-act=ready]');
  const both=await state();assert.equal(both.phase,'study');assert.deepEqual(both.realMode.results,result.realMode.results);
  await p.reload();await p.waitForSelector('.newHome .ch-door');await p.evaluate(()=>cubeHost.go('settings'));await p.click('#openBackup');
  const [dl]=await Promise.all([p.waitForEvent('download'),p.click('#backup')]),file=await readFile(await dl.path()),backup=JSON.parse(file);
  const saved=backup.games[puzzle==='3x3'?'memoryCube':'memoryCube@'+puzzle];
  assert.deepEqual(saved.realMode.results,result.realMode.results);assert.equal(saved.phase,'study');
  const fresh=await browser.newContext({viewport:{width:320,height:640}}),f=await fresh.newPage();
  await f.goto(url);await f.waitForSelector('.newHome .ch-door');await f.evaluate(()=>cubeHost.go('settings'));await f.click('#openBackup');
  await f.setInputFiles('#backupFile',{name:'restore.json',mimeType:'application/json',buffer:file});await f.waitForSelector('#confirmBox[open]');await f.click('#ok');
  await f.waitForFunction(()=>/^Restored/.test(document.querySelector('#backupNote').textContent));
  const restored=await f.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);assert.deepEqual(restored.realMode.results,result.realMode.results);
  assert.ok(['study','recall'].includes(restored.phase));await fresh.close();
  assert.deepEqual(errors,[]);await c.close();console.log(puzzle+': offline target, conceal, reload, report, return route, backup and separate screen save passed');
 }));
}finally{await browser.close();server.close();}

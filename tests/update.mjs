// The "New version ready" button in Settings. Real offline copies, local HTTP only.
// Run: node tests/update.mjs [folder for screenshots]. ONLY=<part of a name> runs one.
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import {createHash} from 'node:crypto';import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),shots=process.argv[2],types={html:'text/html',js:'text/javascript',mjs:'text/javascript',wasm:'application/wasm'};
const names=[...(await readFile(new URL('offline_release.py',root),'utf8')).match(/FILES = \(([^)]*)\)/)[1].matchAll(/'([^']+)'/g)].map(m=>m[1]),files=Object.fromEntries(await Promise.all(names.map(async f=>[f,await readFile(new URL(f,root))]))),worker=await readFile(new URL('sw.js',root),'utf8');
// A release: the real game with its own number, and a worker that lists exactly those files.
const release=n=>{const page=Buffer.from(files['index.html'].toString().replace(/id="buildNumber">v\d+</,`id="buildNumber">v${n}<`)),all={...files,'index.html':page};
 const list=names.map(f=>`  '${f}': 'sha256-${createHash('sha256').update(all[f]).digest('base64')}',`).join('\n');
 return {...all,'sw.js':worker.replace(/const version = 'v\d+'/,`const version = 'v${n}'`).replace(/const integrity = \{[^]*?\n\};/,`const integrity = {\n${list}\n};`)}};
const browser=await chromium.launch();
const start=async({size=[390,844]}={})=>{
 let now=release(901);const server=createServer((q,s)=>{const n=new URL(q.url,'http://x').pathname.slice('/game/'.length)||'index.html';s.writeHead(200,{'Content-Type':types[n.split('.').pop()]||'application/octet-stream','Cache-Control':'no-store'});s.end(now[n]??'fixture')});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port+'/game/',context=await browser.newContext({viewport:{width:size[0],height:size[1]},reducedMotion:'reduce'}),errors=[];context.setDefaultTimeout(12000);
 await context.addInitScript(()=>localStorage.setItem('cubeQuest.firstMosaic.v1','1'));
 const open=async()=>{const p=await context.newPage();p.on('pageerror',e=>errors.push(e.message));await p.goto(url);await p.waitForSelector('.versus');await p.evaluate(()=>navigator.serviceWorker.ready.then(()=>0));return p};
 const first=await open();await first.reload();await first.waitForSelector('.versus');
 const t={first,open,errors,running:p=>p.evaluate(()=>document.querySelector('#buildNumber').textContent),dot:p=>p.evaluate(()=>getComputedStyle(document.querySelector('#options'),'::after').content!=='none'),
  publish:async n=>{now=release(n);await first.evaluate(()=>navigator.serviceWorker.ready.then(r=>r.update()).then(()=>0));await first.waitForSelector('#options.update')},
  settings:p=>p.click('#options'),shot:(p,n)=>shots&&p.screenshot({path:`${shots}/update-${n}.png`}),
  done:async()=>{assert.deepEqual(errors,[]);await context.close();server.closeAllConnections();server.close()}};return t};
const tests={
 'nothing shows until a new version is ready, and then one tap moves to it with everything kept':async()=>{
  const t=await start(),p=t.first;assert(!await t.dot(p));await t.settings(p);assert(!await p.isVisible('#updateNow'));await p.click('#settings [data-close]');
  await p.evaluate(()=>localStorage.setItem('public445-draft-9','Y'.repeat(81)));const kept=()=>p.evaluate(()=>JSON.stringify(Object.entries(localStorage).filter(([k])=>k!=='cubeQuest.landing.v1').sort())),before=await kept();
  await t.publish(902);assert.equal(await t.running(p),'v901','nothing changes by itself');assert(await t.dot(p));await t.shot(p,'home');await t.settings(p);assert.equal(await p.innerText('#updateNow'),'New version ready. Tap to update');await t.shot(p,'settings');
  await Promise.all([p.waitForEvent('load'),p.click('#updateNow')]);await p.waitForSelector('.versus');assert.equal(await t.running(p),'v902');assert(!await t.dot(p));assert.equal(await kept(),before);
  assert.equal((await p.evaluate(()=>caches.keys())).length,1,'the old copy is cleared away');await p.context().setOffline(true);await p.reload();await p.waitForSelector('.versus');assert.equal(await t.running(p),'v902','and it works offline');await t.done()},
 'a lesson that’s open and a cube that’s been put in are never lost without asking':async()=>{
  const t=await start(),p=t.first;await t.publish(902);await p.click('#solo [data-do=learn]');await t.settings(p);await p.click('#updateNow');assert.match(await p.innerText('#updateNote'),/Go back to Home first/);assert.equal(await t.running(p),'v901');await p.click('#settings [data-close]');
  await p.click('#dailyLaunch');await p.click('#solo [data-do=realCube]');await p.click('#solveHost >> text=Type in the colours');for(let k=0;k<4;k++)await p.click('.cs-colours button >> nth='+k);await p.click('#dailyLaunch');
  await t.settings(p);await p.click('#updateNow');assert.match(await p.innerText('#updateNote'),/Updating clears the cube/);assert.equal(await p.innerText('#updateNow'),'Update anyway');await t.shot(p,'cube');
  // Thinking better of it: closing Settings goes back to the start, and the cube is still there.
  await p.click('#settings [data-close]');await t.settings(p);assert.equal(await p.innerText('#updateNow'),'New version ready. Tap to update');assert.equal(await p.innerText('#updateNote'),'');await p.click('#settings [data-close]');assert.match(await p.innerText('[data-do=realCube]'),/Carry on/);
  await t.settings(p);await p.click('#updateNow');await Promise.all([p.waitForEvent('load'),p.click('#updateNow')]);await p.waitForSelector('.versus');assert.equal(await t.running(p),'v902');await t.done()},
 'another copy that’s open is left alone, and it works once that’s closed':async()=>{
  const t=await start(),p=t.first,other=await t.open();await t.publish(902);await t.settings(p);await p.click('#updateNow');await p.waitForFunction(()=>/open somewhere else/.test(document.querySelector('#updateNote').textContent));
  assert.deepEqual([await t.running(p),await t.running(other)],['v901','v901']);await other.reload();await other.waitForSelector('.versus');assert.equal(await t.running(other),'v901');assert(await t.dot(other),'it’s offered there too');await other.close();
  await Promise.all([p.waitForEvent('load'),p.click('#updateNow')]);await p.waitForSelector('.versus');assert.equal(await t.running(p),'v902');await t.done()},
 'a second new version takes the place of the first':async()=>{
  const t=await start(),p=t.first;await t.publish(902);await t.publish(903);await p.waitForFunction(()=>navigator.serviceWorker.ready.then(async r=>!r.installing&&!!r.waiting));await p.waitForTimeout(300);assert(await t.dot(p));
  await t.settings(p);await Promise.all([p.waitForEvent('load'),p.click('#updateNow')]);await p.waitForSelector('.versus');assert.equal(await t.running(p),'v903');await t.done()},
 'it fits a small phone and is translated':async()=>{
  const t=await start({size:[320,568]}),p=t.first,seen=[];await t.publish(902);for(const lang of ['en','cy','zh-Hans','ja','es']){await t.settings(p);await p.click(`#language button[lang="${lang}"]`);await p.waitForTimeout(80);seen.push(await p.innerText('#updateNow'));
   assert(await p.evaluate(()=>{const b=document.querySelector('#updateNow').getBoundingClientRect(),d=document.querySelector('#settings');return b.left>=0&&b.right<=innerWidth&&b.top>=0&&b.bottom<=innerHeight&&d.scrollWidth<=d.clientWidth}),lang+' fits');await t.shot(p,lang);await p.click('#settings [data-close]')}
  assert.equal(new Set(seen).size,5,seen.join(' | '));await t.done()}};
let failed=0;for(const [name,run] of Object.entries(tests).filter(([n])=>!process.env.ONLY||n.includes(process.env.ONLY)))try{await run();console.log('ok '+name)}catch(e){failed++;console.log('FAILED '+name+'\n'+e.stack)}
await browser.close();if(failed)process.exit(1)

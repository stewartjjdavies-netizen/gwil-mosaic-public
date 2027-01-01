// The "New version ready" button in Settings. Real offline copies, local HTTP only.
// Run: node tests/update.mjs [folder for screenshots]. ONLY=<part of a name> runs one.
import {ink,labels,pressIn} from './enter-kit.mjs';
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import {createHash} from 'node:crypto';import {execFileSync} from 'node:child_process';import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),shots=process.argv[2],types={html:'text/html',js:'text/javascript',mjs:'text/javascript',wasm:'application/wasm'};
const names=[...(await readFile(new URL('offline_release.py',root),'utf8')).match(/FILES = \(([^)]*)\)/)[1].matchAll(/'([^']+)'/g)].map(m=>m[1]).filter(f=>!f.startsWith('home-dynamic/')),files=Object.fromEntries(await Promise.all(names.map(async f=>[f,await readFile(new URL(f,root))]))),worker=await readFile(new URL('sw.js',root),'utf8');
// These releases leave out the new Home, so they open on the one that's kept for when it can't load.
// A release: the real game with its own number, and a worker that lists exactly those files.
const release=(n,shown=n)=>{const page=Buffer.from(files['index.html'].toString().replace(/id="buildNumber">v\d+</,`id="buildNumber">v${shown}<`)),all={...files,'index.html':page};
 const list=names.map(f=>`  '${f}': 'sha256-${createHash('sha256').update(all[f]).digest('base64')}',`).join('\n');
 return {...all,'sw.js':worker.replace(/const version = 'v\d+'/,`const version = 'v${n}'`).replace(/const integrity = \{[^]*?\n\};/,`const integrity = {\n${list}\n};`)}};
// Playwright's waitForFunction takes a promise as a yes, whatever it turns out to be. This waits for the answer.
const until=async(p,f,arg)=>{for(let k=0;;k++){if(await p.evaluate(f,arg))return;assert(k<150,'waited too long for '+f);await p.waitForTimeout(100)}};
const browser=await chromium.launch();
const start=async({size=[390,844],from=release(901)}={})=>{
 let now=from,stuck=null;const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice('/game/'.length)||'index.html';if(n==='coach.js')await stuck;s.writeHead(200,{'Content-Type':types[n.split('.').pop()]||'application/octet-stream','Cache-Control':'no-store'});s.end(now[n]??'fixture')});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port+'/game/',context=await browser.newContext({viewport:{width:size[0],height:size[1]},reducedMotion:'reduce'}),errors=[];context.setDefaultTimeout(12000);
 await context.addInitScript(()=>localStorage.setItem('cubeQuest.firstMosaic.v1','1'));
 const open=async()=>{const p=await context.newPage();p.on('pageerror',e=>errors.push(e.message));await p.goto(url);await p.waitForSelector('.versus');await p.evaluate(()=>navigator.serviceWorker.ready.then(()=>0));return p};
 const first=await open();await first.reload();await first.waitForSelector('.versus');
 const t={first,open,errors,now:n=>{now=release(n)},running:p=>p.evaluate(()=>document.querySelector('#buildNumber').textContent),dot:p=>p.evaluate(()=>getComputedStyle(document.querySelector('#options'),'::after').content!=='none'),
  publish:async(n,shown,extra='')=>{now=release(n,shown);now['sw.js']=extra+now['sw.js'];await first.evaluate(()=>navigator.serviceWorker.ready.then(r=>r.update()).then(()=>0));await first.waitForSelector('#options.update')},
  settings:p=>p.click('#options'),
  // The worker in charge can't be replaced while it's still fetching something, so this keeps the old one busy.
  busy:async()=>{let go;stuck=new Promise(r=>go=r);await first.evaluate(async()=>{for(const k of await caches.keys())await (await caches.open(k)).delete(new URL('./coach.js',location.href).href);fetch('./coach.js').catch(()=>{})});await first.waitForTimeout(200);return go},shot:(p,n)=>shots&&p.screenshot({path:`${shots}/update-${n}.png`}),
  done:async()=>{assert.deepEqual(errors,[]);await context.close();server.closeAllConnections();server.close()}};return t};
// What each load of a page did: whether the game's own code ran (its first script, then quest.js), and what it saved. The
// browser may fetch scripts early to save time, so what counts is whether they run.
const follow=async p=>{const did=[];p.on('request',q=>q.isNavigationRequest()&&did.push([]));p.on('console',m=>m.text().startsWith('did:')&&did.at(-1).push(m.text().slice(4)));
 await p.addInitScript(()=>{const say=t=>console.log('did:'+t),set=Storage.prototype.setItem,get=Document.prototype.getElementById;Storage.prototype.setItem=function(k,v){if(k!=='slow')say('saved '+k);return set.call(this,k,v)};
  Document.prototype.getElementById=function(id){if(id==='grid'&&!window.said)window.said=1,say('game');return get.call(this,id)};let loses;Object.defineProperty(window,'updateLoses',{get:()=>loses,set:f=>{loses=f;say('quest.js')}})});return did};
const tests={
 'nothing shows until a new version is ready, and then one tap moves to it with everything kept':async()=>{
  const t=await start(),p=t.first;assert(!await t.dot(p));await t.settings(p);assert(!await p.isVisible('#updateNow'));await p.click('#settings [data-close]');
  await p.evaluate(()=>localStorage.setItem('public445-draft-9','Y'.repeat(81)));const kept=()=>p.evaluate(()=>JSON.stringify(Object.entries(localStorage).filter(([k])=>k!=='cubeQuest.landing.v1').sort())),before=await kept();
  await t.publish(902);assert.equal(await t.running(p),'v901','nothing changes by itself');assert(await t.dot(p));await t.shot(p,'home');await t.settings(p);assert.equal(await p.innerText('#updateNow'),'New version ready. Tap to update');await t.shot(p,'settings');
  await Promise.all([p.waitForEvent('load'),p.click('#updateNow')]);await p.waitForSelector('.versus');assert.equal(await t.running(p),'v902');assert(!await t.dot(p));assert.equal(await kept(),before);
  assert.equal((await p.evaluate(()=>caches.keys())).length,1,'the old copy is cleared away');await p.context().setOffline(true);await p.reload();await p.waitForSelector('.versus');assert.equal(await t.running(p),'v902','and it works offline');await t.done()},
 'a lesson that’s open and a cube that’s been put in are never lost without asking':async()=>{
  const t=await start(),p=t.first;await t.publish(902);await p.click('#solo [data-do=learn]');await t.settings(p);await p.click('#updateNow');assert.match(await p.innerText('#updateNote'),/Go back to Home first/);assert.equal(await t.running(p),'v901');await p.click('#settings [data-close]');
  // With no room to keep it, updating would lose it.
  await p.evaluate(()=>{const set=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k.startsWith('cubeQuest.entry.'))throw new DOMException('full','QuotaExceededError');return set.call(this,k,v)}});
  await p.click('#dailyLaunch');await p.click('#solo [data-do=realCube]');await pressIn(p,'colours');for(const c of 'URFD')await ink(p,c);await pressIn(p,'back');await pressIn(p,'back');
  await t.settings(p);await p.click('#updateNow');assert.match(await p.innerText('#updateNote'),/Updating clears the cube/);assert.equal(await p.innerText('#updateNow'),'Update anyway');await t.shot(p,'cube');
  // Thinking better of it: closing Settings goes back to the start, and the cube is still there.
  await p.click('#settings [data-close]');await t.settings(p);assert.equal(await p.innerText('#updateNow'),'New version ready. Tap to update');assert.equal(await p.innerText('#updateNote'),'');await p.click('#settings [data-close]');assert.match(await p.innerText('[data-do=realCube]'),/Carry on/);
  await t.settings(p);await p.click('#updateNow');await Promise.all([p.waitForEvent('load'),p.click('#updateNow')]);await p.waitForSelector('.versus');assert.equal(await t.running(p),'v902');await t.done()},
 'a cube that’s half typed is still there after the update':async()=>{
  const t=await start(),p=t.first;await t.publish(902);await p.click('#solo [data-do=realCube]');await pressIn(p,'colours');for(const c of 'URFD')await ink(p,c);const was=await labels(p);await pressIn(p,'back');await pressIn(p,'back');
  await t.settings(p);await Promise.all([p.waitForEvent('load'),p.click('#updateNow')]);await p.waitForSelector('.versus');assert.equal(await t.running(p),'v902');await p.click('#solo [data-do=realCube]');await pressIn(p,'colours');assert.equal(await labels(p),was);await t.done()},
 'another copy that’s open is left alone, and it works once that’s closed':async()=>{
  const t=await start(),p=t.first,other=await t.open();await t.publish(902);await t.settings(p);await p.click('#updateNow');await p.waitForFunction(()=>/open somewhere else/.test(document.querySelector('#updateNote').textContent));
  assert.deepEqual([await t.running(p),await t.running(other)],['v901','v901']);await other.reload();await other.waitForSelector('.versus');assert.equal(await t.running(other),'v901');assert(await t.dot(other),'it’s offered there too');await other.close();
  await Promise.all([p.waitForEvent('load'),p.click('#updateNow')]);await p.waitForSelector('.versus');assert.equal(await t.running(p),'v902');await t.done()},
 'a copy opened while it’s updating doesn’t start, and then opens as the new version':async()=>{
  const t=await start(),p=t.first;await t.publish(902);const go=await t.busy();await t.settings(p);await p.click('#updateNow');await p.waitForSelector('#updating[open]');await p.waitForTimeout(500);assert.equal(await t.running(p),'v901','still waiting');
  const late=await p.context().newPage();late.on('pageerror',e=>t.errors.push(e.message));await late.goto(p.url(),{waitUntil:'commit'});await late.waitForFunction(()=>/Cube Solve Play …/.test(document.body?.innerText));assert.equal(await late.locator('.versus').count(),0);
  go();await Promise.all([p,late].map(x=>x.waitForFunction(()=>document.querySelector('.versus')&&document.querySelector('#buildNumber')?.textContent==='v902')));assert.equal((await p.evaluate(()=>caches.keys())).length,1);await t.done()},
 'a copy that was given the old page but only starts once the update is over moves to the new version':async()=>{
  const t=await start(),p=t.first;await t.publish(902);const go=await t.busy();await t.settings(p);await p.click('#updateNow');await p.waitForSelector('#updating[open]');
  // A slow phone: the old page has arrived, but none of its own code runs for the first few seconds.
  const slow=await p.context().newPage(),did=await follow(slow);slow.on('pageerror',e=>t.errors.push(e.message));
  await slow.addInitScript(()=>{if(sessionStorage.slow)return;sessionStorage.slow='1';const end=Date.now()+4000;while(Date.now()<end);});
  await slow.goto(p.url(),{waitUntil:'commit'});await p.waitForTimeout(300);await Promise.all([p.waitForEvent('load'),go()]);await p.waitForSelector('.versus');assert.equal(await t.running(p),'v902');
  await slow.waitForFunction(()=>document.querySelector('.versus'));await slow.waitForTimeout(1000);assert.equal(await t.running(slow),'v902','not an old page with new files');
  assert.equal(did.length,2,'it reloads once');assert.deepEqual(did[0],['saved cubeQuest.movedFrom'],'and none of the old page’s game ran or saved anything first');assert(did[1].includes('game')&&did[1].includes('quest.js'),'and this would have noticed: '+did[1]);await t.done()},
 'a page that never matches its files stops, rather than run a mixture':async()=>{
  // Files that say 902 with a page that says 901. The release tool makes sure this can't be published.
  const t=await start(),p=t.first,did=await follow(p);await t.publish(902,901);await t.settings(p);await p.click('#updateNow');await p.waitForSelector('#reopen');await p.waitForTimeout(1500);
  assert.deepEqual(did,[['saved cubeQuest.movedFrom'],[]],'it tries again once, then stops');assert.equal(await p.locator('.versus:visible').count(),0);assert.match(await p.innerText('#reopen'),/close the game completely/);await t.shot(p,'stopped');
  // Putting a proper release up mends it: closed and opened again, it's the new one.
  t.now(903);await p.evaluate(()=>navigator.serviceWorker.ready.then(r=>r.update()).then(()=>0));await until(p,()=>navigator.serviceWorker.ready.then(r=>!!r.waiting));const blank=await p.context().newPage();await p.close();await blank.waitForTimeout(700);assert.equal(await t.running(await t.open()),'v903');await t.done()},
 'a page that can’t remember it has reloaded stops straight away':async()=>{
  for(const [what,spoil] of [['can’t be read',()=>Object.defineProperty(window,'sessionStorage',{get(){throw new DOMException('no','SecurityError')}})],['is full',()=>{const set=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(this===sessionStorage)throw new DOMException('full','QuotaExceededError');return set.call(this,k,v)}}]]){
   const t=await start(),p=t.first,did=await follow(p);await p.addInitScript(spoil);await t.publish(902,901);await t.settings(p);await p.click('#updateNow');await p.waitForSelector('#reopen');await p.waitForTimeout(1000);
   assert.equal(did.length,1,what+': it doesn’t reload');assert(!did.flat().includes('game'),what+': and nothing runs');assert.equal(await p.locator('.versus:visible').count(),0);await t.done()}},
 'a page whose worker can’t say which version it is stops too':async()=>{
  const t=await start(),p=t.first,did=await follow(p);await t.publish(902,902,"self.navigator.locks.query=()=>Promise.reject(Error('no'));\n");await t.settings(p);await p.click('#updateNow');await p.waitForSelector('#reopen');await p.waitForTimeout(1000);
  assert.equal(did.length,2,'it tries again once');assert(!did.flat().includes('game'),'and nothing runs');assert.equal(await p.locator('.versus:visible').count(),0);
  // A worker that can answer mends it.
  t.now(903);await p.evaluate(()=>navigator.serviceWorker.ready.then(r=>r.update()).then(()=>0));await until(p,()=>navigator.serviceWorker.ready.then(r=>!!r.waiting));const blank=await p.context().newPage();await p.close();await blank.waitForTimeout(700);assert.equal(await t.running(await t.open()),'v903');await t.done()},
 'nothing can be started while it’s updating, however long it takes':async()=>{
  const t=await start(),p=t.first;await t.publish(902);const go=await t.busy();await t.settings(p);await p.click('#updateNow');await p.waitForSelector('#updating[open]');
  const held=async()=>{for(let k=0;k<3;k++)await p.keyboard.press('Escape');await p.evaluate(()=>document.querySelector('#updating').close());await p.waitForTimeout(100);const home=await p.locator('[data-do=realCube]').boundingBox();await p.mouse.click(home.x+20,home.y+20);await p.waitForTimeout(100);
   assert.deepEqual(await p.evaluate(()=>[document.querySelector('#updating').open,document.querySelector('#solo').dataset.phase]),[true,'front']);assert.equal(await t.running(p),'v901')};
  await held();await p.waitForFunction(()=>/taking a while/.test(document.querySelector('#updatingText').textContent));await t.shot(p,'late');await held();
  await Promise.all([p.waitForEvent('load'),go()]);await p.waitForSelector('.versus');assert.equal(await t.running(p),'v902');await t.done()},
 'a second new version takes the place of the first':async()=>{
  const t=await start(),p=t.first;await t.publish(902);await t.publish(903);await until(p,()=>navigator.serviceWorker.ready.then(async r=>!r.installing&&!!r.waiting));await p.waitForTimeout(300);assert(await t.dot(p));
  await t.settings(p);await Promise.all([p.waitForEvent('load'),p.click('#updateNow')]);await p.waitForSelector('.versus');assert.equal(await t.running(p),'v903');await t.done()},
 'v81, the last version without the button, moves on when it’s closed, and the button does the next one':async()=>{
  // The real v81, from its own commit, with the saves someone would have in it.
  const git=f=>execFileSync('git',['show','f524c60d8fab72569c844e24c3df6dc756abd86a:'+f],{cwd:root,maxBuffer:1e9,stdio:['ignore','pipe','pipe']}),list=[...git('offline_release.py').toString().match(/FILES = \(([^)]*)\)/)[1].matchAll(/'([^']+)'/g)].map(m=>m[1]);
  const t=await start({from:Object.fromEntries([...list,'sw.js'].map(f=>[f,git(f)]))}),p=t.first,running=x=>t.running(x);assert.equal(await running(p),'v81');assert(!await p.locator('#updateNow').count());
  await p.evaluate(()=>localStorage.setItem('public445-draft-9','Y'.repeat(81)));t.now(902);await p.evaluate(()=>navigator.serviceWorker.ready.then(r=>r.update()).then(()=>0));await until(p,()=>navigator.serviceWorker.ready.then(r=>!!r.waiting));
  await p.reload();await p.waitForSelector('.versus');assert.equal(await running(p),'v81','a refresh isn’t enough');
  const blank=await p.context().newPage(),url=p.url();await p.close();await blank.waitForTimeout(700);const again=await t.open();assert.equal(again.url(),url);assert.equal(await running(again),'v902');
  t.now(903);await again.evaluate(()=>navigator.serviceWorker.ready.then(r=>r.update()).then(()=>0));await again.waitForSelector('#options.update');await t.settings(again);await Promise.all([again.waitForEvent('load'),again.click('#updateNow')]);await again.waitForSelector('.versus');assert.equal(await running(again),'v903');
  assert.equal(await again.evaluate(()=>localStorage.getItem('public445-draft-9')),'Y'.repeat(81));assert.equal((await again.evaluate(()=>caches.keys())).length,1);await t.done()},
 'it fits a small phone and is translated':async()=>{
  const t=await start({size:[320,568]}),p=t.first,seen=[];await t.publish(902);for(const lang of ['en','cy','zh-Hans','ja','es']){await t.settings(p);await p.click(`#language button[lang="${lang}"]`);await p.waitForTimeout(80);seen.push(await p.innerText('#updateNow'));
   assert(await p.evaluate(()=>{const b=document.querySelector('#updateNow').getBoundingClientRect(),d=document.querySelector('#settings');return b.left>=0&&b.right<=innerWidth&&b.top>=0&&b.bottom<=innerHeight&&d.scrollWidth<=d.clientWidth}),lang+' fits');await t.shot(p,lang);await p.click('#settings [data-close]')}
  assert.equal(new Set(seen).size,5,seen.join(' | '));await t.done()}};
let failed=0;for(const [name,run] of Object.entries(tests).filter(([n])=>!process.env.ONLY||n.includes(process.env.ONLY)))try{await run();console.log('ok '+name)}catch(e){failed++;console.log('FAILED '+name+'\n'+e.stack)}
await browser.close();if(failed)process.exit(1)

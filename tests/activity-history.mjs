// Real Chromium IndexedDB + Settings backup, not a mock DB.
// LEGACY_DIR=/path/to/unmodified-v135 proves older-reader compatibility.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
const root=fileURLToPath(new URL('../',import.meta.url)),legacy=process.env.LEGACY_DIR;
const types={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',json:'application/json',svg:'image/svg+xml',woff2:'font/woff2',wasm:'application/wasm',png:'image/png'};
const server=createServer(async(q,s)=>{const path=decodeURIComponent(new URL(q.url,'http://local').pathname),old=path.startsWith('/legacy/'),n=(old?path.slice(8):path.slice(1))||'index.html';try{
 const dir=old?legacy:root;if(!dir||n.includes('..'))throw Error();
 s.writeHead(200,{'content-type':types[n.split('.').pop()]||'application/octet-stream'});s.end(await readFile(resolve(dir,n)));
 }catch{s.end();}}).listen(0);await new Promise(r=>server.once('listening',r));
const url='http://localhost:'+server.address().port+'/',browser=await chromium.launch(process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{});
const context=await browser.newContext({viewport:{width:390,height:844},acceptDownloads:true});
const p=await context.newPage();p.setDefaultTimeout(20000);
await p.goto(url);await p.waitForSelector('.newHome .ch-door');
try{
 const unit=await p.evaluate(async()=>{
  const m=await import('./history/activity.mjs'),h=m.createActivity({name:'activity-test'}),stale=m.createActivity({name:'activity-test'}),other=m.createActivity({name:'activity-test'});
  const id=n=>'00000000-0000-4000-8000-'+String(n).padStart(12,'0'),game=(n,at=100)=>({id:id(n),at,game:'memoryCube',puzzle:'2x2',on:'screen',level:1,ms:2000,moves:null,outcome:'won'}),practice=n=>({id:id(n),at:100,lesson:'sune',puzzle:'3x3',on:'cube',kind:'own',ms:900,mistakes:null,ok:true});
  const eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error('mismatch: '+JSON.stringify([a,b]))},yes=v=>{if(!v)throw Error('assertion failed')};
  const rejects=async fn=>{let threw=false;try{await fn()}catch{threw=true}yes(threw)};
  await Promise.all([h.ready(),stale.ready(),other.ready()]);
  eq((await h.recordGame(game(1))).status,'committed');eq((await stale.recordGame(game(1))).status,'committed');
  eq((await h.recordGame({...game(2),fewest:2})).status,'rejected');eq((await h.recordGame({...game(2),moves:0,assisted:true})).status,'committed');
  eq((await h.recordPractice(practice(3))).status,'committed');eq((await h.recordPractice({...practice(4),mistakes:-1})).status,'rejected');
  eq((await h.recordGame({...game(4),at:90})).status,'committed');
  eq((await h.latest('game',{category:'memoryCube',puzzle:'2x2',limit:1})).map(r=>r.id),[id(2)]);
  eq((await h.latest('game',{category:'memoryCube',puzzle:'2x2',before:{at:100,id:id(2)}})).map(r=>r.id),[id(1),id(4)]);
  eq((await h.latest('practice')).map(r=>r.id),[id(3)]);
  const brokenStorage={get length(){return localStorage.length},key:i=>localStorage.key(i),getItem:k=>localStorage.getItem(k),removeItem:k=>localStorage.removeItem(k),setItem(){throw new DOMException('full','QuotaExceededError')}};
  const full=m.createActivity({name:'activity-test',storage:brokenStorage});eq((await full.recordGame(game(6))).status,'unsaved');eq((await h.backup()).games.length,3);
  // Force a real IDB transaction failure after staging, and again midway through restore.
  const add=IDBObjectStore.prototype.add;IDBObjectStore.prototype.add=function(){throw new DOMException('full','QuotaExceededError')};
  try{eq((await h.recordGame(game(6))).status,'pending');eq((await h.latest('game')).map(r=>r.id),[id(2),id(1),id(4)]);const b=await h.backup();eq(b.games.map(r=>r.id),[id(6),id(2),id(1),id(4)]);}
  finally{IDBObjectStore.prototype.add=add}
  await h.flush();eq((await h.backup()).games.length,4);
  const restored={version:1,games:[game(7)],practice:[practice(8)]};
  IDBObjectStore.prototype.add=function(...args){if(this.name==='practice')throw new DOMException('failed','QuotaExceededError');return add.apply(this,args)};
  try{await rejects(()=>h.restore(restored))}finally{IDBObjectStore.prototype.add=add}
  eq((await h.backup()).games.length,4);eq((await h.backup()).practice.length,1);
  await h.check(restored);eq((await h.restore(restored)).added,2);eq((await h.restore(restored)).added,0);
  await rejects(()=>h.check({version:1,games:[game(7,90)],practice:[]}));
  await rejects(()=>h.restore({version:1,games:[game(9),game(7,90)],practice:[]}));yes(!(await h.backup()).games.some(r=>r.id===id(9)));
  // Pending conflicting copies are never overwritten or silently hidden.
  eq((await h.recordGame(game(7,90))).status,'rejected');
  eq((await h.flush()).issues,['id-conflict']);eq((await h.backup()).games.find(r=>r.id===id(7)).at,100);
  eq((await h.recordGame(game(14))).status,'committed');eq((await h.latest('game'))[0].id,id(14));
  const bad={...game(15)};delete bad.on;
  eq((await h.recordGame(bad)).status,'rejected');eq((await h.recordGame({...bad,on:'unknown'})).status,'rejected');
  await rejects(()=>h.check({...restored,games:[bad]}));await rejects(()=>h.latest('game',{on:'other'}));
  eq((await h.recordGame({...game(15),on:'cube'})).status,'committed');
  eq((await h.latest('game',{category:'memoryCube',puzzle:'2x2',on:'screen',limit:1})).map(r=>r.id),[id(14)]);
  eq((await h.latest('game',{on:'cube'})).map(r=>[r.id,r.moves]),[[id(15),null]]);
  eq(await h.latest('practice',{on:'screen'}),[]);
  // No winner is chosen from ambiguous pending data. Unrelated entries and
  // incoming backups still work, including when reading one key throws.
  for(const trouble of ['malformed','conflict','unreadable']){
   const name='recovery-'+trouble,prefix=name+':pending:',broken=prefix+'0:bad';
   const storage={get length(){return localStorage.length},key:i=>localStorage.key(i),getItem(k){if(k===broken&&trouble==='unreadable')throw Error('read failed');return localStorage.getItem(k)},setItem:(k,v)=>localStorage.setItem(k,v),removeItem:k=>localStorage.removeItem(k)};
   const a=m.createActivity({name,storage}),stage=r=>storage.setItem(prefix+'0:game:'+r.id+':'+JSON.stringify(r),JSON.stringify({epoch:0,kind:'game',record:r}));
   if(trouble==='conflict'){stage(game(22));stage(game(22,101))}else storage.setItem(broken,'{');
   stage(game(23));
   const issue=trouble==='conflict'?'id-conflict':'invalid-pending';
   const result=await a.recordGame(game(24));eq(result.status,'committed');eq(result.issues,[issue]);
   eq((await a.flush()).issues,[issue]);eq((await a.latest('game')).map(r=>r.id),[id(24),id(23)]);
   let reported;const b=await a.backup(v=>reported=v);eq(reported,[issue]);eq(b.games,[game(24),game(23)]);
   eq(await a.check(restored),restored);eq((await a.restore(restored)).added,2);
   eq((await a.backup()).games,[game(24),game(23),game(7)]);eq(await a.latest('practice'),[practice(8)]);
   if(trouble==='conflict')await rejects(()=>a.check({...restored,games:[game(22)]}));
   eq(Object.keys(localStorage).filter(k=>k.startsWith(prefix)).length,trouble==='conflict'?2:1);
   a.close()
  }
  eq((await h.reset()).epoch,1);eq((await stale.recordGame(game(10))).code,'stale-epoch');await rejects(()=>other.restore(restored));
  eq((await h.backup()),{version:1,games:[],practice:[]});yes(!Object.keys(localStorage).some(k=>k.startsWith('activity-test:pending:')));
  const fresh=m.createActivity({name:'activity-test'});eq((await fresh.recordGame(game(11))).status,'committed');await rejects(()=>stale.reset());eq((await fresh.backup()).games.length,1);
  // An unavailable database does not report that a new event was saved.
  const unavailable=m.createActivity({indexedDB:null,name:'unused-test'});eq((await unavailable.recordGame(game(12))).status,'unsaved');unavailable.close();
  const blockedDB={open(){const r={};queueMicrotask(()=>r.onblocked());return r}};
  const blocked=m.createActivity({indexedDB:blockedDB,name:'blocked-test'});eq((await blocked.recordGame(game(12))).status,'unsaved');
  const concurrent=m.createActivity({name:'activity-test'});await concurrent.ready();const res=await Promise.all([fresh.recordGame(game(12)),concurrent.recordGame(game(13))]);yes(res.every(r=>r.status==='committed'));eq((await fresh.backup()).games.length,3);concurrent.close();
  for(const x of [h,stale,other,full,fresh])x.close();
  return 'duplicate, ordering, validation, null counts, quota, durable retry, atomic abort, idempotent import, collisions, reset and stale tab passed'
 });console.log(unit);
 const goBackup=async(page,at=url)=>{await page.goto(at);await page.waitForSelector('.newHome .ch-door');await page.evaluate(()=>cubeHost.go('settings'));await page.click('#openBackup');await page.waitForSelector('#backupBox[open]')};
 const get=async page=>{const [d]=await Promise.all([page.waitForEvent('download'),page.click('#backup')]);return JSON.parse(await readFile(await d.path(),'utf8'))};
 const put=async(page,file,confirm=true)=>{await page.setInputFiles('#backupFile',{name:'history.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(file))});if(confirm){await page.waitForSelector('#confirmBox[open]');await page.click('#ok');await page.waitForFunction(()=>/^Restored/.test(document.querySelector('#backupNote').textContent))}else await page.waitForFunction(()=>/Nothing was changed/.test(document.querySelector('#backupNote').textContent))};
 // No active history writes from opening Home, games or Settings.
 assert.equal(await p.evaluate(async()=> (await indexedDB.databases()).some(d=>d.name==='cubeQuest.activity.v1')),false);
 // An old tab (when supplied) remains open on the same origin during new activity writes.
 const old=legacy?await context.newPage():null;if(old)await goBackup(old,url+'legacy/');
 await goBackup(p);const before=await get(p);assert(!before.activity);
 const row={id:'00000000-0000-4000-8000-000000000100',at:100,game:'memoryCube',puzzle:'pyraminx',on:'cube',level:2,ms:950,moves:null,outcome:'won'};
 const lesson={id:'00000000-0000-4000-8000-000000000101',at:101,lesson:'sune',puzzle:'3x3',on:'cube',kind:'check',ms:850,mistakes:null,ok:true};
 await p.evaluate(async([row,lesson])=>{const {activityHistory}=await import('./history/activity.mjs'),h=activityHistory();if((await h.recordGame(row)).status!=='committed'||(await h.recordPractice(lesson)).status!=='committed')throw Error('write failed')},[row,lesson]);
 // Add kept Daily Five/Par Five and streak fixtures to a normal backup; both readers must retain them.
 await p.evaluate(()=>{const day=Math.floor(Date.now()/86400000),save={version:1,days:{[day]:[{m:1,ms:900},null,null,null,null]},run:null};
 localStorage.setItem('studio3.single.v1',JSON.stringify({drawing:'Y'.repeat(9),records:{},official:{[day-3]:[9000,0,0,0,0]},solves:{[day-2]:[{m:1,h:0},null,null,null,null]}}));localStorage.setItem('cubeQuest.game.parFiveSolve.2x2.v1',JSON.stringify(save));localStorage.setItem('cubeQuest.game.parFiveScramble.pyraminx.v1',JSON.stringify(save));localStorage.setItem('cubeQuest.streak.v1',JSON.stringify({version:1,puzzle:'2x2',at:Date.now()}))});
 const file=await get(p);assert.deepEqual(file.activity,{version:1,games:[row],practice:[lesson]});assert(file.games?.['parFiveSolve@2x2']);assert(file.games?.['parFiveScramble@pyraminx']);assert(file.streak?.last);assert(Object.keys(file.single.official).length);assert(Object.keys(file.single.solves).length);
 // A damaged retry warns the user without dropping the good backup section.
 await p.evaluate(()=>localStorage.setItem('cubeQuest.activity.v1:pending:0:broken','{'));
 assert.deepEqual((await get(p)).activity,file.activity);assert.match(await p.innerText('#backupNote'),/Some game or lesson history/);
 await p.evaluate(()=>localStorage.removeItem('cubeQuest.activity.v1:pending:0:broken'));
 // Actual offline cache: wait for activation + readiness, then reload with the network down.
 // The worker deliberately does not claim a page loaded during installation.
 // Navigate once after activation if installation lost the race with Settings.
 await p.waitForFunction(async()=>!!(await navigator.serviceWorker.ready).active,null,{timeout:60000});
 if(!await p.evaluate(()=>!!navigator.serviceWorker.controller))await goBackup(p);
 await p.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:60000});
 await context.setOffline(true);
 await goBackup(p);
 const offline=await get(p);
 assert.deepEqual(offline.activity,file.activity);
 await context.setOffline(false);
 // New, fresh browser restores both old and new sections, twice, preserving a newer event.
 const fresh=await browser.newContext({acceptDownloads:true}),q=await fresh.newPage();await goBackup(q);
 const newer={...row,id:'00000000-0000-4000-8000-000000000102',at:102};
 await q.evaluate(async row=>{await (await import('./history/activity.mjs')).activityHistory().recordGame(row)},newer);
 await put(q,file);await put(q,file);const result=await get(q);assert.deepEqual(result.activity.games,[newer,row]);assert.deepEqual(result.activity.practice,[lesson]);assert.deepEqual(result.games['parFiveSolve@2x2'],file.games['parFiveSolve@2x2']);assert.deepEqual(result.games['parFiveScramble@pyraminx'],file.games['parFiveScramble@pyraminx']);assert.deepEqual(result.streak,file.streak);assert.deepEqual(result.single.official,file.single.official);assert.deepEqual(result.single.solves,file.single.solves);
 await put(q,{...file,activity:{version:1,games:[{...row,ms:1}],practice:[lesson]}},false);assert.deepEqual((await get(q)).activity,result.activity);
 await put(q,before);assert.deepEqual((await get(q)).activity,result.activity);await fresh.close();
 if(old){
  // The unmodified reader ignores new section even with old tab left open while writes happened.
  const legacyOnly=await browser.newContext({acceptDownloads:true}),r=await legacyOnly.newPage();await goBackup(r,url+'legacy/');await put(r,file);const older=await get(r);assert(!older.activity);assert.deepEqual(older.games['parFiveSolve@2x2'],file.games['parFiveSolve@2x2']);assert.deepEqual(older.games['parFiveScramble@pyraminx'],file.games['parFiveScramble@pyraminx']);assert.deepEqual(older.streak,file.streak);assert.deepEqual(older.single.official,file.single.official);assert.deepEqual(older.single.solves,file.single.solves);await legacyOnly.close();await old.close();console.log('unmodified legacy reader, older tab open, compatibility passed');
 }else console.log('SKIPPED older-reader compatibility (supply LEGACY_DIR)');
 // Two distinct documents with their own connections share the same origin.
 const stale=await context.newPage();await stale.goto(url);await stale.waitForSelector('.newHome .ch-door');await stale.evaluate(async()=>{await (await import('./history/activity.mjs')).activityHistory().ready()});
 await p.evaluate(async()=>{await (await import('./history/activity.mjs')).activityHistory().reset()});
 const rejected=await stale.evaluate(async r=>(await import('./history/activity.mjs')).activityHistory().recordGame(r),newer);assert.equal(rejected.code,'stale-epoch');await stale.close();assert.equal((await get(p)).activity,undefined);
 console.log('offline Settings backup, fresh restore twice, conflict preflight, Daily Five, Par Five, streak and separate-document stale reset passed');
}finally{await browser.close();server.close()}

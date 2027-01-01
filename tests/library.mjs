// From the repository root: node tests/library.mjs (Playwright; optional CHROMIUM path).
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const {chromium}=createRequire(import.meta.url)('playwright');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
try{
 const p=await browser.newPage({viewport:{width:320,height:568},hasTouch:true});
 const errors=[];
 p.on('pageerror',err=>errors.push(err.message));
 p.setDefaultTimeout(4000);
 await p.route('**/*',async r=>{
  const file=new URL(r.request().url()).pathname.slice(1);
  if(file==='index.html')return r.fulfill({contentType:'text/html',body:'<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><main id="slot"></main><script src="/cube-check.js"></script><script src="/library.js"></script>'});
  if(process.env.REAL&&['solver/worker.js','solver/min2phase.js','solver/exact.wasm','solver/table.bin'].includes(file)){
   const type=file.endsWith('.wasm')?'application/wasm':file.endsWith('.bin')?'application/octet-stream':'application/javascript';
   return r.fulfill({body:await readFile(file),contentType:type})
  }
  if(!['library.js','cube-check.js'].includes(file))return r.abort();
  return r.fulfill({body:await readFile(file),contentType:'text/javascript'})
 });
 await p.goto('http://localhost/index.html');
 // Times on a real cube: kept with the cube, joined once, safe from an older version, and the fastest never dropped.
 await p.evaluate(()=>{
  const ok=(v,m)=>{if(!v)throw Error(m)},lib=CubeLibrary,C=CubeCheck,key='cubeQuest.scrambles.v1',cube=C.replay(C.solved,['R','U','F']),best=["F'","U'","R'"],see=()=>lib.backup().entries.find(e=>e.cube===cube);
  ok(lib.keepReal({cube,name:'Mine',best,ms:0})===null,'no time');ok(lib.keepReal({cube,name:'Mine',best,ms:31234}),'saved');const e=see();
  ok(e.real.length===1&&e.real[0].ms===31234&&e.best.entered.length===3&&!e.attempts.length,'on its own');ok(lib.keepReal({cube,name:'Again',best,ms:29000}),'twice');ok(see().name==='Mine'&&see().real.length<=2,'same cube');
  const file=lib.backup();lib.restore(file);ok(JSON.stringify(see().real)===JSON.stringify(file.entries[0].real),'joining the same again changes nothing');
  file.entries[0].real=[{at:5,ms:100},{at:5,ms:90},{at:6,ms:-1},{at:'x',ms:5},null,...Array.from({length:150},(_,i)=>({at:1000+i,ms:50000+i}))];lib.restore(file);const all=see().real;ok(all.length===100&&all[0].ms===90&&all.at(-1).ms<=31234,'the fastest and the newest');
  // An older version writes the cubes back without what it doesn't know, whether it says it's kept everything else (v83 on) or not.
  for(const more of [true,undefined]){const raw=JSON.parse(localStorage.getItem(key));ok(raw.entries.every(x=>!('real' in x)),'kept on their own');for(const x of raw.entries)x.more=more;localStorage.setItem(key,JSON.stringify(raw));ok(see().real?.length===100,'an older version can’t lose them')}
  const id=see().id,other=localStorage.getItem('cubeQuest.scrambles.real.v1');localStorage.setItem('cubeQuest.scrambles.real.v1','{');ok(see()&&!see().real,'damaged times lose only themselves');localStorage.setItem('cubeQuest.scrambles.real.v1',other);ok(see().real.length===100&&see().id===id,'and come back')
  const bad=lib.backup();bad.entries[0].real='x';ok(lib.validate(bad),'a damaged list loses only itself');localStorage.clear()
 });
 const id=await p.evaluate(()=>{
  const ok=(v,m)=>{if(!v)throw Error(m)};
  const lib=CubeLibrary,C=CubeCheck,key='cubeQuest.scrambles.v1';
  localStorage.setItem('existing','keep');
  ok(lib.validate(undefined)&&lib.backup()===undefined,'old backup');
  lib.restore(undefined);
  ok(localStorage.length===1,'no eager write');
  ok(lib.add({cube:'?'.repeat(54)})===null,'invalid cube');
  const cube=C.replay(C.solved,"R U"),entered=["U'","R'"];
  const id=lib.add({cube,name:'Saturday',best:{entered:[...entered,'B',"B'"]},excluded:1});
  ok(id&&lib.get(id).best.entered.length===4,'saved route');
  ok(lib.add({cube,best:{entered}})===id,'duplicate');
  lib.add({cube,name:'wrong',best:{entered:['R']},excluded:15});
  const entry=lib.get(id);
  ok(entry.name==='Saturday'&&entry.best.entered.length===2&&entry.excluded===1,'best route and valid proof');
  ok(entry.best.hold.U==='U'&&C.solves(cube,entry.best.moves),'normalized hold');
  ok(lib.record(id,{kind:'screen',moves:0,ms:-1})===null,'negative time');
  ok(lib.record(id,{kind:'screen',ms:40})===null,'missing moves');
  ok(lib.record(id,{kind:'race',ms:98,target:110,won:true,moves:2}).moves===undefined,'physical moves');
  lib.record(id,{kind:'screen',ms:14000,moves:27});
  lib.record(id,{kind:'screen',ms:3200,moves:2,helped:true});
  const before=lib.backup();
  ok(lib.validate(before)&&before.entries.length===1,'round trip');
  localStorage.removeItem(key);
  ok(lib.restore(before).attempts===3,'restore records');
  ok(lib.get(id).excluded===1,'a proof comes back with its seal');
  ok(lib.get(id).quick.length===4,'and so does the longer answer that came first');
  for(const spoil of [e=>delete e.seal,e=>e.seal='00000000',e=>e.excluded=0,e=>{e.excluded=0;e.best.entered=e.quick}]){
   const b=structuredClone(before);spoil(b.entries[0]);localStorage.removeItem(key);lib.restore(b);ok(lib.get(id).excluded===-1,'a proof that doesn’t match its seal')
  }
  localStorage.removeItem(key);lib.restore(before);
  // What the player has added: a heart, their own solution and the start of one.
  ok(lib.favour(id,true)&&lib.get(id).fav&&lib.favour(id,false)===false&&!lib.get(id).fav,'heart');
  ok(lib.keepPart(id,{turns:['F','R'],ms:900})&&lib.keepPart(id,{turns:entered,ms:1})===null&&lib.keepPart(id,{turns:[],ms:1})===null&&lib.get(id).part.turns.join()==='F,R','moves so far');
  ok(lib.keepMine(id,{turns:['F']})===null&&lib.keepMine(id,{turns:['F',"F'",...entered],helped:true}),'only a real solution');
  lib.favour(id,true);const extra=lib.backup(),had=lib.get(id);localStorage.removeItem(key);lib.restore(extra);
  ok(JSON.stringify(lib.get(id).mine)===JSON.stringify(had.mine)&&lib.get(id).mine.turns.length===4&&lib.get(id).best.entered.length===2&&lib.get(id).fav&&lib.get(id).part.ms===900,'they come back');
  const spoilt=structuredClone(extra);spoilt.entries[0].mine.turns=['F'];spoilt.entries[0].part.turns=['Q'];localStorage.removeItem(key);
  ok(lib.restore(spoilt)&&!lib.get(id).mine&&!lib.get(id).part&&lib.get(id).best,'or are left out if they’re wrong');
  localStorage.removeItem(key);lib.restore(before);
  ok(!lib.restore(before).attempts&&lib.get(id).attempts.length===3,'repeat restore');
  const conflict=structuredClone(before);conflict.entries[0].best=null;conflict.entries[0].cube=C.replay(C.solved,'F');
  ok(lib.restore(conflict).skipped===1&&lib.get(id).cube===cube,'ID conflict');
  const saved=localStorage[key];
  const bad=structuredClone(before);bad.entries[0].best.entered=['F'];
  bad.entries.push(null,{cube:'bad'});
  ok(lib.validate(bad)&&!lib.validate({version:1,entries:[null]})&&localStorage[key]===saved,'side-effect-free validation');
  localStorage.removeItem(key);ok(lib.restore(bad).skipped===3,'salvage');
  ok(lib.get(id).best===null&&lib.get(id).attempts.length===3,'invalid route discarded');
  lib.restore(before);
  const other=structuredClone(before);other.entries[0].id='second-device';
  lib.restore(other);ok(lib.backup().entries.length===1,'deduplicate across devices');
  localStorage[key]='{';
  ok(lib.add({cube})===null&&lib.lastError==='damaged'&&localStorage[key]==='{','protect unreadable saves');
  localStorage[key]=saved;
  const original=Storage.prototype.setItem;
  try{
   Storage.prototype.setItem=()=>{throw new DOMException('Full','QuotaExceededError')};
   ok(lib.add({cube:C.replay(C.solved,'B')})===null&&lib.lastError==='storage','quota notice');
   ok(lib.record(id,{kind:'screen',ms:5,moves:2})===null&&localStorage[key]===saved,'atomic failure')
  }finally{Storage.prototype.setItem=original}
  ok(localStorage.existing==='keep','unrelated storage');
  const famous=['tronto','ashfield','brown','raciti'].map(s=>lib.get('record-'+s));
  ok(new Set(famous.map(x=>x.cube)).size===4,'four distinct positions');
  for(const e of famous){
   ok(e.builtIn&&C.replay(C.solved,e.scramble)===e.cube&&e.excluded===15&&
    e.best.entered.length===16&&C.solves(e.cube,e.best.entered),'record '+e.id)
  }
  lib.record(famous[0].id,{kind:'screen',moves:19,ms:20000});
  const all=lib.backup();localStorage.removeItem(key);lib.restore(all);lib.restore(all);
  ok(lib.get(famous[0].id).attempts.length===1,'record stats restored once');
  lib.seen(famous[0].id);
  ok(lib.record(famous[0].id,{kind:'race',ms:5000,target:5000,won:false}).helped,'viewed record');
  ok(lib.get(famous[0].id).attempts.at(-1).won===null,'race draw');
  return id
 });
 console.log('PASS saved routes, damage, quota, backups, practice separation and four 16-move replays');
 await p.reload();
 const mount=async(language,open)=>p.evaluate(({language,open})=>{
  const save=e=>window.selected=e;
  window.handle=CubeLibrary.mount(document.querySelector('#slot'),{language,open,play:save,race:save,solve:save,setUp:save})
 },{language,open});
 const click=k=>p.locator('[data-action="'+k+'"]').first().click();
 const fit=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 for(const lang of ['en','cy','es','zh-Hans','ja']){
  await mount(lang);
  assert.equal(await p.locator('.card').count(),1);await fit();
  await click('enterMoves');await p.fill('textarea',"R L’ U2");await fit();await click('back');
  await click('famous');assert.equal(await p.locator('.card').count(),4);await fit();
  if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/list-'+lang+'.png',fullPage:true});
  await p.locator('.card').first().click();await fit();
  assert.equal(await p.locator('[data-action=delete]').count(),0);
  assert.equal(await p.locator('.actions button').count(),2);assert.equal(await p.locator('.part').count(),4);
  assert(!(await p.innerText('#slot main')).includes("D2 F'"));
  await click('back');await click('mine');await p.locator('.card').click();await fit();
  if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/detail-'+lang+'.png',fullPage:true});
  for(const k of ['play','race','solve','setUp']){
   if(k==='solve'){await p.click('[data-part=fewest] summary');await p.click('[data-part=fewest] [data-action=show]')}
   await click(k);
   assert(await p.evaluate(id=>selected.id===id&&selected.cube===CubeCheck.replay(CubeCheck.solved,'R U'),id));
   await p.evaluate(()=>window.selected=null)
  }
 }
 await mount('en',id);
 const stats=await p.innerText('.stats');
 assert(stats.includes('0:14.00')&&stats.includes('27')&&/Fastest\s+0:14\.00/.test(stats)&&/0:03\.20[^]*2 moves · With help/.test(stats),stats);
 await click('rename');await p.fill('input','<img onerror=alert(1)>');await p.click('form button[type=submit]');
 assert.equal(await p.locator('main[data-entry] img').count(),0);assert.equal(await p.innerText('.hero h2'),'<img onerror=alert(1)>');
 await click('delete');await click('cancel');assert(await p.evaluate(id=>!!CubeLibrary.get(id),id));
 await click('delete');await click('delete');assert(await p.evaluate(id=>!CubeLibrary.get(id),id));
 await click('enterMoves');
 for(const input of ['R r','R Rw','U2 X','R U2x',"L L'",'F '.repeat(513)]){
  await p.fill('textarea',input);
  assert(await p.locator('form button').isDisabled());
 }
 await p.fill('textarea'," R  L’\n U2 F′ D B ");
 await p.fill('input','League');await p.click('form button');
 const added=await p.getAttribute('main[data-entry]','data-entry');
 const saved=await p.evaluate(id=>CubeLibrary.get(id),added);
 assert.equal(saved.scramble,"F B' U2 L' D R");
 assert.equal(await p.textContent('[data-part=scramble] output'),"R L' U2 F' D B");
 assert(await p.evaluate(e=>CubeCheck.solves(e.cube,e.best.entered),saved));
 await p.evaluate(()=>{const b=CubeLibrary.backup();localStorage.removeItem('cubeQuest.scrambles.v1');CubeLibrary.restore(b)});
 assert.deepEqual(await p.evaluate(id=>CubeLibrary.get(id),added),saved);
 await click('back');await click('enterMoves');await p.fill('textarea',"R L' U2 F' D B");
 await p.click('form button');assert.equal(await p.getAttribute('main[data-entry]','data-entry'),added);
 await click('back');await click('enterMoves');
 await p.fill('textarea',"R' U' F D2 L2 F R2 U2 R2 B D2 L B2 D' B2 L' R' B D2 B U2 L U2 R' U' F");
 await p.click('form button');assert.equal(await p.getAttribute('main[data-entry]','data-entry'),'record-tronto');
 console.log('PASS move entry, WCA orientation, validation, backup, duplicate and record recognition');
 await p.evaluate(()=>{handle.close();handle.close()});
 assert.equal(await p.locator('#slot > div').count(),0);
 if(process.env.REAL){
  const answer=await p.evaluate(async()=>{
   const cube=CubeCheck.replay(CubeCheck.solved,"B R2 U' L F");
   const worker=new Worker('/solver/worker.js');
   try{
    const best=await new Promise((resolve,reject)=>{
     worker.onerror=e=>reject(Error(e.message));
     worker.onmessage=({data})=>{
      if(data.type==='answer')resolve(data);
      if(data.type==='error')reject(Error(data.reason))
     };
     worker.postMessage({type:'solve',cube,id:42,depth:15})
    });
    return {cube,id:CubeLibrary.add({cube,best,excluded:best.excluded}),proven:best.proven}
   }finally{worker.terminate()}
  });
  assert(answer.proven&&answer.id);
  await p.reload();
  assert(await p.evaluate(({id,cube})=>{
   const e=CubeLibrary.get(id),moves=e.best.entered;
   const setup=moves.slice().reverse().map(m=>m.endsWith('2')?m:m.endsWith("'")?m[0]:m+"'");
   return e.cube===cube&&e.excluded===moves.length-1&&CubeCheck.solves(cube,moves)&&CubeCheck.replay(CubeCheck.solved,setup)===cube
  },answer));
  await mount('en',answer.id);
  // The best answer backwards would give it away, so nothing is shown until there's a set-up that doesn't.
  assert.equal(await p.locator('[data-part=scramble] output').count(),0);
  assert.equal(await p.evaluate(id=>{const e=CubeLibrary.get(id),b=e.best.entered,back=b.slice().reverse().map(m=>m.endsWith('2')?m:m.endsWith("'")?m[0]:m+"'");return CubeLibrary.prepared(id,[...back,'R',"R'"].join(' '))},answer.id),true);
  await mount('en',answer.id);
  const exported=await p.textContent('[data-part=scramble] output');
  await click('back');await click('enterMoves');await p.fill('textarea',exported);
  await p.click('form button');assert.equal(await p.getAttribute('main[data-entry]','data-entry'),answer.id);
  console.log('PASS actual worker answer, reload and reverse physical setup')
 }
 assert.deepEqual(errors,[]);
 console.log('PASS five languages at 320px, callbacks, hidden answers, rename, cancel, delete and close')
}finally{await browser.close()}

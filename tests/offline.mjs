// node tests/offline.mjs (Playwright Chromium). Real workers, local HTTP only.
import {createRequire} from 'node:module';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright');
const root=new URL('../',import.meta.url);
const source=await readFile(new URL('sw.js',root),'utf8');
const files=['index.html','quest.js','palette.js','learn.js'];
const original=Object.fromEntries(await Promise.all(files.map(async f=>[f,await readFile(new URL(f,root),'utf8')])));
// Everything else in the release is served as it is. The list is the release tool's own, so a new file can't be forgotten here.
const solver=Object.fromEntries(await Promise.all([...(await readFile(new URL('offline_release.py',root),'utf8')).match(/FILES = \(([^)]*)\)/)[1].matchAll(/'([^']+)'/g)].map(m=>m[1]).filter(f=>!files.includes(f)).map(async f=>[f,await readFile(new URL(f,root))])));
// The number a page shows always matches its worker's, as the release tool makes sure.
function release(id,shown){
 const content={...original};
 content['index.html']=content['index.html'].replace('<head>',`<head><meta name="build" content="${id}">`);
 if(shown)content['index.html']=content['index.html'].replace(/(id="buildNumber">)[^<]*/,'$1'+shown);
 let worker=source;
 for(const f of files){
  if(f.endsWith('.js'))content[f]+=`\nwindow["${f}"]="${id}";\n`;
  const hash=createHash('sha256').update(content[f]).digest('base64');
  // sw.js is only rewritten for a release, so a new file may not be listed in it yet.
  if(!worker.includes(`'${f}': 'sha256-`))worker=worker.replace('const integrity = {',`const integrity = {\n  '${f}': 'sha256-',`).replace(`'${f}': 'sha256-'`,`'${f}': 'sha256-${hash}'`);
  worker=worker.replace(new RegExp("('"+f+"': 'sha256-)[^']+"),(_,prefix)=>prefix+hash);
 }
 return {...content,'sw.js':worker}
}
let current=release('A'),fault='',hold,started;
const server=createServer(async(req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname;
 if(path==='/observer'){res.end('<!doctype html><title>observer</title>');return}
 const name=path.slice('/game/'.length)||'index.html';
 if(name==='palette.js'){
  if(fault==='drop'){res.destroy();return}
  if(fault==='slow'){started();await hold}
 }
 const type=name.endsWith('.js')?'text/javascript':name.endsWith('.html')?'text/html':'application/octet-stream';
 res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-store'});
 // Icons and manifest are opaque fixture bytes. Only game files execute.
 res.end(name==='quest.js'&&fault==='stale'?original[name]:(current[name]??solver[name]??'fixture'))
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const origin='http://127.0.0.1:'+server.address().port,url=origin+'/game/';
// Playwright's waitForFunction takes a promise as a yes, whatever it turns out to be. This waits for the answer.
const until=async(p,f,arg)=>{for(let k=0;;k++){if(await p.evaluate(f,arg))return;assert(k<150,'waited too long for '+f);await p.waitForTimeout(100)}};
const browser=await chromium.launch();
try{
 const context=await browser.newContext();
 context.setDefaultTimeout(8000);
 const observer=await context.newPage();
 await observer.goto(origin+'/observer');
 await observer.evaluate(async()=>{
  await caches.open('gwil-mosaic-public:/another-site/:v1');
  localStorage.setItem('public445-draft-9','Y'.repeat(81))
 });
 const open=async(suffix='')=>{
  const p=await context.newPage();await p.goto(url+suffix);return p
 };
 const verify=async(p,id)=>{
  assert.deepEqual(await p.evaluate(()=>[
   document.querySelector('meta[name=build]')?.content,window['quest.js'],window['palette.js']
  ]),[id,id,id]);
  assert.equal(await p.evaluate(()=>localStorage.getItem('public445-draft-9')),'Y'.repeat(81));
 };
 // v56's own page never asked its worker which version it was.
 const v56={...release('56','v56'),'sw.js':await readFile(new URL('tests/v56.js',root),'utf8')};
 v56['index.html']=v56['index.html'].replace('if(navigator.serviceWorker?.controller)','if(false)');assert(v56['index.html'].includes('if(false)'));
 // Start with the actual v56 worker. Keep the tab open through migration,
 // including for a player who skipped the worker-only release.
 current=v56;
 const a=await open();
 await a.evaluate(async()=>{await navigator.serviceWorker.ready});
 await a.reload();await verify(a,'56');
 assert((await a.evaluate(()=>caches.keys())).includes('gwil-mosaic-public:/game/:v56'));
 current=release('A');
 await a.evaluate(async()=>{
  const reg=await navigator.serviceWorker.ready;
  const changed=new Promise(resolve=>navigator.serviceWorker.addEventListener('controllerchange',()=>resolve(),{once:true}));
  await reg.update();
  await Promise.race([changed,new Promise((_,reject)=>setTimeout(()=>reject(Error('v56 still controls the tab')),8000))])
 });
 for(let i=0;i<3;i++){await a.reload();await verify(a,'A')}
 console.log('v56 upgraded with the original tab open');
 // Someone who comes back from v56 gets the new page from the old worker, with the old files. It must not run like that,
 // and opening the game again has to be enough to put it right.
 {
  const context=await browser.newContext(),visit=async()=>{const p=await context.newPage();await p.goto(url);return p};context.setDefaultTimeout(8000);current=v56;
  const old=await visit();await old.evaluate(()=>navigator.serviceWorker.ready.then(()=>0));await old.reload();await old.close();
  current=release('A');const back=await visit();await back.waitForSelector('#reopen');assert.equal(await back.evaluate(()=>window['quest.js']),undefined,'nothing ran');
  await until(back,async()=>{const r=await navigator.serviceWorker.getRegistration(),keys=await caches.keys();return !r.installing&&!r.waiting&&r.active.state==='activated'&&keys.length===1&&!keys[0].endsWith(':v56')});await back.close();
await back.close();
  const again=await visit();assert.deepEqual(await again.evaluate(()=>[document.querySelector('meta[name=build]')?.content,window['quest.js'],window['palette.js']]),['A','A','A']);await context.close();
  console.log('v56 with the new page stops, and is right when it’s opened again')
 }
 const b=await open('index.html?installed=1');await verify(b,'A');
 await a.evaluate(()=>window.activePlay='untouched');
 const update=()=>a.evaluate(async()=>{
  const reg=await navigator.serviceWorker.ready;
  return new Promise((resolve,reject)=>{
   const timeout=setTimeout(()=>reject(Error('update timed out')),10000);
   reg.addEventListener('updatefound',()=>{
    const worker=reg.installing;
    worker.onstatechange=()=>{
     if(['installed','redundant'].includes(worker.state)){
      clearTimeout(timeout);resolve(worker.state)
     }
    }
   },{once:true});
   reg.update().catch(reject)
  })
 });
 for(const failure of ['drop','stale']){
  current=release(failure);fault=failure;
  assert.equal(await update(),'redundant');
  await context.setOffline(true);await b.reload();await verify(b,'A');await context.setOffline(false);
  console.log('Old release survives',failure)
 }
 let resume;
 hold=new Promise(resolve=>resume=resolve);
 const stalled=new Promise(resolve=>started=resolve);
 current=release('B');fault='slow';
 const pending=update();
 await Promise.race([stalled,pending.then(()=>{throw Error('install should be waiting')})]);
 await verify(a,'A');await verify(b,'A');resume();fault='';
 assert.equal(await pending,'installed');
 assert.equal(await a.evaluate(()=>window.activePlay),'untouched');
 await b.reload();await verify(b,'A');
 await a.close();await verify(b,'A');
 assert(await b.evaluate(async()=>!!(await navigator.serviceWorker.ready).waiting));
 await b.close();
 await until(observer,async url=>{
  const r=await navigator.serviceWorker.getRegistration(url);
  return r?.active?.state==='activated'&&!r.waiting&&!r.installing
 },url);
 await context.setOffline(true);
 const c=await open('?source=offline');await verify(c,'B');
 await c.goto(url+'index.html');await verify(c,'B');
 const keys=await c.evaluate(()=>caches.keys());
 assert(keys.includes('gwil-mosaic-public:/another-site/:v1'));
 assert.equal(keys.filter(k=>k.startsWith('gwil-mosaic-public:/game/:')).length,1);
 console.log('Slow install, two tabs, activation, offline launch, saved drawing and cache isolation passed')
}finally{
 await browser.close();server.closeAllConnections();server.close()
}

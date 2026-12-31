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
// The solver's small files are part of a release too. They're served as they are.
const solver=Object.fromEntries(await Promise.all(['library.js','cube-check.js','solve.js','shortest.js','face-scan.js','tracker.js','corner.js','race.js','solver/complete.js','solver/worker.js','solver/setup.js','solver/min2phase.js','two/pocket.mjs','two/model.mjs','two/input.mjs','two/saves.mjs','two/solver.mjs','two/worker.mjs','solver/exact.wasm'].map(async f=>[f,await readFile(new URL(f,root))])));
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
 // Start with the actual v56 worker. Keep the tab open through migration,
 // including for a player who skipped the worker-only release.
 current={...release('56','v56'),'sw.js':await readFile(new URL('tests/v56.js',root),'utf8')};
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
 await observer.waitForFunction(async url=>{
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

// Run against real IndexedDB on an isolated localhost origin.
// node tests/history-browser.mjs
// BENCH=1 CPU_RATE=4 node tests/history-browser.mjs
import {createRequire} from 'node:module';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const files=new Set(['/history/attempts.mjs','/tests/history-suite.mjs']);
const server=createServer(async(req,res)=>{
  const path=new URL(req.url,'http://localhost').pathname;
  if(path==='/'){res.setHeader('Content-Type','text/html');res.end('<!doctype html><meta charset=utf-8><title>Synthetic history test</title>');return;}
  if(!files.has(path)){res.statusCode=404;res.end();return;}
  try{res.setHeader('Content-Type','text/javascript');res.end(await readFile(new URL('..'+path,import.meta.url)));}
  catch{res.statusCode=404;res.end();}
});
let browser;
try {
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const url='http://127.0.0.1:'+server.address().port;
  browser=await chromium.launch({executablePath:process.env.CHROMIUM});
  const context=await browser.newContext({serviceWorkers:'block'});
  const page=await context.newPage();
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>console.log(m.text()));
  await page.goto(url);
  await page.evaluate(async()=>{
    const {runHistorySuite}=await import('/tests/history-suite.mjs');
    await runHistorySuite({storage:localStorage});
  });
  // Separate tabs actually share the origin, localStorage, and IndexedDB.
  const path='/history-two-tabs-'+crypto.randomUUID()+'/';
  const second=await context.newPage();await second.goto(url);
  const setup=async(p)=>p.evaluate(async scope=>{
    const {createHistory}=await import('/history/attempts.mjs');
    const {sample}=await import('/tests/history-suite.mjs');
    window.H=createHistory({scope});window.sample=sample;
  },path);
  await Promise.all([setup(page),setup(second)]);
  const results=await Promise.all([page.evaluate(()=>H.enqueue(sample(1),{eligible:true})),
    second.evaluate(()=>H.enqueue(sample(2),{eligible:true}))]);
  assert(results.every(r=>r.status==='pending'));
  await page.close(); // one page disappears after the synchronous enqueue
  const third=await context.newPage();await third.goto(url);await setup(third);
  const replay=await Promise.all([third.evaluate(()=>H.flush()),second.evaluate(()=>H.flush())]);
  assert(replay.every(r=>r.status==='committed'));
  assert.equal(await third.evaluate(async()=> (await H.exportBatches()).count),2);
  const sameId=await Promise.all([third.evaluate(()=>H.append(sample(3),{eligible:true})),
    second.evaluate(()=>H.append(sample(3),{eligible:true}))]);
  assert(sameId.every(r=>r.status==='committed'));
  assert.equal(await third.evaluate(async()=> (await H.exportBatches()).count),3);
  await Promise.all([third.evaluate(()=>H.close()),second.evaluate(()=>H.close())]);
  await third.evaluate(scope=>new Promise((res,rej)=>{
    const r=indexedDB.deleteDatabase('cube-solve-play:history:'+encodeURIComponent(scope));
    r.onsuccess=()=>res();r.onerror=()=>rej(r.error);r.onblocked=()=>rej(Error('cleanup blocked'));
  }),path);
  console.log('PASS: separate tabs, shared outbox, close before commit, replay and concurrent duplicate');
  if(process.env.BENCH==='1'){
    third.on('console',m=>console.log(m.text()));
    const rate=Number(process.env.CPU_RATE||4),cdp=await context.newCDPSession(third);
    await cdp.send('Emulation.setCPUThrottlingRate',{rate});
    console.log('Chromium CPU throttle:',rate);
    await third.evaluate(async()=>{
      const {benchmarkHistory}=await import('/tests/history-suite.mjs');
      await benchmarkHistory({storage:localStorage,memory:()=>performance.memory?.usedJSHeapSize??null});
    });
  }
  assert.deepEqual(errors,[]);
} finally {
  await browser?.close();server.close();
}

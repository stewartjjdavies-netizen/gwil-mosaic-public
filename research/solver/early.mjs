// How long is the wait after the last photo, with and without a head start? Run: node early.mjs <folder with cube-check.js> <part> <parts>
// Pretends the photos arrive every `gap` seconds in the order F R B L U D. The clock starts when all six are in and confirmed at once.
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import path from 'node:path';import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)('playwright'),root=path.join(path.dirname(fileURLToPath(import.meta.url)),'../..'),[from,part=0,parts=1]=process.argv.slice(2);
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1);if(!n){s.setHeader('Content-Type','text/html');return s.end('<!doctype html><script src=cube-check.js></script><script src=solver/complete.js></script>')}
 try{s.setHeader('Content-Type',{js:'text/javascript',wasm:'application/wasm'}[n.split('.').pop()]||'application/octet-stream');s.end(await readFile(path.join(n==='cube-check.js'?from:root,n)))}catch{s.statusCode=404;s.end()}}).listen(0,'127.0.0.1');await new Promise(r=>server.once('listening',r));
const all=JSON.parse(await readFile(path.join(root,'tests/solver-cases.json'))),pick=[c=>c.shortest===15,c=>c.shortest===16,c=>!c.shortest].flatMap(f=>all.filter(f).slice(0,8)).filter((_,i)=>i%parts==part);
const browser=await chromium.launch(),page=await browser.newPage();await page.goto('http://127.0.0.1:'+server.address().port+'/');
const rows=await page.evaluate(async cubes=>{
 const nap=ms=>new Promise(r=>setTimeout(r,ms)),see=(c,faces)=>[...c].map((x,i)=>i%9===4||faces.includes('URFDLB'[i/9|0])?x:'?').join(''),out=[];let n=0,w;
 const open=()=>new Promise(r=>{w?.terminate();w=new Worker('solver/worker.js');w.onmessage=e=>e.data.type==='ready'&&r();w.postMessage({type:'load'})});
 for(const {cube,shortest} of cubes)for(const [mode,gap] of [['none',0],['five',1],['five',2.5],['four',1],['four',2.5]]){
  await open();const guess=faces=>w.postMessage({type:'guess',depth:15,cubes:CubeComplete.fits(see(cube,faces)).cubes.slice(0,12)});
  if(mode==='four')guess('FRBL');if(gap)await nap(gap*1000);if(gap)guess('FRBLU');if(gap)await nap(gap*1000);
  const id=++n,t=performance.now(),a=await new Promise(r=>{w.onmessage=e=>e.data.id===id&&e.data.type!=='progress'&&r(e.data);w.postMessage({type:'solve',id,cube,depth:15})});
  out.push({mode:mode+' '+gap,shortest:shortest||'mixed',wait:Math.round(performance.now()-t),bad:a.type!=='answer'||a.excluded<Math.min(15,a.moves.length-1)||!CubeCheck.solves(cube,a.entered)})
 }return out},pick);
console.log(JSON.stringify(rows));await browser.close();server.close();

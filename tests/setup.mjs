// Turns that make a cube without giving its short solution away. Real worker, every length. Run: node tests/setup.mjs
import assert from 'node:assert/strict';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),asked=[];
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1);asked.push(n);if(n==='blank')return s.end('<!doctype html><title>x</title>');try{s.setHeader('Content-Type','text/javascript');s.end(await readFile(new URL(n,root)))}catch{s.statusCode=404;s.end()}}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));const browser=await chromium.launch(),page=await browser.newPage();await page.goto('http://127.0.0.1:'+server.address().port+'/blank');
await page.addScriptTag({url:'/cube-check.js'});await page.addScriptTag({url:'/solver/min2phase.js'});
const rows=await page.evaluate(async()=>{
 min2phase.initFull();const names=[...'URFDLB'].flatMap(f=>[f,f+'2',f+"'"]),far={U:'D',D:'U',R:'L',L:'R',F:'B',B:'F'},back=p=>p.map(m=>m.endsWith('2')?m:m.endsWith("'")?m[0]:m+"'").reverse();
 const mix=n=>{const p=[];while(p.length<n){const m=names[Math.random()*18|0],a=p.at(-1)?.[0];if(m[0]!==a&&!(far[a]===m[0]&&p.at(-2)?.[0]===m[0]))p.push(m)}return p};
 const w=new Worker('/solver/setup.js'),ask=(cube,best)=>new Promise(r=>{const t=performance.now();w.onmessage=e=>r({...e.data,ms:performance.now()-t});w.postMessage({cube,best})}),out=[];
 // The hardest cube there is needs 20 turns.
 const hard="U R2 F B R B2 R U2 L B2 R U' D' R2 F R' L B2 U2 F2".split(' ');
 for(const n of [1,1,1,2,2,2,3,3,3,4,4,4,4,5,5,6,6,8,8,11,14,'mixed','mixed','mixed','hard']){
  const made=n==='hard'?hard:mix(n==='mixed'?40:n),cube=CubeCheck.replay(CubeCheck.solved,made),best=n==='mixed'?new min2phase.Search().solution(cube,21,1e8,300,0).trim().split(/\s+/):back(made),{setup,ms}=await ask(cube,best);
  const read=setup&&back(setup).join(' ');
  out.push({n,best:best.length,length:setup?.length,ms:Math.round(ms),right:!!setup&&CubeCheck.replay(CubeCheck.solved,setup)===cube,tidy:!!setup&&setup.every((m,i)=>m[0]!==setup[i-1]?.[0]),
   // The whole answer can't be found in it, nor four turns running, and it doesn't open with the same two.
   gives:!!setup&&(best.length>1&&read.includes(best.join(' '))||best.length>=2&&read.startsWith(best.slice(0,2).join(' '))||best.some((_,i)=>i+4<=best.length&&(' '+read+' ').includes(' '+best.slice(i,i+4).join(' ')+' ')))})
 }
 const cube=CubeCheck.replay(CubeCheck.solved,['R','U',"F'",'L']),several=new Set();for(let i=0;i<4;i++)several.add((await ask(cube,["L'",'F',"U'","R'"])).setup.join(' '));
 w.terminate();return {out,several:several.size}
});
console.log(rows.out.map(r=>`${r.n}: ${r.length} turns, ${r.ms} ms`).join('\n'));
for(const r of rows.out){assert(r.right,JSON.stringify(r));assert(r.tidy,JSON.stringify(r));assert(!r.gives,JSON.stringify(r));assert(r.length>=Math.max(8,r.best+2)&&r.length<=26,JSON.stringify(r))}
assert(!asked.some(n=>/table|exact/.test(n)),'no big download');
console.log('every sticker right, and no answer given away. '+rows.several+' different set-ups for one cube');await browser.close();server.close();

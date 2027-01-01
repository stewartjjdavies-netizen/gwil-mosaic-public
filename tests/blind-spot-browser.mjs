// Real host smoke test for Claude's Chromium environment. Never enables service workers.
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),types={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',json:'application/json',svg:'image/svg+xml',woff2:'font/woff2',wasm:'application/wasm'};
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1);try{if(n.includes('..'))throw 0;const b=await readFile(new URL(n,root));s.writeHead(200,{'content-type':types[n.split('.').pop()]||'application/octet-stream'});s.end(b)}catch{s.writeHead(404);s.end()}}).listen(0);
await new Promise(r=>server.once('listening',r));let browser;
try{
 browser=await chromium.launch();
 for(const width of [320,390]){
  const context=await browser.newContext({viewport:{width,height:844},serviceWorkers:'block',reducedMotion:'reduce'}),p=await context.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(()=>localStorage.setItem('cubeQuest.firstMosaic.v1','1'));
  await p.goto('http://127.0.0.1:'+server.address().port+'/index.html');
  await p.waitForSelector('.newHome [data-action]');
  assert.deepEqual(await p.evaluate(()=>[cubeHost.can('blindSpots','3x3'),cubeHost.can('blindSpots','2x2'),cubeHost.can('blindSpots','pyraminx')]),[true,true,false]);
  const saved=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('cubeQuest.game.blindSpots.v1')));
  const existing=()=>p.evaluate(()=>JSON.stringify(Object.keys(localStorage).filter(k=>!k.startsWith('cubeQuest.game.')&&!k.startsWith('csp.')).sort().map(k=>[k,localStorage[k]])));
  const was=await existing();
  await p.evaluate(()=>cubeHost.go('blindSpots',{puzzle:'3x3'}));await p.click('[data-act=level4]');await p.waitForSelector('.viewport canvas');
  const first=await saved();assert.equal(first.level,4);
  if(!await p.isVisible('.rear'))await p.click('[data-do=hiddenFaces]');
  assert.ok(await p.locator('.rear [aria-label="Hidden colour"]').count()>0);
  const grey=()=>p.evaluate(()=>{const c=document.querySelector('.viewport canvas'),a=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=0;i<a.length;i+=4)if(a[i]===156&&a[i+1]===163&&a[i+2]===175&&a[i+3]===255)n++;return n});
  assert.ok(await grey()>400);
  await p.keyboard.press('r');await p.waitForFunction(first=>JSON.parse(localStorage.getItem('cubeQuest.game.blindSpots.v1')).cube!==first,first.cube);
  await p.click('[data-do=undo]');await p.waitForFunction(first=>JSON.parse(localStorage.getItem('cubeQuest.game.blindSpots.v1')).cube===first,first.cube);
  await p.click('[data-do=gameBack]');await p.waitForSelector('[data-act=carry]');
  await p.click('[data-act=carry]');assert.equal((await saved()).cube,first.cube);
  const solution=await p.evaluate(({level,index})=>BlindSpotBank.levels[level][index].route.split(' ').reverse().flatMap(m=>m.endsWith('2')?[m[0],m[0]]:[m.endsWith("'")?m[0]:m+"'"]),first);
  for(const m of solution){await p.keyboard.press((m.endsWith("'")?'Shift+':'')+m[0].toLowerCase());await p.waitForTimeout(240)}
  await p.waitForFunction(()=>JSON.parse(localStorage.getItem('cubeQuest.game.blindSpots.v1')).done);
  assert.equal(await grey(),0);assert.equal(await p.locator('.rear [aria-label="Hidden colour"]').count(),0);
  assert.equal(await p.isDisabled('[data-do=undo]'),true);
  await p.click('[data-do=gameBack]');await p.click('[data-do=gameBack]');await p.waitForSelector('.newHome [data-action]');
  // Hidden-face preference may have changed; no saved cube/streak records may change.
  const filter=s=>JSON.parse(s).filter(([k])=>!k.includes('solveView'));
  assert.deepEqual(filter(await existing()),filter(was));assert.deepEqual(errors,[]);
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await context.close();
  console.log('Blind Spot real host '+width+'px passed');
 }
}finally{await browser?.close();server.close()}

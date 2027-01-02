// My Scrambles draws thirty at a time and more as it's scrolled, so that hundreds open at once. None is missed or there twice, and coming back to it finds the same place.
import http from 'node:http';import fs from 'node:fs/promises';import path from 'node:path';import {createRequire} from 'node:module';import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright'),root=path.resolve(import.meta.dirname,'..'),types={'.js':'text/javascript','.mjs':'text/javascript','.html':'text/html','.css':'text/css','.json':'application/json','.svg':'image/svg+xml'};
const server=http.createServer(async(q,r)=>{try{const f=path.join(root,decodeURIComponent(new URL(q.url,'http://x').pathname));r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(await fs.readFile(f))}catch{r.writeHead(404);r.end()}}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));const browser=await chromium.launch(),c=await browser.newContext({viewport:{width:390,height:800},serviceWorkers:'block'}),p=await c.newPage(),errors=[];p.setDefaultTimeout(30000);p.on('pageerror',e=>errors.push(e.message));
try{
 await p.addInitScript(()=>localStorage.setItem('cubeQuest.firstMosaic.v1','1'));await p.goto('http://127.0.0.1:'+server.address().port+'/index.html');await p.waitForSelector('.newHome .ch-door');
 const N=100,list=()=>p.evaluate(()=>[...document.querySelectorAll('.cs-shelf .card strong')].map(s=>s.textContent)).then(async l=>l.length?l:p.locator('.cs-shelf .card strong').allInnerTexts()),count=()=>p.locator('.cs-shelf .card').count();
 await p.evaluate(async N=>{if(!window.CubeLibrary||!window.CubeCheck)for(const f of ['cube-check.js','library.js'])await new Promise(r=>{const s=document.createElement('script');s.src=f;s.onload=r;document.head.append(s)});
  // Each is a different puzzle, and a later day than the one before.
  const F=['U','R','F','D','L','B'],now=Date.now;for(let i=0;i<N;i++){Date.now=()=>1.7e12+i*864e5;const t=[F[i%6],F[(i%6+1+Math.floor(i/6)%2)%6]+"'",F[Math.floor(i/12)%6]+'2',F[(Math.floor(i/12)+1+Math.floor(i/72))%6],'U','R'],s=CubeCheck.replay(CubeCheck.solved,t);
   if(!CubeLibrary.put({name:'No '+String(i).padStart(3,'0'),cube:s,best:{entered:t.slice().reverse().map(m=>m.endsWith('2')?m:m[1]?m[0]:m+"'")},excluded:0}))throw Error(CubeLibrary.lastError+' '+i)}Date.now=now},N);
 const all=await p.evaluate(()=>CubeLibrary.backup().entries.map(e=>e.name)),want=all.slice().sort().reverse();assert(want.length>80,'enough of them: '+want.length);
 await p.evaluate(()=>cubeHost.go('myScrambles',{puzzle:'3x3'}));await p.waitForSelector('.cs-shelf .card');const first=await count();assert(first>=30&&first<want.length,'only some at first: '+first);assert.deepEqual(await list(),want.slice(0,first));
 const toEnd=async()=>{for(let n=-1;n!==(n=await count())||n<want.length;){const now=n;await p.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));await p.waitForTimeout(150);if(await count()===now&&now<want.length){await p.waitForTimeout(600);assert(await count()>now,'more come as it’s scrolled')}if(now===want.length)break}};
 await toEnd();assert.deepEqual(await list(),want,'every one, once, in order');assert.equal(await p.evaluate(()=>{const b=document.querySelector('.cs-shelf').querySelector('[data-action=enterPuzzle]')??null;return b?b.compareDocumentPosition([...document.querySelectorAll('.cs-shelf .card')].at(-1))&2:2}),2,'the button is still under them');
 // Into one a long way down, and back.
 const deep=p.locator('.cs-shelf .card .open',{hasText:want[70]});await deep.scrollIntoViewIfNeeded();const was=await p.evaluate(()=>scrollY);await deep.click();await p.waitForSelector('.cs-shelf main[data-entry]');await p.click('[data-do=gameBack],.cs-shelf [data-action=back],#solo [data-do=back]');await p.waitForSelector('.cs-shelf .card');
 assert(Math.abs(await p.evaluate(()=>scrollY)-was)<4,'the same place');assert(await deep.isVisible());
 const heart=p.locator('.cs-shelf .card',{hasText:want[70]}).locator('.heart');await heart.scrollIntoViewIfNeeded();const before=await p.evaluate(()=>scrollY);await heart.click();assert.equal(await heart.getAttribute('aria-pressed'),'true');const after=await p.evaluate(()=>scrollY);assert(Math.abs(after-before)<4,'a heart doesn’t lose the place: '+before+' to '+after);
 // Another order starts from the top of it, with only as many as are needed.
 await p.click('.cs-shelf [data-action=byName]');assert((await count())<want.length);assert.equal((await list())[0],want.at(-1));await toEnd();assert.deepEqual(await list(),want.slice().reverse());
 await p.click('.cs-shelf [data-action=favourites]');assert.deepEqual(await list(),[want[70]]);
 assert.deepEqual(errors,[]);console.log('PASS '+want.length+' in the list: '+first+' at first, the rest as it’s scrolled, none twice, and the same place on the way back')
}finally{await browser.close();server.close()}

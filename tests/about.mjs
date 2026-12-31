// The release number in About & privacy. Run: node tests/about.mjs [folder for screenshots]
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile,mkdtemp,cp,rm,writeFile} from 'node:fs/promises';import {spawnSync} from 'node:child_process';import {tmpdir} from 'node:os';import path from 'node:path';import {fileURLToPath} from 'node:url';import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright'),root=fileURLToPath(new URL('../',import.meta.url)),shots=process.argv[2];
const built=s=>s.match(/const version = 'v(\d+)'/)[1],shown=s=>s.match(/id="buildNumber">v(\d+)</)[1],text=(dir,f)=>readFile(path.join(dir,f),'utf8');
const now=built(await text(root,'sw.js'));
// The release tool, on a copy: it moves both numbers on together, and won't pass a copy where they differ.
const files=[...(await text(root,'offline_release.py')).match(/FILES = \(([^)]*)\)/)[1].matchAll(/'([^']+)'/g)].map(m=>m[1]),dir=await mkdtemp(path.join(tmpdir(),'about-'));
try{
 for(const f of [...files,'sw.js','offline_release.py'])await cp(path.join(root,f),path.join(dir,f));
 const tool=(...a)=>{const r=spawnSync('python3',['-B','offline_release.py',...a],{cwd:dir,encoding:'utf8'});return {ok:!r.status,said:r.stdout+r.stderr}};
 const before=await readFile(path.join(dir,'index.html'));let r=tool('--prepare');assert(r.ok,r.said);
 const next=String(+now+1),page=await text(dir,'index.html');assert.deepEqual([built(await text(dir,'sw.js')),shown(page)],[next,next]);
 assert.equal(page.replace('id="buildNumber">v'+next,'id="buildNumber">v'+now),before.toString(),'nothing else in the page changes');
 r=tool();assert(r.ok,'a prepared copy passes: '+r.said);
 for(const [what,to] of [['an old number','v'+now],['no number','']]){await writeFile(path.join(dir,'index.html'),page.replace('id="buildNumber">v'+next,'id="buildNumber">'+to));r=tool();assert(!r.ok,what);assert.match(r.said,what==='an old number'?/About says v\d+ but the offline copy is v\d+/:/Expected one release number/)}
 await writeFile(path.join(dir,'index.html'),page);
 // Two ways of writing the same number would be two different releases to the offline copy.
 const worker=await text(dir,'sw.js');for(const odd of ['0'+next,'٨١','']){await writeFile(path.join(dir,'sw.js'),worker.replace(`const version = 'v${next}'`,`const version = 'v${odd}'`));r=tool();assert(!r.ok,'v'+odd);assert.match(r.said,/Expected one cache version/)}
 // If a file is empty or missing, or the worker isn't as it should be, preparing changes nothing at all.
 const both=async()=>[(await readFile(path.join(dir,'index.html'))).toString('base64'),(await readFile(path.join(dir,'sw.js'))).toString('base64')],last=files.at(-1),kept=await readFile(path.join(dir,last));
 for(const [what,spoil,mend] of [['an empty file',()=>writeFile(path.join(dir,last),''),()=>writeFile(path.join(dir,last),kept)],['a missing file',()=>rm(path.join(dir,last)),()=>writeFile(path.join(dir,last),kept)],['no place for the list',()=>writeFile(path.join(dir,'sw.js'),worker.replace('// BEGIN generated release','')),()=>writeFile(path.join(dir,'sw.js'),worker)]]){
  await writeFile(path.join(dir,'sw.js'),worker);await spoil();const was=await both();r=tool('--prepare');assert(!r.ok,what);assert.deepEqual(await both(),was,what+' changes nothing');await mend()}
 r=tool();assert(r.ok,'and it still passes once mended: '+r.said);r=tool('--prepare');assert(r.ok,r.said);assert.deepEqual([built(await text(dir,'sw.js')),shown(await text(dir,'index.html'))],[String(+next+1),String(+next+1)]);
}finally{await rm(dir,{recursive:true})}
console.log('ok the release tool keeps the two numbers together');
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1)||'index.html';try{if(n.includes('..'))throw 0;const b=await readFile(path.join(root,n));s.setHeader('Content-Type',{html:'text/html',js:'text/javascript',mjs:'text/javascript',png:'image/png'}[n.split('.').pop()]||'text/plain');s.end(b)}catch{s.statusCode=404;s.end()}}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));const browser=await chromium.launch();
try{
 const context=await browser.newContext({viewport:{width:320,height:568},serviceWorkers:'block',reducedMotion:'reduce'}),page=await context.newPage(),errors=[],names=[];page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>localStorage.setItem('cubeQuest.firstMosaic.v1','1'));await page.goto('http://127.0.0.1:'+server.address().port+'/');await page.waitForSelector('.versus');
 for(const lang of ['en','cy','zh-Hans','ja','es']){
  await page.evaluate(lang=>{document.querySelector('#about').close();document.querySelector(`#language button[lang="${lang}"]`).click();document.querySelector('#privacy').click()},lang);await page.waitForTimeout(50);
  const at=await page.evaluate(()=>{const n=document.querySelector('#buildNumber'),r=n.getBoundingClientRect();return {n:n.innerText,line:n.parentElement.innerText.trim(),top:r.top,right:r.right,bottom:r.bottom,first:document.querySelector('#about .bar').nextElementSibling.contains(n)}});
  assert.equal(at.n,'v'+now,lang);assert(at.first,'straight under the title');assert(at.top>=0&&at.right<=320&&at.bottom<=568,lang+' on screen');assert.match(at.line,new RegExp('^\\S.* v'+now+'$'),lang);names.push(at.line);if(shots)await page.screenshot({path:`${shots}/about-${lang}.png`})
 }
 assert.deepEqual([...new Set(names)],['Cube Solve Play v'+now],'the name is the same in every language');
 for(const f of ['index.html','quest.js','face-scan.js','privacy.html','studio.webmanifest'])assert.doesNotMatch(await text(root,f),/cube quest/i,f+' has the old name');assert.deepEqual(errors,[]);console.log('ok About shows v'+now+' in all five languages: '+names.join(' | '))
}finally{await browser.close();server.close()}

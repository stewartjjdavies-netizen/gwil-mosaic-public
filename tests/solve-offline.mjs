// Solves a cube after the connection has gone. Run: node tests/solve-offline.mjs
// With a folder, it solves from those files instead, as the Android app does: node tests/solve-offline.mjs android/app/src/main/assets/game
import {choose,leaveEntry,pressIn,typeIn} from './enter-kit.mjs';
import {replay,solved} from '../two/model.mjs';import {solved as whole,apply} from '../pyraminx/model.mjs';
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile,mkdtemp,cp,rm} from 'node:fs/promises';import {execFileSync} from 'node:child_process';import {tmpdir} from 'node:os';import {join,resolve} from 'node:path';import {fileURLToPath} from 'node:url';import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright'),here=fileURLToPath(new URL('../',import.meta.url)),app=process.argv[2]&&resolve(process.argv[2]);
let root=app;
if(!app){ // A copy, prepared as it will be for release, so the real sw.js isn't touched.
 root=await mkdtemp(join(tmpdir(),'cube-'));
 for(const f of ['index.html','library.js','scramble-names.js','scramble-share.js','solve-log.js','my-times.js','history/attempts.mjs','quest.js','palette.js','learn.js','cube-check.js','solve.js','enter.js','shortest.js','face-scan.js','tracker.js','corner.js','race.js','coach.js','wca-speed-catalogue.js','cube-art.mjs','solver','two','home-dynamic','games','pyraminx','sw.js','offline_release.py','studio.webmanifest','quest-180.png','quest-192.png','quest-512.png','quest-maskable.png'])await cp(join(here,f),join(root,f),{recursive:true});
 execFileSync('python3',['-B',join(root,'offline_release.py'),'--prepare'])
}
const missing=[],server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1)||'index.html';try{if(n.includes('..'))throw 0;const b=await readFile(join(root,n));s.setHeader('Content-Type',{html:'text/html',js:'text/javascript',mjs:'text/javascript',wasm:'application/wasm',css:'text/css',svg:'image/svg+xml',json:'application/json'}[n.split('.').pop()]||'application/octet-stream');s.end(b)}catch{missing.push(n);s.statusCode=404;s.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
// Playwright's waitForFunction takes a promise as a yes, whatever it turns out to be. This waits for the answer.
const until=async(p,f,arg)=>{for(let k=0;;k++){if(await p.evaluate(f,arg))return;assert(k<150,'waited too long for '+f);await p.waitForTimeout(100)}};
const browser=await chromium.launch(),page=await browser.newPage(),errors=[];page.setDefaultTimeout(20000);page.on('pageerror',e=>errors.push(e.message));
await page.addInitScript(app=>{localStorage.setItem('cubeQuest.firstMosaic.v1','1');if(app)window.CubeAndroid={voices:()=>'[]',share(){},save(){},speak(){},hush(){}}},!!app);
const url='http://127.0.0.1:'+server.address().port+'/';
// The Solve button, on the new Home or the older one.
const solver=async()=>{await page.waitForSelector('[data-do=realCube],.newHome .ch-door');if(await page.isVisible('.newHome .ch-door')&&!await page.isVisible('.newHome .ch-solve'))await page.click('.newHome [data-door=solve] .ch-doorhead');await page.click('[data-do=realCube],.newHome .ch-solve')};
const solve=async()=>{
 await solver();await page.waitForSelector('.cs-enter [data-action=colours]');await page.waitForTimeout(300);
 const asked=await page.locator('text=30 MB download').count()>0;await page.click('.cs-enter [data-action=colours]');
 await page.waitForSelector('.cs-enter .cs-colours');const c=await page.evaluate(()=>CubeCheck.replay(CubeCheck.solved,"R U2 F' L2 D B' R2 U F".split(' ')));
 await typeIn(page,c);
 await pressIn(page,'yes');await page.waitForSelector('text=Show me the turns');assert.match(await page.textContent('#solveHost'),/9 moves.*shortest possible/);
 await page.click('#dailyLaunch');return asked
};
// The 2×2 and the Pyraminx come from the same offline copy, solvers and all.
const small=async()=>{await solver();await choose(page,'2x2');await pressIn(page,'colours');await typeIn(page,replay(solved,'R U F2'));await pressIn(page,'yes');await page.waitForSelector('text=Show me the turns');assert.match(await page.textContent('#solveHost'),/3 moves.*shortest possible/);await page.click('text=Solve another cube');
 await choose(page,'pyraminx');await pressIn(page,'colours');await typeIn(page,apply(whole,['U',"R'",'b']));await pressIn(page,'yes');await page.waitForSelector('.pyrSteps');assert.equal(await page.locator('.gameTurns li').count(),3);await page.click('#solo [data-do=gameBack]');await choose(page,'3x3');await leaveEntry(page)};
try{
 await page.goto(url);
 if(app){assert.equal(await solve(),false,'the app already has the data');await solver();await page.click('text=Solve another cube');await leaveEntry(page);await small();console.log('ok solves from the files in the app')}
 else{
  await page.evaluate(()=>navigator.serviceWorker.ready.then(()=>0));assert.equal(await solve(),true);await until(page,async()=>(await(await caches.open('gwil-cube-solver')).keys()).length>0);console.log('ok solves online');
  server.closeAllConnections();await new Promise(r=>{server.close(r);server.closeAllConnections()});await page.reload();await small();assert.equal(await solve(),false);console.log('ok solves again with the server gone')
 }
 assert.deepEqual(errors,[]);assert.deepEqual(missing.filter(n=>n!=='favicon.ico'),[])
}finally{await browser.close();server.closeAllConnections();server.close();if(!app)await rm(root,{recursive:true})}

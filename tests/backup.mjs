// Back up on one device and restore on another, with the real Home and every game. What each part joins is in saved.mjs and the games' own tests.
import assert from 'node:assert/strict';
import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),types={html:'text/html',js:'text/javascript',mjs:'text/javascript',json:'application/json',css:'text/css',svg:'image/svg+xml',woff2:'font/woff2',png:'image/png'};
const server=http.createServer(async(q,r)=>{try{const f=decodeURIComponent(new URL(q.url,'http://x').pathname).slice(1)||'index.html',b=await readFile(new URL(f,root));r.writeHead(200,{'content-type':types[f.split('.').pop()]||'application/octet-stream'}).end(b)}catch{r.writeHead(404).end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url='http://127.0.0.1:'+server.address().port+'/',browser=await chromium.launch(),errors=[];
const device=async()=>{const c=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block'}),p=await c.newPage();p.setDefaultTimeout(15000);p.on('pageerror',e=>errors.push(e.message));await p.goto(url);await p.waitForSelector('.newHome .ch-door');return p};
const ids=['blindSpots','chameleon','cubeSlider','memoryCube','plotTwist','unfolded','solveACube','pyraminx'],key=id=>'cubeQuest.game.'+id+'.v1';
const saved=(p,id)=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key(id)),first='#solo .gameRow,#solo [data-act=easy],#solo [data-act=mix]';
const open=async(p,id)=>{await p.evaluate(id=>id==='pyraminx'?cubeHost.go('learn',{puzzle:id}):cubeHost.go(id,{puzzle:'3x3'}),id);await p.waitForSelector(id==='unfolded'?'#solo [data-size="3"]':first)};
const leave=async p=>{const away=()=>p.evaluate(()=>{const s=document.querySelector('#solo'),b=s.hidden?null:s.querySelector('[data-do=gameBack]');b?.click();return !b});for(let k=0;k<6&&!await away();k++)await p.waitForTimeout(150);await p.waitForSelector('.newHome .ch-door')};
// The way a person gets there: the menu, Settings, then Backup and restore.
const box=async p=>{await p.evaluate(()=>cubeHost.go('settings'));await p.click('#openBackup');await p.waitForSelector('#backupBox[open]')};
const restore=async(p,file)=>{await p.setInputFiles('#backupFile',{name:'b.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(file))});await p.waitForSelector('#confirmBox[open]');await p.click('#ok');await p.waitForFunction(()=>/^Restored/.test(document.querySelector('#backupNote').textContent))};
// Memory Cube's time to look runs out while this is going on, as it should, so what it's showing is left out.
const same=(id,v)=>{if(id!=='memoryCube')return v;const {phase,observedAt,...rest}=v;return rest};
try{
 const a=await device();
 for(const id of ids){await open(a,id);if(id!=='unfolded')await a.click(first);if(id==='solveACube'){await a.click('.gamePage:has(.ownPick) [data-act=begin]');await a.waitForSelector('.gameUsed');await a.keyboard.press('u')}await a.waitForTimeout(300);await leave(a)}
 await box(a);const [d]=await Promise.all([a.waitForEvent('download'),a.click('#backup')]),file=JSON.parse(await readFile(await d.path(),'utf8'));
 assert.match(d.suggestedFilename(),/^Cube-Solve-Play-backup-.*\.json$/);assert.deepEqual(Object.keys(file.games).sort(),[...ids].sort());
 console.log('ok   all eight games are in the file');
 const b=await device(),want=ids.map(id=>same(id,file.games[id])),now=()=>Promise.all(ids.map(async id=>same(id,await saved(b,id))));
 await box(b);await restore(b,file);assert.deepEqual(await now(),want);await restore(b,file);assert.deepEqual(await now(),want,'twice is the same as once');
 console.log('ok   they come back on another device just as they were left, once or twice');
 await b.click('#backupBox [data-close]');await b.click('#settings [data-close]');
 for(const id of ids){await open(b,id);assert(await b.evaluate(()=>/Carry on|Continue|Resume|Unfinished/.test(document.querySelector('#solo').innerText))||id==='unfolded',id+' offers to carry on');await leave(b);assert(await saved(b,id),id)}
 console.log('ok   and each one offers to carry on');
 assert.deepEqual(errors,[]);console.log('3 passed')
}catch(e){console.log('FAIL '+e.stack.split('\n').slice(0,14).join('\n'));process.exitCode=1}
await browser.close();server.close();

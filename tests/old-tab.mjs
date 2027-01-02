// A game left open in an old tab mustn't put back an earlier position, or undo a backup, when it's closed. Run: node tests/old-tab.mjs. ONLY=<puzzle> or PART=1/3 runs some of it.
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),types={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',json:'application/json',svg:'image/svg+xml',woff2:'font/woff2',wasm:'application/wasm'};
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1);try{if(n.includes('..'))throw 0;const b=await readFile(new URL(n,root));s.writeHead(200,{'content-type':types[n.split('.').pop()]||'text/plain'});s.end(b)}catch{s.writeHead(404);s.end()}}).listen(0);
await new Promise(r=>server.once('listening',r));const browser=await chromium.launch(),url='http://127.0.0.1:'+server.address().port+'/index.html';
// What to press to get a game going, and two turns to make in it each time.
const keys=['plotTwist','chameleon','blindSpots'],list=['3x3','2x2','pyraminx'].flatMap(z=>['plotTwist','chameleon','cubeSlider','blindSpots','parFiveSolve'].map(id=>[id,z]));
const tab=async(c,id,z)=>{const p=await c.newPage();p.setDefaultTimeout(9000);await p.goto(url);await p.waitForSelector('.newHome .ch-door');if(!await p.evaluate(([i,z])=>cubeHost.can(i,z),[id,z]))return null;await p.evaluate(([i,z])=>cubeHost.go(i,{puzzle:z}),[id,z]);await p.waitForSelector('.gamePage [data-act]');return p};
const begin=async p=>{for(let i=0;i<3&&!await p.locator('.gamePage [data-turn], .gamePage [role=grid], .gamePage .csBoard, .gamePage .ts-board').count();i++){await p.evaluate(()=>{[...document.querySelectorAll('.gamePage .pill:not(:disabled),.gamePage [data-act]:not(:disabled)')].find(e=>e.offsetParent&&!/back/.test(e.dataset.act||''))?.click()});await p.waitForTimeout(250)}};
const turn=async(p,z,m)=>{if(z==='pyraminx')await p.locator('[data-turn="'+m.toUpperCase()+'"]').first().click();else await p.keyboard.press(m);await p.waitForTimeout(260)},back=async p=>{await p.click('[data-do=gameBack]');await p.waitForTimeout(150)};
let bad=0,ran=0;const part=(process.env.PART||'1/1').split('/');
for(const [n,[id,z]] of list.entries()){
 if(process.env.ONLY&&process.env.ONLY!==z||n%+part[1]!==part[0]-1)continue;const c=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block',reducedMotion:'reduce'});await c.addInitScript(()=>localStorage.setItem('cubeQuest.firstMosaic.v1','1'));
 // The Pyraminx's slider is a game of its own, with triangles to tap.
 const triangles=id==='cubeSlider'&&z==='pyraminx',key='cubeQuest.game.'+(triangles?'triangleSlider':id)+(z==='3x3'?'':'.'+z)+'.v1';
 const slide=async(p,ways)=>{for(const k of ways){if(triangles)await p.locator('.gamePage [data-act^=slide]:not([disabled])').first().click();else await p.keyboard.press(k);if(triangles)await p.waitForTimeout(60)}};
 try{
  if(z==='3x3'&&id==='parFiveSolve'){await c.close();continue}const first=await tab(c,id,z);if(!first){await c.close();continue}const order=v=>Array.isArray(v)?v.map(order):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,order(v[k])])):v,read=async()=>JSON.stringify(order(JSON.parse(await first.evaluate(k=>localStorage[k]||'null',key))));ran++;
  const empty=await tab(c,id,z);if(id!=='cubeSlider'){await begin(first);await turn(first,z,'r')}else{await begin(first);await slide(first,['ArrowLeft','ArrowUp','ArrowRight','ArrowDown'])}await back(first);const one=await read();assert.notEqual(one,'null','something is saved');
  // One that was opened before any of it, closed both ways.
  await empty.evaluate(()=>{dispatchEvent(new Event('pagehide'))});await back(empty);assert.equal(await read(),one,'an empty page');
  // One that has the game as it was.
  const old=await tab(c,id,z);await begin(old);const later=await tab(c,id,z);await begin(later);
  if(id==='cubeSlider')await slide(later,['ArrowRight','ArrowDown','ArrowLeft']);else{await turn(later,z,'u');await turn(later,z,'r')}await back(later);const two=await read();assert.notEqual(two,one,'the game went on');
  await old.evaluate(()=>{dispatchEvent(new Event('pagehide'))});const at=await read();assert.equal(at,two,'an older position');
  // Carrying on in the old one is different: that's the one in hand, so its turns are kept. The newer games say it's changed instead, and keep what's there.
  const changed=()=>old.locator('.gamePage :text-matches("another (tab|window)","i")').count();
  if(keys.includes(id)){if(!await changed())await turn(old,z,'l');if(await changed())assert.equal(await read(),two);else{await back(old);assert.notEqual(await read(),two,'turns made here are saved')}}
  console.log('ok   '+id+' '+z)
 }catch(e){bad++;console.log('FAIL '+id+' '+z+'\n'+(e.stack||e).toString().slice(0,700))}await c.close()
}
assert(ran,'nothing ran');await browser.close();server.close();process.exit(bad?1:0);

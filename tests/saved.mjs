// Checks that saved work survives backups, two tabs, damaged data and size changes. Run: node tests/saved.mjs
// Needs Playwright with Chromium. All data here is invented.
import {createRequire} from 'node:module';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {isDeepStrictEqual} from 'node:util';
const {chromium}=createRequire(import.meta.url)('playwright');
const root=new URL('../',import.meta.url),types={html:'text/html',js:'text/javascript',webmanifest:'application/json',png:'image/png'};
const server=createServer(async(q,s)=>{
 const name=new URL(q.url,'http://x').pathname.slice(1)||'index.html';
 try{if(name.includes('..'))throw 0;const body=await readFile(new URL(name,root));s.setHeader('Content-Type',types[name.split('.').pop()]||'text/plain');s.end(body)}
 catch{s.statusCode=404;s.end()}
}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));
const url='http://127.0.0.1:'+server.address().port+'/',single='studio3.single.v1',runs='studio3.pictureRuns.v1',faces=single+'.drawingResults';
const day=Math.floor(Date.now()/86400000),browser=await chromium.launch();
// Each player is a separate browser profile. Extra tabs share its storage.
async function player(errors,seed={},oldScript=false){
 const context=await browser.newContext({viewport:{width:390,height:844},locale:'en-GB',timezoneId:'UTC',serviceWorkers:'block',reducedMotion:'reduce'});
 context.setDefaultTimeout(8000);
 // After an update a player can briefly have the new page with the previous game script.
 if(oldScript)await context.route('**/quest.js',async q=>q.fulfill({contentType:'text/javascript',body:(await readFile(new URL('quest.js',root),'utf8')).replace('window.savedProgress=','window.missingProgress=')}));
 await context.addInitScript(seed=>{
  addEventListener('storage',e=>{if(window.holdStorage)e.stopImmediatePropagation()},true);
  if(localStorage.getItem('cubeQuest.firstMosaic.v1'))return;
  localStorage.setItem('cubeQuest.firstMosaic.v1','1');
  for(const [k,v] of Object.entries(seed))localStorage.setItem(k,typeof v==='string'?v:JSON.stringify(v))
 },seed);
 const tab=async()=>{
  const page=await context.newPage(),messages=[];
  page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>{errors.push('system pop-up: '+d.message());d.accept()});
  // Read and close anything the game says.
  await page.exposeFunction('told',m=>messages.push(m));await page.addInitScript(()=>setInterval(()=>{const d=document.querySelector('#confirmBox');if(d?.open&&d.querySelector('[data-close]').hidden){told(document.querySelector('#confirmTitle').textContent);document.querySelector('#ok').click()}},20));
  await page.goto(url);await page.waitForTimeout(300);
  const t={page,messages,
   // The picture sizes and Par Five Scramble are one step in from the home screen.
   tap:async s=>{if(/^#(miniSize|small|large|soloLaunch)$/.test(s)){await page.evaluate(s=>document.querySelector(s).click(),s);return page.waitForTimeout(80)}const step=/daily\d/.test(s)?'dailyFive':'';if(step)await page.evaluate(d=>{const b=document.querySelector(`[data-do=${d}]`);if(b?.checkVisibility())b.click()},step);assert(await page.evaluate(s=>{const e=[...document.querySelectorAll(s)].find(e=>e.checkVisibility());e?.click();return !!e},s),'missing '+s);await page.waitForTimeout(80)},
   saved:k=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),k),raw:k=>page.evaluate(k=>localStorage.getItem(k),k),
   async solve(face,move){await page.evaluate(s=>faceEditor.open(s),face);await t.tap('[data-do=tryDrawing]');await t.tap(`[data-do=${move}]`);await page.waitForTimeout(150);assert.match(await page.innerText('#solo'),/Matched!/)},
   async picture(count){
    await t.tap('#miniSize');const r=await page.locator('#grid').boundingBox();
    for(let k=0;k<count;k++){
     await page.mouse.click(r.x+r.width*(k%3+.5)/3,r.y+r.height*(Math.floor(k/3)+.5)/3);await page.waitForTimeout(120);
     // A plain cube turns to its colour and goes back by itself.
     if(await page.evaluate(()=>!!document.querySelector('#tileChallenge .turnDone')))await page.waitForFunction(()=>!document.querySelector('#tileChallenge').open);
     if(await page.evaluate(()=>document.querySelector('#tileChallenge').open)){await t.tap('#tileChallenge [data-do=physical]');
      // The last cube returns to the board by itself and celebrates.
      if(await page.evaluate(()=>document.querySelector('#tileChallenge').open))await t.tap('#tileChallenge [data-do=picture]')}
     if(await page.evaluate(()=>!!document.querySelector('#pictureJump')))await page.waitForFunction(()=>document.querySelector('#pictureResults').open);
     if(await page.evaluate(()=>document.querySelector('#pictureResults').open))await t.tap('#pictureResults [data-view=close]')
    }},
   async backup(){await page.evaluate(()=>document.querySelector('#backupBox').open||document.querySelector('#openBackup').click());const [d]=await Promise.all([page.waitForEvent('download'),page.evaluate(()=>document.querySelector('#backup').click())]);return JSON.parse(await readFile(await d.path(),'utf8'))},
   async restore(file){await page.evaluate(()=>document.querySelector('#backupBox').open||document.querySelector('#openBackup').click());await page.setInputFiles('#backupFile',{name:'b.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(file))});await page.waitForTimeout(300);
    const asked=await page.evaluate(()=>document.querySelector('#confirmBox').open&&document.querySelector('#confirmTitle').textContent);if(asked)await t.tap('#ok');await page.waitForTimeout(200);return asked||page.innerText('#backupNote')},
   async stroke(row=0){await t.tap('#workModes button:nth-child(2)');const r=await page.locator('#grid').boundingBox();await page.mouse.move(r.x+20,r.y+20+row*30);await page.mouse.down();await page.mouse.move(r.x+r.width-20,r.y+20+row*30,{steps:5});await page.mouse.up()},
   choose:name=>page.evaluate(n=>{selectPicture(n);if(document.querySelector('#ask').open)document.querySelector('#yes').click()},name),
   board:()=>page.evaluate(()=>pixels),art:name=>page.evaluate(n=>design(n),name)};
  return t
 };
 return {tab,close:()=>context.close()}
}
const u='RRRGGGGGG',d='GGGGGGOOO',empty9='W'.repeat(81),done=(ms,moves,help=false)=>({ms,moves,help});
const tests={
 'timed physical practice saves only a confirmed tap in each language':async start=>{
  for(const lang of ['en','cy','zh-Hans','ja','es']){
   const a=await (await start()).tab(),p=a.page;
   if(lang!=='en')await p.evaluate(l=>document.querySelector('#language button[lang="'+l+'"]').click(),lang);
   await p.evaluate(s=>faceEditor.open(s),d);await a.tap('[data-do=faceTimer]');
   await p.waitForSelector('#soloTime');await a.tap('[data-do=side0]');
   const before=await a.raw(faces),records=(await a.saved(single)).records;
   await a.tap('[data-do=physical]');
   assert.deepEqual((await a.saved(single)).records,records);assert.equal(await a.raw(faces),before);
   if(lang!=='en')assert.doesNotMatch(await p.innerText('#solo'),/Confirm finish|Finish this attempt|If you go back/);
   const first=await p.innerText('#solo .clock');
   await p.waitForTimeout(350);await a.tap('[data-do=continueSolve]');
   assert.match(await p.innerText('.solveTrack'),/1/);
   await a.tap('[data-do=physical]');
   const held=await p.innerText('#solo .clock');assert(held>first);
   await p.waitForTimeout(350);await a.tap('[data-do=confirmFinish]');
   const ms=(await a.saved(single)).records[11].ms;
   assert.equal(await p.evaluate(ms=>fmt(ms),ms),held);
   assert.notEqual(await a.raw(faces),before)
  }},
 'a backup restores cube-by-cube progress and the latest single-cube results':async start=>{
  const a=await (await start()).tab();await a.solve(u,'side2');await a.picture(9);
  const made=Object.values(await a.saved(runs))[0];assert.equal(made.filter(v=>v?.ms>=0).length,9);
  const file=await a.backup(),b=await (await start()).tab();await b.restore(file);
  assert.deepEqual(Object.values(await b.saved(runs)||{})[0],made);
  assert.deepEqual((await b.saved(faces)||[]).map(r=>r.pattern),[u]);assert.equal((await b.saved(single)).records[1].moves,1);
  await b.page.evaluate(()=>document.querySelector('#backupBox').close());await b.tap('#miniSize');assert.match(await b.page.innerText('#pictureRun'),/9\/9/)},
 'restoring keeps the better result for each cube and never mixes two solves':async start=>{
  const mine=[done(5000,3),done(9000,5),done(4000,6),null,done(7000,null),done(100,1)];
  const theirs=[done(6000,4),done(8000,4,true),done(9000,2),done(3000,2),done(6000,3),{help:true}];
  const file={format:'MosaicStudio',version:1,designs:[],pictures:{[empty9]:[...theirs,null,null,null]}};
  const a=await (await start({[runs]:{[empty9]:mine}})).tab();const asked=await a.restore(file);
  assert.equal(asked,'Restore this backup?');
  assert.deepEqual((await a.saved(runs))[empty9],[mine[0],theirs[1],mine[2],theirs[3],mine[4],mine[5],null,null,null])},
 'a backup from an earlier version still restores':async start=>{
  const file={format:'MosaicStudio',version:1,designs:[{name:'Old one',code:'R'.repeat(80)+'B',time:1700000000000}],single:{records:{1:{moves:1}},drawing:u}};
  const a=await (await start({[runs]:{[empty9]:[done(50,1)]}})).tab();assert.equal(await a.restore(file),'Restore this backup?');
  assert.equal((await a.saved('public445-shelf-v1')).length,1);assert.deepEqual((await a.saved(single)).records,{1:{moves:1}});assert.deepEqual((await a.saved(runs))[empty9],[done(50,1)])},
 'the games, the coach and a cube in Learn move to another device, and nothing started there is lost':async start=>{
  const none=[0,0],solve=n=>({facing:[n,0],bend:none,finish:none,daisy:true,paired:false,twisted:false}),run=(level,path)=>({level,path,ms:9000,turns:[{turns:['U'],cost:1}]}),
   solves='cubeQuest.game.solveACube.v1',pyr='cubeQuest.game.pyraminx.v1',coach='cubeQuest.coach.v1',own='cubeQuest.teach.v1',small='cubeQuest.teach.2x2.v1',
   lesson=(puzzle,name)=>({version:1,puzzle,led:false,name,cube:'x',skill:'corner',start:'WRGOBY'.replace(/./g,c=>c.repeat(9)),turns:['R'],skips:[],begun:true}),
   old={[solves]:{version:1,run:run('hard',['R','U']),done:{easy:{n:5,ms:60000},hard:{n:1}},used:{easy:[1,2]}},[pyr]:{version:1,draft:'?'.repeat(36),at:0,game:{mix:['U','R'],turns:['L'],ms:5000,count:1}},
    [coach]:{version:1,solves:[solve(1),solve(2),solve(1)],told:'facing',said:{facing:'yes',bend:'no'}},[own]:lesson('3x3','Old'),[small]:lesson('2x2','Small')};
  const a=await (await start(old)).tab(),file=await a.backup();assert.deepEqual(Object.keys(file.games).sort(),['pyraminx','solveACube']);assert.deepEqual(Object.keys(file.teach).sort(),['2x2','3x3']);
  // An empty device gets the lot, and the same again changes nothing.
  const b=await (await start()).tab(),now=()=>Promise.all(Object.keys(old).map(k=>b.saved(k)));assert.equal(await b.restore(file),'Restore this backup?');const first=await now();
  assert.deepEqual(first[0].run,old[solves].run);assert.deepEqual(first[0].done,old[solves].done);assert.deepEqual(first[1].game,old[pyr].game);assert.deepEqual(first[2],old[coach]);assert.equal(first[3].name,'Old');assert.equal(first[4].name,'Small');
  assert.match(await b.page.innerText('#backupNote'),/^Restored\./);await b.page.evaluate(()=>document.querySelector('#backupBox').close());await b.restore(file);assert.deepEqual(await now(),first);
  assert(await b.page.evaluate(()=>{cubeHost.go('solveACube',{puzzle:'3x3'});return /Unfinished/.test(document.querySelector('#solo').innerText)}),'and the game can be carried on');
  // One that's been used keeps what was started there, and the best of both.
  const here={[solves]:{version:1,run:run('easy',['F']),done:{easy:{n:2,ms:50000},medium:{n:4}},used:{easy:[2,3]}},[coach]:{version:1,solves:[solve(0)],told:'',said:{facing:'no',gold:'yes'}},[own]:lesson('3x3','Here'),[small]:lesson('2x2','')};here[small].skill='';
  const c=await (await start(here)).tab();await c.restore(file);const s=await c.saved(solves);
  assert.equal(s.run.level,'easy');assert.deepEqual(s.done,{easy:{n:5,ms:50000},medium:{n:4},hard:{n:1}});assert.deepEqual(s.used.easy.sort(),[1,2,3]);
  const n=await c.saved(coach);assert.equal(n.solves.length,3);assert.deepEqual(n.said,{facing:'no',bend:'no',gold:'yes'});assert.equal((await c.saved(own)).name,'Here');assert.equal((await c.saved(small)).name,'Small','a finished one makes room');
  // A file with parts that are wrong brings the rest, and one that isn't a backup changes nothing.
  const d=await (await start(here)).tab(),base={format:'MosaicStudio',version:1,designs:[]};await d.restore({...base,games:{solveACube:{version:9},pyraminx:'x',nonsense:{version:1},constructor:{a:1}},coach:{coach:{version:1,solves:'x'}},teach:{'3x3':{version:1},'2x2':file.teach['2x2']}});
  assert.deepEqual((await d.saved(solves)).run,here[solves].run);assert.equal(await d.raw(pyr),null);assert.equal((await d.saved(coach)).said.gold,'yes');assert.equal((await d.saved(small)).name,'Small');assert.equal(await d.raw('cubeQuest.game.nonsense.v1'),null);
  await d.page.evaluate(()=>document.querySelector('#backupBox').close());const was=await d.raw(solves);assert.match(await d.restore({...base,games:[file.games.solveACube]}),/Could not read this backup/);assert.equal(await d.raw(solves),was)},
 'a setting changed in one tab leaves the ones changed in another':async start=>{
  const key='studio2.settings',p=await start({[key]:{resetFace:8,later:'kept'}}),a=await p.tab(),b=await p.tab(),press=(t,s)=>t.page.evaluate(s=>document.querySelector(s).click(),s),
   // The browser can take a few milliseconds to pass a change on to another tab. The tab that made it has it at once.
   both=async want=>{for(let n=0;n<100&&!isDeepStrictEqual(await a.saved(key),want);n++)await a.page.waitForTimeout(10);assert.deepEqual(await a.saved(key),want);assert.deepEqual(await b.saved(key),want)};
  await press(b,'#language button[lang="cy"]');await press(a,'#marks');await both({resetFace:8,later:'kept',lang:'cy',cy:true,marks:true});
  await press(b,'#night');await press(a,'#simple');await both({resetFace:8,later:'kept',lang:'cy',cy:true,marks:true,night:true,simple:true});
  await press(a,'#marks');await press(b,'#language button[lang="en"]');await both({resetFace:8,later:'kept',lang:'en',cy:false,marks:false,night:true,simple:true});
  // They're all there when it's opened again, and one that can't be read is started afresh.
  const c=await p.tab();assert.deepEqual(await c.page.evaluate(()=>['night','marks','simple'].map(k=>document.querySelector('#'+k).getAttribute('aria-pressed'))),['true','false','true']);
  for(const bad of ['nonsense','[1]','null','3']){const d=await (await start({[key]:bad})).tab();await press(d,'#marks');assert.equal((await d.saved(key)).marks,true,bad)}},
 'new sticker colours leave the other settings, and the other settings leave them':async start=>{
  const key='studio2.settings',press=(t,s)=>t.page.evaluate(s=>document.querySelector(s).click(),s),colours=async t=>{await press(t,'#openPalette');await t.page.evaluate(()=>{document.querySelector('#slotsSix').children[5].click();document.querySelector('#samplesSix').lastElementChild.click();if(document.querySelector('#applySix').disabled)throw Error('not allowed');document.querySelector('#applySix').click()})};
  const p=await start({[key]:{later:'kept'}}),a=await p.tab(),b=await p.tab();await press(b,'#language button[lang="cy"]');await press(b,'#marks');await colours(a);
  const {palette,...rest}=await a.saved(key);assert.equal(palette.length,6);assert.deepEqual(rest,{later:'kept',lang:'cy',cy:true,marks:true});
  // The other way round, and it's all there when it's opened again.
  await press(b,'#simple');assert.deepEqual(await a.saved(key),{palette,...rest,simple:true});const c=await p.tab();assert.equal(await c.page.evaluate(()=>prefs.lang+prefs.marks+prefs.simple+JSON.stringify(Object.values(col))),'cytruetrue'+JSON.stringify(palette));
  // If there's no room it says so, as before.
  await c.page.evaluate(()=>{const set=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k==='studio2.settings')throw Error('full');set.call(this,k,v)}});const was=await c.raw(key),said=await c.page.innerText('#status');await press(c,'#openPalette');await press(c,'#resetSix');await press(c,'#applySix');assert.equal(await c.raw(key),was);assert.notEqual(await c.page.evaluate(()=>document.querySelector('#status').textContent),said)},
 'what’s been said about the quicker ways goes in a backup too':async start=>{
  const key='cubeQuest.coach.ways.v1',file=await (await (await start({[key]:{version:1,said:{ortega:'no','last-edges':'yes','last-layer':'no'}}})).tab()).backup();assert.deepEqual(file.coach,{ways:{version:1,said:{ortega:'no','last-edges':'yes','last-layer':'no'}}});
  const b=await (await start()).tab();await b.restore(file);assert.deepEqual(await b.saved(key),file.coach.ways);
  // What's been said here stays, and a part that's wrong changes nothing.
  const c=await (await start({[key]:{version:1,said:{ortega:'yes'}}})).tab();await c.restore(file);assert.deepEqual((await c.saved(key)).said,{ortega:'yes','last-edges':'yes','last-layer':'no'});
  const d=await (await start({[key]:{version:1,said:{ortega:'yes'}}})).tab();await d.restore({format:'MosaicStudio',version:1,designs:[],coach:{ways:{version:1,said:{ortega:'maybe',other:'no'}}}});assert.deepEqual((await d.saved(key)).said,{ortega:'yes'})},
 'backup and restore is in Settings, in every language, and a game that’s open is put away first':async start=>{
  const a=await (await start()).tab(),p=a.page;await p.evaluate(()=>openLibrary());assert.equal(await p.locator('#libraryBox #backup,#libraryBox #restore').count(),0);await p.evaluate(()=>document.querySelector('#libraryBox').close());
  const said=new Set();for(const lang of ['en','cy','zh-Hans','ja','es']){await p.evaluate(l=>document.querySelector('#language button[lang="'+l+'"]').click(),lang);await p.evaluate(()=>document.querySelector('#settings').showModal());await p.click('#openBackup');
   await a.restore({format:'MosaicStudio',version:1,designs:[]});const text=await p.innerText('#backupBox');assert(!said.has(text));said.add(text);if(lang!=='en')assert.doesNotMatch(text,/Back|Restore|There|Saved/,lang);assert(await p.evaluate(()=>{const d=document.querySelector('#backupBox');return d.scrollWidth<=d.clientWidth}));
   await p.click('#backupBox [data-close]');await p.evaluate(()=>document.querySelector('#settings').close())}
  await p.evaluate(()=>document.querySelector('#language button[lang=en]').click());await p.evaluate(()=>cubeHost.go('solveACube',{puzzle:'3x3'}));await p.click('[data-act=easy]');await p.click('[data-act=begin]');await p.waitForSelector('#solo .solveArena');await p.waitForTimeout(500);await p.keyboard.press('r');await p.waitForFunction(()=>/Moves\s+1/.test(document.querySelector('.gameUsed').innerText));
  await a.restore({format:'MosaicStudio',version:1,designs:[],games:{solveACube:{version:1,run:null,done:{hard:{n:7}},used:{}}}});const s=await a.saved('cubeQuest.game.solveACube.v1');assert.equal(s.run.level,'easy');assert.deepEqual(s.done,{hard:{n:7}});
  await p.evaluate(()=>document.querySelector('#backupBox').close());await p.evaluate(()=>cubeHost.go('solveACube',{puzzle:'3x3'}));assert.match(await p.innerText('#solo'),/Unfinished[^]*Easy[^]*Solved 7/)},
 'when there’s no room for any one part it says so, and the same file finishes the job later':async start=>{
  const day=Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5),week=Object.fromEntries([0,1,2,3].map(k=>[day-k,[4000,0,0,0,0]]));
  const file={format:'MosaicStudio',version:1,designs:[],games:{solveACube:{version:1,run:null,done:{easy:{n:3}},used:{}}},journal:{sizes:{18:{fav:['Fox'],recent:[]}}},single:{records:{1:{moves:1}},drawing:u,official:week}};
  const parts={'cubeQuest.game.solveACube.v1':v=>v.done.easy.n===3,'studio2.journal':v=>v.sizes[18].fav.includes('Fox'),[single]:v=>v.records[1].moves===1&&Object.keys(week).every(d=>v.official[d]?.[0]===4000)};
  for(const k of Object.keys(parts)){
   const a=await (await start()).tab();await a.page.evaluate(k=>{const set=Storage.prototype.setItem;window.full=true;Storage.prototype.setItem=function(n,v){if(window.full&&n===k)throw Error('full');return set.call(this,n,v)}},k);
   await a.restore(file);assert.match(await a.page.innerText('#backupNote'),/couldn’t be saved/,k);const was=await a.saved(k);assert(!was||!parts[k]({sizes:{18:{fav:[]}},records:{1:{}},official:{},done:{easy:{}},...was}),k+' isn’t there yet');
   for(const [other,right] of Object.entries(parts))if(other!==k)assert(right(await a.saved(other)),other+' is saved even though '+k+' isn’t');
   // Closing the game in between loses nothing that the file can't bring back.
   await a.page.reload();await a.page.waitForFunction(()=>window.savedProgress&&window.openLibrary!==undefined);await a.restore(file);assert.match(await a.page.innerText('#backupNote'),/^Restored\./,k);for(const [k,right] of Object.entries(parts))assert(right(await a.saved(k)),k)
  }},
 'damaged progress in a backup is refused and nothing changes':async start=>{
  const a=await (await start({[runs]:{[empty9]:[done(50,1)]}})).tab(),base={format:'MosaicStudio',version:1,designs:[]};
  for(const bad of [{pictures:[]},{pictures:{nonsense:[done(1,1)]}},{pictures:{[empty9]:[done(-5,1)]}},{pictures:{[empty9]:Array(10).fill(done(5,1))}},{faceResults:[{pattern:u,ms:'x'}]},{faceResults:{}}]){
   assert.match(await a.restore({...base,...bad}),/Could not read this backup/,JSON.stringify(bad).slice(0,60));await a.page.evaluate(()=>document.querySelector('#backupBox').close())}
  assert.deepEqual((await a.saved(runs))[empty9],[done(50,1)])},
 'records set in two tabs are both kept':async start=>{
  const p=await start(),a=await p.tab(),b=await p.tab();await a.page.evaluate(()=>{window.holdStorage=true});
  await b.solve(d,'side3');await a.solve(u,'side2');
  assert.deepEqual((await a.saved(single)).records,{1:{moves:1},11:{moves:1}});assert.deepEqual((await a.saved(faces)).map(r=>r.pattern).sort(),[d,u].sort())},
 'starting a Daily level in an older tab keeps new records':async start=>{
  const p=await start(),a=await p.tab(),b=await p.tab();await a.page.evaluate(()=>{window.holdStorage=true});
  await b.solve(d,'side3');await a.tap('[data-do=daily0]');await a.tap('#ok');
  const s=await a.saved(single);assert.deepEqual(s.records,{11:{moves:1}});assert(s.official[day][0])},
 'a result that could not be saved is kept and written next time':async start=>{
  const p=await start(),a=await p.tab(),b=await p.tab();
  await a.page.evaluate(()=>{window.holdStorage=true;const real=Storage.prototype.setItem;window.fix=()=>{Storage.prototype.setItem=real};Storage.prototype.setItem=()=>{throw Error('full')}});
  await a.solve(u,'side2');assert(a.messages.some(m=>/Time not saved/.test(m)));await b.solve(d,'side3');
  await a.page.evaluate(()=>window.fix());await a.solve('GGYGGYGGY','side0');
  assert.deepEqual(Object.keys((await a.saved(single)).records),['1','8','11']);assert.equal((await a.saved(faces)).length>=2,true)},
 'cleared records stay cleared when another tab saves':async start=>{
  const p=await start({[single]:{records:{1:{moves:1},5:{ms:900,moves:2}},drawing:u,rotatingDaily:true}}),a=await p.tab(),b=await p.tab();await a.page.evaluate(()=>{window.holdStorage=true});
  await b.page.evaluate(()=>document.querySelector('#myScores').click());await b.tap('#scoreHub [data-do=single]');await b.tap('#scoreHub [data-do=clear]');await b.tap('#ok');assert.deepEqual((await b.saved(single)).records,{});
  await a.solve(d,'side3');assert.deepEqual((await a.saved(single)).records,{11:{moves:1}})},
 'a clear that could not be saved is undone and never erases later records':async start=>{
  const p=await start({[single]:{records:{1:{moves:1}},drawing:u,rotatingDaily:true}}),a=await p.tab(),b=await p.tab();
  await a.page.evaluate(()=>{window.holdStorage=true;const real=Storage.prototype.setItem;window.fix=()=>{Storage.prototype.setItem=real};Storage.prototype.setItem=()=>{throw Error('full')}});
  await a.page.evaluate(()=>document.querySelector('#myScores').click());await a.tap('#scoreHub [data-do=single]');await a.tap('#scoreHub [data-do=clear]');await a.tap('#ok');
  await a.page.waitForTimeout(200);assert(a.messages.some(m=>/Check storage/.test(m)));assert.deepEqual((await a.saved(single)).records,{1:{moves:1}});
  await b.solve(d,'side3');await a.page.evaluate(()=>{window.fix();document.querySelector('#scoreHub').close()});
  await a.tap('[data-do=daily0]');await a.tap('#ok');
  assert.deepEqual((await a.saved(single)).records,{1:{moves:1},11:{moves:1}});
  // A fresh, deliberate clear still works.
  await b.page.evaluate(()=>document.querySelector('#myScores').click());await b.tap('#scoreHub [data-do=single]');await b.tap('#scoreHub [data-do=clear]');await b.tap('#ok');
  assert.deepEqual((await b.saved(single)).records,{})},
 'an older tab keeps a newer single-cube drawing':async start=>{
  const p=await start(),a=await p.tab(),b=await p.tab();await a.page.evaluate(()=>{window.holdStorage=true});
  await b.solve(d,'side3');assert.equal((await b.saved(single)).drawing,d);await a.tap('[data-do=daily0]');await a.tap('#ok');
  assert.equal((await a.saved(single)).drawing,d);assert.equal((await a.backup()).single.drawing,d);
  await a.page.evaluate(()=>document.querySelector('#backupBox').close());await a.page.evaluate(s=>faceEditor.open(s),'BBBGGGGGG');
  assert.equal((await a.saved(single)).drawing,'BBBGGGGGG')},
 'damaged records do not turn into completions':async start=>{
  const a=await (await start({[single]:{records:{0:[],1:{moves:-3},2:{ms:100},3:{},4:{moves:'x',ms:0},5:null},drawing:u,rotatingDaily:true}})).tab();
  assert.deepEqual((await a.saved(single)).records,{2:{ms:100},3:{}})},
 'the previous game script cannot make or restore an incomplete backup':async start=>{
  const file={format:'MosaicStudio',version:1,designs:[{name:'New one',code:'R'.repeat(80)+'B',time:1700000000000}],single:{records:{1:{moves:1}},drawing:u},pictures:{[empty9]:[done(50,1)]}};
  const a=await (await start({},true)).tab(),before=await a.page.evaluate(()=>JSON.stringify(Object.entries(localStorage).sort()));
  assert.match(await a.restore(file),/An update is not finished/);assert.equal(await a.page.evaluate(()=>JSON.stringify(Object.entries(localStorage).sort())),before);
  let saved=false;a.page.on('download',()=>{saved=true});await a.page.evaluate(()=>{document.querySelector('#backupNote').textContent='';document.querySelector('#backup').click()});await a.page.waitForTimeout(400);
  assert.equal(saved,false);assert.match(await a.page.innerText('#backupNote'),/An update is not finished/);
  for(const lang of ['cy','zh-Hans','ja','es']){await a.page.evaluate(l=>document.querySelector('#language button[lang="'+l+'"]').click(),lang);await a.page.waitForTimeout(100);await a.page.evaluate(()=>document.querySelector('#backup').click());await a.page.waitForTimeout(100);assert.doesNotMatch(await a.page.innerText('#backupNote'),/An update/,lang)}},
 'one damaged value loses only itself, and the player is told once':async start=>{
  const log=[{ms:1000,moves:['R'],physical:false,help:false},null,null,null,null];
  const seed={records:{0:{moves:1},1:{moves:1,ms:900},3:{moves:0,ms:700},9999:{moves:3}},drawing:u,rotatingDaily:true,centreDays:{[day-1]:true},dailyEnd:{day:day-1,reason:'finish'},
   official:{[day-2]:[1000,'broken',0,0,0],[day-1]:[1000,2000,0,0,0]},dailyLog:{[day-1]:log}};
  const p=await start({[single]:seed}),a=await p.tab();await a.page.waitForTimeout(700);
  assert.equal(a.messages.length,1);assert.match(a.messages[0],/couldn’t be read/);
  await a.solve(d,'side3');const s=await a.saved(single);
  assert.deepEqual(s.records[0],{moves:1});assert.deepEqual(s.records[1],{moves:1,ms:900});assert.deepEqual(s.records[3],{ms:700});assert(!s.records[9999]);assert.deepEqual(s.records[11],{moves:1});
  assert.deepEqual(s.official,{[day-2]:[1000,0,0,0,0],[day-1]:[1000,2000,0,0,0]});assert.deepEqual(s.dailyLog[day-1][0].moves,['R']);assert.deepEqual(s.dailyEnd,seed.dailyEnd);
  assert.deepEqual(JSON.parse(await a.raw(single+'.unreadable')),seed);
  const again=await p.tab();await again.page.waitForTimeout(700);assert.equal(again.messages.length,0)},
 'a save that is not readable at all is set aside, not lost':async start=>{
  const a=await (await start({[single]:'{"records":{"1":{"mo'})).tab();await a.solve(d,'side3');
  assert.equal(await a.raw(single+'.unreadable'),'{"records":{"1":{"mo');assert.deepEqual((await a.saved(single)).records,{11:{moves:1}})},
 'a healthy save shows no message':async start=>{
  const a=await (await start({[single]:{records:{1:{moves:1}},drawing:u,rotatingDaily:true}})).tab();await a.page.waitForTimeout(700);
  assert.equal(a.messages.length,0);assert.equal(await a.raw(single+'.unreadable'),null)},
 'changing size keeps a drawing':async start=>{
  const a=await (await start()).tab();await a.tap('#small');await a.stroke();const mine=await a.board();
  await a.tap('#miniSize');await a.choose('Fox');await a.tap('#small');assert.equal(await a.board(),mine);
  await a.tap('#miniSize');assert.equal(await a.board(),await a.art('Fox'));
  await a.page.reload();await a.page.waitForTimeout(300);await a.tap('#small');assert.equal(await a.board(),mine)},
 'changing size keeps a gallery picture the player has painted on':async start=>{
  const a=await (await start()).tab();await a.tap('#small');await a.choose('Tiger');await a.stroke();const mine=await a.board();
  await a.tap('#miniSize');await a.choose('Fox');await a.tap('#small');assert.equal(await a.board(),mine);await a.tap('#miniSize');assert.equal(await a.board(),await a.art('Fox'))},
 'changing size keeps a drawing made in another tab':async start=>{
  const p=await start(),a=await p.tab(),b=await p.tab();await a.tap('#miniSize');await a.choose('Fox');
  await b.tap('#small');await b.stroke();const theirs=await b.board();assert.equal(await b.raw('public445-draft-18'),theirs);
  await a.tap('#small');assert.equal(await a.board(),theirs);assert.equal(await a.raw('public445-draft-18'),theirs);
  await a.tap('#miniSize');assert.equal(await a.board(),await a.art('Fox'))},
 'an older tab on the same size does not write over a newer drawing':async start=>{
  const p=await start(),a=await p.tab(),b=await p.tab();await a.tap('#small');await a.stroke();await b.page.reload();await b.page.waitForTimeout(300);await b.tap('#small');await b.stroke(3);const theirs=await b.board();
  await a.page.evaluate(()=>update());assert.equal(await a.raw('public445-draft-18'),theirs);
  await a.tap('#miniSize');await a.tap('#small');assert.equal(await a.board(),theirs)},
 'painting over a newer drawing from another tab can be undone':async start=>{
  const p=await start(),a=await p.tab(),b=await p.tab();await a.tap('#small');await b.tap('#small');await b.stroke(3);const theirs=await b.board();
  await a.stroke();const mine=await a.board();assert.notEqual(mine,theirs);assert.equal(await a.raw('public445-draft-18'),mine);
  assert.match(await a.page.innerText('#status'),/Undo brings it back/);await a.tap('#undo');assert.equal(await a.board(),theirs);assert.equal(await a.raw('public445-draft-18'),theirs)},
 'a chosen picture still follows to sizes without a drawing':async start=>{
  const a=await (await start()).tab();await a.tap('#miniSize');await a.choose('Fox');
  await a.tap('#small');assert.equal(await a.board(),await a.art('Fox'));await a.choose('Blank');await a.tap('#miniSize');await a.choose('Tiger');await a.tap('#small');assert.equal(await a.board(),await a.art('Tiger'))}
};
let failed=0;const list=Object.entries(tests);
await Promise.all([0,1,2,3].map(async n=>{for(const [i,[name,run]] of list.entries())if(i%4===n){
 const errors=[],open=[];
 try{await run(async (seed,oldScript)=>{const p=await player(errors,seed,oldScript);open.push(p);return p});assert.deepEqual(errors,[]);console.log('ok   '+name)}
 catch(e){failed++;console.log('FAIL '+name+'\n     '+e.message.split('\n').slice(0,8).join('\n     '))}
 for(const p of open)await p.close()
}}));
await browser.close();server.close();
console.log(failed?failed+' failed':list.length+' passed');process.exitCode=failed?1:0;

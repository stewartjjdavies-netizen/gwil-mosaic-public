// My Cube in the real game: scanning with a pretend camera, racing with the real solver, and leaving part way.
// Run: node tests/my-cube.mjs [folder for screenshots]. PART=1/2 and PART=2/2 split it.
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),shots=process.argv[2];
let broken='';
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1);try{if(n.includes('..')||n===broken)throw 0;s.setHeader('Content-Type',{html:'text/html',js:'text/javascript',wasm:'application/wasm'}[n.split('.').pop()]||'application/octet-stream');s.end(await readFile(new URL(n,root)))}catch{s.statusCode=404;s.end()}}).listen(0,'127.0.0.1');await new Promise(r=>server.once('listening',r));
// The drawn cube and pretend camera belong to the scanner's own test.
const camera=(await readFile(new URL('tests/corner-3d.mjs',root),'utf8')).match(/const setup=\(\)=>\{([\s\S]*?)\n\};/)[1],tint=['#ffffff','#1465cf','#db183b','#ffdf21','#18ae64','#ff8314'];
const browser=await chromium.launch({executablePath:process.env.CHROMIUM}),mix="R U F D2 B' L2 R' U2 F",letters={White:'U',Blue:'R',Red:'F',Yellow:'D',Green:'L',Orange:'B'};
const open=async({size=[390,844],lang,cam=true}={})=>{
 const context=await browser.newContext({viewport:{width:size[0],height:size[1]},hasTouch:true,serviceWorkers:'block',deviceScaleFactor:shots?2:1}),page=await context.newPage(),errors=[],asked=[];
 page.setDefaultTimeout(9000);page.on('pageerror',e=>errors.push(e.message));page.on('request',q=>asked.push(new URL(q.url()).pathname.slice(1)));page.on('dialog',d=>d.accept());
 await page.addInitScript(([lang,cam])=>{localStorage.setItem('cubeQuest.firstMosaic.v1','1');if(lang&&!localStorage.getItem('studio2.settings'))localStorage.setItem('studio2.settings',JSON.stringify(lang==='cy'?{cy:true}:{lang:lang==='zh'?'zh-Hans':lang}));if(!cam)Object.defineProperty(Navigator.prototype,'mediaDevices',{configurable:true,value:undefined})},[lang,cam]);
 await page.goto('http://127.0.0.1:'+server.address().port+'/index.html');await page.waitForSelector('.versus');
 const g={context,page,errors,asked,text:()=>page.innerText('#solveHost'),shot:n=>shots&&page.screenshot({path:`${shots}/my-cube-${n}.png`}),
  myCube:async()=>{await page.click('[data-do=realCube]');await page.waitForSelector('.cs-menu')},
  fake:()=>page.evaluate(([code])=>{(0,eval)(code);window.tracks=[];const get=navigator.mediaDevices.getUserMedia;navigator.mediaDevices.getUserMedia=async c=>{const s=await get(c);tracks.push(...s.getTracks());return s}},[camera]),
  live:()=>page.evaluate(()=>tracks.filter(t=>t.readyState==='live').length),
  see:(second)=>page.evaluate(([mix,tint,second])=>{window.real=CubeCheck.replay(CubeCheck.solved,mix);view(real,tint,{second,height:.55,far:10,grow:.16})},[mix,tint,second]),
  done:async()=>{assert.deepEqual(errors,[]);await context.close()}};
 return g};
const scan=async g=>{const p=g.page;await g.see(false);await p.click('#ready-cube');await p.waitForSelector('#accept-view',{timeout:15000});await g.shot('scan-check');await p.click('#accept-view');await p.waitForSelector('#turn-cube');await g.see(true);await p.click('#turn-cube');await p.waitForSelector('#accept-view',{timeout:15000});await p.click('#accept-view');
 for(let k=0;k<9&&!await p.locator('#confirm-base').count();k++){await p.waitForSelector('.ask');const right=await p.evaluate(()=>['White','Blue','Red','Yellow','Green','Orange']['URFDLB'.indexOf(real[+document.querySelector('.cs-scan').firstChild.shadowRoot.querySelector('.ask').dataset.index])]);await p.click(`.choices [aria-label="${right}"]`);await p.waitForTimeout(100)}
 await g.shot('scan-base');await p.click('#confirm-base')};
const setUp=async p=>{await p.click('.cs-race .go');await p.waitForFunction(()=>!document.querySelector('.cs-race')?.firstChild.shadowRoot.querySelector('.go').disabled,null,{timeout:20000})};
const tests={
 'the first screen offers all three, and fetches nothing until one is chosen':async()=>{
  const g=await open();await g.myCube();assert.match(await g.text(),/Scan each face[\s\S]*Scan two views[\s\S]*Type in the colours[\s\S]*Race the computer[\s\S]*30 MB/);await g.shot('menu');
  for(const f of ['face-scan.js','tracker.js','corner.js','race.js','solver/worker.js'])assert(!g.asked.includes(f),f);assert(!g.asked.some(f=>f.startsWith('solver/table')));
  await g.page.click('text=Type in the colours');await g.page.click('#solveHost >> text=Back');assert.match(await g.text(),/Scan two views/);assert.doesNotMatch(await g.text(),/30 MB/);await g.done()},
 'a scanned cube goes straight to turns that solve it, with the camera off':async()=>{
  const g=await open(),p=g.page;await g.myCube();await g.fake();await p.click('text=Scan two views');await p.waitForSelector('#ready-cube');await g.shot('scan');await scan(g);
  await p.waitForSelector('text=Show me the turns',{timeout:20000});assert.equal(await g.live(),0);assert.equal(await p.locator('.cs-scan').count(),0);await g.shot('scan-answer');
  await p.click('text=Show me the turns');await p.waitForSelector('#cubeLesson[open]');
  const [front,up,moves]=await p.evaluate(()=>[...[...document.querySelectorAll('#cubeLesson .setup span')].map(x=>x.textContent.match(/Red|Orange|White|Yellow|Green|Blue/)[0]),[...document.querySelectorAll('#cubeLesson .route span')].map(x=>x.textContent)]);assert.deepEqual([front,up],['Green','White']);
  // The route is for the cube as held, so put it back into the way it was scanned.
  const v={U:[0,1,0],R:[1,0,0],F:[0,0,1],D:[0,-1,0],L:[-1,0,0],B:[0,0,-1]},flip={U:'D',D:'U',F:'B',B:'F',L:'R',R:'L'},u=letters[up],f=letters[front],a=v[u],b=v[f],r=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],right=Object.keys(v).find(k=>v[k].every((x,i)=>x===r[i])),whole={F:'R',L:'F',B:'L',R:'B'};let to={U:u,F:f,R:right,D:flip[u],B:flip[f],L:flip[right]};
  assert(await p.evaluate(m=>CubeCheck.solves(real,m),moves.flatMap(m=>{if(m[0]!=='y')return [to[m[0]]+m.slice(1)];for(let n=m[1]==='2'?2:m[1]?3:1;n--;)to={...to,...Object.fromEntries(Object.entries(whole).map(([p,q])=>[p,to[q]]))};return []})),'the turns solve the scanned cube');
  await p.click('#lessonClose');await p.click('#dailyLaunch');assert.match(await p.innerText('[data-do=realCube]'),/Carry on/);await p.click('[data-do=realCube]');assert.match(await g.text(),/Show me the turns/);await p.click('text=Solve another cube');assert.match(await g.text(),/Scan two views/);await g.done()},
 'scanning face by face goes straight to turns that solve it, with the camera off':async()=>{
  const g=await open(),p=g.page;await g.myCube();
  await p.evaluate(mix=>{window.real=CubeCheck.replay(CubeCheck.solved,mix);window.tracks=[];
   navigator.mediaDevices.getUserMedia=async()=>{const board=document.createElement('canvas');board.width=board.height=540;const x=board.getContext('2d'),fill={U:'#ffffff',R:'#1665cc',F:'#e72843',D:'#ffdf24',L:'#0ba062',B:'#ff811c'};
    const draw=()=>{const steps=document.querySelector('.cs-scan')?.firstChild?.shadowRoot.querySelectorAll('#steps button');if(!steps)return;const f='LFRBUD'[[...steps].findIndex(b=>b.ariaCurrent==='true')];x.fillStyle='#764023';x.fillRect(0,0,540,540);
     for(let i=0;i<9;i++){const j=f==='U'?8-i:i,a=72+132*(i%3),b=72+132*Math.floor(i/3);x.fillStyle='#142637';x.fillRect(a,b,132,132);x.fillStyle=fill[real['URFDLB'.indexOf(f)*9+j]];x.fillRect(a+4,b+4,124,124)}};
    draw();const stream=board.captureStream(15);tracks.push(...stream.getTracks());const t=setInterval(()=>{if(!stream.active)clearInterval(t);else draw()},65);return stream}},mix);
  await p.click('text=Scan each face');await p.waitForSelector('.cs-scan .go');await g.shot('faces');await p.click('.cs-scan .go');
  for(let i=0;i<5;i++){await p.waitForSelector('.cs-scan .go:text("Confirm this face")');if(i===1)await g.shot('faces-check');await p.click('.cs-scan .go')}
  await p.waitForSelector('.cs-scan .go:text("Confirm base")');await g.shot('faces-base');
  // More than one base can fit, and then it asks for a square.
  while(await p.locator('.cs-scan .go').isDisabled()){const at=await p.locator('.cs-scan .face[aria-hidden=false] button.ring').first().getAttribute('data-square');await p.click(`.cs-scan [data-square=${at}]`);await p.click('.cs-scan #choices >> text='+await p.evaluate(at=>['White','Blue','Red','Yellow','Green','Orange']['URFDLB'.indexOf(real['URFDLB'.indexOf(at[0])*9+ +at[1]-1])],at))}
  await p.click('.cs-scan .go');await p.waitForSelector('text=Show me the turns',{timeout:20000});assert.match(await g.text(),/9 moves/);assert.equal(await g.live(),0);assert.equal(await p.locator('.cs-scan').count(),0);
  assert.equal(await p.evaluate(()=>tracks.length),1);await g.done()},
 'closing the scanner turns the camera off, however it is closed':async()=>{
  const g=await open(),p=g.page;await g.myCube();await g.fake();
  for(const how of ['escape','cross']){await p.click('text=Scan two views');await g.see(true);await p.click('#ready-cube');await p.waitForFunction(()=>tracks.some(t=>t.readyState==='live'));if(how==='escape')await p.keyboard.press('Escape');else await p.click('#exit');
   await p.waitForFunction(()=>!tracks.some(t=>t.readyState==='live'));assert.equal(await p.locator('.cs-scan').count(),0,how);assert.match(await g.text(),/Scan two views/);assert.equal(await p.locator('#solveHost .cs-note:not([hidden])').count(),0)}
  await g.done()},
 'a refused camera, a missing camera and a failed download all leave typing':async()=>{
  let g=await open(),p=g.page;await g.myCube();await p.evaluate(()=>{navigator.mediaDevices.getUserMedia=async()=>{throw new DOMException('no','NotAllowedError')}});
  await p.click('text=Scan two views');await p.click('#ready-cube');await p.waitForFunction(()=>/Camera unavailable/.test(document.querySelector('.cs-scan').firstChild.shadowRoot.textContent));await g.shot('scan-refused');await p.click('#exit');await p.click('text=Type in the colours');await p.waitForSelector('.cs-colours');await g.done();
  g=await open({cam:false});await g.myCube();assert.doesNotMatch(await g.text(),/Scan (each|two)/);await g.page.click('text=Type in the colours');await g.page.waitForSelector('.cs-colours');await g.done();
  g=await open();p=g.page;await g.myCube();broken='corner.js';await p.click('text=Scan two views');await p.waitForSelector('text=The scanner needs a connection');broken='race.js';await p.click('#solveHost >> text="Race"');await p.waitForSelector('text=The race needs a connection');broken='';
  await p.click('text=Scan two views');await p.waitForSelector('#ready-cube');await p.keyboard.press('Escape');await g.done()},
 'a race uses the real solver, and goes back to My Cube':async()=>{
  const g=await open(),p=g.page;await g.myCube();await p.click('#solveHost >> text="Race"');await p.waitForSelector('.cs-race h1');assert.equal(await p.innerText('.cs-race h1'),'Race the computer');await g.shot('race');await setUp(p);await g.shot('race-setup');
  // The computer solves its own cube beside the clock: it picks it up, turns at an even pace and ends on the target time.
  const seen=()=>p.evaluate(()=>{const r=document.querySelector('.cs-race').firstChild.shadowRoot,c=r.querySelector('.rival canvas');return {time:r.querySelector('.time').textContent,count:r.querySelector('.rival strong').textContent,down:r.querySelector('.rival').classList.contains('down'),picture:c.toDataURL()}});
  await p.click('.cs-race .go');await p.waitForSelector('.cs-race .rival');const mixed=await seen();assert(mixed.down);assert.match(mixed.count,/^0 \/ \d+$/);await g.shot('race-count');
  // First it lifts the cube and looks round it, with no turns yet.
  const at=t=>p.waitForFunction(t=>{const now=document.querySelector('.cs-race').firstChild.shadowRoot.querySelector('.time').textContent;return now.includes(':')&&now>=t},t,{polling:20});
  for(const [t,n] of [['0:01.00','far'],['0:02.10','under']]){await at(t);const now=await seen();assert(!now.down);assert.match(now.count,/^0 /);assert.notEqual(now.picture,mixed.picture,'looking round');await g.shot('race-look-'+n)}
  await at('0:03.25');await g.shot('race-running');await p.waitForFunction(()=>/^1 /.test(document.querySelector('.cs-race').firstChild.shadowRoot.querySelector('.rival strong').textContent));assert.match((await seen()).time,/^0:03/);
  await p.click('.cs-race .stop');await p.waitForSelector('.cs-race >> text=You won!');await g.shot('race-won');assert.equal(await p.locator('.cs-race .rival canvas').count(),1);
  // The quickest race, left to run: the computer finishes on time with a solved cube, which shows three plain sides.
  await p.click('.cs-race >> text=New race');await p.fill('.cs-race input','2');await setUp(p);await p.click('.cs-race .go');await p.waitForSelector('.cs-race >> text=Computer finished',{timeout:15000});
  const end=await seen();assert.match(end.time,/^0:02/);assert.match(end.count,/^(\d+) \/ \1$/);await g.shot('race-lost');
  // It spins when it wins, and is side-on twice, so the picture waits until it's still.
  await p.waitForTimeout(1500);
  assert.equal(await p.evaluate(()=>{const c=document.querySelector('.cs-race').firstChild.shadowRoot.querySelector('.rival canvas'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data,n={};for(let i=0;i<d.length;i+=4)if(d[i+3]>250&&Math.max(d[i],d[i+1],d[i+2])>140){const k=[d[i],d[i+1],d[i+2]].map(v=>v>>5).join();n[k]=(n[k]||0)+1}return Object.values(n).filter(x=>x>2500).length}),3);
  await p.click('.cs-race .stop');await p.waitForSelector('.cs-race >> text=Computer won');assert(!g.asked.includes('corner.js'));
  await p.click('text=Back to My Cube');assert.match(await g.text(),/Scan two views/);assert.equal(await p.locator('.cs-race').count(),0);await g.done()},
 'leaving a race ends it, and typing a cube afterwards gets its own answer':async()=>{
  const g=await open(),p=g.page;await g.myCube();await p.click('#solveHost >> text="Race"');await p.waitForSelector('.cs-race h1');await p.click('.cs-race .go');await p.waitForTimeout(60);await p.click('text=Back to My Cube');
  await p.click('text=Type in the colours');const c=await p.evaluate(()=>CubeCheck.replay(CubeCheck.solved,"B U2 L' D")),name={U:'White',R:'Red',F:'Green',D:'Yellow',L:'Orange',B:'Blue'},tap=x=>p.click(`.cs-colours button[aria-label="${name[x]}"]`);
  for(const f of 'FRBL')for(const i of [0,1,2,3,5,6,7,8])await tap(c['URFDLB'.indexOf(f)*9+i]);while(await p.locator('.cs-colours').count()){const [,q,r,k]=(await p.getAttribute('.cs-sq.on','aria-label')).match(/^(\w+), row (\d), column (\d)/);await tap(c[(q==='Top'?0:27)+3*(r-1)+(k-1)])}
  await p.click('text=Yes, it matches');await p.waitForSelector('text=Show me the turns',{timeout:20000});assert.match(await g.text(),/4 moves/);await p.click('text=Solve another cube');
  await p.click('#solveHost >> text="Race"');await setUp(p);await p.click('.cs-race .go');await p.waitForTimeout(300);await p.click('#dailyLaunch').catch(()=>{});if(!await p.isVisible('.versus'))await p.click('#dailyLaunch');assert.match(await p.innerText('[data-do=realCube]'),/Scan, solve or race/);await g.myCube();assert.equal(await p.locator('.cs-race').count(),0);await g.done()},
 'the race says so if the solver can’t load, and works once it can':async()=>{
  const g=await open(),p=g.page;broken='solver/worker.js';await g.myCube();await p.click('#solveHost >> text="Race"');await p.waitForSelector('.cs-race h1');await p.click('.cs-race .go');await p.waitForSelector('.cs-race >> text=Could not verify the solution');broken='';await setUp(p);await g.done();
  // The browser can also refuse to start the solver at all. Found by ChatGPT's review.
  const h=await open(),q=h.page;await h.myCube();await q.evaluate(()=>{window.RealWorker=Worker;window.Worker=class{constructor(){throw new DOMException('no','SecurityError')}}});await q.click('#solveHost >> text="Race"');await q.waitForSelector('.cs-race h1');await q.click('.cs-race .go');await q.waitForSelector('.cs-race >> text=Could not verify the solution');await q.evaluate(()=>{window.Worker=RealWorker});await setUp(q);await h.done()},
 'fits small screens, and the scanner and race follow the game’s language':async()=>{
  for(const [lang,size,scanWord,raceWord] of [['cy',[320,568],'Paratoa','Rasio’r cyfrifiadur'],['es',[320,568],'Prepárate','Carrera contra el ordenador'],['ja',[844,390],'準備しよう','コンピューターと対決'],['zh-Hans',[360,740],'准备好','挑战电脑'],['en',[844,390],'Get ready','Race the computer']]){
   const g=await open({lang,size}),p=g.page,wide=()=>p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);await g.myCube();assert(await wide()<=0,lang+' menu');await g.shot('menu-'+lang);
   await p.click('text=Scan two views');await p.waitForSelector('#ready-cube');assert.match(await p.innerText('.cs-scan main'),new RegExp(scanWord));const box=await p.locator('#exit').boundingBox();assert(box.y<30&&box.x+box.width<=size[0]&&box.x>size[0]-80,'× in the corner');await g.shot('scan-'+lang);await p.click('#exit');
   await p.click('#solveHost .cs-btn.primary');await p.waitForSelector('.cs-scan .go');assert(await p.evaluate(()=>{const d=document.querySelector('.cs-scan');return d.scrollWidth<=d.clientWidth}),lang+' face by face');await g.shot('faces-'+lang);await p.keyboard.press('Escape');assert.equal(await p.locator('.cs-scan').count(),0);
   await p.click('#solveHost >> text="Race"');await p.waitForSelector('.cs-race h1');assert.equal(await p.innerText('.cs-race h1'),raceWord);assert(await wide()<=0,lang+' race');await g.shot('race-'+lang);
   // The clock, the computer's cube and the button to stop are all in view at once.
   await setUp(p);await p.click('.cs-race .go');await p.waitForSelector('.cs-race .stop:enabled',{timeout:9000});await p.waitForTimeout(250);await g.shot('racing-'+lang);
   for(const part of ['.time','.rival canvas','.stop']){const b=await p.locator('.cs-race '+part).boundingBox();assert(b.y>=-1&&b.y+b.height<=size[1]+1,`${lang} ${size}: ${part} from ${Math.round(b.y)} to ${Math.round(b.y+b.height)}`)}
   await g.done()}},
};
let passed=0,failed=0;const [part,parts]=(process.env.PART||'1/1').split('/').map(Number);
for(const [i,[name,run]] of Object.entries(tests).entries())if(i%parts===part-1&&(!process.env.ONLY||name.includes(process.env.ONLY)))try{broken='';await run();passed++;console.log('ok  ',name)}catch(e){failed++;console.log('FAIL',name,'\n    ',e.message.split('\n').slice(0,8).join('\n     '))}
console.log(failed?failed+' failed':passed+' passed');await browser.close();server.close();process.exit(failed?1:0);

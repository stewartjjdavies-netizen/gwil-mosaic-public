// Run from the repository root. GAME_ROOT can point at a newer game checkout.
import {createRequire} from 'node:module';
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
try{
 const page=await browser.newPage({serviceWorkers:'block',viewport:{width:390,height:844}});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/*',async route=>{
   const file=new URL(route.request().url()).pathname.slice(1)||'index.html';
   if(!/^[a-zA-Z0-9/-]+\.(html|js)$/.test(file))return route.abort();
   const game=['index.html','quest.js','palette.js','learn.js','solve.js'].includes(file);
   try{
     let body=await readFile(resolve(game&&process.env.GAME_ROOT||'.',file),'utf8');
     // Scope the fake clock to Race so Home keeps its own animation frames.
     if(file==='race.js')body='((performance,requestAnimationFrame,cancelAnimationFrame)=>{\n'+body+'\n})(pretendClock,fn=>pretendClock.request(fn),id=>pretendClock.cancel(id))';
     return route.fulfill({body,contentType:file.endsWith('.js')?'application/javascript':'text/html'});
   }catch{return route.abort()}
 });
 // Before the page opens, as the game may ask for Race at any moment.
 await page.addInitScript(()=>{
   window.pretendClock={now:()=>performance.now(),request:fn=>requestAnimationFrame(fn),cancel:id=>cancelAnimationFrame(id)};
 });
 await page.goto('http://localhost/index.html');
 await page.waitForSelector('.versus',{timeout:7000});
 await page.evaluate(()=>{cubeHost.go('race',{puzzle:'3x3'})});
 await page.waitForFunction(()=>window.CubeSolve&&window.CubeCheck);
 await page.addScriptTag({url:'/race.js'});
 await page.evaluate(async()=>{
   const check=(ok,msg)=>{if(!ok)throw Error(msg)};
   const host=document.body.appendChild(document.createElement('div'));
   const game=document.querySelector('#solo'), snapshot=()=>[getComputedStyle(game).display,getComputedStyle(game).color,document.styleSheets.length].join();
   const before=snapshot(), tick=()=>new Promise(r=>setTimeout(r,0));
   const result={entered:["R'"],ms:1};
   const start=(language='en',solve=async()=>result)=>CubeRace.mount(host,{language,solve,scrambles:['R']});
   const q=s=>host.firstChild.shadowRoot.querySelector(s);
   const clean=()=>check(!host.firstChild&&!host.shadowRoot&&snapshot()===before,'game host dirty');
   for(const [lang,title] of Object.entries({en:'Race the computer',cy:'Rasio’r cyfrifiadur','zh-Hans':'挑战电脑',ja:'コンピューターと対決',es:'Carrera contra el ordenador'})){
     const handle=start(lang);
     check(host.firstChild.lang===lang&&q('h1').textContent===title,'language '+lang);
     check(q('section > h1')&&getComputedStyle(q('section')).backgroundColor==='rgb(255, 255, 255)'&&getComputedStyle(q('h1')).color==='rgb(21, 24, 27)','heading contrast');
     check(snapshot()===before,'game styles changed');
     handle.close();handle.close();clean();
   }
   let resolve,grant,releases=0,now=0,frame;
   const old=start('en',()=>new Promise(r=>resolve=r));
   q('.go').click();await tick();
   const current=start('cy');old.close();resolve(result);await tick();
   check(q('h1').textContent==='Rasio’r cyfrifiadur'&&host.childElementCount===1,'stale solver or remount');
   current.close();clean();
   Object.defineProperty(navigator,'wakeLock',{configurable:true,value:{request:()=>new Promise(r=>grant=r)}});
   pretendClock.now=()=>now;
   pretendClock.request=fn=>{frame=fn;return 1};
   pretendClock.cancel=()=>{frame=null};
   const press=()=>{
     const e=new PointerEvent('pointerdown',{cancelable:true});
     Object.defineProperty(e,'timeStamp',{value:now});
     return window.dispatchEvent(e);
   };
   const race=start();
   q('.go').click();await tick();q('.go').click();
   now=4200;frame();check(q('.stop')&&frame,'race not running');
   race.close();race.close();clean();
   grant({release:async()=>{releases++}});await tick();
   await new Promise(r=>requestAnimationFrame(r));
   check(releases===1&&!frame,'late wake lock or clock leaked');
   check(press(),'pointer intercepted');
   const again=start();q('.go').click();await tick();q('.go').click();
   now+=3100;frame();now+=1200;frame();
   check(!press()&&q('details'),'contact did not finish race');
   again.close();clean();
   // The computer's cube spins once it's solved, ends facing the front, and the race carries on.
   const real=window.matchMedia,animate=Element.prototype.animate;
   for(const calm of [false,true]){
     window.matchMedia=q=>({matches:calm&&q.includes('reduce')});
     let hops=0;Element.prototype.animate=function(...a){hops++;return animate.apply(this,a)};
     const yaws=[],spin=CubeRace.mount(host,{solve:async()=>result,scrambles:['R'],paint:(c,s,m,p,v)=>yaws.push(v.yaw)});
     q('.go').click();await tick();q('.go').click();now+=3100;frame();const front=yaws.at(-1);
     // Frame by frame, from just before it's solved until well after, as a phone would. A jump would miss the spin altogether.
     const bar=q('progress'),step=()=>{now+=1000/60;frame()};let left=60*200;while(bar.value<bar.max&&left--)step();
     check(bar.value===bar.max,'never solved');yaws.length=0;for(let i=0;i<120;i++)step();
     check(hops===(calm?0:1),'hopped '+hops+' times');
     const furthest=Math.max(front,...yaws)-front;
     check(calm?furthest===0:furthest>12.5&&furthest<12.6,'spin '+calm+' '+furthest);
     check(calm||Math.abs(Math.cos(yaws.at(-1)-front)-1)<1e-9,'not facing the front');
     const n=yaws.length;now+=500;frame();check(yaws.length===n,'spinning for ever');
     check(q('.stop')&&!q('.stop').disabled,'race stopped');check(!press()&&q('details'),'cannot finish after the spin');spin.close();clean();
   }
   window.matchMedia=real;Element.prototype.animate=animate;
   check(window.dispatchEvent(new MouseEvent('click',{cancelable:true,detail:1})),'click guard survived close');
 });
 assert.deepEqual(errors,[]);
 console.log('Race mount passed in five languages, remount, close, solver, wake lock and pointer cleanup');
}finally{await browser.close()}

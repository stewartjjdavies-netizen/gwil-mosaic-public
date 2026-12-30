// node tests/shortest-game.mjs — real game, library, adapter and worker on localhost.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
const base=new URL('../',import.meta.url);
const server=createServer(async(req,res)=>{
 const file=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html';
 try{
  if(file.includes('..'))throw Error();
  const data=await readFile(new URL(file,base));
  res.setHeader('Content-Type',({html:'text/html',js:'text/javascript',wasm:'application/wasm'})[file.split('.').pop()]||'application/octet-stream');
  res.end(data);
 }catch{res.writeHead(404);res.end()}
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
try{
 const url='http://127.0.0.1:'+server.address().port+'/';
 const p=await browser.newPage({viewport:{width:320,height:568},serviceWorkers:'block'});
 p.setDefaultTimeout(30000);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(()=>{
  localStorage.setItem('cubeQuest.firstMosaic.v1','1');
  // Observe exactly what the adapter hands to the real worker.
  window.requests=[];
  const post=Worker.prototype.postMessage;
  Worker.prototype.postMessage=function(m,...rest){
   if(m.type==='search')requests.push(m);
   return post.call(this,m,...rest);
  };
 });
 const start=async()=>{
  await p.goto(url);await p.click('[data-do=realCube]');await p.waitForSelector('.cs-menu');
  assert(await p.evaluate(()=>!!window.CubeShortest),'the game loads the search screen');
 };
 const shelf=async id=>{
  await p.click('.cs-menu:last-of-type >> text=Open');
  await p.click('[data-id="'+id+'"]');
 };
 const action=k=>p.locator('.cs-shelf [data-action="'+k+'"]');
 await start();
 const [small,large]=await p.evaluate(()=>{
  const add=(name,seq,excluded)=>{
   const a=seq.split(' '),cube=CubeCheck.replay(CubeCheck.solved,a);
   const entered=a.reverse().map(t=>t.endsWith('2')?t:t.endsWith("'")?t[0]:t+"'").concat('D',"D'");
   return CubeLibrary.add({name,cube,best:{entered},excluded});
  };
  return [add('Short',"R U F'",-1),add('Long',"R U F D2 B' L2 R' U2 F L D B2 R2 U",11)];
 });
 await shelf(small);
 assert.equal(await action('search').innerText(),'Find the shortest');
 await action('search').click();
 await p.waitForSelector('.cs-shelf >> text=Proven shortest');
 await action('back').click();
 assert.equal(await action('search').count(),0);
 assert.deepEqual(await p.evaluate(id=>{
  const e=CubeLibrary.get(id);
  return [e.best.entered.length,e.excluded,CubeCheck.solves(e.cube,e.best.entered),!!e.search];
 },small),[3,2,true,false]);
 console.log('PASS saved cube to proven three-move answer via shared worker');
 await action('back').click();await p.click('[data-id="'+large+'"]');
 // Pause on the first visible progress update, even on quick desktops.
 await action('search').evaluate(button=>{
  const main=button.closest('main');button.click();
  const view=main.firstChild.shadowRoot,bar=view.querySelector('progress');
  const observer=new MutationObserver(()=>{
   if(!bar.value)return;
   observer.disconnect();view.querySelector('[data-action=pause]').click();
  });
  observer.observe(bar,{attributes:true,attributeFilter:['value']});
 });
 await action('resume').waitFor();
 const sections=p.locator('.cs-shelf progress + small');
 assert.match(await sections.innerText(),/Sections checked · \d+ \/ 324/);
 assert(await sections.isVisible(),'paused search shows the section count');
 const state=await p.evaluate(id=>CubeLibrary.get(id).search,large);
 assert(state&&state.done!=='0'.repeat(81));
 await start();await shelf(large);
 assert.equal(await action('search').innerText(),'Resume search');
 await action('search').click();
 await p.waitForFunction(()=>requests.length>0);
 const request=await p.evaluate(()=>requests[0]);
 assert.deepEqual([request.done,request.engine,request.way,request.excluded+1],
                  [state.done,state.engine,state.way,state.length]);
 await p.waitForSelector('.cs-shelf >> text=Proven shortest');
 assert(await sections.isHidden(),'proven result must hide the section count');
 assert(await p.locator('.cs-shelf progress').isHidden(),'proven result must hide the progress bar');
 await action('back').click();
 const result=await p.evaluate(id=>CubeLibrary.get(id),large);
 assert.equal(result.excluded,result.best.entered.length-1);assert(!result.search);
 assert(result.searchMs>0);assert.deepEqual(errors,[]);
 console.log('PASS pause, reload, exact checkpoint handed to worker, proof and cleanup');
}finally{await browser.close();server.close()}

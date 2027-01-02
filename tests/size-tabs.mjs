// node tests/size-tabs.mjs — two real pages sharing a fresh, disposable storage area.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
const root=new URL('../',import.meta.url);
const types={html:'text/html',js:'text/javascript',mjs:'text/javascript',json:'application/json',css:'text/css',svg:'image/svg+xml',woff2:'font/woff2'};
const server=createServer(async(req,res)=>{
 try{
  const path=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html';
  const file=new URL('./'+path,root);
  if(!file.href.startsWith(root.href))throw Error();
  const body=await readFile(file);
  res.writeHead(200,{'content-type':types[path.split('.').pop()]||'application/octet-stream'}).end(body);
 }catch{res.writeHead(404).end()}
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const url='http://127.0.0.1:'+server.address().port+'/',browser=await chromium.launch();
const act=(p,name)=>p.click('[data-act="'+name+'"]'),part=(p,name)=>p.click('[data-part="'+name+'"]');
const move=async(p,id)=>{
 if(id==='cubeSlider')await p.locator('[data-act^=slide]:enabled').first().click();
 else await part(p,'cw');
};
const test=async(id,scenario)=>{
 const context=await browser.newContext({serviceWorkers:'block',reducedMotion:'reduce'}),errors=[];
 try{
  const key='cubeQuest.game.'+id+'.v1',slider=id==='cubeSlider';
  const read=page=>page.evaluate(k=>JSON.parse(localStorage[k]).attempts,key);
  async function open(n){
   const p=await context.newPage();p.setDefaultTimeout(6000);
   p.on('pageerror',e=>errors.push(e.message));
   await p.addInitScript(()=>localStorage.setItem('cubeQuest.firstMosaic.v1','1'));
   await p.goto(url);await p.waitForSelector('.newHome .ch-door');
   await p.evaluate(([id,n])=>cubeHost.go(id,{puzzle:n===2?'2x2':'3x3'}),[id,slider?3:n]);
   await p.waitForSelector(slider?'[data-act=size2]':'[data-part=cw]');
   return p
  }
  const a=await open(scenario==='different'?3:2);
  if(slider&&scenario!=='different')await act(a,'size2');
  if(scenario==='reset')await move(a,id);
  const b=await open(2);
  if(slider)await act(b,'size2');
  if(scenario==='reset'){
   if(slider)await act(b,'restart');else await part(b,'reset');
   assert.deepEqual((await read(b))[2].history,[])
  }else if(scenario==='finish'){
   if(slider){
    for(const i of await b.evaluate(k=>{const a=JSON.parse(localStorage[k]).attempts[2];return CubeSliderCore.bankPuzzle(2,a.puzzle??a.index??a.round).solution},key))await act(b,'slide'+i);
    assert.equal((await read(b))[2].finished,true)
   }else{
    const moves=await b.evaluate(k=>Unfolded.solvePath(JSON.parse(localStorage[k]).attempts[2]),key);
    for(const m of moves)await b.locator('[data-unfolded]').evaluate((e,m)=>{
     e.dispatchEvent(new KeyboardEvent('keydown',{key:m[0],shiftKey:m.endsWith("'"),bubbles:true}))
    },m);
    assert(await b.evaluate(k=>Unfolded.done(JSON.parse(localStorage[k]).attempts[2]),key))
   }
  }else await move(b,id);
  const saved=(await read(b))[2];
  if(scenario==='different'){
   if(slider)await act(a,'size3');
   await move(a,id);
   assert.deepEqual((await read(a))[2],saved,'other size must survive');
   const three=(await read(a))[3];assert.equal(three.history.length,1);
   await move(b,id);assert.deepEqual((await read(b))[3],three);
   // Saving size 3 must not mark the unseen changes to size 2 as read.
   if(slider){await a.click('[data-do=gameBack]');await act(a,'size2')}
   else await a.click('[data-unfolded] [data-size="2"]');
   await a.waitForSelector('[data-act=reload]');
   // Back checks the Slider clock in. Its elapsed time alone can advance.
   const afterBack=(await read(a))[3];
   if(slider)assert(afterBack.elapsed>=three.elapsed);
   assert.deepEqual(afterBack,slider?{...three,elapsed:afterBack.elapsed}:three);
   await a.close();await b.reload();await b.waitForSelector('.newHome .ch-door');
   assert.deepEqual((await read(b))[3],afterBack);assert.equal((await read(b))[2].history.length,2)
  }else{
   await move(a,id);
   await a.waitForSelector('[data-act=reload]');
   assert.deepEqual((await read(a))[2],saved,'stale input must not replace another tab’s work');
   await act(a,'reload');
   await a.waitForSelector(slider?'[data-act=size2]':'[data-part=cw]');
   assert.deepEqual((await read(a))[2],saved);
   if(scenario!=='finish'){
    if(slider)await act(a,'size2');
    await move(a,id);
    assert.equal((await read(a))[2].history.length,saved.history.length+1)
   }
   const latest=(await read(a))[2];await b.close();assert.deepEqual((await read(a))[2],latest)
  }
  assert.deepEqual(errors,[]);console.log('ok',id,scenario)
 }finally{await context.close()}
};
try{
 for(const scenario of ['different','turn','reset','finish']){
  const results=await Promise.allSettled(['cubeSlider','unfolded'].map(id=>test(id,scenario)));
  for(const r of results)if(r.status==='rejected'){console.error(scenario,r.reason);process.exitCode=1}
  if(process.exitCode)break
 }
}finally{await browser.close();server.close()}

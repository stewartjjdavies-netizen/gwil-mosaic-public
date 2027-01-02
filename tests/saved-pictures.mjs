// The picture beside a saved 3×3 has to be the real cube: white on top, green in front, red on the right. And its solution plays from there,
// with no turning the whole cube first. Run: node tests/saved-pictures.mjs
import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import {extname,join} from 'node:path';import assert from 'node:assert/strict';import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('..',import.meta.url).pathname,types={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.json':'application/json','.woff2':'font/woff2','.wasm':'application/wasm'};
const server=createServer(async(q,r)=>{try{const n=decodeURIComponent(new URL(q.url,'http://x').pathname.slice(1))||'index.html',b=await readFile(join(root,n));r.writeHead(200,{'content-type':types[extname(n)]||'application/octet-stream'});r.end(b)}catch{r.writeHead(404);r.end()}});
await new Promise(r=>server.listen(0,r));const url='http://127.0.0.1:'+server.address().port+'/',browser=await chromium.launch();
const c=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'reduce',serviceWorkers:'block'}),p=await c.newPage(),errors=[];p.setDefaultTimeout(20000);p.on('pageerror',e=>errors.push(e.message));
const home=async()=>{await p.goto(url);await p.waitForSelector('.newHome .ch-door')};
const mixes=["R","U F2","F' L D2","R U2 F' L D B2 R' U F2 L' D2 B U' R2"];
try{
 for(const mix of mixes){
  await home();
  // What it should look like is worked out without any of the game's own changes of front: in these letters F is green and R is red.
  const made=await p.evaluate(async mix=>{
   const wca=mix.split(' '),inside=m=>({F:'L',R:'F',B:'R',L:'B'}[m[0]]||m[0])+m.slice(1),back=l=>l.slice().reverse().map(m=>m[1]==='2'?m:m[1]?m[0]:m+"'");
   const cube=CubeCheck.replay(CubeCheck.solved,wca.map(inside)),id=CubeLibrary.add({cube,best:{entered:back(wca.map(inside))},excluded:wca.length-1,mine:true});
   const {drawCube}=await import('./cube-art.mjs'),c=document.createElement('canvas');c.width=252;c.height=280;drawCube(c,CubeCheck.replay(CubeCheck.solved,wca));
   return {id,name:ScrambleNames.saved('3x3',cube),want:c.toDataURL(),solution:back(wca)}},mix);
  for(const place of ['myScrambles','moveMaster']){
   await home();await p.evaluate(go=>cubeHost.go(go,{puzzle:'3x3'}),place);await p.getByText(made.name).first().click();
   const hero=p.locator('.hero canvas').first();await hero.waitFor();await p.waitForTimeout(300);
   assert.equal(await hero.evaluate(c=>c.toDataURL()),made.want,place+' draws '+mix+' in the wrong colours');
  }
  await home();await p.evaluate(()=>cubeHost.go('myScrambles',{puzzle:'3x3'}));await p.getByText(made.name).first().click();
  // Full Solve's own start page, and the picture that comes up as a scramble is typed.
  await p.click('.cs-shelf [data-action=fullSolve]');await p.waitForSelector('.ownPick canvas');await p.waitForTimeout(600);
  const same=(want,sel)=>p.locator(sel).first().evaluate(async(at,want)=>{const i=new Image;i.src=want;await i.decode();const pixels=v=>{const c=document.createElement('canvas');c.width=126;c.height=140;const x=c.getContext('2d');x.drawImage(v,0,0,126,140);return x.getImageData(0,0,126,140).data},a=pixels(i);const b=pixels(at);let n=0;for(let k=0;k<a.length;k++)n+=Math.abs(a[k]-b[k])>60;return n/a.length},want);
  const off=await same(made.want,'.ownPick canvas');assert(off<.05,'Full Solve draws '+mix+' in the wrong colours: '+off);
  await home();await p.evaluate(()=>cubeHost.go('myScrambles',{puzzle:'3x3'}));await p.click('.cs-shelf [data-action=enterPuzzle]');await p.getByText('Type or paste moves').first().click();await p.fill('.cs-enter textarea',mix);await p.waitForTimeout(600);await p.waitForSelector('.cs-enter .shown canvas');
  const typed=await same(made.want,'.cs-enter .shown canvas');assert(typed<.05,'typing '+mix+' draws it in the wrong colours: '+typed);
  await home();await p.evaluate(()=>cubeHost.go('myScrambles',{puzzle:'3x3'}));await p.getByText(made.name).first().click();
  for(const part of ['computer','fewest']){
   const d=p.locator('details[data-part='+part+']');if(!await d.evaluate(e=>e.open))await d.locator('summary').click();
   await d.getByText('Watch the solution').click();await p.waitForSelector('.route span');
   assert.deepEqual((await p.locator('.route span').allInnerTexts()).map(s=>s.trim().replaceAll('′',"'")),made.solution,part+' of '+mix+' is played in other turns');
   await p.click('#lessonClose');assert.equal(await d.isVisible(),true,'back on the same page');
  }
  console.log('ok  ',mix)
 }
 assert.deepEqual(errors,[]);console.log('all passed')
}catch(e){console.log('FAIL',e.message.slice(0,500));process.exitCode=1}finally{await browser.close();server.close()}

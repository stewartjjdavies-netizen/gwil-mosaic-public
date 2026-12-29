// The two-view scanner against a cube drawn in 3D from sticker positions, not from the scanner's own map. Run: node tests/corner-3d.mjs
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),shots=process.argv[2];
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1);try{if(n.includes('..'))throw 0;s.setHeader('Content-Type',{html:'text/html',js:'text/javascript'}[n.split('.').pop()]||'application/octet-stream');s.end(await readFile(new URL(n,root)))}catch{s.statusCode=404;s.end()}}).listen(0,'127.0.0.1');await new Promise(r=>server.once('listening',r));
const browser=await chromium.launch();
const setup=()=>{
 const board=document.createElement('canvas');board.width=board.height=720;const x=board.getContext('2d');navigator.mediaDevices.getUserMedia=async()=>board.captureStream(24);setInterval(()=>x.fillRect(0,0,1,1),40);
 const F='URFDLB',place={U:(r,c)=>[c-1,1.5,r-1],R:(r,c)=>[1.5,1-r,1-c],F:(r,c)=>[c-1,1-r,1.5],D:(r,c)=>[c-1,-1.5,1-r],L:(r,c)=>[-1.5,1-r,c-1],B:(r,c)=>[1-c,1-r,-1.5]},dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
 window.matches=[];addEventListener('cube-confirmed',e=>matches.push(e.detail.facelets));
 // Camera looks at the cube's middle, over the red/blue edge first and the orange/green edge second.
 window.camera=({second,height,far,turn=0,grow=1,dx=0,dy=0})=>{const a=Math.PI/4+turn+(second?Math.PI:0),back=[Math.sin(a)*Math.cos(height),Math.sin(height),Math.cos(a)*Math.cos(height)],right=[Math.cos(a),0,-Math.sin(a)],up=[-Math.sin(a)*Math.sin(height),Math.cos(height),-Math.cos(a)*Math.sin(height)];
  return {see:p=>{const z=far-dot(p,back),k=grow*far/z;return [.5+dx+k*dot(p,right),.5+dy-k*dot(p,up)]},back,far}};
 window.corners=o=>{const c=camera({far:14,...o}),s=o.second?-1.5:1.5;return [[-s,1.5,-s],[s,1.5,-s],[s,-1.5,-s],[s,-1.5,s],[-s,-1.5,s],[-s,1.5,s],[s,1.5,s]].map(c.see)};
 window.view=(cube,colours,o)=>{const cam=camera(o),light=o.light||[1,.86,.94];x.fillStyle='#8a8378';x.fillRect(0,0,720,720);
  for(const [k,f] of [...F].entries()){const n=place[f](1,1).map(v=>v/1.5);if(dot(n,cam.back)*cam.far<1.5+1e-6)continue;
   const u=place[f](0,1).map((v,i)=>v-place[f](0,0)[i]),w=place[f](1,0).map((v,i)=>v-place[f](0,0)[i]),at=(p,a,b)=>cam.see(p.map((v,i)=>v+a*u[i]+b*w[i])).map(v=>v*720),poly=(p,s,fill)=>{x.beginPath();for(const [a,b] of [[-s,-s],[s,-s],[s,s],[-s,s]])x.lineTo(...at(p,a,b));x.closePath();x.fillStyle=fill;x.fill()};
   poly(place[f](1,1),1.5,'#111');const shade=light[f==='U'?0:'FB'.includes(f)?1:2],tint=o.tint||[1,1,1];
   for(let i=0;i<9;i++){const p=place[f](i/3|0,i%3),rgb=colours[F.indexOf(cube[9*k+i])].slice(1).match(/../g).map((c,j)=>Math.round(Math.min(255,parseInt(c,16)*shade*tint[j])));poly(p,.43,`rgb(${rgb})`);if(o.logo&&f==='U'&&i===4){poly(p,.13,'#345')}}}};
};
const cube=async(page,moves)=>page.evaluate(m=>CubeCheck.replay(CubeCheck.solved,m),moves);
const scrambles=["R U2 F' L2 D B' R2 U F D2 L' B U' R F2 D' L B2","F R U' B2 L D' F2 R' U2 B L2 D R2 F' U B' D2 L'","R U F'"];
const poses={straight:{},'a little low':{height:-.07},'a little high':{height:.07},'nearer':{far:-3},'turned a little':{turn:.07},'off centre':{dx:.015,dy:-.012},'smaller':{size:.94},'warm lamp':{tint:[1,.85,.6]},'logo on white':{logo:true},'one side dark':{light:[1,.6,.95]}};
const names=Object.keys(poses),jobs=[...scrambles.map(m=>['straight',m]),...names.slice(1).map((n,i)=>[n,scrambles[i%2]])];let bad=0;const failed=[];
const one=async([pose,moves])=>{
 const page=await (await browser.newContext({viewport:{width:360,height:760}})).newPage();page.setDefaultTimeout(9000);const errors=[];page.on('pageerror',e=>errors.push(e.message));let step='start';
 try{
  await page.goto('http://127.0.0.1:'+server.address().port+'/camera-trial.html');await page.evaluate(setup);const c=await cube(page,moves);
  // The camera position whose picture lies closest to the yellow guide.
  const best=await page.evaluate(()=>{const P=[[.50,.08],[.91,.25],[.89,.73],[.5,.93],[.11,.73],[.09,.25],[.5,.46]];let b={e:9};for(let h=.3;h<1;h+=.02)for(let far=6;far<20;far+=1)for(let g=.14;g<.24;g+=.004)for(let dy=-.06;dy<.07;dy+=.01){const e=corners({height:h,far,grow:g,dy}).reduce((s,p,i)=>s+Math.hypot(p[0]-P[i][0],p[1]-P[i][1]),0)/7;if(e<b.e)b={e,height:h,far,grow:g,dy}}return b});
  if(pose==='straight'&&moves===scrambles[0])console.log(`the guide is ${(100*best.e).toFixed(1)}% of the picture from a real cube, seen from ${Math.round(best.height*57.3)}° up`);
  const p=poses[pose],o={...best,...p,height:best.height+(p.height||0),far:best.far+(p.far||0),grow:best.grow*(p.size||1),dy:best.dy+(p.dy||0)},draw=second=>page.evaluate(([c,o])=>view(c,colours,o),[c,{...o,second}]);
  const read=async second=>{await page.waitForSelector('#confirm-view');if(shots&&moves===scrambles[0])await page.screenshot({path:`${shots}/${pose}-${second?2:1}.png`});const seen=(await page.getAttribute('#corner canvas','aria-label')).split(', '),want=await page.evaluate(([c,s])=>[...(s?'UBL':'UFR')].flatMap((f,k)=>[...Array(9).keys()].map(i=>nameOf(c['URFDLB'.indexOf(f)*9+(s&&!k?8-i:i)]))),[c,second]);const wrong=seen.map((v,i)=>v===want[i]?-1:i).filter(i=>i>=0);assert.deepEqual(wrong,[],'view '+(second?2:1)+' wrong stickers '+wrong)};
  await draw(false);if(shots)await page.waitForTimeout(100);step='view 1';await page.click('#two');await read(false);if(pose==='one side dark'&&await page.isDisabled('#confirm-view')){assert.match(await page.textContent('#corner'),/Tap each \?/);console.log('ok',pose,'· read correctly, but asks the player to check');return page.context().close()}
  assert(await page.isEnabled('#confirm-view'),'first view refused');await page.click('#confirm-view');step='view 2';await draw(true);await read(true);assert(await page.isEnabled('#confirm-view'),'second view refused: '+await page.textContent('#notice'));await page.click('#confirm-view');step='bottom';
  await page.waitForSelector('#corner .bottom');let asked=0;while(await page.locator('.ask').count()){asked++;await page.evaluate(c=>{const i=[...document.querySelectorAll('.bottom b')].findIndex(b=>b.className==='ask');document.querySelectorAll('.choices button')['URFDLB'.indexOf(c[27+i])].click()},c)}
  await page.locator('#corner').getByText('All match',{exact:true}).click();assert.equal(await page.evaluate(()=>matches.at(-1)),c);assert.deepEqual(errors,[]);console.log('ok',pose,'·',moves.split(' ').length,'turns')
 }catch(e){bad++;console.log('FAIL',pose,'·',moves.split(' ').length,'turns ·',step,'·',e.message.split('\n')[0].slice(0,190),await page.evaluate(()=>document.querySelector('#guidance')?.textContent||document.querySelector('#notice')?.textContent).catch(()=>''));if(shots)await page.screenshot({path:`${shots}/fail-${pose}.png`}).catch(()=>{})}
 await page.context().close().catch(()=>{})};
const queue=[...jobs];await Promise.all([1,2,3,4].map(async()=>{while(queue.length)await one(queue.shift())}));
console.log(jobs.length-bad,'of',jobs.length,'read correctly');process.exitCode=bad?1:0;await browser.close();server.close();

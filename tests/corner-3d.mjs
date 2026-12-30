// The two-view scanner against a cube drawn in 3D from sticker positions, not from the scanner's own map. Run: node tests/corner-3d.mjs
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),shots=process.argv[2];
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1);try{if(n.includes('..'))throw 0;s.setHeader('Content-Type',{html:'text/html',js:'text/javascript'}[n.split('.').pop()]||'application/octet-stream');s.end(await readFile(new URL(n,root)))}catch{s.statusCode=404;s.end()}}).listen(0,'127.0.0.1');await new Promise(r=>server.once('listening',r));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
const setup=()=>{
 const board=document.createElement('canvas');board.width=board.height=720;const x=board.getContext('2d');navigator.mediaDevices.getUserMedia=async()=>board.captureStream(24);setInterval(()=>x.fillRect(0,0,1,1),40);
 const F='URFDLB',place={U:(r,c)=>[c-1,1.5,r-1],R:(r,c)=>[1.5,1-r,1-c],F:(r,c)=>[c-1,1-r,1.5],D:(r,c)=>[c-1,-1.5,1-r],L:(r,c)=>[-1.5,1-r,c-1],B:(r,c)=>[1-c,1-r,-1.5]},dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
 window.framePixels=()=>x.getImageData(0,0,720,720).data;window.testPlace=(f,r,c)=>place[f](r,c);
 window.matches=[];addEventListener('cube-confirmed',e=>matches.push(e.detail.facelets));
 // Camera looks at the cube's middle, over the green/red edge first and the blue/orange edge second.
 window.camera=({second,height,far,turn=0,grow=1,dx=0,dy=0})=>{const a=-Math.PI/4+turn+(second?Math.PI:0),back=[Math.sin(a)*Math.cos(height),Math.sin(height),Math.cos(a)*Math.cos(height)],right=[Math.cos(a),0,-Math.sin(a)],up=[-Math.sin(a)*Math.sin(height),Math.cos(height),-Math.cos(a)*Math.sin(height)];
  return {see:p=>{const z=far-dot(p,back),k=grow*far/z;return [.5+dx+k*dot(p,right),.5+dy-k*dot(p,up)]},back,far}};
 window.corners=o=>{const c=camera({far:14,...o}),s=o.second?-1.5:1.5;return [[-s,1.5,-s],[s,1.5,-s],[s,-1.5,-s],[s,-1.5,s],[-s,-1.5,s],[-s,1.5,s],[s,1.5,s]].map(([x,y,z])=>c.see([-z,y,x]))};
 window.view=(cube,colours,o)=>{const cam=camera(o),light=o.light||[1,.86,.94];x.fillStyle='#8a8378';x.fillRect(0,0,720,720);
  for(const [k,f] of [...F].entries()){const n=place[f](1,1).map(v=>v/1.5);if(dot(n,cam.back)*cam.far<1.5+1e-6)continue;
   const u=place[f](0,1).map((v,i)=>v-place[f](0,0)[i]),w=place[f](1,0).map((v,i)=>v-place[f](0,0)[i]),at=(p,a,b)=>cam.see(p.map((v,i)=>v+a*u[i]+b*w[i])).map(v=>v*720),poly=(p,s,fill)=>{x.beginPath();for(const [a,b] of [[-s,-s],[s,-s],[s,s],[-s,s]])x.lineTo(...at(p,a,b));x.closePath();x.fillStyle=fill;x.fill()};
   poly(place[f](1,1),1.5,'#111');const shade=light[f==='U'?0:'FB'.includes(f)?1:2],tint=o.tint||[1,1,1];
   for(let i=0;i<9;i++){const p=place[f](i/3|0,i%3),rgb=colours[F.indexOf(cube[9*k+i])].slice(1).match(/../g).map((c,j)=>Math.round(Math.min(255,parseInt(c,16)*shade*tint[j])));poly(p,.43,`rgb(${rgb})`);if(o.hideTop&&f==='U'||o.only&&o.only!==f)poly(p,.45,'#070707');if(o.logo&&f==='U'&&i===4){poly(p,.13,'#345')}}}};
};
// Compare against the independent renderer, including all three sticker grids.
async function motion(green=false){
 const page=await browser.newPage();
 await page.route('**/corner.js',async route=>{
   const response=await route.fetch();
   const body=(await response.text()).replace('  function sample(ids,data){',`
     window.sampleFrame=(pose,data)=>{
       points=pose;
       const rows=quads.map(q=>sample(q,data));
       return {rows,matched:centreMatches(rows),hues:rows.map(row=>hueClass(row[4]))};
     };
     function sample(ids,data){`);
   await route.fulfill({response,body});
 });
 await page.goto('http://127.0.0.1:'+server.address().port+'/camera-trial.html');
 await page.evaluate(setup);
 const stats=await page.evaluate(green=>{
  let frames=0,worst=0,wrong=0;
  const c=CubeCheck.replay(CubeCheck.solved,"R U F D2 B' L2 R'");
  for(let run=0;run<2;run++){
   const track=GridTrack.create();
   for(let i=0;i<26;i++){
    const a=i*.22;
    const o={height:.53+.14*Math.sin(a),far:10+2*Math.sin(a),grow:.158+.016*Math.sin(a),dx:.065*Math.sin(a),dy:.03*Math.cos(a),turn:.17*Math.sin(a)};
    if(run)Object.assign(o,{height:.48+.06*Math.cos(a),far:6,grow:.14+.015*Math.cos(a),dx:-.065+.03*Math.sin(a)});
    // Keep the original moving-grid benchmark's physical pose and contrast.
    if(!green)o.turn+=Math.PI/2;
    view(c,colours,o);
    const pixels=framePixels(),fit=track.fit(pixels,720);
    if(!fit)continue;
    frames++;
    const target=corners(green?o:{...o,turn:o.turn-Math.PI/2});
    fit.points.forEach(([x,y],k)=>{worst=Math.max(worst,Math.hypot(x-target[k][0],y-target[k][1]))});
    // Test projected centres against the sticker measured at the true 3D position.
    const map=camera(o);
    const {rows:patches,matched,hues}=sampleFrame(fit.points,pixels);
    for(const [j,ids] of [[0,1,6,5],[5,6,3,4],[6,1,2,3]].entries()){
     const f=(green?'ULF':'UFR')[j];
     const [A,B,C,D]=ids.map(k=>fit.points[k]);
     for(let r=0;r<3;r++)for(let col=0;col<3;col++){
      const u=(col+.5)/3,v=(r+.5)/3;
      const pos=GridTrack.project([A,B,C,D])(u,v);
      const p=map.see(green&&j===0?testPlace(f,col,2-r):testPlace(f,r,col));
      const at=([x,y])=>4*((x*720|0)+720*(y*720|0));
      // Preserve the original single-pixel benchmark. For the new
      // perspective also check whether the scanner rejects edge samples.
      const patch=patches[j][3*r+col];
      const mismatch=rgb=>[0,1,2].some(k=>Math.abs(pixels[at(p)+k]-rgb[k])>10);
      if(!green&&mismatch(pixels.subarray(at(pos),at(pos)+3)))wrong++;
      if(green){
        // Centre rings sample around the logo, so compare the confirmed
        // colour rather than demanding a particular brightness.
        if(r===1&&col===1){
          if(matched[j]&&hues[j]!==f)wrong++;
        }else if(mismatch(patch.rgb)&&!patch.mixed&&patch.spread<=10)wrong++;
      }
     }
    }
   }
   const blank=new Uint8ClampedArray(720*720*4).fill(150);
   if(track.fit(blank,720))throw Error('tracked a blank wall');
  }
  return {frames,worst,wrong};
 },green);
 await page.close();
 console.log('moving grid',stats);
 assert.equal(stats.frames,52);assert(stats.worst<.05);assert.equal(stats.wrong,0);
}
// Feed the live camera an initially incorrect top, then the same view with
// seven corrected colours. Check what the player actually sees below it.
async function correctTop(){
 const page=await browser.newPage();
 try{
  page.setDefaultTimeout(8000);
  await page.goto('http://127.0.0.1:'+server.address().port+'/camera-trial.html');
  await page.evaluate(setup);
  const draw=(top,only,height)=>page.evaluate(([top,only,height])=>{
    view([6,3,0,7,4,1,8,5,2].map(i=>top[i]).join('')+'FRDLRBFLFBFRRFUUUUBBLLDDDURLFUFLBLBRBRFDBLURB',colours,{only,height,far:12,grow:.156});
  },[top,only,height]);
  const grid=()=>page.evaluate(()=>[...document.querySelectorAll('#live-readings div:first-child span')].map(s=>s.title).join(','));
  const expectTop=top=>page.waitForFunction(top=>[...document.querySelectorAll('#live-readings div:first-child span')].map(s=>s.title).join(',')===[...top].map(nameOf).join(','),top);
  const wrong='RUURUUUUU',right='DDRDUFLUD';
  await draw(wrong,'U',.63);
  await page.click('#two');await page.click('#ready-cube');
  await expectTop(wrong);
  await draw(right,'U',.63);
  await expectTop(right);
  const top=await grid();
  await draw(right,'L',.42);
  await page.waitForFunction(()=>document.querySelector('#corner progress').value===19);
  assert.equal(await grid(),top);
  console.log('ok corrected top retained with only the front visible',top);
 }catch(e){console.log(await page.locator('#live-readings').innerText(),await page.locator('#live-readings span').evaluateAll(ss=>ss.map(s=>s.title)));throw e}
 finally{await page.close()}
}
// Exercise the colour budget independently of the image detector.
async function colourBudget(){
 const page=await browser.newPage();
 try{
  await page.route('**/corner.js',async route=>{
    const response=await route.fetch();
    const body=(await response.text()).replace('  function excessColours(reading){',`
      window.testBudget=(first,view)=>{
        shots=first?[first]:[];
        const reading={values:[...view],uncertain:new Set()};
        const excess=excessColours(reading);
        return [excess,reading.uncertain.size];
      };
      function excessColours(reading){`);
    await route.fulfill({response,body});
  });
  await page.goto('http://127.0.0.1:'+server.address().port+'/camera-trial.html');
  const cases=await page.evaluate(()=>{
    const first='RRRRURRRR'+'FFFFFFFFF'+'UUUURUUUU';
    const back='BBBBBBBBB'+'LLLLLLLLL';
    return [
      testBudget('', 'RRRRURRRR'+'RRRFFFFFF'+'UUUURUUUU'),
      testBudget(first,'RRRRURRRR'+back),
      testBudget(first,'RRRRURRRR'+'R'+back.slice(1))
    ];
  });
  assert.deepEqual(cases,[[['R'],3],[[],0],[['R'],1]]);
  console.log('ok twelve blues, repeated top and combined excess');
 }finally{await page.close()}
}

// A false surplus in view 1 must not force the player to retake view 2.
async function targeted(){
 const page=await browser.newPage({viewport:{width:360,height:740}});
 page.setDefaultTimeout(15000);
 try{
  await page.goto('http://127.0.0.1:'+server.address().port+'/camera-trial.html');
  await page.evaluate(setup);
  const draw=(second,bad)=>page.evaluate(([second,bad])=>{
    const s=[...CubeCheck.solved];
    // Three bad stickers exceed the new two-reading repair budget.
    if(bad)for(const i of [18,21,24])s[i]='L';
    view(s.join(''),colours,{height:.54,far:10,grow:.165,second});
  },[second,bad]);
  await draw(false,true);
  await page.click('#two');await page.click('#ready-cube');
  await page.click('#accept-view');
  await page.waitForSelector('#turn-cube');
  await draw(true,false);await page.click('#turn-cube');
  await page.click('#accept-view');
  await page.waitForSelector('#other-view');
  assert.match(await page.innerText('#title'),/1\/2/);
  assert.equal(await page.locator('.rescan-guide').count(),0);
  assert.equal(await page.locator('#view-cube [data-square]').count(),18);
  assert(await page.locator('#view-cube [data-ring]').count()>0);
  for(const key of ['F1','F4','F7']){
    await page.locator('[data-square='+key+']').click();
    const red=page.locator('.choices [aria-label=Red]');
    if(!await red.isVisible())await page.click('#more-colours');
    await red.click();
  }
  assert.equal(await page.locator('#confirm-base').count(),0);
  await page.click('#accept-view');
  await page.waitForSelector('#confirm-base');
  assert.equal(await page.evaluate(()=>matches.length),0);
  await page.click('#confirm-base');
  assert(await page.evaluate(()=>matches.length===1&&matches[0]===CubeCheck.solved));
  console.log('ok coloured view 1 recovery after excess green, three edits, base confirmed');
 }catch(e){console.log((await page.innerText('body')).slice(0,380));throw e}
 finally{await page.close()}
}

// View 1 can be finished with zero visible top stickers. Check the actual
// turn prompt and final state rather than calling the completion rules.
async function sidesOnly(){
 const page=await browser.newPage({viewport:{width:360,height:740}});
 page.setDefaultTimeout(16000);
 try{
  await page.goto('http://127.0.0.1:'+server.address().port+'/camera-trial.html');
  await page.evaluate(setup);
  const draw=second=>page.evaluate(second=>{
    window.testCube=CubeCheck.replay(CubeCheck.solved,"F R U'");
    view(testCube,colours,{height:.54,far:10,grow:.165,second,hideTop:!second});
  },second);
  await draw(false);await page.click('#two');await page.click('#ready-cube');
  await page.click('#accept-view');
  await page.waitForSelector('#turn-cube');
  await draw(true);await page.click('#turn-cube');
  await page.click('#accept-view');
  await page.waitForSelector('#confirm-base');
  assert.equal(await page.evaluate(()=>matches.length),0);
  await page.click('#confirm-base');
  assert(await page.evaluate(()=>matches[0]===testCube));
  const [first,second]=JSON.parse(await page.inputValue('#log textarea')).faceTiming;
  // Only the centre is implied. No surrounding top colours are invented.
  assert.equal(first.faces.top.known,1);
  assert(first.faces.top.centreMs>0);
  assert(JSON.parse(await page.inputValue('#log textarea')).trace.events.some(e=>e[1]==='inferredCentre'&&e[2]==='U5'));
  assert.equal(second.faces.top.known,9);
  assert(first.endMs-Math.max(first.faces.left.finishMs,first.faces.right.finishMs)<150);
  for(const a of [first,second]){
    assert(a.firstFrameMs>=a.cameraMs&&a.firstOutlineMs>=a.firstFrameMs);
    assert(a.firstLockMs>=a.firstAnchorMs&&a.firstCentreMs>=a.firstLockMs);
    assert.equal(a.progress.at(-1)[0],a.endMs);
    assert.equal(a.progress.length,Math.ceil(a.endMs/1000));
  }
  console.log('ok hidden top collected in view 2',JSON.stringify(first));
 }finally{await page.close()}
}
await sidesOnly();
await targeted();
await motion();
await motion(true);
await correctTop();
await colourBudget();
const cube=async(page,moves)=>page.evaluate(m=>CubeCheck.replay(CubeCheck.solved,m),moves);
const scrambles=["R U2 F' L2 D B' R2 U F D2 L' B U' R F2 D' L B2","F R U' B2 L D' F2 R' U2 B L2 D R2 F' U B' D2 L'","R U F'"];
const poses={straight:{},'one face at a time':{},'shift right':{dx:.055,dy:.03},'smaller and left':{size:.8,dx:-.05,dy:.04},'larger':{size:1.08},'a little low':{height:-.07},'a little high':{height:.07},'nearer':{far:-3},'turned a little':{turn:.07},'off centre':{dx:.015,dy:-.012},'smaller':{size:.94},'warm lamp':{tint:[1,.85,.6]},'logo on white':{logo:true},'one side dark':{light:[1,.6,.95]}};
const names=Object.keys(poses),jobs=[...scrambles.map(m=>['straight',m]),...names.slice(1).map((n,i)=>[n,scrambles[i%2]])];let bad=0;const failed=[];
const one=async([pose,moves])=>{
 const page=await (await browser.newContext({viewport:{width:360,height:760}})).newPage();page.setDefaultTimeout(9000);const errors=[];page.on('pageerror',e=>errors.push(e.message));let step='start';
 try{
  await page.goto('http://127.0.0.1:'+server.address().port+'/camera-trial.html');await page.evaluate(setup);const c=await cube(page,moves);
  // The camera position whose picture lies closest to the yellow guide.
  const best=await page.evaluate(()=>{const P=[[.50,.08],[.91,.25],[.89,.73],[.5,.93],[.11,.73],[.09,.25],[.5,.46]];let b={e:9};for(let h=.3;h<1;h+=.02)for(let far=6;far<20;far+=1)for(let g=.14;g<.24;g+=.004)for(let dy=-.06;dy<.07;dy+=.01){const e=corners({height:h,far,grow:g,dy}).reduce((s,p,i)=>s+Math.hypot(p[0]-P[i][0],p[1]-P[i][1]),0)/7;if(e<b.e)b={e,height:h,far,grow:g,dy}}return b});
  if(pose==='straight'&&moves===scrambles[0])console.log(`the guide is ${(100*best.e).toFixed(1)}% of the picture from a real cube, seen from ${Math.round(best.height*57.3)}° up`);
  const p=poses[pose],o={...best,...p,height:best.height+(p.height||0),far:best.far+(p.far||0),grow:best.grow*(p.size||1),dy:best.dy+(p.dy||0)},draw=second=>page.evaluate(([c,o])=>view(c,colours,o),[c,{...o,second}]);
  const read=async second=>{
    if(pose==='one face at a time'){
      const faces=second?'URB':'ULF';
      for(let i=0;i<3;i++){
        await page.evaluate(([c,o])=>view(c,colours,o),[c,{...o,second,only:faces[i],dx:[-.012,.014,0][i],turn:[.03,-.03,.04][i]}]);
        if(i<2){
          const expected=i===0?9:19; // Two complete faces imply the remaining centre.
          await page.waitForFunction(n=>document.querySelector('#corner progress')?.value===n,expected);
          await page.waitForTimeout(1100);
          assert.equal(await page.locator('#corner progress').evaluate(e=>e.value),expected);
        }
      }
    }
    await page.click('#accept-view');
    await page.waitForSelector(second?'.bottom':'#title:text("2/2")');
    if(shots&&moves===scrambles[0])await page.screenshot({path:`${shots}/${pose}-${second?2:1}.png`});
  };
  if(pose!=='one face at a time')await draw(false);
  step='view 1';await page.click('#two');await page.click('#ready-cube');await read(false);
  step='view 2';await page.click('#turn-cube');if(pose!=='one face at a time')await draw(true);await read(true);
  step='base';
  let asked=0;
  while(await page.locator('.ask').count()){
    assert(++asked<=48);
    await page.evaluate(c=>{const i=Number(document.querySelector('.ask').dataset.index);document.querySelectorAll('.choices button')['URFDLB'.indexOf(c[i])].click()},c)
  }
  assert.equal(await page.evaluate(()=>matches.length),0);
  assert.equal(await page.getAttribute('.bottom','data-face'),'D');
  await page.click('#confirm-base');assert.equal(await page.evaluate(()=>matches.at(-1)),c);const log=JSON.parse(await page.inputValue('#log textarea'));
  assert.equal(log.faceTiming.length,2);
  for(const a of log.faceTiming){
    assert(a.firstCentreMs>0&&a.firstCentreMs<=a.endMs);
    assert(a.firstY.length===3&&a.firstY.every(Number.isFinite));
    for(const f of Object.values(a.faces)){
      assert(f.centreMs>=a.firstCentreMs&&f.centreMs<=a.endMs);
      if(f.known===9){
        assert(f.finishMs>=f.centreMs&&f.finishMs<=a.endMs);
        assert.equal(f.fromFirstMs,f.finishMs-a.firstCentreMs);
        assert(f.finishY.length===3&&f.finishY.every(Number.isFinite));
      }
    }
    if(pose==='one face at a time')assert(a.faces.right.fromFirstMs>1500);
  }
  assert.deepEqual(errors,[]);console.log('ok',pose,'·',asked,'questions')
 }catch(e){bad++;console.log('FAIL',pose,'·',moves.split(' ').length,'turns ·',step,'·',e.message.split('\n')[0].slice(0,190),await page.evaluate(()=>document.querySelector('#guidance')?.textContent||document.querySelector('#notice')?.textContent).catch(()=>''));if(shots)await page.screenshot({path:`${shots}/fail-${pose}.png`}).catch(()=>{})}
 await page.context().close().catch(()=>{})};
const queue=[...jobs];await Promise.all([1,2,3,4].map(async()=>{while(queue.length)await one(queue.shift())}));
console.log(jobs.length-bad,'of',jobs.length,'read correctly');process.exitCode=bad?1:0;await browser.close();server.close();

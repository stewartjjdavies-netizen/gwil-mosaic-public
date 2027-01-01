// Run from repo root with Playwright Chromium. Camera frames are drawn locally.
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
try{
 const p=await browser.newPage({viewport:{width:320,height:568}});
 p.setDefaultTimeout(6000);
 const errors=[];
 p.on('pageerror',e=>{console.error(e);errors.push(e.message)});
 await p.setContent('<video></video><canvas></canvas><main id="game"><div id="title">Game</div></main><dialog style="position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;padding:0;margin:0;border:0;overflow:auto"></dialog>');
 for(const path of ['cube-check.js','solver/complete.js','face-scan.js'])await p.addScriptTag({path});
 await p.evaluate(()=>{
  const host=document.querySelector('dialog');
  host.showModal();
  window.results=[];window.cancels=0;
  window.openFace=language=>window.handle=FaceScan.mount(host,{language,onConfirm:c=>results.push(c),onCancel:()=>cancels++});
  Object.defineProperty(navigator,'mediaDevices',{value:{getUserMedia:()=>new Promise(resolve=>window.grant=resolve)}});
 });
 for(const [lang,title] of [['cy','Dechreua gyda gwyrdd'],['zh-Hans','先扫绿色'],['es','Empieza por el verde'],['ja','緑'],['en','Start with green']]){
  await p.evaluate(lang=>{openFace(lang)},lang);
  assert((await p.innerText('dialog h1')).startsWith(title));
  assert(await p.evaluate(()=>document.querySelector('dialog').scrollWidth<=innerWidth));
  const exit=await p.locator('dialog #exit').boundingBox();
  const reset=await p.locator('dialog #reset').boundingBox();
  assert(exit.y<30&&Math.abs(exit.y-reset.y)<3&&exit.x+exit.width<=320&&exit.width>=44,lang);
  await p.click('dialog #exit');
 }
 assert.equal(await p.evaluate(()=>cancels),5);
 await p.evaluate(()=>{openFace('en')});
 await p.click('dialog .go');
 assert.equal(await p.evaluate(async()=>{
   handle.close();handle.close();
   const s=document.createElement('canvas').captureStream(10);grant(s);
   await new Promise(r=>setTimeout(r,50));return s.active
 }),false);
 await p.evaluate(()=>{
  window.real=CubeCheck.replay(CubeCheck.solved,"U R F2 L B2 D F R U2");
  window.calls=0;
  navigator.mediaDevices.getUserMedia=async()=>{
   calls++;
   const board=document.createElement('canvas');board.width=board.height=540;
   const x=board.getContext('2d'),fill={U:'#ffffff',R:'#1665cc',F:'#e72843',D:'#ffdf24',L:'#0ba062',B:'#ff811c'};
   const draw=()=>{
    const view=document.querySelector('dialog').firstChild.shadowRoot;
    const f='LFRBUD'[[...view.querySelectorAll('#steps button')].findIndex(b=>b.ariaCurrent==='true')];
    x.fillStyle='#764023';x.fillRect(0,0,540,540);
    for(let i=0;i<9;i++){
     const j=f==='U'?8-i:i;
     const a=72+132*(i%3),b=72+132*Math.floor(i/3);
     x.fillStyle='#142637';x.fillRect(a,b,132,132);
     x.fillStyle=fill[real['URFDLB'.indexOf(f)*9+j]];x.fillRect(a+4,b+4,124,124)
    }
   };
   draw();const stream=window.live=board.captureStream(15);
   const t=setInterval(()=>{if(!stream.active)clearInterval(t);else draw()},65);
   return stream
  };
  openFace('en')
 });
 assert.deepEqual(await p.locator('dialog #steps button').evaluateAll(nodes=>nodes.map(b=>b.ariaLabel)),
   ['Green','Red','Blue','Orange','White','Yellow']);
 // Check the actual transformed positions, independently of the colour reader.
 const checkPose=async(f,topLeft,bottomRight)=>{
   const corner=key=>p.locator('dialog .face[aria-hidden=false] [data-square="'+f+key+'"]').boundingBox();
   const a=await corner(topLeft),b=await corner(bottomRight);
   assert(a.x<b.x&&a.y<b.y,'review orientation '+f);
 };
 await p.click('dialog .go');
 for(let i=0;i<5;i++){
  await p.waitForSelector('dialog [data-face-confirm]');
  assert.equal(await p.locator('dialog [data-face-confirm]').textContent(),'Confirm');
  assert.equal(await p.evaluate(()=>live.active),i<4);
  await checkPose('LFRBU'[i],i===4?9:1,i===4?1:9);
  assert.equal(await p.evaluate(()=>results.length),0);
  await p.click('dialog .go');
 }
 await p.waitForSelector('dialog [data-face-confirm]');
 assert.equal(await p.locator('dialog [data-face-confirm]').textContent(),'Confirm');
 await checkPose('D',9,1);
 assert.equal(await p.evaluate(()=>results.length),0);
 await p.click('dialog .go');
 assert(await p.evaluate(()=>calls===1&&results.length===1&&results[0]===real&&cancels===5&&document.querySelector('#title').textContent==='Game'));
 // Two opposite red/orange errors. No one-square change fits. Once both
 // are fixed there are still two legal bases, so ask the player.
 const target='LDLLURFRDBUDRRBBLFUBLUFFBLLRUUFDDBBDUFRBLFRDUFRFLBURDD';
 await p.evaluate(c=>{
  const s=[...c];s[6]='B';s[9]='F';window.real=s.join('');
  openFace('en')
 },target);
 await p.click('dialog .go');
 for(let i=0;i<4;i++)await p.click('dialog [data-face-confirm]');
 // White is anchored by its centre/rim even if the sides are wrong.
 // It must reach review automatically, not require a tap while holding.
 await p.waitForSelector('dialog [data-face-confirm]',{timeout:12000});
 await p.click('dialog [data-face-confirm]');
 const ring=key=>p.locator('dialog .ring[data-square="'+key+'"]');
 assert.equal(await ring('U7').getAttribute('aria-label'),'U7 Orange');
 await p.click('dialog #steps [aria-label="Blue"]');
 assert.equal(await ring('R1').getAttribute('aria-label'),'R1 Red');
 await ring('R1').click();
 await p.click('dialog #choices button:text("Orange")');
 await p.click('dialog .go');
 if(!await ring('U7').count())await p.click('dialog #steps [aria-label="White"]');
 await ring('U7').click();
 await p.click('dialog #choices button:text("Red")');
 await p.click('dialog .go');
 const confirm=p.locator('dialog [data-face-confirm]');
 assert(await confirm.isDisabled());
 const marks=p.locator('dialog .ring span');
 assert.equal(await marks.count(),4);
 assert(await marks.evaluateAll(nodes=>nodes.every(n=>{
  let m=new DOMMatrix();
  for(let e=n;e;e=e.parentElement){
   const t=getComputedStyle(e).transform;
   if(t!=='none')m=new DOMMatrix(t).multiply(m)
  }
  return n.textContent==='?'&&Math.abs(m.a-1)<.001&&Math.abs(m.d-1)<.001
 })));
 await ring('D2').click();
 await p.click('dialog #choices button:text("White")');
 assert.equal(await p.evaluate(()=>results.length),1);
 await confirm.click();
 assert.equal(await p.evaluate(()=>results[1]),target);
 console.log('PASS two red/orange errors, cross-face hints, upright base questions and exact confirmed cube');
 assert.deepEqual(errors,[]);
 console.log('PASS five languages, close during permission, one stream, five reviews, explicit base and exact cube');
}finally{await browser.close()}

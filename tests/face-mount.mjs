// Run from repo root with Playwright Chromium. Camera frames are drawn locally.
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
try{
 const p=await browser.newPage({viewport:{width:360,height:740}});
 p.setDefaultTimeout(6000);
 const errors=[];
 p.on('pageerror',e=>{console.error(e);errors.push(e.message)});
 await p.setContent('<video></video><canvas></canvas><main id="game"><div id="title">Game</div></main><dialog></dialog>');
 for(const path of ['cube-check.js','solver/complete.js','face-scan.js'])await p.addScriptTag({path});
 await p.evaluate(()=>{
  const host=document.querySelector('dialog');
  host.showModal();
  window.results=[];window.cancels=0;
  window.openFace=language=>window.handle=FaceScan.mount(host,{language,onConfirm:c=>results.push(c),onCancel:()=>cancels++});
  Object.defineProperty(navigator,'mediaDevices',{value:{getUserMedia:()=>new Promise(resolve=>window.grant=resolve)}});
 });
 for(const [lang,title] of [['cy','Dechreua'],['zh-Hans','先扫'],['es','Empieza'],['ja','オレンジ'],['en','Start']]){
  await p.evaluate(lang=>{openFace(lang)},lang);
  assert((await p.innerText('dialog h1')).startsWith(title));
  assert(await p.evaluate(()=>document.querySelector('dialog').scrollWidth<=innerWidth));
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
    const f='BLFRUD'[[...view.querySelectorAll('#steps button')].findIndex(b=>b.ariaCurrent==='true')];
    x.fillStyle='#764023';x.fillRect(0,0,540,540);
    for(let i=0;i<9;i++){
     const j=f==='U'?[6,3,0,7,4,1,8,5,2][i]:i;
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
 await p.click('dialog .go');
 for(let i=0;i<5;i++){
  await p.waitForSelector('dialog .go:text("Confirm this face")');
  assert.equal(await p.evaluate(()=>live.active),i<4);
  assert.equal(await p.evaluate(()=>results.length),0);
  await p.click('dialog .go');
 }
 await p.waitForSelector('dialog .go:text("Confirm base")');
 assert.equal(await p.evaluate(()=>results.length),0);
 await p.click('dialog .go');
 assert(await p.evaluate(()=>calls===1&&results.length===1&&results[0]===real&&cancels===5&&document.querySelector('#title').textContent==='Game'));
 assert.deepEqual(errors,[]);
 console.log('PASS five languages, close during permission, one stream, five reviews, explicit base and exact cube');
}finally{await browser.close()}

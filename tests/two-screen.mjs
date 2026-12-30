// CHROMIUM=/path/to/chromium node tests/two-screen.mjs
import {createRequire} from 'node:module';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {faces,solved,turn,replay} from '../two/model.mjs';
import {swipe} from '../two/board.mjs';
const {chromium}=createRequire(import.meta.url)('playwright');
const base=new URL('../two/',import.meta.url);
const server=createServer(async(req,res)=>{
  const file=req.url.slice(1)||'index.html';
  if(!/^[a-z-]+\.(mjs|html|css)$/.test(file))return res.writeHead(404).end();
  try{
    const body=await readFile(new URL(file,base));
    const type=file.endsWith('.mjs')?'text/javascript':file.endsWith('.html')?'text/html':'text/css';
    res.writeHead(200,{'Content-Type':type+'; charset=utf-8'}).end(body);
  }catch{res.writeHead(404).end()}
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
let browser;
try{
  browser=await chromium.launch({executablePath:process.env.CHROMIUM});
  const origin='http://127.0.0.1:'+server.address().port+'/';
  const p=await browser.newPage({viewport:{width:320,height:568},deviceScaleFactor:2,isMobile:true,hasTouch:true});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.setDefaultTimeout(7000);
  const click=id=>p.locator('#'+id).tap();
  const wait=s=>p.waitForFunction(s=>document.querySelector('canvas').dataset.cube===s,s);
  const net=()=>p.locator('canvas').getAttribute('data-cube');
  const fit=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await p.goto(origin);
  await wait(solved);await fit();
  // True touch events via Chromium. Start over the lower right green sticker.
  const session=await p.context().newCDPSession(p);
  const gesture=async(dx,dy,cancel=false)=>{
    const b=await p.locator('canvas').boundingBox();
    const x=b.x+b.width/2,y=b.y+b.height*.745;
    const send=(type,touchPoints)=>session.send('Input.dispatchTouchEvent',{type,touchPoints});
    await send('touchStart',[{x,y}]);
    await send('touchMove',[{x:x+dx*.5,y:y+dy*.5}]);
    await send('touchMove',[{x:x+dx,y:y+dy}]);
    await send(cancel?'touchCancel':'touchEnd',[]);
  };
  await gesture(0,-40,true);await gesture(1,1);
  assert.equal(await net(),solved);
  await gesture(0,-50);
  await wait(turn(solved,'R'));
  await p.locator('#undo').click();await wait(solved);
  assert.equal(swipe(8,-45,-17),'U');
  assert.equal(swipe(10,-45,-17),"D'");
  assert.equal(swipe(8,0,-45),"L'");
  console.log('PASS touch swipe, cancellation, tap and animated undo');
  // Leave animation on. Inputs arrive more quickly than one 245 ms turn.
  const rapid=async moves=>p.evaluate(async moves=>{
    for(const m of moves){
      (m==='undo'?document.getElementById(m):document.querySelector('[data-move="'+m+'"]')).click();
      await new Promise(resolve=>setTimeout(resolve,90));
    }
    await new Promise(resolve=>setTimeout(resolve,350));
  },moves);
  await rapid(['U','U','U','U']);
  const four=await net();
  await click('reset');
  await click('paint');
  const first=p.locator('#net button').first();
  await first.click();
  await click('dismiss');await click('paint');
  const cancelLabel=await first.getAttribute('aria-label');
  await p.keyboard.press('Escape');await click('type');await click('dismiss');await click('paint');
  assert.deepEqual([four,cancelLabel,await first.getAttribute('aria-label')],
    [solved,'top upper left, white','top upper left, white']);
  assert.equal(await first.innerText(),'W');
  assert.equal(await p.locator('#swatches button').first().innerText(),'W 1');
  await click('erase');assert.match(await first.getAttribute('aria-label'),/blank/);
  await click('copy');await p.locator('#form .primary').click();
  await click('paint');assert.match(await first.getAttribute('aria-label'),/blank/);
  await click('dismiss');
  await rapid(['R','U',"y'",'F','undo']);
  assert.equal(await net(),replay(solved,"R U y'"));
  await click('reset');
  console.log('PASS rapid turns, holds, undo, Cancel and Escape draft recovery');
  await p.emulateMedia({reducedMotion:'reduce'});
  let expected=solved;
  for(const f of faces+'xyz')for(const d of ['',"'"]){
    const m=f+d;
    await p.locator('[data-move="'+m+'"]').tap();
    expected=turn(expected,m);await wait(expected);
  }
  assert.equal(expected,solved);
  await p.setViewportSize({width:390,height:844});await fit();
  await p.locator('[data-move="R"]').focus();
  await p.keyboard.press('Enter');await wait(turn(solved,'R'));
  await click('reset');await wait(solved);
  console.log('PASS face and hold keys, reduced motion, keyboard, 320 and 390 widths');
  const use=()=>p.locator('#form .primary').click();
  const start=async text=>{
    await click('type');await p.fill('#moves',text);await use();
  };
  // An HTML maxlength used to accept a different cube by losing the last turn.
  const overlong='R'.repeat(2000)+'U';
  await start(overlong);
  assert.equal(await p.inputValue('#moves'),overlong);
  assert.match(await p.innerText('#problem'),/2,000/);
  await click('dismiss');await wait(solved);
  await start('R2x');
  assert.match(await p.innerText('#problem'),/upper-case/);
  await click('dismiss');await wait(solved);
  const scramble="R U' F2",input=replay(solved,scramble);
  await start("RU′F2");await wait(input);
  await click('solve');await click('cancel');
  await wait(input);
  await click('solve');await p.waitForSelector('#steps span');
  const route=(await p.locator('#steps span').allTextContents()).map(m=>m.replace('′',"'"));
  assert.equal(route.length,3);
  await click('next');await wait(turn(input,route[0]));
  await click('prev');await wait(input);
  await click('auto');await click('auto');
  assert.equal(await net(),turn(input,route[0]));
  await click('restart');await wait(input);
  await click('auto');await wait(replay(input,route));
  assert.match(await p.innerText('#feedback'),/proven shortest/);
  await click('leave');await wait(input);
  console.log('PASS real solver worker, cancel/retry, single step, back, pause, restart, verified playback and return');
  await p.setViewportSize({width:320,height:568});
  await click('paint');await fit();await use();
  assert.match(await p.innerText('#problem'),/24/);
  await click('copy');await use();await wait(input);
  await click('paint');
  // Choose by accessible colour names and actually tap all four of each.
  const odd='UUUUBFRRFRFFDDDDLLLLRBBB';
  for(let i=0;i<6;i++){
    await p.locator('#swatches button').nth(i).tap();
    for(let k=0;k<24;k++)if(odd[k]===faces[i])await p.locator('#net button').nth(k).tap();
  }
  await use();await wait(odd);
  await click('solve');await p.waitForSelector('#steps span');
  await click('leave');await wait(odd);
  console.log('PASS manual colours on a narrow screen including legal odd swap');
  await p.evaluate(()=>localStorage.setItem('cubeQuest.scrambles.v1','untouched'));
  await start(scramble);await click('saved');
  const label='<img src=a onerror=alert(1)>';
  await p.fill('#name',label);await click('commit');
  await p.reload();await wait(solved);await click('saved');
  const action=label=>p.locator('#list').getByRole('button',{name:label,exact:true}).click();
  assert.equal(await p.innerText('#list b'),label);
  assert.equal(await p.locator('#list img').count(),0);
  assert.equal(await p.innerText('#list p'),scramble);
  await action('Rename');await p.fill('#name','Clockwork');await click('commit');
  await click('saved');await action('Open');await wait(input);
  await click('saved');await action('Rename');await action('Delete');await action('Cancel');
  await action('Delete');await action('Confirm delete');
  assert.equal(await p.locator('#list article').count(),0);
  assert.equal(await p.innerText('#commit'),'Save cube');
  assert.equal(await p.evaluate(()=>localStorage.getItem('cubeQuest.scrambles.v1')),'untouched');
  await click('closeList');
  console.log('PASS safe text, local save, reload, rename, reopen, delete and 3×3 isolation');
  await p.reload();await wait(solved);
  await start('F2');
  await p.route('**/worker.mjs',r=>r.fulfill({contentType:'text/javascript',body:'onmessage=()=>postMessage({moves:["U"]})'}));
  await click('solve');await p.getByText(/Solver unavailable/).waitFor();
  assert.equal(await net(),turn(solved,'F2'));
  await p.unroute('**/worker.mjs');
  await click('solve');await p.waitForSelector('#steps span');
  assert.equal(await p.innerText('#steps'),'F2');
  await click('auto');await wait(solved);
  await click('leave');await wait(turn(solved,'F2'));
  console.log('PASS corrupted worker answer rejected and fresh worker recovers');
  assert.deepEqual(errors,[]);
}finally{
  await browser?.close();
  server.close();
}

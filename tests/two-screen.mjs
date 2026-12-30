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
  assert.deepEqual(errors,[]);
}finally{
  await browser?.close();
  server.close();
}

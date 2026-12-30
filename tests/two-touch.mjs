import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {execFileSync} from 'node:child_process';
import {mkdtemp,rm,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {turn} from '../two/model.mjs';
const {chromium}=createRequire(import.meta.url)('playwright');
const dir=await mkdtemp(tmpdir()+'/two-swipes-');
let browser;
try{
  const file=dir+'/offline.html';
  await writeFile(file,execFileSync(process.execPath,[fileURLToPath(new URL('two-standalone.mjs',import.meta.url))]));
  const path=pathToFileURL(file).href;
  browser=await chromium.launch({executablePath:process.env.CHROMIUM});
  const errors=[];
  for(const [width,height,dpr] of [[320,568,1],[375,650,2.625],[390,844,3],[844,390,3.5],[412,916,1.25],[280,650,2]]){
    const p=await browser.newPage({hasTouch:true,isMobile:true,offline:true,viewport:{width,height},deviceScaleFactor:dpr,reducedMotion:'reduce'});
    p.on('pageerror',e=>errors.push(e.message));
    await p.goto(path);
    const c=await p.context().newCDPSession(p);
    const send=(type,touchPoints)=>c.send('Input.dispatchTouchEvent',{type,touchPoints});
    await p.evaluate(()=>document.querySelector('canvas').scrollIntoView({block:'center'}));
    const box=await p.locator('canvas').boundingBox();
    const size=Math.min(box.width,box.height)/7.65;
    const [cx,cy]=[box.x+box.width/2,box.y+box.height*.49];
    let count=0,fail=[],previous;
    // Project each visible sticker centre independently. The three
    // visible faces are top, right and front. Try both axes in both
    // directions at realistic fractional DPRs, including landscape.
    // Offset towards a seam without crossing it. Both sides of both
    // internal seams must pick the layer under the finger, even on black.
    for(const [du,dv] of [[1,1],[.055,1],[1,.055]])for(let i=0;i<12;i++){
      const u=i%2?1:-1,v=i%4<2?1:-1;
      const [a,b,d]=i<4?[u*du,1.99,-v*dv]:i<8?[1.99,v*dv,-u*du]:[u*du,v*dv,1.99];
      const x=cx+size*(.781*a-.625*d),y=cy+size*(.297*a-.88*b+.37*d);
      const plans=i<4?[[-50,-19,v===1?'B':"F'"],[40,-24,u===1?'R':"L'"]]:
          i<8?[[-40,24,v===1?'U':"D'"],[0,-50,u===1?'B':"F'"]]:
          [[-50,-19,v===1?'U':"D'"],[0,-50,u===1?'R':"L'"]];
      for(const [dx,dy,m] of plans)for(const sign of [1,-1]){
        const m2=sign===1?m:m.length===1?m+"'":m[0];
        const before=previous=await p.evaluate(()=>document.querySelector('canvas').dataset.cube);
        await send('touchStart',[{x,y}]);
        await send('touchMove',[{x:x+sign*dx*.56,y:y+sign*dy*.56}]);
        await send('touchEnd',[]);
        const after=await p.evaluate(()=>document.querySelector('canvas').dataset.cube);
        if(after!==turn(before,m2))fail.push([i,m2,Math.round(x),Math.round(y),before===after?'unchanged':'wrong']);
        count++;
      }
    }
    console.log(width+'×'+height+' at '+dpr+' DPR, '+count+' swipes');
    assert.equal(fail.length,0,fail.length+' misses, first '+JSON.stringify(fail[0]));
    // Chromium can suppress the very next native button click after
    // a fast flick, even though the swipe itself turned the right face.
    await p.waitForTimeout(90);
    await p.locator('#undo').tap();
    assert.equal(await p.getAttribute('canvas','data-cube'),previous,'Undo after a quick swipe');
    await p.close();
  }
  assert.deepEqual(errors,[]);
  console.log('PASS 288 centre and 576 gap gestures plus immediate Undo');
}finally{
  await browser?.close();
  await rm(dir,{recursive:true,force:true});
}

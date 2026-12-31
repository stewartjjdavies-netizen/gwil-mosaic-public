import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {execFileSync} from 'node:child_process';
import {mkdtemp,rm,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {axes,stickers,solved,turn,moves} from '../pyraminx/model.mjs';
import {camera,projectedStickers,candidates,classifySwipe,hitTest} from '../pyraminx/board.mjs';
const {chromium}=createRequire(import.meta.url)('playwright');
const dir=await mkdtemp(tmpdir()+'/pyraminx-');
let browser;
try{
  const file=dir+'/offline.html';
  await writeFile(file,execFileSync(process.execPath,[fileURLToPath(new URL('pyraminx-standalone.mjs',import.meta.url))]));
  browser=await chromium.launch({executablePath:process.env.CHROMIUM});
  const errors=[];let swipes=0,cancels=0,seamSwipes=0;
  for(const [width,height,dpr] of [[280,650,2],[320,568,1],[390,844,3],[844,390,2.625],[568,320,2]]){
    if(process.env.PYR_WIDTH&&width!==Number(process.env.PYR_WIDTH))continue;
    const p=await browser.newPage({hasTouch:true,isMobile:true,offline:true,viewport:{width,height},deviceScaleFactor:dpr,reducedMotion:'reduce'});
    p.on('pageerror',e=>errors.push(e.message));await p.goto(pathToFileURL(file).href);
    const canvas=p.locator('#board');
    const state=()=>canvas.getAttribute('data-puzzle');
    const view=async()=>JSON.parse(await canvas.getAttribute('data-view'));
    const tap=id=>p.locator('#'+id).tap();
    assert.equal(await state(),solved);
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    for(const m of moves){
      const before=await state();
      await p.locator('[data-move="'+m+'"]').tap();assert.equal(await state(),turn(before,m));
    }
    await tap('reset');assert.equal(await state(),solved);
    const initial=await view();
    await tap('right');await tap('up');assert.notDeepEqual(await view(),initial);assert.equal(await state(),solved);
    const session=await p.context().newCDPSession(p);
    const send=(type,touchPoints)=>session.send('Input.dispatchTouchEvent',{type,touchPoints});
    const gesture=async(x,y,dx,dy,cancel=false)=>{
      await send('touchStart',[{x,y}]);await send('touchMove',[{x:x+dx*.5,y:y+dy*.5}]);
      await send('touchMove',[{x:x+dx,y:y+dy}]);await send(cancel?'touchCancel':'touchEnd',[]);
    };
    for(let hold=0;hold<3;hold++){
      if(hold===0)await tap('view-reset');else await tap('right');
      await canvas.evaluate(e=>e.scrollIntoView({block:'center'}));
      const box=await canvas.boundingBox(),cam=camera(box.width,box.height,await view());
      const cells=projectedStickers(cam);
      const insets=cells.map(c=>({...c,points:c.points.map(p=>p.map((x,i)=>c.centre[i]+(x-c.centre[i])*.903))}));
      const seamPoint=cell=>{
        for(let edge=0;edge<3;edge++)for(const along of [.25,.5,.75])for(const near of [.93,.96,.98]){
          const a=cell.points[edge],b=cell.points[(edge+1)%3];
          const q=cell.centre.map((x,i)=>Math.round([box.x,box.y][i]+(1-near)*x+near*((1-along)*a[i]+along*b[i]))-[box.x,box.y][i]);
          if(hitTest(cells,q)===cell.id&&hitTest(insets,q)<0)return q;
        }
        return null;
      };
      // Real touches beginning on tip, centre and edge stickers, including
      // points in the seam. Use only unambiguous directions.
      for(const cell of cells){
        for(const c of candidates(cell.id,cam)){
          for(const sign of [1,-1]){
            const expected=c.move+(sign<0?"'":'');
            const [dx,dy]=c.vector.map(x=>x*sign*28);
            if(classifySwipe(cell.id,cam,dx,dy).move!==expected)continue;
            for(const seam of [false,true]){
              // Find an actual screen pixel outside every inset colour
              // triangle, but inside the intended full triangle.
              const q=seam?seamPoint(cell):cell.centre;
              if(!q)continue;
              const [x,y]=[box.x+q[0],box.y+q[1]];
              if(y<1||y>height-1||x+dx<1||x+dx>width-1||y+dy<1||y+dy>height-1)continue;
              const before=await state();
              await gesture(x,y,dx,dy);
              assert.equal(await state(),turn(before,expected),JSON.stringify({width,hold,id:cell.id,kind:stickers[cell.id].kind,x,y,dx,dy,expected,seam}));
              swipes++;if(seam)seamSwipes++;
            }
          }
        }
      }
      const candidate=cells.find(cell=>stickers[cell.id].kind!=='edge'&&candidates(cell.id,cam).length===1);
      const c=candidates(candidate.id,cam)[0], [x,y]=candidate.centre.map((v,i)=>v+[box.x,box.y][i]);
      let before=await state();
      await gesture(x,y,...c.vector.map(v=>v*35),true);
      assert.equal(await state(),before);cancels++;
      await gesture(x,y,1,1);assert.equal(await state(),before);
      // Undo immediately after swipe must be a genuine button tap.
      await gesture(x,y,...c.vector.map(v=>v*35));
      await tap('undo');assert.equal(await state(),before);
    }
    const before=await state(),beforeView=await view();
    await canvas.evaluate(e=>e.scrollIntoView({block:"center"}));
    const box=await canvas.boundingBox();
    const blankX=box.x+3,blankY=Math.max(30,box.y+30);
    assert(blankY<Math.min(height,box.y+box.height)-15);
    assert.equal(hitTest(projectedStickers(camera(box.width,box.height,await view())),[blankX-box.x,blankY-box.y]),-1,'orbit starts in blank canvas');
    await gesture(blankX,blankY,40,12);
    assert.equal(await state(),before);assert.notDeepEqual(await view(),beforeView);
    await tap('reset');
    await p.locator('[data-move="U"]').focus();await p.keyboard.press('Enter');assert.equal(await state(),turn(solved,'U'));
    await tap('undo');assert.equal(await state(),solved);
    await tap('scramble');assert.notEqual(await state(),solved);assert.equal(await p.locator('#undo').isDisabled(),true);
    if(width===390){
      await tap('reset');await tap('view-reset');await p.evaluate(()=>scrollTo(0,0));
      if(process.env.PYR_SCREENSHOT)await p.screenshot({path:process.env.PYR_SCREENSHOT,fullPage:true});
      await p.emulateMedia({reducedMotion:'no-preference'});
      const chain=['R','u',"B'","L'","r'","U'"];
      await p.evaluate(seq=>seq.forEach(m=>document.querySelector('[data-move="'+m+'"]').click()),chain);
      await p.waitForTimeout(240);assert.equal(await state(),chain.reduce(turn,solved));
      await tap('undo');assert.equal(await state(),chain.slice(0,-1).reduce(turn,solved));
    }
    console.log('PASS '+width+'×'+height+' at '+dpr+' DPR');
    await p.close();
  }
  assert.deepEqual(errors,[]);
  console.log({swipes,seamSwipes,cancels});
}finally{await browser?.close();await rm(dir,{recursive:true,force:true});}

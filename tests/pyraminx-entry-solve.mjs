import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {execFileSync} from 'node:child_process';
import {mkdtemp,rm,writeFile,readFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {solved,faceColours,stickers,turn,apply,inverse} from '../pyraminx/model.mjs';
import {parseMoves,fromMoves,flatFace} from '../pyraminx/input.mjs';
import {inspect,exactSolve} from '../pyraminx/solver.mjs';
import {verifyAnswer} from '../pyraminx/playback.mjs';
import {camera,projectedStickers,candidates,classifySwipe} from '../pyraminx/board.mjs';
const seq="R U' L B r u' B' l",scrambled=fromMoves(seq);
assert.deepEqual(parseMoves("RU’L B r u′ B'l"),seq.split(' '));
for(const bad of ["R2","R U' X","r''","R".repeat(1001),"r, u"])assert.throws(()=>parseMoves(bad));
for(let face=0;face<4;face++){
  const flat=flatFace(face),{top,left,right}=flat;
  assert.equal(new Set([face,top,left,right]).size,4);
  assert.equal(flat.cells.length,9);
  const area=flat.cells.reduce((sum,c)=>{
    const [a,b,d]=c.points;return sum+Math.abs((b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0]))/2;
  },0);
  assert(Math.abs(area-.5)<1e-10);
  if(face===0){
    assert(flat.inverted);
    for(const [axis,expected] of [[1,[0,0]],[2,[1,0]],[3,[.5,1]]]){
      const tip=flat.cells.find(c=>stickers[c.id].bands[axis]===2);
      assert(tip.points.some(p=>p[0]===expected[0]&&p[1]===expected[1]));
    }
  }
}
const answer=exactSolve(scrambled);
assert(verifyAnswer(scrambled,answer));
assert(!verifyAnswer(scrambled,{...answer,goal:scrambled}));
assert(!verifyAnswer(scrambled,{...answer,moves:[...answer.moves,'Z']}));
assert(!verifyAnswer(scrambled,{...answer,coreLength:answer.coreLength+1}));
const {chromium}=createRequire(import.meta.url)('playwright');
const dir=await mkdtemp(tmpdir()+'/pyraminx-solve-');
let browser;
try{
  const html=execFileSync(process.execPath,[fileURLToPath(new URL('pyraminx-standalone.mjs',import.meta.url))]);
  const file=dir+'/offline.html';await writeFile(file,html);
  const url=pathToFileURL(file).href;
  browser=await chromium.launch({executablePath:process.env.CHROMIUM});
  const errors=[];
  for(const [width,height] of [[320,568],[390,844],[568,320]]){
    const p=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true,offline:true,reducedMotion:'reduce'});
    p.on('pageerror',err=>errors.push(err.message));
    await p.goto(url);const state=()=>p.getAttribute('#board','data-puzzle');
    const tap=id=>p.locator('#'+id).tap();
    const use=()=>p.locator('#entry-form button[type=submit]').tap();
    const wait=()=>p.waitForFunction(()=>!document.getElementById('solution-result').hidden);
    const type=async value=>{await tap('type');await p.fill('#notation',value);await use();};
    await type("R2");
    assert.match(await p.locator('#entry-error').innerText(),/Invalid turn/);assert.equal(await state(),solved);
    await tap('cancel-entry');assert.equal(await state(),solved);
    await type(seq);assert.equal(await state(),scrambled);
    await tap('colours');
    assert.equal(await p.locator('[data-blank=true]').count(),9);
    await tap('fill-current');assert.equal(await p.locator('[data-blank=true]').count(),0);
    await tap('clear-colours');await p.locator('[data-colour=G]').tap();
    await p.locator('.flat-sticker').first().tap();
    await tap('cancel-entry');await tap('colours');
    assert.equal(await p.locator('[data-blank=true]').count(),8);
    await tap('clear-colours');await use();
    assert.match(await p.locator('#entry-error').innerText(),/36 stickers/);
    await tap('cancel-entry');assert.equal(await state(),scrambled);
    // Rebuild all 36 stickers via actual colour palette and triangle
    // centres; include a different valid scheme to check held-frame input.
    const scheme='GRBY';
    const coloured=[...scrambled].map(c=>scheme[faceColours.indexOf(c)]).join('');
    await tap('colours');await tap('clear-colours');
    for(const face of [3,1,2,0]){
      await p.selectOption('#face-choice',String(face));
      if(face===0){
        assert.match(await p.locator('#face-guide').innerText(),/Tip the top away/);
        assert.equal(await p.locator('.corner-label.bottom').innerText(),'B');
        assert.equal(await p.locator('.corner-label.upper-left').innerText(),'L');
        assert.equal(await p.locator('.corner-label.upper-right').innerText(),'R');
      }
      for(const c of flatFace(face).cells){
        await p.locator('[data-colour='+coloured[c.id]+']').tap();
        const b=p.locator('[data-sticker="'+c.id+'"]');
        await b.tap();
        assert.match(await b.getAttribute('aria-label'),new RegExp(({G:'Green',R:'Red',B:'Blue',Y:'Yellow'})[coloured[c.id]]+'$'));
      }
      if(width===390&&face===3&&process.env.PYR_ENTRY_SHOT)await p.screenshot({path:process.env.PYR_ENTRY_SHOT});
    }
    await use();assert.equal(await state(),coloured);
    await tap('solve');await wait();assert.equal(await state(),coloured);
    assert.equal(await p.locator('#turn-controls').isVisible(),false);
    const canvas=p.locator('#board'),view=async()=>JSON.parse(await canvas.getAttribute('data-view'));
    const session=await p.context().newCDPSession(p);
    const swipe=async()=>{
      await canvas.evaluate(e=>e.scrollIntoView({block:'center'}));
      const box=await canvas.boundingBox(),cam=camera(box.width,box.height,await view());
      const cell=projectedStickers(cam).find(c=>stickers[c.id].kind!=='edge'&&candidates(c.id,cam).length===1&&c.centre[0]+box.x>40&&c.centre[0]+box.x<width-40&&c.centre[1]+box.y>40&&c.centre[1]+box.y<height-40);
      assert(cell,'Visible swipe target');
      const dir=candidates(cell.id,cam)[0], [dx,dy]=dir.vector.map(v=>v*32);
      const x=box.x+cell.centre[0],y=box.y+cell.centre[1];
      assert.equal(classifySwipe(cell.id,cam,dx,dy).move,dir.move);
      await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
      await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+dx/2,y:y+dy/2}]});
      await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+dx,y:y+dy}]});
      await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
      return dir.move;
    };
    const initialView=await view();await swipe();assert.notDeepEqual(await view(),initialView);
    assert.equal(await state(),coloured);assert.equal(await p.locator('#status').innerText(),'Original position kept unchanged.');
    const result=exactSolve(coloured),moves=result.moves;
    assert.equal(await p.locator('#path li').count(),moves.length);
    for(const [i,m] of moves.entries())assert.equal(await p.locator('#path li').nth(i).innerText(),m);
    assert.match(await p.locator('#proof').innerText(),new RegExp(result.coreLength+' layer'));
    if(moves.length){await tap('next-step');assert.equal(await state(),turn(coloured,moves[0]));await tap('back-step');assert.equal(await state(),coloured);}
    await tap('auto-play');await tap('auto-play');const step=await state();
    await p.waitForTimeout(1100);assert.equal(await state(),step);
    await tap('restart');assert.equal(await state(),coloured);
    const nextTop=await p.locator('#next-step').evaluate(e=>e.getBoundingClientRect().top+scrollY);
    for(const [i,m] of moves.entries()){
      await tap('next-step');
      const top=await p.locator('#next-step').evaluate(e=>e.getBoundingClientRect().top+scrollY);
      assert(Math.abs(top-nextTop)<1.5,'Stable Next turn button during replay');assert.equal(await state(),apply(coloured,moves.slice(0,i+1)));
    }
    assert.equal(await state(),result.goal);assert.match(await p.locator('#step-status').innerText(),/Solved/);
    if(width===390&&process.env.PYR_SOLVE_SHOT){await tap('restart');await p.evaluate(()=>scrollTo(0,0));await p.screenshot({path:process.env.PYR_SOLVE_SHOT,fullPage:true});}
    await tap('exit-solve');assert.equal(await state(),coloured);
    const afterView=await view(),manual=await swipe();
    assert.equal(await state(),turn(coloured,manual));assert.deepEqual(await view(),afterView);
    await tap('undo');assert.equal(await state(),coloured);
    await tap('colours');assert.equal(await p.locator('[data-blank=true]').count(),9);await tap('cancel-entry');
    // Tip-only and zero-move cases.
    await type("u'");await tap('solve');await wait();assert.match(await p.locator('#proof').innerText(),/^0 layer turns \+ 1 tip turn$/);
    await tap('next-step');assert.equal(await state(),solved);await tap('exit-solve');
    assert.equal(await state(),fromMoves("u'"));
    await tap('reset');await tap('solve');await wait();assert.match(await p.locator('#step-status').innerText(),/Solved · 0/);
    await tap('exit-solve');await type(seq);await tap('solve');await tap('exit-solve');
    assert.equal(await state(),scrambled);
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await p.close();console.log('PASS',width+'×'+height,'typed input, 36 actual colour taps, offline worker and exact replay');
  }
  // Engine unavailable and forged worker output must not modify a puzzle.
  for(const kind of ['missing','forged']){
    const p=await browser.newPage({offline:true,reducedMotion:'reduce'});
    await p.addInitScript(kind=>{
      if(kind==='missing')window.Worker=function(){throw Error('missing worker')};
      else window.Worker=class{
        postMessage({id,state}){setTimeout(()=>this.onmessage({data:{kind:'answer',id,answer:{ok:true,moves:[],goal:state,coreLength:0,tipLength:0}}}),0)}
        terminate(){}
      };
    },kind);
    await p.goto(url);
    await p.click('#type');await p.fill('#notation',seq);await p.locator('#entry-form button[type=submit]').click();
    await p.click('#solve');
    await p.waitForFunction(()=>document.getElementById('solve-status').textContent.includes('retry'));
    assert.match(await p.locator('#solve-status').innerText(),kind==='missing'?/Could not start/:/did not pass/);
    await p.click('#exit-solve');assert.equal(await p.getAttribute('#board','data-puzzle'),scrambled);
    await p.close();
  }
  assert.deepEqual(errors,[]);
  console.log('PASS engine failure, forged answer, cancellation and original unchanged');
}finally{await browser?.close();await rm(dir,{recursive:true,force:true});}

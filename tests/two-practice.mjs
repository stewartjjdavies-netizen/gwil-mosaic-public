// CHROMIUM=/path/to/chromium node tests/two-practice.mjs
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtemp,writeFile,rm} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {tmpdir} from 'node:os';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {examples} from '../two/drills.mjs';
import {replay,turn,solved} from '../two/model.mjs';
const {chromium}=createRequire(import.meta.url)('playwright');
const out=await mkdtemp(tmpdir()+'/practice-');
let browser;
try{
  const file=out+'/practice.html';
  await writeFile(file,execFileSync(process.execPath,[fileURLToPath(new URL('two-standalone.mjs',import.meta.url)),'--practice']));
  browser=await chromium.launch({executablePath:process.env.CHROMIUM});
  const p=await browser.newPage({offline:true,hasTouch:true,isMobile:true,deviceScaleFactor:2,viewport:{width:320,height:568}});
  p.setDefaultTimeout(4000);
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('request',r=>{if(!r.url().startsWith('file:'))errors.push(r.url())});
  await p.goto(pathToFileURL(file).href);
  const click=id=>p.locator('#'+id).tap();
  const key=m=>p.locator('[data-move="'+m+'"]').tap();
  const fit=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  const wait=s=>p.waitForFunction(s=>document.querySelector('canvas').dataset.cube===s,s);
  await wait(examples[0].start);await fit();
  await click('help');await p.keyboard.press('Escape');
  await key('F');assert(await p.isDisabled('#show'));
  await click('undo');await wait(examples[0].start);
  await click('hint');
  assert.equal(await p.locator('[data-cue=true]').getAttribute('data-move'),'R');
  await key('y');await wait(turn(examples[0].start,'y'));
  assert.equal(await p.locator('[data-cue=true]').getAttribute('data-move'),'F');
  await click('show');await wait(replay(examples[0].start,'R y'));
  await click('again');await wait(examples[0].start);
  console.log('PASS offline page, wrong turn, undo, rotated hint, animated demonstration and reset');
  await p.emulateMedia({reducedMotion:'reduce'});
  for(const [level,{start,moves}] of examples.entries()){
    await wait(start);await fit();await click('hint');
    let pos=start;
    for(const [k,m] of moves.entries()){
      assert.equal(await p.locator('[data-cue=true]').getAttribute('data-move'),m);
      if('DLB'.includes(m[0]))assert.equal(await p.locator('#hiddenFaces .lit').count(),1);
      if(k%3===0)await click('show');
      else if(k%3===1)await key(m);
      else{await p.focus('[data-cue=true]');await p.keyboard.press('Enter')}
      pos=turn(pos,m);await wait(pos);
    }
    assert.equal(await p.getAttribute('#coach','data-mode'),'won');
    if(level===2)assert.equal(pos,solved);
    await click('undo');assert(await p.isVisible('#keys'));
    await click('show');await wait(pos);await click('nextExercise');
    if(level===0)await p.setViewportSize({width:390,height:844});
  }
  await wait(examples[0].start);
  assert.deepEqual(errors,[]);
  assert.equal(await p.evaluate(()=>localStorage.length),0);
  console.log('PASS all 37 guided turns, hidden-face cues, keyboard, goals, retry and no saved data');
}finally{
  await browser?.close();await rm(out,{recursive:true,force:true});
}

import {execFileSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {mkdtemp,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {fileURLToPath,pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import {turn,replay,solved} from '../two/model.mjs';

const {chromium}=createRequire(import.meta.url)('playwright');
const dir=await mkdtemp(tmpdir()+'/coach-');
let browser;
try{
  const file=dir+'/coach.html';
  await writeFile(file,execFileSync(process.execPath,[fileURLToPath(new URL('two-standalone.mjs',import.meta.url)),'--coach-harness']));
  browser=await chromium.launch({executablePath:process.env.CHROMIUM});
  const p=await browser.newPage({hasTouch:true,isMobile:true,viewport:{width:320,height:568},offline:true});
  p.setDefaultTimeout(4000);
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('request',r=>{if(!r.url().startsWith('file:'))errors.push(r.url())});
  await p.goto(pathToFileURL(file).href);
  const tap=s=>p.locator(s).tap();
  const wait=s=>p.waitForFunction(s=>document.querySelector('#guide canvas').dataset.cube===s,s);
  const start=replay(solved,"R U' F2");
  assert.equal(await p.locator('#teachCurrent').count(),0);
  await p.evaluate(start=>{
    const advise=(s,t)=>{
      const sequence=['F2','U',"R'"];
      const good=s===start&&t.every((m,k)=>m===sequence[k]);
      window.called=[s,t.slice()];
      return {stage:'layer',say:good?'insert':'lost',at:good?t.length:0,of:good?3:0,
        ring:good?[3,4,9,18]:[],moves:good?sequence.slice(t.length):[],done:[],back:good?[]:["y'"]};
    };
    window.installPocketCoach(advise);
    window.installPocketCoach(advise);
  },start);
  assert.equal(await p.locator('#teachCurrent').count(),1);
  await tap('#type');await p.fill('#moves',"R U' F2");await tap('#form .primary');
  await tap('#saved');await p.fill('#name','Original');await tap('#commit');
  const saves=()=>p.evaluate(()=>JSON.stringify(localStorage));
  const before=await saves();
  await tap('#teachCurrent');await wait(start);
  const hint=s=>tap('#guide .'+s);
  assert.equal(await p.locator('#guide .turns span').count(),0);
  await hint('hint');
  assert.equal(await p.locator('#guide .turns span').count(),3);
  assert.equal(await p.locator('#guide .marked').count(),1);
  assert(await p.evaluate(()=>document.querySelector('#guide').scrollWidth<=document.querySelector('#guide').clientWidth));
  await hint('show');await wait(turn(start,'F2'));
  await tap('[data-action="y"]');await wait(replay(start,'F2 y'));
  assert(await p.isVisible('#guide .resume'));
  await hint('back');await wait(turn(start,'F2'));
  assert.equal(await p.locator('#guide .turns span').count(),2);
  await tap('[data-action="D"]');await hint('resume');
  assert.deepEqual(await p.evaluate(()=>window.called),[replay(start,'F2 D'),[]]);
  await hint('reset');await wait(start);
  await hint('show');await hint('show');await hint('show');await wait(solved);
  assert(await p.isVisible('#guide .finish'));
  await hint('back');await wait(turn(solved,'R'));
  await tap('[data-action="R\'"]');await wait(solved);
  await hint('finish');
  assert.equal(await p.getAttribute('#play canvas','data-cube'),start);
  assert.equal(await saves(),before);
  await tap('#teachCurrent');await wait(start);await p.keyboard.press('Escape');
  assert.equal(await p.isVisible('#guide'),false);
  assert.deepEqual(errors,[]);
  console.log('PASS offline grouped hints, wrong turn, rotation, undo, carry on, restart, solve and original unchanged');
}finally{await browser?.close();await rm(dir,{recursive:true,force:true})}

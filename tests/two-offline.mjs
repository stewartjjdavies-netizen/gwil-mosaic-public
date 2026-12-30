import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {mkdtemp,rm,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {solved,turn} from '../two/model.mjs';
const {chromium}=createRequire(import.meta.url)('playwright');
const tmp=await mkdtemp(tmpdir()+'/two-');
let browser;
try{
  const file=tmp+'/pocket.html';
  await writeFile(file,execFileSync(process.execPath,[fileURLToPath(new URL('two-standalone.mjs',import.meta.url))]));
  browser=await chromium.launch({executablePath:process.env.CHROMIUM});
  const page=await browser.newPage({offline:true,viewport:{width:360,height:780},isMobile:true,hasTouch:true});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
  page.setDefaultTimeout(6000);
  await page.goto(pathToFileURL(file).href);
  const wait=s=>page.waitForFunction(s=>document.querySelector('canvas').dataset.cube===s,s);
  await wait(solved);
  await page.tap('[data-move=F]');await wait(turn(solved,'F'));
  await page.tap('#saved');await page.fill('#name','Offline phone');await page.tap('#commit');
  await page.reload();await wait(solved);
  await page.tap('#saved');await page.getByRole('button',{name:'Open',exact:true}).tap();
  await wait(turn(solved,'F'));
  await page.tap('#solve');await page.waitForSelector('#steps span');
  assert.equal(await page.innerText('#steps'),'F′');
  await page.tap('#next');await wait(solved);
  assert.deepEqual(errors,[]);
  console.log('PASS standalone HTML, offline reload, saved position and animated worker solve');
}finally{
  await browser?.close();await rm(tmp,{recursive:true,force:true});
}

// Run against the real v79 library in a separate tab, in an empty
// temporary browser context. No production domain or player data.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {readFile} from 'node:fs/promises';
import {replay,solved} from '../two/model.mjs';
const {chromium}=createRequire(import.meta.url)('playwright');
const load=name=>readFile(new URL('../'+name,import.meta.url),'utf8');
const root='http://localhost/';
const trial=execFileSync(process.execPath,[fileURLToPath(new URL('two-standalone.mjs',import.meta.url))]);
const bodies=new Map([['2',trial],['3','<!doctype html><script src="/cube-check.js"></script><script src="/library.js"></script>'],
  ['library.js',await load('library.js')],['cube-check.js',await load('cube-check.js')]]);
const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
try{
  const ctx=await browser.newContext({viewport:{width:360,height:740},hasTouch:true,isMobile:true});
  const errors=[];
  await ctx.route('**/*',async route=>{
    const path=route.request().url().slice(root.length);
    if(!route.request().url().startsWith(root)||!bodies.has(path)){errors.push(path);return route.abort()}
    await route.fulfill({contentType:path.endsWith('.js')?'text/javascript':'text/html',body:bodies.get(path)});
  });
  async function tab(n){
    const p=await ctx.newPage();
    p.setDefaultTimeout(3500);
    p.on('pageerror',e=>errors.push(e.message));
    await p.goto(root+n);
    return p;
  }
  const old=await tab(3);
  const add=async m=>old.evaluate(m=>{
    const cube=CubeCheck.replay(CubeCheck.solved,[m]);
    return CubeLibrary.add({name:'3×3 '+m,cube});
  },m);
  const first=await add('R');
  assert(first);
  const backup=await old.evaluate(()=>CubeLibrary.backup());
  const legacy=()=>old.evaluate(()=>localStorage.getItem('cubeQuest.scrambles.v1'));
  const before=await legacy();
  assert.equal(backup.entries.length,1);
  const a=await tab(2),b=await tab(2);
  const save=async (p,m)=>{
    await p.click('#type');await p.fill('#moves',m);await p.click('#form .primary');
    await p.click('#saved');await p.fill('#name','2×2 '+m);await p.click('#commit');
  };
  await Promise.all([save(a,'F'),save(b,'U')]);
  assert.equal(await legacy(),before);
  const raw=()=>old.evaluate(()=>Object.entries(localStorage).filter(([key])=>key.startsWith('cubeQuest.scrambles.2x2.v1.')).sort());
  const two=await raw();
  assert.equal(two.length,2);
  assert.deepEqual(two.map(([,v])=>JSON.parse(v).cube).sort(),['F','U'].map(m=>replay(solved,m)).sort());
  const second=await add('U');
  assert(second&&first!==second);
  for(const n of [1,2]){
    const result=await old.evaluate(data=>CubeLibrary.restore(data),backup);
    assert.equal(result.added,0);
    assert.deepEqual(await raw(),two);
  }
  assert.equal((await old.evaluate(()=>CubeLibrary.backup())).entries.length,2);
  const after=await legacy();
  // A stale tab must never silently delete a cube renamed in the other one.
  for(const p of [a,b])await p.click('#saved');
  const row=p=>p.locator('article').filter({hasText:'2×2 F'});
  const press=(p,name)=>row(p).getByRole('button',{name,exact:true}).click();
  await press(b,'Delete');
  await press(a,'Rename');await a.fill('#name','Changed');await a.click('#commit');
  await press(b,'Confirm delete');
  assert.match(await b.innerText('#saveError'),/changed/);
  assert.equal((await raw()).length,2);
  assert.equal(await legacy(),after);
  assert.deepEqual(errors,[]);
  console.log('PASS old tab add, two simultaneous 2×2 saves, repeated older backup restore and stale delete');
}finally{await browser.close()}

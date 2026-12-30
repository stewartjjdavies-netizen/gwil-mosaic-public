// node tests/two-coach-real.mjs /path/to/the/checked-out/two/advice.js
// Exercises the real adviser without merging either branch.
import {execFileSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {mkdtemp,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {fileURLToPath,pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import {turn,replay,solved} from '../two/model.mjs';
import {completed} from '../two/input.mjs';

const {chromium}=createRequire(import.meta.url)('playwright');
const path=process.argv[2];
if(!path){console.log('SKIP real coaching. Pass a local path to advice.js from #48.');process.exit(0)}
const dir=await mkdtemp(tmpdir()+'/advise-');
let browser;
try{
  const file=dir+'/taught.html';
  await writeFile(file,execFileSync(process.execPath,[fileURLToPath(new URL('two-standalone.mjs',import.meta.url)),'--with-advice',path]));
  browser=await chromium.launch({executablePath:process.env.CHROMIUM});
  const p=await browser.newPage({offline:true,viewport:{width:320,height:568},hasTouch:true,isMobile:true,deviceScaleFactor:2});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('request',r=>{if(!r.url().startsWith('file:'))errors.push(r.url())});
  p.setDefaultTimeout(5000);
  await p.goto(pathToFileURL(file).href);
  const tap=s=>p.locator(s).tap();
  const wait=pos=>p.waitForFunction(pos=>document.querySelector('#guide canvas').dataset.cube===pos,pos);
  const type=async m=>{await tap('#type');await p.fill('#moves',m);await tap('#form .primary')};
  await type('U2');await tap('#teachCurrent');await tap('#guide .hint');
  assert.deepEqual(await p.locator('#guide .turns span').allTextContents(),['U','U']);
  await tap('#guide .show');await wait(turn(solved,"U'"));
  await tap('#guide .show');await wait(solved);
  await tap('#guide .finish');
  assert.equal(await p.getAttribute('#play canvas','data-cube'),turn(solved,'U2'));
  await p.emulateMedia({reducedMotion:'reduce'});
  const moves="R U' F2 B L2 D R",start=replay(solved,moves);
  await type(moves);await tap('#saved');await p.fill('#name','Example');await tap('#commit');
  await p.reload();await tap('#saved');await p.getByRole('button',{name:'Open',exact:true}).tap();
  const saved=await p.evaluate(()=>JSON.stringify(localStorage));
  await tap('#teachCurrent');await wait(start);await tap('#guide .hint');
  const result=await p.evaluate(()=>{
    const q=s=>document.querySelector('#guide '+s);
    const state=()=>q('canvas').dataset.cube;
    const path=[],headings=new Set();
    let lost=false,undo=false;
    function change(b,m){
      const before=state();q(b).click();path.push([before,m,state()]);
    }
    for(let i=0;i<175;i++){
      if(!q('.finish').hidden)break;
      if(q('.show').hidden)throw Error(q('.callout').innerText);
      if(q('.callout').innerText.includes('undefined'))throw Error('Missing label');
      const dialog=document.querySelector('#guide');
      if(dialog.scrollWidth>dialog.clientWidth+1)throw Error('Horizontal overflow');
      headings.add(q('h2').textContent);
      if(i%7===1)change('[data-action="y"]','y');
      if(!lost&&q('.turns span')&&q('.turns').children.length>1){
        for(const b of q('.faces').children){
          const old=state();
          b.click();
          const recover=!q('.resume').hidden;
          q('.back').click();
          if(state()!==old)throw Error('Undo changed the hold');
          if(recover){
            lost=true;
            b.click();
            const off=state();q('.resume').click();
            if(state()!==off||!q('.back').disabled||q('.show').hidden)throw Error('Bad restart');
            q('.reset').click();q('.hint').click();path.length=0;
            break;
          }
        }
      }
      const first=q('.turns span').textContent;
      const cue=q('button.cue');
      if(!cue||cue.textContent!==first)throw Error('Hint '+first+' differs from button '+cue?.textContent);
      const step=cue.dataset.action;
      change('.show',step);
      if(!undo&&i>4){
        const after=state();q('.back').click();q('.show').click();
        if(after!==state())throw Error('Replay changed the result');
        undo=true;
      }
    }
    return {path,lost,undo,headings:[...headings],end:state()};
  });
  assert(result.lost&&result.undo);
  assert.deepEqual(result.headings.slice(0,3),['Make the white layer','Place the yellow corners','Twist the last corners']);
  assert.equal(result.path[0][0],start);
  let s=start;
  for(const [before,m,after] of result.path){assert.equal(before,s);s=turn(s,m);assert.equal(after,s)}
  assert(completed(s)&&s===result.end);
  await tap('#guide .finish');
  assert.equal(await p.getAttribute('#play canvas','data-cube'),start);
  assert.equal(await p.evaluate(()=>JSON.stringify(localStorage)),saved);
  assert.deepEqual(errors,[]);
  console.log('PASS real adviser offline, saved lesson, wrong turns, recovery, skipped-stage check, unchanged storage',result.path.length,result.headings);
}finally{await browser?.close();await rm(dir,{recursive:true,force:true})}

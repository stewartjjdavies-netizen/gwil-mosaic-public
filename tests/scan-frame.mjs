// Run with node tests/scan-frame.mjs. Optionally pass the v77 corner.js path
// to compare the actual old callback as well as the original sticker order.
import {createRequire} from 'node:module';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
async function run(file,old){
 const p=await browser.newPage({viewport:{width:320,height:568}});
 await p.setContent('<main></main>');
 for(const path of ['cube-check.js','solver/complete.js','tracker.js'])await p.addScriptTag({path});
 const code=(await readFile(file,'utf8')).replace('function showReading(reading){',
   'window.capture=s=>showReading({values:[...s],uncertain:new Set()});function showReading(reading){');
 await p.addScriptTag({content:code});
 return p.evaluate(old=>{
   Object.defineProperty(navigator,'mediaDevices',{value:{getUserMedia:()=>new Promise(()=>{})}});
   const results=[],host=document.querySelector('main');
   for(const [n,language] of ['en','cy','es','zh-Hans','ja'].entries()){
     const c=CubeCheck.replay(CubeCheck.solved,["R U F D2 B' L2 R'","U B R2 F L' D","F R U'","D2 L B2 F' U R2","L2 F R' D B U"][n]);
     const u=c.slice(0,9),r=c.slice(9,18),f=c.slice(18,27),d=c.slice(27,36),l=c.slice(36,45),b=c.slice(45);
     const rev=s=>[...s].reverse().join('');
     const legacy=[u+f+r,rev(u)+b+l];
     const top=[2,5,8,1,4,7,0,3,6].map(i=>u[i]).join('');
     const [first,second]=old?legacy:[top+l+f,rev(top)+r+b];
     CubeScan.mount(host,{language,onConfirm:v=>results.push(v)});
     const root=host.firstChild.shadowRoot,q=s=>root.querySelector(s);
     for(const [id,shot] of [['#ready-cube',first],['#turn-cube',second]]){
       const diagram=q(id+' svg'),fills=[...diagram.querySelectorAll('g')].map(g=>g.querySelectorAll('rect')[5].getAttribute('fill'));
       if(!diagram.ariaLabel||fills.length!==3||q(id).scrollWidth>q(id).clientWidth+1)throw Error(language+' diagram');
       q(id).click();window.capture(shot);
       for(const el of root.querySelectorAll('[data-cell][data-square]')){
         const i=Number(el.dataset.cell),key=el.dataset.square;
         if(shot[i]!==c['URFDLB'.indexOf(key[0])*9+Number(key[1])-1])throw Error(language+' '+key);
       }
       q('#accept-view').click();
     }
     for(let k=0;k<8&&!q('#confirm-base');k++){
       const at=Number(q('.ask').dataset.index);
       q('.choices').querySelectorAll('button')['URFDLB'.indexOf(c[at])].click();
     }
     const ids=[...root.querySelectorAll('.bottom button')].map(x=>Number(x.dataset.index)-27);
     if(ids.join('')!==(old?'012345678':'630741852')||results.length!==n)throw Error('base '+ids);
     q('#confirm-base').click();
     const [a,z]=legacy;
     const expected=a.slice(0,9)+a.slice(18)+a.slice(9,18)+d+z.slice(18)+z.slice(9,18);
     if(results[n]!==expected||results[n]!==c)throw Error('wrong cube '+language);
   }
   return results;
 },old);
}
try{
 const current=await run('corner.js',false);
 if(process.argv[2])assert.deepEqual(current,await run(process.argv[2],true));
 console.log('PASS five languages, both reviews, base orientation and 54 identical stickers per cube');
}finally{await browser.close()}

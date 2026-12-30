const {chromium}=require('playwright'), assert=require('node:assert/strict');
(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
try{
const p=await browser.newPage({viewport:{width:320,height:568},isMobile:true,hasTouch:true,offline:true});
p.setDefaultTimeout(2500);
const errors=[],requests=[];
p.on('pageerror',e=>errors.push(e.message));
p.on('request',r=>{if(!r.url().startsWith('file:')&&!r.url().startsWith('data:'))requests.push(r.url())});
await p.goto('file://'+require('node:path').resolve(__dirname,'../home-study/index.html'));
const issues=[],size={};
let tested=0;
for(const [width,height] of [[320,568],[360,740],[390,844],[412,920],[844,390]]){
 await p.setViewportSize({width,height});
 const report=await p.evaluate(()=>{
   const out=[],size={};let trials=0;
   const action=id=>document.querySelector('[data-action="'+id+'"]').click();
   const check=(ok,label)=>{if(!ok)out.push([innerWidth,variant,lang,returning,label])};
   const over=()=>[...document.querySelectorAll('button,section,nav,header,footer,dialog')].filter(el=>el.clientWidth&&el.scrollWidth>el.clientWidth+1).map(el=>el.dataset.action||el.id||el.tagName);
   for(variant of ['0','A','B','C','I'])for(lang of [0,1,2,3,4])for(returning of [false,true]){
     puzzle.solve=puzzle.learn=puzzle.saved=puzzle.race=3;render();trials++;
     check(document.documentElement.scrollWidth<=innerWidth,'wide');
     for(const key of over())check(false,key);
     if(!returning&&lang===0)size[variant]=Math.round(document.querySelector('main').getBoundingClientRect().bottom);
     check([...document.querySelectorAll('button')].every(b=>!b.clientHeight||b.getBoundingClientRect().height>=44),'short');
     if(variant==='I')continue;
     for(const i of ['Daily Scramble','Daily Solve','One Face','My records','Settings','solve','learn','Mosaic']){
       action(i);check(dlg.open,i);
       if(i==='solve')check(!!dlg.querySelector('[data-action="solve/Scan my cube"]'),'no scan');
       if(i==='learn')check(!!dlg.querySelector('[data-action="learn/Rate me"]'),'no assessment');
       for(const key of over())check(false,'dlg '+key);
       action('close')
     }
     if(variant==='0')continue;
     action('learn');action('learn2');action('learn/First layer');check(dlg.textContent.includes('2×2'),'lesson');action('close');
     check(puzzle.solve===3,'altered scan');action('size');action('solve2');
     check(!dlg.textContent.includes(tr('Scan my cube')),'fake scanner');
     action('solve/My scrambles');check(puzzle.saved===2,'saved');action('close');
     check(puzzle.learn===2&&puzzle.solve===2,'lost');
     action('size');action('solvep');check(!dlg.querySelector('[data-action="solve/Scan my cube"]'),'Pyraminx fake scanner');
     check(!dlg.querySelector('[data-action=solve4]'),'4x4 fake solver');action('solve/Type moves');check(dlg.textContent.includes(tr('Pyraminx')),'Pyraminx input');action('close');
     action('learn');action('learn4');check(!!dlg.querySelector('[data-action="learn/Parity practice"]'),'4x4 parity');check(!dlg.querySelector('[data-action="learn/First layer"]'),'4x4 incorrect course');
     action('learn/Parity practice');check(dlg.textContent.includes('4×4'),'4x4 parity route');action('close');
     action('learn');action('learnp');action('learn/Tips and centres');check(dlg.textContent.includes(tr('Pyraminx')),'Pyraminx learn');action('close');
     check(puzzle.solve==='p','Learn changed Solve');action('size');action('solve3');check(!!dlg.querySelector('[data-action="solve/Scan my cube"]'),'lost scanner');
     action('solve/Race');check(puzzle.race===3,'race frame');action('race2');action('race/Race');check(dlg.textContent.includes('2×2'),'race 2x2');action('close');
     check(puzzle.solve===3&&puzzle.learn==='p','race changed other activity');
     action('Mosaic');action('Mystery');check(dlg.textContent.includes('3×3'),'mosaic');action('close');
     if(returning){action('Continue picture');action('close')}
   }
   return {out,size,trials}
 });
 tested+=report.trials;issues.push(...report.out);size[width]=report.size;
}
console.log(issues.reduce((a,t)=>{a[t[4]]=(a[t[4]]||0)+1;return a},{}));console.log({tested,size,errors,requests,total:issues.length,sample:issues.slice(0,12)});
assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);assert.equal(issues.length,0);
await p.evaluate(()=>{variant='C';lang=0;returning=false;render()});
const click=key=>p.locator('[data-action="'+key+'"]').first().tap();
const angle=await p.evaluate(()=>angle);
await click('spin');assert.notEqual(angle,await p.evaluate(()=>angle));
await click('language');await click('lang1');await click('learn');await click('learn2');await click('learn/First layer');await click('close');
await click('B');await click('size');await click('solve3');await click('solve/Scan my cube');await click('close');
await click('I');await click('brand1');await click('A');
assert.match(await p.innerText('header'),/Gwil’s Cube Solver/);
assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);
console.log('PASS touch flow and brand comparison')
}finally{await browser.close()}
})()

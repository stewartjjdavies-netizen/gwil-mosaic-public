const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
try{
const p=await browser.newPage({viewport:{width:320,height:568},isMobile:true,hasTouch:true,offline:true,reducedMotion:'reduce'});
const errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.goto('file://'+path.resolve(__dirname,'../home-study/index.html'));
const results=[];
let count=0;let problems=[];
for(const [width,height] of [[280,650],[320,568],[360,740],[390,844],[844,390]]){
  await p.setViewportSize({width,height});
  const r=await p.evaluate(()=>{
    let failures=[],count=0,visible={};
    const act=id=>document.querySelector('[data-action="'+id+'"]').click();
    const scaleText=scale=>{
      const nodes=[...document.querySelectorAll('header *,main *,nav *,footer *,dialog *')].filter(e=>e instanceof HTMLElement&&e.tagName!=='CANVAS'&&e.tagName!=='IMG');
      const sizes=nodes.map(e=>[e,parseFloat(getComputedStyle(e).fontSize)]);
      for(const [e,size] of sizes)e.style.fontSize=size*scale+'px';
    };
    const clearText=()=>document.querySelectorAll('header *,main *,nav *,footer *,dialog *').forEach(e=>{if(e instanceof HTMLElement)e.style.removeProperty('font-size')});
    const clipping=()=>[...document.querySelectorAll('button,header strong,section,main,nav,dialog,footer')].filter(e=>e.clientWidth&&e.scrollWidth>e.clientWidth+1).map(e=>[e.dataset.action||e.id||e.tagName,e.scrollWidth,e.clientWidth]);
    for(const scale of [1,1.3,2])for(variant of ['0','A','B','C','I'])for(lang of [0,1,2,3,4])for(returning of [false,true]){
      clearText();puzzle.solve=puzzle.learn=puzzle.saved=puzzle.race=3;render();scaleText(scale);count++;
      const scan=clipping();if(scan.length||document.documentElement.scrollWidth>document.documentElement.clientWidth+1)failures.push({width:innerWidth,scale,variant,lang,returning,scan});
      if(scale===1&&!returning&&lang===0&&variant!=='I'){
        const buttons=['solve','Daily Scramble','Daily Solve','learn','Mosaic'];
        visible[variant]=buttons.map(id=>{const b=document.querySelector('[data-action="'+id+'"]');return [id,Math.round(b.getBoundingClientRect().top+scrollY)]});
      }
      if(variant==='I'||variant==='0')continue;
      // Also check the longest puzzle selector and all four Learn choices.
      clearText();act('size');act('solvep');scaleText(scale);count++;
      const a=clipping();if(a.length)failures.push({width:innerWidth,scale,variant,lang,panel:'Pyraminx',scan:a});
      act('close');clearText();act('learn');act('learn4');scaleText(scale);count++;
      const b=clipping();if(b.length)failures.push({width:innerWidth,scale,variant,lang,panel:'4x4 parity',scan:b});
      act('close');clearText();
    }
    return {failures,count,visible};
  });
  count+=r.count;problems.push(...r.failures);results.push({width,height,visible:r.visible});
}
console.log(JSON.stringify({count,results,problems:problems.length,breakdown:problems.reduce((a,p)=>{const k=[p.scale,p.variant].join('/');a[k]=(a[k]||0)+1;return a},{}),sample:problems.slice(0,20),errors},null,2));
assert.deepEqual(errors,[]);assert.equal(problems.length,0);
if(process.env.HOME_SHOTS){
  await p.setViewportSize({width:390,height:844});
  for(const variant of ['A','B','C','I']){
    await p.evaluate(v=>{window.scrollTo(0,0);eval('variant='+JSON.stringify(v)+';lang=0;returning=false;render()')},variant);
    await p.screenshot({path:process.env.HOME_SHOTS+'-'+variant+'.png',fullPage:true});
  }
}
console.log('PASS text scaling, shape selectors and five locales');
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

// Plays every lesson through in the other four languages, and nothing it says on the way is in English. Run with: node -r ./tests/classic-home.cjs tests/lesson-words.mjs
// It's long, so it can be shared out: PART=1/8 to PART=8/8 between them run everything. LANG_ONLY=cy and ONLY=cross pick some out.
import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';import {createServer} from 'node:http';import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url);
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1)||'index.html';try{s.setHeader('Content-Type',{html:'text/html',js:'text/javascript'}[n.split('.').pop()]||'application/octet-stream');s.end(await readFile(new URL(n,root)))}catch{s.statusCode=404;s.end()}}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));const url='http://127.0.0.1:'+server.address().port+'/',browser=await chromium.launch(),DAY=86400000,noon=Date.UTC(2026,11,29,12);
const order=['daisy','cross','righty','corner','lefty','middle','yellow','sune','edges','niklas','place','twist','facing','bend','finish','straight','pair','gold','last'];
async function player({width=390,height=844,now=noon,lang}={}){
 const context=await browser.newContext({viewport:{width,height},reducedMotion:'reduce',hasTouch:true,timezoneId:'UTC'}),errors=[];context.setDefaultTimeout(15000);
 // Keep a copy of each example, so the test can work out an answer without pressing Hint.
 await context.addInitScript(()=>Object.defineProperty(window,'CubeLearn',{configurable:true,set(v){
  const plan=v.lessons;v.lessons=kit=>{const r=plan(kit),find=r.own?.find;window.kit=kit;if(find)r.own.find=(now,...a)=>{window.held=now;return find(now,...a)};for(const c of Object.values(r))for(const k of ['make','fresh']){const f=c[k];c[k]=(...a)=>{window.rules=c;return window.example=f(...a)}}return r};
  Object.defineProperty(window,'CubeLearn',{value:v})}}));
 const tab=async()=>{const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));await page.clock.install({time:now});await page.goto(url);await page.waitForSelector('.versus');if(lang)await page.evaluate(l=>document.querySelector('#language button[lang="'+l+'"]').click(),lang);
  const t={page,keepAim:false,
   // Each lesson opens with where it's heading. Go past that, unless it's what's being tested. Buttons that go on wait a moment, in case of a double tap.
   tap:async(s,timeout)=>{await page.tap(`#solo [data-do=${s}]`,timeout?{timeout}:{});if(['learnGo','learnFirst','learnNext','learnOn','learnHint'].includes(s))await t.past()},
   // Each piece is introduced on a page of its own, too.
   past:async()=>{for(let n=0;!t.keepAim&&n<20&&await page.locator('#solo [data-do=learnReady]').count();n++){await page.evaluate(()=>document.querySelector('#solo [data-do=learnReady]')?.click());await page.clock.runFor(400)}},text:()=>page.innerText('#solo'),seen:s=>page.isVisible(s),saved:()=>page.evaluate(()=>window.single.backup().learn),
   // The sequence being done and its letters, whether it's on the path or, on your own, in blocks.
   row:()=>page.evaluate(()=>{const now=document.querySelector('#solo .trailNow');if(now)return now.innerText+(document.querySelector('#solo .trailTurns').innerText?':'+document.querySelector('#solo .trailTurns').innerText.replace(/\s+/g,''):'');return [...document.querySelectorAll('.learnRun>*')].map(e=>e.matches('.learnBlock')?e.querySelector('b').innerText+(e.matches('.open')?':'+[...e.querySelectorAll('span')].map(v=>v.innerText).join(''):''):e.innerText).join(' ')}),
   later:days=>page.clock.setFixedTime(now+days*DAY),
   // Press whatever is lit until the corner is in.
   follow:async hint=>{for(let n=0;n<80&&!await page.locator('.learnNext').count();n++){const k=page.locator('#solo .learnNow'),show=page.locator('#solo [data-do=learnShow]'),ready=page.locator('#solo [data-do=learnReady]');if(await ready.count()){await ready.tap();await page.clock.runFor(400)}else if(await k.count())await pressLit(t);else if(await show.count())await show.tap();else if(hint&&await page.locator('#solo [data-do=learnHint]:enabled').count())await page.tap('#solo [data-do=learnHint]');else await page.clock.runFor(300)}assert(await page.locator('.learnNext').count(),'never finished')},
   // What the chain says comes next, without pressing Show me.
   next:async()=>{await t.past();return page.evaluate(()=>{const el=(document.querySelector('#solo .learnRun .now')||document.querySelector('#solo .trailTurns .now')||document.querySelector('#solo .trailNow'))?.innerText.replace(/ cube| ×2/g,''),lit=document.querySelector('#solo .learnNow')?.dataset.do||{'⟲':'learnSpin0','⟳':'learnSpin1'}[document.querySelector('.learnBig b')?.innerText];
    // A page that's only for turning the whole cube has no path on it, just the lit key.
    if(!el&&lit)return {learnSpin0:'y',learnSpin1:"y'",learnOver:'x2'}[lit]||'RLUDFB'[lit.at(-1)]+(lit.startsWith('prime')?"'":'');return {'⟲':'y','⟳':"y'",'⇅':'x2'}[el]||el?.replace('′',"'")})},
   answer:()=>page.evaluate(()=>{const {start,goal}=window.example,out=[];let s=start;while(!rules.passed(start,s,goal))for(const m of rules.advise(s,start,goal).moves){out.push(m);s=kit.turn(s,m)}return out}),
   press:async(m,timeout)=>{await t.past();if(m==='x2')return t.tap('learnOver',timeout);for(let n=m.endsWith('2')?2:1;n--;)await t.tap(m[0]==='y'?'learnSpin'+(m==="y'"?1:0):(m.endsWith("'")?'prime':'side')+'RLUDFB'.indexOf(m[0]),timeout)},
   alone:async()=>{assert(!await page.locator('.learnNow').count(),'no prompts');for(const m of await t.answer()){if(await page.locator('.learnNext').count())break;await t.press(m,3000).catch(async e=>{if(!await page.locator('.learnNext').count())throw e})}await page.clock.runFor(1300);await page.waitForSelector('.learnNext')},
   open:async(skill='corner')=>{await t.tap('learn');await t.tap('learnOpen'+order.indexOf(skill))},
   lessonTo:async(step,skill)=>{await t.open(skill);await t.tap('learnGo');for(let k=0;k<step;k++){await t.follow();await t.tap('learnNext')}}};return t};
 return {tab,context,errors,close:async()=>{assert.deepEqual(errors,[]);await context.close()}}
}
// The corner is in before the last turn of its Righty, so the page can be over before that key is pressed. That's not a fault either.
// A step can finish between seeing the lit key and pressing it, and then the key is gone. Anything else is a fault.
const pressLit=t=>t.page.locator('#solo .learnNow').tap({timeout:3000}).then(()=>true,async e=>{if(await t.page.locator('.learnNext').count())return false;throw e});

const [part,parts]=(process.env.PART||'1/1').split('/').map(Number),all=['cy','es','zh-Hans','ja'].flatMap(lang=>order.map(skill=>[lang,skill])).filter(([l,k])=>(!process.env.LANG_ONLY||l===process.env.LANG_ONLY)&&(!process.env.ONLY||process.env.ONLY.split(',').includes(k)));let wrong=0;
// Sounds English: a small word that none of the four has, once the names have been taken out.
const english=(v,lang)=>{const bare=v.replace(/(Righty|Lefty|Sune|Niklas)s?/g,'');return /^(zh|ja)/.test(lang)?/[a-z]{3}/i.test(bare):/\b(the|is|to|and|of|it|you|your|that|turn|one|white|yellow|green|orange|front|left|right|once|twice|this|now|next|with|made|make|done|look|layers?|corners?|edges?|turns|cubes?|again|match(?:es)?|hold|keep|press|after|when|until|from|for|but|not|where|first|bring|put|solved?|finish(?:ed)?|only|both|daisy|cross|home)\b/i.test(bare)};
for(const [lang,skill] of all.filter((_,i)=>i%parts===part-1)){
 const g=await player({lang,width:320}),t=await g.tab(),p=t.page,left=new Set();t.keepAim=true;
 const look=async()=>{for(const v of await p.evaluate(()=>{const o=[],w=document.createTreeWalker(document.querySelector('#solo'),4);for(let n;n=w.nextNode();)if(n.data.trim()&&n.parentElement.checkVisibility()&&!n.parentElement.closest('style,script,svg'))o.push((n.parentElement.closest('p,small,b,button')||n.parentElement).innerText.trim());for(const e of document.querySelectorAll('#solo [aria-label]'))if(e.checkVisibility())o.push('@'+e.getAttribute('aria-label'));return [...new Set(o)]}))if(english(v,lang))left.add(v.replace(/\n/g,' / '));
  const wide=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(wide>0)left.add('wider than the screen by '+wide+': '+await p.evaluate(()=>[...document.querySelectorAll('#solo *')].filter(e=>e.getBoundingClientRect().right>innerWidth+1).map(e=>e.tagName+'.'+e.className+' '+e.textContent.slice(0,60)).slice(-3).join(' | ')))};
 await t.tap('learn');await p.tap('#solo [data-do=learnOpen'+order.indexOf(skill)+']');await look();await p.tap('#solo [data-do=learnGo]');
 // Steps with the key lit are pressed as shown. On your own, the first is done with hints, and the rest without, since those are the only ones that count.
 let steps=0,ended=false,hinted=0;for(let k=0;k<400&&!ended;k++){await look();
  const has=async s=>await p.locator('#solo [data-do='+s+']:enabled').count()>0;
  if(await has('learnReady'))await p.evaluate(()=>document.querySelector('#solo [data-do=learnReady]').click());
  else if(await has('learnNext')){steps++;if(hinted===1)hinted=2;await p.evaluate(()=>document.querySelector('#solo [data-do=learnNext]').click())}
  else if(await p.locator('#solo .learnNow').count())await p.locator('#solo .learnNow').first().tap({timeout:2000}).catch(()=>{});
  else if(await has('learnShow'))await p.tap('#solo [data-do=learnShow]');
  else if(hinted<2&&await has('learnHint')){hinted=1;await p.tap('#solo [data-do=learnHint]')}
  else if(hinted===2&&await has('learnHint'))for(const m of await t.answer()){if(await has('learnNext'))break;await t.press(m,3000).catch(()=>{});await p.clock.runFor(300)}
  await p.clock.runFor(400);ended=steps>1&&!await p.locator('#solo .learnArena,#solo [data-do=learnReady]').count()}
 await look();
 // And what to do on a cube of their own, from the last page.
 if(await p.locator('#solo [data-do=learnCube]').count()){await p.evaluate(()=>document.querySelector('#solo [data-do=learnCube]').click());await p.clock.runFor(400);await look();assert(await p.locator('#solo .learnHow li').count()>1)}else left.add('no page for a cube of their own');
 if(process.env.SHOW)console.log('LAST',(await p.innerText('#solo')).slice(0,500).replace(/\n/g,' / '));
 const ok=ended&&!left.size&&!g.errors.length;if(!ok)wrong++;
 console.log((ok?'ok   ':'FAIL ')+lang+' '+skill+': '+steps+' steps'+(ended?' to the end':', and stopped before the end')+(g.errors.length?' '+g.errors.join():''));for(const v of left)console.log('     '+v.slice(0,240));await g.context.close()}
await browser.close();server.close();process.exitCode=wrong?1:0;console.log(wrong?wrong+' wrong':'all passed');

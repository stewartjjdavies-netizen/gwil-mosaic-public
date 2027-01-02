// Teach me on my own cube, 3×3 and 2×2, all the way through in every language: nothing is left in English, and nothing is wider than a small phone.
// Run: node -r ./tests/classic-home.cjs tests/own-words.mjs. ONLY=ja-2x2 runs one, N=<cubes>
import {choose,enterColours,pressIn,typeIn} from './enter-kit.mjs';
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import assert from 'node:assert/strict';
import {replay,turn,solved,faces} from '../two/model.mjs';import {completed} from '../two/input.mjs';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),shots=process.argv[2],colour={U:'White',R:'Red',F:'Green',D:'Yellow',L:'Orange',B:'Blue'};
const types={html:'text/html',js:'text/javascript',mjs:'text/javascript'};
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1);try{if(n.includes('..'))throw 0;let b=await readFile(new URL(n,root));
 if(n==='quest.js'){const text=b.toString(),at='function learnGo(';assert.equal(text.split(at).length,2);b=text.replace(at,'window.peek=code=>eval(code);'+at)}
 s.setHeader('Content-Type',types[n.split('.').pop()]||'application/octet-stream');s.end(b)}catch{s.statusCode=404;s.end()}}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));const url='http://127.0.0.1:'+server.address().port+'/index.html',browser=await chromium.launch({executablePath:process.env.CHROMIUM});
let seed=17;const rnd=n=>(seed=seed*16807%2147483647)%n,cube=(n=16)=>{let s=solved;do for(let k=0;k<n;k++)s=turn(s,'URFDLBxyz'[rnd(9)]+['',"'",'2'][rnd(3)]);while(completed(s));return s};
const open=async(LANG,{size=[320,844],keep={}}={})=>{keep={'studio2.settings':JSON.stringify(LANG==='cy'?{cy:true}:{lang:LANG}),...keep};
 const context=await browser.newContext({viewport:{width:size[0],height:size[1]},hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce',deviceScaleFactor:shots?2:1}),p=await context.newPage(),errors=[];
 p.setDefaultTimeout(9000);p.on('pageerror',e=>errors.push(e.message));await p.addInitScript(keep=>{if(localStorage.getItem('test'))return;localStorage.setItem('test','1');localStorage.setItem('cubeQuest.firstMosaic.v1','1');for(const [k,v] of Object.entries(keep))localStorage.setItem(k,v)},keep);
 const start=async()=>{await p.goto(url);await p.waitForSelector('.versus');await p.evaluate(()=>peek('learnBeatFor=1e8'))};await start();
 const t={p,start,text:()=>p.innerText('#solo'),shot:n=>shots&&p.screenshot({path:shots+'/two-teach-'+n+'.png'}),
  tap:async s=>{if(await p.evaluate(()=>peek('phase')==='play'))await p.waitForFunction(()=>performance.now()-(peek('lesson?.since')||0)>360);await p.tap(`#solo [data-do=${s}]`)},
  has:s=>p.locator(`#solo [data-do=${s}]`).count(),
  // Start on a cube without typing it in.
  on:async c=>{await p.evaluate(c=>peek("mineStart({cube:'"+c+"',name:''},'2x2');openPage(learnMine)"),c)},
  // The cube on the page, as the solver writes it. Any colours, held as it's shown.
  shown:()=>p.evaluate(()=>peek('pocketAdvice().bare(lesson?learnNow():mineNow())')),
  kept:()=>p.evaluate(()=>JSON.parse(localStorage.getItem('cubeQuest.teach.2x2.v1'))),
  done:async()=>{assert.deepEqual(errors,[]);await context.close()}};
 return t};
// Follows every turn to the end by the game's own workings, and hands back what was on each page.
const walk=(p,at)=>p.evaluate(async at=>{
 const out=[],see=()=>{const s=document.querySelector('.learnSay');if(!s)return;const box=document.querySelector('#solo'),keys=document.querySelector('.learnTools')||document.querySelector('[data-do=learnNext]');
  out.push({stage:peek('lesson.stage'),all:[...document.querySelectorAll('#solo p,#solo b,#solo small,#solo button,#solo h2')].filter(e=>e.checkVisibility()).map(e=>e.innerText.trim()).concat([...document.querySelectorAll('#solo [aria-label]')].filter(e=>e.checkVisibility()).map(e=>'@'+e.getAttribute('aria-label'))),say:s.innerText.replace(/\n+/g,' | '),low:keys?Math.round(keys.getBoundingClientRect().bottom+scrollY):0,wide:document.documentElement.scrollWidth>innerWidth,stars:peek('lesson.meet?.length||0'),beat:peek('!!lesson.beat'),
   small:peek('model=>1')&&0,ring:peek('lesson.ring?.length||0')})};
 const turns=[];let n=0;peek('mineGo()');
 while(peek("phase==='play'")&&n++<700){
  see();if(peek('lesson.done')){peek('learnNext()');continue}
  if(peek('!!lesson.beat')){peek('learnBeatOver()');continue}
  peek('lesson.since=-1e6');const go=document.querySelector('[data-do=learnReady]');if(go){go.click();continue}
  if(peek('learnPassed()')){peek('clearTimeout(lesson.timer)');peek('learnDone()');continue}
  const before=peek('lesson.turns.length'),m=peek('(()=>{const c=learnChain();return c.turns[c.at]?.m})()');if(!m)return {out,turns,stuck:peek('lesson.turns.join(" ")')};
  peek('xy'.includes(m[0])?'mineSpin()':'learnTurn('+JSON.stringify(m)+')');turns.push(...peek('lesson.turns.slice('+before+')'));if(at&&turns.length>=at)return {out,turns}
 }
 return {out,turns,end:peek('phase'),kept:localStorage.getItem('cubeQuest.teach.2x2.v1')}},at);

await import('../cube-check.js');const K=globalThis.CubeCheck,mix=n=>K.replay(K.solved,Array.from({length:n},()=>'URFDLB'[rnd(6)]+['',"'",'2'][rnd(3)])),only=process.env.ONLY||'';let bad=0;
// Words that are only ever English. The names of the sequences are the same everywhere.
const english=/\b(the|your|and|turn|corners?|white|yellow|then|this|it’s|there|done|twice|once|front|back|home|what|edges?|cube|next|first|star)\b/i;
for(const lang of ['cy','es','zh-Hans','ja'])for(const size of ['3x3','2x2']){const name=lang+'-'+size;if(!name.includes(only))continue;const t=await open(lang),left=new Set,wide=new Set;let solved=0;
 for(let k=0;k<+(process.env.N||14);k++){const n=k%4?22:3;if(size==='2x2'){await t.on(cube(k%3?16:2));if(!(await t.kept()).skill)continue}else await t.p.evaluate(c=>peek("mineStart({cube:'"+c+"',name:''});openPage(learnMine)"),mix(n));
  const v=await walk(t.p);assert.equal(v.end,'learnt',name);solved++;for(const x of v.out){if(x.wide)wide.add(x.say);for(const a of x.all)if(english.test(a)||/^(zh|ja)/.test(lang)&&/[a-z]{3}/i.test(a.replace(/Righty|Lefty|Sune|Niklas/g,'')))left.add(a.replace(/\n/g,' / '))}}
 if(left.size||wide.size){bad++;console.log('FAIL '+name+'\n  in English: '+[...left].join('\n    ')+'\n  too wide: '+[...wide].join('\n    '))}else console.log('ok   '+name+', '+solved+' solved');await t.done()}
await browser.close();server.close();console.log(bad?bad+' failed':'all passed');process.exit(bad?1:0);

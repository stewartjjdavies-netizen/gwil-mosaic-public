// The two quicker ways, and the check for people who can already solve. Run with: node tests/quick.mjs [folder for pictures]
import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';import {createServer} from 'node:http';import {createRequire} from 'node:module';
import '../learn.js';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),shots=process.argv[2],{CubeLearn:L}=globalThis;
// The same separate cube as tests/learn.mjs: stickers are points in space, and a turn is a rotation of the ones in that layer.
const points=[];for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)for(let z=-2;z<=2;z++)if([x,y,z].filter(v=>Math.abs(v)===2).length===1)points.push([x,y,z]);
const at=new Map(points.map((p,i)=>[p.join(),i])),spin={x:([x,y,z])=>[x,z,-y],y:([x,y,z])=>[-z,y,x],z:([x,y,z])=>[y,-x,z]};
const layer={R:['x',p=>p[0]>0,1],L:['x',p=>p[0]<0,3],U:['y',p=>p[1]>0,1],D:['y',p=>p[1]<0,3],F:['z',p=>p[2]>0,1],B:['z',p=>p[2]<0,3],x:['x',()=>true,1],y:['y',()=>true,1],z:['z',()=>true,1]};
function turn(s,m){const [axis,on,n]=layer[m[0]],times=n*(m.endsWith("'")?3:m.endsWith('2')?2:1)%4;for(let k=times;k--;){const out=s.slice();points.forEach((p,i)=>{if(on(p))out[at.get(spin[axis](p).join())]=s[i]});s=out}return s}
const go=(s,moves)=>moves.reduce(turn,s),solved=points.map(p=>{const k=p.findIndex(v=>Math.abs(v)===2);return ['RO','WY','GB'][k][+(p[k]<0)]}),rules=L.lessons({points,turn,solved}),{bend,facing}=rules;
let seed=11;const random=()=>(seed=seed*16807%2147483647)/2147483647,pick=l=>l[random()*l.length|0],mix=n=>Array.from({length:n},()=>pick([...'URFDLB'])+pick(['',"'",'2']));
const colour=(s,...p)=>s[at.get(p.join())],near=(p,v)=>p.every((n,k)=>Math.sign(n)===v[k]);
// Marked again from the pieces themselves: every sticker of a piece matches the centre of the face it's on.
const face=(s,p)=>{const k=p.findIndex(v=>Math.abs(v)===2),q=[0,0,0];q[k]=p[k];return colour(s,...q)},home=(s,...v)=>points.every((p,i)=>!near(p,v)||s[i]===face(s,p));
const sides=[[0,1],[1,0],[0,-1],[-1,0]],ends=[[1,1],[1,-1],[-1,-1],[-1,1]],cross=s=>colour(s,0,-2,0)==='W'&&sides.every(([x,z])=>home(s,x,-1,z)),corners=s=>ends.filter(([x,z])=>home(s,x,-1,z)).length;
const lower=s=>cross(s)&&corners(s)===4&&ends.every(([x,z])=>home(s,x,0,z)),gold=s=>sides.map(([x,z])=>colour(s,x,2,z)==='Y'),count=m=>m.filter(v=>!'Uy'.includes(v[0])).length;
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1)||'index.html';try{s.setHeader('Content-Type',{html:'text/html',js:'text/javascript'}[n.split('.').pop()]||'application/octet-stream');s.end(await readFile(new URL(n,root)))}catch{s.statusCode=404;s.end()}}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));const url='http://127.0.0.1:'+server.address().port+'/',browser=await chromium.launch({executablePath:process.env.CHROMIUM});

const open=async({size=[390,844],calm=true}={})=>{
 const context=await browser.newContext({viewport:{width:size[0],height:size[1]},hasTouch:true,serviceWorkers:'block',deviceScaleFactor:shots?2:1,reducedMotion:calm?'reduce':'no-preference'}),errors=[];
 // Keep each example, so the test can work out its own answer.
 await context.addInitScript(()=>{localStorage.setItem('cubeQuest.firstMosaic.v1','1');Object.defineProperty(window,'CubeLearn',{configurable:true,set(v){const plan=v.lessons;v.lessons=kit=>{const r=plan(kit);window.kit=kit;window.all=r;for(const c of Object.values(r))for(const k of ['make','fresh'])if(c[k]){const f=c[k];c[k]=(...a)=>{window.now=c;return window.example=f(...a)}}return r};Object.defineProperty(window,'CubeLearn',{value:v})}})});
 const p=await context.newPage();p.setDefaultTimeout(9000);p.on('pageerror',e=>errors.push(e.stack));await p.goto(url);await p.waitForSelector('.versus');
 const t={p,tap:s=>p.tap(`#solo [data-do=${s}]`),text:()=>p.innerText('#solo'),shot:n=>shots&&p.screenshot({path:`${shots}/quick-${n}.png`}),saved:()=>p.evaluate(()=>single.backup().learn),fits:async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)),
  press:async m=>{for(let n=m.endsWith('2')?2:1;n--;)await t.tap(m[0]==='y'?'learnSpin'+(m==="y'"?1:0):(m.endsWith("'")?'prime':'side')+'RLUDFB'.indexOf(m[0]))},
  led:async()=>{for(let n=0;n<40&&!await p.locator('.learnNext').count();n++){const k=p.locator('#solo .learnNow');
   // The step can finish between seeing the lit key and pressing it, and then the key is gone. Anything else is a fault.
   if(await k.count())await k.first().tap({timeout:3000}).catch(async e=>{if(!await p.locator('.learnNext').count())throw e});await p.waitForTimeout(50)}},
  // Work it out by this lesson's rules, or by those of the lesson it belongs to, which is the long way.
  answer:(long)=>p.evaluate(long=>{const r=long?all[long]:now,{start,goal}=example,out=[];let s=start;while(!now.passed(start,s,goal))for(const m of r.advise(s,start,goal,out).moves){out.push(m);s=kit.turn(s,m);if(now.passed(start,s,goal))break}return out},long),
  alone:async(long)=>{const list=await t.answer(long);for(const m of list)await t.press(m);await p.waitForSelector('.learnNext');return list},
  done:async()=>{assert.deepEqual(errors,[]);await context.close()}};return t};
const tests={
 'the quick cross: every cross gets finished, one piece at a time, with no daisy and in fewer turns':()=>{
  const {straight}=rules;let quick=0,usual=0,worst=0,seen=0;const flat=l=>l.flatMap(m=>'yx'.includes(m[0])?[]:m.endsWith('2')?[m,m]:[m]).length;
  for(let n=0;n<240;n++){const {start}=n%4?straight.fresh(n%2,random):straight.make([{left:1,turns:1},{left:1,turns:2},{left:2},{left:4}][n/4%4],random);let s=start,out=[];assert(!cross(s));
   while(!cross(s)){const a=straight.advise(s,start,4,out);assert(a.moves.length,a.say);if(a.say==='piece'){assert.equal(a.moves.at(-1)[0],'F','it goes in at the front');assert(!a.moves.some(m=>m[0]==='B'))}
    const was=straight.left(s),[m]=a.moves;s=turn(s,m);out.push(m);if(a.say==='piece'&&a.moves.length===1)assert(straight.left(s)<4&&(a.path.length>3||straight.left(s)<=was),'one more is in');assert(out.length<40,'never ends')}
   assert(straight.passed(start,s));worst=Math.max(worst,flat(out));if(n%4){assert(!straight.long(out,start));quick+=flat(out);
    let t=start;const slow=[];for(const k of ['daisy','cross'])while(!rules.own.done(k,t)){const a=rules[k].advise(t,start,4,slow);for(const m of a.moves){t=turn(t,m);slow.push(m)}}usual+=flat(slow);seen+=straight.long(slow,start)}}
  console.log('   on average '+(quick/180).toFixed(1)+' quarter turns, or '+(usual/180).toFixed(1)+' through the daisy. Longest '+worst);assert(quick<usual*.75);assert(seen>100,'a whole daisy is the long way: '+seen);
  for(const e of [...straight.steps.map(v=>v.example),{}])assert(!cross(straight.make(e||{},()=>.5).start),'the picture is always made the same way');
  // A turn of their own part way through doesn't confuse it.
  for(let n=0;n<120;n++){const {start}=straight.fresh(true,random);let s=start,out=[];for(let k=0;!cross(s);k++){const [m]=k%5===3&&k<16?[pick(['R','D','F',"L'"])]:straight.advise(s,start,4,out).moves;s=turn(s,m);out.push(m);assert(out.length<70,'never ends')}}},
 'two at once: every corner goes in with its edge, in a few goes, and never disturbs what’s done':()=>{
  const {pair}=rules,flat=l=>l.filter(m=>m[0]!=='y').length,two=s=>ends.filter(([x,z])=>home(s,x,-1,z)&&home(s,x,0,z)).length;let quick=0,usual=0,worst=0,slowly=0;
  for(let n=0;n<160;n++){const e=n%4?{left:n%4===1?2:4}:pair.steps[n/4%4].example,{start}=n%4?pair.fresh(n%4>1,random):pair.make(e,random),begun=two(start);assert(cross(start));assert.equal(begun,4-(e.left||1));
   if(n%4===0)assert.equal(pair.advise(start,start,4,[]).say,e.say);let s=start,out=[],most=begun,these=0;
   while(!lower(s)){const a=pair.advise(s,start,4,out);assert(a.moves.length,a.say);
    if(a.from===0){assert(cross(s)&&two(s)>=most,'between goes everything done is still done');if(two(s)>most){most=two(s);these=0}if(a.say!=='turnTo'){these++;assert(a.moves.every(m=>'RUF'.includes(m[0])));assert(these<6,'one pair takes a few goes');
      const t=go(s,a.moves);assert(cross(t)&&two(t)>=most);if(a.say==='in')assert.equal(two(t),most+1,'the last go puts both in');else assert.equal(two(t),most,'and none of the others does')}}
    s=turn(s,a.moves[0]);out.push(a.moves[0]);assert(out.length<120,'never ends')}
   assert(pair.passed(start,s));assert(!pair.long(out,start));
   if(n%4>1){worst=Math.max(worst,flat(out));quick+=flat(out);let t=start;const slow=[];for(const k of ['corner','middle']){const from=t,past=[];while(!rules.own.done(k,t)){const a=rules[k].advise(t,from,4,past);for(const m of a.moves){t=turn(t,m);past.push(m);slow.push(...m.endsWith('2')?[m[0],m[0]]:[m])}}}usual+=flat(slow);slowly+=pair.long(slow,start)}}
  console.log('   all four take '+(quick/80).toFixed(1)+' quarter turns on average, or '+(usual/80).toFixed(1)+' one layer at a time. Longest '+worst);assert(quick<usual*.5);assert(slowly>65,'one layer at a time is the long way: '+slowly);
  for(const {example:e} of pair.steps)assert(cross(pair.make(e||{},()=>.5).start));
  // Turns of their own part way through, some of which break the cross: it finds the way back.
  let back=0;for(let n=0;n<80;n++){const {start}=pair.fresh(n%2,random);let s=start,out=[];for(let k=0;!pair.passed(start,s);k++){const a=pair.advise(s,start,4,out);assert(a.moves.length,a.say);back+=a.say==='back';const m=k%5===3&&k<31?pick(['R','D','F',"L'",'B',"U'",'y','x','R2']):a.moves[0];s=turn(s,m);out.push(m);assert(out.length<260,'never ends')}}assert(back>40)},
 'the last layer with Sune and the quick finish: always solved, and in fewer turns than twisting':()=>{
  const {gold:top,last}=rules,flat=l=>l.flatMap(m=>'yx'.includes(m[0])?[]:m.endsWith('2')?[m,m]:[m]).length,yellowTop=s=>lower(s)&&points.every((p,i)=>p[1]!==2||s[i]==='Y'),whole=s=>points.every((p,i)=>s[i]===face(s,p));let quick=0,usual=0,worst=0;
  // Follow the advice to the end, and count the goes. Between goes everything done is still done.
  const through=(r,start,goal=4)=>{let s=start;const out=[],says=[];while(!r.passed(start,s,goal)){const a=r.advise(s,start,goal,out);assert(a.moves.length,a.say);if(a.from===0){assert(r===top?lower(s)&&gold(s).every(Boolean):yellowTop(s));says.push(a)}s=turn(s,a.moves[0]);out.push(a.moves[0]);assert(out.length<80,'never ends')}return {s,out,says}};
  for(let n=0;n<200;n++){const {start}=top.fresh(n%2,random),t=through(top,start),yellow=points.filter((p,i)=>p[1]===2&&p[0]&&p[2]&&start[i]==='Y').length;assert(yellowTop(t.s));assert.equal(t.says.length,yellow===1?1:2);if(yellow!==1)assert.equal(t.says[0].say,'sune');assert.equal(t.says.at(-1).count,1);assert(!top.long(t.out));
   if(whole(t.s)||last.advise(t.s,t.s,4,[]).say==='line')continue;const l=through(last,t.s);assert(whole(l.s));assert(l.says.filter(a=>a.say==='corners').length<3&&l.says.filter(a=>['round','over'].includes(a.say)).length<3);assert(!last.long(l.out))}
  for(const r of [top,last])for(const {example:e} of r.steps){const {start,goal}=r.make(e||{},()=>.5);if(e){const a=r.advise(start,start,goal,[]);for(const k of ['say','goes','count','same'])if(k in e)assert.equal(a[k],e[k])}
   for(let n=0;n<(e?.goal===1?150:12);n++){const g=r.make(e||{},random),v=through(r,g.start,g.goal);assert(g.goal===1?yellowTop(v.s)&&!whole(v.s):r===top?yellowTop(v.s):whole(v.s))}}
  // The whole last layer both ways, from two finished layers.
  for(let n=0;n<120;n++){let s=mix(25).reduce(turn,solved);for(let k=0;k<9;k++){const m=rules.own.upright(s);if(m)s=turn(s,m);const skill=rules.own.stage(s);if(!['daisy','cross','corner','middle'].includes(skill))break;const from=s;while(!rules.own.done(skill,s))s=go(s,rules[skill].advise(s,from,4).moves)}
   assert(lower(s));let a=s,b=s;const fast=[],slow=[];while(!gold(a).every(Boolean)){const m=bend.advise(a,a,4,[]).moves;fast.push(...m);a=go(a,m)}for(const r of [top,last])if(!r.passed(a,a,4)){const v=through(r,a);fast.push(...v.out);a=v.s}assert(whole(a));
   for(const k of ['yellow','edges','place','twist']){const from=b;while(!rules.own.done(k,b)){const v=rules[k].advise(b,from,4),m=v.say==='righty'?Array(v.goes).fill(v.moves).flat():v.moves;slow.push(...m);b=go(b,m)}}assert(whole(b));quick+=flat(fast);usual+=flat(slow);worst=Math.max(worst,flat(fast))}
  console.log('   the last layer takes '+(quick/120).toFixed(1)+' quarter turns on average, or '+(usual/120).toFixed(1)+' the usual way. Longest '+worst);assert(quick<usual*.85);
  // Turns of their own part way through: it finds the way back.
  for(const r of [top,last])for(let n=0;n<60;n++){const {start}=r.fresh(true,random);let s=start,out=[];for(let k=0;!r.passed(start,s,4);k++){const m=k%5===3&&k<31?pick(['R','D','F',"L'",'B',"U'",'y','x','R2']):r.advise(s,start,4,out).moves[0];s=turn(s,m);out.push(m);assert(out.length<260,'never ends')}}},
 'an L: straight to the cross, and never on a line':()=>{
  let l=0,line=0;for(let n=0;n<800;n++){
   let s=bend.make({shape:n%4?'bend':'line',top:random()*4|0,turned:random()*4|0},random).start,out=[];const start=s;assert(lower(s));const g=gold(s),isLine=g[0]===g[2];assert.equal(g.filter(Boolean).length,2);
   while(!bend.passed(start,s)){const a=bend.advise(s,start,4,out);assert(a.moves.length,a.say);for(const m of a.moves){s=turn(s,m);out.push(m)}assert(out.length<12,'one go: '+out)}
   assert(lower(s)&&gold(s).every(Boolean));assert.equal(count(out),4);assert(!bend.long(out));isLine?line++:l++;
   // The near miss: the same six turns on a line only make an L.
   if(isLine){const t=go(out[0]==='F'?start:turn(start,out[0]),['F',...L.Backwards,"F'"]);assert.equal(gold(t).filter(Boolean).length,2);assert(gold(t)[0]!==gold(t)[2])}
   else{let t=start,usual=[];while(!bend.passed(start,t))for(const m of rules.yellow.advise(t,start,4,usual).moves){t=turn(t,m);usual.push(m)}assert(bend.long(usual),'the usual way is the long way')}
  }assert(l>500&&line>150)},
 'a white corner facing the front: one go backwards':()=>{
  for(let n=0;n<800;n++){const {start}=facing.fresh(n%2,random);let s=start,out=[];const was=corners(s);assert(cross(s));
   while(!facing.passed(start,s)){const a=facing.advise(s,start,4,out);assert(a.moves.length,a.say);for(const m of a.moves){s=turn(s,m);out.push(m)}assert(out.length<12,'one go: '+out)}
   assert(cross(s)&&corners(s)>was);assert.equal(count(out),2);assert(!facing.long(out));
   let t=start,usual=[];while(!facing.passed(start,t))for(const m of rules.corner.advise(t).moves){t=turn(t,m);usual.push(m);if(facing.passed(start,t))break}assert.equal(facing.long(usual),usual.filter(m=>m==='R').length>2)}},
 'all yellow on top: straight to a solved cube, and Niklas if it isn’t':()=>{
  const {finish}=rules,all=s=>s.every((v,i)=>{const p=points[i],k=p.findIndex(v=>Math.abs(v)===2),q=[0,0,0];q[k]=p[k];return v===s[at.get(q.join())]}),top=s=>points.every((p,i)=>p[1]!==2||s[i]==='Y'),seen=new Set();let other=0;
  for(let n=0;n<1200;n++){
   const e=n<600?finish.fresh(n%2,random):finish.make({goes:n%3,turned:n%4},random),{start}=e;let s=start,out=[];const gold=top(s);assert(!finish.passed(start,s));assert.equal(finish.golden(s),gold);
   if(gold)seen.add(start.join(''));else other++;
   while(!finish.passed(start,s)){const a=finish.advise(s,start,4,out);assert(a.moves.length,a.say);if(gold)assert(['quick','holdLeft'].includes(a.say),a.say);else if(!out.length)assert(!['quick','holdLeft'].includes(a.say),a.say);// One Niklas can leave the top all yellow, and then it is the way to go.
    for(const m of a.moves){s=turn(s,m);out.push(m)}assert(out.length<40,'too long: '+out)}
   const flat=out.filter(m=>m[0]!=='y').length;assert(!finish.long(out,start,s));
   if(gold){assert(all(s),'solved');assert.equal(flat%12,0);assert(flat<=(points.filter((p,i)=>p[1]===1&&p[0]&&p[2]&&start[i]===face(start,p)).length?24:36),'too many: '+out)}
   // The same cube with Niklas ends with every corner home, but still to twist. That's the long way.
   if(gold){let t=start,usual=[];while(!finish.passed(start,t))for(const m of rules.place.advise(t,start,4,usual).moves){t=turn(t,m);usual.push(m)}assert(!all(t)&&finish.long(usual,start,t))}
  }assert.equal(seen.size,44,'every way three or four corners can be swapped, from every side');assert(other>100)},
 'the card for a real cube, followed word for word, solves every all-yellow top':async()=>{
  const text=await readFile(new URL('quest.js',root),'utf8'),card=/cube:\['Nine turns, up to three times\.','(.*?)','(.*?)',/.exec(text),steps=[...card[1].matchAll(/<li>(.*?)<\/li>/g)].map(m=>m[1].replace(/<[^>]*>/g,''));
  assert.equal(steps.length,5);assert.match(steps[1],/whole top yellow.*If not, use Niklas and then twist/);assert.match(steps[2],/If none are, do (.*) once from any side/);assert.match(steps[3],/home is at the front left/);assert.match(steps[4],/^Do (.*?)\. If the cube isn’t solved, keep hold of it the same way and do it once more/);assert.match(card[2],/^If the whole top was yellow/);
  // The turns are read off the card itself.
  const read=s=>s.replace(/′/g,"'").split(/[ ,]+/),first=read(/do (.*) once from/.exec(steps[2])[1]),again=read(/^Do (.*?)\. If/.exec(steps[4])[1]);assert.deepEqual(first,again);assert.equal(again.length,9);
  const all=s=>points.every((p,i)=>s[i]===face(s,p)),at4=s=>ends.map(([x,z])=>home(s,x,1,z)),tally={};
  const seen=new Map();for(let n=0;n<900;n++){const {start}=rules.finish.make({goes:n%3,turned:n%4},random);seen.set(start.join(''),start)}assert.equal(seen.size,44);
  for(const start of seen.values()){let s=start,goes=0;
   if(!at4(s).some(Boolean)){s=go(s,first);goes++}
   assert.equal(at4(s).filter(Boolean).length,1);for(let k=0;k<4&&!home(s,-1,1,1);k++)s=turn(s,'y');assert(home(s,-1,1,1),'home at the front left');
   s=go(s,again);goes++;if(!all(s)){s=go(s,again);goes++}assert(all(s),'solved');tally[goes]=(tally[goes]||0)+1}
  // Of the 12 with none home, 4 take all three.
  assert.equal(tally[3],4);console.log('   goes needed',JSON.stringify(tally))},
 'stopping half way: the advice always carries on, and never goes round in circles':()=>{
  for(const [name,rule] of [['bend',bend],['facing',facing],['finish',rules.finish]])for(let n=0;n<600;n++){
   const start=rule.fresh(n%2,random).start;let s=start,out=[];
   // One turn at a time, asking again after each, as the screen does when the player goes their own way.
   for(let k=0;k<60&&!rule.passed(start,s);k++){const a=rule.advise(s,start,4,out),m=a.moves[0];assert(m,name+' '+a.say+' after '+out);for(const x of m.endsWith('2')?[m[0],m[0]]:[m]){s=turn(s,x);out.push(x)}}
   assert(rule.passed(start,s),name+' never ends: '+out);assert(!rule.long(out,start,s),out.join(' '))}},
 'both lessons, from the list to From memory':async()=>{
  const t=await open();await t.tap('learn');assert.match(await t.text(),/Quicker ways[^]*The quick corner\s*After White corners[^]*The quick L\s*After Yellow cross[^]*The quick finish\s*After Corners home/);await t.p.locator('.learnMore').scrollIntoViewIfNeeded();await t.shot('list');
  for(const [n,own,title] of [[12,'facing','The quick corner'],[13,'bend','The quick L'],[14,'finish','The quick finish']]){
   await t.tap('learnOpen'+n);assert.match(await t.text(),/Learn that one first/);await t.fits();await t.shot(own);await t.tap('learnGo');
   for(let k=0;k<4;k++){if(k===0)assert.match(await t.text(),n===14?/Quick finish/:/Righty backwards/);if(k===2)assert.match(await t.text(),n===12?/Find its gap/:n===13?/You have a line/:/The top isn’t all yellow[^]*one for Niklas/);await t.shot(own+k);await t.led();await t.fits();await t.tap('learnNext')}
   assert.match(await t.text(),/No prompts this time/);await t.shot(own+'-own');await t.alone();await t.tap('learnNext');await t.alone();await t.tap('learnNext');assert.match(await t.text(),/From memory!/);
   assert((await t.saved()).best[own].memory);await t.tap('learn');assert.match(await t.text(),new RegExp(title+'\\s*✓ From memory'))}
  await t.done()},
 'the long way finishes it but doesn’t count':async()=>{
  const t=await open();await t.p.evaluate(()=>{const b=single.backup();b.learn={best:{bend:{step:4,kept:0}},log:{}};});await t.tap('learn');await t.tap('learnOpen13');await t.tap('learnGo');for(let k=0;k<4;k++){await t.led();await t.tap('learnNext')}
  await t.alone('yellow');assert.match(await t.text(),/that was the long way/);await t.shot('long');await t.tap('learnNext');await t.alone();assert.match(await t.text(),/One more like that/);await t.tap('learnNext');await t.alone();await t.tap('learnNext');assert.match(await t.text(),/From memory!/);await t.done()},
 'the quick finish on a small phone, and Niklas instead doesn’t count':async()=>{
  const t=await open({size:[320,640],calm:false});await t.tap('learn');await t.tap('learnOpen14');await t.fits();await t.tap('learnGo');assert.match(await t.text(),/All yellow on top[^]*R′/);await t.fits();
  // The back layer turns out of sight, so it's pointed out the first time.
  for(let n=0;n<3;n++)await t.p.locator('#solo .learnNow').first().tap();await t.p.waitForFunction(()=>/This is the back/.test(document.querySelector('#solo .learnGlance')?.textContent));await t.fits();
  for(let k=0;k<4;k++){await t.led();await t.fits();await t.tap('learnNext')}
  await t.alone('place');assert.match(await t.text(),/that was the long way/);assert.deepEqual(Object.values((await t.saved()).log).filter(v=>v.kind==='o').map(v=>v.ok),[false]);await t.done()},
 'the quick cross on screen: led, then alone, and the daisy doesn’t count':async()=>{
  const t=await open({size:[320,640]});await t.tap('learn');await t.tap('learnOpen15');assert.match(await t.text(),/The quick cross[^]*Skip the daisy[^]*Learn that one first/);await t.fits();await t.shot('cross');await t.tap('learnGo');await t.fits();await t.shot('cross-one');
  for(let k=0;k<4;k++){await t.led();assert.equal(await t.p.locator('.learnNext').count(),1,'step '+k);await t.fits();await t.shot('cross-done'+k);await t.tap('learnNext')}
  await t.shot('cross-own');await t.p.evaluate(()=>{const f=now.advise;window.back=()=>{now.advise=f}});
  // Through the daisy.
  const slow=await t.p.evaluate(()=>{const {start}=example,out=[];let s=start;for(const k of ['daisy','cross'])while(!all.own.done(k,s))for(const m of all[k].advise(s,start,4,out).moves){out.push(m);s=kit.turn(s,m)}return {out,long:now.long(out,start)}});for(const m of slow.out)await t.press(m);await t.p.waitForSelector('.learnNext');assert.equal(/that was the long way/.test(await t.text()),slow.long);
  const before=slow.long?0:1;await t.tap('learnNext');for(let k=before;k<2;k++){await t.alone();if(!k)assert.match(await t.text(),/One more like that/);await t.tap('learnNext')}assert.match(await t.text(),/From memory!/);await t.done()},
 'two at once on screen: led, then alone, and one layer at a time doesn’t count':async()=>{
  const t=await open({size:[320,640]});await t.tap('learn');await t.tap('learnOpen16');assert.match(await t.text(),/Two at once[^]*in together with the edge[^]*Learn that one first/);await t.fits();await t.shot('pair');await t.tap('learnGo');await t.fits();assert.match(await t.text(),/They’re a pair[^]*side by side and they match/);await t.shot('pair-one');
  // A turn that breaks the cross is taken back.
  await t.press("R");await t.press("U");await t.press('F');assert.match(await t.text(),/Go back/);
  for(let k=0;k<5;k++){await t.led();assert.equal(await t.p.locator('.learnNext').count(),1,'step '+k);await t.fits();await t.shot('pair-done'+k);await t.tap('learnNext')}
  await t.shot('pair-own');
  const slow=await t.p.evaluate(()=>{const {start}=example,out=[];let s=start;for(const k of ['corner','middle']){const from=s,past=[];while(!all.own.done(k,s))for(const m of all[k].advise(s,from,4,past).moves){out.push(m);past.push(m);s=kit.turn(s,m)}}return {out,long:now.long(out,start)}});for(const m of slow.out)await t.press(m);await t.p.waitForSelector('.learnNext');assert.equal(/that was the long way/.test(await t.text()),slow.long);
  const before=slow.long?0:1;await t.tap('learnNext');for(let k=before;k<2;k++){await t.alone();if(!k)assert.match(await t.text(),/One more like that/);await t.tap('learnNext')}assert.match(await t.text(),/From memory!/);await t.shot('pair-memory');await t.done()},
 'yellow with Sune, then corners and edges, on screen':async()=>{
  const t=await open({size:[320,640]});await t.tap('learn');
  for(const [n,name,first,shot] of [[17,/Yellow with Sune[^]*no twisting/,/One yellow corner/,'gold'],[18,/Corners, then edges[^]*just the edges/,/Two corners match/,'last']]){
   await t.tap('learnOpen'+n);assert.match(await t.text(),name);await t.fits();await t.shot(shot);await t.tap('learnGo');await t.fits();assert.match(await t.text(),first);await t.shot(shot+'-one');
   for(let k=0;k<4;k++){await t.led();assert.equal(await t.p.locator('.learnNext').count(),1,name+' step '+k);await t.fits();await t.shot(shot+'-done'+k);await t.tap('learnNext')}
   await t.shot(shot+'-own');for(let k=0;k<2;k++){await t.alone();if(!k)assert.match(await t.text(),/One more like that/);await t.tap('learnNext')}assert.match(await t.text(),/From memory!/);await t.shot(shot+'-memory');await t.p.locator('#solo >> text=Back to Learn').tap()}
  const best=(await t.saved()).best;assert(best.gold.memory&&best.last.memory);await t.done()},
 'someone who can solve one is shown what they take the long way':async()=>{
  const t=await open(),solver=async()=>{await t.tap('learn');await t.tap('learnRate');await t.tap('learnRate3');await t.tap('learnRateSkip');for(let k=0;k<5;k++){await t.p.evaluate(()=>0);const list=await t.p.evaluate(()=>{const {start,goal}=example,out=[];let s=start;while(!now.passed(start,s,goal))for(const m of now.advise(s,start,goal,out).moves){out.push(m);s=kit.turn(s,m)}return out});for(const m of list)if(m==='x2')await t.tap('learnOver');else await t.press(m);await t.p.waitForSelector('.learnNext');await t.tap('learnNext')}};
  await solver();assert.match(await t.text(),/You can solve a cube![^]*Is there a quicker way\?/);await t.shot('solver');await t.tap('learnRateMore');assert.match(await t.text(),/Put the white corner in[^]*the way you always do/);assert.doesNotMatch(await t.text(),/quick|backwards|long/i);await t.shot('check');await t.fits();
  await t.alone('corner');await t.tap('learnNext');assert.match(await t.text(),/Make a yellow cross/);await t.alone('yellow');await t.tap('learnNext');assert.match(await t.text(),/There’s a quicker way[^]*white corner in \d+ turns\. It can be done in 4\.[^]*yellow L in \d+ turns\. It can be done in 6\./);await t.shot('result');
  const own=async k=>Object.values((await t.saved()).log).filter(v=>v.skill===k&&v.kind==='o').map(v=>v.ok);
  assert.equal((await t.saved()).rate.place,'');assert.deepEqual([await own('facing'),await own('bend')],[[],[]],'the long way is no practice of the quick one, and no miss');
  // Each lesson still wants two of its own.
  for(const [n,k,title] of [[13,'bend',/The quick L/],[12,'facing',/The quick corner/]]){await t.tap('learnOpen'+n);assert.match(await t.text(),title);assert.doesNotMatch(await t.text(),/Learn that one first/);await t.tap('learnGo');for(let i=0;i<4;i++){await t.led();await t.tap('learnNext')}
   await t.alone();assert.match(await t.text(),/One more like that/);await t.tap('learnNext');assert.doesNotMatch(await t.text(),/From memory!/);assert(!(await t.saved()).best[k].memory);await t.alone();await t.tap('learnNext');assert.match(await t.text(),/From memory!/);assert.deepEqual(await own(k),[true,true]);await t.tap('learn')}
  await t.done()},
 'and told so if they don’t':async()=>{
  const t=await open({size:[320,640]});await t.tap('learn');await t.fits();await t.p.evaluate(()=>0);await t.tap('learnRate');await t.tap('learnRate3');await t.tap('learnRateSkip');for(let k=0;k<7&&await t.p.locator('#solo [data-do=learnRateReal]').count();k++)await t.tap('learnRateReal');
  assert.match(await t.text(),/Is there a quicker way\?/);await t.tap('learnRateMore');await t.alone();await t.tap('learnNext');await t.fits();await t.alone();await t.tap('learnNext');assert.match(await t.text(),/the quick way already/);await t.fits();
  // Done the quick way without being told, so each counts as one.
  for(const k of ['facing','bend'])assert.deepEqual(Object.values((await t.saved()).log).filter(v=>v.skill===k&&v.kind==='o').map(v=>v.ok),[true]);await t.done()}
};
// PART=1/2 and PART=2/2 between them run everything, for a machine that's busy or in a hurry.
const [part,parts]=(process.env.PART||'1/1').split('/').map(Number);
let bad=0,ran=0;for(const [k,[name,run]] of Object.entries(tests).entries()){if(k%parts!==part-1||process.env.ONLY&&!name.includes(process.env.ONLY))continue;ran++;try{await run();console.log('ok '+name)}catch(e){bad++;console.log('FAIL '+name+' | '+(e.stack||e).replace(/\x1b\[\d+m/g,'').slice(0,900))}}
console.log(bad?bad+' failed':ran+' passed');await browser.close();server.close();process.exit(bad?1:0);

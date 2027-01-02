// Par Five Scramble and Par Five Solve, the same on all three puzzles.
// Five levels a day from games/par-five-banks.js, the same for everyone, each one turn longer than the last. The best result for each level counts:
// fewest moves, and then the quickest. Taking a turn back costs a move.
(root=>{
'use strict';
const bank=root.CubeParFiveBanks,puzzles=['3x3','2x2','pyraminx'],modes={parFiveScramble:'scramble',parFiveSolve:'solve'},languages=['en','cy','es','zh','ja'],five=[0,1,2,3,4];
const words={
 parFiveScramble:'Par Five Scramble|Par Five Cymysgu|Par Five Mezcla|Par Five 打乱|Par Five 混ぜる',parFiveSolve:'Par Five Solve|Par Five Datrys|Par Five Resolver|Par Five 还原|Par Five 解く',
 scramble:'Match it in {0}|Ei gyfateb mewn {0}|Iguálalo en {0}|{0} 步配对|{0}手で同じにする',solve:'Solve it in {0}|Ei ddatrys mewn {0}|Resuélvelo en {0}|{0} 步还原|{0}手で解く',
 scrambleHow:'Start solved and turn it into the picture, every side of it.|Dechreua wedi’i ddatrys a’i droi i fod fel y llun, bob ochr.|Empieza resuelto y conviértelo en el dibujo, por todos los lados.|从还原状态开始，转成图中的样子，每一面都要相同。|完成した状態から、すべての面を絵と同じにします。',
 solveHow:'Each one is 1 to 5 turns from solved.|Mae pob un rhwng 1 a 5 tro o gael ei ddatrys.|Cada uno está a entre 1 y 5 giros de resolverse.|每个离还原只有 1 到 5 步。|どれも完成まで1〜5手です。',
 crown:'Fewest moves wins a crown|Y nifer lleiaf o droeon sy’n ennill coron|Gana la corona quien use menos movimientos|步数最少可得皇冠|最少手数で王冠',undo:'Undo counts as a move. Your best result for each one is kept.|Mae Dadwneud yn cyfrif fel tro. Cedwir dy ganlyniad gorau ar gyfer pob un.|Deshacer cuenta como movimiento. Se guarda tu mejor resultado de cada uno.|撤销也算一步。每关保留最好成绩。|元に戻すのも1手です。それぞれ最高の結果が残ります。',
 play:'Play today’s challenge|Chwarae her heddiw|Jugar el reto de hoy|开始今天的挑战|今日の挑戦を始める',carry:'Carry on|Cario ymlaen|Continuar|继续|続ける',far:'How far can you get today?|Pa mor bell alli di fynd heddiw?|¿Hasta dónde llegarás hoy?|今天能走多远？|今日はどこまで行ける？',all:'All five done!|Pob un o’r pump wedi’u gwneud!|¡Los cinco hechos!|五关全部完成！|5つすべて達成！',
 best:'Best|Gorau|Mejor|最佳|ベスト',moves:'Moves|Troeon|Movimientos|步数|手数',fewest:'Fewest possible|Lleiaf posibl|Mínimo posible|最少步数|最少手数',time:'Time|Amser|Tiempo|时间|タイム',front:'Front|Blaen|Delante|正面|前',back:'Back|Cefn|Detrás|背面|後ろ',
 doneScramble:'That’s a match!|Mae’n cyfateb!|¡Es igual!|配对成功！|同じになった！',doneSolve:'Solved!|Wedi’i ddatrys!|¡Resuelto!|已还原！|完成！',perfect:'Fewest moves!|Y nifer lleiaf o droeon!|¡Mínimo de movimientos!|最少步数！|最少手数！',again:'Try again|Rho gynnig arall|Intentar otra vez|再试一次|もう一度',restart:'Start again|Ailddechrau|Empezar de nuevo|重新开始|やり直す',
 watch:'Watch the solution|Gwylio’r ateb|Ver la solución|观看解法|解法を見る',seen:'You’ve seen the answer, so this one is practice today.|Rwyt ti wedi gweld yr ateb, felly ymarfer yw hwn heddiw.|Has visto la solución, así que hoy este es de práctica.|你已看过答案，今天这一关算练习。|答えを見たので、今日は練習になります。',
 sure:'Once you’ve seen the answer, new tries at this one won’t count today.|Ar ôl gweld yr ateb, fydd ceisiadau newydd ar hwn ddim yn cyfrif heddiw.|Si ves la solución, los intentos nuevos de este no contarán hoy.|看过答案后，今天再做这一关不再计分。|答えを見ると、このあとの挑戦は今日は記録されません。',show:'Show me|Dangos i mi|Muéstrame|给我看|見せて',notNow:'Not now|Nid nawr|Ahora no|先不看|今はしない',way:'That’s the quickest way.|Dyna’r ffordd gyflymaf.|Ese es el camino más corto.|这是最短的走法。|これが最短です。',
 next:'Next|Nesaf|Siguiente|下一关|次へ',levels:'Back to Par Five|Yn ôl i Par Five|Volver a Par Five|返回 Par Five|Par Fiveに戻る',keep:'Save my solution|Cadw fy ateb|Guardar mi solución|保存我的解法|自分の解法を保存',kept:'✓ Saved in My Scrambles|✓ Wedi’i gadw yn Fy mhosau|✓ Guardado en Mis mezclas|✓ 已保存到“我的打乱”|✓ スクランブルに保存しました',notKept:'Couldn’t save. Try again.|Methu cadw. Rho gynnig arall.|No se pudo guardar. Inténtalo de nuevo.|无法保存。请重试。|保存できませんでした。もう一度試してください。',
 replaces:'You’ve already saved a solution with {0} moves for this one. Saving replaces it.|Rwyt ti eisoes wedi cadw ateb {0} tro ar gyfer hwn. Bydd cadw yn ei ddisodli.|Ya guardaste una solución de {0} movimientos para este. Al guardar se sustituye.|你已为它保存过 {0} 步的解法。保存会替换它。|これには{0}手の解法を保存済みです。保存すると置き換わります。',
 storage:'Progress couldn’t be saved on this device. Free some space, then carry on.|Methu cadw dy gynnydd ar y ddyfais hon. Rhyddha ychydig o le, yna carïa ymlaen.|No se pudo guardar el progreso en este dispositivo. Libera espacio y continúa.|无法在此设备上保存进度。请释放一些空间后继续。|この端末に保存できませんでした。空き容量を増やして続けてください。'
};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),button=(act,label,first)=>'<button type="button" class="'+(first?'pill':'button')+'" data-act="'+act+'">'+esc(label)+'</button>',panel=html=>'<div class="panel">'+html+'</div>';
const whole=(n,least=0)=>Number.isSafeInteger(n)&&n>=least,turnOf={'3x3':/^[URFDLBMES][2']?$/,'2x2':/^[URFDLB][2']?$/,pyraminx:/^[ULRBulrb]'?$/};
const clock=ms=>{const s=Math.floor(ms/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
// A result is to the hundredth, so that two the same number of moves can still be told apart.
const exact=ms=>{const n=Math.floor(ms/10),s=Math.floor(n/100),end='.'+String(n%100).padStart(2,'0');return s<60?s+end:Math.floor(s/60)+':'+String(s%60).padStart(2,'0')+end};
// Each day is five places: nothing yet, {m:moves,ms}, or {seen:true} for an answer that was looked at first. A level that's been done and then looked at has both.
// The 3×3's from before it joined these have no time, as it wasn't kept, and one done with a clue has h:1, so it has no crown.
// Once it's been seen, more tries at it are practice, and so is one that was already being played, here or in another tab. Undo and moves are counted in `run.m`.
const practice=all=>{const r=all.run;if(r&&all.days[r.day]?.[r.i]?.seen)r.seen=true;return all};
const rank=v=>[v.h||0,v.m,v.ms??Infinity],less=(a,b)=>{const i=a.findIndex((n,i)=>n!==b[i]);return i>=0&&a[i]<b[i]},quicker=(a,b)=>!a?.m?b?.m?b:a||b:!b?.m?a:less(rank(b),rank(a))?b:a,better=(a,b)=>{const v=quicker(a,b);return v?{...v,...a?.seen||b?.seen?{seen:true}:{}}:null};
const level=(v,i)=>{const seen=v?.seen===true?{seen:true}:null;return whole(v?.m,i+1)&&(v.ms===undefined||whole(v.ms))?{m:v.m,...v.ms===undefined?{}:{ms:v.ms},...v.h===1?{h:1}:{},...seen}:seen},top=(v,i)=>v?.m===i+1&&!v.h;
function read(raw,puzzle){
 const out={version:1,days:{},run:null},turn=m=>typeof m==='string'&&turnOf[puzzle].test(m);if(!raw||raw.version!==1)return out;
 if(raw.days&&typeof raw.days==='object')for(const [d,row] of Object.entries(raw.days))if(/^\d{1,6}$/.test(d)&&Array.isArray(row)){const r=five.map(i=>level(row[i],i));if(r.some(Boolean))out.days[d]=r}
 const r=raw.run;
 if(r&&whole(r.day)&&five.includes(r.i)&&whole(r.m)&&whole(r.ms)&&Array.isArray(r.turns)&&r.turns.length<5001&&r.turns.every(t=>Array.isArray(t?.turns)&&[1,2].includes(t.turns.length)&&t.turns.every(turn)&&[0,1,2].includes(t.cost))&&r.m>=r.turns.reduce((n,t)=>n+t.cost,0))out.run={day:r.day,i:r.i,m:r.m,ms:r.ms,seen:r.seen===true,turns:r.turns.map(({turns,cost})=>({turns,cost}))};
 return practice(out)
}
// Two saves as one: this device's and a backup's. The better result for each level is kept, and what's been started here stays.
function join(mine,theirs,puzzle){
 const a=read(mine,puzzle),b=read(theirs,puzzle);for(const d in b.days)a.days[d]=five.map(i=>better(a.days[d]?.[i],b.days[d][i])||null);
 a.run||=b.run;practice(a);return a.run||Object.keys(a.days).length?a:null
}
const counts=row=>(row||[]).filter(v=>v?.m).length;
const open=id=>stage=>{
 const called={'3x3':'3×3','2x2':'2×2',pyraminx:'Pyraminx'}[stage.puzzle],mode=modes[id],{puzzle,rules,today}=stage,t=(k,...a)=>words[k].split('|')[Math.max(0,languages.indexOf(stage.lang))].replace(/\{(\d)\}/g,(_,i)=>a[i]);
 let all=read(stage.load(),puzzle),run=null,over=null,board=null,going=false,full=false,dirty=false;
 // It may be open twice, so the days are joined with what's there, and only the one being played writes its cube.
 const meet=()=>{
  const now=read(stage.load(),puzzle),mine=all;all={...now,days:{...now.days}};
  for(const d in mine.days)all.days[d]=five.map(i=>better(all.days[d]?.[i],mine.days[d][i])||null);
  if(run)practice({run,days:all.days});return now
 };
 const sameLevel=(a,b)=>a.day===b.day&&a.i===b.i;
 const save=()=>{
  if(run&&going)run.ms=stage.time.ms;const now=meet();
  const same=run&&now.run&&JSON.stringify([now.run.day,now.run.i,now.run.m,now.run.turns])===JSON.stringify([run.day,run.i,run.m,run.turns]);
  // A level that's over takes only its own cube with it. Another one may have been started since, in another tab.
  if(dirty)all.run=run||(now.run&&!(over&&sameLevel(now.run,over))?now.run:null);else if(same)all.run={...run,ms:Math.max(run.ms,now.run.ms)};
  full=stage.save(all)===false;if(!full)dirty=false
 },stop=()=>{if(going){run.ms=stage.time.ms;stage.time.stop();going=false}},warn=()=>full?panel(esc(t('storage'))):'';
 const entry=r=>bank.entry(puzzle,r.day,r.i+1,mode),made=mix=>rules.replay(rules.solved,mix),start=r=>mode==='solve'?made(entry(r).mix):rules.solved,cubeNow=r=>rules.replay(start(r),r.turns.flatMap(v=>v.turns));
 // A 2×2 has no centres, so the right one facing another way is still right.
 const goals=new Map(),ways=puzzle==='2x2'?[['R',"L'"],['U',"D'"],['F',"B'"]]:[];
 const right=r=>{
  if(mode==='solve')return rules.done(cubeNow(r));const key=r.day+'/'+r.i;
  if(!goals.has(key)){const all=new Set([made(entry(r).mix)]);for(const c of all)for(const w of ways)all.add(rules.replay(c,w));goals.set(key,all)}
  return goals.get(key).has(cubeNow(r))
 };
 const row=day=>all.days[day]||Array(5).fill(null),nextOf=day=>row(day).findIndex(v=>!v),name=i=>t(mode,i+1);
 const canvas=(cube,view,label)=>'<figure><canvas width="220" height="220" data-cube="'+cube+'" data-view="'+view+'"></canvas><figcaption>'+esc(label)+'</figcaption></figure>';
 const target=r=>mode==='solve'?'':'<div class="panel gameTarget">'+canvas(made(entry(r).mix),'front',t('front'))+canvas(made(entry(r).mix),'back',t('back'))+'</div>';
 function choose(){
  save();stop();board=null;const day=today();run=all.run;if(run&&(run.day!==day))run=null;
  const now=row(day),next=nextOf(day),crowns=now.map(top),n=counts(now),best=Math.max(0,...Object.values(all.days).map(counts)),on={back:()=>stage.leave(),carryOn:()=>goOn(day,run.i),start:()=>goOn(day,next)};
  for(const i of five)on['go'+i]=()=>begin(i);
  // No pictures of the puzzles: whoever it's sent to has the same five today.
  on.share=b=>stage.card({title:t(id),caption:called+' · '+stage.date(day),name:'par-five-'+mode+'-'+puzzle,big:n+' / 5',moves:now.reduce((a,v)=>a+(v?.m||0),0),
   rows:now.map((v,i)=>({colour:v?.m?['#77e37a','#40b4fd','#ff962f','#fe7364','#ffe062'][i]:'#d0d7df',label:name(i),value:v?.m?t('moves')+' '+v.m:'—',crown:crowns[i],small:v?.ms!==undefined?t('time')+' '+exact(v.ms):''}))},b.nextElementSibling);
  stage.page({title:t(id),html:'<div class="questIntro"><h2>'+esc(t(id))+'</h2><time>'+esc(called+' · '+stage.date(day))+'</time>'+stage.path({done:now.map(Boolean),next,crowns,names:five.map(name),cubes:five.map(i=>made(bank.entry(puzzle,day,i+1,mode).mix))})+
    '<strong>'+esc(n===5?t('all'):n?n+' / 5':t('far'))+(crowns.some(Boolean)?' · 👑 '+crowns.filter(Boolean).length:'')+'</strong>'+
    (run?'<button type="button" class="action questStart" data-act="carryOn">'+esc(t('carry')+' · '+name(run.i))+'</button>':next>=0?'<button type="button" class="action questStart" data-act="start">'+esc(n?t('next')+' · '+name(next):t('play'))+'</button>':'')+'<div class="questLimit">👑 '+esc(t('crown'))+'</div></div>'+warn()+
   stage.streakBar(t('best')+' · '+best+'/5')+now.map((v,i)=>v?'<button type="button" class="gameRow" data-act="go'+i+'"><b>'+(crowns[i]?'👑 ':v.m?'✓ ':'▶ ')+esc(name(i))+'</b><span>'+esc(v.m?t('moves')+' '+v.m:'–')+(v.ms!==undefined?'<small>'+exact(v.ms)+'</small>':'')+'</span></button>':'').join('')+
   (n?stage.shareButton:'')+panel('<p>'+esc(t(mode+'How'))+'</p><p>'+esc(t('undo'))+'</p>'),on})
 }
 // Start, Next and Carry on. The page may have been there a while, so this goes by what's saved now: on with that level if it's been started,
 // and back to the list if it's been done, or there's another one on the go.
 function goOn(day,i){
  save();const now=all.run;run=null;if(day!==today())return choose();
  if(now?.day===day){if(now.i!==i)return choose();run=now;return play()}
  if(row(day)[i])return choose();begin(i)
 }
 function begin(i){stop();run=null;meet();run={day:today(),i,m:0,ms:0,turns:[],seen:!!row(today())[i]?.seen};dirty=true;save();play()}
 const head=()=>target(run)+'<div class="panel gameUsed"><span><b>'+esc(name(run.i))+'</b></span><span>'+esc(t('time'))+' <b data-clock>'+clock(going?stage.time.ms:run.ms)+'</b></span><span role="status">'+esc(t('moves'))+' <b>'+run.m+'</b></span></div>';
 const foot=()=>'<p class="gameNote">'+esc(t(run.seen?'seen':'undo'))+'</p>'+warn()+button('again',t('restart'))+button('watch',t('watch'));
 function play(){
  stop();stage.time.reset(run.ms);if(run.turns.length||run.m){stage.time.start();going=true}const r=run;
  board=stage.board({title:t(id),cube:cubeNow(r),undoHistory:r.turns.map(v=>({turns:v.turns.slice(),cost:v.cost})),head:head(),foot:foot(),turned,on:{back:choose,again:()=>begin(r.i),watch:ask}})
 }
 const tick=setInterval(()=>{const e=going&&document.querySelector('[data-clock]');if(e)e.textContent=clock(stage.time.ms)},250);
 function turned({turns,cost,undo}){
  if(!turns.length)return;const r=run;r.m+=undo?1:cost;if(undo)r.turns.pop();else r.turns.push({turns,cost});dirty=true;if(!going){stage.time.start();going=true}
  if(right(r))return won();save();board.head(head());board.foot(foot())
 }
 function ask(){
  save();if(row(run.day)[run.i]?.seen)return watch();stop();board=null;
  stage.page({title:t(id),html:warn()+panel('<p>'+esc(t('sure'))+'</p>')+button('no',t('notNow'),true)+button('yes',t('show')),on:{back:play,no:play,yes:watch}})
 }
 async function watch(){
  stop();const r=run,e=entry(r),had=all.days[r.day]||Array(5).fill(null);all.days[r.day]=five.map(i=>i===r.i?{...had[i],seen:true}:had[i]);run=null;over=r;dirty=true;save();
  // The answer isn't shown until it's been noted that they've seen it. Otherwise, opened again, it would still count.
  if(full&&!had[r.i]?.seen){all.days[r.day]=had;run=r;return ask()}
  const b=board=stage.board({title:t(id),cube:start(r),locked:true,head:target(r),foot:'',on:{back:choose}});await b.play(mode==='solve'?e.solve:e.mix);if(board!==b)return;
  b.lock(true);b.foot('<p class="gameNote" role="status">'+esc(t('way')+' '+(mode==='solve'?e.solve:e.mix).join(' ').replaceAll("'",'′'))+'</p>'+button('levels',t('levels'),true));board=null;stage.on({back:choose,levels:choose})
 }
 function won(){
  stop();board.lock(true);board=null;meet();const r=run,i=r.i,turns=r.turns.flatMap(v=>v.turns),crown=r.m===i+1&&!r.seen,cube=mode==='solve'?rules.solved:made(entry(r).mix);
  if(!r.seen){const had=row(r.day),mine={m:r.m,ms:r.ms};all.days[r.day]=five.map(k=>k===i?better(had[k],mine):had[k])}
  run=null;over=r;dirty=true;save();if(!r.seen)stage.played();const next=r.day===today()?nextOf(r.day):-1;
  let old=mode==='solve'&&stage.kept?.({path:entry(r).mix,turns})||null;
  stage.page({title:t(id),html:'<div class="panel gameWon"><canvas width="220" height="220" data-cube="'+cube+'" data-view="brand" aria-hidden="true"></canvas><h2>'+esc(t(mode==='solve'?'doneSolve':'doneScramble'))+'</h2><p>'+esc(name(i))+'</p>'+(crown?'<b>👑 '+esc(t('perfect'))+'</b>':'')+'</div><div class="panel gameNumbers">'+[['moves',r.m],['fewest',i+1],['time',exact(r.ms)]].map(([k,v])=>'<div><small>'+esc(t(k))+'</small><b>'+v+'</b></div>').join('')+'</div>'+(r.seen?panel('<p>'+esc(t('seen'))+'</p>'):stage.streakBar(counts(row(r.day))+' / 5'))+warn()+
    (next>=0?button('next',t('next')+' · '+name(next),true):'')+(r.m>i+1?button('again',t('again')):'')+(mode==='solve'&&stage.keep&&!r.seen?button('keep',t('keep'))+'<p class="gameNote" data-old>'+(old?esc(t('replaces',old.moves)):'')+'</p>':'')+button('levels',t('levels'),next<0),
   on:{back:choose,levels:choose,next:()=>goOn(r.day,next),again:()=>begin(i),keep(b){
    const got=stage.keep({path:entry(r).mix,turns,ms:r.ms,moves:r.m,replacing:old}),ok=got===true,note=b.parentElement.querySelector('[data-old]');if(got&&!ok)old=got;
    note.textContent=got&&!ok?t('replaces',got.moves):'';b.textContent=t(ok?'kept':got?'keep':'notKept');b.disabled=ok}}})
 }
 choose();return {leave(){clearInterval(tick);if(run||dirty)save();stop()},save}
};
// `results` is for My records, the streak and Home: each day's five places.
const api=Object.freeze({puzzles,modes:Object.keys(modes),words,read,join,better,results:(raw,puzzle)=>read(raw,puzzle).days,counts,
 // What it says in How to play, the same for every puzzle.
 help:(id,lang)=>[modes[id]+'How','crown','undo'].map(k=>words[k].split('|')[Math.max(0,languages.indexOf(lang))])});
root.CubeParFive=api;
if(root.CubeGames&&bank)for(const id of api.modes)root.CubeGames.add({id,puzzles,tint:modes[id]==='solve'?{page:'#fff0e0',tile:'#ffd9b0',strong:'#ff962f'}:{page:'#eaf7ff',tile:'#bfe5ff',strong:'#40b4fd'},open:open(id),join});
})(globalThis);

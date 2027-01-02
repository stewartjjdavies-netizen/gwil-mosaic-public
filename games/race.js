// Race for the 2×2 and the Pyraminx, and racing on screen for all three. The race itself is race.js, the same one the 3×3 has, loaded when it's first wanted.
(root=>{
'use strict';
const words={title:'Race|Ras|Carrera|比赛|レース',offline:'Race needs a connection the first time.|Mae angen cysylltiad ar Ras y tro cyntaf.|La primera vez hace falta conexión.|首次使用比赛需要联网。|レースは最初だけ接続が必要です。',
 pyraminx:'Start solved. Green in front, yellow underneath. U is the top, L is left, R is right and B is the back. A small letter turns just the point.|Dechreua gydag un wedi’i ddatrys. Gwyrdd o dy flaen, melyn oddi tano. U yw’r brig, L y chwith, R y dde a B y cefn. Mae llythyren fach yn troi’r pwynt yn unig.|Empieza con uno resuelto. Verde delante y amarillo abajo. U es arriba, L izquierda, R derecha y B atrás. Una letra minúscula gira solo la punta.|从还原状态开始，绿前黄下。U 是上，L 是左，R 是右，B 是后。小写字母只转动尖角。|完成状態から緑を手前、黄を下にします。Uは上、Lは左、Rは右、Bは後ろです。小文字は角だけを回します。',
 prepare:'Set up my Pyraminx|Paratoi fy Mhyraminx|Preparar mi Pyraminx|准备金字塔魔方|ピラミンクスを準備',
 // On screen. Welsh, Spanish, Simplified Chinese and Japanese haven't been checked by a speaker.
 small:'The small one is who you’re racing. Undo is free.|Yr un bach yw’r un rwyt ti’n rasio yn ei erbyn. Mae Dadwneud am ddim.|El pequeño es tu rival. Deshacer es gratis.|小的是你的对手。撤销不计步数。|小さいほうが対戦相手です。「元に戻す」は数えません。',moves:'Moves|Troeon|Movimientos|步数|手数'};
const languages=['en','cy','es','zh','ja'],esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),button=(act,label,first)=>'<button type="button" class="'+(first?'pill':'button')+'" data-act="'+act+'">'+esc(label)+'</button>';
function open(stage){
 const {rules,puzzle,own}=stage,t=k=>words[k].split('|')[Math.max(0,languages.indexOf(stage.lang))];let race=null,left=false,running=0;
 const solved=own?.base||rules.solved,replay=rules.replay,leave=()=>{left=true;cancelAnimationFrame(running);race?.close();race=null};
 // `spec` is what race.js has worked out: the turns that mix it, and somebody to race. Theirs is small, above the one being solved, and it's the game's own board they solve on.
 function away(spec){
  race?.close();race=null;cancelAnimationFrame(running);
  const start=replay(solved,spec.scramble),turns=[];let over=false,show=null,done=-1,ended=false,left3=3000,began=performance.now(),going=false;
  const count=()=>turns.reduce((n,v)=>n+v.cost,0),back=()=>{over=true;cancelAnimationFrame(running);stage.time.stop();stage.duel?stage.leave():home()};
  const head='<div class="panel raceHead"><canvas width="220" height="220" data-rival aria-hidden="true"></canvas><div><span><b>'+esc(spec.name)+'</b><span data-far>0 / '+spec.total+'</span></span><progress max="'+spec.total+'" value="0" aria-label="'+esc(spec.name)+'"></progress><strong data-clock>3</strong></div></div>';
  stage.time.stop();stage.time.reset(0);
  const board=stage.board({title:spec.title,cube:start,locked:true,head,foot:'<p class="gameNote" role="status" data-note>'+esc(t('small'))+'</p>',on:{back},turned({turns:made,cost,undo}){
   if(!made.length||over)return;if(undo)turns.pop();else turns.push({made,cost,ms:stage.time.ms});
   if(rules.done(replay(start,turns.flatMap(v=>v.made))))finish(stage.time.ms)
  }});
  const find=s=>root.document.querySelector('.gameHead '+s);show=spec.start(()=>find('[data-rival]'));show(0);
  const tick=()=>{
   if(over||left)return;const clock=find('[data-clock]');if(!clock)return;
   // Three, two, one. It can be looked at, but not turned. The phone being put away stops this and the clock.
   if(!going){const now=performance.now();if(!root.document.hidden)left3-=Math.min(now-began,250);began=now;if(left3>0)clock.textContent=Math.ceil(left3/1000);else{going=true;board.lock(false);stage.time.start()}}
   if(going){const ms=stage.time.ms,{done:k,over:theirs,wait}=show(ms);clock.textContent=spec.time(ms);if(k!==done||theirs!==ended){done=k;ended=theirs;find('progress').value=k;find('[data-far]').textContent=k+' / '+spec.total+(wait?' · +2':'');if(theirs){const note=root.document.querySelector('[data-note]');if(note)note.textContent=spec.say('finish')}}}
   running=requestAnimationFrame(tick)
  };
  running=requestAnimationFrame(tick);
  function finish(raw){
   over=true;cancelAnimationFrame(running);stage.time.stop();board.lock(true);
   const ms=Math.max(10,Math.floor(raw/10)*10),d=ms-Math.floor(spec.ms/10)*10,moves=count(),list=turns.flatMap(v=>v.made),taps=turns.flatMap(v=>v.made.map(m=>[m,Math.round(v.ms)])),path=own?own.path:spec.scramble;let asked=false;
   // It goes in two places. My Scrambles comes first, and then it's written down for My Stats. If only that didn't work it says so, and they can try that
   // part again: what's in My Scrambles is never put there twice, and each try writes down the same solve, which only gets its id then.
   let solve;const at=Date.now(),save=()=>!!stage.solved?.({path,turns:list,real:false,ms,moves,at}),write=async()=>{solve??=root.SolveLog?.newId();return stage.log?.({path,real:false,ms,moves,taps,helped:false,at,solve,source:own?'my-scrambles':'race'})};
   const keep=async ask=>{
    const note=ask.querySelector('p'),row=ask.querySelector('div');row.querySelectorAll('button').forEach(b=>b.disabled=true);
    if(!asked){if(!save()){note.textContent=spec.say('unsaved');row.querySelectorAll('button').forEach(b=>b.disabled=false);return}asked=true;ask.querySelector('h3').remove()}
    row.hidden=true;note.textContent=spec.say('savedTime');let kept=null;try{kept=await write()}catch(e){console.error(e)}if(!ask.isConnected)return;
    if(kept){row.remove();note.textContent=spec.say('savedBoth');return}
    note.textContent=spec.say('savedOnly');row.hidden=false;row.className='one';row.innerHTML=button('more',spec.say('saveAgain'),true)
   };
   stage.page({title:spec.title,html:'<div class="panel gameWon"><canvas width="220" height="220" data-cube="'+rules.solved+'" data-view="brand" aria-hidden="true"></canvas><h2>'+esc(spec.say(d<0?'win':d?'loss':'tie'))+'</h2></div><div class="panel gameNumbers">'+[[spec.say('player'),spec.time(ms)],[spec.name,spec.time(spec.ms)],[t('moves'),moves]].map(([k,v])=>'<div><small>'+esc(k)+'</small><b>'+esc(v)+'</b></div>').join('')+'</div>'+
    (stage.solved?'<div class="panel raceAsk"><h3>'+esc(spec.say('saveAsk'))+'</h3><div>'+button('yes',spec.say('saveYes'),true)+button('no',spec.say('saveNo'))+'</div><p role="status"></p></div>':'')+button('again',spec.say('again'),!stage.solved)+button('fresh',spec.say('newRace')),
    on:{back,fresh:back,again:()=>away(spec),yes:b=>{if(!asked)keep(b.closest('.raceAsk'))},more:b=>keep(b.closest('.raceAsk')),no:b=>{if(asked)return;asked=true;const ask=b.closest('.raceAsk');ask.querySelector('div').remove();ask.querySelector('h3').remove();ask.querySelector('p').textContent=spec.say('notSaved')}}})
  }
 }
 function home(){
  stage.page({title:t('title'),html:'<div data-race></div><p class="gameNote" role="status" data-said></p>',on:{back:()=>{leave();stage.leave()}}});
  const host=root.document.querySelector('.gamePage [data-race]'),say=text=>{const el=root.document.querySelector('.gamePage [data-said]');if(el)el.textContent=text};
  stage.files('race.js').then(()=>{
   if(left||!host.isConnected)return;
   race=root.CubeRace.mount(host,{language:stage.lang,paint:stage.turning,click:stage.moveSound,best:stage.best,screen:away,
    only:own?{seq:own.path,result:({ms})=>stage.keepTime&&(()=>stage.keepTime({path:own.path,ms}))}:undefined,
    solve:async cube=>{const at=performance.now(),entered=await stage.shelf.answer(cube);return {entered:[...entered],ms:performance.now()-at}},
    puzzle:{solved,replay,solves:(cube,turns)=>rules.done(replay(cube,turns)),goal:45,prepare:puzzle==='pyraminx'?t('prepare'):'',setup:own?.hold||(puzzle==='pyraminx'?t('pyraminx'):''),
     mix(){let mix;do mix=root.SolveACube.puzzles[puzzle].mix();while(rules.done(replay(solved,mix)));return mix}}})
  },e=>{console.error(e);if(!left)say(t('offline'))})
 }
 // The 3×3 has its own page to choose on, and only comes here to race.
 if(stage.duel)away(stage.duel);else home();
 return {leave}
}
root.CubeGames?.add({id:'race',puzzles:['2x2','pyraminx'],tint:{page:'#ffeeeb',tile:'#ffd9d3',strong:'#ffaea4'},open});
root.RaceWords=words
})(globalThis);

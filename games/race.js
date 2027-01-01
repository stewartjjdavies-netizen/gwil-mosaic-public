// Race for the 2×2 and the Pyraminx. The race itself is race.js, the same one the 3×3 has, loaded when it's first wanted.
(root=>{
'use strict';
const words={title:'Race|Ras|Carrera|比赛|レース',offline:'Race needs a connection the first time.|Mae angen cysylltiad ar Ras y tro cyntaf.|La primera vez hace falta conexión.|首次使用比赛需要联网。|レースは最初だけ接続が必要です。',
 pyraminx:'Start solved. Green in front, yellow underneath. U is the top, L is left, R is right and B is the back. A small letter turns just the point.|Dechreua gydag un wedi’i ddatrys. Gwyrdd o dy flaen, melyn oddi tano. U yw’r brig, L y chwith, R y dde a B y cefn. Mae llythyren fach yn troi’r pwynt yn unig.|Empieza con uno resuelto. Verde delante y amarillo abajo. U es arriba, L izquierda, R derecha y B atrás. Una letra minúscula gira solo la punta.|从还原状态开始，绿前黄下。U 是上，L 是左，R 是右，B 是后。小写字母只转动尖角。|完成状態から緑を手前、黄を下にします。Uは上、Lは左、Rは右、Bは後ろです。小文字は角だけを回します。',
 prepare:'Set up my Pyraminx|Paratoi fy Mhyraminx|Preparar mi Pyraminx|准备金字塔魔方|ピラミンクスを準備',
 kept:'Your time is saved with it in My Scrambles.|Mae dy amser wedi’i gadw gydag ef yn Fy mhosau.|Tu tiempo se ha guardado en Mis mezclas.|你的时间已保存到“我的打乱”。|タイムはスクランブルに保存しました。',notKept:'Your time couldn’t be saved.|Methu cadw dy amser.|No se pudo guardar tu tiempo.|无法保存你的时间。|タイムを保存できませんでした。'};
const languages=['en','cy','es','zh','ja'];
function open(stage){
 const {rules,puzzle,own}=stage,t=k=>words[k].split('|')[Math.max(0,languages.indexOf(stage.lang))];let race=null,left=false;
 const solved=own?.base||rules.solved,replay=rules.replay,leave=()=>{left=true;race?.close();race=null};
 stage.page({title:t('title'),html:'<div data-race></div><p class="gameNote" role="status" data-said></p>',on:{back:()=>{leave();stage.leave()}}});
 const host=root.document.querySelector('.gamePage [data-race]'),say=text=>{const el=root.document.querySelector('.gamePage [data-said]');if(el)el.textContent=text};
 stage.files('race.js').then(()=>{
  if(left)return;
  race=root.CubeRace.mount(host,{language:stage.lang,paint:stage.turning,click:stage.moveSound,
   only:own?{seq:own.path,result:({ms})=>say(t(stage.keepTime?.({name:own.name,path:own.path,ms})?'kept':'notKept'))}:undefined,
   solve:async cube=>{const at=performance.now(),entered=await stage.shelf.answer(cube);return {entered:[...entered],ms:performance.now()-at}},
   puzzle:{solved,replay,solves:(cube,turns)=>rules.done(replay(cube,turns)),goal:45,prepare:puzzle==='pyraminx'?t('prepare'):'',setup:own?.hold||(puzzle==='pyraminx'?t('pyraminx'):''),
    mix(){let mix;do mix=root.SolveACube.puzzles[puzzle].mix();while(rules.done(replay(solved,mix)));return mix}}})
 },e=>{console.error(e);if(!left)say(t('offline'))});
 return {leave}
}
root.CubeGames?.add({id:'race',puzzles:['2x2','pyraminx'],tint:{page:'#ffeeeb',tile:'#ffd9d3',strong:'#ffaea4'},open});
root.RaceWords=words
})(globalThis);

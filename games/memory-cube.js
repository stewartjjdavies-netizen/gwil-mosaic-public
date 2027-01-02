// Memory Cube: study a locked target, then reconstruct from a solved cube.
// Only the stage's own storage is accessed; no solver hints or shared records.
(function(root){
 'use strict';
 let active=null;
 function variant(C,bank,pyra=false){
 const VERSION=1;
 const LEVELS=Object.freeze([
  {distance:1,seconds:15},{distance:2,seconds:15},{distance:3,seconds:20},
  {distance:4,seconds:25},{distance:5,seconds:30}
 ].map(Object.freeze));
 const W={
 title:'Memory Cube|Ciwb Cof|Cubo de memoria|记忆魔方|記憶キューブ',
 intro:'Study the cube, including the hidden faces. When time is up, recreate it from memory using a solved cube.|Astudiwch y ciwb, gan gynnwys yr wynebau cudd. Pan ddaw’r amser i ben, ail-grewch ef o’r cof gan ddefnyddio ciwb wedi’i ddatrys.|Estudia el cubo, incluidas las caras ocultas. Cuando termine el tiempo, recréalo de memoria a partir de un cubo resuelto.|观察魔方，包括隐藏面。时间结束后，从已还原的魔方凭记忆复原图案。|隠れた面も含めてキューブを覚えよう。時間が来たら、完成したキューブから記憶を頼りに再現しよう。',
 introPyra:'Study all four faces of the Pyraminx. When time is up, recreate the position from a solved Pyraminx.|Astudia bedwar wyneb y Pyraminx. Pan ddaw’r amser i ben, ail-grea’r safle o Pyraminx wedi’i ddatrys.|Estudia las cuatro caras del Pyraminx. Cuando termine el tiempo, recrea la posición desde un Pyraminx resuelto.|观察金字塔魔方的全部四个面。时间结束后，从已还原的金字塔魔方复原图案。|ピラミンクスの4面を覚えよう。時間が来たら、完成状態から再現しよう。',
 hiddenPyra:'Remember this Pyraminx. You’ll make it from a solved one. Drag to see all four faces.|Cofia’r Pyraminx hwn. Byddi di’n ei greu o un wedi’i ddatrys. Llusga i weld y pedwar wyneb.|Memoriza este Pyraminx. Recréalo desde uno resuelto. Arrastra para ver las cuatro caras.|记住这个金字塔魔方。稍后从还原状态拼出这个样子。拖动查看四个面。|この配置を覚えて、そろったピラミンクスから再現しよう。ドラッグで4面を見よう。',
 conflict:'Progress changed in another tab. Reload the saved game to carry on.|Newidiodd cynnydd mewn tab arall. Ail-lwytha’r gêm a gadwyd i ddal ati.|El progreso cambió en otra pestaña. Recarga la partida guardada para continuar.|另一标签页已更新进度。重新加载已保存的游戏以继续。|別のタブで進行状況が変わりました。保存されたゲームを再読み込みして続けてください。',
 reload:'Reload saved game|Ail-lwytho’r gêm a gadwyd|Recargar partida guardada|重新加载游戏|保存されたゲームを再読み込み',
 level:'Level {0}|Lefel {0}|Nivel {0}|第 {0} 关|レベル {0}',
 settingsOne:'1 move from solved · {1} seconds to study|1 symudiad o fod wedi datrys · {1} eiliad i astudio|A 1 movimiento de resuelto · {1} segundos de estudio|离还原 1 步 · 观察 {1} 秒|完成から 1 手 · 覚える時間 {1} 秒',
 movesLabel:'Moves|Symudiadau|Movimientos|步数|手数',
 studiesLabel:'Studies|Astudio|Consultas|观察次数|確認回数',
 settings:'{0} moves from solved · {1} seconds to study|{0} symudiad o fod wedi datrys · {1} eiliad i astudio|A {0} movimientos de resuelto · {1} segundos de estudio|离还原 {0} 步 · 观察 {1} 秒|完成から {0} 手 · 覚える時間 {1} 秒',
 expert:'Expert|Arbenigwr|Experto|专家|上級',
 play:'Play|Chwarae|Jugar|开始|プレイ',
 carry:'Carry on|Dal ati|Continuar|继续|続ける',
 study:'Study the target|Astudiwch y targed|Estudia el objetivo|观察目标|目標を覚えよう',
 second:'1 second left|1 eiliad ar ôl|Queda 1 segundo|剩余 1 秒|残り 1 秒',
 seconds:'{0} seconds left|{0} eiliad ar ôl|Quedan {0} segundos|剩余 {0} 秒|残り {0} 秒',
 hidden:'Remember this cube. You’ll make it from a solved one. Drag to look around.|Cofia’r ciwb hwn. Byddi di’n ei greu o giwb wedi’i ddatrys. Llusga i edrych o’i gwmpas.|Memoriza este cubo. Recrea la posición desde un cubo resuelto. Arrastra para verlo por todos lados.|记住这个魔方。稍后从还原状态拼出这个样子。拖动可查看各面。|この配置を覚えて、そろったキューブから再現しよう。ドラッグで裏側も見られるよ。',
 ready:'Ready|Yn barod|Listo|准备好了|準備完了',
 recall:'Recreate from memory|Ail-greu o’r cof|Recrea de memoria|凭记忆复原|記憶から再現しよう',
 noLimit:'No time limit now.|Dim terfyn amser nawr.|Ahora no hay límite de tiempo.|现在没有时间限制。|ここからは時間制限なし。',
 moves:'Moves: {0}|Symudiadau: {0}|Movimientos: {0}|步数：{0}|手数：{0}',
 studies:'Studies: {0}|Astudio: {0}|Consultas: {0}|观察次数：{0}|確認回数：{0}',
 againStudy:'Study again (restart)|Astudio eto (ailddechrau)|Estudiar otra vez (reiniciar)|再次观察（重新开始）|もう一度覚える（やり直し）',
 levels:'Choose level|Dewis lefel|Elegir nivel|选择关卡|レベル選択',
 home:'Back to Home|Yn ôl i Hafan|Volver al inicio|返回主页|ホームに戻る',
 win:'Position matched!|Safle wedi’i gyfateb!|¡Posición igualada!|魔方状态匹配！|同じ配置になった！',
 time:'Reconstruction time: {0}|Amser ail-greu: {0}|Tiempo de reconstrucción: {0}|复原用时：{0}|再現時間：{0}',
 new:'Play again|Chwarae eto|Jugar de nuevo|再玩一次|もう一度遊ぶ',
 invalid:'Saved Memory Cube progress could not be read. Choose a new level.|Ni ellid darllen cynnydd Ciwb Cof. Dewiswch lefel newydd.|No se pudo leer el progreso guardado. Elige un nivel nuevo.|无法读取进度，请选择新关卡。|保存された進行状況を読み込めません。新しいレベルを選んでください。',
 storage:'Progress could not be saved on this device.|Ni ellid cadw cynnydd ar y ddyfais hon.|No se pudo guardar el progreso en este dispositivo.|无法在此设备上保存进度。|この端末に進行状況を保存できません。',
 error:'The turn could not be verified. Your previous position is restored.|Ni ellid gwirio’r symudiad. Adferwyd eich safle blaenorol.|No se pudo verificar el giro. Se restauró la posición anterior.|无法验证操作，已恢复上一位置。|操作を確認できなかったため、前の位置に戻しました。'
 };
 const langNames=['en','cy','es','zh','ja'];
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const btn=(id,label,primary=false)=>'<button type="button" class="'+(primary?'pill':'button')+'" data-act="'+id+'">'+esc(label)+'</button>';
 const panel=h=>'<div class="panel">'+h+'</div>';
 const copy=x=>JSON.parse(JSON.stringify(x)),int=(n,a,b)=>Number.isSafeInteger(n)&&n>=a&&n<=b;
 const move=m=>typeof m==='string'&&(pyra?/^[ULRBulrb]'?$/:/^[URFDLB](?:2|')?$/).test(m);
 const batch=a=>Array.isArray(a)&&a.length>=1&&a.length<=(pyra?1:2)&&a.every(move);
 const inverse=m=>m.endsWith('2')?m:m.endsWith("'")?m[0]:m+"'";
 const undo=a=>a.slice().reverse().map(inverse);
 const half=h=>h==null?null:typeof h==='string'?[h]:Array.isArray(h)?h.slice():false;
 const target=s=>bank.levels[s.level][s.index].cube;
 // Centreless 2×2 targets have 24 equivalent physical holds. Rotate all
 // stickers together (not colour names independently). Keep 3×3 exact.
 const holds=new Map();
 function matched(s,cube){
  const t=target(s);
  if(C.solved.length!==24)return cube===t;
  if(!holds.has(t)){
   const poses=new Set([t]),q=[t];
   for(let i=0;i<q.length;i++)for(const route of [['R',"L'"],['U',"D'"],['F',"B'"]]){
    const p=C.replay(q[i],route);if(!poses.has(p)){poses.add(p);q.push(p);}
   }
   holds.set(t,poses);
  }
  return holds.get(t).has(cube);
 }
 const activeMoves=s=>s.history.reduce((n,a)=>n+a.cost,0);
 const now=()=>Date.now();
 const format=ms=>{const n=Math.floor(ms/1000);return Math.floor(n/60)+':'+String(n%60).padStart(2,'0');};
 function fresh(level,index,studies=1){
  const start=now();
  return {version:VERSION,bankVersion:bank.version,level,index,studies,phase:'study',
   studyStarted:start,deadline:start+LEVELS[level].seconds*1000,observedAt:start,
   cube:C.solved,history:[],half:null,total:0,elapsed:0};
 }
 function valid(s){
  try{
   if(!s||s.version!==VERSION||s.bankVersion!==bank.version||!int(s.level,0,4)||
    !int(s.index,0,bank.levels[s.level].length-1)||!int(s.studies,1,Number.MAX_SAFE_INTEGER)||
    !['study','recall','done'].includes(s.phase)||!int(s.studyStarted,0,Number.MAX_SAFE_INTEGER)||
    !int(s.deadline,0,Number.MAX_SAFE_INTEGER)||s.deadline-s.studyStarted!==LEVELS[s.level].seconds*1000||
    !int(s.observedAt,s.studyStarted,Number.MAX_SAFE_INTEGER)||
    !int(s.total,0,Number.MAX_SAFE_INTEGER)||!Number.isFinite(s.elapsed)||s.elapsed<0||
    !(s.half===null||batch(s.half))||!Array.isArray(s.history)||s.history.length>100000||
    !s.history.every(a=>a&&batch(a.turns)&&(pyra?a.cost===1:int(a.cost,0,2)))||!C.check(s.cube).ok)return false;
   if(s.phase==='study')return s.cube===C.solved&&s.history.length===0&&s.total===0&&s.elapsed===0&&s.half===null;
   const charged=activeMoves(s);
   if(charged>s.total||(s.total-charged)%2!==0)return false;
   let cube=C.solved;
   for(const a of s.history){if(matched(s,cube))return false;cube=C.replay(cube,a.turns);}
   return cube===s.cube&&(s.phase==='done')===matched(s,cube)&&(s.phase!=='done'||s.half===null);
  }catch{return false;}
 }
 // One saved run. Prefer an unfinished one, keeping this device's on a tie.
 function join(mine,theirs){
  const a=valid(mine)?mine:null,b=valid(theirs)?theirs:null;
  const sameStudy=a&&b&&a.level===b.level&&a.index===b.index&&a.studyStarted===b.studyStarted;
  const phaseRank={study:0,recall:1,done:2};
  const s=pyra&&sameStudy&&phaseRank[b.phase]>phaseRank[a.phase]?b:!a||(a.phase==='done'&&b&&b.phase!=='done'&&!sameStudy)?b:a;
  if(!s)return null;
  const {version,bankVersion,level,index,studies,studyStarted,deadline,cube,total,elapsed}=s;
  let {phase,observedAt}=s;
  // Carry the absolute deadline across devices. A backwards clock or a
  // study that has already ended must never show the target again.
  if(phase==='study'){
   const t=now();
   if(t>=deadline||t<observedAt||(sameStudy&&b.phase!=='study')){
    phase='recall';observedAt=Math.max(observedAt,deadline);
   }
  }
  const history=s.history.map(({turns,cost})=>({turns:turns.slice(),cost}));
  return {version,bankVersion,level,index,studies,phase,studyStarted,deadline,observedAt,cube,total,elapsed,history,half:s.half?.slice()??null};
 }
 function open(stage){
  if(active)active.leave();
  let s=null,b=null,live=true,gen=0,view='menu',timer=null,listen=false,lastWall=0,lastSecond=-1,gone=false,
   running=false,lastMs=0,storageError=false,notice='',lastSaved=null,conflicted=false;
  const lang=()=>Math.max(0,langNames.indexOf(String((typeof stage.lang==='function'?stage.lang():stage.lang)||root.document?.documentElement?.lang||'en').toLowerCase().split('-')[0]));
  const t=(k,...args)=>W[k].split('|')[lang()].replace(/\{(\d+)\}/g,(_,i)=>String(args[i]??''));
  function tick(){if(running&&s){const n=Number(stage.time.ms);if(Number.isFinite(n)&&n>=0){s.elapsed+=Math.max(0,n-lastMs);lastMs=n;}}}
  function startClock(){if(!running&&live){stage.time.start();lastMs=Number(stage.time.ms)||0;running=true;}}
  function stopClock(){if(running){tick();stage.time.stop();running=false;}}
  // For the new Pyraminx slot, never overwrite a restore or another tab's
  // newer run. Only the current owner of the exact saved snapshot may write.
  const fingerprint=v=>JSON.stringify(v??null);
  function current(show=true){
   if(!pyra)return true;
   if(conflicted)return false;
   try{if(fingerprint(stage.load())===lastSaved)return true;}catch{}
   if(!show)return false;
   conflicted=true;
   if(show){abandon();view='conflict';const id=gen;stage.page({title:t('title'),html:panel(esc(t('conflict')))+btn('reload',t('reload'),true),
    on:{reload:()=>{if(!guard(id))return;let raw;try{raw=stage.load();}catch{raw={};}lastSaved=fingerprint(raw);conflicted=false;s=valid(raw)?copy(raw):null;lastWall=s?.observedAt??0;storageError=false;notice='';if(s?.phase==='done')result();else levels(raw!=null&&!s);},back:home,home}});}
   return false;
  }
  function save(){if(s&&live&&current(false)){tick();try{storageError=stage.save(copy(s))===false;if(!storageError&&pyra)lastSaved=fingerprint(s);}catch{storageError=true;}return !storageError;}return false;}
  const warning=()=>storageError?panel(esc(t('storage'))):'';
  function remaining(){
   const n=now();
   // A backwards clock jump fails closed; never grant another study window.
   if(n<s.studyStarted||n<s.observedAt||n<lastWall)return 0;
   lastWall=n;return Math.max(0,s.deadline-n);
  }
  function clearTimer(){
   if(timer!==null){root.clearTimeout(timer);timer=null;}
   if(listen){root.document?.removeEventListener?.('visibilitychange',visibility);listen=false;}
  }
  function prepareRecall(){s.phase='recall';s.observedAt=Math.max(s.studyStarted,s.observedAt,now());}
  function checkpointStudy(){
   if(s?.phase==='study'){
    if(remaining()<=0)prepareRecall();
    else s.observedAt=Math.max(s.observedAt,lastWall);
   }
  }
  function abandon(){
   clearTimer();stopClock();gen++;if(b)b.lock(true);b=null;
  }
  function leave(){
   if(!live)return;
   checkpointStudy();abandon();save();live=false;if(active===session)active=null;
  }
  const session={leave,save};active=session;
  function home(){if(!live)return;leave();stage.leave();}
  const guard=id=>live&&gen===id;
  function choose(level,repeat=false){
   if(!live||!current())return;
   abandon();const old=s,n=bank.levels[level].length;
   let index=Math.floor(Math.random()*n);
   if(old?.level===level){if(repeat)index=old.index;else if(index===old.index)index=(index+1)%n;}
   s=fresh(level,index,repeat&&old?.level===level?old.studies+1:1);
   lastWall=s.studyStarted;notice='';if(pyra&&!save()){levels();return;}if(!pyra)save();study();
  }
  function levels(invalid=false){
   if(!live||!current())return;
   checkpointStudy();abandon();save();view='menu';const id=gen,on={home,back:home};
   const list=LEVELS.map((row,i)=>{
    const key='level'+i,carry=s?.level===i&&s.phase!=='done';
    on[key]=()=>{if(!guard(id))return;if(carry)resume();else choose(i);};
    return '<button type="button" class="gameRow" data-act="'+key+'"><b>'+esc(t('level',i+1))+(i===4?'<small>'+esc(t('expert'))+'</small>':'')+'</b><span>'+esc(t(carry?'carry':'play'))+'<small>'+esc(t(row.distance===1?'settingsOne':'settings',row.distance,row.seconds))+'</small></span></button>';
   }).join('');
   stage.page({title:t('title'),html:(invalid?panel(esc(t('invalid'))):'')+panel(esc(t(pyra?'introPyra':'intro')))+list+warning(),on});
  }
  function resume(){
   if(!live||!s||!current())return;
   if(s.phase==='study'){checkpointStudy();if(s.phase==='study')study();else{save();recall();}}
   else if(s.phase==='recall')recall();else result();
  }
  const studyHead=seconds=>'<div class="panel gameNumbers"><div><small>'+esc(t('study'))+'</small><b role="timer">'+esc(t(seconds===1?'second':'seconds',seconds))+'</b></div></div><p class="gameNote">'+esc(t(pyra?'hiddenPyra':'hidden'))+'</p>';
  // The cube turns itself back to solved, so it's clear which cube they start from. It's quick, because it's also the way back.
  // Not if they were away when the time ran out: that would be another look at the target.
  async function unwind(id){
   const away=gone||root.document?.hidden||now()-s.deadline>1500;
   if(away||typeof b?.play!=='function')return recall();
   view='solving';b.head(recallHead());b.foot(warning());
   try{await b.play(undo(bank.levels[s.level][s.index].route.split(' ')),{pace:240});}catch{}
   if(guard(id)&&view==='solving')recall();
  }
  function endStudy(id){
   if(!guard(id)||s.phase!=='study'||!current())return;
   prepareRecall();clearTimer();if(b)b.lock(true);
   // Persist phase first so even a crash during board replacement never
   // restores the target or restarts the study time.
   const stored=save();if(pyra&&!stored){recall();return;}unwind(id);
  }
  function updateStudy(id){
   if(!guard(id)||view!=='study'||s.phase!=='study'||!current())return;
   if(timer!==null){root.clearTimeout(timer);timer=null;}
   const left=remaining();
   if(left<=0){endStudy(id);return;}
   const seconds=Math.ceil(left/1000);
   if(seconds!==lastSecond){lastSecond=seconds;b.head(studyHead(seconds));}
   timer=root.setTimeout(()=>updateStudy(id),Math.min(left,left%1000||1000));
  }
  // Coming back counts as away until the time has been looked at, as it may have run out meanwhile.
  function visibility(){if(root.document?.hidden)gone=true;if(live&&view==='study')updateStudy(gen);if(!root.document?.hidden)gone=false;}
  function study(){
   if(!live||s.phase!=='study'||!current())return;
   checkpointStudy();if(s.phase!=='study'){save();recall();return;}
   if(pyra&&fingerprint(s)!==lastSaved&&!save()){levels();return;}
   abandon();view='study';const id=gen,left=remaining();
   if(left<=0){endStudy(id);return;}
   lastSecond=Math.ceil(left/1000);gone=!!root.document?.hidden;
   b=stage.board({title:t('title'),cube:target(s),head:studyHead(lastSecond),
    foot:warning()+btn('ready',t('ready'),true),
    on:{ready:()=>endStudy(id),levels:()=>{if(guard(id))levels();},back:()=>{if(guard(id))levels();},home},
    undoHistory:[],half:null,...(pyra?{locked:true}:{}),allow:()=>false,
    // A host that somehow commits a turn on the locked view must not let
    // the player study a modified target. End the study without charging.
    turned:()=>{if(guard(id))endStudy(id);}});
   b.look(true);
   if(root.document?.addEventListener){root.document.addEventListener('visibilitychange',visibility);listen=true;}
   updateStudy(id);
  }
  function recallHead(){return '<div class="panel gameNumbers"><div><small>'+esc(t('movesLabel'))+'</small><b>'+s.total+'</b></div><div><small>'+esc(t('studiesLabel'))+'</small><b>'+s.studies+'</b></div></div><p class="gameNote">'+esc(t('recall'))+' · '+esc(t('noLimit'))+'</p>'+(notice?panel('<p role="status">'+esc(t(notice))+'</p>'):'');}
  const recallFoot=()=>warning()+btn('studyAgain',t('againStudy'));
  function allow(a){
   const {turns,cost,undo:back}=a||{};
   if(!live||s?.phase!=='recall'||!current()||!int(cost,0,2)||typeof back!=='boolean'||!Array.isArray(turns))return false;
   if(!turns.length)return !pyra&&cost===0;
   if(pyra&&cost!==1)return false;
   if(!batch(turns)||s.history.length>=100000||s.total>Number.MAX_SAFE_INTEGER-cost)return false;
   if(back){
    const prior=s.history.at(-1);
    if(!prior||prior.cost!==cost)return false;
    if(pyra&&turns[0]!==inverse(prior.turns[0]))return false;
    if(C.replay(s.cube,turns)!==C.replay(s.cube,prior.turns)&&C.replay(s.cube,turns)!==C.replay(s.cube,undo(prior.turns)))return false;
   }
   return true;
  }
  function turned(id,a){
   if(!guard(id)||s.phase!=='recall'||!current())return;
   try{
    if(!allow(a))throw Error('Refused turn');
    const {turns,cost,undo:back,cube}=a;
    const nextHalf=!turns.length&&a.half==null?s.half:half(a.half);
    if(nextHalf!==null&&!batch(nextHalf))throw Error('Invalid half');
    const expected=turns.length?C.replay(s.cube,back?undo(s.history.at(-1).turns):turns):s.cube;
    if(cube!==expected)throw Error('Noncanonical cube');
    if(turns.length){if(back)s.history.pop();else s.history.push({turns:turns.slice(),cost});}
    s.cube=expected;s.total+=back?-cost:cost;s.half=nextHalf;notice='';
    // Compare every facelet, accepting a different legal hold only on 2×2.
    if(matched(s,s.cube)){s.phase='done';s.half=null;stopClock();b.lock(true);save();result();return;}
    save();b.head(recallHead());b.foot(recallFoot());
   }catch{notice='error';recall();}
  }
  function recall(){
   if(!live||s.phase!=='recall'||!current())return;
   abandon();view='recall';const id=gen;
   // The target and scramble route are never passed to reconstruction UI.
   b=stage.board({title:t('title'),cube:s.cube,head:recallHead(),foot:recallFoot(),
    on:{studyAgain:()=>{if(guard(id))choose(s.level,true);},levels:()=>{if(guard(id))levels();},back:()=>{if(guard(id))levels();},home},
    undoHistory:copy(s.history),half:s.half?s.half.slice():null,
    allow:a=>guard(id)&&allow(a),turned:a=>turned(id,a)});
   b.lock(false);startClock();
  }
  function result(){
   if(!live||!current())return;
   abandon();save();view='done';const id=gen;
   stage.page({title:t('title'),html:panel('<h2>'+esc(t('win'))+'</h2><p>'+esc(t('level',s.level+1))+'</p><p>'+esc(t('moves',s.total))+' · '+esc(t('studies',s.studies))+'</p><p>'+esc(t('time',format(s.elapsed)))+'</p>')+warning()+btn('again',t('new'),true),
    on:{again:()=>{if(guard(id))choose(s.level);},levels:()=>{if(guard(id))levels();},back:()=>{if(guard(id))levels();},home}});
  }
  let raw;try{raw=stage.load();}catch{raw={};}lastSaved=fingerprint(raw);
  if(valid(raw)){s=copy(raw);lastWall=s.observedAt;levels();}
  else levels(raw!==null&&raw!==undefined);
  return session;
 }
 return {open,join};
 }
 const three=variant(root.CubeCheck,root.MemoryCubeBank);
 let two,pyra;
 function model(puzzle='3x3'){
  if(puzzle==='3x3')return three;
  if(puzzle==='2x2'&&root.CubeGameTwo&&root.MemoryCubeTwoBank)return two??=variant(root.CubeGameTwo,root.MemoryCubeTwoBank);
  if(puzzle==='pyraminx'&&root.UnfoldedPyraminxModel&&root.MemoryCubePyraminxBank){
   const M=root.UnfoldedPyraminxModel;
   // The only reachable persisted states are exact legal replays from the canonical
   // solved frame; validation also compares the replay with all 36 saved stickers.
   const C={solved:M.solved,replay:M.replay,check:c=>({ok:typeof c==='string'&&/^[YBRG]{36}$/.test(c)})};
   return pyra??=variant(C,root.MemoryCubePyraminxBank,true);
  }
  return null;
 }
 root.CubeGames.add({id:'memoryCube',tint:{page:'#eefbf0',tile:'#a8edaa',strong:'#77e37a'},
  puzzles:['3x3','2x2','pyraminx'],open:stage=>{const g=model(stage.puzzle);if(!g)throw Error('Unsupported Memory Cube puzzle');return g.open(stage)},
  join:(mine,theirs,puzzle='3x3')=>model(puzzle)?.join(mine,theirs)??null});
})(globalThis);

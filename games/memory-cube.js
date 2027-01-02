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
  // Only the first level demonstrates the return to solved. Later levels must not reveal the route.
  // Not if they were away when the time ran out: that would be another look at the target.
  async function unwind(id){
   const away=gone||root.document?.hidden||now()-s.deadline>1500;
   if(s.level!==0||away||typeof b?.play!=='function')return recall();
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
 // Real attempts live beside, but independently of, the existing screen save.
 // With no real attempt the legacy shape is unchanged. The backup host calls
 // the game's join, so importing either mode cannot displace the other.
 const Pwords={
  screen:'On screen|Ar y sgrin|En pantalla|屏幕上|画面で',
  real:'Real cube|Ciwb go iawn|Cubo real|真实魔方|本物のキューブ',
  ways:'How to play|Sut i chwarae|Cómo jugar|游戏方式|遊び方',
  level:'Level {0}|Lefel {0}|Nivel {0}|第 {0} 关|レベル {0}',
  play:'Play|Chwarae|Jugar|开始|プレイ',
  carry:'Carry on|Dal ati|Continuar|继续|続ける',
  again:'Play again|Chwarae eto|Jugar de nuevo|再玩一次|もう一度遊ぶ',
  solvedCube:'Start with a solved cube, white on top and green facing you. Keep that orientation for the turns.|Dechreua gyda chiwb wedi’i ddatrys, gwyn ar ben a gwyrdd yn dy wynebu. Cadw’r cyfeiriad hwn ar gyfer y troeon.|Empieza con un cubo resuelto, blanco arriba y verde hacia ti. Mantén esa orientación para los giros.|从已还原的魔方开始，白色朝上，绿色朝前。转动时保持这个朝向。|完成したキューブを白が上、緑が手前になるように持とう。手順中はこの向きを保とう。',
  solvedPyra:'Start with a solved Pyraminx, green facing you and yellow underneath. U is the top, L is left, R is right and B is the back. A small letter turns just the tip. ′ means anticlockwise, looking at that tip.|Dechreua gyda Pyraminx wedi’i ddatrys, gwyrdd yn dy wynebu a melyn oddi tano. U yw’r brig, L y chwith, R y dde a B y cefn. Mae llythyren fach yn troi’r blaen yn unig. Mae ′ yn golygu gwrthglocwedd wrth edrych ar y blaen.|Empieza con un Pyraminx resuelto, verde hacia ti y amarillo debajo. U es arriba, L izquierda, R derecha y B detrás. Una minúscula gira solo la punta. ′ significa antihorario mirando esa punta.|从已还原的金字塔魔方开始，绿色朝前，黄色朝下。U 为上，L 为左，R 为右，B 为后。小写字母只转动尖角。′ 表示面对该尖角逆时针转动。|完成したピラミンクスを緑が手前、黄が下になるように持とう。Uは上、Lは左、Rは右、Bは奥。小文字は先端だけを回す。′はその先端を正面から見て反時計回り。',
  start:'Start|Dechrau|Empezar|开始|スタート',
  done:'Done|Wedi gorffen|Hecho|完成|できた',
  yes:'Yes|Ie|Sí|是|はい',
  no:'No|Na|No|否|いいえ',
  choose:'Choose level|Dewis lefel|Elegir nivel|选择关卡|レベル選択',
  cancel:'Cancel|Canslo|Cancelar|取消|キャンセル',
  storage:'Progress could not be saved. Try again.|Ni ellid cadw cynnydd. Ceisia eto.|No se pudo guardar el progreso. Inténtalo de nuevo.|无法保存进度。请重试。|進行状況を保存できなかった。もう一度試してね。',
  changed:'The saved game changed. Return to the level list to reload it.|Newidiodd y gêm a gadwyd. Dychwela i’r rhestr lefelau i’w hail-lwytho.|La partida guardada cambió. Vuelve a la lista de niveles para recargarla.|保存的游戏已改变。返回关卡列表重新加载。|保存されたゲームが変わった。レベル一覧に戻って読み直そう。',
  newGame:'Start a new attempt? The current real-cube attempt will end.|Dechrau cynnig newydd? Bydd y cynnig ciwb go iawn presennol yn dod i ben.|¿Empezar otro intento? Terminará el intento actual con el cubo real.|开始新挑战？当前真实魔方挑战将结束。|新しい挑戦を始める？現在の実物キューブの挑戦は終了するよ。',
  intro:'Use your own solved puzzle. Study the target, then recreate it from memory. You check the match yourself.|Defnyddia dy bos go iawn wedi’i ddatrys. Astudia’r targed, yna ail-grea ef o’r cof. Ti sy’n gwirio’r cyfatebiaeth.|Usa tu propio puzle resuelto. Estudia el objetivo y recréalo de memoria. Tú compruebas si coincide.|使用自己已还原的魔方。观察目标，然后凭记忆复现。由你自己确认是否匹配。|完成した自分のパズルを使おう。目標を覚えてから記憶で再現し、自分で一致を確認しよう。',
  study:'Study the target. Look at every face.|Astudia’r targed. Edrycha ar bob wyneb.|Estudia el objetivo. Mira todas las caras.|观察目标，查看每个面。|目標の全ての面を覚えよう。',
  seconds:'{0} seconds to study|{0} eiliad i astudio|{0} segundos de estudio|观察 {0} 秒|覚える時間 {0} 秒',
  left:'{0} seconds left|{0} eiliad ar ôl|Quedan {0} segundos|剩余 {0} 秒|残り {0} 秒',
  recall:'Recreate the target on your own puzzle. Tap Done when you are ready to compare.|Ail-grea’r targed ar dy bos dy hun. Tapia Wedi gorffen pan fyddi di’n barod i gymharu.|Recrea el objetivo con tu puzle. Toca Hecho cuando quieras comparar.|用自己的魔方复现目标。准备比较时点击完成。|自分のパズルで目標を再現しよう。比較する準備ができたら「できた」を押そう。',
  compare:'Compare every face of your puzzle with the target. Did you match it?|Cymhara bob wyneb o dy bos â’r targed. Wnest ti ei gyfateb?|Compara todas las caras de tu puzle con el objetivo. ¿Coinciden?|比较你的魔方与目标的每个面。匹配了吗？|自分のパズルと目標の全ての面を比べよう。一致した？',
  matched:'You confirmed a match.|Cadarnheaist gyfatebiaeth.|Confirmaste que coincide.|你确认了匹配。|一致したと確認できたね。',
  missed:'You reported a different position.|Dywedaist fod y safle’n wahanol.|Indicaste que la posición era distinta.|你确认了状态不同。|違う配置だったと記録したよ。',
  reset:'These turns return the target to solved. Only use them when your puzzle matches the target and is held as at the start.|Mae’r troeon hyn yn datrys y targed. Defnyddia nhw dim ond pan fydd dy bos yn cyfateb i’r targed ac yn cael ei ddal fel ar y dechrau.|Estos giros resuelven el objetivo. Úsalos solo si tu puzle coincide y lo sujetas como al principio.|这些转动可还原目标。仅当你的魔方与目标一致且保持初始朝向时使用。|この手順で目標配置は完成する。自分のパズルが目標と一致し、最初と同じ向きで持っている時だけ使おう。',
  last:'Last result|Canlyniad diwethaf|Último resultado|上次结果|前回の結果',
  holdCube:'White on top, green facing you.|Gwyn ar ben, gwyrdd yn dy wynebu.|Blanco arriba, verde hacia ti.|白色朝上，绿色朝前。|白が上、緑が手前。',
  holdPyra:'Green facing you, yellow underneath.|Gwyrdd yn dy wynebu, melyn oddi tano.|Verde hacia ti, amarillo debajo.|绿色朝前，黄色朝下。|緑が手前、黄が下。',
  time:'Reconstruction time: {0}|Amser ail-greu: {0}|Tiempo de reconstrucción: {0}|复现用时：{0}|再現時間：{0}'
 };
 const plangs=['en','cy','es','zh','ja'],pclone=x=>x==null?x:JSON.parse(JSON.stringify(x)),
  pfinger=x=>JSON.stringify(x??null),pint=(x,min=0,max=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(x)&&x>=min&&x<=max;
 const pesc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const pt=(stage,k,...a)=>Pwords[k].split('|')[Math.max(0,plangs.indexOf(String(typeof stage.lang==='function'?stage.lang():stage.lang||'en').split('-')[0]))].replace(/\{(\d+)\}/g,(_,i)=>String(a[i]??''));
 const pbtn=(id,label,primary=false)=>'<button type="button" class="'+(primary?'pill':'button')+'" data-act="'+id+'">'+pesc(label)+'</button>';
 const ppanel=s=>'<div class="panel">'+s+'</div>',pturns=a=>'<ol class="gameTurns">'+a.map(m=>'<li>'+pesc(m.replace("'",'′'))+'</li>').join('')+'</ol>';
 const ptime=ms=>Math.floor(ms/60000)+':'+String(Math.floor(ms/1000)%60).padStart(2,'0');
 const way=(stage,real)=>'<div class="gameWays" role="group" aria-label="'+pesc(pt(stage,'ways'))+'">'+['screen','real'].map(k=>'<button type="button" data-act="mode'+k+'" aria-pressed="'+((k==='real')===real)+'">'+pesc(pt(stage,k))+'</button>').join('')+'</div>';
 const onlyScreen=raw=>{if(raw==null||!Object.hasOwn(raw,'realMode'))return raw;const {realMode,...screen}=raw;return Object.keys(screen).length?screen:null;};
 const pack=(screen,real)=>real?{...screen,realMode:real}:screen;
 function modeOpen(stage,screenOpen,realOpen,isMenu){
  let inner=null,mode='screen',closed=false;
  const read=()=>stage.load(),write=(screen,real)=>{const value=pack(screen,real);return stage.save(value)!==false&&pfinger(read())===pfinger(value);};
  let knownScreen;
  const screen=Object.create(stage);
  for(const k of ['board','leave'])screen[k]=stage[k].bind(stage);
  screen.load=()=>{const v=onlyScreen(read());knownScreen=pfinger(v);return v;};
  screen.save=value=>{const raw=read(),v=onlyScreen(raw);if(pfinger(v)!==knownScreen)return false;
   const ok=write(value,raw?.realMode);if(ok)knownScreen=pfinger(value);return ok;};
  screen.page=o=>{if(isMenu(o))stage.page({...o,html:way(stage,false)+o.html,on:{...o.on,modescreen:()=>{},modereal:()=>switchTo('real')}});else stage.page(o);};
  const data={read:()=>pclone(read()?.realMode??null),write:(prior,next)=>{const raw=read();return pfinger(raw?.realMode)===pfinger(prior)&&write(onlyScreen(raw),next);}};
  function switchTo(next){
   if(closed||inner&&mode===next)return;
   inner?.leave();inner=null;mode=next;
   inner=next==='screen'?screenOpen(screen):realOpen(stage,data,()=>switchTo('screen'));
  }
  switchTo('screen');
  return {leave(){if(!closed){inner?.leave();closed=true;}},save(){return inner?.save?.();}};
 }
 function dualJoin(a,b,screenJoin,realJoin){
  return pack(screenJoin(onlyScreen(a),onlyScreen(b)),realJoin(a?.realMode,b?.realMode));
 }
 // Last self-reported result per level, and one resumable real attempt.
 // A later phase of the same attempt wins regardless of restore order.
 function realJoin(a,b,clean,rank){
  a=clean(a);b=clean(b);if(!a)return b;if(!b)return a;
  const x=a.run,y=b.run,done=r=>r?.phase==='done';let run=x||y;
  if(x&&y)run=x.id===y.id?(rank[x.phase]>rank[y.phase]||rank[x.phase]===rank[y.phase]&&x.rev>=y.rev?x:y):done(x)&&!done(y)?y:x;
  const results={...a.results};for(const [k,row] of Object.entries(b.results))if(!results[k]||row.at>results[k].at)results[k]=row;
  return pclone({version:1,run,results});
 }
 function physicalMemory(stage,data,screenMode){
  const pyra=stage.puzzle==='pyraminx',bank=pyra?root.MemoryCubePyraminxBank:stage.puzzle==='2x2'?root.MemoryCubeTwoBank:root.MemoryCubeBank;
  const rank={study:0,recall:1,compare:2,done:3},limits=[15,15,20,25,30],t=(...a)=>pt(stage,...a);
  const title=['Memory Cube','Ciwb Cof','Cubo de memoria','记忆魔方','記憶キューブ'][Math.max(0,plangs.indexOf(String(stage.lang||'en').split('-')[0]))];
  const clean=v=>memoryClean(v,bank),blank=()=>({version:1,run:null,results:{}});
  let prior=data.read(),all=clean(prior)||blank(),live=true,gen=0,timer=null,board=null,warning='',listening=false,lastWall=0;
  const run=()=>all.run, row=()=>bank.levels[run().level][run().index], now=()=>Date.now(),guard=id=>live&&id===gen;
  function clear(){gen++;if(timer!==null){root.clearTimeout(timer);timer=null;}if(listening){root.document?.removeEventListener?.('visibilitychange',visibility);listening=false;}board?.lock(true);board=null;}
  function persist(next){if(!live)return false;try{if(data.write(prior,next)){prior=pclone(next);all=next;warning='';return true;}}catch{}warning='storage';return false;}
  function current(show=true){if(pfinger(data.read())!==pfinger(prior)){warning='changed';if(!show)return false;clear();stage.page({title,html:ppanel(pesc(t(warning)))+pbtn('levels',t('choose'),true),on:{levels:reload,back:reload}});return false;}return live;}
  const warn=()=>warning?ppanel('<p role="status">'+pesc(t(warning))+'</p>'):'';
  function reload(){prior=data.read();all=clean(prior)||blank();warning='';menu();}
  function leave(){if(!live)return;if(run()?.phase==='study'&&current(false)){const r=run();if(now()<lastWall||now()>=r.deadline)transition('recall',{recallAt:now()},false);else if(now()>r.observedAt)persist({...all,run:{...r,observedAt:now(),rev:r.rev+1}});}clear();live=false;}
  function home(){leave();stage.leave();}
  function transition(phase,extra={},render=true){
   const r=run();if(!r||!current(render))return false;
   const next={...all,run:{...r,...extra,phase,rev:r.rev+1}};
   if(phase==='done')next.results={...all.results,[r.level]:{id:r.id,matched:extra.matched,elapsed:r.elapsed,at:extra.at}};
   if(!persist(next)){clear();if(render)stage.page({title,html:warn()+pbtn('levels',t('choose'),true),on:{levels:reload,back:reload}});return false;}
   if(render)show();return true;
  }
  function menu(){
   clear();if(!current())return;
   const id=gen,on={modescreen:()=>{if(guard(id))screenMode();},modereal:()=>{},back:home,home};
   const rows=limits.map((sec,i)=>{const key='level'+i,carry=run()?.level===i&&run().phase!=='done';on[key]=()=>{if(!guard(id))return;if(carry)show();else setup(i);};
    const previous=all.results[i],detail=t('seconds',sec)+(previous?' · '+t(previous.matched?'matched':'missed'):'');
    return '<button type="button" class="gameRow" data-act="'+key+'"><b>'+pesc(t('level',i+1))+'</b><span>'+pesc(t(carry?'carry':'play'))+'<small>'+pesc(detail)+'</small></span></button>';}).join('');
   if(run()?.phase==='done')on.last=()=>{if(guard(id))show();};
   stage.page({title,html:way(stage,true)+ppanel(pesc(t('intro')))+warn()+(on.last?pbtn('last',t('last')):'')+rows,on});
  }
  function setup(level){clear();if(!current())return;const id=gen;
   stage.page({title,html:ppanel('<h2>'+pesc(t('level',level+1))+'</h2><p>'+pesc(t(pyra?'solvedPyra':'solvedCube'))+'</p>'+(run()&&run().phase!=='done'?'<p>'+pesc(t('newGame'))+'</p>':'')+'<p>'+pesc(t('seconds',limits[level]))+'</p>')+pbtn('start',t('start'),true)+pbtn('cancel',t('cancel')),on:{start:()=>{if(!guard(id)||!current())return;let index=Math.floor(Math.random()*bank.levels[level].length);if(run()?.level===level&&index===run().index)index=(index+1)%bank.levels[level].length;const at=now(),r={id:root.crypto?.randomUUID?.()??at.toString(36)+'-'+Math.random().toString(36).slice(2),rev:0,bankVersion:bank.version,level,index,phase:'study',started:at,deadline:at+limits[level]*1000,observedAt:at};if(persist({...all,run:r})){lastWall=at;show();}else menu();},cancel:menu,back:menu,home}});
  }
  function remaining(){const r=run(),at=now();if(at<r.observedAt||at<lastWall)return 0;lastWall=at;return Math.max(0,r.deadline-at);}
  const studyHead=left=>ppanel('<p>'+pesc(t('study'))+'</p><b role="timer">'+pesc(t('left',Math.ceil(left/1000)))+'</b>');
  function update(id){if(!guard(id)||!current()||run().phase!=='study')return;if(timer!==null)root.clearTimeout(timer);timer=null;const left=remaining();if(!left){transition('recall',{recallAt:now()});return;}board?.head(studyHead(left));timer=root.setTimeout(()=>update(id),Math.min(left,left%1000||1000));}
  function visibility(){if(live&&run()?.phase==='study'&&board)update(gen);}
  function targetBoard(head,foot,on){const id=gen;board=stage.board({title,cube:row().cube,head,foot,on,locked:true,allow:()=>false,turned:()=>{if(guard(id)&&run().phase==='study')transition('recall',{recallAt:now()});}});board.look(true);}
  function show(){
   clear();if(!current())return;const r=run();if(!r)return menu();const id=gen;
   if(r.phase==='study'){
    const left=remaining();if(!left){transition('recall',{recallAt:now()});return;}
    targetBoard(studyHead(left),warn(),{back:menu,home});
    root.document?.addEventListener?.('visibilitychange',visibility);listening=true;update(id);
   }else if(r.phase==='recall'){
    stage.page({title,html:ppanel(pesc(t('recall')))+warn()+pbtn('done',t('done'),true),on:{done:()=>{if(guard(id))transition('compare',{elapsed:Math.max(0,now()-r.recallAt)});},back:menu,home}});
   }else if(r.phase==='compare'){
    targetBoard(ppanel(pesc(t('compare'))),warn()+pbtn('yes',t('yes'),true)+pbtn('no',t('no')),{yes:()=>{if(guard(id))transition('done',{matched:true,at:now()});},no:()=>{if(guard(id))transition('done',{matched:false,at:now()});},back:menu,home});
   }else{
    const inverse=m=>m.endsWith('2')?m:m.endsWith("'")?m[0]:m+"'";
    const turns=row().route.split(' ').reverse().map(inverse);
    targetBoard(ppanel('<h2>'+pesc(t(r.matched?'matched':'missed'))+'</h2><p>'+pesc(t('time',ptime(r.elapsed)))+'</p>'),
     ppanel('<p>'+pesc(t('reset'))+'</p><p>'+pesc(t(pyra?'holdPyra':'holdCube'))+'</p>'+pturns(turns))+warn()+pbtn('again',t('again'),true)+pbtn('levels',t('choose')),{again:()=>{if(guard(id))setup(r.level);},levels:menu,back:menu,home});
   }
  }
  menu();return {leave};
 }
 function memoryClean(v,bank){
  if(!v||v.version!==1)return null;
  const limits=[15,15,20,25,30],r=v.run,results={};
  for(const [k,x] of Object.entries(v.results||{}))if(/^[0-4]$/.test(k)&&x&&typeof x.id==='string'&&x.id.length<=100&&typeof x.matched==='boolean'&&pint(x.elapsed)&&pint(x.at))results[k]={id:x.id,matched:x.matched,elapsed:x.elapsed,at:x.at};
  let run=null;
  if(r&&typeof r.id==='string'&&r.id.length>0&&r.id.length<=100&&pint(r.rev)&&r.bankVersion===bank.version&&pint(r.level,0,4)&&pint(r.index,0,bank.levels[r.level].length-1)&&['study','recall','compare','done'].includes(r.phase)&&pint(r.started)&&pint(r.deadline)&&r.deadline-r.started===limits[r.level]*1000&&pint(r.observedAt,r.started)&&
   (r.phase==='study'||pint(r.recallAt))&&(!['compare','done'].includes(r.phase)||pint(r.elapsed))&&(r.phase!=='done'||typeof r.matched==='boolean'&&pint(r.at))){
   const {id,rev,bankVersion,level,index,phase,started,deadline,observedAt,recallAt,elapsed,matched,at}=r;
   run={id,rev,bankVersion,level,index,phase,started,deadline,observedAt,...phase!=='study'?{recallAt}:{},...['compare','done'].includes(phase)?{elapsed}:{},...phase==='done'?{matched,at}:{}};
   if(phase==='done'&&(!results[level]||at>=results[level].at))results[level]={id,matched,elapsed,at};
  }
  return run||Object.keys(results).length?{version:1,run,results}:null;
 }
 const memoryBank=puzzle=>puzzle==='pyraminx'?root.MemoryCubePyraminxBank:puzzle==='2x2'?root.MemoryCubeTwoBank:root.MemoryCubeBank;
 root.CubePhysicalGames=Object.freeze({modeOpen,dualJoin,realJoin,pt,pbtn,ppanel,pesc,pturns,ptime,way,pfinger,pclone,pint,Pwords});
 root.CubeGames.add({id:'memoryCube',tint:{page:'#eefbf0',tile:'#a8edaa',strong:'#77e37a'},
  puzzles:['3x3','2x2','pyraminx'],open:stage=>{const g=model(stage.puzzle);if(!g)throw Error('Unsupported Memory Cube puzzle');return modeOpen(stage,s=>g.open(s),physicalMemory,o=>Object.hasOwn(o.on,'level0'));},
  join:(mine,theirs,puzzle='3x3')=>{const g=model(puzzle),bank=memoryBank(puzzle);return !g?null:dualJoin(mine,theirs,g.join,(a,b)=>realJoin(a,b,v=>memoryClean(v,bank),{study:0,recall:1,compare:2,done:3}));}});
})(globalThis);

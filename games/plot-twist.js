// Plot Twist (#67). Load cube-check.js and plot-twist-bank.js before this file.
// No other game's state, storage or UI is accessed.
(function (root) {
 'use strict';
 let active=null;
 function variant(C,bank,small=false,pyra=false){
 const LEVELS = Object.freeze([
  {solve:3,limit:7}, {solve:4,limit:6}, {solve:5,limit:7},
  {solve:6,limit:8}, {solve:8,limit:9}
 ].map(Object.freeze));
 const MAX_TWISTS=2, VERSION=1;
 const solved=C.solved;
 const isSolved=s=>small?typeof s==='string'&&s.length===24&&[0,4,8,12,16,20].every(i=>new Set(s.slice(i,i+4)).size===1):s===solved;
 const languages=['en','cy','es','zh','ja'];
 // Welsh, Spanish, Simplified Chinese and Japanese translations need native review.
 const words={
  title:'Plot Twist|Tro annisgwyl|Giro inesperado|剧情反转|どんでん返し',
  intro:'Solve before the move limit. Miss it and the cube gets harder.|Datryswch cyn cyrraedd y terfyn symudiadau. Os methwch, bydd y ciwb yn anoddach.|Resuelve antes del límite de movimientos. Si no, el cubo será más difícil.|在步数限制内还原魔方，否则难度会增加。|手数制限内に解こう。超えるとキューブが難しくなる。',
  introPyra:'Solve the Pyraminx before the move limit. Miss it and the position gets one turn harder.|Datrysa’r Pyraminx cyn y terfyn troeon. Os wyt ti’n methu, bydd y safle un tro’n anoddach.|Resuelve el Pyraminx antes del límite de movimientos. Si no, la posición será un giro más difícil.|在步数限制内还原金字塔魔方，否则局面会增加一步难度。|手数制限内にピラミンクスを解こう。超えると配置が1手難しくなる。',
  finishedPyra:'Pyraminx finished!|Pyraminx wedi’i orffen!|¡Pyraminx resuelto!|金字塔魔方已还原！|ピラミンクス完成！',
  conflict:'Progress changed in another tab. Reload the saved game to carry on.|Newidiodd cynnydd mewn tab arall. Ail-lwytha’r gêm a gadwyd i ddal ati.|El progreso cambió en otra pestaña. Recarga la partida guardada para continuar.|另一标签页已更新进度。重新加载已保存的游戏以继续。|別のタブで進行状況が変わりました。保存されたゲームを再読み込みしてください。',
  reload:'Reload saved game|Ail-lwytho’r gêm a gadwyd|Recargar partida guardada|重新加载游戏|保存されたゲームを再読み込み',
  level:'Level {0}|Lefel {0}|Nivel {0}|第 {0} 关|レベル {0}',
  expert:'Expert|Arbenigwr|Experto|专家|上級',
  solve:'Solve in {0}|Datrys mewn {0}|Resuelve en {0}|{0} 步还原|{0} 手で解く',
  limit:'Plot twist after {0}|Tro annisgwyl ar ôl {0}|Giro tras {0}|{0} 步后反转|{0} 手でどんでん返し',
  noMore:'No more twists|Dim rhagor o droeon|No habrá más giros|不再反转|これ以上の反転なし',
  noLimit:'No move limit|Dim terfyn symudiadau|Sin límite de movimientos|不限步数|手数制限なし',
  twist:'Plot twist! You’ve used your {0} moves. Watch one extra turn make it harder.|Tro annisgwyl! Rwyt ti wedi defnyddio dy {0} symudiad. Gwylia un tro arall yn ei gwneud hi’n anoddach.|¡Giro inesperado! Has usado tus {0} movimientos. Mira cómo un giro más lo complica.|反转！你已用完 {0} 步。注意看，再转一步会更难。|どんでん返し！{0} 手を使い切ったよ。もう1回回って難しくなるよ。よく見てね。',
  continueTwist:'Continue|Parhau|Continuar|继续|続ける',
  surprise:'Surprise! Four stickers have changed. Solve once more.|Syrpreis! Mae pedwar sticer wedi newid. Datryswch unwaith eto.|¡Sorpresa! Han cambiado cuatro pegatinas. Resuelve una vez más.|惊喜！四个色块发生了变化，再还原一次。|サプライズ！4 枚のステッカーが変化。もう一度解こう。',
  again:'Start again|Dechrau eto|Empezar de nuevo|重新开始|最初から',
  playAgain:'Play again|Chwarae eto|Jugar de nuevo|再玩一次|もう一度遊ぶ',
  levels:'Choose level|Dewis lefel|Elegir nivel|选择关卡|レベル選択',
  won:'You won!|Rydych wedi ennill!|¡Has ganado!|你赢了！|勝利！',
  finished:'Cube finished!|Ciwb wedi ei orffen!|¡Cubo resuelto!|魔方已还原！|キューブ完成！',
  copy:'Copy test result|Copïo canlyniad prawf|Copiar resultado de prueba|复制测试结果|テスト結果をコピー',
  copied:'Copied|Wedi copïo|Copiado|已复制|コピーしました',
  copyManual:'Select and copy the result below.|Dewiswch a chopïwch y canlyniad isod.|Selecciona y copia el resultado de abajo.|请选择并复制下方结果。|下の結果を選択してコピーしてください。',
  invalid:'Saved Plot Twist progress could not be read. Choose a new level.|Nid oedd modd darllen cynnydd Plot Twist. Dewiswch lefel newydd.|No se pudo leer el progreso guardado. Elige otro nivel.|无法读取保存的进度，请选择新关卡。|保存された進行状況を読み込めません。新しいレベルを選んでください。',
  storage:'Progress could not be saved on this device.|Nid oedd modd cadw cynnydd ar y ddyfais hon.|No se pudo guardar el progreso en este dispositivo.|无法在此设备上保存进度。|この端末に進行状況を保存できません。',
  boardError:'The turn could not be verified. Your last saved position is restored.|Nid oedd modd gwirio’r symudiad. Adferwyd eich safle diwethaf.|No se pudo verificar el movimiento. Se restauró la última posición.|无法验证操作，已恢复上一个位置。|手を確認できなかったため、直前の位置に戻しました。',
  interrupted:'The change was interrupted. Leave and return, or start again.|Amharwyd ar y newid. Gadewch a dychwelwch, neu dechreuwch eto.|Se interrumpió el cambio. Sal y vuelve, o empieza de nuevo.|变化被中断，请退出后返回或重新开始。|変化が中断されました。いったん戻って再開するか、最初から始めてください。',
  next:'Next level|Lefel nesaf|Siguiente nivel|下一关|次のレベル',
  carryOn:'Carry on|Parhau|Continuar|继续|続きから',
  solveIn:'Solve in|Datrys mewn|Resuelve en|还原步数|解く手数',
  twistAfter:'Plot twist after|Tro ar ôl|Giro tras|反转步数|どんでん返しまで',
  leftShort:'{0} left|{0} ar ôl|Quedan {0}|剩余 {0}|残り {0}',
  overBy:'Over the limit|Dros y terfyn|Límite superado|已超出限制|制限オーバー',
  movesWord:'Moves|Symudiadau|Movimientos|步数|手数',
  twistsWord:'Twists|Troeon|Giros|反转|反転',
  timeWord:'Time|Amser|Tiempo|用时|時間',
  undoCost:'Undo costs moves too.|Mae dadwneud yn costio symudiadau hefyd.|Deshacer también cuesta movimientos.|撤销也消耗步数。|元に戻す操作も手数に含まれます。'
 };
 const validMove=m=>typeof m==='string' && (pyra?/^[ULRBulrb]'?$/:/^[URFDLB](?:2|')?$/).test(m);
 const batch=a=>Array.isArray(a)&&a.length>=1&&a.length<=(pyra?1:2)&&a.every(validMove);
 const normalizeHalf=h=>h==null?null:typeof h==='string'?[h]:Array.isArray(h)?h.slice():false;
 const inverse=m=>m.endsWith('2')?m:m.endsWith("'")?m[0]:m+"'";
 const inverseBatch=a=>a.slice().reverse().map(inverse);
 const int=(n,a,b)=>Number.isSafeInteger(n)&&n>=a&&n<=b;
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const button=(action,label,primary=false)=>'<button type="button" class="'+(primary?'pill':'button')+'" data-act="'+action+'">'+esc(label)+'</button>';
 const big=(label,n)=>'<div><small>'+esc(label)+'</small><b>'+esc(n)+'</b></div>';
 const panel=html=>'<div class="panel">'+html+'</div>';
 const copy=o=>JSON.parse(JSON.stringify(o));
 const row=s=>bank.levels[s.level][s.index];
 const target=s=>s.bonus?(bank.surprises[s.surpriseIndex].distance??6):LEVELS[s.level].solve+s.twists;
 const limit=s=>LEVELS[s.level].limit+s.twists;
 const priorMoves=s=>s.twists*LEVELS[s.level].limit+s.twists*(s.twists-1)/2;
 const origin=s=>s.bonus?bank.surprises[s.surpriseIndex].cube:row(s).cubes[s.twists];
 const capped=s=>s.twists===MAX_TWISTS;
 const bounded=s=>!s.bonus&&!capped(s);
 const winningHalf=s=>!pyra&&batch(s.half)&&isSolved(C.replay(s.cube,s.half));
 const randomIndex=(n,except=-1)=>{
  if(n<=1)return 0;
  if(except<0||except>=n)return Math.floor(Math.random()*n);
  const i=Math.floor(Math.random()*(n-1));return i>=except?i+1:i;
 };
 function fresh(level,index,surpriseIndex){
  return {version:VERSION,bankVersion:bank.version,level,index,surpriseIndex,
   twists:0,bonus:false,pending:null,finished:false,ordinaryMoves:null,
   stageMoves:0,total:0,elapsed:0,half:null,cube:bank.levels[level][index].cubes[0],history:[]};
 }
 // The saved cube must replay from a certified starting point and the saved
 // stack. Totals, pending transitions, budget and solved flags must agree.
 function validSave(s){
  try{
   if(!s||s.version!==VERSION||s.bankVersion!==bank.version||!int(s.level,0,4)||
    !int(s.index,0,bank.levels[s.level].length-1)||!int(s.surpriseIndex,0,bank.surprises.length-1)||
    !int(s.twists,0,MAX_TWISTS)||typeof s.bonus!=='boolean'||typeof s.finished!=='boolean'||
    ![null,'twist','surprise'].includes(s.pending)||!int(s.stageMoves,0,Number.MAX_SAFE_INTEGER)||
    !int(s.total,0,Number.MAX_SAFE_INTEGER)||!Number.isFinite(s.elapsed)||s.elapsed<0||
    !Array.isArray(s.history)||s.history.length>100000||!s.history.every(a=>a&&batch(a.turns)&&(pyra?a.cost===1:int(a.cost,0,2)))||
    !(s.half===null||batch(s.half))||!C.check(s.cube).ok)return false;
   if(s.bonus){
    if(s.level!==4||!int(s.ordinaryMoves,LEVELS[s.level].solve+s.twists,Number.MAX_SAFE_INTEGER)||
      (!capped(s)&&s.ordinaryMoves>limit(s)))return false;
   }else if(s.ordinaryMoves!==null)return false;
   if(s.total!==priorMoves(s)+(s.bonus?s.ordinaryMoves:0)+s.stageMoves)return false;
   const charged=s.history.reduce((n,a)=>n+a.cost,0);
   if(charged>s.stageMoves||(s.stageMoves-charged)%2!==0)return false;
   if(C.replay(origin(s),s.history.flatMap(a=>a.turns))!==s.cube)return false;
   if(s.pending==='twist'&&(s.bonus||s.twists===0))return false;
   if(s.pending==='surprise'&&!s.bonus)return false;
   if(s.pending&&(s.finished||s.stageMoves!==0||s.history.length||s.half!==null||s.cube!==origin(s)))return false;
   if(s.finished){
    if(!isSolved(s.cube)||s.pending||(s.level===4&&!s.bonus))return false;
   }else if(isSolved(s.cube))return false;
   if(bounded(s)&&(s.stageMoves>limit(s)||(!s.finished&&s.stageMoves===limit(s)&&!winningHalf(s))))return false;
   return true;
  }catch{return false;}
 }
 function formatTime(ms){
  const seconds=Math.floor(ms/1000),h=Math.floor(seconds/3600);
  return (h?h+':':'')+(h?String(Math.floor(seconds/60)%60).padStart(2,'0'):Math.floor(seconds/60))+':'+String(seconds%60).padStart(2,'0');
 }
 // One saved run. Prefer an unfinished one, keeping this device's on a tie.
 function join(mine,theirs){
  const a=validSave(mine)?mine:null,b=validSave(theirs)?theirs:null;
  const s=!a||(a.finished&&b&&!b.finished)?b:a;
  if(!s)return null;
  const {version,bankVersion,level,index,surpriseIndex,twists,bonus,pending,finished,ordinaryMoves,stageMoves,total,elapsed,cube}=s;
  const history=s.history.map(({turns,cost})=>({turns:turns.slice(),cost}));
  return {version,bankVersion,level,index,surpriseIndex,twists,bonus,pending,finished,ordinaryMoves,stageMoves,total,elapsed,cube,history,half:s.half?.slice()??null};
 }
 function open(stage){
  // A newer open invalidates stale async callbacks from an older visit.
  if(active)active.leave();
  let twistReady=false,s=null,board=null,live=true,generation=0,running=false,last=0,storageError=false,notice='',manualCopy=false,lastSaved=null,conflicted=false;
  const language=()=>{
   const v=typeof stage.lang==='function'?stage.lang():stage.lang;
   const code=String(v||root.document?.documentElement?.lang||'en').toLowerCase().split('-')[0];
   return Math.max(0,languages.indexOf(code));
  };
  const t=(k,...args)=>words[k].split('|')[language()].replace(/\{(\d+)\}/g,(_,i)=>String(args[i]??''));
  const clock=()=>{const ms=Number(stage.time.ms);return Number.isFinite(ms)&&ms>=0?ms:0;};
  function checkpoint(){if(running&&s){const now=clock();s.elapsed+=Math.max(0,now-last);last=now;}}
  function startClock(){if(!running&&live){stage.time.start();last=clock();running=true;}}
  function stopClock(){if(running){checkpoint();stage.time.stop();running=false;}}
  const fingerprint=v=>JSON.stringify(v??null);
  function current(show=true){
   if(!pyra)return true;
   if(conflicted)return false;
   try{if(fingerprint(stage.load())===lastSaved)return true;}catch{}
   if(!show)return false;
   conflicted=true;stopClock();generation++;if(board)board.lock(true);board=null;const id=generation;
   stage.page({title:t('title'),html:panel(esc(t('conflict')))+button('reload',t('reload'),true),
    on:{reload:()=>{if(!live||generation!==id)return;let raw;try{raw=stage.load();}catch{raw={};}lastSaved=fingerprint(raw);conflicted=false;s=validSave(raw)?copy(raw):null;notice='';storageError=false;levels(raw!=null&&!s);},home,back:home}});
   return false;
  }
  function save(){
   if(!s||!live||!current(false))return false;
   checkpoint();
   try{storageError=stage.save(copy(s))===false;if(!storageError&&pyra)lastSaved=fingerprint(s);}catch{storageError=true;}
   return !storageError;
  }
  function leave(){
   if(!live)return;
   stopClock();save();live=false;generation++;
   if(board)board.lock(true);
   if(active===session)active=null;
  }
  const session={leave,save};
  active=session;
  function home(){if(!live)return;leave();stage.leave();}
  const warning=()=>storageError?panel(esc(t('storage'))):'';
  const resultText=()=>[
   'Plot Twist'+(small?' | 2×2':pyra?' | Pyraminx':'')+' | bank '+bank.version+' | level '+(s.level+1)+' | start '+(s.index+1),
   'Outcome: '+(won()?'won':'finished'),
   'Total moves: '+s.total+' | ordinary twists: '+s.twists+' | expert surprise: '+(s.bonus?'yes':'no'),
   'Initial target/limit: '+LEVELS[s.level].solve+'/'+LEVELS[s.level].limit,
   'Ordinary final target/limit: '+(LEVELS[s.level].solve+s.twists)+'/'+limit(s),
   'Ordinary final stage moves: '+(s.bonus?s.ordinaryMoves:s.stageMoves),
   ...(s.bonus?['Surprise ID: '+(s.surpriseIndex+1)+' | surprise moves: '+s.stageMoves]:[]),
   'Active time: '+formatTime(s.elapsed)+' ('+Math.floor(s.elapsed)+' ms)'
  ].join('\n');
  const won=()=> (s.bonus?s.ordinaryMoves:s.stageMoves)<=limit(s);
  function choose(level,again=false){
   if(!live||!current())return;
   stopClock();generation++;if(board)board.lock(true);board=null;
   const old=s;
   const index=again&&old?.level===level?old.index:randomIndex(bank.levels[level].length,old?.level===level?old.index:-1);
   const surpriseIndex=again&&old?.level===level?old.surpriseIndex:randomIndex(bank.surprises.length);
   s=fresh(level,index,surpriseIndex);notice='';manualCopy=false;save();renderBoard();
  }
  function levels(invalid=false){
   if(!live||!current())return;
   stopClock();save();generation++;if(board)board.lock(true);board=null;
   const on={home,carryOn:()=>{if(live&&s&&!s.finished)renderBoard();}};
   const list=LEVELS.map((v,i)=>{
    const k='level'+i;on[k]=()=>choose(i);
    return '<button type="button" class="gameRow" data-act="'+k+'"><b>'+esc(t('level',i+1))+(i===4?'<small>'+esc(t('expert'))+'</small>':'')+'</b><span>'+
     esc(t('solve',v.solve))+'<small>'+esc(t('limit',v.limit))+'</small></span></button>';
   }).join('');
   stage.page({title:t('title'),html:(invalid?panel(esc(t('invalid'))):'')+panel('<p>'+esc(t(pyra?'introPyra':'intro'))+'</p>')+
    (s&&!s.finished?button('carryOn',t('carryOn')+' · '+t('level',s.level+1),true):'')+list+warning(),on});
  }
  function heading(){
   const used=s.stageMoves,most=limit(s),say=notice==='interrupted'?t(notice):s.pending?t(s.pending,most-1):notice?t(notice):'';
   const right=s.bonus?t('noLimit'):used>most?t('overBy'):capped(s)?t('noMore'):t('leftShort',most-used);
   return '<div class="panel gameNumbers">'+big(t('solveIn'),target(s))+(s.bonus?'':big(t('twistAfter'),capped(s)?'–':most))+'</div>'+
    '<div class="panel gameUsed'+(say?' gameSays':'')+'" role="status">'+(say?'<b>'+esc(say)+'</b>':
     '<span>'+esc(t('movesWord'))+' <b>'+used+(s.bonus?'':' / '+most)+'</b></span><span>'+esc(right)+'</span>'+
     (s.bonus?'':'<div class="gameBar" aria-hidden="true">'+Array.from({length:most},(_,i)=>'<i'+(i<used?' class="used"':'')+'></i>').join('')+'</div>'))+'</div>';
  }
  function footing(){
   if(twistReady)return button('continueTwist',t('continueTwist'),true)+warning();
   return '<p class="gameNote">'+esc(t('undoCost'))+'</p>'+warning()+button('again',t('again'));
  }
  const refresh=()=>{if(board&&live){board.head(heading());board.foot(footing());}};
  function results(){
   if(!live||!current())return;
   stopClock();save();generation++;if(board)board.lock(true);board=null;
   const id=generation;
   const next=s.level<4&&won();
   const summary=panel('<h2>'+esc(t(won()?'won':pyra?'finishedPyra':'finished'))+'</h2><p>'+esc(t('level',s.level+1))+(s.bonus?' · '+esc(t('expert')):'')+'</p>')+
    '<div class="panel gameNumbers">'+big(t('movesWord'),s.total)+big(t('twistsWord'),s.twists+(s.bonus?1:0))+big(t('timeWord'),formatTime(s.elapsed))+'</div>';
   const html=summary+warning()+(next?button('next',t('next'),true):'')+button('playAgain',t('playAgain'),!next)+button('levels',t('levels'))+button('copy',t('copy'))+
    (manualCopy?panel('<label>'+esc(t('copyManual'))+'<textarea readonly rows="7">'+esc(resultText())+'</textarea></label>'):'');
   stage.page({title:t('title'),html,on:{
    copy:async b=>{
     try{await root.navigator.clipboard.writeText(resultText());if(live&&generation===id&&b)b.textContent=t('copied');}
     catch{if(live&&generation===id){manualCopy=true;results();}}
    },
    next:()=>choose(s.level+1),playAgain:()=>choose(s.level),again:()=>choose(s.level,true),levels:()=>levels(),back:()=>levels(),home
   }});
  }
  // The host owns scoring: a second quarter may change the cube at cost
  // zero. Record the true charge per batch, including zero-cost turns.
  function validAction({turns,cost,undo}={}){
   if(!live||!s||!current()||s.pending||s.finished||!int(cost,0,2)||typeof undo!=='boolean'||!Array.isArray(turns))return false;
   if(turns.length===0)return !pyra&&cost===0;
   if(pyra&&cost!==1)return false; // canonical whole-cube regrip
   if(!batch(turns))return false;
   if(undo){
    const prior=s.history.at(-1);
    if(!prior||prior.cost!==cost)return false;
    const actual=inverseBatch(prior.turns);
    if(pyra&&turns[0]!==actual[0])return false;
    // Both original and inverted notation are permitted; commuting
    // opposite-face batches can be reported in either order.
    const equals=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
    if(!equals(turns,prior.turns)&&!equals(turns,actual)&&
       C.replay(s.cube,turns)!==C.replay(s.cube,actual)&&
       C.replay(s.cube,turns)!==C.replay(s.cube,prior.turns))return false;
   }
   return true;
  }
  function admissible(action){
   return validAction(action)&&(!bounded(s)||action.cost<=limit(s)-s.stageMoves);
  }
  function beginTwist(){
   s.twists++;s.cube=origin(s);s.stageMoves=0;s.history=[];s.half=null;s.pending='twist';
  }
  function beginSurprise(){
   s.ordinaryMoves=s.stageMoves;s.bonus=true;s.cube=origin(s);s.stageMoves=0;s.history=[];s.half=null;s.pending='surprise';
  }
  async function triggerTwist(id){
   if(!live||generation!==id||!current()||s.pending||s.finished||!bounded(s))return;
   stopClock();beginTwist();board.lock(true);save();refresh();
   // In the allowance callback, let the host finish refusing the gesture
   // before we start programmatic animation. The destination is saved now.
   await Promise.resolve();await animate(id);
  }
  function allow(id,action){
   if(!live||generation!==id||!validAction(action))return false;
   // A winning half is possible at the limit. If the player chooses a
   // charged action instead, refuse before it moves and start the twist.
   if(bounded(s)&&s.stageMoves===limit(s)&&action.cost>0){
    void triggerTwist(id);return false;
   }
   return admissible(action);
  }
  async function animate(id){
   if(!live||generation!==id||!current()||!s.pending)return;
   const b=board,kind=s.pending,final=s.cube;
   const still=()=>live&&generation===id&&board===b&&current();
   b.lock(true);b.clearUndo();
   try{
    if(kind==='twist'){
     const before=row(s).cubes[s.twists-1],turn=row(s).route.split(' ')[LEVELS[s.level].solve+s.twists-1];
     await b.show(before,{mark:[]});
     if(!still())return;
     // The saved destination is already final. The pause and replay are
     // presentation only and must never charge another turn on resume.
     await new Promise(resolve=>setTimeout(resolve,1600));
     if(!still())return;
     await b.play([turn],{pace:1350});
     if(!still())return;
    }else{
     // The starting solved cube is displayed on a resumed surprise too.
     await b.show(solved,{mark:[]});
     if(!still())return;
     await b.show(final,{mark:bank.surprises[s.surpriseIndex].mark.slice()});
    }
    if(!still())return;
    if(b.cube!==final)throw Error('Transition cube did not match bank');
    if(kind==='twist'){twistReady=true;refresh();return}
    resumePlay(b);
   }catch{
    if(!still())return;
    // The pending destination was saved before any animation. Keep it
    // pending on failure, offer restart/home; a revisit retries safely.
    notice='interrupted';refresh();b.lock(true);
   }
  }
  function resumePlay(b){
   twistReady=false;b.clearUndo();s.pending=null;save();refresh();b.lock(false);startClock();
  }
  async function turned(id,action){
   if(!live||generation!==id||!current()||s.pending||s.finished)return;
   let expected;
   try{
    if(!admissible(action))throw Error('Refused action was committed');
    const {cost,undo,turns,cube}=action;
    const nextHalf=!turns.length&&action.half==null?s.half:normalizeHalf(action.half);
    if(nextHalf!==null&&!batch(nextHalf))throw Error('Invalid half-turn continuation');
    expected=!turns.length?s.cube:C.replay(s.cube,undo?inverseBatch(s.history.at(-1).turns):turns);
    if(expected!==cube)throw Error('Cube did not match turns');
    if(turns.length){
     if(undo)s.history.pop();else s.history.push({turns:turns.slice(),cost});
    }
    s.cube=expected;s.half=nextHalf;s.stageMoves+=cost;s.total+=cost;notice='';
   }catch{
    notice='boardError';stopClock();renderBoard();return;
   }
   // Solved first, including an Undo or the last available move.
   if(isSolved(s.cube)){
    stopClock();
    if(s.level===4&&!s.bonus){beginSurprise();board.lock(true);save();refresh();await animate(id);}
    else{s.finished=true;s.half=null;board.lock(true);save();results();}
   }else if(bounded(s)&&s.stageMoves===limit(s)&&!winningHalf(s)){
    await triggerTwist(id);
   }else{save();refresh();}
  }
  function renderBoard(){
   if(!live||!current())return;
   const id=++generation;
   if(board)board.lock(true);
   twistReady=false;if(notice==='interrupted')notice='';
   const displayed=s.pending==='twist'?row(s).cubes[s.twists-1]:s.pending==='surprise'?solved:s.cube;
   board=stage.board({title:t('title'),cube:displayed,head:heading(),foot:footing(),
    on:{continueTwist:()=>{
     if(live&&generation===id&&twistReady&&s.pending==='twist'&&current())resumePlay(board)
    },again:()=>{if(live&&generation===id)choose(s.level,true);},home:()=>{if(live&&generation===id)home();},back:()=>{if(live&&generation===id)levels();}},
    undoHistory:copy(s.history),half:s.half?s.half.slice():null,...(pyra&&s.pending?{locked:true}:{}),
    allow:action=>allow(id,action),
    turned:action=>turned(id,action)});
   if(s.pending){board.lock(true);void animate(id);}
   else{board.lock(false);startClock();}
  }
  let raw;
  try{raw=stage.load();}catch{raw={};}lastSaved=fingerprint(raw);
  // Back to the levels, with Carry on there for a cube that isn't finished.
  if(validSave(raw)){s=copy(raw);levels();}
  else levels(raw!==null&&raw!==undefined);
  return session;
 }
 return {open,join};
 }
 const three=variant(root.CubeCheck,root.PlotTwistBank);let two,pyra;
 function model(puzzle='3x3'){
  if(puzzle==='3x3')return three;
  if(puzzle==='2x2'&&root.CubeGameTwo&&root.PlotTwistTwoBank)return two??=variant(root.CubeGameTwo,root.PlotTwistTwoBank,true);
  if(puzzle==='pyraminx'&&root.UnfoldedPyraminxModel&&root.PlotTwistPyraminxBank){
   const M=root.UnfoldedPyraminxModel;
   // Each saved state must be a legal replay from a certified bank origin.
   const C={solved:M.solved,replay:M.replay,check:c=>({ok:typeof c==='string'&&/^[YBRG]{36}$/.test(c)})};
   return pyra??=variant(C,root.PlotTwistPyraminxBank,false,true);
  }
  return null;
 }
 root.CubeGames.add({id:'plotTwist',tint:{page:'#ffe9f3',tile:'#fbd3e4',strong:'#f6c0da'},puzzles:['3x3','2x2','pyraminx'],
  open:stage=>{const g=model(stage.puzzle);if(!g)throw Error('Unsupported Plot Twist puzzle');return g.open(stage)},
  join:(mine,theirs,puzzle='3x3')=>model(puzzle)?.join(mine,theirs)??null});
})(globalThis);

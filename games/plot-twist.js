// Plot Twist (#67). Load cube-check.js and plot-twist-bank.js before this file.
// No other game's state, storage or UI is accessed.
(function (root) {
 'use strict';
 const LEVELS = Object.freeze([
  {solve:3,limit:7}, {solve:4,limit:6}, {solve:5,limit:7},
  {solve:6,limit:8}, {solve:8,limit:9}
 ].map(Object.freeze));
 const MAX_TWISTS=2, VERSION=1;
 const C=root.CubeCheck, bank=root.PlotTwistBank;
 const solved=C.solved;
 const languages=['en','cy','es','zh','ja'];
 // Welsh, Spanish, Simplified Chinese and Japanese translations need native review.
 const words={
  title:'Plot Twist|Tro yn y Stori|Giro inesperado|剧情反转|どんでん返し',
  intro:'Solve before the move limit. Miss it and the cube gets harder.|Datryswch cyn cyrraedd y terfyn symudiadau. Os methwch, bydd y ciwb yn anoddach.|Resuelve antes del límite de movimientos. Si no, el cubo será más difícil.|在步数限制内还原魔方，否则难度会增加。|手数制限内に解こう。超えるとキューブが難しくなる。',
  level:'Level {0}|Lefel {0}|Nivel {0}|第 {0} 关|レベル {0}',
  expert:'Expert|Arbenigwr|Experto|专家|上級',
  solve:'Solve in {0}|Datrys mewn {0}|Resuelve en {0}|{0} 步还原|{0} 手で解く',
  limit:'Plot twist after {0}|Tro yn y stori ar ôl {0}|Giro tras {0}|{0} 步后反转|{0} 手でどんでん返し',
  used:'Moves this stage: {0} / {1}|Symudiadau yn y cam hwn: {0} / {1}|Movimientos en esta etapa: {0} / {1}|本阶段步数：{0} / {1}|このステージの手数：{0} / {1}',
  unlimitedUsed:'Moves this stage: {0}|Symudiadau yn y cam hwn: {0}|Movimientos en esta etapa: {0}|本阶段步数：{0}|このステージの手数：{0}',
  left:'{0} moves left|{0} symudiad ar ôl|Quedan {0} movimientos|剩余 {0} 步|残り {0} 手',
  total:'Total moves: {0}|Cyfanswm y symudiadau: {0}|Movimientos totales: {0}|总步数：{0}|合計手数：{0}',
  twists:'Twists: {0}|Troeon yn y stori: {0}|Giros: {0}|反转次数：{0}|どんでん返し：{0}',
  noMore:'No more twists|Dim rhagor o droeon|No habrá más giros|不再反转|これ以上の反転なし',
  noLimit:'No move limit|Dim terfyn symudiadau|Sin límite de movimientos|不限步数|手数制限なし',
  late:'Over the limit — finish the cube.|Dros y terfyn — gorffennwch y ciwb.|Límite superado: termina el cubo.|已超出限制，请继续还原。|制限を超えました。最後まで解こう。',
  capped:'Finish within {0} to win, or keep going to finish.|Gorffennwch o fewn {0} i ennill, neu daliwch ati i orffen.|Termina en {0} para ganar, o sigue hasta resolverlo.|在 {0} 步内完成即可获胜，也可继续还原。|{0} 手以内なら勝利。超えても続けられます。',
  twist:'Plot twist! One turn harder.|Tro yn y stori! Un symudiad yn anoddach.|¡Giro! Un movimiento más difícil.|剧情反转！难度增加一步。|どんでん返し！1 手難しくなった。',
  surprise:'Surprise! Four stickers have changed. Solve once more.|Syrpreis! Mae pedwar sticer wedi newid. Datryswch unwaith eto.|¡Sorpresa! Han cambiado cuatro pegatinas. Resuelve una vez más.|惊喜！四个色块发生了变化，再还原一次。|サプライズ！4 枚のステッカーが変化。もう一度解こう。',
  again:'Start again|Dechrau eto|Empezar de nuevo|重新开始|最初から',
  playAgain:'Play again|Chwarae eto|Jugar de nuevo|再玩一次|もう一度遊ぶ',
  levels:'Choose level|Dewis lefel|Elegir nivel|选择关卡|レベル選択',
  home:'Back to Home|Yn ôl i Hafan|Volver al inicio|返回主页|ホームに戻る',
  won:'You won!|Rydych wedi ennill!|¡Has ganado!|你赢了！|勝利！',
  finished:'Cube finished!|Ciwb wedi ei orffen!|¡Cubo resuelto!|魔方已还原！|キューブ完成！',
  time:'Time: {0}|Amser: {0}|Tiempo: {0}|用时：{0}|時間：{0}',
  bonus:'Expert surprise: {0}|Syrpreis arbenigwr: {0}|Sorpresa experta: {0}|专家惊喜：{0}|上級サプライズ：{0}',
  yes:'Yes|Ie|Sí|是|はい',
  no:'No|Na|No|否|いいえ',
  copy:'Copy test result|Copïo canlyniad prawf|Copiar resultado de prueba|复制测试结果|テスト結果をコピー',
  copied:'Copied|Wedi copïo|Copiado|已复制|コピーしました',
  copyManual:'Select and copy the result below.|Dewiswch a chopïwch y canlyniad isod.|Selecciona y copia el resultado de abajo.|请选择并复制下方结果。|下の結果を選択してコピーしてください。',
  invalid:'Saved Plot Twist progress could not be read. Choose a new level.|Nid oedd modd darllen cynnydd Plot Twist. Dewiswch lefel newydd.|No se pudo leer el progreso guardado. Elige otro nivel.|无法读取保存的进度，请选择新关卡。|保存された進行状況を読み込めません。新しいレベルを選んでください。',
  storage:'Progress could not be saved on this device.|Nid oedd modd cadw cynnydd ar y ddyfais hon.|No se pudo guardar el progreso en este dispositivo.|无法在此设备上保存进度。|この端末に進行状況を保存できません。',
  boardError:'The turn could not be verified. Your last saved position is restored.|Nid oedd modd gwirio’r symudiad. Adferwyd eich safle diwethaf.|No se pudo verificar el movimiento. Se restauró la última posición.|无法验证操作，已恢复上一个位置。|手を確認できなかったため、直前の位置に戻しました。',
  interrupted:'The change was interrupted. Leave and return, or start again.|Amharwyd ar y newid. Gadewch a dychwelwch, neu dechreuwch eto.|Se interrumpió el cambio. Sal y vuelve, o empieza de nuevo.|变化被中断，请退出后返回或重新开始。|変化が中断されました。いったん戻って再開するか、最初から始めてください。',
  undoCost:'Undo costs moves too.|Mae dadwneud yn costio symudiadau hefyd.|Deshacer también cuesta movimientos.|撤销也消耗步数。|元に戻す操作も手数に含まれます。'
 };
 const validMove=m=>typeof m==='string' && /^[URFDLB](?:2|')?$/.test(m);
 const batch=a=>Array.isArray(a)&&a.length>=1&&a.length<=2&&a.every(validMove);
 const normalizeHalf=h=>h==null?null:typeof h==='string'?[h]:Array.isArray(h)?h.slice():false;
 const inverse=m=>m.endsWith('2')?m:m.endsWith("'")?m[0]:m+"'";
 const inverseBatch=a=>a.slice().reverse().map(inverse);
 const int=(n,a,b)=>Number.isSafeInteger(n)&&n>=a&&n<=b;
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const button=(action,label,primary=false)=>'<button type="button" class="'+(primary?'pill':'button')+'" data-act="'+action+'">'+esc(label)+'</button>';
 const panel=html=>'<div class="panel">'+html+'</div>';
 const changed=(a,b)=>[...b].flatMap((c,i)=>a[i]===c?[]:[i]);
 const copy=o=>JSON.parse(JSON.stringify(o));
 const row=s=>bank.levels[s.level][s.index];
 const target=s=>s.bonus?6:LEVELS[s.level].solve+s.twists;
 const limit=s=>LEVELS[s.level].limit+s.twists;
 const priorMoves=s=>s.twists*LEVELS[s.level].limit+s.twists*(s.twists-1)/2;
 const origin=s=>s.bonus?bank.surprises[s.surpriseIndex].cube:row(s).cubes[s.twists];
 const capped=s=>s.twists===MAX_TWISTS;
 const bounded=s=>!s.bonus&&!capped(s);
 const winningHalf=s=>batch(s.half)&&C.replay(s.cube,s.half)===solved;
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
    !Array.isArray(s.history)||s.history.length>100000||!s.history.every(a=>a&&batch(a.turns)&&int(a.cost,0,2))||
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
    if(s.cube!==solved||s.pending||(s.level===4&&!s.bonus))return false;
   }else if(s.cube===solved)return false;
   if(bounded(s)&&(s.stageMoves>limit(s)||(!s.finished&&s.stageMoves===limit(s)&&!winningHalf(s))))return false;
   return true;
  }catch{return false;}
 }
 function formatTime(ms){
  const seconds=Math.floor(ms/1000),h=Math.floor(seconds/3600);
  return (h?h+':':'')+(h?String(Math.floor(seconds/60)%60).padStart(2,'0'):Math.floor(seconds/60))+':'+String(seconds%60).padStart(2,'0');
 }
 let active=null;
 function open(stage){
  // A newer open invalidates stale async callbacks from an older visit.
  if(active)active.leave();
  let s=null,board=null,live=true,generation=0,running=false,last=0,storageError=false,notice='',manualCopy=false;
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
  function save(){
   if(!s||!live)return;
   checkpoint();
   try{stage.save(copy(s));storageError=false;}catch{storageError=true;}
  }
  function leave(){
   if(!live)return;
   stopClock();save();live=false;generation++;
   if(board)board.lock(true);
   if(active===session)active=null;
  }
  const session={leave};
  active=session;
  function home(){if(!live)return;leave();stage.leave();}
  const warning=()=>storageError?panel(esc(t('storage'))):'';
  const resultText=()=>[
   'Plot Twist | bank '+bank.version+' | level '+(s.level+1)+' | start '+(s.index+1),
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
   if(!live)return;
   stopClock();generation++;if(board)board.lock(true);board=null;
   const old=s;
   const index=again&&old?.level===level?old.index:randomIndex(bank.levels[level].length,old?.level===level?old.index:-1);
   const surpriseIndex=again&&old?.level===level?old.surpriseIndex:randomIndex(bank.surprises.length);
   s=fresh(level,index,surpriseIndex);notice='';manualCopy=false;save();renderBoard();
  }
  function levels(invalid=false){
   if(!live)return;
   stopClock();save();generation++;if(board)board.lock(true);board=null;
   const on={home};
   const list=LEVELS.map((v,i)=>{
    const k='level'+i;on[k]=()=>choose(i);
    return panel('<b>'+esc(t('level',i+1))+(i===4?' · '+esc(t('expert')):'')+'</b><p>'+
     esc(t('solve',v.solve))+' · '+esc(t('limit',v.limit))+'</p>'+button(k,t('level',i+1),true));
   }).join('');
   stage.page({title:t('title'),html:(invalid?panel(esc(t('invalid'))):'')+panel(esc(t('intro')))+list+warning()+button('home',t('home')),on});
  }
  function heading(){
   let html='<b>'+esc(t('level',s.level+1))+(s.level===4?' · '+esc(t('expert')):'')+'</b><p>'+
    esc(t('solve',target(s)))+' · '+esc(t(s.bonus?'noLimit':capped(s)?'noMore':'limit',limit(s)))+'</p>';
   html+='<p>'+esc(t(s.bonus?'unlimitedUsed':'used',s.stageMoves,limit(s)))+
    (bounded(s)?' · '+esc(t('left',limit(s)-s.stageMoves)):'')+'</p>';
   if(!s.bonus&&capped(s))html+='<p>'+esc(t(s.stageMoves>limit(s)?'late':'capped',limit(s)))+'</p>';
   if(s.pending)html+='<p role="status"><b>'+esc(t(s.pending))+'</b></p>';
   if(notice)html+='<p role="status">'+esc(t(notice))+'</p>';
   return panel(html);
  }
  function footing(){
   return panel(esc(t('total',s.total))+' · '+esc(t('twists',s.twists))+(s.bonus?' · '+esc(t('bonus',t('yes'))):'')+
    '<p>'+esc(t('undoCost'))+'</p>')+warning()+button('again',t('again'))+button('home',t('home'));
  }
  const refresh=()=>{if(board&&live){board.head(heading());board.foot(footing());}};
  function results(){
   if(!live)return;
   stopClock();save();generation++;if(board)board.lock(true);board=null;
   const id=generation;
   const summary=panel('<h2>'+esc(t(won()?'won':'finished'))+'</h2><p>'+esc(t('level',s.level+1))+'</p><p>'+
    esc(t('total',s.total))+' · '+esc(t('twists',s.twists))+'</p><p>'+esc(t('time',formatTime(s.elapsed)))+'</p>'+
    (s.level===4?'<p>'+esc(t('bonus',t(s.bonus?'yes':'no')))+'</p>':'')+
    '<p>'+esc(t('used',s.bonus?s.ordinaryMoves:s.stageMoves,limit(s)))+'</p>'+
    (s.bonus?'<p>'+esc(t('unlimitedUsed',s.stageMoves))+'</p>':''));
   const html=summary+warning()+button('copy',t('copy'))+
    (manualCopy?panel('<label>'+esc(t('copyManual'))+'<textarea readonly rows="7">'+esc(resultText())+'</textarea></label>'):'')+
    button('playAgain',t('playAgain'),true)+button('again',t('again'))+button('levels',t('levels'))+button('home',t('home'));
   stage.page({title:t('title'),html,on:{
    copy:async b=>{
     try{await root.navigator.clipboard.writeText(resultText());if(live&&generation===id&&b)b.textContent=t('copied');}
     catch{if(live&&generation===id){manualCopy=true;results();}}
    },
    playAgain:()=>choose(s.level),again:()=>choose(s.level,true),levels:()=>levels(),home
   }});
  }
  // The host owns scoring: a second quarter may change the cube at cost
  // zero. Record the true charge per batch, including zero-cost turns.
  function validAction({turns,cost,undo}={}){
   if(!live||!s||s.pending||s.finished||!int(cost,0,2)||typeof undo!=='boolean'||!Array.isArray(turns))return false;
   if(turns.length===0)return cost===0; // canonical whole-cube regrip
   if(!batch(turns))return false;
   if(undo){
    const prior=s.history.at(-1);
    if(!prior||prior.cost!==cost)return false;
    const actual=inverseBatch(prior.turns);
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
   if(!live||generation!==id||s.pending||s.finished||!bounded(s))return;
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
   if(!live||generation!==id||!s.pending)return;
   const b=board,kind=s.pending,final=s.cube;
   const current=()=>live&&generation===id&&board===b;
   b.lock(true);b.clearUndo();
   try{
    if(kind==='twist'){
     const before=row(s).cubes[s.twists-1],turn=row(s).route.split(' ')[LEVELS[s.level].solve+s.twists-1];
     await b.show(before,{mark:[]});
     if(!current())return;
     await b.play([turn]);
     if(!current())return;
     // Rotate/mark all changed stickers, including hidden faces.
     await b.show(final,{mark:changed(before,final)});
    }else{
     // The starting solved cube is displayed on a resumed surprise too.
     await b.show(solved,{mark:[]});
     if(!current())return;
     await b.show(final,{mark:bank.surprises[s.surpriseIndex].mark.slice()});
    }
    if(!current())return;
    if(b.cube!==final)throw Error('Transition cube did not match bank');
    b.clearUndo();s.pending=null;save();refresh();b.lock(false);startClock();
   }catch{
    if(!current())return;
    // The pending destination was saved before any animation. Keep it
    // pending on failure, offer restart/home; a revisit retries safely.
    notice='interrupted';refresh();b.lock(true);
   }
  }
  async function turned(id,action){
   if(!live||generation!==id||s.pending||s.finished)return;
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
   if(s.cube===solved){
    stopClock();
    if(s.level===4&&!s.bonus){beginSurprise();board.lock(true);save();refresh();await animate(id);}
    else{s.finished=true;s.half=null;board.lock(true);save();results();}
   }else if(bounded(s)&&s.stageMoves===limit(s)&&!winningHalf(s)){
    await triggerTwist(id);
   }else{save();refresh();}
  }
  function renderBoard(){
   if(!live)return;
   const id=++generation;
   if(board)board.lock(true);
   const displayed=s.pending==='twist'?row(s).cubes[s.twists-1]:s.pending==='surprise'?solved:s.cube;
   board=stage.board({title:t('title'),cube:displayed,head:heading(),foot:footing(),
    on:{again:()=>{if(live&&generation===id)choose(s.level,true);},home:()=>{if(live&&generation===id)home();}},
    undoHistory:copy(s.history),half:s.half?s.half.slice():null,
    allow:action=>allow(id,action),
    turned:action=>turned(id,action)});
   if(s.pending){board.lock(true);void animate(id);}
   else{board.lock(false);startClock();}
  }
  let raw;
  try{raw=stage.load();}catch{raw={};}
  if(validSave(raw)){s=copy(raw);if(s.finished)results();else renderBoard();}
  else levels(raw!==null&&raw!==undefined);
  return session;
 }
 root.CubeGames.add({id:'plotTwist',open});
})(globalThis);

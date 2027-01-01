// Chameleon: visual colour mapping only. No mutation of canonical facelets.
// Load cube-check.js and chameleon-bank.js first. The shared board must
// implement colourMap / colours(map) as a display-only palette permutation.
(function(root){
 'use strict';
 let active=null;
 function variant(C,bank,small=false){
 const F='URFDLB', VERSION=1;
 // A centreless but legal cube is solved in any of its 24 physical holds.
 const done=cube=>small?C.check(cube).ok&&/^(?:(.)\1{3}){6}$/.test(cube):cube===C.solved;
 // Provisional playtest settings; independent of Plot Twist's rules.
 const LEVELS=Object.freeze([
  {solve:4,every:3,pattern:'whiteYellow'},
  {solve:5,every:1,pattern:'opposites'},
  {solve:6,every:1,pattern:'expert'}
 ].map(Object.freeze));
 const identity=()=>Object.fromEntries([...F].map(f=>[f,f]));
 const opposites=['UD','RL','FB'];
 const pairs=[...F].flatMap((a,i)=>[...F.slice(i+1)].map(b=>a+b));
 const bankRow=s=>bank.levels[s.level][s.index];
 const copy=x=>JSON.parse(JSON.stringify(x));
 const move=m=>typeof m==='string'&&/^[URFDLB](?:2|')?$/.test(m);
 const batch=a=>Array.isArray(a)&&a.length>=1&&a.length<=2&&a.every(move);
 const inverse=m=>m.endsWith('2')?m:m.endsWith("'")?m[0]:m+"'";
 const undo=a=>a.slice().reverse().map(inverse);
 const int=(n,a,b)=>Number.isSafeInteger(n)&&n>=a&&n<=b;
 // Seeded shuffled cycle, all 15 pairs once, no adjacent repeated pair.
 function cycle(seed){
  const a=pairs.slice();let n=seed>>>0;
  for(let i=a.length-1;i>0;i--){
   n^=n<<13;n^=n>>>17;n^=n<<5;
   const j=(n>>>0)%(i+1);[a[i],a[j]]=[a[j],a[i]];
  }
  return a;
 }
 function pairAt(level,seed,i){
  if(LEVELS[level].pattern==='whiteYellow')return 'UD';
  if(LEVELS[level].pattern==='opposites')return opposites[i%opposites.length];
  return cycle(seed)[i%pairs.length];
 }
 // Swap PALETTE VALUES, not physical face identifiers and never the cube.
 function exchange(map,pair){
  const [a,b]=pair;
  return Object.fromEntries([...F].map(f=>[f,map[f]===a?b:map[f]===b?a:map[f]]));
 }
 const permutation=map=>map&&Object.keys(map).length===6&&[...F].every(f=>F.includes(map[f])&&typeof map[f]==='string'&&map[f].length===1)&&new Set(Object.values(map)).size===6;
 const equalMap=(a,b)=>permutation(a)&&permutation(b)&&[...F].every(f=>a[f]===b[f]);
 const activeMoves=s=>s.history.reduce((n,a)=>n+a.cost,0);
 // Completion before swap: the winning turn never generates a new colour
 // event. Undo restores palette and cadence by removing its original batch.
 function presentation(s){
  let charged=activeMoves(s);
  if(s.finished)charged-=s.history.at(-1)?.cost||0;
  const count=Math.floor(charged/LEVELS[s.level].every);
  let map=identity(),last=null;
  // All patterns repeat in short cycles; compute the composed cycle once
  // and exponentiate by repeated squaring to bound work on long sessions.
  const length=LEVELS[s.level].pattern==='whiteYellow'?1:LEVELS[s.level].pattern==='opposites'?3:pairs.length;
  let periodic=identity();
  const compose=(a,b)=>Object.fromEntries([...F].map(f=>[f,b[a[f]]]));
  for(let i=0;i<length;i++)periodic=exchange(periodic,pairAt(s.level,s.seed,i));
  let repeats=Math.floor(count/length);
  while(repeats>0){
   if(repeats%2)map=compose(map,periodic);
   periodic=compose(periodic,periodic);repeats=Math.floor(repeats/2);
  }
  for(let i=0;i<count%length;i++)map=exchange(map,pairAt(s.level,s.seed,i));
  if(count)last=pairAt(s.level,s.seed,count-1);
  return {map,count,last,charged};
 }
 const normalizeHalf=h=>h==null?null:typeof h==='string'?[h]:Array.isArray(h)?h.slice():false;
 function valid(s){
  try{
   if(!s||s.version!==VERSION||s.bankVersion!==bank.version||!int(s.level,0,LEVELS.length-1)||
     !int(s.index,0,bank.levels[s.level].length-1)||!int(s.seed,1,0xffffffff)||
     !int(s.total,0,Number.MAX_SAFE_INTEGER)||!Number.isFinite(s.elapsed)||s.elapsed<0||
     typeof s.finished!=='boolean'||!Array.isArray(s.history)||s.history.length>100000||
     !s.history.every(a=>a&&batch(a.turns)&&int(a.cost,0,2))||
     !(s.half===null||batch(s.half))||!C.check(s.cube).ok)return false;
   if(small&&(s.half&&s.half.length!==1||s.history.some((a,i)=>a.turns.length!==1||a.cost>1||a.cost===0&&!(s.history[i-1]?.cost===1&&s.history[i-1].turns[0]===a.turns[0]))))return false;
   const cost=activeMoves(s);
   if(cost>s.total||(s.total-cost)%2!==0)return false;
   if(C.replay(bankRow(s).cube,s.history.flatMap(a=>a.turns))!==s.cube)return false;
   if(s.finished!==done(s.cube))return false;
   const p=presentation(s);
   return equalMap(s.map,p.map)&&s.swaps===p.count;
  }catch{return false;}
 }
 function fresh(level,index,seed){
  return {version:VERSION,bankVersion:bank.version,level,index,seed,total:0,elapsed:0,
   history:[],half:null,cube:bank.levels[level][index].cube,map:identity(),swaps:0,finished:false};
 }
 const W={
 title:'Chameleon|Chameleon|Camaleón|变色龙|カメレオン',
 intro:'The colours change, but the cube stays the same. Follow the centres and keep solving.|Mae’r lliwiau’n newid, ond mae’r ciwb yn aros yr un fath. Dilynwch y canolau a daliwch ati i ddatrys.|Los colores cambian, pero el cubo sigue igual. Sigue los centros y continúa resolviendo.|颜色会变，但魔方本身不变。观察中心块，继续还原。|色は変わってもキューブは同じ。中心の色を見て解き続けよう。',
 introTwo:'The colours change, but the cube stays the same. Make each of the six faces a single colour. Use the current opposite pairs instead of centres.|Mae’r lliwiau’n newid, ond mae’r ciwb yn aros yr un fath. Gwnewch bob un o’r chwe wyneb yn un lliw. Defnyddiwch y parau cyferbyniol presennol yn lle canolau.|Los colores cambian, pero el cubo sigue igual. Haz que cada una de las seis caras sea de un solo color. Usa los pares opuestos actuales en lugar de centros.|颜色会变，但魔方本身不变。让六个面各自呈现单一颜色。参考当前相对颜色对，而非中心块。|色は変わってもキューブは同じ。6面をそれぞれ1色にそろえよう。中心の代わりに現在の対面色の組を参考にしよう。',
 reference:'Current opposite face colours|Lliwiau wynebau cyferbyniol presennol|Colores opuestos actuales|当前相对面颜色|現在の対面色',
 conflict:'Another window or a backup changed your saved game. Return to Home and reopen to continue that progress.|Newidiodd ffenestr arall neu gopi wrth gefn eich gêm wedi’i chadw. Dychwelwch i’r Hafan ac ailagorwch i barhau.|Otra ventana o una copia de seguridad cambió tu partida guardada. Vuelve a Inicio y ábrela de nuevo para continuar.|另一窗口或备份更改了存档。请返回主页并重新打开游戏以继续。|別のウィンドウかバックアップで保存データが変わりました。ホームに戻り、開き直して続けてください。',
 level:'Level {0}|Lefel {0}|Nivel {0}|第 {0} 关|レベル {0}',
 expert:'Expert|Arbenigwr|Experto|专家|上級',
 distance:'Starts {0} moves from solved|Yn dechrau {0} symudiad o fod wedi datrys|Empieza a {0} movimientos de la solución|初始最少还原步数：{0}|完成まで最短 {0} 手から開始',
 whiteYellow:'White ↔ Yellow|Gwyn ↔ Melyn|Blanco ↔ Amarillo|白色 ↔ 黄色|白 ↔ 黄',
 opposites:'Opposite colour pairs|Parau lliwiau cyferbyniol|Pares de colores opuestos|相对颜色对|向かい合う色の組',
 expertRule:'Different colour pairs|Parau lliwiau gwahanol|Pares de colores distintos|不同颜色对|異なる色の組',
 every:'Swap every {0} moves|Newid bob {0} symudiad|Cambio cada {0} movimientos|每 {0} 步互换|{0} 手ごとに入れ替え',
 everyOne:'Swap every move|Newid bob symudiad|Cambio en cada movimiento|每步互换|1 手ごとに入れ替え',
 moves:'Moves: {0}|Symudiadau: {0}|Movimientos: {0}|步数：{0}|手数：{0}',
 swaps:'Colour swaps: {0}|Newidiadau lliw: {0}|Cambios de color: {0}|颜色互换：{0}|色の入れ替え：{0}',
 nextOne:'Next swap in 1 move|Newid nesaf ymhen 1 symudiad|Siguiente cambio en 1 movimiento|下次互换还需 1 步|次の入れ替えまで 1 手',
 movesLabel:'Moves|Symudiadau|Movimientos|步数|手数',
 swapsLabel:'Colour swaps|Newidiadau lliw|Cambios de color|颜色互换|色の入れ替え',
 next:'Next swap in {0} moves|Newid nesaf ymhen {0} symudiad|Siguiente cambio en {0} movimientos|下次互换还需 {0} 步|次の入れ替えまで {0} 手',
 last:'Last swap: {0} ↔ {1}|Newid diwethaf: {0} ↔ {1}|Último cambio: {0} ↔ {1}|上次互换：{0} ↔ {1}|前回の入れ替え：{0} ↔ {1}',
 multiple:'Last swaps: {0}|Newidiadau diwethaf: {0}|Últimos cambios: {0}|上次互换：{0}|前回の入れ替え：{0}',
 first:'No swaps yet|Dim newidiadau eto|Sin cambios todavía|尚未互换|まだ入れ替えなし',
 U:'White|Gwyn|Blanco|白色|白', D:'Yellow|Melyn|Amarillo|黄色|黄',
 R:'Red|Coch|Rojo|红色|赤', L:'Orange|Oren|Naranja|橙色|オレンジ',
 F:'Green|Gwyrdd|Verde|绿色|緑', B:'Blue|Glas|Azul|蓝色|青',
 carry:'Carry on|Dal ati|Continuar|继续|続ける',
 restart:'Start again|Dechrau eto|Empezar de nuevo|重新开始|最初から',
 again:'Play again|Chwarae eto|Jugar de nuevo|再玩一次|もう一度遊ぶ',
 levels:'Choose level|Dewis lefel|Elegir nivel|选择关卡|レベル選択',
 home:'Back to Home|Yn ôl i Hafan|Volver al inicio|返回主页|ホームに戻る',
 solved:'Cube solved!|Ciwb wedi’i ddatrys!|¡Cubo resuelto!|魔方已还原！|キューブ完成！',
 time:'Time: {0}|Amser: {0}|Tiempo: {0}|用时：{0}|時間：{0}',
 undo:'Undo restores the previous colours. It still costs moves.|Mae dadwneud yn adfer y lliwiau blaenorol. Mae’n dal i gostio symudiadau.|Deshacer restaura los colores anteriores. Sigue costando movimientos.|撤销会恢复之前的颜色，但仍消耗步数。|元に戻すと前の色に戻ります。手数には含まれます。',
 unavailable:'Colour display is not available yet. Your cube has not been changed.|Nid yw’r dangosydd lliw ar gael eto. Nid yw’ch ciwb wedi newid.|La pantalla de colores aún no está disponible. Tu cubo no ha cambiado.|颜色显示尚未可用，魔方未被改变。|色の表示はまだ利用できません。キューブは変更されていません。',
 invalid:'Saved Chameleon progress could not be read. Choose a new level.|Ni ellid darllen cynnydd Chameleon. Dewiswch lefel newydd.|No se pudo leer el progreso guardado. Elige un nivel nuevo.|无法读取进度，请选择新关卡。|保存された進行状況を読み込めません。新しいレベルを選んでください。',
 storage:'Progress could not be saved on this device.|Ni ellid cadw cynnydd ar y ddyfais hon.|No se pudo guardar el progreso en este dispositivo.|无法在此设备上保存进度。|この端末に進行状況を保存できません。',
 error:'The turn could not be verified. Your previous position is restored.|Ni ellid gwirio’r symudiad. Adferwyd eich safle blaenorol.|No se pudo verificar el giro. Se restauró la posición anterior.|无法验证操作，已恢复上一位置。|操作を確認できなかったため、前の位置に戻しました。',
 };
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const button=(act,label,primary=false)=>'<button type="button" class="'+(primary?'pill':'button')+'" data-act="'+act+'">'+esc(label)+'</button>';
 const panel=html=>'<div class="panel">'+html+'</div>';
 function format(ms){const n=Math.floor(ms/1000);return Math.floor(n/60)+':'+String(n%60).padStart(2,'0');}
 // One saved run. Prefer an unfinished one, keeping this device's on a tie.
 function join(mine,theirs){
  const a=valid(mine)?mine:null,b=valid(theirs)?theirs:null;
  const s=!a||(a.finished&&b&&!b.finished)?b:a;
  if(!s)return null;
  const {version,bankVersion,level,index,seed,total,elapsed,cube,swaps,finished}=s;
  const history=s.history.map(({turns,cost})=>({turns:turns.slice(),cost}));
  return {version,bankVersion,level,index,seed,total,elapsed,cube,swaps,finished,history,half:s.half?.slice()??null,map:{...s.map}};
 }
 function open(stage){
  if(active)active.leave();
  let s=null,b=null,live=true,gen=0,running=false,lastMs=0,storageError=false,notice='',eventPairs=[],conflict=false,lastSaved=null;
  const lang=()=>Math.max(0,['en','cy','es','zh','ja'].indexOf(String((typeof stage.lang==='function'?stage.lang():stage.lang)||root.document?.documentElement?.lang||'en').toLowerCase().split('-')[0]));
  const t=(k,...args)=>W[k].split('|')[lang()].replace(/\{(\d+)\}/g,(_,i)=>String(args[i]??''));
  function tick(){if(running&&s){const now=Number(stage.time.ms);if(Number.isFinite(now)&&now>=0){s.elapsed+=Math.max(0,now-lastMs);lastMs=now;}}}
  function start(){if(!running&&live){stage.time.start();lastMs=Number(stage.time.ms)||0;running=true;}}
  function stop(){if(running){tick();stage.time.stop();running=false;}}
  // New size: never replace newer progress (including a restored backup) from
  // an old tab or idle exit. The existing 3×3 save contract stays unchanged.
 const fingerprint=value=>JSON.stringify(value??null);
 function checkFresh(){
  if(!small)return true;if(conflict)return false;
  try{if(fingerprint(stage.load())===lastSaved)return true;}catch{storageError=true;return false;}
  conflict=true;abandonBoard();stage.page({title:t('title'),html:panel(esc(t('conflict')))+button('home',t('home'),true),on:{home,back:home}});return false;
 }
 function save(){
  if(!s||!live||!checkFresh())return;tick();
  try{const next=copy(s);storageError=stage.save(next)===false;if(small&&!storageError)lastSaved=fingerprint(next);}catch{storageError=true;}
 }
  function leave(){if(!live)return;stop();save();live=false;gen++;if(b)b.lock(true);if(active===session)active=null;}
  const session={leave,save};active=session;
  function home(){if(!live)return;leave();stage.leave();}
  function abandonBoard(){stop();gen++;if(b)b.lock(true);b=null;}
  const warning=()=>storageError?panel(esc(t('storage'))):'';
  const rule=l=>t(['whiteYellow','opposites','expertRule'][l])+' · '+t(LEVELS[l].every===1?'everyOne':'every',LEVELS[l].every);
  function choose(level,reset=false){
   if(!live||!checkFresh())return;
   abandonBoard();let index=Math.floor(Math.random()*bank.levels[level].length);
   if(s?.level===level){if(reset)index=s.index;else if(index===s.index)index=(index+1)%bank.levels[level].length;}
   const seed=reset&&s?.level===level?s.seed:1+Math.floor(Math.random()*0xffffffff);
   s=fresh(level,index,seed);notice='';eventPairs=[];save();if(!conflict)board();
  }
  function levels(invalid=false){
   if(!live)return;
   abandonBoard();save();if(conflict)return;
   const id=gen,on={home,back:home},html=LEVELS.map((level,i)=>{
    const key='level'+i,carry=s?.level===i&&!s.finished;on[key]=()=>{if(live&&gen===id)choose(i)};
    if(carry)on.carry=()=>{if(live&&gen===id)board()};
    return '<button type="button" class="gameRow" data-act="'+(carry?'carry':key)+'"><b>'+esc(t('level',i+1))+(i===2?'<small>'+esc(t('expert'))+'</small>':'')+'</b><span>'+esc(carry?t('carry'):t('distance',level.solve))+'<small>'+esc(rule(i))+'</small></span></button>';
   }).join('');
   stage.page({title:t('title'),html:(invalid?panel(esc(t('invalid'))):'')+panel(esc(t(small?'introTwo':'intro')))+html+warning(),on});
  }
  const swatch={U:'#fff',D:'#ffe03e',R:'#ed4147',L:'#ff912c',F:'#11ba78',B:'#1888ed'};
  const pairBadge=pair=>'<span style="display:inline-flex;align-items:center;gap:5px;white-space:nowrap" aria-label="'+esc(t(pair[0])+' ↔ '+t(pair[1]))+'">'+[...pair].map(f=>'<i aria-hidden="true" style="display:inline-block;width:19px;height:19px;border-radius:4px;border:1px solid #545b62;background:'+esc(stage.paintFor?.(f)||swatch[f])+'"></i>').join('<span aria-hidden="true">↔</span>')+'</span>';
  function heading(){
   const p=presentation(s),cadence=LEVELS[s.level].every;
   const recentPairs=eventPairs.length?eventPairs:p.last?[p.last]:[];
   const swapText=recentPairs.length>1?t('multiple',recentPairs.map(pair=>t(pair[0])+' ↔ '+t(pair[1])).join(' · ')):
    recentPairs.length?t('last',t(recentPairs[0][0]),t(recentPairs[0][1])):t('first');
   const left=cadence-p.charged%cadence;
   return '<div class="panel gameNumbers"><div><small>'+esc(t('movesLabel'))+'</small><b>'+s.total+'</b></div><div><small>'+esc(t('swapsLabel'))+'</small><b>'+p.count+'</b></div></div><p class="gameNote">'+esc(t(left===1?'nextOne':'next',left))+'</p><div class="panel" role="status" style="display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap">'+esc(swapText)+recentPairs.map(pairBadge).join('')+'</div>'+
    (small?'<div class="panel" style="display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap"><small>'+esc(t('reference'))+'</small>'+opposites.map(pair=>pairBadge([...pair].map(f=>s.map[f]).join(''))).join('')+'</div>':'')+
    (notice?panel('<p role="status">'+esc(t(notice))+'</p>'):'');
  }
  const foot=()=>'<p class="gameNote">'+esc(t('undo'))+'</p>'+warning()+button('restart',t('restart'));
  function result(){
   if(!live)return;abandonBoard();save();if(conflict)return;
   stage.page({title:t('title'),html:panel('<h2>'+esc(t('solved'))+'</h2><p>'+esc(t('level',s.level+1))+'</p><p>'+esc(t('moves',s.total))+' · '+esc(t('swaps',s.swaps))+'</p><p>'+esc(t('time',format(s.elapsed)))+'</p>')+warning()+button('again',t('again'),true),
    on:{again:()=>choose(s.level),back:()=>levels()}});
  }
  function badDisplay(){
   abandonBoard();save();if(conflict)return;stage.page({title:t('title'),html:panel(esc(t('unavailable'))),on:{levels:()=>levels(),back:()=>levels(),home}});
  }
  function allow(action){
   const {turns,cost,undo:back}=action||{};
   if(!live||!s||s.finished||!checkFresh()||!int(cost,0,2)||typeof back!=='boolean'||!Array.isArray(turns))return false;
   if(!turns.length)return cost===0;
   if(!batch(turns)||small&&(turns.length!==1||cost>1))return false;
   if(small&&!back&&cost===0){const a=s.history.at(-1);if(a?.cost!==1||a.turns[0]!==turns[0])return false;}
   if(back){
    const a=s.history.at(-1);if(!a||a.cost!==cost)return false;
    // Host may report either original or inverse turn notation.
    if(C.replay(s.cube,turns)!==C.replay(s.cube,a.turns)&&C.replay(s.cube,turns)!==C.replay(s.cube,undo(a.turns)))return false;
   }
   return true;
  }
  function turned(id,action){
   if(!live||gen!==id||s.finished)return;
   try{
    if(!allow(action))throw Error('Refused turn');
    const {turns,cost,cube,undo:back}=action;
    const nextHalf=!turns.length&&action.half==null?s.half:normalizeHalf(action.half);
    if(nextHalf!==null&&(!batch(nextHalf)||small&&nextHalf.length!==1))throw Error('Bad half');
    const expected=turns.length?C.replay(s.cube,back?undo(s.history.at(-1).turns):turns):s.cube;
    if(cube!==expected)throw Error('Noncanonical position');
    if(turns.length){if(back)s.history.pop();else s.history.push({turns:turns.slice(),cost});}
    s.cube=expected;s.total+=cost;s.half=nextHalf;s.finished=done(expected);notice='';
    const previous=s.map,oldCount=s.swaps,p=presentation(s);s.map=p.map;s.swaps=p.count;
    if(p.count!==oldCount){eventPairs=Array.from({length:Math.abs(p.count-oldCount)},(_,i)=>pairAt(s.level,s.seed,Math.min(p.count,oldCount)+i));if(back)eventPairs.reverse();}
    if(s.finished)s.half=null;
    save(); // full canonical state + presentation, never modified cube data
    if(conflict)return;
    if(s.finished){result();return;}
    if(!equalMap(previous,s.map))try{b.colours(copy(s.map),{animate:true});}catch{badDisplay();return;}
    b.head(heading());b.foot(foot());
   }catch{notice='error';board();}
  }
  function board(){
   if(!live||!s||!checkFresh())return;if(s.finished){result();return;}
   abandonBoard();const id=gen;
   b=stage.board({title:t('title'),cube:s.cube,colourMap:copy(s.map),head:heading(),foot:foot(),
    undoHistory:copy(s.history),half:s.half?s.half.slice():null,
    on:{restart:()=>{if(live&&gen===id)choose(s.level,true);},levels:()=>{if(live&&gen===id)levels();},back:()=>{if(live&&gen===id)levels();},home:()=>{if(live&&gen===id)home();}},
    allow:a=>live&&id===gen&&allow(a),turned:a=>turned(id,a)});
   if(typeof b?.colours!=='function'){badDisplay();return;}
   try{b.colours(copy(s.map));}catch{badDisplay();return;}
   b.lock(false);start();
  }
  let raw;try{raw=stage.load();lastSaved=fingerprint(raw);}catch{raw={};storageError=small;}
  if(valid(raw)){s=copy(raw);if(s.finished)result();else levels();}
  else levels(raw!==null&&raw!==undefined);
  return session;
 }
 return {open,join};
 }
 const three=variant(root.CubeCheck,root.ChameleonBank);let two;
 function model(puzzle='3x3'){
  if(puzzle==='3x3')return three;
  if(puzzle==='2x2'&&root.CubeGameTwo&&root.ChameleonTwoBank)return two??=variant(root.CubeGameTwo,root.ChameleonTwoBank,true);
  return null;
 }
 root.CubeGames.add({id:'chameleon',tint:{page:'#f1fae7',tile:'#baf1bd',strong:'#8cda80'},puzzles:['3x3','2x2'],
  open:stage=>{const g=model(stage.puzzle);if(!g)throw Error('Unsupported Chameleon puzzle');return g.open(stage)},
  join:(mine,theirs,puzzle='3x3')=>model(puzzle)?.join(mine,theirs)??null});
})(globalThis);

// Blindfolded: memorise a legal scramble, then solve it with every sticker hidden.
// All three puzzles use the normal game board, history and backup host.
(function(root){
 'use strict';
 const levels=[2,3,4,5,null], languages=['en','cy','es','zh','ja'];
 const W={
  title:'Blindfolded|Â mwgwd|A ciegas|盲拧|目隠し',
  intro:'Look around the scrambled puzzle. Press Ready to hide every colour, then solve it from memory.|Edrycha o amgylch y pos cymysg. Pwysa Yn barod i guddio pob lliw, yna datrysa o’r cof.|Observa el puzle mezclado. Pulsa Listo para ocultar todos los colores y resuélvelo de memoria.|观察打乱的魔方。点击准备好了隐藏所有颜色，然后凭记忆还原。|スクランブルをよく見よう。準備完了を押すと全色が隠れるので、記憶を頼りに解こう。',
  study:'Look all round it. The puzzle goes back to its starting view before the colours hide.|Edrycha o gwmpas y pos. Bydd yn dychwelyd i’w olwg gyntaf cyn i’r lliwiau guddio.|Mira todos los lados. El puzle vuelve a su vista inicial antes de ocultar los colores.|观察所有面。隐藏颜色前，魔方会回到初始视角。|全体を見よう。色が隠れる前に最初の向きに戻るよ。',
  ready:'Ready|Yn barod|Listo|准备好了|準備完了',
  solve:'Solve from memory. All the colours are hidden.|Datrysa o’r cof. Mae pob lliw yn gudd.|Resuelve de memoria. Todos los colores están ocultos.|凭记忆还原。所有颜色都已隐藏。|記憶を頼りに解こう。全色が隠れているよ。',
  distance:'{0} moves from solved|{0} symudiad o fod wedi datrys|A {0} movimientos de resuelto|离还原 {0} 步|完成まで {0} 手',
  random:'Full scramble|Cymysgiad llawn|Mezcla completa|完全打乱|完全スクランブル',
  level:'Level {0}|Lefel {0}|Nivel {0}|第 {0} 关|レベル {0}',
  moves:'Moves|Symudiadau|Movimientos|步数|手数',
  time:'Solve time|Amser datrys|Tiempo de resolución|还原时间|解く時間',
  play:'Play|Chwarae|Jugar|开始|プレイ',
  resume:'Carry on|Dal ati|Continuar|继续|続ける',
  new:'New game|Gêm newydd|Nueva partida|新游戏|新しいゲーム',
  levels:'Choose level|Dewis lefel|Elegir nivel|选择关卡|レベル選択',
  discard:'Leave this attempt and start a new scramble?|Gadael y cynnig hwn a dechrau cymysgiad newydd?|¿Dejar este intento y empezar una mezcla nueva?|放弃本次尝试并重新打乱？|この挑戦をやめて新しいスクランブルを始める？',
  cancel:'Cancel|Canslo|Cancelar|取消|キャンセル',
  solved:'Solved blindfolded!|Wedi datrys â mwgwd!|¡Resuelto a ciegas!|盲拧成功！|目隠しで完成！',
  next:'Next level|Lefel nesaf|Siguiente nivel|下一关|次のレベル',
  again:'Play again|Chwarae eto|Jugar otra vez|再玩一次|もう一度遊ぶ',
  home:'Back to Home|Yn ôl i Hafan|Volver al inicio|返回主页|ホームに戻る',
  storage:'Progress could not be saved. Try again.|Ni ellid cadw cynnydd. Ceisia eto.|No se pudo guardar el progreso. Inténtalo de nuevo.|无法保存进度。请重试。|進行状況を保存できなかった。もう一度試してね。',
  changed:'This game changed in another tab. Reload the saved game.|Newidiodd y gêm mewn tab arall. Ail-lwytha’r gêm a gadwyd.|La partida cambió en otra pestaña. Recarga la partida guardada.|游戏已在另一标签页更改。重新加载已保存的游戏。|別のタブでゲームが変更された。保存されたゲームを読み直してね。',
  reload:'Reload saved game|Ail-lwytho’r gêm a gadwyd|Recargar partida guardada|重新加载游戏|保存されたゲームを再読み込み',
  invalid:'Saved progress could not be read.|Ni ellid darllen cynnydd a gadwyd.|No se pudo leer el progreso guardado.|无法读取已保存的进度。|保存された進行状況を読み込めなかった。',
  error:'The turn could not be verified. The previous position is restored.|Ni ellid gwirio’r symudiad. Adferwyd y safle blaenorol.|No se pudo verificar el giro. Se restauró la posición anterior.|无法验证操作，已恢复上一步的位置。|手を確認できなかった。直前の位置に戻したよ。'
 };
 const clone=x=>JSON.parse(JSON.stringify(x)),finger=x=>JSON.stringify(x??null);
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const panel=s=>'<div class="panel">'+s+'</div>',btn=(id,label,primary=false)=>'<button type="button" class="'+(primary?'pill':'button')+'" data-act="'+id+'">'+esc(label)+'</button>';
 const inverse=m=>m.endsWith('2')?m:m.endsWith("'")?m[0]:m+"'",undo=turns=>turns.slice().reverse().map(inverse);
 const int=(v,min=0,max=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(v)&&v>=min&&v<=max;
 const format=ms=>Math.floor(ms/60000)+':'+String(Math.floor(ms/1000)%60).padStart(2,'0');
 const pick=a=>a[Math.floor(Math.random()*a.length)];
 function rules(puzzle){
  const pyra=puzzle==='pyraminx',two=puzzle==='2x2';
  const model=pyra?root.UnfoldedPyraminxModel:two?root.CubeGameTwo:root.CubeCheck;
  const bank=pyra?root.MemoryCubePyraminxBank:two?root.MemoryCubeTwoBank:root.MemoryCubeBank;
  if(!model||!bank)return null;
  const done=c=>two?/^(?:([URFDLB])\1{3}){6}$/.test(c)&&new Set([0,4,8,12,16,20].map(i=>c[i])).size===6:pyra?/^(?:([YBRG])\1{8}){4}$/.test(c)&&new Set([0,9,18,27].map(i=>c[i])).size===4:c===model.solved;
  const legal=m=>typeof m==='string'&&(pyra?/^[ULRBulrb]'?$/:/^[URFDLB](?:2|')?$/).test(m);
  const batch=a=>Array.isArray(a)&&a.length>=1&&a.length<=(pyra||two?1:2)&&a.every(legal);
  const fullLen=pyra?12:two?15:25;
  const routeOK=(level,route)=>Array.isArray(route)&&route.every(legal)&&(level===4?route.length===fullLen:bank.levels[levels[level]-1].some(e=>e.route===route.join(' ')));
  function scramble(level,previous){
   if(level<4){
    const rows=bank.levels[levels[level]-1],choices=rows.filter(r=>r.cube!==previous);
    return pick(choices.length?choices:rows).route.split(' ');
   }
   // A random legal walk, not a claim of a uniformly sampled competition state.
   // Pyraminx mixes main layers first and independently includes tip turns.
   const faces=pyra?'ULRB':'URFDLB',axis=m=>pyra?m[0].toUpperCase():'URFDLB'.indexOf(m[0])%3;
   for(let attempt=0;attempt<100;attempt++){
    const route=[];
    while(route.length<fullLen){
     const options=[...(pyra&&route.length>=8?'ULRBulrb':faces)].filter(f=>!route.length||axis(f)!==axis(route.at(-1)));
     const m=pick(options)+(pyra?pick(['',"'"]):pick(['','2',"'"]));route.push(m);
    }
    const cube=model.replay(model.solved,route);
    if(!done(cube)&&cube!==previous)return route;
   }
   throw Error('Unable to scramble');
  }
  function valid(s){
   try{
    if(!s||s.version!==1||typeof s.id!=='string'||!s.id||s.id.length>100||!int(s.rev)||!int(s.level,0,4)||
     !['study','solve','done'].includes(s.phase)||!routeOK(s.level,s.route)||!int(s.elapsed)||!int(s.moves)||
     !Array.isArray(s.history)||s.history.length>10000||!s.history.every(a=>a&&batch(a.turns)&&(pyra?a.cost===1:int(a.cost,0,2)))||
     !(s.half===null||batch(s.half)))return false;
    let cube=model.replay(model.solved,s.route);
    if(done(cube))return false;
    if(s.phase==='study')return cube===s.cube&&!s.history.length&&!s.moves&&!s.elapsed&&s.half===null;
    for(const a of s.history){if(done(cube))return false;cube=model.replay(cube,a.turns);}
    return cube===s.cube&&s.moves===s.history.reduce((n,a)=>n+a.cost,0)&&(s.phase==='done')===done(cube)&&(s.phase!=='done'||s.half===null);
   }catch{return false;}
  }
  function join(a,b){
   a=valid(a)?a:null;b=valid(b)?b:null;
   if(!a)return b?clone(b):null;if(!b)return clone(a);
   // A run that has been blindfolded must never become study again on restore.
   if(a.id===b.id){
    const rank={study:0,solve:1,done:2};
    if(rank[a.phase]!==rank[b.phase])return clone(rank[a.phase]>rank[b.phase]?a:b);
    return clone(a.rev>=b.rev?a:b);
   }
   return clone(a.phase==='done'&&b.phase!=='done'?b:a);
  }
  return {model,pyra,batch,done,valid,join,scramble};
 }
 let active;
 function open(stage){
  active?.leave();
  const R=rules(stage.puzzle);if(!R)throw Error('Unsupported puzzle');
  const lang=()=>Math.max(0,languages.indexOf(String(stage.lang||'en').split('-')[0]));
  const t=(key,...a)=>W[key].split('|')[lang()].replace(/\{(\d+)\}/g,(_,i)=>String(a[i]??''));
  const label=i=>i===4?t('random'):t('distance',levels[i]);
  let s=null,lastSaved=null,live=true,gen=0,b=null,running=false,lastMs=0,warning='',conflict=false;
  function tick(){if(running&&s){const n=Number(stage.time.ms)||0;s.elapsed+=Math.max(0,Math.round(n-lastMs));lastMs=n;}}
  function stop(){if(running){tick();stage.time.stop();running=false;}}
  function start(){if(!running){stage.time.start();lastMs=Number(stage.time.ms)||0;running=true;}}
  function abandon(){stop();gen++;if(b)b.lock(true);b=null;}
  const guard=id=>live&&gen===id;
  function read(){try{return stage.load()}catch{return null}}
  function current(show=true){
   if(!live)return false;
   if(!conflict&&finger(read())===lastSaved)return true;
   conflict=true;if(show)conflictPage();return false;
  }
  function save(){
   if(!s||!current(false))return false;
   tick();
   try{if(stage.save(clone(s))!==false&&finger(read())===finger(s)){lastSaved=finger(s);warning='';return true;}}catch{}
   warning='storage';return false;
  }
  const warn=()=>warning?panel('<p role="status">'+esc(t(warning))+'</p>'):'';
  function leave(){if(!live)return;abandon();save();live=false;if(active===session)active=null;}
  const session={leave,save};active=session;
  function home(){if(!live)return;leave();stage.leave();}
  function reload(){const raw=read();lastSaved=finger(raw);conflict=false;warning=raw!=null&&!R.valid(raw)?'invalid':'';s=R.valid(raw)?clone(raw):null;menu();}
  function conflictPage(){
   abandon();const id=gen;stage.page({title:t('title'),html:panel(esc(t('changed')))+btn('reload',t('reload'),true),
    on:{reload:()=>{if(guard(id))reload();},back:home,home}});
  }
  function choose(level){
   if(!current())return;
   abandon();
   const old=s,route=R.scramble(level,old&&R.model.replay(R.model.solved,old.route));
   s={version:1,id:root.crypto?.randomUUID?.()??Date.now().toString(36)+'-'+Math.random().toString(36).slice(2),rev:0,level,route,phase:'study',cube:R.model.replay(R.model.solved,route),history:[],half:null,moves:0,elapsed:0};
   if(!save()){s=old;menu();return;}board();
  }
  function menu(){
   if(!current())return;abandon();if(s)save();const id=gen,on={back:home,home};
   let html=panel(esc(t('intro')))+warn();
   if(s&&s.phase!=='done'){
    html+=panel('<b>'+esc(label(s.level))+'</b><p>'+esc(t(s.phase==='study'?'study':'solve'))+'</p>'+btn('resume',t('resume'),true));
    on.resume=()=>{if(guard(id))board();};
    html+=btn('new',t('new'));on.new=()=>{if(guard(id))confirmNew();};
   }else{
    html+=levels.map((_,i)=>{const key='level'+i;on[key]=()=>{if(guard(id))choose(i);};return '<button type="button" class="gameRow" data-act="'+key+'"><b>'+esc(t('level',i+1))+'</b><span>'+esc(label(i))+'</span></button>';}).join('');
   }
   stage.page({title:t('title'),html,on});
  }
  function confirmNew(){
   abandon();const id=gen,on={back:menu,cancel:menu,home};let html=panel(esc(t('discard')));
   html+=levels.map((_,i)=>{const key='level'+i;on[key]=()=>{if(guard(id))choose(i);};return '<button type="button" class="gameRow" data-act="'+key+'"><b>'+esc(t('level',i+1))+'</b><span>'+esc(label(i))+'</span></button>';}).join('');
   stage.page({title:t('title'),html:html+btn('cancel',t('cancel')),on});
  }
  const head=()=>s.phase==='study'?'<p class="gameNote">'+esc(t('study'))+'</p>':s.phase==='done'?panel('<h2>'+esc(t('solved'))+'</h2><p>'+esc(t('time'))+' · '+format(s.elapsed)+'</p><p>'+esc(t('moves'))+' · '+s.moves+'</p>'):'<div class="panel gameNumbers"><div><small>'+esc(t('moves'))+'</small><b>'+s.moves+'</b></div></div><p class="gameNote">'+esc(t('solve'))+'</p>';
  const foot=()=>warn()+(s.phase==='study'?btn('ready',t('ready'),true):s.phase==='done'?(s.level<4?btn('next',t('next'),true)+btn('again',t('again')):btn('again',t('again'),true)+btn('levels',t('levels'))):'');
  function ready(id){
   if(!guard(id)||s.phase!=='study'||!current())return;
   // Commit the irreversible phase to storage before unlocking the turn engine.
   s.phase='solve';s.rev++;
   if(!save()){s.phase='study';s.rev--;if(!current())return;b.foot(foot());return;}
   b.head(head());b.foot(foot());b.look(false);start();
  }
  function allow(a){
   if(!live||s.phase!=='solve'||!current()||!a||!R.batch(a.turns)||!int(a.cost,0,2)||typeof a.undo!=='boolean')return false;
   if(R.pyra&&a.cost!==1)return false;
   if(a.undo){const prior=s.history.at(-1);return !!prior&&prior.cost===a.cost&&R.model.replay(s.cube,a.turns)===R.model.replay(s.cube,undo(prior.turns));}
   return s.history.length<10000&&s.moves<=Number.MAX_SAFE_INTEGER-a.cost;
  }
  function turned(id,a){
   if(!guard(id)||s.phase!=='solve'||!current())return;
   try{
    if(!allow(a))throw Error('Invalid turn');
    const expected=R.model.replay(s.cube,a.undo?undo(s.history.at(-1).turns):a.turns);
    if(a.cube!==expected)throw Error('Wrong state');
    const half=a.half==null?null:typeof a.half==='string'?[a.half]:a.half;
    if(half&&!R.batch(half))throw Error('Invalid half');
    if(a.undo)s.history.pop();else s.history.push({turns:a.turns.slice(),cost:a.cost});
    s.cube=expected;s.moves+=a.undo?-a.cost:a.cost;s.half=half?.slice()??null;s.rev++;
    if(R.done(s.cube)){stop();s.phase='done';s.half=null;save();board();return;}
    save();b.head(head());b.foot(foot());
   }catch{warning='error';board();}
  }
  function board(){
   if(!s||!current())return;
   abandon();const id=gen;
   b=stage.board({title:t('title'),cube:s.cube,head:head(),foot:foot(),locked:s.phase!=='solve',
    // This is display-only and is read afresh on each frame. The actual
    // puzzle, animation source, gestures and validation use real stickers.
    hideAll:()=>s.phase==='solve',
    undoHistory:clone(s.history),half:s.half?.slice()??null,
    on:{ready:()=>ready(id),next:()=>{if(guard(id)&&s.phase==='done'&&s.level<4)choose(s.level+1);},again:()=>{if(guard(id))choose(s.level);},levels:()=>{if(guard(id))menu();},back:()=>{if(guard(id))menu();},home},
    allow:a=>guard(id)&&allow(a),turned:a=>turned(id,a)});
   b.look(s.phase!=='solve');if(s.phase==='solve')start();
  }
  reload();return session;
 }
 root.CubeGames.add({id:'blindfolded',puzzles:['3x3','2x2','pyraminx'],tint:{page:'#f1f0f7',tile:'#d8d5e6',strong:'#a6a1bf'},open,
  join:(a,b,puzzle='3x3')=>rules(puzzle)?.join(a,b)??null});
})(globalThis);

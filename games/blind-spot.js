// Blind Spot: one legal completion, no invisible errors, no shared progress writes.
(function(root){
 'use strict';
 let active=null;
 function variant(C,M,B,small=false,pyra=false){
 const V=1,isSolved=cube=>small?M.isSolved(cube):cube===C.solved;
 const levels=pyra?[[2,'2–4'],[3,'6–8'],[4,'10–12'],[5,'14–16'],[6,'18–21']]:small?[[2,'2–3'],[3,'4–5'],[4,'6–7'],[5,'8–9'],[6,'10–12']]:[[2,'2–4'],[3,'6–8'],[4,'10–12'],[5,'15'],[6,'16–20']];
 const W={
 title:'Blind Spot|Man dall|Punto ciego|盲区|死角',
 intro:'Some stickers are hidden. When every colour you can see is in place, the cube is solved.|Mae rhai sticeri wedi’u cuddio. Pan fydd pob lliw y gallwch ei weld yn ei le, mae’r ciwb wedi’i ddatrys.|Algunas pegatinas están ocultas. Cuando todos los colores que ves están en su sitio, el cubo está resuelto.|有些贴纸被遮住了。当所有看得见的颜色都在正确位置时，魔方就还原了。|一部のステッカーは隠れています。見えている色がすべて正しい位置に来れば完成です。',
 introPyra:'Some Pyraminx stickers are hidden. Look around all four faces and solve the visible colours; the hidden stickers will be correct too.|Mae rhai sticeri’r Pyraminx yn gudd. Edrycha o amgylch y pedwar wyneb a datrysa’r lliwiau gweladwy; bydd y sticeri cudd yn gywir hefyd.|Algunas pegatinas del Pyraminx están ocultas. Mira las cuatro caras y resuelve los colores visibles; las pegatinas ocultas también quedarán bien.|金字塔魔方的一些贴纸被遮住。查看四个面并还原可见颜色，隐藏的贴纸也会正确。|ピラミンクスの一部が隠れています。4面を見回して見えている色をそろえると、隠れた部分も正しくなります。',
 conflict:'Progress changed in another tab. Reload the saved game to carry on.|Newidiodd cynnydd mewn tab arall. Ail-lwytha’r gêm a gadwyd i ddal ati.|El progreso cambió en otra pestaña. Recarga la partida guardada para continuar.|另一标签页已更新进度。重新加载已保存的游戏以继续。|別のタブで進行状況が変わりました。保存されたゲームを再読み込みしてください。',
 reload:'Reload saved game|Ail-lwytho’r gêm a gadwyd|Recargar partida guardada|重新加载游戏|保存されたゲームを再読み込み',
 level:'Level {0}|Lefel {0}|Nivel {0}|第 {0} 关|レベル {0}',
 expert:'Expert|Arbenigwr|Experto|专家|上級',
 blanks:'{0} hidden stickers|{0} sticer cudd|{0} pegatinas ocultas|{0} 张隐藏贴纸|隠れた色 {0} 枚',
 par:'Par {0}|Par {0}|Par {0}|标准 {0} 步|基準 {0} 手',
 carry:'Carry on|Dal ati|Continuar|继续|続ける',
 moves:'Moves|Symudiadau|Movimientos|步数|手数',
 hidden:'Hidden stickers|Sticeri cudd|Pegatinas ocultas|隐藏贴纸|隠れた色',
 blank:'Hidden colour|Lliw cudd|Color oculto|隐藏颜色|隠れた色',
 solved:'Solved!|Wedi datrys!|¡Resuelto!|还原成功！|完成！',
 time:'Time: {0}|Amser: {0}|Tiempo: {0}|用时：{0}|時間：{0}',
 again:'Play again|Chwarae eto|Jugar de nuevo|再玩一次|もう一度遊ぶ',
 revealed:'All colours revealed.|Pob lliw wedi’i ddatgelu.|Todos los colores revelados.|所有颜色已显示。|すべての色を表示しました。',
 invalid:'The saved game could not be read. Choose a new level.|Ni ellid darllen y gêm. Dewiswch lefel newydd.|No se pudo leer la partida. Elige un nivel nuevo.|无法读取存档，请选择新关卡。|保存したゲームを読み込めません。新しいレベルを選んでください。',
 storage:'Progress could not be saved on this device.|Ni ellid cadw cynnydd ar y ddyfais hon.|No se pudo guardar el progreso en este dispositivo.|无法在此设备上保存进度。|この端末に進行状況を保存できません。',
 error:'The turn could not be verified. Your previous cube is restored.|Ni ellid gwirio’r tro. Adferwyd eich ciwb blaenorol.|No se pudo verificar el giro. Se restauró el cubo anterior.|无法验证转动，已恢复之前的魔方。|操作を確認できなかったため、前のキューブを復元しました。'
 };
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const pane=h=>'<div class="panel">'+h+'</div>',btn=(id,label)=>'<button type="button" class="pill" data-act="'+id+'">'+esc(label)+'</button>';
 const copy=x=>JSON.parse(JSON.stringify(x)),int=(n,a,b)=>Number.isSafeInteger(n)&&n>=a&&n<=b;
 const move=m=>typeof m==='string'&&(pyra?/^[ULRBulrb]'?$/:/^[URFDLB](?:')?$/).test(m);
 const batch=a=>Array.isArray(a)&&a.length>=1&&a.length<=(pyra?1:2)&&a.every(move)&&(a.length===1||['RL','LR','UD','DU','FB','BF'].includes(a[0][0]+a[1][0]));
 const inv=m=>m.endsWith("'")?m[0]:m+"'",undo=a=>a.slice().reverse().map(inv);
 const same=(a,b)=>Array.isArray(a)&&Array.isArray(b)&&a.join()===b.join();
 const row=s=>B.levels[s.level][s.index];
 const fmt=n=>{const p=Math.floor(n/1000);return Math.floor(p/60)+':'+String(p%60).padStart(2,'0')};
 function costFor(history,turns){if(pyra)return 1;const last=history.at(-1);return last&&last.cost>0&&same(last.turns,turns)?0:turns.length}
 function fresh(level,index){return {version:V,bankVersion:B.version,level,index,cube:B.levels[level][index].cube,history:[],total:0,elapsed:0,done:false}}
 function valid(s){
  try{
   if(!s||s.version!==V||s.bankVersion!==B.version||!int(s.level,0,4)||!int(s.index,0,B.levels[s.level].length-1)||
    !int(s.total,0,Number.MAX_SAFE_INTEGER)||!Number.isFinite(s.elapsed)||s.elapsed<0||typeof s.done!=='boolean'||
    !Array.isArray(s.history)||s.history.length>100000||!C.check(s.cube).ok)return false;
   const r=row(s);M.makeMask(r.cube,r.mask);let p=r.cube,paid=0,prior=[];
   for(const a of s.history){
    if(isSolved(p)||!a||!batch(a.turns)||a.cost!==costFor(prior,a.turns))return false;
    p=C.replay(p,a.turns);paid+=a.cost;prior.push(a);
   }
   return p===s.cube&&s.done===isSolved(p)&&(pyra?s.total===paid:s.total>=paid&&(s.total-paid)%2===0);
  }catch{return false}
 }
 // One saved run. Prefer an unfinished one, keeping this device's on a tie.
 function join(mine,theirs){
  const a=valid(mine)?mine:null,b=valid(theirs)?theirs:null;
  const s=!a||(a.done&&b&&!b.done)?b:a;
  if(!s)return null;
  const {version,bankVersion,level,index,cube,total,elapsed,done}=s;
  const history=s.history.map(({turns,cost})=>({turns:turns.slice(),cost}));
  return {version,bankVersion,level,index,cube,total,elapsed,done,history};
 }
 function open(stage){
  if(stage.masking!==true)throw Error('Blind Spot needs a mask-capable cube stage');
  if(active)active.leave();
  let live=true,s=null,b=null,generation=0,ticking=false,last=0,failed=false,notice='',mask=null,lastSaved=null,conflicted=false;
  const lang=()=>Math.max(0,['en','cy','es','zh','ja'].indexOf(String(stage.lang||'en').toLowerCase().split('-')[0]));
  const t=(k,...a)=>W[k].split('|')[lang()].replace(/\{(\d+)\}/g,(_,i)=>String(a[i]??''));
  function checkpoint(){if(ticking&&s){const n=Number(stage.time.ms);if(Number.isFinite(n)&&n>=0){s.elapsed+=Math.max(0,n-last);last=n}}}
  function start(){if(live&&!ticking&&s&&!s.done){stage.time.start();last=Number(stage.time.ms)||0;ticking=true}}
  function stop(){if(ticking){checkpoint();stage.time.stop();ticking=false}}
  const fingerprint=v=>JSON.stringify(v??null);
  function current(show=true){
   if(!pyra)return true;
   if(conflicted)return false;
   try{if(fingerprint(stage.load())===lastSaved)return true;}catch{}
   if(!show)return false;
   conflicted=true;stop();generation++;if(b)b.lock(true);b=null;const id=generation;
   stage.page({title:t('title'),html:pane(esc(t('conflict')))+btn('reload',t('reload')),
    on:{reload:()=>{if(!live||generation!==id)return;let raw;try{raw=stage.load();}catch{raw={};}lastSaved=fingerprint(raw);conflicted=false;s=valid(raw)?copy(raw):null;failed=false;notice='';if(s?.done)board();else menu(raw!=null&&!s);},back:close}});
   return false;
  }
  function save(){if(live&&s&&current(false)){checkpoint();try{failed=stage.save(copy(s))===false;if(!failed&&pyra)lastSaved=fingerprint(s)}catch{failed=true}}}
  const warn=()=>failed?pane(esc(t('storage'))):'';
  function leave(){if(!live)return;stop();save();live=false;generation++;if(b)b.lock(true);if(active===session)active=null}
  const session={leave,save};active=session;
  const close=()=>{leave();stage.leave()};
  function choose(l){
   if(!live||!current())return;
   stop();generation++;if(b)b.lock(true);b=null;
   const count=B.levels[l].length,old=s?.level===l?s.index:-1;
   let index=Math.floor(Math.random()*(count-(old>=0?1:0)));if(old>=0&&index>=old)index++;
   s=fresh(l,index);notice='';mask=M.makeMask(row(s).cube,row(s).mask);save();board();
  }
  function menu(invalid=false){
   if(!live||!current())return;stop();save();generation++;if(b)b.lock(true);b=null;
   const on={back:close,carry:()=>{if(live&&s&&!s.done)board()}};
   const html=pane('<p>'+esc(t(pyra?'introPyra':'intro'))+'</p>')+levels.map(([d,n],l)=>{
    const k='level'+l;on[k]=()=>choose(l);const carry=s&&!s.done&&s.level===l;
    return '<button type="button" class="gameRow" data-act="'+(carry?'carry':k)+'"><b>'+esc(t('level',l+1))+(l===4?'<small>'+esc(t('expert'))+'</small>':'')+'</b><span>'+esc(carry?t('carry'):t('blanks',n))+'<small>'+esc(t('par',d))+'</small></span></button>';
   }).join('')+(invalid?pane(esc(t('invalid'))):'')+warn();
   stage.page({title:t('title'),html,on});
  }
  function header(){
   const numbers='<div class="panel gameNumbers"><div><small>'+esc(t('moves'))+'</small><b>'+s.total+'</b></div><div><small>'+esc(t('hidden'))+'</small><b>'+(s.done?0:row(s).mask.length)+'</b></div></div>';
   return (s.done?pane('<h2>'+esc(t('solved'))+'</h2><p>'+esc(t('revealed'))+' · '+esc(t('time',fmt(s.elapsed)))+'</p>'):'')+numbers;
  }
  function footer(){return (s.done?btn('again',t('again')):'')+(notice?pane(esc(t(notice))):'')+warn()}
  function allowed(a){
   if(!live||!s||s.done||!current()||!a||!batch(a.turns)||typeof a.undo!=='boolean'||!int(a.cost,0,2))return false;
   if(a.undo){const last=s.history.at(-1);return !!last&&a.cost===last.cost&&(!pyra||a.turns[0]===inv(last.turns[0]))&&C.replay(s.cube,a.turns)===C.replay(s.cube,undo(last.turns))}
   return (!pyra||s.history.length<100000)&&a.cost===costFor(s.history,a.turns);
  }
  function turned(id,a){
   if(!live||generation!==id||s.done||!current())return;
   try{
    if(!allowed(a))throw Error('Unapproved action');
    const cube=C.replay(s.cube,a.turns);
    if(cube!==a.cube)throw Error('Host cube mismatch');
    const visible=M.partial(cube,mask(cube)),win=M.visibleSolved(visible);
    if(win!==isSolved(cube))throw Error('Uniqueness invariant broken');
    // Taking a turn back takes its moves off the count too.
    if(a.undo)s.history.pop();else s.history.push({turns:[...a.turns],cost:a.cost});
    s.cube=cube;s.total+=a.undo?-a.cost:a.cost;notice='';s.done=win;
    if(win){stop();save();board()}else{save();b.head(header());b.foot(footer())}
   }catch{notice='error';stop();board()}
  }
  function board(){
   if(!live||!s||!current())return;
   const id=++generation;if(b)b.lock(true);mask=M.makeMask(row(s).cube,row(s).mask);
   b=stage.board({title:t('title'),cube:s.cube,head:header(),foot:footer(),locked:s.done,
    // Called for the actual canonical position being painted, including pre-turn animation frames.
    mask:position=>s.done?[]:mask(position),blankLabel:t('blank'),
    undoHistory:s.done?[]:copy(s.history),
    on:{back:menu,again:()=>choose(s.level)},allow:a=>generation===id&&allowed(a),turned:a=>turned(id,a)});
   if(s.done)b.lock(true);else start();
  }
  let raw;try{raw=stage.load()}catch{raw={}}lastSaved=fingerprint(raw);
  if(valid(raw)){s=copy(raw);mask=M.makeMask(row(s).cube,row(s).mask);if(s.done)board();else menu()}
  else menu(raw!==null&&raw!==undefined);
  return session;
 }
 return {open,join};
 }
 const three=variant(root.CubeCheck,root.BlindSpotMath,root.BlindSpotBank);let two,pyra;
 function model(puzzle='3x3'){
  if(puzzle==='3x3')return three;
  if(puzzle==='2x2'&&root.CubeGameTwo&&root.BlindSpotTwoMath&&root.BlindSpotTwoBank)return two??=variant(root.CubeGameTwo,root.BlindSpotTwoMath,root.BlindSpotTwoBank,true);
  if(puzzle==='pyraminx'&&root.UnfoldedPyraminxModel&&root.BlindSpotPyraminxMath&&root.BlindSpotPyraminxBank){
   const P=root.UnfoldedPyraminxModel,M=root.BlindSpotPyraminxMath;
   const C={solved:P.solved,replay:P.replay,check:c=>({ok:M.analyze(c).count===1n&&!c.includes('?')})};
   return pyra??=variant(C,M,root.BlindSpotPyraminxBank,false,true);
  }
  return null;
 }
 root.CubeGames.add({id:'blindSpots',tint:{page:'#fff9df',tile:'#ffe98d',strong:'#ffe062'},puzzles:['3x3','2x2','pyraminx'],
  open:stage=>{const g=model(stage.puzzle);if(!g)throw Error('Unsupported Blind Spot puzzle');return g.open(stage)},
  join:(mine,theirs,puzzle='3x3')=>model(puzzle)?.join(mine,theirs)??null});
})(globalThis);

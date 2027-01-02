// Cube Slider UI and isolated stage session. Load cube-slider-core.js first.
(function(root){
 'use strict';
 const E=root.CubeSliderCore, S=E.SIZES;
 const W={
 conflict:'Progress changed in another tab. Reload the saved game to carry on.|Newidiodd cynnydd mewn tab arall. Ail-lwytha’r gêm a gadwyd i ddal ati.|El progreso cambió en otra pestaña. Recarga la partida guardada para continuar.|另一标签页已更新进度。重新加载已保存的游戏以继续。|別のタブで進行状況が変わりました。保存されたゲームを再読み込みしてください。',
 reload:'Reload saved game|Ail-lwytho’r gêm a gadwyd|Recargar partida guardada|重新加载游戏|保存されたゲームを再読み込み',
 title:'Cube Slider|Llithro Ciwbiau|Desliza cubos|魔方滑块|キューブスライダー',
 intro:'Slide tiles into the gap. Match the picture in the top-left corner; the spare row and column can be in any order.|Llithrwch deils i’r bwlch. Copïwch y llun yn y gornel chwith uchaf; gall y rhes a’r golofn sbâr fod mewn unrhyw drefn.|Desliza las fichas al hueco. Copia la imagen en la esquina superior izquierda; la fila y columna sobrantes pueden quedar en cualquier orden.|将色块滑入空格。匹配左上角的图案，外侧一行一列的顺序不限。|空いているマスにタイルを滑らせよう。左上の絵をそろえ、余分な行と列はどんな順番でも大丈夫。',
 easy:'Easy|Hawdd|Fácil|简单|かんたん',
 medium:'Intermediate|Canolig|Intermedio|中级|ふつう',
 expert:'Expert|Arbenigwr|Experto|专家|上級',
 size:'{0} × {0} target · {1} × {1} board|Targed {0} × {0} · Bwrdd {1} × {1}|Objetivo {0} × {0} · Tablero {1} × {1}|{0} × {0} 目标 · {1} × {1} 棋盘|{0} × {0} の目標 · {1} × {1} の盤面',
 youHave:'You have|Mae gennych|Tienes|当前|いまの配置',
 target:'Target|Targed|Objetivo|目标|目標',
 corner:'Match the top-left corner|Copïwch y gornel chwith uchaf|Copia la esquina superior izquierda|匹配左上角|左上の角をそろえよう',
 targetMoves:'Target|Targed|Objetivo|目标|目標',
 legacyTarget:'Move target available on your next puzzle.|Targed symudiadau ar gael ar y pos nesaf.|Objetivo de movimientos disponible en el siguiente puzle.|下一个拼图将提供目标步数。|次のパズルから目標手数を表示します。',
 movesLabel:'Moves|Symudiadau|Movimientos|步数|手数',
 moves:'Moves: {0}|Symudiadau: {0}|Movimientos: {0}|步数：{0}|手数：{0}',
 time:'Time: {0}|Amser: {0}|Tiempo: {0}|用时：{0}|時間：{0}',
 carry:'Carry on|Dal ati|Continuar|继续|続ける',
 play:'Play|Chwarae|Jugar|开始|プレイ',
 again:'Play again|Chwarae eto|Jugar de nuevo|再玩一次|もう一度遊ぶ',
 nextLevel:'Next level|Lefel nesaf|Siguiente nivel|下一关|次のレベル',
 range:'{0} to {1} moves|{0} i {1} symudiad|{0} a {1} movimientos|{0} 至 {1} 步|{0}～{1} 手',
 restart:'Start again|Dechrau eto|Empezar de nuevo|重新开始|最初から',
 undo:'Undo|Dadwneud|Deshacer|撤销|元に戻す',
 levels:'Choose size|Dewis maint|Elegir tamaño|选择尺寸|サイズ選択',
 home:'Back to Home|Yn ôl i Hafan|Volver al inicio|返回主页|ホームに戻る',
 finished:'Picture matched!|Llun wedi’i gwblhau!|¡Imagen completada!|图案匹配完成！|絵がそろった！',
 current:'Your board|Eich bwrdd|Tu tablero|你的棋盘|自分の盤面',
 empty:'Empty space|Bwlch|Hueco|空格|空きマス',
 tile:'{0}, {1}|{0}, {1}|{0}, {1}|{0}，{1}|{0}、{1}',
 invalid:'Some saved Cube Slider progress could not be read. Other valid games are kept.|Ni ellid darllen peth o gynnydd Llithro Ciwbiau. Cedwir gemau dilys eraill.|No se pudo leer parte del progreso. Se conservan las demás partidas válidas.|部分保存进度无法读取，其他有效游戏已保留。|一部の保存データを読み込めません。他の有効なゲームは保持されます。',
 storage:'Progress could not be saved on this device.|Ni ellid cadw cynnydd ar y ddyfais hon.|No se pudo guardar el progreso en este dispositivo.|无法在此设备上保存进度。|この端末に進行状況を保存できません。',
 W:'White|Gwyn|Blanco|白色|白',R:'Red|Coch|Rojo|红色|赤',G:'Green|Gwyrdd|Verde|绿色|緑',
 Y:'Yellow|Melyn|Amarillo|黄色|黄',O:'Orange|Oren|Naranja|橙色|オレンジ',B:'Blue|Glas|Azul|蓝色|青'
 };
 const PAL={W:['#ffffff','○'],R:['#fe7364','●'],G:['#77e37a','◆'],Y:['#ffe062','★'],O:['#ff962f','▲'],B:['#40b4fd','■'],'.':['#30343b','']};
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const btn=(id,label,primary=false,disabled=false)=>'<button type="button" class="'+(primary?'pill':'button')+'" data-act="'+id+'"'+(disabled?' disabled':'')+'>'+esc(label)+'</button>';
 const panel=html=>'<div class="panel">'+html+'</div>';
 const CSS='<style>'+
  '[data-cube-slider]{max-width:480px;margin:auto;display:grid;gap:10px;color:#191b20}'+
  '[data-cube-slider] [data-slider-body]{display:grid;gap:10px;min-width:0}'+
  '[data-cube-slider] .cs-top{display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:start;text-align:center}'+
  '[data-cube-slider] .cs-top p{margin:4px 0}'+
  '[data-cube-slider] .cs-mini,[data-cube-slider] .cs-grid{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:3px;position:relative;min-width:0}'+
  '[data-cube-slider] .cs-mini{max-width:144px;width:100%;margin:auto;gap:3px;background:#191b20;padding:4px;border-radius:7px;box-sizing:border-box}'+
  '[data-cube-slider] .cs-mini .cs-square,[data-cube-slider] .cs-grid .cs-square{aspect-ratio:1;min-width:0;min-height:0;width:100%;height:auto;border:0;border-radius:12%!important;padding:0;box-sizing:border-box;display:grid;place-items:center;background:var(--cs-col);color:#191b20;font-weight:700;line-height:1;box-shadow:none;opacity:1}'+
  '[data-cube-slider] .cs-mini .cs-square{font-size:clamp(9px,2.2vw,14px);border-radius:4px}'+
  '[data-cube-slider] .cs-grid .cs-square{font-size:clamp(17px,5vw,27px);user-select:none;touch-action:manipulation;margin:0}'+
  '[data-cube-slider] .cs-grid .cs-square[disabled]{opacity:1!important;cursor:default;color:#191b20}'+
  '[data-cube-slider] .cs-square.cs-gap{border:0!important;box-shadow:inset 0 2px 6px #101216!important;border-radius:6px!important}'+
  '[data-cube-slider] .cs-grid .cs-square:focus-visible{outline:3px solid #191b20;outline-offset:-4px}'+
  '[data-cube-slider] .cs-grid{background:#191b20;padding:6px;border-radius:13px;gap:5px;box-sizing:border-box}'+
  '[data-cube-slider] .cs-board{position:relative}'+
  '[data-cube-slider] .cs-grid .cs-corner{position:absolute;inset:2px auto auto 2px;width:calc(var(--corner) + 4px);height:calc(var(--corner) + 4px);border:2px solid #e1a54e;border-radius:10px;pointer-events:none;z-index:0;box-sizing:border-box}'+
  '[data-cube-slider] .cs-grid .cs-square{position:relative;z-index:1}'+
  '[data-cube-slider] .cs-summary{grid-column:1/-1;display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:8px;text-align:left}'+
  '[data-cube-slider] .cs-summary .gameNumbers{min-width:116px;flex-shrink:0}'+
  '[data-cube-slider] .cs-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}'+
  '[data-cube-slider] .cs-caption{font-weight:700;font-size:13px;margin:0 0 5px}'+
  '[data-cube-slider] .cs-board{padding:12px}'+
  '[data-cube-slider] .cs-menu{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between}'+
  '[data-cube-slider] .cs-menu p{margin:3px 0;font-size:13px}'+
  '[data-cube-slider] .cs-symbol{pointer-events:none}'+
  '@media(max-width:350px){[data-cube-slider] .cs-board{padding:8px}[data-cube-slider] .cs-grid{gap:2px}[data-cube-slider] .cs-top{gap:10px}[data-cube-slider] .cs-summary{grid-template-columns:1fr}}'+
  '</style>';
 const wrap=body=>CSS+root.SliderVisibility.CSS+'<div data-cube-slider><div data-slider-body>'+body+'</div></div>';
 const format=ms=>{const n=Math.floor(ms/1000);return Math.floor(n/60)+':'+String(n%60).padStart(2,'0');};
 const clone=x=>JSON.parse(JSON.stringify(x));
 // Merge sizes separately. An unfinished board wins over a result.
 // Between two results keep the furthest bank position, then the local one.
 function join(mine,theirs){
  const a=E.restore(mine).data,b=E.restore(theirs).data,attempts={};
  for(const n of S){
   const x=a.attempts[n],y=b.attempts[n];
   const takeFile=!x||(x.finished&&y&&(!y.finished||root.SliderDeck.later(x,y,a=>a.bankIndex??-1)));
   const slot=takeFile?y:x;
   if(!slot)continue;
   const {seed,bankVersion,bankIndex,board,history,moves,elapsed,finished}=slot;
   const bank=bankVersion===undefined?{}:{bankVersion,bankIndex};
   attempts[n]={n,seed,...bank,...root.SliderDeck.fields(slot),board,history,moves,elapsed,finished};
  }
  if(!Object.keys(attempts).length)return null;
  return {version:E.VERSION,active:a.active??b.active,attempts};
 }
 let activeSession=null;
 function open(stage){
  if(activeSession)activeSession.leave();
  let raw;try{raw=stage.load();}catch{raw={};}
  const loaded=E.restore(raw);let data=loaded.data;
  let motion=null,live=true,playing=false,lastMs=0,puzzle=null,view='menu',generation=0,storageError=false,invalid=loaded.invalid.length>0;
  const visibility=root.SliderVisibility.create(stage,repaint);
  const attempt=()=>data.active===null?null:data.attempts[data.active];
  const locale=()=>Math.max(0,['en','cy','es','zh','ja'].indexOf(String((typeof stage.lang==='function'?stage.lang():stage.lang)||root.document?.documentElement?.lang||'en').toLowerCase().split('-')[0]));
  const t=(k,...args)=>W[k].split('|')[locale()].replace(/\{(\d+)\}/g,(_,i)=>String(args[i]??''));
  function tick(){if(playing&&attempt()){const now=Number(stage.time.ms);if(Number.isFinite(now)&&now>=0){attempt().elapsed+=Math.max(0,now-lastMs);lastMs=now;}}}
  function start(){if(!playing&&live){stage.time.start();lastMs=Number(stage.time.ms)||0;playing=true;}}
  function stop(){if(playing){tick();stage.time.stop();playing=false;}}
  // A menu can be left open while a second tab plays. Only write our
  // selected size, and only if its saved attempt still matches what we saw.
  const slot=(state,n)=>JSON.stringify(state?.attempts?.[n]);
  const baseline=state=>Object.fromEntries(S.map(n=>[n,slot(state,n)]));
  let seen=baseline(raw);
  function conflict(){
   visibility.detach();cancelMotion();stop();view='conflict';const id=++generation;
   stage.page({title:t('title'),html:wrap(panel(esc(t('conflict')))+btn('reload',t('reload'),true)),
    on:{back:home,reload(){
     if(!live||id!==generation)return;
     try{raw=stage.load()}catch{storageError=true;return}
     const fresh=E.restore(raw);seen=baseline(raw);data=fresh.data;invalid=!!fresh.invalid.length;storageError=false;menu()
    }}});
  }
  function save(passive=false){
   if(!live||view==='conflict')return false;
   const n=data.active;
   if(n===null||(passive&&view==='menu'&&!storageError))return true;
   tick();
   try{
    const now=stage.load();
    if((now?.version!=null&&now.version!==E.VERSION)||slot(now,n)!==seen[n]){
     if(!passive)conflict();
     return false;
    }
    const active=passive&&now?now.active:n;
    const next={...now,version:E.VERSION,active,attempts:{...now?.attempts,[n]:attempt()}};
    storageError=stage.save(clone(next))===false;
    if(!storageError)seen[n]=slot(next,n);
   }catch{storageError=true}
   return true;
  }
  function leave(){if(!live)return;visibility.detach();cancelMotion();stop();save(true);live=false;generation++;if(activeSession===session)activeSession=null;}
  const session={leave,save:()=>save(true)};activeSession=session;
  function home(){if(!live)return;leave();stage.leave();}
  const warning=()=>(invalid?panel(esc(t('invalid'))):'')+(storageError?panel(esc(t('storage'))):'');
  const name=n=>t(['easy','medium','expert'][n-2]);
  const size=n=>t('size',n,n+1);
  // Every square has a shape as well as colour, and a localized label.
  function square(c,index,width,board=false,legal=false){
   const masked=board&&visibility.masked(index%width>=width-1||Math.floor(index/width)>=width-1,c),[colour,symbol]=masked?['#8c929a','']:PAL[c],label=t('tile',masked?visibility.tile():c==='.'?t('empty'):t(c),String.fromCharCode(65+index%width)+(Math.floor(index/width)+1));
   const attr='class="cs-square'+(c==='.'?' cs-gap':'')+'" style="--cs-col:'+colour+';background-color:'+colour+'!important" aria-label="'+esc(label)+'"';
   const content=stage.marks===true&&symbol?'<span class="cs-symbol" aria-hidden="true">'+esc(symbol)+'</span>':'';
   return board?'<button type="button" '+attr+' data-act="slide'+index+'"'+(!legal?' disabled':'')+'>'+content+'</button>':
    '<span role="img" '+attr+'>'+content+'</span>';
  }
  function repaint(){
   const a=attempt();if(!live||view!=='play'||!a||!puzzle)return;
   const board=root.document?.querySelector('[data-cube-slider] .cs-grid');if(!board)return;
   [...a.board].forEach((c,i)=>{const el=board.querySelector('[data-act="slide'+i+'"]');if(!el)return;const masked=visibility.masked(i%puzzle.width>=puzzle.n||Math.floor(i/puzzle.width)>=puzzle.n,c),[colour,symbol]=masked?['#8c929a','']:PAL[c];el.style.setProperty('--cs-col',colour);el.style.setProperty('background-color',colour,'important');el.setAttribute('aria-label',t('tile',masked?visibility.tile():c==='.'?t('empty'):t(c),String.fromCharCode(65+i%puzzle.width)+(Math.floor(i/puzzle.width)+1)));el.innerHTML=stage.marks===true&&symbol?'<span class="cs-symbol" aria-hidden="true">'+esc(symbol)+'</span>':''});
  }
  function mini(p,pattern=p.target,label=t('target')){
   return '<div class="cs-mini" style="--n:'+p.n+'" role="group" aria-label="'+esc(label)+'">'+[...pattern].map((c,i)=>square(c,i,p.n)).join('')+'</div>';
  }
  function boardHtml(a,p){
   const available=new Set(E.adjacent(p.width,a.board.indexOf(E.GAP)));
   const cellHtml=[...a.board].map((c,i)=>square(c,i,p.width,true,available.has(i))).join('');
   // Grid gap correction: n target columns + n-1 gaps. The overlay uses
   // the exact share of the grid and includes a small visible margin.
   const corner=(100*p.n/p.width)+'% - '+(12*p.n/p.width+5/p.width-5)+'px';
   return '<div class="cs-grid" role="group" aria-label="'+esc(t('current'))+'" style="--n:'+p.width+';--corner:calc('+corner+')">'+cellHtml+'<span class="cs-corner" aria-hidden="true"></span></div>';
  }
  function playBody(){
   const a=attempt(),p=puzzle;
   const current=Array.from({length:p.n},(_,r)=>a.board.slice(r*p.width,r*p.width+p.n)).join('');
   return panel('<div class="cs-top"><div><p class="cs-caption">'+esc(t('target'))+'</p>'+mini(p)+'</div><div><p class="cs-caption">'+esc(t('youHave'))+'</p>'+mini(p,current,t('youHave'))+'</div><div class="cs-summary"><div><b>'+esc(name(a.n))+'</b><p>'+esc(size(a.n))+'</p><p>'+esc(t('corner'))+'</p></div><div class="gameNumbers" role="status" aria-live="polite"><div><small>'+esc(t('movesLabel'))+'</small><b>'+a.moves+'</b></div><div><small>'+esc(t('targetMoves'))+'</small><b>'+esc(p.minimum??'—')+'</b></div></div>'+(p.minimum==null?'<p class="gameNote">'+esc(t('legacyTarget'))+'</p>':'')+'</div></div>'+visibility.html())+
    '<div class="panel cs-board">'+boardHtml(a,p)+'</div>'+warning()+
    '<div class="cs-actions">'+btn('undo',t('undo'),false,!a.history.length)+btn('restart',t('restart'))+'</div>';
  }
  function menu(){
   if(!live)return;visibility.detach();cancelMotion();stop();view='menu';generation++;
   const id=generation,on={home,back:home},html=S.map(n=>{
    const a=data.attempts[n],key='size'+n;
    on[key]=()=>{if(live&&id===generation)select(n,a?.finished?'new':'carry');};
    return '<button type="button" class="gameRow" data-act="'+key+'"><b>'+esc(name(n))+'</b><span>'+esc(a&&!a.finished?t('carry'):a?.finished?t('nextLevel'):t('play'))+'<small>'+esc(size(n))+'</small></span></button>';
   }).join('');
   stage.page({title:t('title'),html:wrap(panel(esc(t('intro')))+html+warning()),on});
  }
  function select(n,how){
   if(!live||!S.includes(n))return;cancelMotion();stop();
   const old=data.attempts[n];
   if(!old||how==='new'||how==='restart'){
    data.attempts[n]=E.nextAttempt(n,old,how);
   }
   data.active=n;invalid=false;puzzle=E.puzzleFor(attempt());if(!save())return;
   if(attempt().finished)result();else play();
  }
  // Avoid stage.page (which scrolls to top) for each tile slide. Replace
  // only our own board body, preserving viewport and keyboard focus. Host
  // dispatches data-act by delegation; stand-in may use the page fallback.
  function refresh(el,focusIndex){
   const body=el?.closest?.('[data-cube-slider]')?.querySelector?.('[data-slider-body]');
   if(!body){renderPlay();return;}
   const focused=el===root.document?.activeElement;
   visibility.detach();body.innerHTML=playBody();visibility.bind(body);
   if(focused){
    const focus=focusIndex!==undefined?body.querySelector('[data-act="slide'+focusIndex+'"]:not([disabled])'):body.querySelector('[data-act="undo"]:not([disabled])');
    (focus||body.querySelector('.cs-grid button:not([disabled])'))?.focus({preventScroll:true});
   }
  }
  function cancelMotion(){const m=motion;motion=null;m?.cancel?.();}
  // Commit/save first. Only the picture moves; leave/restart cannot lose a turn.
  function moved(el,id,from,to,next){
   const body=el?.closest?.('[data-cube-slider]')?.querySelector?.('[data-slider-body]');
   const source=body?.querySelector('[data-act="slide'+from+'"]')?.getBoundingClientRect?.();
   if(next.finished)stop();
   if(!save())return;
   if(next.finished&&(!source||stage.reducedMotion)){stage.moveSound?.();result();return;}
   refresh(el,to);stage.moveSound?.();
   const dest=source&&body?.querySelector('[data-act="slide'+to+'"]'),r=dest?.getBoundingClientRect?.();
   if(!source||!r||!dest.animate||stage.reducedMotion){if(next.finished)result();return;}
   dest.style.zIndex='3';
   const a=dest.animate([{transform:'translate('+(source.left-r.left)+'px,'+(source.top-r.top)+'px)'},{transform:'translate(0,0)'}],{duration:270,easing:'cubic-bezier(.2,.75,.25,1)'});
   motion=a;
   a.finished.catch(()=>{}).then(()=>{if(motion!==a)return;motion=null;dest.style.zIndex='';if(live&&!genMismatch(id)&&next.finished)result();});
  }
  function act(index,el,id){
   if(!live||view!=='play'||genMismatch(id)||motion)return;
   tick();const a=attempt(),oldGap=a.board.indexOf(E.GAP),next=E.step(a,index,puzzle);
   if(!next)return;
   data.attempts[a.n]=next;moved(el,id,index,oldGap,next);
  }
  function genMismatch(id){return id!==generation;}
  function undo(el,id){
   if(!live||view!=='play'||genMismatch(id)||motion)return;
   tick();const a=attempt(),next=E.undo(a,puzzle);if(!next)return;
   data.attempts[a.n]=next;moved(el,id,next.board.indexOf(E.GAP),a.board.indexOf(E.GAP),next);
  }
  function renderPlay(){
   const id=generation,on={
    undo:el=>undo(el,id),restart:()=>{if(!genMismatch(id))select(attempt().n,'restart');},
    levels:()=>{if(!genMismatch(id)){stop();if(save())menu();}},
    back:()=>{if(!genMismatch(id)){stop();if(save())menu();}},home:()=>{if(!genMismatch(id))home();}
   };
   for(let i=0;i<puzzle.width**2;i++)on['slide'+i]=el=>act(i,el,id);
   stage.page({title:t('title'),html:wrap(playBody()),on});visibility.bind(root.document?.querySelector('[data-cube-slider]'));
  }
  function play(){
   if(!live)return;view='play';generation++;renderPlay();start();
  }
  function result(){
   if(!live)return;visibility.detach();stop();if(!save())return;view='result';const id=++generation,a=attempt();
   // Show the matched target, not an imposed order for spare pieces.
   stage.page({title:t('title'),html:wrap(panel('<h2>'+esc(t('finished'))+'</h2><div class="cs-top"><div>'+mini(puzzle)+'</div><div><b>'+esc(name(a.n))+'</b><p>'+esc(t('moves',a.moves))+'</p><p>'+esc(t('targetMoves'))+' · '+esc(puzzle.minimum??'—')+'</p><p>'+esc(t('time',format(a.elapsed)))+'</p></div></div>')+
    warning()+'<div class="cs-actions">'+btn('next',t('nextLevel'),true)+btn('again',t('again'))+'</div>'),
    on:{next:()=>{if(!genMismatch(id))select(a.n,'new');},again:()=>{if(!genMismatch(id))select(a.n,'restart');},levels:()=>{if(!genMismatch(id))menu();},back:()=>{if(!genMismatch(id))menu();},home}});
  }
  if(attempt()){puzzle=E.puzzleFor(attempt());if(attempt().finished)result();else menu();}else menu();
  return session;
 }
 root.CubeSliderUI=Object.freeze({CSS,W,PAL});
 root.CubeGames.add({id:'cubeSlider',puzzles:['3x3','2x2'],tint:{page:'#fff2f0',tile:'#ffa69c',strong:'#fe7364'},open,join});
})(globalThis);

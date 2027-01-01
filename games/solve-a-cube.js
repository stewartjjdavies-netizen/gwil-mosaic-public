// Solve a Cube (#68): a fully mixed cube to solve from start to finish, picked to be as kind as the level says.
// Load cube-check.js and solve-a-cube-bank.js first. It only touches its own save. Its colours are the solver's: U white, F green, R red.
(root=>{
'use strict';
const C=root.CubeCheck,bank=root.SolveACubeBank,faces='URFDLB',levels=['easy','medium','hard','any'];
const lists=Object.fromEntries(levels.slice(0,3).map(l=>[l,bank[l].split('|')]));
const languages=['en','cy','es','zh','ja'];
// Welsh, Spanish, Simplified Chinese and Japanese haven't been checked by a speaker.
const words={
 title:'Solve a Cube|Datrys Ciwb|Resuelve un cubo|还原魔方|キューブを解く',
 intro:'Every cube is fully mixed up. The level is how kind it is to solve.|Mae pob ciwb wedi’i gymysgu’n llwyr. Mae’r lefel yn dangos pa mor garedig yw’r ciwb.|Todos los cubos están bien mezclados. El nivel indica lo fácil que es resolverlo.|每个魔方都已完全打乱。级别表示还原的难易程度。|どのキューブも完全に混ざっています。レベルは解きやすさです。',
 easy:'Easy|Hawdd|Fácil|简单|かんたん',medium:'Medium|Canolig|Medio|中等|ふつう',hard:'Hard|Anodd|Difícil|困难|むずかしい',any:'Any cube|Unrhyw giwb|Cualquier cubo|任意魔方|どれでも',
 easySays:'A quick white cross and a gentle finish|Croes wen gyflym a diwedd tyner|Cruz blanca rápida y final sencillo|白色十字快，收尾轻松|白クロスが早く、最後もやさしい',
 mediumSays:'Righties and lefties in the middle|Symudiadau de a chwith yn y canol|Movimientos a derecha e izquierda en el medio|中层左右手都要用|中段は右手も左手も使う',
 hardSays:'Plenty to sort out at the end|Digon i’w ddatrys ar y diwedd|Mucho que ordenar al final|收尾步骤较多|最後にやることがたくさん',
 anySays:'Completely random|Hollol ar hap|Totalmente al azar|完全随机|完全にランダム',
 solved:'Solved|Wedi’u datrys|Resueltos|已还原|完成',best:'Best|Gorau|Mejor|最佳|ベスト',
 carryOn:'Carry on|Parhau|Continuar|继续|続きから',moves:'Moves|Symudiadau|Movimientos|步数|手数',time:'Time|Amser|Tiempo|用时|時間',
 undoFree:'Undo is free. The clock starts with your first turn.|Mae dadwneud am ddim. Mae’r cloc yn dechrau gyda’r tro cyntaf.|Deshacer es gratis. El reloj empieza con el primer giro.|撤销不计步数。第一次转动时开始计时。|元に戻すのは無料。最初の一手で時計が始まります。',
 wayScreen:'On screen|Ar y sgrin|En pantalla|屏幕上|画面で',wayReal:'Real cube|Ciwb go iawn|Cubo real|真实魔方|本物のキューブ',ways:'How to solve it|Sut i’w ddatrys|Cómo resolverlo|还原方式|解き方',newBest:'Your best time yet!|Dy amser gorau eto!|¡Tu mejor tiempo hasta ahora!|新的最佳成绩！|自己ベスト更新！',
 own:'Do it on my own cube|Gwneud hyn ar fy nghiwb fy hun|Hacerlo con mi cubo|用我自己的魔方|自分のキューブでやる',
 again:'Start again|Dechrau eto|Empezar de nuevo|重新开始|最初から',
 hold:'Start with a solved cube, white on top and green facing you. Then make these turns.|Dechreua gyda chiwb wedi’i ddatrys, gwyn ar ben a gwyrdd yn dy wynebu. Yna gwna’r troeon hyn.|Empieza con un cubo resuelto, blanco arriba y verde hacia ti. Luego haz estos giros.|从已还原的魔方开始，白色朝上，绿色朝向自己。然后按顺序转动。|完成したキューブを、白を上、緑を手前に持ちます。次の順に回します。',
 done:'Cube solved!|Ciwb wedi’i ddatrys!|¡Cubo resuelto!|魔方已还原！|キューブ完成！',onOwn:'On your own cube|Ar dy giwb dy hun|Con tu propio cubo|用自己的魔方|自分のキューブで',
 another:'Another cube|Ciwb arall|Otro cubo|再来一个|もう一つ',tryNext:'Try {0}|Rho gynnig ar {0}|Prueba {0}|试试{0}|{0}に挑戦',levels:'Choose level|Dewis lefel|Elegir nivel|选择级别|レベル選択',
 keepTime:'Save to My Scrambles|Cadw yn Fy mhosau|Guardar en Mis mezclas|保存到“我的打乱”|スクランブルに保存',
 keep:'Save my solution|Cadw fy ateb|Guardar mi solución|保存我的解法|自分の解法を保存',kept:'✓ Saved in My Scrambles|✓ Wedi’i gadw yn Fy mhosau|✓ Guardado en Mis mezclas|✓ 已保存到“我的打乱”|✓ スクランブルに保存しました',replaces:'This replaces the {0}-move solution you saved before.|Bydd hyn yn disodli’r ateb {0} tro a gadwaist o’r blaen.|Reemplaza la solución de {0} movimientos que guardaste antes.|这会替换你之前保存的 {0} 步解法。|前に保存した {0} 手の解法と置き換わります。',notKept:'Couldn’t save. This device may be out of space.|Methu cadw. Efallai nad oes lle ar y ddyfais.|No se pudo guardar. Puede que no quede espacio.|无法保存。设备空间可能不足。|保存できませんでした。空き容量が足りないかもしれません。',
 missed:'There was a quicker start: a {0} cross in {1}. Did you spot it?|Roedd dechrau cyflymach: croes {0} mewn {1}. Welaist ti hi?|Había un inicio más rápido: una cruz {0} en {1}. ¿La viste?|有更快的开局：{1} 步完成{0}十字。你发现了吗？|もっと早い始め方がありました：{0}クロスが {1} 手。気づきましたか？',
 lesson:'Learn has a quicker way for you to try|Mae gan Dysgu ffordd gyflymach i ti roi cynnig arni|Aprender tiene un método más rápido para ti|“学习”里为你准备了更快的方法|「学ぶ」にもっと早いやり方があります',
 spotted:'You spotted the quick {0} cross!|Gwelaist ti’r groes {0} gyflym!|¡Viste la cruz {0} rápida!|你发现了更快的{0}十字！|早い{0}クロスに気づきましたね！',
 U:'white|wen|blanca|白色|白',R:'red|goch|roja|红色|赤',F:'green|werdd|verde|绿色|緑',D:'yellow|felen|amarilla|黄色|黄',L:'orange|oren|naranja|橙色|オレンジ',B:'blue|las|azul|蓝色|青',
 storage:'Progress could not be saved on this device.|Nid oedd modd cadw cynnydd ar y ddyfais hon.|No se pudo guardar el progreso en este dispositivo.|无法在此设备上保存进度。|この端末に進行状況を保存できませんでした。'
};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const button=(act,label,first)=>'<button type="button" class="'+(first?'pill':'button')+'" data-act="'+act+'">'+esc(label)+'</button>',panel=html=>'<div class="panel">'+html+'</div>';
const big=(label,n)=>'<div><small>'+esc(label)+'</small><b>'+esc(n)+'</b></div>',clock=ms=>{const s=Math.floor(ms/1000),h=Math.floor(s/3600),m=Math.floor(s/60)%60;return (h?h+':'+String(m).padStart(2,'0'):m)+':'+String(s%60).padStart(2,'0')};
const whole=n=>Number.isSafeInteger(n)&&n>=0,isTurn=m=>typeof m==='string'&&/^[URFDLB][2']?$/.test(m),back=ms=>ms.slice().reverse().map(m=>m[1]==='2'?m:m[1]?m[0]:m+"'");
// Where each sticker goes in a turn, found by watching cubes, so there's only one set of rules for how a cube moves.
const names=[...faces].flatMap(f=>[f,f+'2',f+"'"]),pairs=[[7,19],[5,10],[1,46],[3,37],[28,25],[32,16],[34,52],[30,43],[23,12],[21,41],[50,39],[48,14]];
let moved;
const goes=()=>moved||=names.map(m=>{
 // Each edge is told apart by its two colours, and solved each pair of colours is in one place only.
 const s=C.replay(C.solved,[m]);return new Map(pairs.flatMap(([a,b])=>[[a,b],[b,a]]).map(([a,b])=>{const [x]=pairs.flatMap(([a,b])=>[[a,b],[b,a]]).find(([x,y])=>s[x]===C.solved[a]&&s[y]===C.solved[b]);return [a,x]}))
});
const sticker=pairs.flatMap(([a,b])=>[[a,b],[b,a]]),homes=f=>sticker.filter(([a])=>C.solved[a]===f);
const near=(from,depth)=>{const seen=new Map([[from.join(),0]]);let edge=[from];for(let n=1;n<=depth;n++){const next=[];for(const p of edge)for(const g of goes()){const q=p.map(i=>g.get(i)),k=q.join();if(!seen.has(k)){seen.set(k,n);next.push(q)}}edge=next}return seen};
// How many turns a colour's cross is away, up to six, or 7 for more than that. A half turn is one.
const crossIn=(cube,f)=>{const at=homes(f).map(([a,b])=>sticker.find(([x,y])=>cube[x]===f&&cube[y]===C.solved[b])[0]),one=near(at,3),two=near(homes(f).map(([a])=>a),3);let best=7;for(const [k,n] of one)if(two.has(k))best=Math.min(best,n+two.get(k));return best};
const crossed=(cube,f)=>homes(f).every(([a,b])=>cube[a]===f&&cube[b]===C.solved[b]);
// The colour whose cross was four turns or fewer, and at least two quicker than white. `spotted` is whether they did it first.
function quickStart(path,turns,colours){
 const cube=C.replay(C.solved,path),white=crossIn(cube,'U'),[best]=colours.map(f=>({f,n:crossIn(cube,f)})).sort((a,b)=>a.n-b.n);
 if(!best||best.n<1||best.n>4||best.n>white-2)return null;
 let s=cube,first;for(const t of turns){s=C.replay(s,t);if(first=[...faces].find(f=>crossed(s,f)))break}
 return {...best,spotted:first===best.f}
}
function mix(random=Math.random){const out=[];while(out.length<20){const f=faces[Math.floor(random()*6)],a=out.at(-1)?.[0],b=out.at(-2)?.[0],across={U:'D',D:'U',R:'L',L:'R',F:'B',B:'F'};if(f===a||f===b&&across[f]===a)continue;out.push(f+['',"'",'2'][Math.floor(random()*3)])}return out}
// `done` is on screen and `real` is on a cube in their hands, as the times are nothing alike. `way` is the one they last chose.
const blank=()=>({version:1,run:null,done:{},used:{},real:{},way:'screen'});
function read(raw){
 const s=blank();if(!raw||raw.version!==1)return s;
 if(raw.way==='real')s.way='real';
 for(const l of levels){
  for(const k of ['done','real']){const d=raw[k]?.[l];if(d&&whole(d.n)&&d.n)s[k][l]={n:d.n,...whole(d.ms)&&d.ms?{ms:d.ms}:{}}}
  if(lists[l]&&Array.isArray(raw.used?.[l]))s.used[l]=[...new Set(raw.used[l].filter(i=>whole(i)&&i<lists[l].length))]
 }
 const r=raw.run;
 if(r&&levels.includes(r.level)&&Array.isArray(r.path)&&r.path.length&&r.path.length<41&&r.path.every(isTurn)&&whole(r.ms)&&Array.isArray(r.turns)&&r.turns.length<20001&&r.turns.every(t=>Array.isArray(t?.turns)&&t.turns.length&&t.turns.length<3&&t.turns.every(isTurn)&&[0,1,2].includes(t.cost)))
  if(C.replay(C.solved,[...r.path,...r.turns.flatMap(t=>t.turns)])!==C.solved)s.run={level:r.level,path:r.path,ms:r.ms,turns:r.turns.map(({turns,cost})=>({turns,cost}))};
 return s
}
// Two copies as one, for a backup: this device's and the file's. Either can be missing. Counts can't be added up, as the same
// solves may be in both, so the bigger one is kept. A cube that's been started here stays.
function join(mine,theirs){
 const raw=v=>v?.version===1,a=read(mine),b=read(theirs),out=blank();
 for(const l of levels){
  for(const k of ['done','real']){const d=[a[k][l],b[k][l]].filter(Boolean),ms=d.map(v=>v.ms).filter(Boolean);if(d.length)out[k][l]={n:Math.max(...d.map(v=>v.n)),...ms.length?{ms:Math.min(...ms)}:{}}}
  const used=[...new Set([...a.used[l]||[],...b.used[l]||[]])];
  if(used.length)out.used[l]=used
 }
 out.run=a.run||b.run;out.way=raw(mine)?a.way:b.way;return out.run||Object.keys(out.done).length||Object.keys(out.real).length?out:null
}
function open(stage){
 const t=(k,...a)=>words[k].split('|')[Math.max(0,languages.indexOf(stage.lang))].replace(/\{(\d)\}/g,(_,i)=>a[i]);
 const all=read(stage.load());let run=all.run,board=null,timer=null,going=false,full=false;
 // The game may be open twice, so what's saved is read again before anything is added to it. `changed` is that this one has done something to the cube
 // since it last saved, and `chosen` that they've picked a way here. With neither, there's nothing to write but the clock.
 let changed=false,chosen=false;const moves=r=>JSON.stringify([r.path,r.turns.map(v=>[v.turns,v.cost])]),same=r=>!!r&&!!run&&moves(r)===moves(run);
 const sync=()=>{if(full)return null;const now=read(stage.load());Object.assign(all,{done:now.done,real:now.real,used:now.used});if(!chosen)all.way=now.way;return now};
 const save=(now=sync())=>{
  if(run&&going)run.ms=stage.time.ms;
  if(now&&!changed&&!chosen&&!(going&&same(now.run)))return;
  // With nothing but the clock to add, every move saved has to be the same as here, and the time never goes back.
  all.run=!now||changed?run:same(now.run)?{...run,ms:Math.max(run.ms,now.run.ms)}:now.run;full=stage.save(all)===false;if(!full)changed=chosen=false
 },stop=()=>{if(going){run.ms=stage.time.ms;stage.time.stop();going=false}},warn=()=>full?panel(esc(t('storage'))):'';
 const leave=()=>{save();stop();timer?.close();timer=null},cubeNow=()=>C.replay(C.solved,[...run.path,...run.turns.flatMap(v=>v.turns)]),count=()=>run.turns.reduce((n,v)=>n+v.cost,0);
 function pick(level){
  save();stop();const now=sync();let path;
  if(level==='any')path=mix();
  else{
   let left=lists[level].map((_,i)=>i).filter(i=>!all.used[level]?.includes(i));if(!left.length){all.used[level]=[];left=lists[level].map((_,i)=>i)}
   // The kindest cubes are first in the list, so a new player gets those before the rest.
   const i=left[Math.floor(Math.random()*Math.min(10,left.length))];(all.used[level]||=[]).push(i);path=lists[level][i].split(' ')
  }
  run={level,path,ms:0,turns:[]};changed=true;save(now);all.way==='real'?ownCube(choose):play()
 }
 function choose(){
  save();stop();board=null;const now=sync();if(now)run=now.run;const real=all.way==='real',way=k=>()=>{all.way=k;chosen=true;choose()},on={back:()=>stage.leave(),carryOn:()=>real&&!run.turns.length?ownCube(choose):play(),screen:way('screen'),real:way('real')};
  stage.page({title:t('title'),html:panel('<h2>'+esc(t('title'))+'</h2><p>'+esc(t('intro'))+'</p>')+warn()+'<div class="gameWays" role="group" aria-label="'+esc(t('ways'))+'">'+[['screen','wayScreen'],['real','wayReal']].map(([k,w])=>'<button type="button" data-act="'+k+'" aria-pressed="'+(all.way===k)+'">'+esc(t(w))+'</button>').join('')+'</div>'+(run?button('carryOn',t('carryOn')+' · '+t(run.level),true):'')+levels.map(l=>{
   const d=all[real?'real':'done'][l];on[l]=()=>pick(l);
   return '<button type="button" class="gameRow" data-act="'+l+'"><b>'+esc(t(l))+'<small>'+esc(t(l+'Says'))+'</small></b>'+(d?'<span>'+esc(t('solved')+' '+d.n)+(d.ms?'<small>'+esc(t('best')+' '+(real?root.CubeTimer.clock:clock)(d.ms))+'</small>':'')+'</span>':'')+'</button>'
  }).join(''),on})
 }
 const head=()=>'<div class="panel gameUsed"><span><b>'+esc(t(run.level))+'</b></span><span role="status">'+esc(t('moves'))+' <b>'+count()+'</b></span></div>';
 const foot=()=>'<p class="gameNote">'+esc(t('undoFree'))+'</p>'+warn()+button('own',t('own'))+button('again',t('again'));
 function play(){
  stop();stage.time.reset(run.ms);if(run.turns.length){stage.time.start();going=true}
  board=stage.board({title:t('title'),cube:cubeNow(),undoHistory:run.turns.map(v=>({turns:v.turns.slice(),cost:v.cost})),head:head(),foot:foot(),turned,
   on:{back:choose,own:()=>ownCube(play),again(){stop();run.ms=0;run.turns=[];changed=true;save();play()}}})
 }
 function turned({turns,cost,undo}){
  if(!turns.length)return;
  if(undo)run.turns.pop();else run.turns.push({turns,cost});
  changed=true;
  if(!going){stage.time.start();going=true}
  if(cubeNow()===C.solved)return won();
  save();board.head(head());board.foot(foot())
 }
 // Against the clock on a cube in their hands. `from` is where Back goes.
 function ownCube(from){
  save();stop();board=null;const cube=C.replay(C.solved,run.path);
  timer=root.CubeTimer.open(stage,{title:t('title')+' · '+t(run.level),path:run.path,hold:t('hold'),picture:c=>stage.picture(c,cube),best:all.real[run.level]?.ms,
   back:()=>{timer=null;from()},onScreen:()=>{timer=null;play()},done:ms=>{timer=null;won(ms)}})
 }
 // `own` is the time on a real cube, or 0 for one solved on screen.
 function won(own=0){
  stop();if(board)board.lock(true);board=null;
  const now=sync(),r=run,ms=own||r.ms,moves=count(),d=all[own?'real':'done'][r.level]||={n:0},was=d.ms,turns=r.turns.map(v=>v.turns),next=levels[levels.indexOf(r.level)+1];
  d.n++;if(ms&&!(d.ms<=ms))d.ms=ms;
  // A cube begun somewhere else since then is still theirs to carry on with.
  const other=now?.run&&now.run.path.join()!==r.path.join()?now.run:null;run=other;changed=true;save(now);
  // Only their own tap, with the warning in front of them, replaces a solution they'd already saved for this cube.
  let old=!own&&stage.kept?.({path:r.path,turns:turns.flat()})||null;
  const start=own?null:quickStart(r.path,turns,r.level==='any'?['R','F','D','L','B']:r.level==='hard'?['D']:[]);
  const tip=!own&&!!stage.watched?.({path:r.path,turns:turns.flat()});
  stage.page({title:t('title'),html:panel('<h2>'+esc(t('done'))+'</h2><p>'+esc(t(r.level)+(own?' · '+t('onOwn'):''))+'</p>')+
   '<div class="panel gameNumbers">'+(own?big(t('time'),root.CubeTimer.clock(ms))+big(t('best'),root.CubeTimer.clock(d.ms)):big(t('moves'),moves)+big(t('time'),clock(ms)))+'</div>'+(own&&was&&ms<was?panel('<p>'+esc(t('newBest'))+'</p>'):'')+(start?panel('<p>'+esc(start.spotted?t('spotted',t(start.f)):t('missed',t(start.f),start.n))+'</p>'):'')+warn()+
   button('another',t('another'),true)+(next?button('next',t('tryNext',t(next))):'')+(tip?button('lesson',t('lesson')+' ›'):'')+(!own&&stage.keep?button('keep',t('keep'))+'<p class="gameNote" data-old>'+(old?esc(t('replaces',old.moves)):'')+'</p>':'')+(own&&stage.keepTime?button('keepTime',t('keepTime')):'')+button('levels',t('levels')),
   on:{back:choose,levels:choose,keepTime(b){const ok=stage.keepTime({name:t('title')+' · '+t(r.level),path:r.path,ms});b.textContent=t(ok?'kept':'notKept');b.disabled=ok},another:()=>pick(r.level),next:()=>pick(next),lesson:()=>stage.lesson(),keep(b){
    const got=stage.keep({name:t('title')+' · '+t(r.level),path:r.path,turns:turns.flat(),ms,moves,replacing:old}),ok=got===true,note=b.parentElement.querySelector('[data-old]');
    if(got&&!ok)old=got;
    note.textContent=got&&!ok?t('replaces',got.moves):'';b.textContent=t(ok?'kept':got?'keep':'notKept');b.disabled=ok}}})
 }
 choose();return {leave,save}
}
root.CubeGames?.add({id:'solveACube',tint:{page:'#fff0e0',tile:'#ffbb77',strong:'#ff962f'},open,join});
root.SolveACube=Object.freeze({read,join,quickStart,crossIn,mix,words,lists})
})(globalThis);

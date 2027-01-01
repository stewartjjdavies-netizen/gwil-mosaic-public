// Solve for the Pyraminx: enter your own, or mix one up on the screen. The puzzle, the board and the exact solver are in pyraminx/.
(root=>{
'use strict';
const languages=['en','cy','es','zh','ja'];
const words={
 title:'Pyraminx|Pyraminx|Pyraminx|金字塔魔方|ピラミンクス',
 intro:'Show me your Pyraminx and I’ll find the fewest turns that solve it.|Dangosa dy Pyraminx i mi, a bydda i’n dod o hyd i’r nifer lleiaf o droadau i’w ddatrys.|Enséñame tu Pyraminx y buscaré la solución con menos giros.|输入你的金字塔魔方，我来寻找最少步数的解法。|ピラミンクスの色を教えて。いちばん少ない手数で解くよ。',
 enter:'Enter my colours|Rhoi fy lliwiau|Introducir mis colores|输入我的颜色|色を入力',carryEnter:'Carry on with my colours|Dal ati â’m lliwiau|Seguir con mis colores|继续输入颜色|色の入力を続ける',
 mix:'Mix one up for me|Cymysga un i mi|Mezcla uno para mí|帮我打乱一个|1つまぜてもらう',carryMix:'Carry on solving|Dal ati i ddatrys|Seguir resolviendo|继续还原|続きから解く',
 side:'Side {0} of 4|Ochr {0} o 4|Lado {0} de 4|第 {0} 面，共 4 面|{0}/4 面',
 hold0:'Hold it with a point at the top and a side facing you. Copy that side.|Dalia fe gyda phwynt ar y brig ac ochr yn dy wynebu. Copïa’r ochr honno.|Sujétalo con una punta arriba y un lado hacia ti. Copia ese lado.|让一个尖角朝上，一面朝向你。照着这一面填色。|とがった角を上、1つの面を手前にして持ち、その面を写そう。',
 hold1:'Keep that point at the top. Turn it to the left, so the next side faces you.|Cadwa’r pwynt hwnnw ar y brig. Tro fe i’r chwith, fel bod yr ochr nesaf yn dy wynebu.|Mantén esa punta arriba. Gíralo a la izquierda para ver el siguiente lado.|保持尖角朝上，把它向左转，让下一面朝向你。|同じ角を上にしたまま左へ回し、次の面を手前に。',
 hold2:'And once more to the left. This is the last of the three.|Ac unwaith eto i’r chwith. Dyma’r olaf o’r tair.|Y una vez más a la izquierda. Es el último de los tres.|再向左转一次。这是三面中的最后一面。|もう一度左へ。3つのうち最後の面だよ。',
 hold3:'Turn it left again, back to the first side. Now tip the top away from you to see underneath.|Tro fe i’r chwith eto, yn ôl i’r ochr gyntaf. Nawr gwthia’r brig oddi wrthyt i weld oddi tano.|Gíralo otra vez a la izquierda, al primer lado. Ahora inclina la punta hacia atrás para ver la base.|再向左转，回到第一面。然后把顶部向后推倒，看到底面。|もう一度左へ回して最初の面に戻す。次に、上の角を奥へ倒して底の面を見よう。',
 next:'Next side|Ochr nesaf|Siguiente lado|下一面|次の面',prev:'Go back a side|Yn ôl un ochr|Lado anterior|上一面|前の面',find:'Solve it|Datrysa fe|Resuélvelo|开始求解|解く',clear:'Start this side again|Dechrau’r ochr hon eto|Empezar este lado de nuevo|重填这一面|この面をやり直す',
 sticker:'Sticker {0}: {1}|Sticer {0}: {1}|Pegatina {0}: {1}|贴纸 {0}：{1}|ステッカー {0}：{1}',blank:'blank|gwag|vacía|空白|空白',
 Y:'yellow|melyn|amarillo|黄色|黄',B:'blue|glas|azul|蓝色|青',R:'red|coch|rojo|红色|赤',G:'green|gwyrdd|verde|绿色|緑',
 tooMany:'There should be nine of each colour. You have {0}.|Dylai fod naw o bob lliw. Mae gen ti {0}.|Debe haber nueve de cada color. Tienes {0}.|每种颜色应有九个。现在有：{0}。|各色9枚ずつのはず。今は{0}。',
 tip:'One of the four points doesn’t match the piece it sits on. Check the colours there.|Dyw un o’r pedwar pwynt ddim yn cyfateb i’r darn oddi tano. Gwiria’r lliwiau yno.|Una de las cuatro puntas no coincide con la pieza de debajo. Revisa esos colores.|有一个尖角与它下面的块不匹配，请检查那里的颜色。|4つの角のどれかが、下のピースと合っていないよ。色を確かめてね。',
 cannot:'No Pyraminx can look like this, so a colour or two must be wrong. Check each side again.|All dim un Pyraminx edrych fel hyn, felly mae lliw neu ddau’n anghywir. Gwiria bob ochr eto.|Ningún Pyraminx puede quedar así: algún color está mal. Revisa cada lado.|金字塔魔方不可能是这样，一定有颜色填错了。请再检查每一面。|この色の並びはありえないよ。どこか色が違うはず。もう一度確かめてね。',
 already:'It’s already solved.|Mae wedi’i ddatrys yn barod.|Ya está resuelto.|它已经还原了。|もう完成しているよ。',
 working:'Working it out…|Wrthi’n cyfrifo…|Calculando…|正在计算…|計算中…',failed:'That didn’t work. Try again.|Weithiodd hynny ddim. Rho gynnig arall arni.|No ha funcionado. Inténtalo de nuevo.|没有成功，请再试一次。|うまくいかなかったよ。もう一度試してね。',again:'Try again|Rho gynnig arall arni|Intentar de nuevo|再试一次|もう一度',
 turns:'Turns|Troadau|Giros|步数|手数',time:'Time|Amser|Tiempo|时间|時間',fewest:'The fewest possible|Y lleiaf posibl|Los mínimos posibles|最少步数|最少手数',
 holdIt:'Hold yours just like this.|Dalia dy un di yn union fel hyn.|Sujeta el tuyo exactamente así.|像图中这样拿着你的魔方。|自分のも、この向きで持とう。',
 layer:'layer|haen|capa|层|段',point:'point|pwynt|punta|尖角|角',
 U:'top|uchaf|superior|顶部|上',L:'left|chwith|izquierda|左侧|左',Rr:'right|dde|derecha|右侧|右',Bb:'back|cefn|trasera|后面|奥',
 sayLayer:'Turn the {0} layer {1}|Tro’r haen {0} {1}|Gira la capa {0} {1}|{1}转动{0}层|{0}の段を{1}に回す',sayPoint:'Turn just the {0} point {1}|Tro’r pwynt {0} yn unig {1}|Gira solo la punta {0} {1}|只{1}转动{0}尖角|{0}の角だけを{1}に回す',
 cw:'clockwise|yn glocwedd|en sentido horario|顺时针|時計回り',ccw:'anticlockwise|yn wrthglocwedd|en sentido antihorario|逆时针|反時計回り',look:'Clockwise as you look at that point.|Clocwedd wrth i ti edrych ar y pwynt hwnnw.|En sentido horario mirando hacia esa punta.|顺时针是指正对那个尖角看。|時計回りは、その角を正面から見たとき。',
 back:'Go back one|Yn ôl un|Un paso atrás|后退一步|1つ戻る',step:'Next turn|Tro nesaf|Siguiente giro|下一步|次の手',play:'Play|Chwarae|Reproducir|播放|再生',pause:'Pause|Oedi|Pausar|暂停|一時停止',
 done:'Solved!|Wedi’i ddatrys!|¡Resuelto!|已还原！|完成！',another:'Another one|Un arall|Otro|再来一个|もう1つ',other:'Solve another|Datrys un arall|Resolver otro|再解一个|別のを解く',
 answer:'Show me the answer|Dangosa’r ateb|Muéstrame la solución|显示解法|答えを見る',undo:'Undo|Dadwneud|Deshacer|撤销|元に戻す',swipe:'Swipe a layer or a point to turn it. Drag beside it to look round the back.|Swipia haen neu bwynt i’w droi. Llusga wrth ei ochr i weld y cefn.|Desliza una capa o una punta para girarla. Arrastra a un lado para ver detrás.|滑动一层或尖角来转动。拖动旁边可查看背面。|段や角をスワイプで回す。横をドラッグすると裏側が見えるよ。',
 keep:'Save to My Scrambles|Cadw yn Fy mhosau|Guardar en Mis mezclas|保存到“我的打乱”|スクランブルに保存',kept:'✓ Saved in My Scrambles|✓ Wedi’i gadw yn Fy mhosau|✓ Guardado en Mis mezclas|✓ 已保存到“我的打乱”|✓ スクランブルに保存しました',notKept:'Couldn’t save. Try again.|Methu cadw. Rho gynnig arall.|No se pudo guardar. Inténtalo de nuevo.|无法保存。请重试。|保存できませんでした。もう一度試してください。',
 storage:'Progress could not be saved on this device.|Nid oedd modd cadw cynnydd ar y ddyfais hon.|No se pudo guardar el progreso en este dispositivo.|无法在此设备上保存进度。|この端末に進行状況を保存できませんでした。'
};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// The sides in the order they're copied: the front, then round to the right twice, then underneath.
const sides=[3,1,2,0],letters='GRBY',blank='?'.repeat(36);
// Point on top and green in front, turned a little so a second side shows.
const view={yaw:-.72,pitch:.25,zoom:1.22,drop:.55};
let files;const load=()=>files??=Promise.all(['model','board','solver','input','playback'].map(f=>import('../pyraminx/'+f+'.mjs'))).then(a=>Object.assign({},...a),e=>{files=null;throw e});
function read(v){
 const o=v&&typeof v==='object'&&v.version===1?v:{},turns=/^[ULRBulrb]'?$/,list=(a,n)=>Array.isArray(a)&&a.length<=n&&a.every(m=>typeof m==='string'&&turns.test(m))?a:null;
 const out={draft:typeof o.draft==='string'&&/^[YBRG?]{36}$/.test(o.draft)?o.draft:blank,at:[0,1,2,3].includes(o.at)?o.at:0,game:null},mix=list(o.game?.mix,40),done=list(o.game?.turns,5000);
 if(mix?.length&&done)out.game={mix,turns:done,ms:Number.isFinite(o.game.ms)&&o.game.ms>=0?o.game.ms:0,count:Number.isSafeInteger(o.game.count)&&o.game.count>=0?o.game.count:done.length};return out
}
// Two copies as one, for a backup: this device's and the file's. Either can be missing. What's been started here stays.
function join(mine,theirs){
 const a=read(mine),b=read(theirs),drawn=a.draft!==blank?a:b,out={version:1,draft:drawn.draft,at:drawn.draft===blank?0:drawn.at,game:a.game||b.game};
 return out.game||out.draft!==blank?out:null
}
root.CubeGames?.add({id:'pyraminx',tint:{page:'#f3edff',tile:'#e3d8fa',strong:'#cdbbf3'},join,open(stage){
 const t=(k,...a)=>words[k].split('|')[Math.max(0,languages.indexOf(stage.lang))].replace(/\{(\d)\}/g,(_,i)=>a[i]);
 const button=(id,label,main,more='')=>'<button type="button" class="'+(main?'pill':'button')+'" data-act="'+id+'" '+more+'>'+esc(label)+'</button>',panel=html=>'<div class="panel">'+html+'</div>';
 const clock=ms=>Math.floor(ms/60000)+':'+String(Math.floor(ms/1000)%60).padStart(2,'0'),big=(label,value)=>'<div><small>'+esc(label)+'</small><b>'+esc(value)+'</b></div>';
 const $=q=>document.querySelector('#solo .gamePage '+q),paint={'?':'#d3d8df',...stage.paint};
 let P,all=read(stage.load()),worker=null,timer=0,job=0,saved=true,practising=false;
 const save=()=>{if(practising&&all.game)all.game.ms=stage.time.ms;saved=stage.save({version:1,...all})!==false},warn=()=>saved?'':panel('<p>'+esc(t('storage'))+'</p>');
 // Stops whatever the last screen left running.
 const stop=()=>{job++;clearTimeout(timer);timer=0;worker?.terminate();worker=null;if(practising){stage.time.stop();save();practising=false}};
 const board=onTurn=>{const b=P.createBoard($('canvas'),onTurn||(()=>{}),()=>{},{view,palette:paint,label:t('title')});b.setOrbitOnly(!onTurn);return b};
 const say=m=>{const tip=m[0]===m[0].toLowerCase(),axis=m[0].toUpperCase();return t(tip?'sayPoint':'sayLayer',t({R:'Rr',B:'Bb'}[axis]||axis),t(m[1]?'ccw':'cw'))};
 function menu(){
  stop();const g=all.game,begun=all.draft!==blank;
  stage.page({title:t('title'),html:panel('<canvas class="pyrArt" aria-hidden="true"></canvas><p>'+esc(t('intro'))+'</p>')+button('enter',t(begun?'carryEnter':'enter'),true)+button('mix',t(g?'carryMix':'mix'))+warn(),
   on:{back:()=>{stop();stage.leave()},enter:()=>entry(),mix:()=>practise(!g)}});
  P.drawIllustration($('.pyrArt'),P.turn(P.solved,'u'),view)
 }
 function entry(problem=''){
  stop();const face=sides[all.at],flat=P.flatFace(face),from=face*9,filled=()=>!all.draft.slice(from,from+9).includes('?');let ink=all.ink||letters[all.at];
  const shape=c=>{const q=P.roundedSticker(c.points.map(([x,y])=>[4+x*200,4+y*173])).map(({from:a,corner,to},i)=>(i?'L':'M')+a.map(v=>v.toFixed(2)).join(' ')+'Q'+corner.map(v=>v.toFixed(2)).join(' ')+' '+to.map(v=>v.toFixed(2)).join(' ')).join('')+'Z';return '<path d="'+q+'" data-s="'+c.id+'" role="button" tabindex="0"/>'};
  stage.page({title:t('title'),html:panel('<h2>'+esc(t('side',all.at+1))+'</h2><div class="pyrDots" aria-hidden="true">'+sides.map((_,i)=>'<i'+(i<=all.at?' class="on"':'')+'></i>').join('')+'</div><p>'+esc(t('hold'+all.at))+'</p>'+
    '<svg class="pyrFace" viewBox="0 0 208 182" role="group" aria-label="'+esc(t('side',all.at+1))+'"><path class="body" d="'+(flat.inverted?'M0 0H208L104 182Z':'M104 0L208 181H0Z')+'"/>'+flat.cells.map(shape).join('')+'</svg>'+
    '<div class="pyrInks">'+[...letters].map(c=>'<button type="button" data-act="ink'+c+'" style="--ink:'+paint[c]+'" aria-label="'+esc(t(c))+'"></button>').join('')+'</div>')+
    (problem?panel('<p role="alert">'+esc(problem)+'</p>'):'')+button('next',t(all.at===3?'find':'next'),true)+(all.at?button('prev',t('prev')):'')+button('clear',t('clear'))+warn(),
   on:{back:menu,prev:()=>{all.at--;all.ink=null;entry()},next,clear:()=>{all.draft=all.draft.slice(0,from)+'?????????'+all.draft.slice(from+9);save();sync()},...Object.fromEntries([...letters].map(c=>['ink'+c,()=>{all.ink=ink=c;sync()}]))}});
  const net=$('.pyrFace'),cells=[...net.querySelectorAll('[data-s]')];
  function sync(){
   for(const el of cells){const c=all.draft[el.dataset.s];el.style.fill=paint[c];el.setAttribute('aria-label',t('sticker',el.dataset.s%9+1,t(c==='?'?'blank':c)))}
   for(const c of letters)$('[data-act=ink'+c+']').setAttribute('aria-pressed',String(ink===c));$('[data-act=next]').disabled=!filled()
  }
  const put=(id,c=ink)=>{if(all.draft[id]===c)return;all.draft=all.draft.slice(0,id)+c+all.draft.slice(+id+1);save();sync()};
  // Tap or drag to colour. Tapping a sticker that already has the colour clears it.
  let drag=false;
  net.addEventListener('pointerdown',e=>{const s=e.target.dataset.s;if(s===undefined)return;e.preventDefault();drag=true;put(s,all.draft[s]===ink?'?':ink)});
  net.addEventListener('pointermove',e=>{if(drag&&e.buttons){const s=document.elementFromPoint(e.clientX,e.clientY)?.dataset?.s;if(s!==undefined)put(s)}else drag=false});
  net.addEventListener('keydown',e=>{const s=e.target.dataset?.s;if(s!==undefined&&(e.key===' '||e.key==='Enter')){e.preventDefault();put(s,all.draft[s]===ink?'?':ink)}});
  function next(){
   if(!filled())return;if(all.at<3){all.at++;all.ink=null;save();return entry()}
   const wrong=check(all.draft);if(wrong)return entry(wrong);
   const cube=all.draft;all.ink=null;save();answer(cube,()=>{all={...all,draft:cube,at:3,ink:null};save();entry()},true)
  }
  sync()
 }
 // Why these colours can't be a real Pyraminx, or ''.
 function check(cube){
  const empty=sides.findIndex(f=>cube.slice(f*9,f*9+9).includes('?'));if(empty>=0){all.at=empty;return t('cannot')}
  const r=P.inspect(cube);if(r.ok)return '';
  const n=[...letters].map(c=>[c,[...cube].filter(x=>x===c).length]);
  return n.some(([,k])=>k!==9)?t('tooMany',n.filter(([,k])=>k!==9).map(([c,k])=>k+' '+t(c)).join(', ')):t(/tip has the wrong/.test(r.reason)?'tip':'cannot')
 }
 // The shortest answer, one turn at a time. `back` is where the back arrow goes. `typed` is for colours they put in themselves:
 // those are kept until their own answer is ready, and no other answer clears them.
 function answer(cube,back,typed=false){
  const ready=()=>{if(typed)all={...all,draft:blank,at:0,ink:null};save()};
  stop();const mine=job;
  const say1=(html,on={})=>stage.page({title:t('title'),html,on:{back,...on}});
  if(P.inspect(cube).canonical===P.solved){ready();return say1(panel('<h2>'+esc(t('done'))+'</h2><p>'+esc(t('already'))+'</p>')+button('enter',t('enter'),true)+button('mix',t('mix')),{enter:()=>entry(),mix:()=>practise(true)})}
  say1(panel('<canvas class="pyrBoard" tabindex="0"></canvas>')+panel('<p role="status">'+esc(t('working'))+'</p>'));board().show(cube);
  const fail=()=>{if(job!==mine)return;stop();say1(panel('<p>'+esc(t('failed'))+'</p>')+button('again',t('again'),true),{again:()=>answer(cube,back,typed)})};
  try{
   worker=new Worker(new URL('pyraminx/worker.mjs',document.baseURI),{type:'module'});worker.onerror=worker.onmessageerror=fail;
   worker.onmessage=({data})=>{if(job!==mine||data.kind==='progress')return;if(data.kind!=='answer'||!P.verifyAnswer(cube,data.answer))return fail();worker.terminate();worker=null;ready();show(cube,data.answer.moves,back,typed)};
   worker.postMessage({id:1,state:cube})
  }catch(e){console.error(e);fail()}
 }
 function show(start,moves,back,typed){
  let at=0,state=start,playing=false;const mine=job;
  stage.page({title:t('title'),html:'<div class="panel gameNumbers"><div><small>'+esc(t('fewest'))+'</small><b>'+moves.length+'</b></div></div><div class="panel"><canvas class="pyrBoard" tabindex="0"></canvas></div>'+
    '<div class="panel pyrSay" role="status"></div><ol class="gameTurns">'+moves.map(m=>'<li>'+esc(m)+'</li>').join('')+'</ol><div class="pyrSteps">'+button('prev','‹',false,'aria-label="'+esc(t('back'))+'"')+button('play',t('play'),true)+button('step','›',false,'aria-label="'+esc(t('step'))+'"')+'</div>'+(typed&&stage.shelf&&!stage.shelf.list().some(e=>e.cube===start)?button('keep',t('keep')):'')+button('other',t('other')),
   on:{async keep(b){
     b.disabled=true;let ok=false;try{const mix=await stage.shelf.mixFor(start);stage.shelf.add(start,'',mix);ok=true}catch(e){console.error(e)}
     if(b.isConnected){b.textContent=t(ok?'kept':'notKept');b.disabled=ok}
    },back:()=>{stop();back()},other:menu,prev:()=>{pause();if(at){const m=P.inverse(moves[--at]),was=state;state=P.turn(state,m);b.animate(was,m,state);sync()}},step:()=>{pause();step()},play:()=>{if(playing)return pause(),sync();if(at===moves.length){at=0;state=start;b.show(state)}playing=true;run()}}});
  const b=board(),pause=()=>{playing=false;clearTimeout(timer)};b.show(state);
  function step(){if(at===moves.length)return;const was=state,m=moves[at++];state=P.turn(state,m);b.animate(was,m,state);sync()}
  function run(){if(!playing||job!==mine)return;step();if(at===moves.length){pause();sync()}else timer=setTimeout(run,1100)}
  function sync(){
   const end=at===moves.length;$('.pyrSay').innerHTML=end?'<b>✓ '+esc(t('done'))+'</b>':'<b>'+esc(say(moves[at]))+'</b><small>'+esc(t(at?'look':'holdIt'))+'</small>';
   [...document.querySelectorAll('#solo .gameTurns li')].forEach((el,i)=>{el.className=i<at?'past':i===at?'now':'';if(i===at)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current')});
   $('[data-act=prev]').disabled=!at;$('[data-act=step]').disabled=end;$('[data-act=play]').textContent=t(playing?'pause':'play')
  }
  sync()
 }
 function practise(fresh){
  stop();
  if(fresh||!all.game){
   // Twelve turns of the layers, never the same one twice running, then the points.
   const mix=[];while(mix.length<12){const m='ULRB'[Math.floor(Math.random()*4)];if(m!==mix.at(-1)?.[0])mix.push(m+(Math.random()<.5?"'":''))}
   for(const m of 'ulrb'){const n=Math.floor(Math.random()*3);if(n)mix.push(m+(n===2?"'":''))}
   all.game={mix,turns:[],ms:0,count:0};if(P.apply(P.solved,mix)===P.solved)return practise(true);save()
  }
  const g=all.game;let state=P.apply(P.apply(P.solved,g.mix),g.turns);if(state===P.solved){all.game=null;return practise(true)}
  const key=m=>'<button type="button" class="side" data-act="t'+m.replace("'",'i')+'" aria-label="'+esc(say(m))+'">'+esc(m)+'</button>',names=[...'ULRB',...'ulrb'].flatMap(m=>[m,m+"'"]);
  stage.page({title:t('title'),html:'<div class="panel gameNumbers"></div><div class="panel"><canvas class="pyrBoard" tabindex="0"></canvas></div><p class="gameNote">'+esc(t('swipe'))+'</p><div class="turnKeys pyrKeys">'+names.map(key).join('')+'</div>'+'<div class="pyrPair">'+button('undo',t('undo'))+button('answer',t('answer'))+'</div>'+warn(),
   on:{back:menu,undo,answer:()=>answer(state,()=>practise(false)),...Object.fromEntries(names.map(m=>['t'+m.replace("'",'i'),()=>turn(m)]))}});
  const b=board(turn);b.show(state);stage.time.reset(g.ms);practising=true;stage.time.start();
  function numbers(){$('.gameNumbers').innerHTML=big(t('turns'),g.count)+big(t('time'),clock(stage.time.ms));$('[data-act=undo]').disabled=!g.turns.length}
  function go(m){const was=state;state=P.turn(state,m);b.animate(was,m,state);save();numbers()}
  function turn(m){
   if(state===P.solved)return;g.turns.push(m);g.count++;go(m);
   if(state===P.solved){const ms=stage.time.ms,count=g.count;stop();all.game=null;save();const mine=job;timer=setTimeout(()=>{if(job===mine)won(ms,count)},450)}
  }
  function undo(){const m=g.turns.pop();if(m){g.count++;go(P.inverse(m))}}
  const mine=job;(function beat(){if(job!==mine)return;numbers();timer=setTimeout(beat,1000)})()
 }
 function won(ms,count){
  stage.page({title:t('title'),html:panel('<h2>'+esc(t('done'))+'</h2>')+'<div class="panel gameNumbers">'+big(t('turns'),count)+big(t('time'),clock(ms))+'</div>'+warn()+button('another',t('another'),true)+button('enter',t('enter')),on:{back:menu,another:()=>practise(true),enter:()=>entry()}})
 }
 const cube=stage.cube;let left=false;
 stage.page({title:t('title'),html:panel('<p role="status">…</p>'),on:{back:()=>stage.leave()}});
 load().then(m=>{if(left)return;P=m;if(typeof cube==='string'&&/^[YBRG]{36}$/.test(cube)&&P.inspect(cube).ok)answer(cube,menu);else menu()},e=>{console.error(e);if(!left)stage.page({title:t('title'),html:panel('<p>'+esc(t('failed'))+'</p>'),on:{back:()=>stage.leave()}})});
 return {leave(){stop();save();left=true},save}
}});
root.PyraminxWords=words;root.PyraminxView=view;
})(globalThis);

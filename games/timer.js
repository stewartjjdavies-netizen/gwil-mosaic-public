// Solving against the clock (#103, #131). Every puzzle uses this one.
// CubeTimer.open(stage,{title,hold,turns(),picture(canvas),best,back,onScreen,done(ms)}) is for practice on a real one. Start counts 3, 2, 1 and a tap anywhere stops the clock.
// `turns` gives the turns that mix it, and may have to work them out. With `race`, a clock that's already going, it starts there and can only be finished or given up.
// CubeTimer.cover(stage,{title,back,lift}) is a competition's start: a cup, and nothing else. Tapping it takes it off for good, and the looking starts.
// CubeTimer.look(watch,{here,say(n),go}) counts that out: 3, 2, 1 from the twelfth second, and `go` at the fifteenth.
(root=>{
'use strict';
const languages=['en','cy','es','zh','ja'];
// Welsh, Spanish, Simplified Chinese and Japanese haven't been checked by a speaker.
const words={
 cup:'Tap the cup to start inspection|Tapia’r cwpan i ddechrau edrych|Toca el vaso para empezar la inspección|点按杯子开始观察|カップをタップしてインスペクション開始',
 rules:'You get 15 seconds to look. Then the clock starts by itself.|Mae gen ti 15 eiliad i edrych. Yna mae’r cloc yn dechrau ar ei ben ei hun.|Tienes 15 segundos para mirar. Después el reloj empieza solo.|你有 15 秒观察时间，之后自动开始计时。|15秒間見ることができます。そのあと自動で計時が始まります。',
 noTurns:'Couldn’t work out the scramble. Try again.|Methu cyfrifo’r cymysgu. Rho gynnig arall arni.|No se pudo calcular la mezcla. Inténtalo de nuevo.|无法算出打乱步骤。请重试。|スクランブルを計算できませんでした。もう一度お試しください。',
 end:'End attempt|Gorffen yr ymgais|Terminar el intento|结束本次挑战|この挑戦をやめる',
 reveal:'Reveal scramble|Dangos y cymysgu|Mostrar la mezcla|显示打乱步骤|スクランブルを見る',hide:'Hide scramble|Cuddio’r cymysgu|Ocultar la mezcla|隐藏打乱步骤|スクランブルを隠す',
 start:'Start timer|Dechrau’r cloc|Iniciar el cronómetro|开始计时|タイマーをスタート',onScreen:'Solve it on screen|Ei ddatrys ar y sgrin|Resolverlo en pantalla|在屏幕上还原|画面で解く',
 ready:'Ready! Tap to cancel.|Barod! Tapia i ganslo.|¡Listo! Toca para cancelar.|准备好！点按可取消。|用意！タップで中止。',
 tap:'Tap anywhere to stop|Tapia unrhyw le i stopio|Toca en cualquier sitio para parar|点按任意位置停止|どこでもタップで停止',
 solved:'Solved!|Wedi’i ddatrys!|¡Resuelto!|已还原！|解けた！',carry:'Not yet, carry on|Ddim eto, cario ’mlaen|Todavía no, seguir|还没有，继续|まだ。続ける',
 again:'Start again|Dechrau eto|Empezar de nuevo|重新开始|最初から',best:'Your best: {0}|Dy orau: {0}|Tu mejor tiempo: {0}|你的最佳：{0}|自己ベスト：{0}',
 question:'Is it solved?|Ydy e wedi’i ddatrys?|¿Está resuelto?|还原了吗？|解けましたか？'
};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Hundredths, as cubers give them. They're cut short, never rounded up to a time that wasn't done.
const clock=ms=>{const n=Math.floor(ms/10),s=Math.floor(n/100),h=Math.floor(s/3600),m=Math.floor(s/60)%60,two=v=>String(v).padStart(2,'0');return (h?h+':'+two(m)+':'+two(s%60):m?m+':'+two(s%60):s)+'.'+two(n%100)};
const tenths=ms=>clock(ms).slice(0,-1);
// A paper cup turned upside down, with little cubes all over it.
const ink=['#ffe062','#77e37a','#ff962f','#40b4fd','#fe7364'];
function little(x,y,r,k,turn){
 const w=r*.866,f=(pts,c)=>'<path d="M'+pts.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L')+'Z" fill="'+c+'" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/>';
 return '<g transform="translate('+x+' '+y+') rotate('+turn+')">'+f([[0,-r],[w,-r/2],[0,0],[-w,-r/2]],ink[k%5])+f([[-w,-r/2],[0,0],[0,r],[-w,r/2]],ink[(k+1)%5])+f([[w,-r/2],[0,0],[0,r],[w,r/2]],ink[(k+2)%5])+'</g>'
}
// Each one's outline has a name of its own. They'd share the first one's otherwise, and it may be in a list that's folded away, and then nothing is trimmed.
let cups=0;const cup=(id='rtCup'+ ++cups)=>'<svg viewBox="0 0 240 240" aria-hidden="true"><defs><clipPath id="'+id+'"><path d="M49 8H191Q201 8 202 18L219 216H21L38 18Q39 8 49 8Z"/></clipPath></defs>'+
 '<path d="M49 8H191Q201 8 202 18L219 216H21L38 18Q39 8 49 8Z" fill="#f3f6fb"/><g clip-path="url(#'+id+')">'+
 [[78,46,20,0,-12],[138,38,17,2,14],[190,56,15,1,-10],[118,92,23,3,4],[58,104,16,1,20],[178,104,18,4,-16],[88,154,21,2,-8],[150,156,22,0,12],[40,164,16,4,-18],[204,162,15,1,10],[120,202,17,3,-6],[68,208,15,0,16],[184,208,16,2,-12]].map(a=>little(...a)).join('')+
 '<path d="M172 0H240V230H186Z" fill="#191b20" opacity=".06"/></g><path d="M49 8H191Q201 8 202 18L219 216H21L38 18Q39 8 49 8Z" fill="none" stroke="#191b20" stroke-width="5" stroke-linejoin="round"/>'+
 '<rect x="15" y="208" width="210" height="25" rx="12.5" fill="#fff" stroke="#191b20" stroke-width="5"/></svg>';
// A clock that keeps going if the phone goes to sleep. `performance` can stop while it does, so the time of day is used for that. `skip` is how much of it doesn't count.
function watch(skip=0){
 const p0=performance.now(),d0=Date.now();let away=false;const seen=()=>{if(document.hidden)away=true};document.addEventListener('visibilitychange',seen);
 return {skip(ms){skip=ms},get ms(){const p=performance.now()-p0,d=Date.now()-d0;return Math.max(0,Math.round((away&&d>p?d:p)-skip))},close(){document.removeEventListener('visibilitychange',seen)}}
}
const say=(stage,k,...a)=>words[k].split('|')[Math.max(0,languages.indexOf(stage.lang))].replace(/\{(\d)\}/g,(_,i)=>a[i]);
const LOOK=15000,LAST=3;
function cover(stage,{title,back,lift}){
 stage.page({title,html:'<div class="rt rtCover"><button type="button" class="rtCup" data-act="lift" aria-label="'+esc(say(stage,'cup'))+'">'+cup()+'</button><h2>'+esc(say(stage,'cup'))+'</h2><p class="gameNote">'+esc(say(stage,'rules'))+'</p></div>',on:{back,lift(b){
  // It's gone at once. What flies off is only a picture of it, so nothing on the puzzle waits for it.
  const at=b.getBoundingClientRect(),off=b.querySelector('svg').cloneNode(true);off.classList.add('rtFly');Object.assign(off.style,{left:at.left+'px',top:at.top+'px',width:at.width+'px',height:at.height+'px'});
  lift();document.querySelector('#solo').append(off);off.addEventListener('animationend',()=>off.remove());setTimeout(()=>off.remove(),900)
 }}});
 document.querySelector('#solo .rtCup')?.focus({preventScroll:true})
}
function look(time,{here,say,go}){
 let last=0,timer=0;
 const step=()=>{clearTimeout(timer);if(!here())return stop();const left=LOOK-time.ms;if(left<=0){stop();time.skip(LOOK);return go()}const n=left<=LAST*1000?Math.ceil(left/1000):0;if(n!==last){last=n;say(n)}timer=setTimeout(step,Math.min(left,left>LAST*1000?left-LAST*1000:left%1000||1000))};
 const stop=()=>{clearTimeout(timer);document.removeEventListener('visibilitychange',step)};
 document.addEventListener('visibilitychange',step);step();return stop
}
// Shows or hides the turns that mix it. They're worked out the first time, if they have to be.
async function showTurns(stage,box,b,o){
 const t=k=>say(stage,k),panel=box.querySelector('.rtTurns'),list=panel.querySelector('ol');panel.hidden=!panel.hidden;b.textContent=t(panel.hidden?'reveal':'hide');b.setAttribute('aria-expanded',String(!panel.hidden));
 if(panel.hidden||list.children.length)return;list.textContent='…';const turns=await o.turns();
 // Without any it says so, and opening it again has another go.
 if(turns)list.innerHTML=turns.map(m=>'<li>'+esc(m)+'</li>').join('');else list.textContent=t('noTurns')
}
const turnsPanel=(stage,hold)=>'<button type="button" class="button" data-act="reveal" aria-expanded="false">'+esc(say(stage,'reveal'))+'</button><div class="panel rtTurns" hidden><p>'+esc(hold)+'</p><ol class="gameTurns"></ol></div>';
function open(stage,o){
 const t=(...a)=>say(stage,...a);
 const button=(act,label,first,more='')=>'<button type="button" class="'+(first?'pill':'button')+'" data-act="'+act+'"'+more+'>'+esc(label)+'</button>';
 let state='set',timer=0,frame=0,time=null,stoppedAt=0,awake=null,closed=false;
 stage.page({title:o.title,html:'<div class="rt" data-state="set"><div class="rtClock" role="timer"></div><div class="rtStage"><canvas width="760" height="760" role="img" aria-label="'+esc(o.pictureLabel||o.title)+'"></canvas>'+
  '</div><p class="rtSay" role="status"></p>'+
  '<div class="rtSet">'+turnsPanel(stage,o.hold)+
  button('start',t('start'),true)+(o.best?'<p class="gameNote">'+esc(t('best',clock(o.best)))+'</p>':'')+(o.onScreen?button('onScreen',t('onScreen')):'')+'</div>'+
  '<div class="rtDone" hidden>'+button('solved',t('solved'),true)+button('carry',t('carry'))+button('again',t(o.race?'end':'again'))+'</div></div>',
  on:{back(){if(state==='set'){close();o.back()}else if(state==='run')stop();else if(o.race)run();else reset()},reveal,start,onScreen(){close();o.onScreen()},solved(){if(state!=='done')return;const ms=stoppedAt;close();o.done(ms)},carry(){if(state==='done')run()},// A competition attempt isn't started again. It's over.
  again(){if(state==='done')o.race?(close(),o.back()):reset()}}});
 const box=document.querySelector('#solo .rt'),$=q=>box.querySelector(q);
 o.picture($('canvas'));
 const here=()=>!closed&&box.isConnected;
 const show=s=>{state=s;box.dataset.state=s;$('.rtSet').hidden=s!=='set';$('.rtDone').hidden=s!=='done';$('.rtClock').hidden=s==='set';$('.rtSay').textContent=s==='count'?t('ready'):s==='run'?t('tap'):s==='done'?t('question'):''};
 function reveal(b){showTurns(stage,box,b,o)}
 const face=s=>{$('.rtClock').textContent=s};
 async function stayOn(){try{const held=await navigator.wakeLock?.request('screen');if(held){if(here()&&state==='run')awake=held;else held.release().catch(()=>{})}}catch{}}
 const sleep=()=>{awake?.release().catch(()=>{});awake=null};
 const halt=()=>{clearTimeout(timer);cancelAnimationFrame(frame);timer=frame=0;sleep()};
 function reset(){halt();time=null;show('set')}
 function start(){
  if(state!=='set')return;
  show('count');window.scrollTo(0,0);let n=3;
  const next=()=>{if(!here())return;if(!n)return go();face(n--);stage.moveSound?.();timer=setTimeout(next,1000)};next()
 }
 function go(){time=watch();run()}
 function run(){halt();show('run');stayOn();const tick=()=>{if(!here()||state!=='run')return halt();face(tenths(time.ms));frame=requestAnimationFrame(tick)};tick()}
 function stop(){
  if(state!=='run')return;const ms=time.ms;
  // The finger that started it, or a knock just after, isn't a solve.
  if(ms<500)return;
  stoppedAt=ms;halt();show('done');face(clock(ms));stage.moveSound?.();
  // The same tap mustn't answer the question as well.
  const keys=[...box.querySelectorAll('.rtDone button')];for(const b of keys)b.disabled=true;timer=setTimeout(()=>{for(const b of keys)b.disabled=false;if(here())keys[0].focus({preventScroll:true})},450)
 }
 box.onpointerdown=e=>{if(state==='run'){e.preventDefault();stop()}else if(state==='count'){e.preventDefault();reset()}};
 const key=e=>{if(!here())return drop();if(state!=='run'&&state!=='count'||e.repeat||['Control','Shift','Alt','Meta','Tab'].includes(e.key))return;e.preventDefault();e.stopPropagation();if(state==='run')stop();else reset()};
 const seen=()=>{if(!here())return drop();if(document.hidden){if(state==='count')reset()}else if(state==='run')stayOn()};
 const drop=()=>{time?.close();window.removeEventListener('keydown',key,true);document.removeEventListener('visibilitychange',seen)};
 window.addEventListener('keydown',key,true);document.addEventListener('visibilitychange',seen);
 function close(){closed=true;halt();drop()}
 if(o.race){time=o.race;window.scrollTo(0,0);run()}else show('set');
 return {close}
}
root.CubeTimer=Object.freeze({open,clock,tenths,words,cup,cover,look,watch,showTurns,turnsPanel,LOOK})
})(globalThis);

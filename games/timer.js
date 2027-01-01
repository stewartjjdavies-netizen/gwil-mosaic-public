// Solving a real cube against the clock (#103). The cube on screen waits under a cup, mixed up and still. Holding the cup lifts it for a look.
// Start counts 3, 2, 1, the cup comes off, and a tap anywhere stops the clock. Every puzzle uses this one.
// CubeTimer.open(stage,{title,path,hold,picture(canvas),best,back,onScreen,done(ms)}) draws the page. `path` is the turns that mix the cube.
(root=>{
'use strict';
const languages=['en','cy','es','zh','ja'];
// Welsh, Spanish, Simplified Chinese and Japanese haven't been checked by a speaker.
const words={
 cup:'Hold the cup to lift it|Dal y cwpan i’w godi|Mantén pulsado el vaso para levantarlo|按住杯子即可掀起|カップを長押しすると持ち上がる',
 peek:'Hold the cup to see what you’re making. Let go and it comes back down.|Dal y cwpan i weld beth rwyt ti’n ei wneud. Gollynga ac fe ddaw yn ôl i lawr.|Mantén pulsado el vaso para ver cómo debe quedar. Al soltarlo, vuelve a bajar.|按住杯子查看目标魔方，松开后杯子会落下。|カップを長押しすると完成形が見えます。離すと元に戻ります。',
 reveal:'Reveal scramble|Dangos y cymysgu|Mostrar la mezcla|显示打乱步骤|スクランブルを見る',hide:'Hide scramble|Cuddio’r cymysgu|Ocultar la mezcla|隐藏打乱步骤|スクランブルを隠す',
 start:'Start timer|Dechrau’r cloc|Iniciar el cronómetro|开始计时|タイマーをスタート',onScreen:'Solve it on screen|Ei ddatrys ar y sgrin|Resolverlo en pantalla|在屏幕上还原|画面で解く',
 ready:'Cube in hand! Tap to cancel.|Ciwb yn dy law! Tapia i ganslo.|¡Cubo en mano! Toca para cancelar.|拿好魔方！点按可取消。|キューブを手に！タップで中止。',
 tap:'Tap anywhere to stop|Tapia unrhyw le i stopio|Toca en cualquier sitio para parar|点按任意位置停止|どこでもタップで停止',
 solved:'Solved!|Wedi’i ddatrys!|¡Resuelto!|已还原！|解けた！',carry:'Not yet, carry on|Ddim eto, cario ’mlaen|Todavía no, seguir|还没有，继续|まだ。続ける',
 again:'Start again|Dechrau eto|Empezar de nuevo|重新开始|最初から',best:'Your best: {0}|Dy orau: {0}|Tu mejor tiempo: {0}|你的最佳：{0}|自己ベスト：{0}',
 question:'Is your cube solved?|Ydy dy giwb wedi’i ddatrys?|¿Está resuelto tu cubo?|你的魔方还原了吗？|キューブは解けましたか？'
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
const cup=()=>'<svg viewBox="0 0 240 240" aria-hidden="true"><defs><clipPath id="rtCup"><path d="M49 8H191Q201 8 202 18L219 216H21L38 18Q39 8 49 8Z"/></clipPath></defs>'+
 '<path d="M49 8H191Q201 8 202 18L219 216H21L38 18Q39 8 49 8Z" fill="#f3f6fb"/><g clip-path="url(#rtCup)">'+
 [[78,46,20,0,-12],[138,38,17,2,14],[190,56,15,1,-10],[118,92,23,3,4],[58,104,16,1,20],[178,104,18,4,-16],[88,154,21,2,-8],[150,156,22,0,12],[40,164,16,4,-18],[204,162,15,1,10],[120,202,17,3,-6],[68,208,15,0,16],[184,208,16,2,-12]].map(a=>little(...a)).join('')+
 '<path d="M172 0H240V230H186Z" fill="#191b20" opacity=".06"/></g><path d="M49 8H191Q201 8 202 18L219 216H21L38 18Q39 8 49 8Z" fill="none" stroke="#191b20" stroke-width="5" stroke-linejoin="round"/>'+
 '<rect x="15" y="208" width="210" height="25" rx="12.5" fill="#fff" stroke="#191b20" stroke-width="5"/></svg>';
function open(stage,o){
 const t=(k,...a)=>words[k].split('|')[Math.max(0,languages.indexOf(stage.lang))].replace(/\{(\d)\}/g,(_,i)=>a[i]);
 const button=(act,label,first,more='')=>'<button type="button" class="'+(first?'pill':'button')+'" data-act="'+act+'"'+more+'>'+esc(label)+'</button>';
 let state='set',timer=0,frame=0,t0=null,stoppedAt=0,away=false,awake=null,closed=false;
 stage.page({title:o.title,html:'<div class="rt" data-state="set"><div class="rtClock" role="timer"></div><div class="rtStage"><canvas width="760" height="760" role="img" aria-label="'+esc(o.pictureLabel||o.title)+'"></canvas>'+
  '<div class="rtCup" role="button" tabindex="0" aria-pressed="false" aria-label="'+esc(t('cup'))+'">'+cup()+'</div></div><p class="rtSay" role="status"></p>'+
  '<div class="rtSet"><p class="gameNote">'+esc(t('peek'))+'</p>'+button('reveal',t('reveal'),false,' aria-expanded="false"')+'<div class="panel rtTurns" hidden><p>'+esc(o.hold)+'</p><ol class="gameTurns">'+o.path.map(m=>'<li>'+esc(m)+'</li>').join('')+'</ol></div>'+
  button('start',t('start'),true)+(o.best?'<p class="gameNote">'+esc(t('best',clock(o.best)))+'</p>':'')+(o.onScreen?button('onScreen',t('onScreen')):'')+'</div>'+
  '<div class="rtDone" hidden>'+button('solved',t('solved'),true)+button('carry',t('carry'))+button('again',t('again'))+'</div></div>',
  on:{back(){if(state==='set'){close();o.back()}else if(state==='run')stop();else reset()},reveal,start,onScreen(){close();o.onScreen()},solved(){if(state!=='done')return;const ms=stoppedAt;close();o.done(ms)},carry(){if(state==='done')run()},again(){if(state==='done')reset()}}});
 const box=document.querySelector('#solo .rt'),$=q=>box.querySelector(q),lid=$('.rtCup');
 o.picture($('canvas'));
 const here=()=>!closed&&box.isConnected;
 const show=s=>{state=s;box.dataset.state=s;$('.rtSet').hidden=s!=='set';$('.rtDone').hidden=s!=='done';$('.rtClock').hidden=s==='set';$('.rtSay').textContent=s==='count'?t('ready'):s==='run'?t('tap'):s==='done'?t('question'):'';lift(false)};
 // Lifted only for as long as it's held.
 let held=null;
 function lift(up){if(!up)held=null;lid.classList.toggle('up',up);lid.setAttribute('aria-pressed',String(up))}
 lid.onpointerdown=e=>{if(state!=='set'||e.button)return;e.preventDefault();if(held!==null)return;held=e.pointerId;lid.focus({preventScroll:true});try{lid.setPointerCapture(e.pointerId)}catch{}lift(true)};
 // Only the finger that lifted it can put it down. Another one on the cup makes no difference.
 for(const k of ['onpointerup','onpointercancel','onlostpointercapture'])lid[k]=e=>{if(e.pointerId===held)lift(false)};
 lid.onblur=()=>lift(false);
 lid.oncontextmenu=e=>e.preventDefault();
 lid.onkeydown=e=>{if(state==='set'&&(e.key===' '||e.key==='Enter')){e.preventDefault();e.stopPropagation();lift(true)}};lid.onkeyup=()=>lift(false);
 function reveal(b){const list=$('.rtTurns');list.hidden=!list.hidden;b.textContent=t(list.hidden?'reveal':'hide');b.setAttribute('aria-expanded',String(!list.hidden))}
 const face=s=>{$('.rtClock').textContent=s};
 // The clock keeps going if the phone goes to sleep. `performance` can stop while it does, so the time of day is used for that.
 const now=()=>({p:performance.now(),d:Date.now()}),since=()=>{const n=now(),p=n.p-t0.p,d=n.d-t0.d;return Math.max(0,Math.round(away&&d>p?d:p))};
 async function stayOn(){try{const held=await navigator.wakeLock?.request('screen');if(held){if(here()&&state==='run')awake=held;else held.release().catch(()=>{})}}catch{}}
 const sleep=()=>{awake?.release().catch(()=>{});awake=null};
 const halt=()=>{clearTimeout(timer);cancelAnimationFrame(frame);timer=frame=0;sleep()};
 function reset(){halt();t0=null;away=false;lid.classList.remove('off');show('set')}
 function start(){
  if(state!=='set')return;
  show('count');window.scrollTo(0,0);let n=3;
  const next=()=>{if(!here())return;if(!n)return go();face(n--);stage.moveSound?.();timer=setTimeout(next,1000)};next()
 }
 function go(){t0=now();away=false;lid.classList.add('off');run()}
 function run(){halt();show('run');stayOn();const tick=()=>{if(!here()||state!=='run')return halt();face(tenths(since()));frame=requestAnimationFrame(tick)};tick()}
 function stop(){
  if(state!=='run')return;const ms=since();
  // The finger that started it, or a knock just after, isn't a solve.
  if(ms<500)return;
  stoppedAt=ms;halt();show('done');face(clock(ms));stage.moveSound?.();
  // The same tap mustn't answer the question as well.
  const keys=[...box.querySelectorAll('.rtDone button')];for(const b of keys)b.disabled=true;timer=setTimeout(()=>{for(const b of keys)b.disabled=false;if(here())keys[0].focus({preventScroll:true})},450)
 }
 box.onpointerdown=e=>{if(state==='run'){e.preventDefault();stop()}else if(state==='count'){e.preventDefault();reset()}};
 const key=e=>{if(!here())return drop();if(state!=='run'&&state!=='count'||e.repeat||['Control','Shift','Alt','Meta','Tab'].includes(e.key))return;e.preventDefault();e.stopPropagation();if(state==='run')stop();else reset()};
 const seen=()=>{if(!here())return drop();lift(false);if(document.hidden){away=true;if(state==='count')reset()}else if(state==='run')stayOn()};
 const drop=()=>{window.removeEventListener('keydown',key,true);document.removeEventListener('visibilitychange',seen)};
 window.addEventListener('keydown',key,true);document.addEventListener('visibilitychange',seen);
 function close(){closed=true;halt();drop()}
 show('set');return {close}
}
root.CubeTimer=Object.freeze({open,clock,words,cup})
})(globalThis);

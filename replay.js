'use strict';
/* A solve, turn by turn, in the time it really took. My Stats shows them with SolveReplay.mount. Nothing here is kept or changed.
   plan(turns,ms) says when each turn is. turns is [turn, ms since it began], as solve-log.js has them. One that's been typed in has no times, so its turns are a step apart. */
(root=>{
const languages=['en','cy','es','zh','ja'];
// Welsh, Spanish, Simplified Chinese and Japanese haven't been checked by a speaker.
const words={
 again:'Watch it again|Gwylia eto|Verlo otra vez|再看一遍|もう一度見る',best:'Your best|Dy orau|Tu mejor|你的最佳|あなたのベスト',last:'Your last|Dy ddiwethaf|Tu última|你的上一次|前回',
 real:'To watch a real solve again, add your solution to it in My Times.|I wylio datrysiad go iawn eto, ychwanega dy ateb ato yn Fy Amseroedd.|Para volver a ver una resolución real, añade tu solución en Mis tiempos.|想重看实体魔方的还原，请在“我的成绩”中添加你的解法。|本物で解いた記録を見るには、マイタイムで手順を追加しましょう。',
 of:'of {0} · turn {1} of {2}|o {0} · tro {1} o {2}|de {0} · giro {1} de {2}|共 {0} · 第 {1}/{2} 步|/ {0} · {1}/{2}手',
 lines:'Each line is a turn. The gaps are where you stopped to think.|Tro yw pob llinell. Y bylchau yw lle gwnest ti oedi i feddwl.|Cada línea es un giro. Los huecos son donde te paraste a pensar.|每条线是一步，空白处是你停下来思考的时候。|線は1手ごと。すき間は考えていたところです。',
 even:'The turns are shown at an even pace.|Mae’r troadau’n cael eu dangos ar gyflymder cyson.|Los giros se muestran a un ritmo constante.|各步以均匀的速度播放。|手順は一定の速さで表示しています。',
 play:'Play|Chwarae|Reproducir|播放|再生',pause:'Pause|Oedi|Pausa|暂停|一時停止',was:'As it was|Fel yr oedd|Como fue|原速|そのまま',fast:'4× quicker|4× yn gynt|4× más rápido|4 倍速|4倍速',
 where:'Where you are in the solve|Ble wyt ti yn y datrysiad|Punto de la resolución|还原进度|再生位置',see:'Drag the cube to look round it.|Llusga’r ciwb i edrych o’i gwmpas.|Arrastra el cubo para verlo por todos lados.|拖动魔方可以环视。|キューブをドラッグすると回りを見られます。',
 seePyra:'Drag the Pyraminx to look round it.|Llusga’r Pyraminx i edrych o’i gwmpas.|Arrastra el Pyraminx para verlo por todos lados.|拖动金字塔魔方可以环视。|ピラミンクスをドラッグすると回りを見られます。'
};
const say=(language='en')=>{const at=Math.max(0,languages.indexOf(language.slice(0,2)));return (k,...a)=>words[k].split('|')[at].replace(/\{(\d)\}/g,(_,i)=>a[i])};
// Each turn has finished by the time it was made, and is never longer than this. Two made close together share what there is.
const long=210;
const plan=(turns,ms)=>{
 const even=!turns.some(([,at])=>at>0),end=Math.max(ms,even?0:turns.at(-1)[1]);let before=0;
 return {end,even,steps:turns.map(([move,at],i)=>{const to=even?end*(i+1)/turns.length:at,step={move,from:Math.max(before,to-long),to};before=to;return step})}
};
// Where it's got to: how many turns have been finished, and how far through the next one is.
const at=({steps},ms)=>{let low=0,high=steps.length;while(low<high){const mid=low+high>>1;if(steps[mid].to<=ms)low=mid+1;else high=mid}const s=steps[low];return {done:low,part:s&&ms>s.from?(ms-s.from)/(s.to-s.from):0}};
// The puzzle before each turn and after the last. Null unless those turns solve it, so one that doesn't add up is never shown.
const film=({solved,replay,done},scramble,turns,ms)=>{
 if(!scramble||!turns?.length||!(ms>0))return null;
 try{const states=[replay(solved,scramble.split(' '))];for(const [m] of turns)states.push(replay(states.at(-1),[m]));return done(states.at(-1))?{states,...plan(turns,ms)}:null}catch{return null}
};
// The one to race: the quickest of theirs on a real cube or on screen, {r,ms,film}, or null. `ms` has any +2 on it. Either of those only counts if its turns are known, as in My Stats,
// so that nothing but their best is called that.
const quickest=async({rules,log,puzzle})=>{
 const found=[];
 for(const way of ['real','screen']){
  let top=null,before;
  for(;;){const got=await log.latest(puzzle,way,1000,before);for(const r of got){const ms=r.penalty==='dnf'||!(r.ms>0)||r.helped||r.counted===false?Infinity:r.ms+(r.penalty==='plus2'?2000:0);if(ms<Infinity&&(!top||ms<top.ms||ms===top.ms&&r.at<top.r.at))top={r,ms}}if(got.length<1000)break;before={at:got.at(-1).at,id:got.at(-1).id}}
  const f=top&&film(rules,top.r.scramble,await log.turnsOf(top.r),top.r.ms);if(f)found.push({...top,film:f})
 }
 return found.sort((a,b)=>a.ms-b.ms)[0]||null
};
const style=`
.again{display:grid;grid-template-columns:1fr 1fr;gap:10px}.again button{position:relative;display:block;background:#eaf5ff;border-radius:16px;padding:10px 8px 12px;text-align:center;color:#15181b;min-height:0}.again button>canvas{width:96px;height:96px;display:block;margin:0 auto 4px}.again small{display:block;font-size:14px;font-weight:400;color:#545961}.again .whichOne{flex-direction:column;gap:4px;margin-top:6px;color:#545961;font-weight:400;font-size:13.5px;line-height:1.25}.again b{display:block;font-size:23px;letter-spacing:-.04em;line-height:1.15}
.again i{position:absolute;right:9px;top:9px;width:34px;height:34px;border-radius:50%;background:#191b20;color:#fff;display:grid;place-items:center}.again svg,.film .go svg{fill:currentColor;display:block}
.film{justify-items:center;text-align:center}.film>canvas{width:min(100%,310px);aspect-ratio:1;touch-action:none;cursor:grab}.film .now{font-size:44px;font-weight:700;letter-spacing:-.05em;line-height:1;font-variant-numeric:tabular-nums}.film p{font-size:14px}
.film input{appearance:none;-webkit-appearance:none;display:block;width:100%;height:44px;min-height:0;padding:0;border:0;margin:0;background:none;position:relative;cursor:pointer}.film .track{position:relative;width:100%}.film .track svg{position:absolute;left:0;top:8px;width:100%;height:28px;border-radius:7px;background:#eaf5ff}.film .track rect{fill:#1f7fd1}
.film input::-webkit-slider-thumb{-webkit-appearance:none;width:5px;height:40px;border-radius:3px;background:#15181b;box-shadow:0 0 0 2px #fff}.film input::-moz-range-thumb{width:5px;height:40px;border:0;border-radius:3px;background:#15181b;box-shadow:0 0 0 2px #fff}
.film .run{display:flex;gap:12px;align-items:center;width:100%}.film .go{flex:none;width:54px;height:54px;min-height:0;padding:0;border-radius:50%;background:#191b20;color:#fff;display:grid;place-items:center}.film .trio{flex:1}
`;
const shape=(d,size)=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg'),p=document.createElementNS(s.namespaceURI,'path');for(const [k,v] of Object.entries({viewBox:'0 0 24 24',width:size,height:size,'aria-hidden':'true'}))s.setAttribute(k,v);p.setAttribute('d',d);s.append(p);return s},playing='M6 5h4.5v14H6zM13.5 5H18v14h-4.5z',stopped='M8 5v14l11-7z';
// Puts one on a page that has library.js's look. {film,name,title,puzzle,language,clock,draw(canvas,cube,move,part,view)}. It starts by itself, unless they've asked for less movement.
function mount(host,{film:f,name,title,puzzle,language,clock,draw,calm=root.matchMedia?.('(prefers-reduced-motion: reduce)').matches}){
 const t=say(language),el=(tag,props={},...kids)=>{const n=document.createElement(tag);for(const [k,v] of Object.entries(props))if(k in n)n[k]=v;else n.setAttribute(k,v);n.append(...kids.filter(Boolean));return n};
 let now=0,rate=1,on=false,frame=0,then=0,closed=false,drag=null,shown='';const view={yaw:.54,pitch:.42};
 const canvas=el('canvas',{width:620,height:620,role:'img','aria-label':name}),time=el('div',{className:'now'}),note=el('p'),go=el('button',{type:'button',className:'go','data-action':'go',onclick:()=>on?stop():start()});
 const slide=el('input',{type:'range',min:0,max:Math.ceil(f.end),step:10,value:0,'aria-label':t('where'),oninput:()=>{now=Math.min(f.end,+slide.value);then=0;paint()}});
 let track=null;
 if(!f.even){
  const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 1000 10');s.setAttribute('preserveAspectRatio','none');s.setAttribute('aria-hidden','true');
  for(const {to} of f.steps){const r=document.createElementNS(s.namespaceURI,'rect');for(const [k,v] of Object.entries({x:(to/f.end*995).toFixed(1),y:0,width:5,height:10}))r.setAttribute(k,v);s.append(r)}
  track=el('div',{className:'track'},s,slide)
 }
 const paces=el('div',{className:'trio',role:'group'});for(const [k,n] of [['was',1],['fast',4]]){const b=el('button',{type:'button',textContent:t(k),'data-action':'pace-'+n,onclick:()=>{rate=n;for(const o of paces.children)o.setAttribute('aria-pressed',String(o===b))}});b.setAttribute('aria-pressed',String(n===1));paces.append(b)}
 host.replaceChildren(el('section',{className:'panel film'},title||el('p',{textContent:name}),canvas,time,note,track,el('p',{textContent:t(f.even?'even':'lines')}),el('div',{className:'run'},go,paces),el('p',{textContent:t(puzzle==='pyraminx'?'seePyra':'see')})));
 const icon=()=>{go.replaceChildren(shape(on?playing:stopped,25));go.setAttribute('aria-label',t(on?'pause':'play'))};
 function paint(){
  const {done,part}=at(f,now),turn=f.steps[done],key=[done,part,view.yaw,view.pitch].join();
  if(key!==shown){shown=key;draw(canvas,f.states[done],part?turn.move:'',part,view)}
  time.textContent=clock(now);note.textContent=t('of',clock(f.end),done,f.steps.length);slide.value=now;slide.setAttribute('aria-valuetext',clock(now)+' '+note.textContent)
 }
 const step=at=>{if(closed||!on)return;if(!canvas.isConnected)return close();if(then)now=Math.min(f.end,now+(at-then)*rate);then=at;paint();if(now>=f.end)return stop();frame=requestAnimationFrame(step)};
 function start(){if(closed||on)return;if(now>=f.end)now=0;on=true;then=0;icon();frame=requestAnimationFrame(step)}
 function stop(){on=false;cancelAnimationFrame(frame);icon()}
 // Nothing's missed while the phone's away.
 const away=()=>{if(document.hidden)stop()};document.addEventListener('visibilitychange',away);
 canvas.addEventListener('pointerdown',e=>{drag={id:e.pointerId,x:e.clientX,y:e.clientY,...view};try{canvas.setPointerCapture(e.pointerId)}catch{}});
 canvas.addEventListener('pointermove',e=>{if(drag?.id!==e.pointerId)return;view.yaw=drag.yaw-(e.clientX-drag.x)*.011;view.pitch=Math.max(-1.1,Math.min(1.1,drag.pitch+(e.clientY-drag.y)*.011));paint()});
 for(const k of ['pointerup','pointercancel'])canvas.addEventListener(k,e=>{if(drag?.id===e.pointerId)drag=null});
 function close(){closed=true;on=false;cancelAnimationFrame(frame);document.removeEventListener('visibilitychange',away)}
 icon();paint();if(!calm)start();
 return {close,start,stop,get now(){return now},get playing(){return on}}
}
root.SolveReplay=Object.freeze({plan,at,film,quickest,mount,say,style,shape,stopped,words})
})(globalThis);

// Single cube. Bank indices are stable identifiers used in local backups.
(()=>{
const bank = [["WGGWGGWGG",["L"]],
["RRRGGGGGG",["U"]],
["BGGBGGBGG",["L2"]],
["OOOGGGGGG",["U'"]],
["BBBGGGGGG",["U2"]],
["GGGGGGRRR",["D'"]],
["GGBGGBGGB",["R2"]],
["GGGGGGBBB",["D2"]],
["GGYGGYGGY",["R"]],
["GGWGGWGGW",["R'"]],
["YGGYGGYGG",["L'"]],
["GGGGGGOOO",["D"]],
["RRRGGGOOO",["U","D"]],
["WGBWGBWGB",["R2","L"]],
["WGGWGGRRR",["L","D'"]],
["GGGGGGYRR",["F'","D'"]],
["BGGBGGOOO",["L2","D"]],
["GGGGGBBBB",["D2","R2"]],
["RRYGGYGGY",["U","R"]],
["GGBGGBGBB",["R2","D2"]],
["OOOGGGBBB",["U'","D2"]],
["RROGGGGGG",["B2","U"]],
["WGGWGGOGG",["F","L"]],
["RRRBGGBGG",["L2","U"]],
["BBYGGYGGY",["U2","R"]],
["GGWGGWYBB",["R'","D2"]],
["YGGWGGWGG",["B2","L"]],
["WBBGGYGGY",["R","U2"]],
["BOOBGGRGG",["U'","L2"]],
["BBBGGGBBB",["U2","D2"]],
["BBBGGBGGG",["U2","R2"]],
["OOYGGGGGG",["F","U'"]],
["GGYGGYWBB",["R","D2"]],
["WGGWGGWRR",["D'","L"]],
["OOOYGGOGG",["B","L'","U'"]],
["BGGBGGOOY",["B'","L2","D"]],
["YGWYGWRGW",["R'","B'","L'"]],
["WGRWGBWOB",["D","R2","L"]],
["GGWGGBGGB",["R","B'","R2"]],
["BBGGGGGGG",["R2","F'","R2"]],
["OGYBGYBRR",["R","D'","L2"]],
["OOOGGYBBY",["D2","R","U'"]],
["RYYGGGGGG",["F","R","F'"]],
["GGGGGGRYY",["L'","F'","L"]],
["BBGBGGRRR",["L2","U2","D'"]],
["YOOYGBYGB",["R2","U'","L'"]],
["BBBGGGWWW",["R2","L","F'"]],
["GGRGGWOOW",["R","D","R2"]],
["YOYGGGGGG",["F","B'","U'"]],
["YGYYGYYGO",["L'","B","R"]],
["OGGWGGYGG",["F2","B'","L"]],
["YGOYGBRRB",["L'","D'","R2"]],
["GGWGGOGGO",["F'","D","F'"]],
["RRWGGWOOW",["U","D","R'"]],
["YBBGGGWWW",["R'","F","U2"]],
["OGGOGGOOW",["U'","F'","D"]],
["WBBWGGGGY",["U2","D2","L","D2"]],
["BBRYGBOOY",["L'","U2","D","R2"]],
["GRRWGBYGB",["R2","L'","U","L"]],
["GOWGGGRGG",["L2","F","U'","L2"]],
["WOWWGRWGR",["D'","F'","U'","L"]],
["GGOGGWGOO",["B'","R'","B'","D"]],
["RGGOGGBBY",["B2","D","F","D"]],
["BWWBGGWGG",["R'","U2","F'","L2"]],
["GGRGGBWOY",["R'","B","D","R2"]],
["GOOGGYOOY",["D","R","B","U'"]],
["WBBBGGGRR",["F'","U2","D'","L2"]],
["WBWBGWGBB",["U2","R'","D2","L2"]],
["BBWGGWWOO",["U2","R'","B","D"]],
["ORWBGWORR",["U","R'","D'","L2"]],
["OWWYGGYBW",["R'","F'","L'","D2"]],
["BGYBGYGGW",["R","D2","L'","D2"]],
["RROGGGWBG",["R","D2","R'","U"]],
["WGBWGYWRY",["R","D'","R","L"]],
["BBBBGGWWW",["L2","D2","R","F"]],
["GOOOGGOGG",["B'","U'","B","L"]],
["WGBWGYRRG",["R","L","D'","R"]],
["GGWGGYRBB",["F2","B","R","D2"]],
["BBBYGBOOB",["R","D2","U'","L'","F2"]],
["GGOGGBYGG",["L'","D'","F'","R2","D"]],
["YROBGOBGY",["D2","F","L2","U'","R'"]],
["GGOGGYGBB",["F'","R2","D","R'","D"]],
["GGYGGRBBO",["F2","B","L2","D'","F'"]],
["WGGYGGRBR",["F","B2","L","D2","L'"]],
["YYBOGGRRW",["B'","U'","L","D'","U'"]],
["WBGRGGRGG",["R2","B'","U","D2","F'"]],
["YOGGGBYYR",["R'","B'","D2","U'","R2"]],
["GRRYGGBBY",["F2","U","L'","D2","U'"]],
["YROGGGBRO",["L'","F'","B2","U","D'"]],
["RGYOGBOYY",["L","D2","L'","U'","F'"]],
["ROOGGBWOY",["B","U2","F","D","U"]],
["BRGBGOBGO",["B'","U","B'","R'","L2"]],
["RWORGGGGG",["B'","L","B","D'","F"]],
["RRYGGBGOO",["R'","B'","U","R2","D"]],
["BRRGGWWWW",["U","F","R'","D'","U"]],
["RGGRGRYOO",["U","B2","D'","F'","D'"]],
["WBWYGYGRR",["D","R","L'","U2","D'"]],
["OOOGGBOBR",["R2","U'","D'","B","D2"]],
["RRGGGGOOY",["F","R'","U","R","D"]],
["YWWYGGRRO",["L","B","D2","F","D"]]];
const sides='RLUDFB', colours='ROWYGB', paint=['#ed4147','#ff912c','#fff','#ffe03e','#11ba78','#1888ed'];
// Permute all stickers, including hidden faces, for each physical quarter turn.
const points=[];
for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)for(let z=-2;z<=2;z++){
 const p=[x,y,z];if(p.filter(n=>Math.abs(n)===2).length===1)points.push(p)
}
const solved=points.map(p=>colours[2*p.findIndex(n=>Math.abs(n)===2)+Number(p.includes(-2))]);
const front=points.map((p,i)=>i).filter(i=>points[i][2]===2).sort((i,j)=>points[j][1]-points[i][1]||points[i][0]-points[j][0]);
const face=state=>front.map(i=>state[i]).join('');
function turn(state,move){
 const f=sides.indexOf(move[0]), axis=f>>1, sign=f%2?-1:1;
 for(let k=move.endsWith('2')?2:move.endsWith("'")?3:1;k;k--){
  const next=state.slice();
  points.forEach((p,i)=>{
   if(p[axis]*sign<1)return;
   const q=p.slice(),a=(axis+1)%3,b=(axis+2)%3;
   q[a]=sign*p[b];q[b]=-sign*p[a];
   next[points.findIndex(r=>r.every((v,j)=>v===q[j]))]=state[i]
  });
  state=next
 }
 return state
}
const strings=`
1 Cube|1 Ciwb|1 个魔方|1個|1 cubo
Single Cube|Un ciwb|单个魔方|キューブ1個|Un cubo
Match the face|Copïa’r wyneb|拼出图案|見本に合わせる|Copia la cara
Beat the clock|Ras yn erbyn y cloc|计时挑战|タイムアタック|Contrarreloj
Fewest moves|Lleiaf o symudiadau|最少步数|最少手数|Menos giros
Daily challenge|Her ddyddiol|每日挑战|今日のチャレンジ|Reto diario
Free play|Chwarae rhydd|自由创作|自由に遊ぶ|Juego libre
Start solved. Green facing you, white on top, red on the right. Match only the front.|Dechreua gyda’r ciwb wedi’i ddatrys. Gwyrdd tuag atat, gwyn ar y top, coch ar y dde. Copïa’r blaen yn unig.|从还原的魔方开始。绿面朝前，白面朝上，红面朝右。只需拼出正面。|そろった状態で緑を手前、白を上、赤を右に。正面だけを合わせよう。|Empieza con el cubo resuelto. Verde al frente, blanco arriba y rojo a la derecha. Copia solo la cara frontal.
Minimum turns|Lleiafswm troadau|最少转动次数|最少手数|Giros mínimos
Target face|Nod|目标|見本|Objetivo
Your cube|Dy giwb|你的魔方|自分のキューブ|Tu cubo
This also controls sharing daily results.|Mae hyn hefyd yn rheoli rhannu canlyniadau’r her ddyddiol.|此设置也控制每日挑战成绩的分享。|毎日の結果の共有にもこの設定が適用されます。|Esto también controla el uso compartido de los resultados diarios.
Finish time|Amser gorffen|完成用时|クリアタイム|Tiempo final
Share result|Rhannu’r canlyniad|分享成绩|結果を共有|Compartir resultado
Save the picture and attach it in your messaging app.|Cadwa’r llun a’i atodi yn dy ap negeseuon.|保存图片并在消息应用中发送。|画像を保存してメッセージアプリに添付しよう。|Guarda la imagen y adjúntala en tu aplicación de mensajes.
I matched it!|Wedi llwyddo!|拼好了！|できた！|¡Lo conseguí!
Show solution|Dangos yr ateb|显示解法|解き方を見る|Ver solución
Look straight at each side to read the arrow. A half turn counts as one.|Edrycha’n syth ar bob ochr i ddarllen y saeth. Mae hanner tro yn cyfrif fel un.|正对要转动的面看箭头。转半圈算一步。|回す面を正面から見て矢印に従おう。半回転も1手。|Mira de frente la cara que giras para seguir la flecha. Media vuelta cuenta como un giro.
Right|De|右|右|Derecha
Left|Chwith|左|左|Izquierda
Top|Brig|上|上|Arriba
Bottom|Gwaelod|下|下|Abajo
Front|Blaen|前|前|Frente
Back face|Cefn|后|奥|Atrás
Clockwise|Clocwedd|顺时针|時計回り|Horario
Anticlockwise|Gwrthglocwedd|逆时针|反時計回り|Antihorario
Half turn|Hanner tro|半圈|半回転|Media vuelta
Choose a turn, then tap a side.|Dewisa dro, yna tapia ochr.|先选方向，再点一个面。|回し方を選んでから面をタップ。|Elige el giro y toca una cara.
Turns|Troadau|步数|手数|Giros
Best time|Amser gorau|最佳时间|ベストタイム|Mejor tiempo
Best moves|Lleiaf o droadau|最佳步数|最少記録|Mejor marca
Try again|Rho gynnig arall|再试一次|もう一度|Reintentar
Choose a colour, then tap a square.|Dewisa liw, yna tapia sgwâr.|选择颜色，再点方格。|色を選んでマスをタップ。|Elige un color y toca una casilla.
Practice only|Ymarfer yn unig|仅练习|練習のみ|Solo práctica
Matched!|Llwyddiant!|成功！|できた！|¡Conseguido!
Clear records|Clirio cofnodion|清除记录|記録を消す|Borrar marcas
Clear records?|Clirio cofnodion?|清除记录吗？|記録を消しますか？|¿Borrar marcas?
End attempt?|Gorffen yr ymgais?|结束挑战？|終了しますか？|¿Terminar el intento?
Challenges completed|Wedi cwblhau|已完成|クリア済み|Completado
`.trim().split('\n').map(s=>s.split('|'));
for(const [key,...values] of strings)[welsh,dictionaries['zh-Hans'],dictionaries.ja,dictionaries.es].forEach((d,i)=>d[key]??=values[i]);
translateNode($('soloLaunch'));
const dailyNotice=document.createElement('p');
dailyNotice.textContent='This also controls sharing daily results.';
$('adultInfo').after(dailyNotice);
const key='studio3.single.v1',empty=()=>({records:{},drawing:'GGGGGGGGG'});
function validate(data){
 if(!data||!data.records||Array.isArray(data.records)||typeof data.records!=='object'||!/^[ROWYGB]{9}$/.test(data.drawing)||typeof data.drawing!=='string')throw Error();
 for(const [i,r] of Object.entries(data.records)){
  if(!/^(0|[1-9]\d?)$/.test(i)||!r||typeof r!=='object'||Array.isArray(r))throw Error();
  for(const [k,v] of Object.entries(r))if(!['ms','moves'].includes(k)||!Number.isSafeInteger(v)||v<(k==='moves'?bank[i][1].length:1))throw Error()
 }
 return data
}
let data=empty();
try{data=validate(JSON.parse(localStorage.getItem(key)))}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(data))}catch{alert(tr('Time not saved. Check storage.'))}}
function record(i,values){
 const old=data.records[i]??={};
 for(const k of ['ms','moves'])if(values[k])old[k]=Math.min(old[k]||Infinity,values[k])
}
window.single={backup:()=>data,validate,restore(b){
 for(const [i,r] of Object.entries(validate(b).records))record(i,r);
 if(data.drawing==='GGGGGGGGG')data.drawing=b.drawing;
 save()
}};
const style=document.createElement('style');
style.textContent=`
#soloLaunch{background:white;border:2px solid #365787;line-height:1.1}
#solo{width:min(94vw,540px);max-width:96vw;max-height:95dvh;padding:clamp(10px,3vw,20px);text-align:center;background:#f6faff;overscroll-behavior:contain}
#solo::backdrop{background:#112749dc}
#solo h2{font-size:clamp(18px,4vw,24px);margin:0}
#solo p{margin:7px auto;max-width:405px}
#solo button{padding:6px;line-height:1.18;gap:5px;overflow-wrap:anywhere;min-width:0}
#solo .bar{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:15px}
#solo .bar button{flex:none;width:44px;font-size:22px}
#solo .slots{display:grid;grid-template-columns:repeat(var(--n,2),minmax(0,1fr));gap:10px;margin:12px 0 6px}
#solo .mode{min-height:94px;flex-direction:column;background:#e2efff;font-size:16px}
#solo .mode:first-child{grid-column:1/-1;background:#ffdf47}
#solo .mode strong{font-size:30px}
#solo .tier{border-color:var(--ink);box-shadow:0 3px var(--ink);background:var(--tint);justify-content:space-between;min-height:57px;padding:8px 12px}
#solo .tier b{color:var(--ink)}
#solo .face{background:#172947;border-radius:9%;display:grid;grid-template-columns:repeat(3,1fr);gap:3%;padding:3%;width:min(100%,245px,32vh);aspect-ratio:1;margin:6px auto}
#solo .face>*{display:block;background:var(--tile);border-radius:14%;border:0;box-shadow:none;min-height:0}
#solo .mini{flex-direction:column;font-size:13px}
#solo .mini .face{width:100%;margin:0}
#solo .pill{display:inline-block;padding:6px 12px;border-radius:14px;background:var(--tint,#deeeff);font-size:14px}
#solo .clock{font-size:30px;font-weight:bold;font-variant-numeric:tabular-nums}
#solo .picked,#solo .action{background:#ffdf47}
#solo .action{width:100%;min-height:54px;font-size:18px;margin:10px 0}
#solo .dot{display:inline-block;width:17px;height:17px;border-radius:50%;border:2px solid;flex:none;background:var(--tile)}
#solo .swatch{background:var(--tile)}
#solo .swatch[aria-pressed=true]{outline:3px solid;outline-offset:2px}
#solo .step{display:flex;gap:8px;align-items:center;padding:6px;margin:4px auto;width:min(100%,270px);background:white;border-radius:10px}
#solo .step b{margin-left:auto}
#solo .end{margin:24px 0 4px auto}
#solo .edit{width:min(100%,245px);padding:6px;gap:6px}
#solo .side{flex-direction:column;font-size:14px}
@media(max-width:410px){#solo .slots{gap:7px}#solo .mini{font-size:12px;padding:4px}#solo .swatch{min-height:42px}}
`;
document.head.append(style);
const box=document.createElement('dialog');
box.id='solo';box.dataset.user='';box.setAttribute('aria-labelledby','soloHeading');document.body.append(box);
const modes=['Match the face','Beat the clock','Fewest moves','Daily challenge','Free play'];
const sideNames=['Right','Left','Top','Bottom','Front','Back face'],dirs=['Clockwise','Anticlockwise','Half turn'],arrows=['↻','↺','½'],suffix=['',"'","2"];
const hues=['Red','Orange','White','Yellow','Green','Blue'];
const startText='Start solved. Green facing you, white on top, red on the right. Match only the front.';
const rule='Look straight at each side to read the arrow. A half turn counts as one.';
let mode,level,id,phase,history,dir,hint,elapsed,started,tick,brush;
const button=(a,t,c='',attrs='')=>`<button data-do="${a}" class="${c}" ${attrs}>${t}</button>`;
const slots=(n,t)=>`<div class="slots" style="--n:${n}">${t}</div>`;
const dot=i=>`<i class="dot" style="--tile:${paint[i]}"></i>`;
const board=(s,edit=false)=>`<div class="face ${edit?'edit':''}">${[...s].map((v,i)=>{
 const k=colours.indexOf(v),attr=`style="--tile:${paint[k]}" aria-label="${i+1} · ${tr(hues[k])}"`;
 return edit?button('tile'+i,'','',attr):`<i role="img" ${attr}></i>`
}).join('')}</div>`;
function draw(title,body,back='home'){
 const pos=box.scrollTop,focus=box.querySelector(':focus')?.dataset.do;
 box.innerHTML=`<div class="bar">${back?button(back,'←','',`aria-label="${tr('Back')}"`):'<span></span>'}<h2 id="soloHeading">${tr(title)}</h2>${button('exit','×','',`aria-label="${tr('Close')}"`)}</div>${body}`;
 const same=box.dataset.phase===phase;
 box.dataset.phase=phase;
 const next=same&&focus&&box.querySelector('[data-do="'+focus+'"]');
 if(next)next.focus({preventScroll:true});
 else {box.querySelector('h2').tabIndex=-1;box.querySelector('h2').focus({preventScroll:true})}
 box.scrollTop=same?pos:0
}
function home(){
 clearInterval(tick);phase='home';
 const n=Object.keys(data.records).length;
 draw('Single Cube',board('WWWRGGYBB').replace('class="face ','style="width:82px;padding:3px" class="face ')+
 `<b>${tr('Challenges completed')} · ${n} / 100</b>`+
 slots(2,modes.map((m,i)=>button('mode'+i,`<strong>${['🎯','⏱️','↻','📅','🎨'][i]}</strong>${tr(m)}`,'mode')).join(''))+
 (n?button('clear',tr('Clear records'),'end'):''),'')
}
function tiers(){
 phase='tiers';
 draw(modes[mode],`<p>${tr(startText)}</p>`+slots(1,levels.map((l,i)=>{
 const ids=bank.map((p,j)=>p[1].length===i+1?j:-1).filter(j=>j>=0);
 return button('level'+i,`<b>● ${tr(l)}</b><span>${ids.filter(j=>data.records[j]).length} / ${ids.length}</span>`,'tier l'+i)
 }).join('')))
}
function list(){
 phase='list';
 draw(levels[level],`<b class="pill l${level}">${tr('Minimum turns')} · ${level+1}</b>`+slots(3,bank.map(([p,path],i)=>{
 const r=data.records[i];
 return path.length===level+1?button('pick'+i,(mode===1?'⏱️':board(p))+`<span>#${i+1} ${r?'✓':''}</span>`+(mode===1&&r?.ms?fmt(r.ms):''),'mini'):''
 }).join('')),'tiers')
}
let dailyDate,result;
const timed=()=>mode===1||mode===3;
function daily(){
 const day=Math.floor(Date.now()/86400000);
 dailyDate=new Date(day*86400000).toISOString().slice(0,10);
 start(day%bank.length)
}
function start(i){
 const go=()=>{
  id=i;level=bank[id][1].length-1;history=[];hint=false;dir=0;elapsed=0;phase='play';
  if(timed())clock();
  play()
 };
 if(mode===1)countdown(go);else go()
}
function clock(){
 started=performance.now();
 clearInterval(tick);
 tick=setInterval(()=>{const el=$('soloTime');if(el)el.textContent=fmt(elapsed+performance.now()-started)},50)
}
function pause(){
 if(phase!=='play'||!timed())return;
 elapsed+=performance.now()-started;clearInterval(tick);phase='paused';
 draw('Pause',`<div class="clock">${fmt(elapsed)}</div>`+button('resume','▶ '+tr('Resume'),'action')+button('leave',tr('End attempt?'),'end'),'')
}
function play(){
 const [pattern,path]=bank[id],r=data.records[id];
 let body=mode===3?`<b class="pill">${dailyDate}</b><p>${tr(startText)}</p>`:`<b class="pill l${level}">#${id+1} · ${tr(levels[level])} · ${tr('Minimum turns')} ${level+1}</b><p>${tr(startText)}</p>`;
 if(mode===2){
  const state=history.at(-1)||solved;
  body+=slots(2,`<div>${tr('Target face')}${board(pattern)}</div><div>${tr('Your cube')}${board(face(state))}</div>`);
  body+=`<b>${tr('Turns')} · ${history.length} &nbsp; ${tr('Best moves')} · ${r?.moves||'—'}</b><p>${tr('Choose a turn, then tap a side.')}</p>`;
  body+=slots(3,dirs.map((d,i)=>button('dir'+i,arrows[i],i===dir?'picked':'',`aria-pressed="${dir===i}" aria-label="${tr(d)}"`)).join(''));
  body+=slots(3,sideNames.map((s,i)=>button('side'+i,dot(i)+tr(s),'side')).join(''));
  body+=slots(2,button('undo','↶ '+tr('Undo'),'',history.length?'':'disabled')+button('reset',tr('Try again')));
 }else{
  body+=board(pattern);
  if(timed())body+=`<div class="clock" id="soloTime">${fmt(elapsed)}</div><b>${tr('Best time')} · ${r?.ms?fmt(r.ms):'—'}</b>`;
  body+=button('done','✓ '+tr('I matched it!'),'action');
  if(timed())body+=button('pause','Ⅱ '+tr('Pause'),'end')
 }
 if(!timed()){
  if(!hint)body+=button('hint',tr('Show solution'),'end');
  else {
   body+='<b>'+tr('Practice only')+'</b>'+solution(path)
  }
  if(mode===2&&!hint)body+=`<p>${tr(rule)}</p>`
 }
 draw(modes[mode],body,mode===3?'home':'list')
}
function solution(path){
 return `<p>${tr(rule)}</p>`+path.map((m,i)=>{
    const f=sides.indexOf(m[0]),d=suffix.indexOf(m.slice(1));
    return `<div class="step">${i+1}. ${dot(f)} ${tr(sideNames[f])} <b>${arrows[d]} ${tr(dirs[d])}</b></div>`
   }).join('')
}
function resultCard(r){
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 canvas.width=900;canvas.height=1080;
 const navy='#172947';
 function rect(x,y,w,h,r,c){
  ctx.fillStyle=c;ctx.beginPath();
  if(ctx.roundRect)ctx.roundRect(x,y,w,h,r);else ctx.rect(x,y,w,h);
  ctx.fill()
 }
 function label(y,txt,size,c=navy){
  ctx.fillStyle=c;ctx.textAlign='center';ctx.font='bold '+size+'px system-ui, sans-serif';ctx.fillText(txt,450,y,800)
 }
 rect(0,0,900,1080,0,navy);
 label(88,tr('Daily challenge'),56,'#ffdf47');
 label(148,r.date,36,'white');
 rect(44,188,812,838,48,'#eff7ff');
 rect(225,228,450,450,38,navy);
 [...r.pattern].forEach((v,i)=>rect(237+i%3*146,240+Math.floor(i/3)*146,134,134,18,paint[colours.indexOf(v)]));
 label(752,tr('Finish time'),38);
 label(865,fmt(r.ms),100);
 rect(105,909,690,82,41,'#ffdf47');
 label(964,tr('Minimum turns')+' · '+r.moves,40);
 return canvas
}
// Only the built-in pattern, UTC challenge date, time and minimum go to the share sheet.
async function shareResult(r){
 if(!permitted()||phase!=='finished'||mode!==3||r!==result)return;
 const png=resultCard(r).toDataURL('image/png'),name='cube-'+r.date+'.png';
 try{
  if(navigator.share&&navigator.canShare){
   const bytes=Uint8Array.from(atob(png.split(',')[1]),ch=>ch.charCodeAt(0));
   const files=[new File([bytes],name,{type:'image/png'})];
   if(navigator.canShare({files})){await navigator.share({files});return}
  }
 }catch(e){if(e.name==='AbortError')return}
 if(!permitted()||phase!=='finished'||r!==result||!$('resultSave'))return;
 const link=document.createElement('a');
 link.href=png;link.download=name;link.textContent=tr('Save picture (PNG)');
 $('resultSave').replaceChildren(tr('Save the picture and attach it in your messaging app.'),document.createElement('br'),link);
 link.scrollIntoView({block:'nearest'})
}
function finish(){
 clearInterval(tick);
 const ms=timed()?Math.max(1,Math.round(elapsed+performance.now()-started)):0;
 if(!hint){record(id,{ms,moves:history.length});save()}
 phase='finished';
 let body=board(bank[id][0]);
 if(hint)body+=tr('Practice only');
 else if(ms)body+=`<div class="clock">${fmt(ms)}</div>${tr('Best time')} · ${fmt(data.records[id].ms)}`;
 else if(mode===2)body+=`${tr('Turns')} · ${history.length} / ${tr('Best moves')} · ${data.records[id].moves}`;
 if(mode===3){
  result={date:dailyDate,pattern:bank[id][0],ms,moves:bank[id][1].length};
  body=`<b>${tr('Daily challenge')} · ${dailyDate}</b>`+body.replace('<div class="clock">',`<div>${tr('Finish time')}</div><div class="clock">`)+
   `<p><b class="pill l${level}">${tr('Minimum turns')} · ${result.moves}</b></p>`+
   button('result',(permitted()?'↗ ':'🔒 ')+tr('Share result'),'action')+
   '<div id="resultSave" role="status"></div>'+
   `<details><summary style="padding:12px;cursor:pointer">${tr('Show solution')}</summary>${solution(bank[id][1])}</details>`;
  return draw('Matched!',body+button('retry',tr('Try again'),'end'))
 }
 draw('Matched!',body+button('retry',tr('Try again'),'action')+(mode===3?'':button('list',tr(levels[level]))),mode===3?'home':'list')
}
function free(){
 phase='free';
 draw('Free play',`<p>${tr('Choose a colour, then tap a square.')}</p>`+board(data.drawing,true)+slots(6,paint.map((c,i)=>button('ink'+i,brush===i?'✓':'','swatch',`style="--tile:${c}" aria-label="${tr(hues[i])}" aria-pressed="${brush===i}"`)).join(''))+button('reset',tr('Undo'),'end',history.length?'':'disabled'))
}
function act(a){
 const i=Number(a.match(/\d+$/)?.[0]);
 if((a==='exit'||a==='list'||a==='home')&&timed()&&phase==='play')return pause();
 switch(a){
 case 'exit':case 'leave':clearInterval(tick);box.close();return;
 case 'home':return home();
 case 'tiers':return tiers();
 case 'list':return list();
 case 'clear':if(confirm(tr('Clear records?'))){data.records={};save();home()}return;
 case 'pause':return pause();
 case 'resume':phase='play';clock();return play();
 case 'retry':return mode===3?daily():start(id);
 case 'result':return protect(()=>shareResult(result));
 case 'done':return finish();
 case 'hint':hint=true;play();box.scrollTop=box.scrollHeight;return;
 case 'undo':history.pop();return play();
 case 'reset':if(mode===4){data.drawing=history.pop()||data.drawing;save();return free()}history=[];return play()
 }
 if(a.startsWith('mode')){
  mode=i;
  if(mode===3)return daily();
  if(mode===4){brush=-1;history=[];return free()}
  return tiers()
 }
 if(a.startsWith('level')){level=i;return list()}
 if(a.startsWith('pick'))return start(i);
 if(a.startsWith('ink')){brush=brush===i?-1:i;return free()}
 if(a.startsWith('tile')&&brush>=0){
  history.push(data.drawing);data.drawing=data.drawing.slice(0,i)+colours[brush]+data.drawing.slice(i+1);save();return free()
 }
 if(a.startsWith('dir')){dir=i;return play()}
 if(a.startsWith('side')){
  history.push(turn(history.at(-1)||solved,sides[i]+suffix[dir]));
  if(face(history.at(-1))===bank[id][0])return finish();
  play()
 }
}
window.addEventListener('storage',()=>{if(!permitted())$('resultSave')?.replaceChildren()});
box.onclick=e=>{const b=e.target.closest('button');if(b)act(b.dataset.do)};
box.oncancel=e=>{e.preventDefault();act('exit')};
$('soloLaunch').onclick=()=>{box.showModal();home()};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&box.open)pause()});
window.addEventListener('pagehide',()=>{if(box.open)pause()});
})();

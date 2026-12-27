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
Animated solution|Datrysiad wedi’i animeiddio|动画解法|解き方のアニメーション|Solución animada
Watch the turns|Gwylia’r troadau|观看转动步骤|回し方を見る|Ver los giros
Start solved and keep the cube facing you. Read each arrow looking at the named side.|Dechreua gyda chiwb wedi’i ddatrys a chadw’r un wyneb tuag atat. Edrycha ar yr ochr a enwir i ddarllen y saeth.|从还原状态开始，正面始终朝向自己。正对指定的面看箭头。|そろった状態から始め、正面は変えません。指定された面から見た矢印の向きに回そう。|Empieza con el cubo resuelto y mantén la misma cara al frente. Mira de frente la cara indicada para seguir la flecha.
No turns needed. Hold the solved cube as shown.|Dim angen troi. Dalia’r ciwb wedi’i ddatrys fel y dangosir.|无需转动。按图示拿好已还原的魔方。|回す必要はありません。図のように持とう。|No hace falta girar. Sujeta el cubo resuelto como se muestra.
Previous turn|Tro blaenorol|上一步|前の手|Giro anterior
Next turn|Tro nesaf|下一步|次の手|Siguiente giro
Play|Chwarae|播放|再生|Reproducir
Replay|Chwarae eto|重播|もう一度|Repetir
Restart|Ailddechrau|从头开始|最初から|Reiniciar
Slow|Araf|慢速|ゆっくり|Lento
Row|Rhes|行|行|Fila
Column|Colofn|列|列|Columna
Tap a cube to see the turns. Tap a colour to draw.|Tapia giwb i weld y troadau. Tapia liw i dynnu llun.|点一个魔方看转动步骤。点颜色开始绘画。|キューブをタップして回し方を確認。色をタップして描こう。|Toca un cubo para ver los giros. Toca un color para dibujar.
1 Cube|1 Ciwb|1 个魔方|1個|1 cubo
Single Cube|Un ciwb|单个魔方|キューブ1個|Un cubo
Match the face|Copïa’r wyneb|拼出图案|見本に合わせる|Copia la cara
Beat the clock|Ras yn erbyn y cloc|计时挑战|タイムアタック|Contrarreloj
Fewest moves|Lleiaf o symudiadau|最少步数|最少手数|Menos giros
Daily challenge|Her ddyddiol|每日挑战|今日のチャレンジ|Reto diario
Free play|Chwarae rhydd|自由创作|自由に遊ぶ|Juego libre
Start solved. Front face (F) green, Upper face (U) white, Right face (R) red. Match only the front.|Dechreua gyda’r ciwb wedi’i ddatrys. Blaen (F) gwyrdd, Uchaf (U) gwyn, De (R) coch. Copïa’r blaen yn unig.|从还原的魔方开始。绿面朝前，白面朝上，红面朝右。只需拼出正面。|そろった状態で緑を手前、白を上、赤を右に。正面だけを合わせよう。|Empieza con el cubo resuelto. Verde al frente, blanco arriba y rojo a la derecha. Copia solo la cara frontal.
Minimum turns|Lleiafswm troadau|最少转动次数|最少手数|Giros mínimos
Target face|Nod|目标|見本|Objetivo
Your cube|Dy giwb|你的魔方|自分のキューブ|Tu cubo
This also controls sharing daily results.|Mae hyn hefyd yn rheoli rhannu canlyniadau’r her ddyddiol.|此设置也控制每日挑战成绩的分享。|毎日の結果の共有にもこの設定が適用されます。|Esto también controla el uso compartido de los resultados diarios.
Daily Five|Pump y Dydd|每日五关|毎日の5問|Los cinco del día
Tap a level to start the clock.|Tapia lefel i ddechrau’r cloc.|点选难度开始计时。|レベルを選ぶと計測が始まります。|Toca un nivel para iniciar el reloj.
Official total|Cyfanswm swyddogol|正式总用时|公式合計タイム|Tiempo total oficial
Official time|Amser swyddogol|正式用时|公式タイム|Tiempo oficial
Official attempt|Cynnig swyddogol|正式挑战|公式チャレンジ|Intento oficial
Practise|Ymarfer|练习|練習|Practicar
One official attempt per level. Tap a tick to see your result or practise.|Un cynnig swyddogol ar bob lefel. Tapia dic i weld dy ganlyniad neu i ymarfer.|每关一次正式挑战。点对勾查看成绩或练习。|各レベルで公式挑戦は1回。チェックをタップして結果を見るか練習しよう。|Un intento oficial por nivel. Toca la marca para ver tu resultado o practicar.
Save and leave|Cadw a gadael|保存并退出|保存して戻る|Guardar y salir
Today’s official attempts will be kept.|Bydd cynigion swyddogol heddiw yn cael eu cadw.|保留今天的正式挑战记录。|今日の公式記録は残ります。|Se conservarán los intentos oficiales de hoy.
Finish all five for a combined time.|Cwblha’r pump i gael cyfanswm dy amser.|完成五关查看总用时。|5問すべてクリアすると合計タイムが表示されます。|Completa los cinco para ver el tiempo total.
Finish time|Amser gorffen|完成用时|クリアタイム|Tiempo final
Share result|Rhannu’r canlyniad|分享成绩|結果を共有|Compartir resultado
Save the picture and attach it in your messaging app.|Cadwa’r llun a’i atodi yn dy ap negeseuon.|保存图片并在消息应用中发送。|画像を保存してメッセージアプリに添付しよう。|Guarda la imagen y adjúntala en tu aplicación de mensajes.
I matched it!|Wedi llwyddo!|拼好了！|できた！|¡Lo conseguí!
Show solution|Dangos yr ateb|显示解法|解き方を見る|Ver solución
Look straight at the named face. A half turn (180°) counts as one move.|Edrycha’n syth ar bob ochr i ddarllen y saeth. Mae hanner tro (180°) yn cyfrif fel un symudiad.|正对要转动的面看箭头。半圈（180°）算一步。|回す面を正面から見て矢印に従おう。半回転（180°）も1手。|Mira de frente la cara que giras para seguir la flecha. Media vuelta (180°) cuenta como un giro.
Right face|Wyneb dde|右面|右面|Cara derecha
Left face|Wyneb chwith|左面|左面|Cara izquierda
Upper face|Wyneb uchaf|上面|上面|Cara superior
Bottom face|Wyneb gwaelod|底面|下面|Cara inferior
Front face|Wyneb blaen|正面|前面|Cara frontal
Back face|Wyneb cefn|背面|背面|Cara trasera
Move sequence|Dilyniant y symudiadau|转动公式|手順|Secuencia de giros
Clockwise|Clocwedd|顺时针|時計回り|Horario
Counter-clockwise|Gwrthglocwedd|逆时针|反時計回り|Antihorario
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
for(const d of [welsh,dictionaries['zh-Hans'],dictionaries.ja,dictionaries.es]){
 d['Drawing off. Scroll safely or tap a colour to draw.']=d['Tap a cube to see the turns. Tap a colour to draw.']
}
const refreshTip=()=>{
 if(!inkEnabled){
  const tip=tr('Tap a cube to see the turns. Tap a colour to draw.');
  $('brushHint').textContent=tip;g.setAttribute('aria-label',tip)
 }
};
refreshTip();
$('language').addEventListener('click',refreshTip);
$('palette').addEventListener('click',refreshTip);
$('zoomPaint').addEventListener('click',refreshTip);

const dailyNotice=document.createElement('p');
dailyNotice.textContent='This also controls sharing daily results.';
$('adultInfo').after(dailyNotice);
const key='studio3.single.v1',empty=()=>({records:{},drawing:'GGGGGGGGG'});
function validate(data){
 if(!data||!data.records||Array.isArray(data.records)||typeof data.records!=='object'||!/^[ROWYGB]{9}$/.test(data.drawing)||typeof data.drawing!=='string')throw Error();
 if(data.official!==undefined){
  const days=data.official;
  if(!days||typeof days!=='object'||Array.isArray(days)||Object.keys(days).length>366)throw Error();
  for(const [day,row] of Object.entries(days)){
   if(!/^[1-9]\d{3,6}$/.test(day)||!Array.isArray(row)||row.length!==5)throw Error();
   for(const v of row){
    if(typeof v==='number'){
     if(!Number.isSafeInteger(v)||v<0||v%10!==0||v>864000000)throw Error()
    }else if(!v||typeof v!=='object'||Array.isArray(v)||!Number.isFinite(v.elapsed)||v.elapsed<0||v.elapsed>864000000||!Number.isSafeInteger(v.since)||v.since<0||typeof v.token!=='string'||v.token.length>80)throw Error()
   }
  }
 }
 if(data.daily!==undefined){
  if(!data.daily||typeof data.daily!=='object'||Array.isArray(data.daily)||Object.keys(data.daily).length>366)throw Error();
  for(const [day,times] of Object.entries(data.daily)){
   if(!/^[1-9]\d{3,6}$/.test(day)||!Array.isArray(times)||times.length!==5||times.some(t=>!Number.isSafeInteger(t)||t<0||t%10!==0||t>864000000))throw Error()
  }
 }
 for(const [i,r] of Object.entries(data.records)){
  if(!/^(0|[1-9]\d?)$/.test(i)||!r||typeof r!=='object'||Array.isArray(r))throw Error();
  for(const [k,v] of Object.entries(r))if(!['ms','moves'].includes(k)||!Number.isSafeInteger(v)||v<(k==='moves'?bank[i][1].length:1))throw Error()
 }
 return data
}
let data=empty();
try{data=validate(JSON.parse(localStorage.getItem(key)))}catch{}
function save(officialChange=false){
 if(!officialChange)syncOfficial();
 try{localStorage.setItem(key,JSON.stringify(data))}catch{alert(tr('Time not saved. Check storage.'))}}
function record(i,values){
 const old=data.records[i]??={};
 for(const k of ['ms','moves'])if(values[k])old[k]=Math.min(old[k]||Infinity,values[k])
}
window.single={backup:()=>{syncOfficial();return data},validate,restore(b){
 for(const [i,r] of Object.entries(validate(b).records))record(i,r);
 for(const [day,times] of Object.entries(b.daily||{}))mergeDay(day,times);
 restoreOfficial(b);
 if(data.drawing==='GGGGGGGGG')data.drawing=b.drawing;
 save(true)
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
#solo .step{display:flex;gap:8px;align-items:center;padding:6px;margin:4px auto;width:min(100%,390px);background:white;border-radius:10px;font-size:14px}
#solo .step b{margin-left:auto;text-align:right;max-width:51%}#solo .step span{min-width:0}#solo .step{overflow-wrap:anywhere}
#solo .step strong{font:700 16px monospace;min-width:2ch}
#solo .route{display:flex;justify-content:center;flex-wrap:wrap;gap:5px;margin:12px 0 6px}
#solo .route span{background:#dbebff;padding:5px 7px;border-radius:6px;font:700 17px monospace}
@media(max-width:370px){#solo .step{gap:4px;font-size:13px}}
#solo .end{margin:24px 0 4px auto}
#solo .edit{width:min(100%,245px);padding:6px;gap:6px}
#solo .side{flex-direction:column;font-size:14px}
@media(max-width:410px){#solo .slots{gap:7px}#solo .mini{font-size:12px;padding:4px}#solo .swatch{min-height:42px}}
`;
document.head.append(style);
const box=document.createElement('dialog');
box.id='solo';box.dataset.user='';box.setAttribute('aria-labelledby','soloHeading');document.body.append(box);
const modes=['Match the face','Beat the clock','Fewest moves','Daily Five','Free play'];
const sideNames=['Right face','Left face','Upper face','Bottom face','Front face','Back face'],dirs=['Clockwise','Counter-clockwise','Half turn'],arrows=['↻','↺','↻'],suffix=['',"'","2"];
const angles=['90°','90°','180°'];
const direction=i=>tr(dirs[i])+' ('+angles[i]+')';
const moveStrip=path=>path.length?`<div class="route" aria-label="${tr('Move sequence')}">${path.map(m=>'<span>'+m+'</span>').join(' ')}</div>`:'';
const hues=['Red','Orange','White','Yellow','Green','Blue'];
const startText='Start solved. Front face (F) green, Upper face (U) white, Right face (R) red. Match only the front.';
const rule='Look straight at the named face. A half turn (180°) counts as one move.';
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
 (n||data.daily||data.official?button('clear',tr('Clear records'),'end'):''),'')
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
// A–R encode R,L,U,D,F,B, each in clockwise, half, anticlockwise order.
// The same UTC date picks the same five paths on every device, even offline.
const dailyCodes = ["E I J D C A G F K L B H","DC FI KB KD EA KH BG DI JH EL DH PC RL NG QA JA ND JC DL PF OD RI KA RG RC NF OI QD KG GE AM HD GB PA MC EJ NI FK MF GF KI AK NC RA DG AL RJ BL HF FL PL LH JI LM JG MA EH GA LI FJ IM CI CM EI IF JE EB IE HA RF DB JD HC LB FC GM FM ML IA LE IC IB MG DM EK BJ OA PD DJ LD PJ OC AG LF PG RD AJ BI OG QL QI BK QG MD CH KF BH AH NL LG JF HB KC QF OJ CG JM NJ GC EG PI QJ KE MJ JB FG DA MI FB OL HE LC CJ ID DK OF LA EC FH CL FA NA GD CK AI QC","KAK QOD JGMI MKIDB GBL DIM FIQDC PLHE CJNF GOBQF FMLPB EGM DHDJO KIMLI IEHM ODH PHBLF HMFH QFBK JOING CLOF FPMLB NARCJ DRGNB PIDID HPGE CIOC IMK JBKI FPLIO LHPAH JDQC IREC KOJ JNLA DMG AMIC MFRA APIAJ RNDIB GAM FCIC LIB JDI HMDI LPA DHA JBJ PGC LGC QAI ANIDA AOL MJEG CHA MJFA GBM MAHA MAG FKDKG AQAI DHROL IPLHE AIMHE MDAJ GDLEB MDK RIML GQC LHRE AMD CKG LAHNI DCLDA KGFCM NLDIF EBG JFL HAIDL AQMLG IDJMA PMGME BIDK DNDHC QIAG JMK FKMC BIEJ PFMLF RKEC GEPAL HCRA ALPCJ DRCOD IOH KIB MIB FLB MARL QCH QDJCO LHOGE PHC DGFJ EME GOFCK AGPEK ALG GBK JOINB AMGRB HFC DND RDB JDIMD BGF NLQDI REJ RGEC EJBIE JCG BPKEA FAMG RDJ ANLHC IFB GEC ODBRA EIAK IPL GMF ODA JRA MBOA GRMEL NAL MFKH MFC RFQC CMJF DLNA EPCJ RCQG GCOK DAM NGRJC PHDMK KAKGM FBJOA MGOD FRLAH LHNDI LGB GDLCH FKCPD GFPLI RCJ LRMKG OCM RAG ECG RLA JNEAL PAGOB AIOD FRCG FKEML KCHE PNG ODHPJ QJQGN OBL KMDI HMLD GPF JQMJG MJNCM LIRL GEPIE EOE LID LPK QDHD HCJDO DRMEA OJC CRHB JFPB QOC QIAM JDA CPMJI JDOKI HAHEM GANL JRDM IFA LFAJI JPLI AHF HARFH MGA IDC JMGA RMI KHFCM JPMCO GOAG LPEH GOCH FJOFN IFNJ APHA DMEJD FHC DQJH IQDG LRH FRJHA ROD KRCJB CPF CMCHA AKGOK KIA EMLGA QFLE JCIA AIOC KIDM PCK QLOLE JCGE CQBKI COEC CGEHB QMAMG NCOD JQBG QBKGM IMH JCJ LDMF IPIA IFBL JFOFA GML JBGF DOG CQA BLHE LNCMH MGDLC BID DJM PLEJ LNIFB RIRK BGNG KID QEI PFL EMKG HPKF QJAH QDROC QNLEH IPF HCJ NHFJB OKDBJ GBPGE EIB IAG PMFLO KCHEM JBHOJ PJG PJEH AKEMI JQICM PIPKD DKDNJ OKD MHDJ PCRJ IAM DNIE CLFM PMDMC IEAL OJPBI QJH HCK DQCJF LAMG DPF EBLG FKPHD JHD IAJM MECM DKHRB OGFM LAM JDBJ JBH NFH KQDB PICL PNI RHA PKGEA KDPCO PKD BJAM HMLPI AHDOB LPC EPLMA GBJDI NJNDK FKIAO PMHEC FGCMD FOEQA FPEOC AGOL LDRLH LDCJ ECIM IBNJ NEKG FKQD JAOGE QEIM EJF QNELD PAGRC JDJHM LGAMC OLC CHFA QDALA MJAGC LHDM RGFG PKA FIRDA OJDA FAPBK LBGDM KMAJ BQCJH NJD LRDG QKI LOF AQNJM FQG HEBHB EBLF KDCLM KAPE ARI NJEH JDJB KMFK BIEC MCMC OGB AHRL PCJGC IOG FLGBM BOJD JGRH AOJ PCL IDQFC IALFK QNJDH PJOEG PLB REAOF LCGOJ NJIPK FMD DJIM BRDB COFLB RJGMB MKID RIM PBJ JGMB NKGM BLD JPMK JEIBH PIC MKEA RCJH CRHMJ CMG RFH QOKA LGM FPDB EJHEB FKIAH QJEGO LGQG QJD IRDC ELMC KGC GEB HFHRC HFL DAIMG GMANA QHFKC NCOK NDMC KFICH JECG JIF MGE ODKD RMDGC GEKDH OAQOL DIE JGDH FLD FRLG LPMGA MGNH KAH RFJ GOCKC KDJQC MJHPE JGD FKE JOK JFJI JQAI QMEC ARH FJDI JQAOE JIE ERGB QLDKA NAJMI LDAMF HAH CKIA RDMA NCRFA RMF MJDOJ CQMF KIE MHA HFBI PKDBJ OID EGEM CNKIB CJG GOCKH DQNL LHNCM DQIF JMBHC KGEB MAM MFIC KIM JDHE EMKAH KDG FIB LOBKH JFHB COB JNDA KOB DLRG FGD PNCQF MIQL ROAQD CGC MJAGD QLOJ FQLC MIM AKA GBRDK FJF INGC KDCH MJEK PJBPA QNFLO EJQGD OKG MGPLB RDC GEJ OJEKB CHC PGCKG KBMKB FPL AOK CPD LOI NAJ KDC DNL BIMIA NDOG ECGA DRAM HRLB RLQEG ALD PNJ QJB BNID PLG GEHB ICGD IEHD RFG NLIE DIMF KIEBG LNJF AOHOB CQKFM RCGD PLDJ GNDBM DBKM OFNDA GAKC MDMB FJRJE JDK PFG RGB NEBI KEG FJPI EJI HBJHE EOGA ANID EAIOA OFB AIQJ LEQNI QEA JRODM CIM DOLH JMBLM PLM NFPLA FPJNF FCGFA JICOJ JDKMI DGA EAK RIDGA FMKI OJD MLFJ QIA MHCL LFRB NJDK QKCK EGB KCHEL MLBH PJFJ IBJMD PGQMF JQHF RHAH MLM FNLCG PJD QGFJE QELH MDKHE JFM GMJG LPINI HFHBL CQG CHDJ BKBK POF CLEGM OJQOF ARLOF PGB CHM OGC FMLE OIAK QMBJH GFB ARF JAOH CGRBK CJF LFGMJ FMDB HCJEC BJCIE PMKI PALF FMGC CHMGE JDM RGFAL LRMHF COKEK MFI FOCGD GQJMC FHE QJEBM ELCM RNLC NGPJE BKB KPJG QHEAM ICJ FKHFM FNIOK MCL IDPLG DKAQC CIC PIE QJCRG DQOD ELQGO RLEBL LEG LBL CML QFB NJFG JRH LCM PGNC LGFKC PJDOI QFMJF IQOJI RGOLI OEJ ODOD DIMJG NLHA EGPLO IMFMA JGDHE OJH PJF PBG LQD OLAM BHD FHOB FKIOE INAGF EPLOF LFIC QGNG FJH FCLH RBNIB DKE RGCG DHF CQFC BODK GFQFC LEM NFAJ LOH KBJO FKI DKEOG IEK BIC LNJG RMEGA EJC ODKH FLHBJ PFJAH DGEME FID GCPFH IMJ NCGB OLICK KFCM CLNJ MIRKF LQBJ GQJO PAJF RLM GNC NIMGE KQLDB IBM JQIF RMLH AMCI DQMDJ PALH FJCH FQML NLC PEC HRGB CRNJB IBHD QLB GFAJ GEA CJECI PEAL FRKRA HEBG CRFA LHD BQJA RFB PNFJ EAH BKA MKIQD JFQG PLDC LQDBM IRAOD AMKMB DBMB DRIC HEOFI EJQFI KAI PNJCH HOB JAJH AKPOL RJNF DBG EAL PFLD CLD FHALO LNJ MGEL QNECK FHFPE PNLI OFM FCMJ DJEB MLD HRGFJ FIQA JNC JCJH AIOAL HFJ PMD JGC GEME QNJEC GOAMH MCGMH JDPB OHC DCJ QOEA QFJB OFH GEOGD RDA LQDI GRDBM OIDC KEMD LNA RAHBL LHFL PDCLF KDOC FPLO JFK APIME ALHF PCG DJB RNC LPKH AOC KRFGB JAOD DOJE RML DALG POL DGC POAHF LOJE RAOE KGARE FPD LPG FNCIF RDRA CJB HEAM AGQFO MDGE PDAKG MLEG MGEH HBMAG POI CMAMH OAL RND RIC KICJ AHC MGNG FHB OKDKH QJI FBG RCMKA REG GRNDO RLNC RAKBG PFM JOD KCH GAG PLD OCK NFK AKFIA FROKG BHA IND PNCI LROLH AMCKI FAMDA ELA CMIOI QOHBG RJMB MDGC EGDC FLG IBNI GRBGB QDAH KFI RNDMK IDBME KHAH PJAI AHAJ NFM LBI IEJ KIMG LPENA QLHPI RJA ODQAM AJH ODK QJARA CHBJ JOBNG DIRJ BLH QNL CPCMF AOFQA NIOJ DPOD FLRGO OLAG JPDIB NJEJ MKG GQG NLDNF GPKCL NFB OLCG MDGD MEL OIME DIDOD RJB JROJ EAIB NLI LMFL NDIO GFHEJ NLHAM JHC ROCQD KEAK OCMHA ARK MAPE DPCK AMH OFGB DBH AKBK ALFG QMJ PCKH PDMA PLFMH LGEG ROL RHMFA CRFOB KDK KGAKB JEC DLGOL QNJ RJNDC BLHF KODI LQAH ELG BRID AGD LDOH RJBRA GELO KFM OIRJ OFOI COC DQL PNDRB RAJDM QNI AJG FQA BKIE GNG CRDOB RKAI OKCHE FJNFA MLA QGF OIEMF NEA JMCLA EKA LOG FIAPK QAIE RNL ODJ KBJFI EAJ PJEG JMA CKF JAPGE KCIMI NHFJ QMG GEM KGM AIM IANC OLNJG HFOF OHFK EIE JNF DJC CJIM QJA MLDOE LGA ERAI JIB PIRLA ERJEG DAJFN NHF ANALA PIB NCK EMKI FJAM ECME AIRJ QDJGB KDB AMJD QGEK PAH PDA QEJD EGBMI EPBJA RMJF IQLD CGOK DMJE LQNDA ECH FLAOJ MKA QBGM HDQCM FRG CPJBG DAKI RNDA IELPG AGE INDI FBHB RDKME RAJ DLM ARLE DCML PFK GCM PJNDK FGPJC HBGB CRB RGD NLAI ALAGM GCPLG GRIA RGNI RAGF DLPGM FMJB FRC HEB BRDK QFC HEHEA CPLG GDALB EGE IDOA NFND","BKIDRD OICLBPFB ALEOCJDA MAKGFI AOJRNCKB LGNAMGDA MFAJGD HERBLIDA LFGBPGEA FPHBNEA AJPDIF MJCOLA DJCROEC MDQOGF MEIPNHD EOJIDMJ HDCJPF NKGDPB DMLDCJH QHDLBMGA QELMCLDA BIBPDOGA LNAQFOEA JBROBL GOJHDRDA CJFROEA AQEMDCLA QGPFIMJ HOKNFLIA ERMAOJD PLMEKE FPNCJMFA LMLARGC EGBMLIB JDMKELEA OFJRAMIA DOJPELB DLANLC QJPGDB IMBOANA AJMCID NGPIQBJ HMEIPJA GFAPALA JHERCLNA PIDLAG RNJPNFB ANDQIA MCRJIM RGMEIMF PLMKGAGA PIOKMELA DLFMAKN RCMEKGB POLODRIA PGEBIB MFHMDB ANIPJRFA PALHFQFA CNKAGD ELAINC DLFOAPGF NAJAOJE REGMJPFC OGBPJB MLHCMI NDQMKD GECMDAIC GOEAHO LRJGNEC DPDJAJ PCNKHC HNIRFIDA MIEJEPEA JGAREIB HQDBME PJMBKD OJIROJD BIPELB MLGDAJIC GOHCLNFA JHMAKE IMKNAHA GPFBMELA FLNJFMFA RFBQGB MLGBMCG GRMDMLA PGQOLMA BHOFJPGA IAJEHE PMJMHC OLAKGA GCLGEM FOGCLN HOLMJG FBOBLEGD MJPEJIDB EOFCKB FLQIMLA HFQGPJEB FMKFQA JAODBJB LBIBOL KIAMEIA DKNGOJDA DOLIAG AQNHFM CLDIEMA GDOGPNLD GMGCPL LECPDBH QMFCJIFA KRLREA IRDBGODB LPIDRJB AQHMGD RMKDCLF ARHAJMB FGOCIC DCLEBK IQJPNEA CQDJEMA RJFOHD CLRBLDIA JNDMDAK GDQJIMJB MFQIALF IEHNDMJA BQMIAJOA FJBPOIF QDQCJO GQMLQFH KEJOFJMA DKFJGDA JEJRDIDA GQOCJBMC JGDBMJA GAMHEOA OFCPBLGA RNBLIREA OJPDIQEA LQEAJDMA MFBIMD JFPOGQEA GFKPFGA IOAPJOG FALPEA LQDAPEA JGMGEKEA IOIDQJC KRFODG QAMJHBMA FLAHMFB IBOJDMJA GPDCODB PCJFRHA NIFJHM FQGDOIB PODKFI ICMGCOL OCPMDRIC RCRDGDK NLQIPNE RLRNJN EOHCJNA GMDJRGEA EMDLAOF OCNELGC HCOJBOFB MLBHALEA OLEPIDB PDLCJH GOBLNJA KFGOALGB LRGELHB PLCGFLE DNEJICMC JQMALOK MLCPODLA GRJQFMJA OJERNFA PEGDKD LMJCML FCPKPGDA IAKPGE BRDOIPEA QGPDCOB DGMEJG FGOBRLH IPHQEC FBKMCQJA PLDCIOHD AQHMAGFA NCRLMIB CQJAHMGB NLPHAHA MHQGAOLC IDARKA QIFIBML HFKAIA APNJMLA KPIFALF MFGDBQK DOBKRI GBRJRKEA FIMDMA PFIMBJE DAROEIA DRALQEA QAODKB QDMEIOGA EGRJFIDB AJQHOFJA QMEMDA POJQFBIA RCKMIF KIEPAGC DAHRJOFA INHFMJ KEQARLMA AKPEIDA PBOJMB PDRGFC CPKGOKA RMFRIQJC FLPBHBGD CIMELDI LAHQMGA FJCGMF EPCOELA LFKNEOIA IFOBHB MKGNDJIA DMCHEMG CPJMDIB DAGPBODA QELIOJ FNEGNF BPLFGOB OFCRKMB LALGBM MDGMKGD LHBOLFB ALEOCJEA COBJRMIA KAKGOJ HRDCLA LPOGFL RCGRLDPA HRLRKF JOEAOB IFHROGB DKOIPKD RFNJIMH RECPGEA QALFIE ALRHEME LFCRAOE AQFIRB CQNIEA GAQLGD GFKPLMB HERIDA NIRFAMG DBNHMDB CLPARMHA FLGMKGDB PIEBKG RMBJMJC MJHNGA QCMFAGEC HPCODCJA JODIOHA CNGNDCMA DBOJIE FRAHQELA JFRBLMEA RCIQEK DGECKM JGFQMKFA JEJGMK RGDJEMJA LGMAKMLA KICPCHE LMJPDOFA RJGFJG PJNFCLOA KFHMJMG DHNAJF DNDLCMB LIDPIOEA IAMENKF FOANBLFA AKREMLC PCKIME CKGQGB EALMIEA LQOGFJEA MLIOEODA JDAIDBMA HPKAGC EIMKMFA JGQAMG FBLIRLA QJFQDB KPJAID KDRLMC QIRDJGF LMANKGD MKDANLFA FKQHMFJA PEBLCMGC MKNDIB LQAPFG OKCMDGC QLIDRMJE QJAHBH LQMIBJOA QLFODGA IEAMDJ AJIAHD PMKIPKEA NLHRMKG EGAODGA BMHREA KOAQFM HDHEMD RDBMJIF RGEOEA PJNEAL QAIBPMG IRDJPIB LPFIPD GOBJGPDA REKDGODA BIFLAO DGALFODA IAKAJEA RIQNLCMA RCJMGEA NGFLHRHB PIBQOCG IPHFGMDA QDGPCK GMAQEJMA NJFLDA KHFOIM OLFGDH PMJGMDI EGPGALFA RBGFJCG JAMFQIDA IPAIOFC HFJBHOD ARAGBRD RKHALAHB FMFKGA FKOEKPA HAMHDA KFICPKNA QOCPOJ BIOCLH BGPDAKMB DPAJOD AGCPMDGA FOAKRGA IQNAIMHB MLBMEA AOLHPH FNIAJEOA DJPMFA CHBGDBOA GNKPJIDB GFAOLRB HDGCJHO GCQMFQA QMFGOD AJPAMCI LCODGA EAHPGEB PAKQAJDA KICRDOHB REGFMLMA CGFJBMFB KIDIOJB GBRALGEA RCKGEGA IROLAG OGDAJIEA HPGDKID IOJODH RDOALE KFRBKEA GOLGRAGC AJCNFBM FJGEAME KRJBIDI DBJGDPKA MIPEJFA JPFHPLA FRMLPNFA DALHFO KOAQJD PAIOJRHA RJDLQKB EAHRJA OGOCJA IRFLAGNA FJPGMDKB KAKFRB BJGFMDA NJGBPDOA DPLCMFJA AOLEPEA GAKMEC EJIOJOEA JCOHDHE APJGAMA DQICJBMA DCHBRALA PKCGFPC PFHOGA MLCHOLD MBQEGFJA KMAJGQDA AIDAKH CJFAJFA HPCOKDJA CGPCOKD NJRGNEC KMDAJF AGEKPIEA ROKDLA EAIBJMDA NDBGDJ KFLAMIC CNAQKD JDBJCPHA APAJNKFA CHMDBNJA FPICMDA RLBMDIA IMLNLC DKRJAMA PLFRGNA GEODJHEA KIRCOCJA MIAKOBNG PDCLINDA AOLQGB BKPGPDC JMIFJPG CLCGDMJA RCRGRKD CJGMHEA LIEPBH PEICMHC IPBQGE LQKRLMA MFGOICH MKAIOJE POEANLGA GDCPFB OLRCOEJA EMDPKDA OARGFB EMFJAJ IPCLQNEA FQNHBHA MJNDPBJA MKNFJREA BJFPOIFA BGPOJRFA DOAJDHMA MIMJDCG APIMCGFB JNDPKIFB CLHMKOLA GOFBJHEA PNFLGB PKOLDJIB LHEMKRC EMFCNH QOIFJA DMEPIOGA AIMBID OLCIQHD EGOENJ MHCRKHF DMIROC CNDQGODA FJIAOJE RKGCOA NKDCMH OEQHALF MFLAINFA QHAINGA PJIDIC QGRHDB ODJPBGDA KBGEGE GFJPJH OJIMBG PMCQLIA REBIMD PCLRGA APBQDA DBMLEB MDHPNKEA HMLARGFA KHFIMJFA JDPIEIB IOCJFMFA RMDJRHA RECRGOA CLIDKA JIDAOH LIRBHE JHPFGC DOLCLDA CJROEL FLGPJB FGNFMEA EAJFCM IOAJPKH MCMJFPMA LHFOKIA MLNFKEA KICJROEA NJQAMB OKRDHA LRLHEMA AREOGBO FPEIBK ECRGOL PHNGDA RNJIPMC EODRJHD DLCHBMA PEBOCLA GRJEAQD JAIDOCLA IAPNLMLA LIAPJFKA KGFBMA NGCLOK IAQLDODA BGCRDKC GPBKGFJA RKCGFJE BLIAPJE HFJHRA JCRNKFA JDNLND PDCGFJF BRDJBKMA LFCKMIDA RIMEMD HQBLOJA LIQFMJHA HDRKHFB KPCJFHB FIEPHEB PJQAGFI JDODCNJ RKEICG AQDMEL RCQLDO JBIOKI CGNJOE RGEAODKA BHAPMGF LNFIBPKE LFMAJB QNFLMKFA GRDGMDLB OGQOEKEA CMHPJDB KRJCGMEA NDHBGB PAOFJERA DKEGOG NDPKNLDA KPLGOB MFHAQMDC JOJPING PCKIMEC GOALFHN NDJCPEH DBLIRLEA LAKDMA AMLMAOB OJQHFIB MFCPKHB BQKGMEA CPEOALFA PFAMGFC MCPFHCJA FMEGOCI IBRDOIB OFRKELHA OCKAGB DCKIDOFC GCRBOJGB FRMLND IAPKGFJA CMIFCM EPLAMLGC CKIMCGA FAPMLE EMJBPE DOARHE ALDKMJAG LHRIAMA MHDJQB KMARFLFA OBPFML DAPHQALA HDJPFAG QDKMEJA JDCMHAJB RFJQAIB GFLMJGA OEBLMGA KPAOLDRA OHDIRDLA PIOIQJ POCGEMF JQCJNB FREHALEA ARCGPDC IMKFKOEA RFBRNDA CGFMCPNA NFROHDA PFBJRHFA MEJICN IDQKMLPA IAHOAN CLFHRODA DJPLDI GMFQKIEC IOALGDB ODHDAOA RLOGRDOA IERJFC CMIQFOC PAQFLFH CGROLGA QJRKOEA LCOELHF FQLIMDB RLROFC FNJIRMHA RHOANA LIQDOHB RIFJGRA BHMFJGD BICOBL HMFJPIA REQAJODA QLIPFB OLAGCO FRFBRG NBPJPG MFOJFMLA GMFJFODA CJOKGRDA ECJDPHEA JDNJMJH BIFBMA DRKDPJB KRAQLHEA ANAQKAH RLQHCLB DLQJAOEA KRCNGDLA PHAHRD KDGCMFPB BOCPJD QAQEJOFA OGQMDIC MFKAGQDA PFMLGM KDGMBKD AOBIFOKA IFMJIENA JHRDKA DPOBINEA OGBJAPGE GRHCNC GMDBJHD KBNGOI KRARHE AOLAHB KRJNFJE ERKCMD LDCLMFA AKOBMH KCJMBIC PJNDIC LQIQOD EBMFBLFA OAQAKH BJOEJH HOCIMBHA GCLQMEG PCREJHF JQJCPJE LAOBLD KQMDRJB KIPNBID NECGMD FBOEAGB GMBLFB OEJGOE FJHRNHF CHOFPJDA PICOAJHA PLNANB HFKIBOGA GECMEA DGBPEGA FJQMALFA BRIMID BOAKFI MGDBHROA IAMLHD BPIOBJGA OIQNGAO HPJCKOJ RCOLIRA HBLDHE IMIFBK HNDAGB LHAMGE KFOGQKEA EMFJAMG QJAPDHB LRFBKQMA AOFPKA FMIQDOC KOGQMI OECQOLDA PBGFCG OGNKDAGA GOBOCOK MAQENC GFKNJMHA FPLDHB LRDMBK JDIPOIDA RHDQMD LCHCOJEA MGRFQJA FMDLAM LGOFOB HALOIMHD KRMIBJ ANJPGBOA LNEHEB DPDALFMA EHMFKF HEAKMG JOGDLIF KICLEH QLFRHEA CLBHPD HQGRAOLA AOBIDJ FAOAJPNA OCIOBNHA RBIDLPIA LQOIQDJA BLDBJM QMELGOKA AOFPJRFA RGBHNA NFJREAH KAHMKD HOLRCIDC QNJIMCGA LCOLFRH OBJOHFB INIEGA LHEOJA EQKGOB ANKGPB RODLQAIA HPCGDKC RANLPHA JGPBOJ BLFJIF PIQMKDIA NFCIMDC ALPFJH MICKIE DMCRCNGA JFBKPMLB MHAJEGC NKOKIF IBKFHMF ANBPJH GAOECLDA MJFQGDB QJOFQKA ODMIPLEA AOCLBH CQGFHOB JCJICMH HPEIPLDA OKPGCL KFJCMFLA RDAMLFA CJPMJAIA PLDNDA DRMLCMG PBINFG ERFJFA MELCLH RBGEHE RNECJFA MJEKOF RHCMDH BGDLCGOC PFCJAMFA PMLRDO FLFBHC JAPMLIPA LDIBLA RMHDINHA MLRGMLH ERLECM JQJFBRB IOALAGA LIMBGE CLFRLOEB NAKINAMA MEIOCJMA BLMEHEA LPCJMI LDCKOL JHEOKMA HMJROIDA IDNKGOB RLHECM GRGMELFA EJFCPODB LRMJNLD DIMJQHNA LNDHAMDC OGMHOLC NLFBIM IDNIEOE LDIDCGMD OLODJMEA HMFAJMEA LMIFAOHB GPLOGMDC GNDRMJ FGNECMGA OCJODOEA KODIRBK GPKDAM DMKBGEA OLDMBJ EALDLMEA RECRKE RMCHFM PJOJEGD ECQFIDA CPKQDALA DJHFBI IAHFMF RIAOBHA PDOJPGFA KCMIEC JFIAJOA BLMDQFGA IPFNDLA GAQDOIB QLPLEHB GCQOBJDA PIDJAI RLRAOLE DRKALPGB OLPLHQEA BRJDOHD KCJPOD JPDAQMIA QFKRCG AJNGOHEA APMELGB FKQKFB MKPGFMDA NEJODB GAKFJC NCMGCM JGNEMD DNJOJNFA RGDBHM PCPAHF JAJODLFA GPENIDI IMERJFA DQKIBMD ODNLFL CMGBOGOA JFOGAPEB LQIMFPIA JPICMH OFBQGODA PEKDRIA CIEOELFA FRDLHDA DKIQFMA LRICLGA MFLPNF PDOAOK OKHCLNA DOJINEA LCHELB RKEJEA IOCMHND JDRMCLB PCGPEC OAJEIMC MAIDME RDAMJFGA GPMDCG LCNFCH ROHDLGA AOARNFGA ALMHCRIA LPBNFA NFPOGA FRDIQKD PGAKMEIB RAOLHBMA NJGMEJ CQMAJGA PLIFAL MCQDLGFB OLHCMGDC CIDPBKD DLEGMKFB HMJAKEGB OJDQGMDA EJPIOI KPGPDOB MFKGCLA RMFCLOEA AJEKQFMA BJMJCHB MDIPOLGA IMGQFLIA MHRCJMB GALEMC RICNFJGA FJQBICM LFAJEMDA DKIOBIA JERLEID JRIOCG IFOJIRHA GDPHEALA DLRHBLA OCKGDA RFOAJMGC QAGCMF RIAKEOIA BMJDOJE BKCQMC JCKRGB ECIOIC DLPGMJ ENDMCLDA FRJCOL GMFJHE LFGBOLD FLRMKPFA CLFPGBNA RLHPCMG CJPDBID EODLCMC FJHAKB MJGMDCGB BMFPME ECNLOID NJNGOGB KRINDAH FPAOLE RCKECLGA JMALAH NDPGDAKA LQHOLIB RAMDLPA ARFLOHEA OFRDNIDA MDJCGOK EOJDQBMA HPKQDA LNAJFJ KIROJOFA RJERMKDA QAGCMIF NAJFGD GAPEKGA PCQMGE JOEBJA MLCGDC KMJRHD CMHAQGF OJRAGDA KFBMFJA RHEGMKDA IPDLPLA LBOKCMA JDCMIPCJ LNIFLC DLBIMFC ALGRKFB FPEBJIFA PMLANKMA HRFIBHM DAIMCNA FALRMHFA IFLMEJA DICPBLHA IOAJHM PLCOGQK RGMJMHA LFMAOJB ODGMKDA KGPDOHB RJDAIBOA RFBJHPKA ICKPGNGA DLPOEGDC HDRBIM QCGNHQA PMALFQID RDLHNFRA LGCLCMA EOJGQDJA PIDRLB PBGDAIMD BPDAGODA DRALNJA QHAMDGA EOJFGD AKGALF GRHFMDLA QKGDAMDA IRDAPODA FRHFCLFA EIAQDOG GCJEOKA QAINBMDA LCRECKH GQMJDNJA FLGAHOA CGBGNA GEALMIRB FOBPDA FOGANLGA IMJFJG DAJGRK CMJHFIA QNDBGDA REJERLB HQJFBKMA BGFJGODA BRNGDOGA NGPFHMEA NIEOIDJA DOEBHE FLIDRMJA GOBOFC RLNCOLB APHFJIA RCLNAJ ALELOF LIPBHE JEPFIB MJINAOG LHFCIM QOIDAJ DAPIDK DAOBIE PFBOLA DIBQDH JOJHFIE LAHBMGRB","DBGPAMDBO BJIDPOJIO GDREBJIDO RGCOLCGBM OGAQGFOCN QFIRAMDMJ RALOFLAKM RHMEBJFGA HFAJPOFAO RDBKOFICO GAPMFLFGO OAJQAIOLN AHCGODJCO DAJFPMFAO LPJIDJEBO OGAQGFOCO LQCOLDAJO IPLGAGEBO KRMJRFGAO QGPKADILC RJHBOLFIO JBLAOGDLO AHCGODJCN JGDIPMJIO FPDCGDKHO ERDCPKGDO OJDQJCOFO PIDMJDIEM CQIOCJGAO LRMIPKDCN QCLRDMAMG PKHFALMAO OAJQAIOLO JPKGQCLEO GEIDOJAIO JAREBLGAO PJBRAELAG DCGCRMDAO ERMDRIAJO OJDQJCOFN QAGPFOCOL RKGEOICLN FAJFRMDAO PKGPCLOKO BRMARLDGO BRFAPJHAN RDLICGOCO EAJPDMEAN ADJRAIDMJ CPFAJAKHN PEBLGCMGO DAGCPMDCO FJCGDODCO QJPHADILF ELGAPOLGO CPFAJAKHO NIMKADGJC HAGMELHFO LHMKGDOIO KDCGPODCO NCPFAJHAO JIDIRMJGO REAHOCLFO RKGEOICLO GEIDOJAIN JHDPGMJHO PJHPFIOHO DKFJOAGFO IPLGAGEBN JGALPMLGO IFOQARJAI FBMEAGOCO KDJMBKICO DBGPAMDBN FQLOFJGDO REAHOCLFN IRMLPHFAN NCPFAJHAN ODGQDLOIO IRMLPHFAO KRMIPDLCO PCGMDGCHO OAJRAHEGD RGCOLCGBN JBLAOGDLN PCGMDGCHN FPDCGDKHN GAPMFLFGN PDBPICOBO NLMHADGJF LRMIPKDCO EAJPDMEAO RALOFLAKO LPJIDJEBN RGCOLCGBO DCGCPMDAO FAJFPMDAO LGALRMJGO BRFAPJHAO JHDPGMJHN QDJPCOFOI CGFJAOFAO PEAPLFOEO ERDCPKGDN FALARMFCO RALIFJOFO HRMGRCJDO RDBKOFICN IQFOIDAGO OGRDLBQCO RJHBOLFIN KODGAMLDI PCGMDGCHM PIDMJDIEN PIDMJDIEO RALOFLAKN MJPLAIJNC ODGQDLOIN GPJHQFIBO DCIDRMFCO NIPLGEAGO DKFJOAGFN NIPLGEAGN PKOEBIDLC"];
const pools=dailyCodes.map(line=>line.split(' '));
const today=()=>Math.floor(Date.now()/86400000);
const dateOf=day=>new Date(day*86400000).toISOString().slice(0,10);
// A slot is empty (0), a resumable run, or a final time in milliseconds.
// Older "daily" records were best-of-many and cannot establish a first finish.
const slotsFor=day=>data.official?.[day]||[0,0,0,0,0];
const timesFor=day=>slotsFor(day).map(v=>typeof v==='number'?v:0);
function syncOfficial(){
 try{
  const stored=JSON.parse(localStorage.getItem(key));
  if(stored?.official)data.official=validate(stored).official
 }catch{}
}
function storeSlots(day,slots){
 const days=data.official??={};
 days[day]=slots;
 const keys=Object.keys(days).map(Number).sort((a,b)=>b-a);
 for(const d of keys.slice(366))delete days[d]
}
function restoreOfficial(b){
 syncOfficial();
 for(const [day,incoming] of Object.entries(b.official||{})){
  if(Number(day)>today())continue;
  const existing=slotsFor(day);
  storeSlots(day,incoming.map((slot,i)=>{
   if(existing[i])return existing[i];
   if(typeof slot==='number')return slot;
   return {elapsed:slot.elapsed,since:0,token:''}
  }))
 }
}
let practice=false,runToken='';
function selectDaily(i){
 if(dayKey!==today())return daily();
 syncOfficial();
 const ms=timesFor(dayKey)[i];
 if(!ms)return start(i);
 id=level=i;practice=false;puzzle=dailyEntry(dayKey,i);
 dailyFinish(ms)
}
function beginOfficial(){
 const slots=slotsFor(dayKey),prior=slots[level];
 runToken=Date.now()+'-'+Math.random().toString(36).slice(2);
 elapsed=prior?prior.elapsed+(prior.since?Math.max(0,Date.now()-prior.since):0):0;
 slots[level]={elapsed,since:Date.now(),token:runToken};
 storeSlots(dayKey,slots);save(true)
}
function writeAttempt(ms){
 syncOfficial();
 const slots=slotsFor(dayKey);
 if(!runToken||slots[level]?.token!==runToken)return false;
 slots[level]=ms||{elapsed:Math.ceil(elapsed),since:0,token:runToken};
 storeSlots(dayKey,slots);save(true);return true
}
function isOfficial(r){
 if(!r||r!==result||mode!==3||!['finished','daily'].includes(phase)||practice||r.date!==dailyDate)return false;
 syncOfficial();
 const saved=timesFor(dayKey);
 return r.times?saved.every((v,i)=>v>0&&v===r.times[i]):saved[r.level]>0&&saved[r.level]===r.ms
}

const total=times=>times.reduce((a,b)=>a+b,0);
const dailyEntry=(day,i)=>{
 const pool=pools[i],code=pool[day%pool.length];
 const path=[...code].map(c=>{
  const m=c.charCodeAt(0)-65;
  return sides[Math.floor(m/3)]+['','2',"'"][m%3]
 });
 return [face(path.reduce(turn,solved)),path]
};
let dailyDate,result,dayKey,puzzle;
const timed=()=>mode===1||mode===3;
function daily(){
 clearInterval(tick);syncOfficial();practice=false;runToken='';result=null;phase='daily';mode=3;dayKey=today();dailyDate=dateOf(dayKey);
 const times=timesFor(dayKey),count=times.filter(Boolean).length;
 let body=`<b class="pill">📅 ${dailyDate} · ${count} / 5</b><p>${tr(startText)}</p><p>${tr('One official attempt per level. Tap a tick to see your result or practise.')}</p>`;
 body+=slots(1,levels.map((name,i)=>button('daily'+i,`<b>${times[i]?'✓':'●'} ${tr(name)}</b><span style="flex:none">${times[i]?fmt(times[i]):slotsFor(dayKey)[i]?'▶ '+tr('Resume'):'▶'}</span>`,'tier l'+i)).join(''));
 if(count===5){
  result={date:dailyDate,times:times.slice()};
  body+=`<div class="clock">🏆 ${fmt(total(times))}</div><p>${tr('Official total')}</p>`+shareButton()
 }else body+=`<p>${tr('Finish all five for a combined time.')}</p>`;
 draw('Daily Five',body)
}
function shareButton(){
 return button('result',(permitted()?'↗ ':'🔒 ')+tr('Share result'),'action')+'<div id="resultSave" role="status"></div>'
}
function mergeDay(day,times){
 const days=data.daily??={},old=days[day]||[0,0,0,0,0];
 days[day]=times.map((v,i)=>v&&old[i]?Math.min(v,old[i]):v||old[i]);
 const keys=Object.keys(days).map(Number).sort((a,b)=>b-a);
 for(const day of keys.slice(366))delete days[day]
}
function start(i){
 const go=()=>{
  id=i;puzzle=mode===3?dailyEntry(dayKey,i):bank[i];
  level=mode===3?i:puzzle[1].length-1;history=[];hint=false;dir=0;elapsed=0;phase='play';
  if(mode===3){
   syncOfficial();practice=!!timesFor(dayKey)[i];result=null;
   if(!practice)beginOfficial()
  }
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
 if(mode===3&&!practice&&!writeAttempt(0))return daily();
 draw('Pause',`<div class="clock">${fmt(elapsed)}</div>`+button('resume','▶ '+tr('Resume'),'action')+button('leave',tr(mode===3&&!practice?'Save and leave':'End attempt?'),'end'),'')
}
function play(){
 const [pattern,path]=puzzle,r=mode===3?{ms:timesFor(dayKey)[level]}:data.records[id];
 let body=mode===3?`<b class="pill l${level}">${tr(levels[level])} · ${dailyDate}</b><p>${tr(startText)}</p>`:`<b class="pill l${level}">#${id+1} · ${tr(levels[level])} · ${tr('Minimum turns')} ${level+1}</b><p>${tr(startText)}</p>`;
 if(mode===2){
  const state=history.at(-1)||solved;
  body+=slots(2,`<div>${tr('Target face')}${board(pattern)}</div><div>${tr('Your cube')}${board(face(state))}</div>`);
  body+=`<b>${tr('Turns')} · ${history.length} &nbsp; ${tr('Best moves')} · ${r?.moves||'—'}</b><p>${tr('Choose a turn, then tap a side.')}</p>`;
  body+=slots(3,dirs.map((d,i)=>button('dir'+i,arrows[i]+' '+angles[i],i===dir?'picked':'',`aria-pressed="${dir===i}" aria-label="${direction(i)}" title="${direction(i)}"`)).join(''));
  body+=slots(3,sideNames.map((s,i)=>button('side'+i,dot(i)+'<span>'+tr(s)+' ('+sides[i]+')</span>','side')).join(''));
  body+=slots(2,button('undo','↶ '+tr('Undo'),'',history.length?'':'disabled')+button('reset',tr('Try again')));
 }else{
  body+=board(pattern);
  if(timed())body+=`<div class="clock" id="soloTime">${fmt(elapsed)}</div><b>${mode===3?tr(practice?'Practice only':'Official attempt'):tr('Best time')+' · '+(r?.ms?fmt(r.ms):'—')}</b>`;
  body+=button('done','✓ '+tr('I matched it!'),'action');
  if(timed())body+=button('pause','Ⅱ '+tr('Pause'),'end')
 }
 if(!timed()){
  if(!hint)body+=watch()+button('hint',tr('Show solution'),'end');
  else {
   body+=watch()+'<b>'+tr('Practice only')+'</b>'+solution(path)
  }
  if(mode===2&&!hint)body+=`<p>${tr(rule)}</p>`
 }
 draw(modes[mode],body,mode===3?'home':'list')
}
const watch=()=>button('watch','▶ '+tr('Watch the turns'),'watch');
function solution(path){
 return moveStrip(path)+`<p>${tr(rule)}</p>`+path.map((m,i)=>{
    const f=sides.indexOf(m[0]),d=suffix.indexOf(m.slice(1));
    return `<div class="step"><strong>${m}</strong>${dot(f)}<span>${tr(sideNames[f])}</span><b>${arrows[d]} ${direction(d)}</b></div>`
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
 label(88,tr(r.times?'Daily Five':'Daily challenge'),56,'#ffdf47');
 label(148,r.date,36,'white');
 rect(44,188,812,838,48,'#eff7ff');
 if(r.times){
  r.times.forEach((ms,i)=>{
   const y=270+i*112;
   rect(84,y-38,28,28,14,['#08784c','#1863c6','#c35a00','#ca2447','#7439c3'][i]);
   ctx.font='bold 37px system-ui,sans-serif';ctx.fillStyle=navy;
   ctx.textAlign='left';ctx.fillText(tr(levels[i]),132,y,440);
   ctx.textAlign='right';ctx.fillText(fmt(ms),806,y,222)
  });
  rect(80,793,740,180,48,'#ffdf47');
  label(864,tr('Official total'),30);
  label(946,fmt(total(r.times)),74);
  return canvas
 }
 label(222,tr(levels[r.level]),29);
 rect(225,228,450,450,38,navy);
 [...r.pattern].forEach((v,i)=>rect(237+i%3*146,240+Math.floor(i/3)*146,134,134,18,paint[colours.indexOf(v)]));
 label(752,tr('Official time'),38);
 label(865,fmt(r.ms),100);
 rect(105,909,690,82,41,'#ffdf47');
 label(964,tr('Minimum turns')+' · '+r.moves,40);
 return canvas
}
// Only the built-in pattern, UTC challenge date, time and minimum go to the share sheet.
async function shareResult(r){
 if(!permitted()||!isOfficial(r))return;
 const png=resultCard(r).toDataURL('image/png'),name='cube-'+r.date+'-'+(r.times?'five':r.level+1)+'.png';
 try{
  if(navigator.share&&navigator.canShare){
   const bytes=Uint8Array.from(atob(png.split(',')[1]),ch=>ch.charCodeAt(0));
   const files=[new File([bytes],name,{type:'image/png'})];
   if(navigator.canShare({files})){await navigator.share({files});return}
  }
 }catch(e){if(e.name==='AbortError')return}
 if(!permitted()||!isOfficial(r)||!$('resultSave'))return;
 const link=document.createElement('a');
 link.href=png;link.download=name;link.textContent=tr('Save picture (PNG)');
 $('resultSave').replaceChildren(tr('Save the picture and attach it in your messaging app.'),document.createElement('br'),link);
 link.scrollIntoView({block:'nearest'})
}
function dailyFinish(ms){
 phase='finished';
 result=practice?null:{date:dailyDate,level,pattern:puzzle[0],ms,moves:puzzle[1].length};
 const t=timesFor(dayKey),complete=t.every(Boolean);
 let body=`<b class="pill l${level}">${tr(levels[level])} · ${dailyDate}</b>`+board(puzzle[0])+
  `<div class="clock">${fmt(ms)}</div>`+
  `<p><b>${tr('Minimum turns')} · ${puzzle[1].length}</b></p>`;
 if(!practice)body+=shareButton();
 body+=button('retry','↻ '+tr('Practise'),'action')+watch()+
  `<details><summary style="padding:12px;cursor:pointer">${tr('Show solution')}</summary>${solution(puzzle[1])}</details>`;
 const go=button('hub',(complete?'🏆 ':'← ')+tr('Daily Five')+' · '+(complete?fmt(total(t)):t.filter(Boolean).length+' / 5'),'action');
 draw(practice?'Practice only':'Official time',body+go,'hub')
}
function finish(){
 if(phase!=='play')return;
 clearInterval(tick);
 const raw=elapsed+performance.now()-started;
 const ms=mode===3?Math.max(10,Math.floor(raw/10)*10):mode===1?Math.max(1,Math.round(raw)):0;
 if(mode===3){
  if(!practice&&!writeAttempt(ms))return daily();
  return dailyFinish(ms)
 }
 if(!hint){record(id,{ms,moves:history.length});save()}
 phase='finished';
 let body=board(puzzle[0]);
 if(hint)body+=tr('Practice only');
 else if(ms)body+=`<div class="clock">${fmt(ms)}</div>${tr('Best time')} · ${fmt(data.records[id].ms)}`;
 else if(mode===2)body+=`${tr('Turns')} · ${history.length} / ${tr('Best moves')} · ${data.records[id].moves}`;
 draw('Matched!',body+watch()+button('retry',tr('Try again'),'action')+(mode===3?'':button('list',tr(levels[level]))),mode===3?'home':'list')
}
function free(){
 phase='free';
 draw('Free play',`<p>${tr('Choose a colour, then tap a square.')}</p>`+board(data.drawing,true)+slots(6,paint.map((c,i)=>button('ink'+i,brush===i?'✓':'','swatch',`style="--tile:${c}" aria-label="${tr(hues[i])}" aria-pressed="${brush===i}"`)).join(''))+button('reset',tr('Undo'),'end',history.length?'':'disabled')+watch())
}
function act(a){
 const i=Number(a.match(/\d+$/)?.[0]);
 if((a==='exit'||a==='list'||a==='home')&&timed()&&phase==='play')return pause();
 switch(a){
 case 'leave':if(mode===3)return daily();
 case 'exit':clearInterval(tick);box.close();return;
 case 'home':return home();
 case 'tiers':return tiers();
 case 'list':return list();
 case 'clear':{
  syncOfficial();
  const keep=data.official?.[today()];
  if(confirm(tr('Clear records?')+(keep?' '+tr('Today’s official attempts will be kept.') :''))){
   data.records={};delete data.daily;delete data.official;
   if(keep)storeSlots(today(),keep);
   save(true);home()
  }
  return
 }
 case 'pause':return pause();
 case 'resume':
  if(mode===3&&!practice){
   syncOfficial();
   if(slotsFor(dayKey)[level]?.token!==runToken)return daily();
   beginOfficial()
  }
  phase='play';clock();return play();
 case 'hub':return daily();
 case 'retry':return mode===3&&dayKey!==today()?daily():start(id);
 case 'result':{const r=result;if(isOfficial(r))protect(()=>shareResult(r));return}
 case 'watch':
  if(phase==='free')return teach(data.drawing);
  if(phase==='play'){
   if(timed())return;
   hint=true;play()
  }
  if(phase==='finished'||phase==='play')teach(puzzle[0],puzzle[1]);
  return;
 case 'done':return finish();
 case 'hint':hint=true;play();box.querySelector('.route')?.scrollIntoView({block:'nearest'});return;
 case 'undo':history.pop();return play();
 case 'reset':if(mode===4){data.drawing=history.pop()||data.drawing;save();return free()}history=[];return play()
 }
 if(a.startsWith('mode')){
  mode=i;
  if(mode===3)return daily();
  if(mode===4){brush=-1;history=[];return free()}
  return tiers()
 }
 if(a.startsWith('daily'))return selectDaily(i);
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
window.addEventListener('storage',e=>{
 if(e.key===key&&box.open&&mode===3){
  syncOfficial();
  if(phase==='daily'||(!practice&&['play','paused'].includes(phase)&&slotsFor(dayKey)[level]?.token!==runToken))daily()
 }
 if(!permitted())$('resultSave')?.replaceChildren()});
box.onclick=e=>{const b=e.target.closest('button');if(b)act(b.dataset.do)};
box.oncancel=e=>{e.preventDefault();act('exit')};
$('soloLaunch').onclick=()=>{box.showModal();home()};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&box.open)pause()});
setInterval(()=>{if(box.open&&phase==='daily'&&dayKey!==today()&&!$('adultPanel').open&&!$('confirmBox').open)daily()},30000);
// Normalise the six possible centre colours by rotating the solved cube.
// The input order is right, left, up, down, front, back.
const frames={G:'ROWYGB',B:'ORWYBG',R:'BGWYRO',O:'GBWYOR',W:'ROBGWY',Y:'ROGBYW'};
const recolour=(state,frame)=>state.map(c=>frame[colours.indexOf(c)]);
const standard=target=>[...target].map(c=>colours[frames[target[4]].indexOf(c)]).join('');
const routeCache=new Map([['GGGGGGGGG',[]],...bank]);
let table;
function indexRoutes(){
 // Mark the 124 faces proved to require nine moves before searching.
 for(let j=0;j<pools[4].length;j++){
  const [pattern,path]=dailyEntry(j,4);routeCache.set(pattern,path)
 }
 const turns=[...sides].flatMap(s=>suffix.map(d=>s+d));
 const perm=turns.map(m=>turn(points.map((_,i)=>i),m));
 const positions=front.filter((_,i)=>i!==4);
 const layers=[[[0,positions]]],codes=[0];
 // Prefixes are full cube states, packed into one bit per sequence
 // for each (sticker position, colour). Suffixes need only 8 positions.
 const masks=Array.from({length:54*6},()=>new Uint32Array(1600));
 function add(state,code,prev,left){
  if(left===0){
   const j=codes.length-1;
   codes[j]=code;codes.push(0);
   for(let k=0;k<54;k++)masks[6*k+state[k]][j>>>5]|=1<<(j&31);
   return
  }
  for(let m=0;m<18;m++){
   const f=Math.floor(m/3);
   if(f===prev||(prev%2===1&&f===prev-1))continue;
   add(perm[m].map(i=>state[i]),code*32+m+1,f,left-1)
  }
 }
 const init=solved.map(c=>colours.indexOf(c));
 for(let d=0;d<=4;d++){
  add(init,0,-1,d);
  if(!d)continue;
  const layer=[];
  for(const [code,p] of layers[d-1]){
   const prev=Math.floor(((code&31)-1)/3);
   for(let m=0;m<18;m++){
    const f=Math.floor(m/3);
    if((!code&&f===5)||f===prev||(prev%2===1&&f===prev-1))continue;
    layer.push([code*32+m+1,p.map(k=>perm[m][k])])
   }
  }
  layers.push(layer)
 }
 codes.pop();
 const words=Math.ceil(codes.length/32);
 if(words>masks[0].length)throw Error('Prefix index too small');
 function unpack(n){
  const result=[];
  for(;n;n>>>=5)result.push(turns[(n&31)-1]);
  return result
 }
 return target=>{
  const [a,b,c,d,e,f,h,i]=[...target].filter((_,j)=>j!==4).map(v=>colours.indexOf(v));
  for(const layer of layers)for(const [tail,p] of layer){
   const A=masks[p[0]*6+a],B=masks[p[1]*6+b],C=masks[p[2]*6+c],D=masks[p[3]*6+d],
         E=masks[p[4]*6+e],F=masks[p[5]*6+f],H=masks[p[6]*6+h],I=masks[p[7]*6+i];
   for(let j=0;j<words;j++){
    const bits=A[j]&B[j]&C[j]&D[j]&E[j]&F[j]&H[j]&I[j];
    if(bits){
     const k=j*32+31-Math.clz32(bits&-bits);
     return unpack(codes[k]).reverse().concat(unpack(tail))
    }
   }
  }
  throw Error('No route found')
 }
}
function findPath(target){
 const pattern=standard(target);
 if(!routeCache.has(pattern)){
  table??=indexRoutes();
  if(!routeCache.has(pattern))routeCache.set(pattern,table(pattern))
 }
 const path=routeCache.get(pattern);
 if(face(recolour(path.reduce(turn,solved),frames[target[4]]))!==target)throw Error('Invalid route');
 return path
}
// The viewer uses the same 54 sticker coordinates and face permutations as
// the puzzle checker. Only the turning layer rotates. The camera stays fixed.
const viewer=document.createElement('dialog');
viewer.id='cubeLesson';viewer.dataset.user='';viewer.setAttribute('aria-labelledby','lessonTitle');
document.body.append(viewer);
style.textContent+=`
#cubeLesson{width:min(96vw,495px);max-width:96vw;max-height:96dvh;padding:clamp(10px,3vw,18px);background:#f6faff;text-align:center;overscroll-behavior:contain}
#cubeLesson::backdrop{background:#122945d9}
#cubeLesson .lessonBar,#cubeLesson .controls,#cubeLesson .route{display:flex;align-items:center;justify-content:space-between;gap:6px}
#cubeLesson h2{font-size:20px;margin:0}
#cubeLesson button{min-width:42px;padding:5px 8px}
#cubeLesson .setup{display:flex;gap:8px;justify-content:space-evenly;margin:10px 0;font-size:14px}
#cubeLesson .setup span{display:flex;align-items:center;gap:4px;flex-wrap:wrap;justify-content:center}
#cubeLesson i{display:inline-block;width:17px;height:17px;border:2px solid #172947;border-radius:50%;background:var(--tile)}
#cubeLesson .stage{display:flex;align-items:center;justify-content:space-evenly;gap:4px;background:#e2edfa;border-radius:18px;padding:8px 6px}
#cubeLesson canvas{width:min(66%,34vh);height:auto;aspect-ratio:1}
#cubeLesson .aim{width:29%;max-width:110px;font-size:13px}
#cubeLesson .face{background:#172947;border-radius:9%;padding:4%;width:100%;display:grid;grid-template-columns:repeat(3,1fr);gap:3%;aspect-ratio:1;margin:7px auto}
#cubeLesson .face i{border:0;width:auto;height:auto;border-radius:15%}
#cubeLesson .move{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap;font-size:17px;font-weight:bold;min-height:42px;margin:5px 0}
#cubeLesson .move em{font-size:26px;font-style:normal}
#cubeLesson .route{justify-content:center;flex-wrap:wrap;gap:4px;margin:8px 0}
#cubeLesson .route span{border-radius:6px;min-width:24px;padding:4px;font-weight:bold;background:#e3edf8}
#cubeLesson .route .past{background:#baeed9}
#cubeLesson .route .now{background:#ffdf47;outline:2px solid #172947}
#cubeLesson .controls button{flex:1;font-size:19px}
#cubeLesson .controls .primary{flex:2;font-size:15px}
#cubeLesson .foot{display:flex;justify-content:center;gap:9px;margin-top:13px}
#cubeLesson p{font-size:14px;margin:8px 0}
#cubeLesson .slower{background:#d6eaff}
#grid.scrollOnly{cursor:help}
#solo .watch{background:#d7eaff;margin:12px auto;width:100%}
@media(max-height:500px) and (orientation:landscape){
 #cubeLesson{width:96vw;display:none}
 #cubeLesson[open]{display:grid;grid-template-columns:40% 1fr;gap:6px 14px}
 #cubeLesson .lessonBar{grid-column:1/-1}
 #cubeLesson .stage{grid-column:1;grid-row:2/7}
 #cubeLesson .stage canvas{width:65%}
 #cubeLesson .foot,#cubeLesson .setup,#cubeLesson .route,#cubeLesson p{margin:2px}
}
`;
// A half turn has one move index and one final state. Hold at exactly 90°
// from 45% to 55% of its duration, then finish the same turn.
function turnFraction(t,half){
 function ease(x){
  const p=Math.min(1,Math.max(0,x));
  return p*p*(3-2*p)
 }
 if(!half)return ease((t-.21)/.66);
 if(t<=.45)return .5*ease((t-.12)/.33);
 if(t<=.55)return .5;
 return .5+.5*ease((t-.55)/.33)
}
function renderCube(canvas,state,move,progress){
 const c=canvas.getContext('2d'),size=canvas.width;
 c.clearRect(0,0,size,size);
 const yaw=.54,pitch=.42,s=Math.sin(yaw),u=Math.cos(yaw),v=Math.sin(pitch),w=Math.cos(pitch);
 const eye=[s*w,v,u*w],scale=size*.193;
 function project([x,y,z]){
  return [size/2+scale*(x*u-z*s),size/2+scale*(v*(s*x+u*z)-w*y)]
 }
 const f=move?sides.indexOf(move[0]):-1,axis=f>>1,sign=f%2?-1:1;
 const angle=move?-sign*progress*Math.PI/2*(move[1]==='2'?2:move[1]==="'"?-1:1):0;
 function rotate(p){
  const a=(axis+1)%3,b=(axis+2)%3,q=p.slice();
  q[a]=p[a]*Math.cos(angle)-p[b]*Math.sin(angle);
  q[b]=p[a]*Math.sin(angle)+p[b]*Math.cos(angle);return q
 }
 function square(center,k,r,turning,fill,line,width){
  const a=(k+1)%3,b=(k+2)%3;
  c.beginPath();
  for(const [dx,dy] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
   const p=center.slice();p[a]+=r*dx;p[b]+=r*dy;
   c.lineTo(...project(turning?rotate(p):p))
  }
  c.closePath();c.fillStyle=fill;c.fill();
  c.lineJoin='round';c.lineWidth=width;c.strokeStyle=line;c.stroke()
 }
 const ink='#142746';
 const layers=!move?[false]:eye[axis]*sign>0?[false,true]:[true,false];
 for(const moving of layers){
  if(move){
   const center=[0,0,0];center[axis]=sign*.5;
   square(center,axis,1.5,moving,ink,ink,2)
  }
  points.forEach((point,i)=>{
   if(moving!==Boolean(move&&point[axis]*sign>=1))return;
   const k=point.findIndex(n=>Math.abs(n)===2),normal=[0,0,0];
   normal[k]=Math.sign(point[k]);
   const n=moving?rotate(normal):normal;
   if(n[0]*eye[0]+n[1]*eye[1]+n[2]*eye[2]<=0)return;
   const pos=point.slice();pos[k]*=.75;
   square(pos,k,.5,moving,ink,ink,2);
   square(pos,k,.461,moving,paint[colours.indexOf(state[i])],moving?'#fff5a3':ink,moving?4:2)
  })
 }
}
let cancelLesson=()=>{};
viewer.onclose=()=>{if(!viewer.open)cancelLesson()};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&viewer.open)$('lessonPlay')?.dataset.playing==='yes'&&$('lessonPlay').click()});
function teach(target,known,location=''){
 cancelLesson();
 const frame=frames[target[4]],path=known||findPath(target);
 const states=[recolour(solved,frame)];
 for(const m of path)states.push(turn(states.at(-1),m));
 if(face(states.at(-1))!==target)throw Error('Wrong final face');
 const badge=k=>dot(colours.indexOf(frame[k]));
 const faceName=k=>badge(k)+tr(hues[colours.indexOf(frame[k])]);
 const ctrl=(id,label,icon,cls='')=>`<button id="${id}" class="${cls}" aria-label="${tr(label)}" title="${tr(label)}">${icon}</button>`;
 viewer.innerHTML=`<div class="lessonBar"><h2 id="lessonTitle">${location||tr('Animated solution')}</h2>${ctrl('lessonClose','Close','×')}</div>
 <div class="setup"><span>${tr('Front face')} (F) ${faceName(4)}</span><span>${tr('Upper face')} (U) ${faceName(2)}</span></div>
 <div class="stage"><canvas width="512" height="512" aria-label="${tr('Your cube')}"></canvas><div class="aim"><b>${tr('Target face')}</b>${board(target)}<strong id="lessonCount"></strong></div></div>
 ${moveStrip(path)}
 <div class="move" id="lessonMove" aria-live="polite"></div>
 ${path.length?`<div class="controls">${ctrl('lessonPrev','Previous turn','❮')}${ctrl('lessonPlay','Play','▶','primary')}${ctrl('lessonNext','Next turn','❯')}</div>
 <div class="foot">${ctrl('lessonReset','Restart','↺ '+tr('Restart'))}${ctrl('lessonSlow','Slow','🐢 '+tr('Slow'))}</div>`:''}
 <p>${path.length?tr('Start solved and keep the cube facing you. Read each arrow looking at the named side.'):tr('No turns needed. Hold the solved cube as shown.')}</p>`;
 const canvas=viewer.querySelector('canvas'),steps=[...viewer.querySelectorAll('.route span')];
 let at=0,t=0,playing=false,one=false,slow=true,raf=0,last=0;
 const count=path.length,playBtn=$('lessonPlay');
 function describe(){
  const m=path[at];
  $('lessonCount').textContent=count?(m?at+1:count)+' / '+count:'✓';
  steps.forEach((el,i)=>el.className=i<at?'past':i===at?'now':'');
  if(m){
   const k=sides.indexOf(m[0]),d=suffix.indexOf(m.slice(1));
   $('lessonMove').innerHTML=badge(k)+tr(sideNames[k])+' ('+m+') <em>'+arrows[d]+'</em> '+direction(d)
  }else $('lessonMove').textContent='✓ '+tr('Matched!');
  if(!count)return;
  $('lessonPrev').disabled=at===0&&t===0;
  $('lessonNext').disabled=at===count;
  $('lessonSlow').classList.toggle('slower',slow);
  $('lessonSlow').setAttribute('aria-pressed',String(slow));
  const label=tr(playing?'Pause':at===count?'Replay':'Play');
  playBtn.textContent=(playing?'Ⅱ ':at===count?'↻ ':'▶ ')+label;
  playBtn.setAttribute('aria-label',label);playBtn.title=label;
  playBtn.dataset.playing=playing?'yes':'no'
 }
 function paintFrame(){
  renderCube(canvas,states[at],path[at],turnFraction(t,path[at]?.endsWith('2')))
 }
 function stop(){cancelAnimationFrame(raf);playing=false;last=0}
 function animate(now){
  if(!playing||!viewer.open)return;
  if(last)t+=(now-last)/(path[at].endsWith('2')?(slow?3300:1900):(slow?1900:970));
  last=now;
  if(t>=1){
   t=0;at++;
   if(one||at===count)stop();
   describe()
  }
  paintFrame();
  if(playing)raf=requestAnimationFrame(animate)
 }
 function run(single){
  stop();if(at===count){at=0;t=0}
  one=single;playing=true;describe();paintFrame();raf=requestAnimationFrame(animate)
 }
 function jump(n){stop();at=n;t=0;describe();paintFrame()}
 cancelLesson=stop;
 $('lessonClose').onclick=()=>{stop();viewer.close()};
 if(count){
  playBtn.onclick=()=>{if(playing){stop();describe()}else run(false)};
  $('lessonNext').onclick=()=>{if(playing||t>0)jump(Math.min(at+1,count));else run(true)};
  $('lessonPrev').onclick=()=>jump(Math.max(0,at-1));
  $('lessonReset').onclick=()=>jump(0);
  $('lessonSlow').onclick=()=>{slow=!slow;describe()}
 }
 viewer.showModal();viewer.scrollTop=0;jump(0)
}
function bindLesson(el){
 let start=null;
 const enabled=()=>!viewer.open&&!runClock&&active===null&&(el===g?!inkEnabled:(!zoomed||pan));
 el.addEventListener('pointerdown',e=>{
  start=enabled()&&e.isPrimary&&e.button===0?{id:e.pointerId,x:e.clientX,y:e.clientY}:null
 });
 const moved=e=>!start||start.id!==e.pointerId||Math.hypot(start.x-e.clientX,start.y-e.clientY)>8;
 el.addEventListener('pointermove',e=>{if(moved(e))start=null});
 el.addEventListener('pointercancel',()=>start=null);
 el.addEventListener('pointerup',e=>{
  const tap=!moved(e);start=null;
  if(!tap||!enabled())return;
  const rect=el.getBoundingClientRect(),n=side/3;
  const x=Math.floor((e.clientX-rect.left)*n/rect.width),y=Math.floor((e.clientY-rect.top)*n/rect.height);
  if(x<0||y<0||x>=n||y>=n)return;
  const offset=3*(y*side+x);
  const target=[0,1,2].map(j=>pixels.slice(offset+j*side,offset+j*side+3)).join('');
  teach(target,null,tr('Row')+' '+(y+1)+' · '+tr('Column')+' '+(x+1))
 })
}
bindLesson(g);bindLesson($('zoomCanvas'));

window.addEventListener('pagehide',()=>{if(box.open)pause()});
})();

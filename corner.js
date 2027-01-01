// Embedded scanner and standalone two-view trial share one implementation.
// Load cube-check.js, solver/complete.js and tracker.js before this file.
(function install(host,options,release){
  'use strict';
  const mounted=!!host,diagnostics=!mounted||options.diagnostics===true;
  if(!mounted){
    const mounts=new WeakMap();
    window.CubeScan=Object.freeze({mount(element,settings={}){
      if(!(element instanceof HTMLElement))throw new TypeError('Scanner host must be an element');
      if(!window.CubeComplete||!window.GridTrack||!window.CubeCheck)throw Error('Missing scanner dependencies');
      mounts.get(element)?.close();
      const api=install(element,settings,()=>mounts.delete(element));
      mounts.set(element,api);
      return api;
    }});
    if(!document.getElementById('corner')||!document.getElementById('two')||!window.CubeComplete||!window.GridTrack)return;
  }
  const controller=new AbortController(),{signal}=controller;
  const timers=new Set(),urls=new Set();
  function later(fn,ms){
    if(signal.aborted)return;
    const id=window.setTimeout(()=>{timers.delete(id);fn()},ms);
    timers.add(id);
  }
  const shell=mounted?document.createElement('div'):null;
  const root=mounted?shell.attachShadow({mode:'open'}):document;
  const $=id=>root.getElementById(id);
  const video=mounted?document.createElement('video'):document.querySelector('video');
  const locales=['en','cy','es','zh-Hans','ja'];
  const locale=mounted&&locales.includes(options.language)?options.language:'en';
  if(mounted){
    const style=document.createElement('style');
    style.textContent=`.live-bar{display:flex;justify-content:space-between;gap:6px;align-items:center;margin-bottom:8px;font-size:14px;color:#273942}#scan-torch{padding:6px 14px;min-height:44px;color:#15181b;flex:none}
#corner .rescan-guide{display:block;width:min(64%,24vh,200px);margin:10px auto}#corner .rescan-guide+p{text-align:center}#corner .choices button:disabled{opacity:.14}
.scan-setup{position:fixed;inset:0;z-index:10;width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:safe center;gap:clamp(9px,2.6vh,22px);padding:18px;border:0;border-radius:0;background:#191b20;color:white;overflow:auto;touch-action:manipulation}
.scan-setup:active{transform:none}
.scan-setup small{color:#ffd3a6;font-size:16px;margin:0}
.scan-setup strong{font-size:clamp(26px,8vw,42px);line-height:1.1;text-wrap:balance}
.scan-setup svg{display:block;width:min(78vw,42vh,340px);flex:none}
.scan-setup span{font-size:clamp(16px,5vw,22px);font-weight:600}
.scan-setup b{background:#fff;color:#15181b;padding:15px 24px;border-radius:50px;font-size:clamp(15px,4.5vw,19px)}
@media(max-height:480px) and (orientation:landscape){.scan-setup{display:grid;grid-template-columns:40% 1fr;align-content:center;gap:10px}.scan-setup svg{grid-column:1;grid-row:1/5;width:min(100%,70vh);margin:auto}.scan-setup strong{font-size:24px}.scan-setup span{font-size:16px}.scan-setup b{font-size:15px}}
*{box-sizing:border-box}.scanner{margin:0;min-height:100%;background:#fff0e0;color:#15181b;font:16px CSPPoppins,system-ui,sans-serif;letter-spacing:-.015em}
main{margin:auto;padding:14px;max-width:510px}header,.row{display:flex;gap:8px;align-items:center;justify-content:space-between}
header{font-weight:900;letter-spacing:.06em;font-size:13px}h1{font-size:27px;font-weight:700;letter-spacing:-.05em;margin:14px 0 4px}
p{margin:8px 0;line-height:1.4}button,select{font:inherit;font-weight:700;color:inherit;letter-spacing:-.03em;border:0;border-radius:50px;background:#f0f2f6;padding:10px 14px;min-height:48px;cursor:pointer}
button:active{transform:scale(.98)}button:focus-visible{outline:3px solid #195fb7;outline-offset:2px}
button:disabled{opacity:.55;cursor:default}button[aria-pressed=true],.primary{background:#191b20;color:#fff}
.row>*{flex:1;min-width:0}.stack{display:grid;gap:12px;margin:14px 0}
section{padding:16px;border-radius:19px;background:white;margin:14px 0}
small{display:block;margin:10px 0;color:#545961}#notice{font-weight:700;color:#913518}
[hidden]{display:none!important}
#corner canvas{display:block;margin:auto;width:min(100%,48vh);border-radius:14px;touch-action:pan-y}
#corner p{font-weight:650}#corner .bottom{display:grid;gap:5px;grid-template-columns:repeat(3,1fr);width:min(100%,230px);margin:14px auto}
.bottom button{min-height:0;padding:0;aspect-ratio:1;display:grid;place-items:center;border-radius:14%;box-shadow:inset 0 0 0 1px #15181b26}
.bottom .ask{outline:4px dashed #132846;outline-offset:-8px}
#corner .choices{display:grid;grid-template-columns:repeat(6,1fr);gap:4px}
#corner .choices button{padding:0;border-radius:14px;box-shadow:inset 0 0 0 1px #15181b26}
#corner canvas[data-fit=true]{touch-action:none}
.bottom button:disabled{opacity:1;cursor:default}.bottom .ask{outline-color:#182c48;font-weight:900}.bottom .ask[aria-label$="?"]{background:#ffe354!important}#confirm-base,.repair{width:100%;margin:8px 0}.face-tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}.face-tabs button{padding:4px;font-size:14px}#corner .choices{margin:10px 0}
    .exit{position:sticky;top:0;z-index:14;float:right;width:46px;height:46px;min-height:46px;margin:4px 0;padding:0;border-radius:50%;background:#fff;font-size:24px;font-weight:400}
    .exit.setup-exit{position:fixed;top:calc(10px + env(safe-area-inset-top,0px));right:calc(10px + env(safe-area-inset-right,0px));margin:0;width:46px;height:46px;min-height:46px;padding:0;font-size:26px}
    .scanner .scan-setup{padding-top:calc(66px + env(safe-area-inset-top,0px));padding-bottom:calc(18px + env(safe-area-inset-bottom,0px))}
    .exit:active{transform:none}.scanner{display:flow-root}
    #title{clear:both}#corner .choices button{overflow-wrap:anywhere}
    `;
    const main=document.createElement('main');
    main.className='scanner';main.lang=locale;
    main.innerHTML='<button type="button" class="exit" id="exit">×</button><h1 id="title"></h1><div id="notice" role="alert"></div><section id="corner"></section>';
    if(diagnostics){
      const log=document.createElement('details');log.id='log';log.hidden=true;
      log.innerHTML='<summary>JSON</summary><textarea readonly></textarea>';main.append(log);
    }
    video.muted=true;video.playsInline=true;video.hidden=true;
    root.append(style,main,video);host.append(shell);
    $('exit').ariaLabel=['Close','Cau','Cerrar','关闭','閉じる'][locales.indexOf(locale)];
    $('exit').onclick=()=>close();
  }
  const languageIndex=()=>mounted?locales.indexOf(locale):+$('lang').value;
  const faces='URFDLB';
  // Camera rows run from the far edge towards the viewer. In view 1
  // the near edge of white touches green (L), in view 2 it touches blue (R).
  const holds=['ULF','URB'], topRows=[2,5,8,1,4,7,0,3,6];
  const slots=holds.map((hold,v)=>Array.from({length:27},(_,i)=>
    i<9?topRows[v?8-i:i]:9*faces.indexOf(hold[Math.floor(i/9)])+i%9));
  const cubeIndex=(view,i)=>slots[view-1][i];
  const cameraIndex=(view,at)=>slots[view-1].indexOf(at);
  const colours=['#ffffff','#1465cf','#db183b','#ffdf21','#18ae64','#ff8314'];
  const ink=i=>[1,2].includes(i)?'white':'#10233f';
  const strings={
  names:'White,Blue,Red,Yellow,Green,Orange|Gwyn,Glas,Coch,Melyn,Gwyrdd,Oren|Blanco,Azul,Rojo,Amarillo,Verde,Naranja|白,蓝,红,黄,绿,橙|白,青,赤,黄,緑,オレンジ',
  title:'Camera trial|Prawf camera|Prueba de cámara|相机测试|カメラテスト',
  reset:'Start again|Dechrau eto|Reiniciar|重新开始|最初から',
  resume:'Resume camera|Ailddechrau’r camera|Reanudar cámara|继续拍摄|カメラを再開',
  error:'Camera unavailable. Check permission and HTTPS or enter by hand.|Camera ddim ar gael. Gwiria ganiatâd a HTTPS neu rho’r lliwiau â llaw.|Comprueba el permiso y HTTPS o introduce a mano.|请检查相机权限和 HTTPS，或手动输入。|カメラの許可とHTTPSを確認するか手入力してください。',
  };
  const t=k=>strings[k].split('|')[languageIndex()];
  const nameOf=f=>t('names').split(',')[faces.indexOf(f)];
  const median=a=>a.sort((x,y)=>x-y)[a.length>>1];
  const mid=rows=>[0,1,2].map(i=>median(rows.map(row=>row[i])));
  function lab(rgb){
    const [r,g,b]=rgb.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
    const f=v=>v>.008856?Math.cbrt(v):7.787*v+16/116;
    const x=f((.4124*r+.3576*g+.1805*b)/.95047),y=f(.2126*r+.7152*g+.0722*b),z=f((.0193*r+.1192*g+.9505*b)/1.08883);
    return [116*y-16,500*(x-y),200*(y-z)];
  }
  const delta=(a,b)=>Math.hypot(.65*(a[0]-b[0]),a[1]-b[1],a[2]-b[2]);
  const defaults=colours.map(c=>lab(c.slice(1).match(/../g).map(x=>parseInt(x,16))));
  function rate(sample,palette){
    const costs=palette.map(p=>delta(sample.centre,p));
    const [a,b]=[0,1,2,3,4,5].sort((i,j)=>costs[i]-costs[j]);
    return {costs,value:faces[a],unsure:costs[a]>22||costs[b]-costs[a]<9||sample.spread>10};
  }
  function button(label,click){
    const b=document.createElement('button');
    b.type='button';b.textContent=label;b.onclick=click;return b;
  }
  function colour(b,f){
    const i=faces.indexOf(f);
    b.style.background=colours[i]||'#e6edf6';b.style.color=ink(i);
    b.setAttribute('aria-label',i<0?'?':nameOf(f));
  }
  function notify(value,kind){
    if(!mounted)emit(value,kind);
  }
  function expire(){if(!mounted)invalidate()}
  let savedSecond=null;
  const evidence=[[],[]];
  let animateBase=false;
  const copy={
    moreColours:'Other colours|Lliwiau eraill|Otros colores|其他颜色|他の色',
    recheck:'Check the rings. Tap any mistakes, then confirm this view.|Gwiria’r cylchoedd. Tapia unrhyw wallau, yna cadarnha’r olwg hon.|Revisa los círculos. Corrige los errores y confirma esta vista.|检查圆圈，改正错误后确认此视图。|丸印を確認し、間違いを直してから確定してください。',
    reviewView:'Check scan|Gwiria sgan|Revisa el escaneo|检查扫描|スキャンを確認',
    sidesOnly:'Check the two sides. We’ll check the top after scan 2.|Gwiria’r ddwy ochr. Byddwn yn gwirio’r wyneb uchaf ar ôl sgan 2.|Revisa los dos lados. Revisaremos la cara superior después del segundo escaneo.|检查两个侧面。第二次扫描后再检查顶面。|左右の面を確認してください。上面は2回目のスキャン後に確認します。',
    reviewTap:'Tap any wrong square, then choose its colour.|Tapia unrhyw sgwâr anghywir, yna dewis ei liw.|Toca una casilla incorrecta y elige su color.|点按错误的方格，然后选择颜色。|違うマスをタップして色を選んでください。',
    reviewMarked:'Check the rings first. Tap any square to change its colour.|Gwiria’r cylchoedd yn gyntaf. Tapia sgwâr i newid ei liw.|Revisa los círculos primero. Toca una casilla para cambiar su color.|先检查带圈的方格。点按方格即可修改颜色。|丸の付いたマスから確認し、タップして色を直してください。',
    reviewOK:'Looks right|Mae’n iawn|Todo correcto|看起来正确|これで合っています',
    withGaps:'Continue with gaps|Parhau gyda bylchau|Continuar con huecos|暂时跳过未知格|不明なまま進む',
    applyBase:'Check my corrections|Gwirio fy nghywiriadau|Comprobar mis correcciones|检查我的修改|修正を確認',
    draftBase:'Tap any square, then choose its colour. Check when you’ve finished.|Tapia sgwâr, yna dewis ei liw. Gwiria pan fyddi wedi gorffen.|Toca una casilla y elige su color. Comprueba al terminar.|点按方格并选择颜色。全部改好后再检查。|マスをタップして色を選び、すべて直したら確認してください。',
    discardBase:'Cancel edits|Canslo’r newidiadau|Cancelar cambios|取消修改|変更を取り消す',
    retryBase:'These colours don’t fit the scans. Check the base again or rescan.|Nid yw’r lliwiau’n cyfateb i’r sganiau. Gwiria’r gwaelod eto neu ailsgania.|Los colores no coinciden. Revisa la base o vuelve a escanear.|颜色与扫描结果不符。请检查底面或重新扫描。|読み取り結果と合いません。底面を確認するか、再スキャンしてください。',
    setupTip:'Use even light and a clear, matt grey surface. Holding the cube? Shift your grip to show hidden squares.|Defnyddia olau cyson ac arwyneb llwyd di-sglein clir. Symuda dy fysedd i ddangos pob sgwâr.|Usa luz uniforme y una superficie gris mate despejada. Si sujetas el cubo, mueve los dedos para mostrar las casillas.|请使用均匀光线和整洁的哑光灰色表面。手持时请移动手指，露出被挡住的色块。|明るさが均一で、物のない灰色のつや消しの面を使ってください。手に持つ場合は指をずらしてください。',
    dimTip:'Some squares are too dark. Try the torch.|Mae rhai sgwariau’n rhy dywyll. Rho fwy o olau neu dapio Golau i ffwrdd.|Hay casillas oscuras. Prueba con más luz o activa la linterna.|有些色块太暗。请增加光线或打开补光灯。|暗いマスがあります。明るい場所で試すかライトをつけてください。',
    brighter:'Some squares are too dark. Try brighter, even light.|Mae rhai sgwariau’n rhy dywyll. Rho fwy o olau cyson.|Hay casillas oscuras. Usa más luz uniforme.|请增加均匀光照。|明るさが均一な場所で試してください。',
    solveHold:'After confirming, hold white on top and green in front.|Ar ôl cadarnhau, dal wyn ar y brig a gwyrdd o dy flaen.|Tras confirmar, coloca el blanco arriba y el verde al frente.|确认后，白色朝上，绿色朝前。|確認後は白を上、緑を手前にしてください。',
    orient:'Yellow on top. Blue towards you. Orange on the left.|Melyn ar y brig. Glas tuag atat. Oren ar y chwith.|Amarillo arriba, azul hacia ti y naranja a la izquierda.|黄色朝上，蓝色朝向自己，橙色在左。|黄色を上、青を手前、オレンジを左に。',
    checkRing:'Check the ringed square first.|Gwiria’r sgwâr yn y cylch yn gyntaf.|Comprueba primero la casilla marcada.|请先检查圈出的色块。|丸印のマスから確認してください。',
    turnGrip:'Turn the whole cube. Keep white on top.|Tro’r ciwb cyfan. Cadwa wyn ar y brig.|Gira todo el cubo sin mover la cara blanca de arriba.|请转动整个魔方，白色朝上。|白を上にしてキューブ全体を回してください。',
    glare:'The light is washing out colours. Tap Light on to switch it off.|Mae’r golau’n cuddio’r lliwiau. Diffodda’r golau.|La luz borra los colores. Apágala.|灯光太强，请关灯。|光が強すぎます。ライトを消してください。',
    retakeFirst:'Rescan view 1|Ailsganio golwg 1|Repetir escaneo 1|重新扫描视角 1|1枚目を再スキャン',
    retryHint:'The readings disagree. Try this view again. The other view is saved.|Nid yw’r lliwiau’n cyfateb. Ailsgania’r olygfa hon. Mae’r llall wedi’i chadw.|Las lecturas no coinciden. Repite esta vista. La otra está guardada.|读数不一致。请重扫此视角，另一视角已保留。|読み取りが一致しません。この面を再スキャンしてください。もう一方は保存済みです。',
    deduced:'worked out|wedi cyfrifo|deducidas|已推断|推定',
    unresolved:'These readings still disagree. You can check another square or rescan.|Mae’r darlleniadau’n dal i anghytuno. Gelli wirio sgwâr arall neu ailsganio.|Las lecturas no coinciden. Revisa otra casilla o vuelve a escanear.|读数仍有冲突。可检查另一格或重新扫描。|読み取り結果が一致しません。別のマスを確認するか、再スキャンしてください。',
    copyLog:'Copy JSON|Copïo JSON|Copiar JSON|复制 JSON|JSON をコピー',
    copied:'Copied|Copïwyd|Copiado|已复制|コピー済み',
    saveLog:'Save JSON|Cadw JSON|Guardar JSON|保存 JSON|JSON を保存',
    lightOn:'Light on|Golau ymlaen|Luz encendida|灯已开|ライト点灯',
    lightOff:'Light off|Golau wedi diffodd|Luz apagada|灯已关|ライト消灯',
    lightFailed:'Light unavailable|Dim golau ar gael|Luz no disponible|灯不可用|ライト使用不可',
    diagram:'Show diagram|Dangos diagram|Mostrar diagrama|显示示意图|図を表示',
    focusTitle:'Check one square|Gwiria un sgwâr|Revisa una casilla|检查一格|1マス確認',
    focusGuide:'Match these centres. Tilt the cube until the ringed square is clear. Both scans are saved.|Cyfateba’r canolau. Gogwydda’r ciwb nes bod y sgwâr yn y cylch yn glir. Mae’r ddau sgan wedi’u cadw.|Alinea los centros. Inclina el cubo hasta ver bien la casilla marcada. Conservamos ambas vistas.|对准中心，稍微倾斜魔方，让圈内色块清晰。两次扫描均已保留。|中心色を合わせ、丸で囲んだマスがよく見えるように傾けてください。両方のスキャンは保持されます。',
    focusStart:'Scan the ringed square|Sgania’r sgwâr yn y cylch|Escanear la casilla marcada|扫描圈内色块|丸のマスをスキャン',
    focusManual:'Choose its colour|Dewisa ei liw|Elegir su color|选择颜色|色を選ぶ',
    focusNext:'Check another square|Gwiria sgwâr arall|Revisar otra casilla|检查另一格|別のマスを確認',
    excess:'Too many {colour} squares. Tilt slightly to recheck.|Gormod o sgwariau {colour}. Gogwydda ychydig i wirio eto.|Demasiadas casillas de color {colour}. Inclina un poco para comprobar.|{colour}色块过多。请稍微倾斜以重新检查。|{colour}のマスが多すぎます。少し傾けて再確認してください。',
    closer:'Move closer so the cube fills the guide.|Symuda’n nes nes bod y ciwb yn llenwi’r canllaw.|Acércate hasta que el cubo llene la guía.|靠近一点，让魔方填满引导框。|ガイドいっぱいにキューブが映るまで近づいてください。',
    looking:'Looking for the cube|Chwilio am y ciwb|Buscando el cubo|正在寻找魔方|キューブを探しています',
    foundGrid:'Cube found|Wedi dod o hyd i’r ciwb|Cubo detectado|已找到魔方|キューブを検出',
    frameCube:'Move the cube to the middle. Keep all corners in view or tap Adjust by hand.|Symuda’r ciwb i’r canol. Cadwa’r corneli yn y golwg neu addasa â llaw.|Centra el cubo. Muestra todas las esquinas o ajusta a mano.|将魔方居中，露出全部顶角，或手动调整。|中央に全ての角を収めるか、手動で調整してください。',
    shadeHint:'Side in shadow. Turn away from the window or add light.|Ochr mewn cysgod. Tro oddi wrth y ffenestr neu ychwanega olau.|Cara en sombra. Gira el cubo y el móvil juntos o añade luz.|侧面过暗。请避开逆光或补光。|側面が暗いです。逆光を避けるか照明を足してください。',
    retakeSecond:'Rescan view 2|Ailsganio golwg 2|Repetir escaneo 2|重新扫描视角 2|2枚目を再スキャン',
    clash:'The colours don’t fit together. We’ve kept scan 1. Match this view and scan again.|Nid yw’r lliwiau’n cyd-fynd. Rydym wedi cadw sgan 1. Ailsgania’r olwg hon.|Los colores no encajan. Guardamos el primer escaneo. Repite esta vista.|颜色不匹配。已保留第一次扫描。请按图重新扫描。|色が一致しません。1枚目は保存済みです。この向きでもう一度スキャンしてください。',
    unclear:'Too many squares are unclear. We’ve kept scan 1. Try this view again.|Mae gormod o sgwariau’n aneglur. Rydym wedi cadw sgan 1. Rho gynnig arall ar yr olwg hon.|Hay demasiadas dudas. Conservamos el primer escaneo. Repite esta vista.|不确定的色块过多。已保留第一次扫描。请重新扫描此视角。|不明な色が多すぎます。1枚目は保存済みです。この向きでもう一度スキャンしてください。',
    two:'Live scan · 2 views|Sgan byw · 2 olwg|Escaneo en vivo · 2 vistas|实时扫描 · 两个视角|ライブスキャン · 2方向',
    one:'White on top. Green on the left, red on the right.|Gwyn ar y brig. Gwyrdd ar y chwith, coch ar y dde.|Blanco arriba. Verde a la izquierda y rojo a la derecha.|白色朝上，左绿右红。|白を上に、左に緑、右に赤。',
    scan:'Scan|Sgan|Escaneo|扫描|スキャン',
    ready:'Get ready|Paratoa|Prepárate|准备好|準備しよう',
    matchCentres:'Match the three centres|Cyfateba’r tri chanol|Haz coincidir los tres centros|对齐三个中心色块|3つの中心の色を合わせよう',
    firstScan:'Tap anywhere to start scan 1|Tapia unrhyw le i ddechrau sgan 1|Toca para iniciar el primer escaneo|轻触任意位置开始首次扫描|画面をタップして1回目を開始',
    rotate:'Rotate your cube 180°|Tro’r ciwb 180°|Gira el cubo 180°|将魔方旋转 180°|キューブを180°回す',
    other:'Keep white on top. Blue on the left, orange on the right.|Cadwa wyn ar y brig. Glas ar y chwith, oren ar y dde.|Mantén el blanco arriba. Azul a la izquierda y naranja a la derecha.|白色保持朝上，左蓝右橙。|白を上にしたまま、左に青、右にオレンジ。',
    nextScan:'Tap anywhere to start scan 2|Tapia unrhyw le i ddechrau sgan 2|Toca para iniciar el segundo escaneo|轻触任意位置开始第二次扫描|画面をタップして2回目を開始',
    target:'Show the ringed square|Dangos y sgwâr yn y cylch|Muestra la casilla marcada|对准圆圈中的色块|丸で囲んだマスを見せてください',
    steady:'Hold still|Dal yn llonydd|No te muevas|保持稳定|そのまま静止',
    welcome:'Scan two views. The app combines them, then you check the base.|Sgania ddwy olwg. Bydd yr ap yn eu cyfuno cyn i ti wirio’r gwaelod.|Escanea dos vistas y comprueba la base al final.|扫描两个视角，最后确认底面。|2方向からスキャンした後、底面を確認します。',
    liveHint:'Colours stay in the grids. Move the phone gently to fill the gaps.|Mae’r lliwiau’n aros yn y gridiau. Symuda’r ffôn yn araf i lenwi’r bylchau.|Los colores se conservan. Mueve el móvil suavemente para completar los huecos.|已识别的颜色会保留。轻轻移动手机补齐空格。|読んだ色は残ります。スマホをゆっくり動かして空欄を埋めてください。',
    read:'colours kept|lliw wedi’u darllen|colores detectados|已读色块|読み取り済み',
    baseOK:'Yes, the base matches|Ydy, mae’r gwaelod yn cyfateb|Sí, la base coincide|确认底面一致|底面が一致しました',
    baseTitle:'Check the base|Gwiria’r gwaelod|Comprueba la base|核对底面|底面を確認',
    checkTitle:'Check a face|Gwiria wyneb|Comprueba una cara|核对一面|面を確認',
    baseHint:'Check all nine squares. Tap any wrong colour to change it.|Gwiria’r naw sgwâr. Tapia unrhyw liw anghywir i’w newid.|Comprueba las nueve casillas. Toca un color para cambiarlo.|核对九个色块。点按颜色即可修改。|9マスを確認し、違う色をタップして修正します。',
    editFace:'Tap a centre colour to inspect that face.|Tapia liw’r canol i weld yr wyneb hwnnw.|Toca el color central para ver la cara.|点按中心颜色查看该面。|中心の色をタップして面を確認。',
    repair:'Suggested correction|Awgrym cywiro|Corrección sugerida|建议更正|修正候補',
    more:'More stickers needed. Check the marked square.|Mae angen mwy o sticeri. Gwiria’r sgwâr sydd wedi’i farcio.|Faltan datos. Comprueba la casilla marcada.|请核对标记的色块。|印のあるマスを確認してください。',
    edge:'Top edge|Ymyl uchaf|Borde superior|上边|上端',
    reviewNow:'Use this view|Defnyddio’r olwg hon|Usar esta vista|使用此视角|この向きを使う',
    up:'Try moving the phone slightly higher.|Tria symud y ffôn ychydig yn uwch.|Prueba a subir un poco el móvil.|试着把手机稍微抬高。|スマホを少し上に動かしてください。',
    left:'Try moving the phone slightly left.|Tria symud y ffôn ychydig i’r chwith.|Prueba a mover el móvil un poco a la izquierda.|试着把手机稍向左移。|スマホを少し左に動かしてください。',
    right:'Try moving the phone slightly right.|Tria symud y ffôn ychydig i’r dde.|Prueba a mover el móvil un poco a la derecha.|试着把手机稍向右移。|スマホを少し右に動かしてください。',
    remembered:'Top dots show the first reading after the half turn.|Mae’r dotiau’n dangos y darlleniad cyntaf ar ôl yr hanner tro.|Los puntos muestran la primera lectura tras el medio giro.|顶面圆点显示旋转半圈后的首次读数。|上面の丸は最初の読み取りを半回転した色です。',
    adjust:'Adjust by hand|Addasu â llaw|Ajustar a mano|手动调整|手動で調整',
    fit:'Drag the seven dots onto the corners. Check the small circles sit inside the stickers.|Llusga’r saith dot i’r corneli. Gwna’n siŵr bod y cylchoedd o fewn y sticeri.|Arrastra los siete puntos a las esquinas. Comprueba los círculos dentro de las pegatinas.|拖动七个点到顶点，检查小圆圈都在色块内。|7個の点を角に合わせ、小さな丸が各マスに入るようにします。',
    use:'Read colours|Darllen lliwiau|Leer colores|读取颜色|色を読み取る',
    redo:'Retake|Ail-dynnu|Repetir|重拍|再撮影',
    align:'Check alignment and lighting|Gwiria’r aliniad a’r golau|Revisa la alineación y la luz|检查对齐和光线|位置と照明を確認',
    bottom:'Check yellow with green along its top edge.|Gwiria’r melyn gyda gwyrdd ar yr ymyl uchaf.|Comprueba el amarillo con el verde en el borde superior.|检查黄色面，绿色在上沿。|緑が上辺に来るように黄色の面を確認。',
    ask:'Which colour is in the marked square?|Pa liw sydd yn y sgwâr wedi’i farcio?|¿Qué color tiene la casilla marcada?|标记格是什么颜色？|印のマスは何色ですか？',
    back:'Undo|Dadwneud|Deshacer|撤销|元に戻す',
  };
  const word=k=>copy[k]?copy[k].split('|')[languageIndex()]:t(k);
  const panel=$('corner'),size=720;
  const canvas=document.createElement('canvas'),photo=document.createElement('canvas');
  for(const c of [canvas,photo])c.width=c.height=size;
  const ctx=canvas.getContext('2d'),pic=photo.getContext('2d',{willReadFrequently:true});
  let stable=0,lastSample=0;
  let hint=null;
  const guidance=document.createElement('div');
  guidance.id='guidance';guidance.setAttribute('role','status');
  guidance.style.cssText='font-weight:700;color:#183654;min-height:3em';
  function guide(next,aligned=true){
    if(hint)chips[hint.index].classList.remove('needed');
    hint=next;
    if(hint)chips[hint.index].classList.add('needed');
    const f=hint&&Math.floor(hint.index/9);
    const message=hint?['↑','←','→'][f]+' '+word(['up','left','right'][f])+' '+word('target')+
      (hint.pair?' ('+hint.pair.map(nameOf).join(' / ')+')':''):
      word(!aligned?'align':counts.every(n=>n===9)?'steady':'liveHint');
    if(guidance.textContent!==message)guidance.textContent=message;
  }
  const meter=document.createElement('progress');meter.max=27;
  meter.style.cssText='display:block;width:100%;height:16px;accent-color:#177356;margin:8px auto';
  meter.setAttribute('aria-label','Scan');
  const initial=[[.50,.08],[.91,.25],[.89,.73],[.5,.93],[.11,.73],[.09,.25],[.5,.46]];
  // Corners of each face in its own reading order. The top's first sticker is the far corner, not the left one.
  const quads=[[0,1,6,5],[5,6,3,4],[6,1,2,3]];
  let selected=null,edits,points,drag,stage='idle',shots=[],answers=[],token=0,feed,raf,began,retries;
  const {project}=GridTrack;
  function valid(quad){
    return quad.every(([x,y],i)=>{
      const b=quad[(i+1)%4],c=quad[(i+2)%4];
      return (b[0]-x)*(c[1]-y)-(b[1]-y)*(c[0]-x)>.022;
    });
  }
  function line(a,b){
    ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke();
  }
  function dot(p,r,colour){
    ctx.beginPath();ctx.arc(...p,r,0,Math.PI*2);
    if(colour){ctx.fillStyle=colour;ctx.fill()}
    ctx.stroke();
  }
  // First U in camera order becomes U[8-i] after a half turn. We only
  // draw on the visible canvas, never into the frame used for sampling.
  function topGuide(){
    if(target||shots.length!==1)return;
    const map=project(quads[0].map(i=>points[i]));
    ctx.save();ctx.shadowBlur=0;
    for(let i=0;i<9;i++){
      const expected=shots[0][8-i];
      if(expected==='?'||i===4)continue;
      const p=map((i%3+.5)/3,(Math.floor(i/3)+.5)/3);
      ctx.strokeStyle='white';ctx.lineWidth=.005;
      dot(p,.027,'#10233f');
      ctx.lineWidth=.003;ctx.strokeStyle='#10233f';
      dot(p,.022,colours[faces.indexOf(expected)]);
    }
    ctx.restore();
  }
  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
  let target=null,manualTarget=null;
  const checked=new Set();
  let checks=[],baseDraft=null,baseBatch=null;
  function rememberCheck(at,manual){
    checks.push({at,manual});
  }
  function undoCheck(){
    if(baseBatch&&answers.length===baseBatch.end){
      answers.length=baseBatch.start;
      baseBatch=baseBatch.previous;eventLog('undoBase');return;
    }
    const answer=answers.pop();eventLog('undo',answer);
    const i=checks.findLastIndex(c=>c.manual&&c.at===answer?.[0]);
    if(i>=0)checks.splice(i,1);
  }
  function sameFace(i){
    return checks.length>0&&Math.floor(checks.at(-1).at/9)===Math.floor(i/9);
  }
  const expectedCentres=()=>(target?target.view===2:shots.length>0)?holds[1]:holds[0];
  let aligned=[false,false,false];
  // Draw on the display only. Keep the real centre visible through the outline.
  function centreGuides(){
    ctx.save();ctx.shadowBlur=0;ctx.lineJoin='round';
    const pulse=reducedMotion.matches?0:Math.sin(performance.now()*Math.PI/850);
    quads.forEach((ids,i)=>{
      const map=project(ids.map(k=>points[k]));
      const colour=colours[faces.indexOf(expectedCentres()[i])];
      const half=aligned[i]?.13:.13+.012*pulse;
      ctx.beginPath();
      for(const [x,y] of [[-1,-1],[1,-1],[1,1],[-1,1]])
        ctx.lineTo(...map(.5+x*half,.5+y*half));
      ctx.closePath();
      ctx.lineWidth=.024;ctx.strokeStyle='#10233f';ctx.stroke();
      ctx.lineWidth=.013;ctx.strokeStyle=colour;ctx.stroke();
      if(tracked&&visibleFaces[i]&&aligned[i]){
        ctx.save();ctx.translate(...map(.63,.37));
        ctx.strokeStyle='#10233f';ctx.lineWidth=.006;
        dot([0,0],.034,'#087b4f');
        ctx.beginPath();ctx.moveTo(-.017,0);ctx.lineTo(-.005,.012);ctx.lineTo(.018,-.013);
        ctx.lineWidth=.009;ctx.strokeStyle='white';ctx.stroke();ctx.restore();
      }
    });
    ctx.restore();
  }
  let guidePose=null;
  function draw(){
    if(stage!=='live')return paintOverlay();
    // Dampen hand tremor only on the overlay. Sampling, manual fitting
    // and sticker highlights always use the actual detected geometry.
    const measured=points;
    if(!guidePose)guidePose=tracked?measured:initial;
    if(tracked){
      const jump=Math.max(...measured.map(([x,y],i)=>Math.hypot(x-guidePose[i][0],y-guidePose[i][1])));
      const gain=jump>.06 ? 1 : jump>.02 ? .55 : .22;
      guidePose=measured.map((p,i)=>p.map((x,k)=>guidePose[i][k]+gain*(x-guidePose[i][k])));
    }
    try{points=guidePose;paintOverlay()}finally{points=measured}
  }
  function paintOverlay(){
    ctx.drawImage(photo,0,0);ctx.save();ctx.scale(size,size);
    ctx.strokeStyle='white';ctx.lineWidth=.003;ctx.shadowColor='#000';ctx.shadowBlur=4;
    for(const ids of quads){
      const q=ids.map(i=>points[i]);
      if(!valid(q))continue;
      const map=project(q);
      for(let i=0;i<=3;i+=stage==='fit'?1:3){line(map(i/3,0),map(i/3,1));line(map(0,i/3),map(1,i/3))}
      if(stage==='fit')for(let i=0;i<9;i++)dot(map((i%3+.5)/3,(Math.floor(i/3)+.5)/3),.009);
    }
    ctx.strokeStyle='#10233f';
    if(stage==='fit')for(const p of points)dot(p,.021,'#ffe354');
    else{
      ctx.lineCap='round';
      for(const [width,colour] of [[.018,'#10233f'],[.010,tracked?'#64ffc1':'#ffe354']]){
        ctx.lineWidth=width;ctx.strokeStyle=colour;
        for(const i of [5,1,3])line(points[6],points[i]);
      }
      dot(points[6],.014,'white');if(tracked)topGuide();centreGuides();if(!target){if(tracked)drawReadings();faceCounts()}
      if(tracked&&hint){
        const i=hint.index,f=Math.floor(i/9);
        const map=project(quads[f].map(k=>points[k]));
        const p=map((i%3+.5)/3,(Math.floor(i%9/3)+.5)/3);
        const radius=reducedMotion.matches?.049:.05+.006*Math.sin(performance.now()/145);
        ctx.translate(...p);ctx.rotate([-Math.PI/2,Math.PI,0][f]);
        for(const [width,colour] of [[.019,'#10233f'],[.009,'#ffe354']]){
          ctx.lineWidth=width;ctx.strokeStyle=colour;
          dot([0,0],radius);if(target)continue;
          line([radius,0],[.115,0]);
          for(const y of [-.022,.022])line([.092,y],[.115,0]);
        }
      }
    }
    ctx.restore();
  }
  function position(e){
    const r=canvas.getBoundingClientRect();
    return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height].map(v=>Math.min(.99,Math.max(.01,v)));
  }
  canvas.onpointerdown=e=>{
    if(stage!=='fit')return;
    const [x,y]=position(e);
    const distances=points.map(p=>Math.hypot(x-p[0],y-p[1]));
    const d=Math.min(...distances);if(d>.08)return;
    drag=distances.indexOf(d);canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove=e=>{
    if(drag==null||stage!=='fit')return;
    points[drag]=position(e);draw();
  };
  canvas.onlostpointercapture=()=>{drag=null};
  function sample(ids,data){
    const q=ids.map(i=>points[i]);
    if(!valid(q))return null;
    const map=project(q);
    return Array.from({length:9},(_,i)=>{
      const pixels=[];
      for(let u=-3;u<=3;u++)for(let v=-3;v<=3;v++){
        if(i===4&&Math.max(Math.abs(u),Math.abs(v))<3)continue;
        const step=i===4?.10:.055;
        const [x,y]=map((i%3+.5+step*u)/3,(Math.floor(i/3)+.5+step*v)/3);
        const index=4*(Math.floor(x*size)+size*Math.floor(y*size));
        pixels.push([data[index],data[index+1],data[index+2]]);
      }
      const rgb=mid(pixels),centre=lab(rgb);
      const distances=pixels.map(rgb=>delta(lab(rgb),centre));
      const mixed=i!==4&&distances.filter(d=>d>20).length>=10;
      const spread=median(distances);
      // Keep the ring for logo centres. When it straddles a sticker edge,
      // test a smaller inner patch on the two coloured sides only.
      if(i===4&&ids!==quads[0]&&spread>10){
        const inner=[];
        for(let u=-2;u<=2;u++)for(let v=-2;v<=2;v++){
          const [x,y]=map(.5+u*.021,.5+v*.021);
          const k=4*(Math.floor(x*size)+size*Math.floor(y*size));
          inner.push([data[k],data[k+1],data[k+2]]);
        }
        const small=mid(inner),ref=lab(small);
        const patch={rgb:small,centre:ref,spread:median(inner.map(p=>delta(lab(p),ref))),mixed:false};
        const h=hueClass(patch);
        if(h&&h!=='U'&&patch.spread<7&&pixels.filter(p=>hueClass({rgb:p,spread:0})===h).length>=6){
          patch.adaptive=true;return patch;
        }
      }
      return {rgb,centre,mixed,spread};
    });
  }
  function readRows(track=false){
    const data=pic.getImageData(0,0,size,size).data;
    const rows=track?locate(data):quads.map(ids=>sample(ids,data));
    if(!rows)return null;
    // The top centre should be white. Limit correction for dark or coloured centres.
    const white=rows[0]?.[4];
    if(white && white.spread<10 && Math.min(...white.rgb)>=105 &&
       Math.max(...white.rgb)/Math.min(...white.rgb)<=2.1){
      const target=Math.max(...white.rgb);
      for(const s of rows.flat())if(s)
        s.centre=lab(s.rgb.map((v,i)=>Math.min(255,v*target/white.rgb[i])));
    }
    return rows;
  }
  // Hue is more stable than absolute Lab distance in deep side shadows.
  // Leave low-saturation, red/orange and yellow/white boundaries for review.
  function hueClass(sample){
    const [r,g,b]=sample.rgb,hi=Math.max(r,g,b),lo=Math.min(r,g,b),c=hi-lo;
    if(hi<42||sample.spread>15){
      if(sample.spread<=5&&g>=25&&g>=1.65*Math.max(r,b))return 'L';
      return null;
    }
    if(c/hi<.21&&hi>=72)return 'U';
    if(c<18||c/hi<.27)return null;
    const h=((hi===r?(g-b)/c:hi===g?2+(b-r)/c:4+(r-g)/c)*60+360)%360;
    if(h>=194&&h<=252)return 'R';
    if(h>=78&&h<=162)return 'L';
    if(h>=43&&h<=69&&c/hi>.49)return 'D';
    if(h>=19&&h<=38&&c/hi>.53)return 'B';
    if(h>=327||h<=16)return 'F';
    return null;
  }
  // A strong warm cast in shade can make the blue centre almost grey.
  // Require the other two anchors, a second similar patch and chromatic
  // evidence on the same face. Never accept a black mask as a centre.
  function shadedBlue(s){
    const [r,g,b]=s.rgb;
    return s.spread<7&&b>=28&&Math.max(r,g,b)<65&&b-g>=2&&b>=r*.82;
  }
  function shadowColour(s){
    if(s.spread>8)return null;
    const [r,g,b]=s.rgb;
    if(shadedBlue(s))return 'R';
    if(r<65||r>180||r<=g||g<=b)return null;
    const hue=(g-b)/(r-b);
    if(g/r>.64&&b/r>.45&&b/r<.85)return 'U';
    if(b/r<.38&&hue>.63)return 'D';
    if(b/r<.38&&hue>=.33&&hue<.53)return 'B';
    return null;
  }
  function centreMatches(rows){
    const expected=expectedCentres();
    const matches=rows.map((row,i)=>{
      if(!row)return false;
      const c=row[4].centre,dist=delta(c,defaults[faces.indexOf(expected[i])]);
      const hue=hueClass(row[4]);
      if(hue&&row[4].spread<=10)return hue===expected[i];
      return hue===expected[i] || row[4].spread<=16 && dist<40 && dist<=Math.min(...defaults.map(d=>delta(c,d)))+12;
    });
    // The centre logo and reflections raise spread on an otherwise neutral white.
    const top=rows[0]?.[4];
    if(top&&matches[2]&&top.spread<20&&Math.min(...top.rgb)>115&&
       Math.max(...top.rgb)/Math.min(...top.rgb)<1.25)matches[0]=true;
    if(expected==='URB'&&matches[0]&&matches[2]&&rows[1]&&shadedBlue(rows[1][4])&&
       rows[1].filter(shadedBlue).length>=2&&rows[1].some(s=>hueClass(s)==='L'||hueClass(s)==='F'))matches[1]=true;
    return matches;
  }
  let tracker=GridTrack.create(),tracked=false;
  let visibleFaces=[],candidate=null,lostAt=null,small=false;
  function strongFace(row,f){
    const hues=row.map(hueClass).filter(Boolean);
    return faceArea(f)>.052&&hues.length>=7&&
      (new Set(hues).size>=3||hues.length===9&&hues.every(h=>h===expectedCentres()[f]));
  }
  function faceArea(f){
    const [a,b,c,d]=quads[f].map(i=>points[i]);
    return Math.abs((c[0]-a[0])*(d[1]-b[1])-(c[1]-a[1])*(d[0]-b[0]))/2;
  }
  let skippedFit=0;
  function locate(data){
    const expected=expectedCentres();
    if(!target&&attempt&&!wantLight){
      let dark=0;
      for(let i=1;i<=9;i++)for(let j=1;j<=9;j++){
        const k=4*(Math.floor(i*size/10)+size*Math.floor(j*size/10));
        if(Math.max(data[k],data[k+1],data[k+2])<75)dark++;
      }
      attempt.dim=dark>=42?(attempt.dim||0)+1:0;
    }
    const detection=tracker.fit(data,size,candidate?null:(f,r,g,b)=>
      hueClass({rgb:[r,g,b],spread:0})===expected[f]);
    if(!target&&attempt){
      attempt.samples++;
      if(detection)attempt.firstOutlineMs??=elapsed();
      if(!detection)attempt.noOutline++;
    }
    tracked=false;visibleFaces=[];
    small=!!detection&&detection.scale<.385;
    if(!detection||!quads.every(ids=>valid(ids.map(i=>detection.points[i])))){
      // One dropped frame need not require two new fits. The next
      // measurement must still agree in geometry and have live anchors.
      if(++skippedFit>1)candidate=null;
      return;
    }
    skippedFit=0;
    const previous=points;
    // Suppress tiny tremors only. Never blend different sticker positions
    // during deliberate movement or use a stale grid for colour sampling.
    const jitter=detection.points.every(([x,y],i)=>Math.hypot(x-previous[i][0],y-previous[i][1])<.012);
    points=jitter?detection.points.map((p,i)=>p.map((v,j)=>(v+previous[i][j])/2)):detection.points;
    const rows=quads.map(ids=>sample(ids,data));
    const matches=centreMatches(rows);
    // A remembered centre alone cannot validate a new projection.
    // A well exposed top can be read independently even with both sides
    // obscured. A lone white patch on the table is insufficient evidence.
    const anchors=matches.filter(Boolean).length;
    // drawCamera pads portrait frames with #444. A centre there is off the image.
    const onPadding=rows.some(row=>row[4].rgb.every(v=>v===68)&&row[4].spread===0);
    const anchored=!onPadding&&anchors>0&&(detection.scale>=.34||anchors>=2)&&(!small||matches.filter(Boolean).length>=2||
      matches.some((ok,f)=>ok&&strongFace(rows[f],f)));
    const settled=candidate&&points.every(([x,y],i)=>Math.hypot(x-candidate[i][0],y-candidate[i][1])<.065);
    if(!target&&attempt){
      if(anchored)attempt.firstAnchorMs??=elapsed();
      else attempt.noAnchor++;
      if(anchored&&!settled)attempt.unsettled++;
      if(anchored&&settled)attempt.firstLockMs??=elapsed();
    }
    if(onPadding)tracker.reacquire?.();
    candidate=anchored?points:null;
    if(!anchored||!settled){points=previous;return}
    if(!target&&attempt){
      const width=Math.round(100*(Math.max(...points.map(p=>p[0]))-Math.min(...points.map(p=>p[0]))));
      const sizes=attempt.cubeWidthPct??=[];
      if(!sizes.length||elapsed()-sizes.at(-1)[0]>=1000)sizes.push([elapsed(),width]);
    }
    tracked=true;lostAt=null;return rows;
  }
  const seenLabel=document.createElement('strong');
  seenLabel.id='seen-count';
  const strip=document.createElement('div');
  strip.id='live-readings';
  strip.style.cssText='display:flex;gap:8px;align-items:center;margin:8px 0;justify-content:center';
  const chips=[],counts=[0,0,0];
  // Put totals outside the cube when possible. Draw only onto the overlay.
  function faceCounts(){
    ctx.save();ctx.shadowBlur=0;ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.font='bold 0.054px system-ui';
    const locations=[[points[0][0],points[0][1]-.05],
      [points[4][0],points[4][1]+.07],[points[2][0],points[2][1]+.07]];
    for(const [f,[u,v]] of locations.entries()){
      const x=Math.min(.9,Math.max(.10,u)),y=Math.min(.94,Math.max(.056,v));
      const active=hint&&Math.floor(hint.index/9)===f;
      ctx.beginPath();ctx.roundRect(x-.081,y-.036,.162,.072,.025);
      ctx.fillStyle=counts[f]===9?'#006349':active?'#ffe354':'#10233f';
      ctx.fill();ctx.lineWidth=.005;ctx.strokeStyle=active?'#10233f':'white';ctx.stroke();
      ctx.fillStyle=active?'#10233f':'white';ctx.fillText(counts[f]+'/9',x,y);
    }
    ctx.restore();
  }
  for(let f=0;f<3;f++){
    const face=document.createElement('div');
    face.style.cssText='display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:#132843;padding:2px;border-radius:5px;flex:none;width:clamp(40px,13vw,54px)';
    for(let i=0;i<9;i++){
      const chip=document.createElement('span');
      chip.style.cssText='aspect-ratio:1;border-radius:2px;display:grid;place-items:center;color:white;font:700 10px system-ui';
      chips.push(chip);face.append(chip);
    }
    strip.append(face);
  }
  seenLabel.style.cssText='font-size:14px;max-width:105px;line-height:1.15;overflow-wrap:anywhere';
  strip.append(seenLabel);
  function paintChip(i,v){
    const chip=chips[i],label=v?nameOf(v):'?';
    if(chip.title===label)return;
    chip.title=label;chip.textContent=v?'':'?';
    chip.style.background=v?colours[faces.indexOf(v)]:'#52647c';
  }
  const liveCells=Array.from({length:27},()=>({}));
  let latest=null;
  let lastFit=null,partialSince=null,nearSince=null;
  const nearLimit=1500;
  // Inference fixes orientation only. Give an inconsistent or sparse
  // second grid another three seconds, unless a legal completion appears.
  function waitForGrid(now){
    if(shots.length!==1||!liveCells.some(c=>c.inferred)||lastFit?.count)return false;
    if(nearSince===null)return false;
    if(now-nearSince>=nearLimit+3000)return false;
    if(now-nearSince>=nearLimit&&lastFit?.count===0){
      // A single uniquely repairable sticker can go straight to review.
      // Cache this by shot and never run the pair search on live frames.
      lastFit.single??=infer(observed([shots[0],lastFit.shot]),true);
      if(lastFit.single.count===1)return false;
    }
    return true;
  }
  function nearDeadline(now,eligible){
    if(eligible)nearSince??=now;
    return nearSince!==null&&now-nearSince>=nearLimit;
  }
  // Six bounded votes. Decay only with usable new evidence, never just
  // because tracking paused. A poorer angle has less influence.
  function vote(cell,v,reliable,area){
    const scores=cell.scores??=Object.fromEntries([...faces].map(f=>[f,0]));
    const angle=Math.min(1,area/Math.max(cell.area||0,.001));
    const weight=(reliable?1:.53)*Math.max(.3,angle);
    for(const f of faces)scores[f]*=1-.18*weight;
    scores[v]+=weight;
    const [best,next]=[...faces].sort((a,b)=>scores[b]-scores[a]);
    const lead=scores[best]-scores[next];
    if(!cell.value&&cell.hits>=3&&v===best&&lead>=.95||
       cell.value&&cell.value!==best&&v===best&&scores[best]>=2.25&&lead>=.85&&cell.hits>=2){
      cell.value=best;cell.area=area;
    }
    cell.strength=cell.value&&best===cell.value?lead:0;
    cell.conflict=!!cell.value&&cell.strength<.65;
    if(cell.value===v&&reliable)cell.area=Math.max(area,cell.area*.97);
  }
  function clearReadings(){
    nearSince=partialSince=lastFit=null;
    latest=null;stable=0;meter.value=0;counts.fill(0);guide(null);
    liveCells.forEach((_,i)=>{liveCells[i]={};paintChip(i,null)});
    seenLabel.textContent='0 / 27';
  }
  function drawReadings(){
    ctx.save();ctx.shadowBlur=0;
    quads.forEach((ids,f)=>{
      if(!visibleFaces[f])return;
      const map=project(ids.map(i=>points[i]));
      for(let j=0;j<9;j++){
        const cell=liveCells[9*f+j];
        if(j===4)continue;
        if(shots.length===1&&f===0)continue; // Expected dots stay separate from the live strip.
        const p=map((j%3+.5)/3,(Math.floor(j/3)+.5)/3);
        ctx.strokeStyle='#10233f';ctx.lineWidth=.009;
        const radius=.022;
        dot(p,radius,cell.value&&!cell.held?colours[faces.indexOf(cell.value)]:'#52647c');
        ctx.strokeStyle='white';ctx.lineWidth=.003;dot(p,radius);
      }
    });
    ctx.restore();
  }
  // Keep a face's sticker addresses in its own 3x3 coordinate system.
  // When its centre is obscured, corroborate that face with known neighbours.
  function registered(f,matched,reading){
    if(matched[f])return true;
    let agrees=0,disagrees=0;
    const distinct=new Set();
    for(let i=f*9;i<f*9+9;i++){
      const old=liveCells[i].value;
      if(!old||i%9===4||reading.uncertain.has(i))continue;
      if(old===reading.values[i]){agrees++;distinct.add(old)}
      else disagrees++;
    }
    return (agrees>=3&&distinct.size>=2&&!disagrees)||
      (matched.filter(Boolean).length>=2&&disagrees<2);
  }
  let wantedZoom=null;
  let wantLight=false,torchBusy=false,settleUntil=0,unlockedAt=null;
  const liveState=document.createElement('strong');
  liveState.setAttribute('role','status');liveState.id='tracking-status';
  function indicate(key){
    const msg=word(key);
    if(liveState.textContent!==msg)liveState.textContent=msg;
  }
  // Fixed viewport. Leave a little more room above the guide for the
  // far corner. Only an explicit zoom selection changes magnification.
  function drawCamera(source,w,h){
    const span=Math.min(h,w/.85),width=Math.min(w,span);
    const px=size*width/span,y=Math.max(0,(h-span)/2-.08*w);
    if(px<size){pic.fillStyle='#444';pic.fillRect(0,0,size,size)}
    pic.drawImage(source,(w-width)/2,y,width,span,(size-px)/2,0,px,size);
  }
  function zoomBar(track){
    const settings=()=>track.getSettings?.()||{};
    const {width,height,zoom,frameRate}=settings();
    let range;
    try{range=track.getCapabilities?.().zoom}catch{}
    const log=target?null:attempt;
    if(log)(log.camera??=[]).push({ms:elapsed(),width,height,frameRate,zoom,range});
    if(!range||!track.applyConstraints||!Number.isFinite(zoom))return;
    const options=[1,1.5,2].filter(z=>z>=range.min&&z<=range.max&&
      (!range.step||Math.abs((z-range.min)/range.step-Math.round((z-range.min)/range.step))<.001));
    if(options.length<2)return;
    const row=document.createElement('div');row.id='scan-zoom';
    row.style.cssText='display:flex;gap:8px;justify-content:center;margin-bottom:10px';
    const paint=()=>[...row.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(Math.abs(settings().zoom-options[i])<.01)));
    const id=token;
    async function change(z){
      if(id!==token||torchBusy||stage!=='live')return;
      torchBusy=true;
      try{
        const torch=settings().torch;
        await track.applyConstraints({advanced:[{zoom:z,...(torch!=null?{torch}:{})}]});
        if(id!==token)return;
        if(!(Math.abs(settings().zoom-z)<.01))throw Error('zoom');
        wantedZoom=z;guidePose=null;
        tracker.reset();tracked=false;candidate=null;stable=0;nearSince=partialSince=lastFit=null;
        settleUntil=performance.now()+400;
        for(const c of liveCells)c.area=c.hits=c.good=0;
      }catch{
        if(id===token)row.children[options.indexOf(z)].disabled=true;
      }finally{
        if(id===token){
          torchBusy=false;paint();
          if(log)(log.zoomChanges??=[]).push([elapsed(),z,settings().zoom]);
        }
      }
    }
    for(const z of options)row.append(button(z+'×',()=>change(z)));
    panel.append(row);paint();
    if(options.includes(wantedZoom)&&wantedZoom!==zoom){
      const restore=()=>{if(id===token&&stage==='live')torchBusy?later(restore,80):change(wantedZoom)};
      later(restore,0);
    }
  }
  function liveBar(){
    const bar=document.createElement('div');bar.className='live-bar';
    indicate('looking');bar.append(liveState);panel.append(bar);
    const track=feed?.getVideoTracks()[0];
    if(track)zoomBar(track);
    let capability;
    try{capability=track?.getCapabilities?.().torch}catch{return}
    if(!(capability===true||Array.isArray(capability)&&capability.includes(true))||!track.applyConstraints)return;
    let on=track.getSettings?.().torch===true;
    const label=()=>word(on?'lightOn':'lightOff');
    async function switchLight(restore=false){
      if(torchBusy||stage!=='live')return;
      const id=token;
      torchLog(restore?'restore':'request',!on);
      torchBusy=true;toggle.disabled=true;
      try{
        const zoom=track.getSettings?.().zoom;
        await track.applyConstraints({advanced:[{torch:!on,...(zoom!=null?{zoom}:{})}]});
        if(id!==token)return;
        const actual=track.getSettings?.().torch;
        if(actual===on)throw Error('No change');
        on=!on;
        toggle.textContent=label();toggle.setAttribute('aria-pressed',String(on));
        if(!on&&attempt)attempt.glareUntil=0;
        wantLight=on;torchLog('applied',on);
        if(!target){
          if(on)attempt.torchUsed=true;
          if(restore)attempt.torchRestored=true;
          attempt.lightChanges.push([elapsed(),on]);
        }
        // Let auto-exposure settle and discard only transient evidence.
        stable=0;nearSince=partialSince=null;lastFit=null;
        for(const cell of liveCells){
          cell.area=cell.hits=cell.good=cell.warmStreak=cell.tintRisk=cell.warmRisk=0;
          cell.colour=null;
        }
        tracker.reset();candidate=null;tracked=false;
        settleUntil=performance.now()+500;
      }catch{
        if(id===token){
          torchLog('failed',!on);toggle.textContent=word('lightFailed');
          if(restore&&!target)attempt.torchRestoreFailed=true;
        }
      }finally{
        if(id===token){torchBusy=false;toggle.disabled=false}
      }
    }
    const toggle=button(label(),()=>switchLight());
    toggle.id='scan-torch';toggle.setAttribute('aria-pressed',String(on));bar.append(toggle);
    if(on&&!target)attempt.torchUsed=true;
    if(wantLight&&!on&&!torchBusy)switchLight(true);
  }
  function readyToSeeSides(rows){
    return [1,2].every(i=>aligned[i]||Math.max(...rows[i][4].rgb)>=65);
  }
  // Each colour has eight movable stickers and one fixed centre.
  // The second top is the first top reversed. Never count it twice.
  function excessColours(reading){
    const groups=Object.fromEntries([...faces].map(c=>[c,[]]));
    const current=i=>reading.uncertain.has(i)?'?':reading.values[i];
    if(shots.length){
      [...shots[0]].forEach((c,i)=>{
        if(i%9===4||c==='?')return;
        if(i>=9||current(8-i)==='?'||current(8-i)===c)groups[c].push(null);
      });
    }
    for(let i=0;i<27;i++){
      if(i%9===4)continue;
      const c=current(i);
      if(c==='?'||i<9&&shots.length&&shots[0][8-i]!=='?')continue;
      groups[c].push(i);
    }
    const excess=[];reading.provisional=new Set();
    for(const [colour,list] of Object.entries(groups)){
      if(list.length<=8)continue;
      excess.push(colour);
      // Mark provisional readings on screen. Keep their locations for joint review.
      // Never invent another colour to balance the totals.
      const weight=i=>(liveCells[i].strength||0)+(liveCells[i].area||0);
      const ranked=list.filter(i=>i!==null).sort((a,b)=>weight(a)-weight(b));
      for(const i of ranked.slice(0,list.length-8)){
        reading.provisional.add(i);reading.uncertain.add(i);
      }
    }
    return excess;
  }
  function lightHint(){
    const torch=$('scan-torch');
    if(!wantLight&&attempt?.dim>=5&&elapsed()>2300){
      guidance.textContent=word(torch?'dimTip':'brighter');
      if(!attempt.dimHintMs)attempt.dimHintMs=elapsed();
    }
  }
  // Two adjacent centres fix the third on a standard cube. Only use
  // independent, confirmed colours from this view. Do not use the inferred
  // centre as a tracker anchor, a palette sample or evidence for another one.
  function inferCentre(matched,reading){
    const expected=expectedCentres();
    const centres=[4,13,22];
    const anchors=centres.filter((i,f)=>{
      const c=liveCells[i];
      return !c.inferred&&c.value===expected[f]&&!c.conflict;
    });
    if(anchors.length!==2||!anchors.some(i=>matched[(i-4)/9]))return;
    const f=centres.findIndex(i=>!anchors.includes(i)),i=centres[f],c=liveCells[i];
    if(c.value)return;
    c.inferred=true;
    c.value=reading.values[i]=expected[f];
    reading.uncertain.delete(i);
    eventLog('inferredCentre',squareNames([i],shots.length===1)[0],squareNames(anchors,shots.length===1));
  }
  function sampleLive(now){
    if(torchBusy||now<settleUntil)return;
    // Sample faster during acquisition. Colour votes still require
    // a settled outline and three matching readings.
    if(now-lastSample<(!target&&attempt?.firstCentreMs===null?90:150))return;
    lastSample=now;
    const sampleMs=stamp();
    torchLog('observed');
    // A tracker dropout must not restart the settling period.
    if(!target&&!shots.length&&partialSince!==null&&now-partialSince>=750&&latest){
      attempt.finishBy=latest.uncertain.size>3?'earlySides':'settled24';showReading(latest);return;
    }
    const rows=readRows(true);
    canvas.dataset.tracked=String(tracked);
    if(!tracked){
      logSample(sampleMs);
      lostAt??=now;
      // Keep votes, but retire the pose independently of the fit reset.
      if(now-lostAt>=320&&guidePose!==initial){
        guidePose=initial;
        eventLog('guideReset',shots.length+1);
      }
      if(now-lostAt>1400){tracker.reset();candidate=null;lostAt=now}
      if(target){
        stable=0;visibleFaces=[];indicate('looking');guide({index:target.index});
        guidance.textContent=word('focusGuide');return;
      }
      // No outline means no safe highlight. Use the saved colours and
      // a diagram instead of projecting old coordinates onto a new frame.
      if(nearDeadline(now,false)&&!waitForGrid(now)&&latest&&counts.reduce((a,b)=>a+b,0)>=21&&
          [13,22].every(i=>!latest.uncertain.has(i))&&
          (!shots.length||shots[0][4]==='U'||!latest.uncertain.has(4))){
        attempt.finishBy='stalledDiagram';showReading(latest);return;
      }
      indicate('looking');unlockedAt??=now;
      stable=0;liveCells.forEach(c=>c.hits=c.good=0);guide(null,false);
      if(now-unlockedAt>1000)guidance.textContent=word(small?'closer':'frameCube');
      lightHint();
      return;
    }
    unlockedAt=null;indicate('foundGrid');
    const matched=centreMatches(rows);
    // A blank wall or a single colour filling the camera is not a cube.
    const first=rows[0][0].centre;
    const blank=rows.flat().every(s=>delta(first,s.centre)<10);
    if(blank)matched.fill(false);
    const reading=readColours(rows,matched);
    const found=matched.map((_,f)=>!blank&&registered(f,matched,reading));
    visibleFaces=matched;
    const raw=rawCodes(reading,rows,matched);
    if(!target){
      if(rows[1][4].adaptive||rows[2][4].adaptive)attempt.innerSamples=(attempt.innerSamples||0)+1;
      if(!wantLight&&rows.some(row=>row.filter(p=>Math.max(...p.rgb)<48).length>=5)){
        attempt.darkSide=(attempt.darkSide||0)+1;
        if(attempt.darkSide>=4)attempt.dim=5;
      }else attempt.darkSide=0;
    }
    const clipped=reading.glare.filter(i=>found[Math.floor(i/9)]);
    if(clipped.length&&!target){
      const names=squareNames(clipped,shots.length===1);
      const log=attempt.glare??=[];
      if(log.at(-1)?.[1]!==names.join(' '))log.push([elapsed(),names.join(' ')]);
      attempt.glareUntil=now+1100;
    }
    // Join by sample timestamp with trace.frames, including rejected votes.
    // Only patch statistics, never the camera image.
    if(trace){
      const patches=rows.flat();
      trace.pixels.push([sampleMs,target?.view??shots.length+1,
        patches.map(s=>s.rgb.map(Math.round)),
        patches.map(s=>Math.round(s.spread*10)/10),
        patches.map(s=>Number(s.mixed)).join(''),matched.map(Number).join(''),
        found.map(Number).join(''),reading.palette.map(p=>p.map(v=>Math.round(v*10)/10))]);
    }
    if(target){
      const i=target.index,ok=matched[Math.floor(i/9)]&&matched.slice(1).some(Boolean)&&!reading.uncertain.has(i);
      logSample(sampleMs,raw,raw.split('').map((v,j)=>ok&&j===i?v:'-').join(''));
      readTarget(matched,reading);
      if(target&&clipped.includes(i))guidance.textContent=word('glare');
      return;
    }
    let votes='';
    const nextView=shots.length===1;
    // While the player turns the cube, don't file the old front/right as back/left.
    const turned=!nextView||matched[1]||matched[2]||liveCells[13].value||liveCells[22].value;
    // Compare evidence per face, not per frame. A shallow view of the top
    // while scanning a side must not overwrite a better view from above.
    const areas=quads.map((_,f)=>faceArea(f));
    const clearFace=rows.map((row,f)=>matched[f]&&
      row.filter((_,j)=>!reading.uncertain.has(9*f+j)).length>=7);
    let count=0;counts.fill(0);
    liveCells.forEach((cell,i)=>{
      const f=Math.floor(i/9),centre=i%9===4,v=reading.values[i];
      // Don't bind a new top pattern to a misaligned centre just because
      // the two side centres happen to match.
      const anchored=centre?matched[f]:found[f]&&(f!==0||matched[0]||liveCells[4].value&&!liveCells[4].inferred)&&
        (turned||f===0&&v===shots[0][8-i]);
      const clear=anchored&&!reading.uncertain.has(i);
      const reliable=clear&&clearFace[f]&&rows[f][i%9].spread<=10;
      votes+=clear?(reliable?v:v.toLowerCase()):'-';
      if(clear){
        if(!centre)cell.tintRisk=rows[f][i%9].tintedWhite?Math.min(3,(cell.tintRisk||0)+1):Math.max(0,(cell.tintRisk||0)-1);
        if(!centre)cell.warmRisk=reading.warm.includes(i)?Math.min(3,(cell.warmRisk||0)+1):Math.max(0,(cell.warmRisk||0)-1);
        if(cell.candidate!==v){cell.hits=cell.good=cell.warmStreak=0}
        cell.candidate=v;cell.hits++;
        cell.good=reliable?(cell.good||0)+1:0;
        const previous=cell.value;
        vote(cell,v,reliable,areas[f]);
        if(!centre&&previous&&cell.value!==previous){
          cell.disputed=previous;
          eventLog('changed',squareNames([i],nextView)[0],previous,cell.value);
        }
        // A run of direct matches to the verified centre on this face
        // can settle an earlier conflicting reading sooner.
        const corroborated='FB'.includes(expectedCentres()[f])&&!centre&&matched[f]&&reliable&&
          warmMatch(rows[f][i%9],rows[f][4],expectedCentres()[f])===v;
        cell.warmStreak=corroborated?(cell.warmStreak||0)+1:0;
        if(cell.disputed&&cell.value===v&&cell.strength>=3.5&&
           (cell.good>=7||cell.warmStreak>=5))cell.disputed=null;
        if(matched[f]&&matched.filter(Boolean).length>=2&&reliable&&v===cell.value){
          cell.support??={};cell.support[v]=(cell.support[v]||0)+1;
        }
        // Relearn the palette when lighting changes. A single noisy frame
        // must not retint every sticker or overwrite a reliable reference.
        if(centre&&cell.hits>=3&&rows[f][4].spread<=10){
          cell.inferred=false;
          const fresh=rows[f][4].centre;
          cell.colour=cell.colour?fresh.map((v,k)=>cell.colour[k]*.6+v*.4):fresh;
        }
      }else cell.hits=cell.good=cell.warmStreak=0;
      if(cell.value)reading.values[i]=cell.value;
      if(!cell.value||cell.conflict)reading.uncertain.add(i);
      else reading.uncertain.delete(i);
    });
    inferCentre(matched,reading);
    const excess=excessColours(reading);
    liveCells.forEach((cell,i)=>{
      cell.held=reading.uncertain.has(i);
      if(!cell.held){count++;counts[Math.floor(i/9)]++}
      paintChip(i,cell.held?null:cell.value);
      chips[i].textContent=cell.value&&!cell.held?'':'?';
      chips[i].style.color='white';
    });
    logSample(sampleMs,raw,votes,
      liveCells.map(c=>!c.value?'?':c.held?c.value.toLowerCase():c.value).join(''),
      liveCells.map(c=>Math.min(35,Math.round((c.strength||0)*10)).toString(36)).join(''));
    aligned=matched.map((_,f)=>!!liveCells[9*f+4].value);
    const label=[...expectedCentres()].map((f,i)=>nameOf(f)+(aligned[i]?' ✓':'')).join(', ');
    if(canvas.getAttribute('aria-label')!==label)canvas.setAttribute('aria-label',label);
    recordFaces(reading,points);
    latest=reading;
    meter.value=count;seenLabel.textContent=count+' / 27 · '+word('read');
    const missing=[...reading.uncertain].filter(i=>(i>=9||nextView&&shots[0][8-i]==='?')&&
      (!liveCells[i].hits||liveCells[i].conflict));
    // Keep pointing at one gap until it clears. Establish a missing centre
    // before asking for stickers on a face that has no anchor yet.
    const index=missing.includes(hint?.index)?hint.index:
      missing.find(i=>i%9===4)??missing.find(i=>found[Math.floor(i/9)])??missing[0];
    if(index!==undefined&&!blank&&matched[Math.floor(index/9)]){
      const pair=index%9===4?null:reading.costs[index].map((d,k)=>({d,f:faces[k]}))
        .sort((a,b)=>a.d-b.d).slice(0,2).map(x=>x.f);
      guide({index,pair});
    }else guide(null,!!count||matched.some(Boolean));
    // Green and red identify the orientation even when the white face
    // is obscured. The top is shared, the side stickers are unique.
    const changing=liveCells.some((c,i)=>(nextView||i>=9)&&c.value&&c.candidate!==c.value&&
      !c.conflict&&c.hits>=2&&c.strength<3);
    if(!nextView&&counts[1]===9&&counts[2]===9&&!changing&&!excess.length){
      showReading(reading);return;
    }
    const enough=count+(reading.provisional?.size||0)>=23;
    if(excess.length){
      guide(null);guidance.textContent=word('excess').replace('{colour}',excess.map(nameOf).join(', '));
    }else if(small&&!enough&&!counts.includes(9)){guide(null);guidance.textContent=word('closer')}
    else if(!readyToSeeSides(rows))guidance.textContent=word('shadeHint');
    seenLabel.setAttribute('aria-label',counts.map((n,f)=>nameOf(expectedCentres()[f])+' '+n+'/9').join(', '));
    const ready=(nextView&&shots[0][4]!=='U'?[4,13,22]:[13,22]).every(i=>!reading.uncertain.has(i));
    $('review-live').disabled=!ready;
    if(!nextView&&ready&&!changing&&!excess.length&&(count>=24||count>=22&&elapsed()>4800&&counts[1]>=7&&counts[2]>=7)){
      partialSince??=now;
    }else partialSince=null;
    // Start one deadline per near-complete view, independent of changing
    // vote totals, individual fit signatures and brief tracking dropouts.
    const eligible=ready&&count>=21&&counts[1]>=6&&counts[2]>=6;
    const due=nearDeadline(now,eligible)&&eligible;
    if(nextView&&ready){
      // A surplus is precisely when we need the legality check. Leave
      // provisional colours blank rather than voting with the surplus.
      if(finishByMaths(reading,due,changing))return;
      // If blanking low-confidence surplus squares still gives no legal
      // cube, keep their raw evidence for targeted repair. The real
      // error can be in the other view and its neighbours may prove it.
      if(excess.length&&!lastFit?.count)reading.repairSurplus=true;
    }else lastFit=null;
    if(waitForGrid(now))return;
    if(due){
      attempt.finishBy='stalled';
      if(nextView){
        const s=observed([shots[0],combinedShot(reading)]);
        const fit=infer(s);
        const ask=fit.cubes?.length>1&&visibleQuestion(fit.cubes,2);
        if(ask){
          attempt.marked=square(ask.at);
          attempt.finishBy='stalledQuestion';
          // Reuse this bounded search for the first render, so a second
          // time-limited repair search cannot change the options.
          pendingReview={s,fit};
        }
      }
      showReading(reading);return;
    }
    if(!hint||elapsed()>4500)lightHint();
    if(attempt.glareUntil>now)guidance.textContent=word('glare');
    // Give a nearly complete view longer to settle than a full one.
    // A top sticker already read in view 1 need not be read twice.
    // Prioritise gaps left by view 1 before accepting an incomplete scan.
    const full=nextView&&
      [...reading.uncertain].every(i=>i<9&&shots[0][8-i]!=='?');
    stable=ready&&(enough||full)&&!changing?stable+1:0;
    if(!excess.length&&stable>=(full?5:14)){
      if(nextView&&lastFit?.count>1&&elapsed()-lastFit.since<1200)return;
      showReading(reading);
    }
  }
  // Discard all image pixels before showing the interpreted colours.
  // Keep unknowns separate from provisional colour estimates.
  // Compare red and orange on the same face, under the same illumination.
  // Subtract blue to remove a neutral reflection, then normalise for exposure.
  function warmTone(p){
    const [r,g,b]=p.rgb;
    if(p.mixed||p.spread>10||r<65||r>=250||g>=.57*r||b>=.47*r||r-b<40)return null;
    return (g-b)/(r-b);
  }
  function warmMatch(sample,centre,name){
    const h=warmTone(sample),ref=warmTone(centre);
    if(h===null||ref===null||h<-.36||h>.54)return null;
    if(name==='B'&&ref>=.19&&ref<=.56){
      if(h>=.18&&Math.abs(h-ref)<=.115)return 'B';
      if(h<=.06&&ref-h>=.18)return 'F';
    }
    if(name==='F'&&ref<=.08&&ref>=-.36){
      if(h<=.08&&Math.abs(h-ref)<=.13)return 'F';
      if(h>=.195&&h-ref>=.21&&sample.rgb[0]>centre.rgb[0]*1.15)return 'B';
    }
    return h>.08&&h<.2?'ambiguous':null;
  }
  function readColours(rows,matched=centreMatches(rows)){
    const palette=defaults.slice(),names=expectedCentres();
    rows.forEach((row,i)=>{
      const stored=liveCells[9*i+4].colour;
      const reference=stored||(matched[i]&&row[4].spread<=10?row[4].centre:null);
      if(reference)palette[faces.indexOf(names[i])]=reference;
    });
    const shade=rows.map((row,j)=>j>0&&Math.max(...row[4].rgb)<145&&
      row.filter(s=>Math.max(...s.rgb)<165).length>=6);
    const backlit=shade[1]&&shade[2]&&Math.max(...rows[0][4].rgb)>140;
    // A clear orange elsewhere on the same face is a better reference
    // than a universal hue threshold. Avoid pulling warmer reds into it.
    const warmCluster=rows.map(row=>row.filter(({rgb:[r,g,b],spread})=>
      spread<=10&&r>=60&&g>=.145*r&&g<.36*r&&b<.1*r&&g-b>=.115*r).length>=2&&
      !row.some(({rgb:[r,g,b],spread})=>spread<=10&&r>=80&&g-b>.37*r&&g<.6*r));
    // Use the measured hue for local comparisons only. Blue and
    // white have to agree on the pose before accepting a shaded reference.
    const shadedOrange=names[2]==='B'&&!matched[2]&&matched[0]&&matched[1]&&
      warmTone(rows[2][4])>=.19&&warmTone(rows[2][4])<=.56;
    const values=[],uncertain=new Set(),costs=[],glare=[],warm=[];
    const lit=feed?.getVideoTracks?.()[0]?.getSettings?.().torch??wantLight;
    rows.forEach((row,j)=>row.forEach((sample,i)=>{
      const result=rate(sample,palette);costs.push(result.costs);
      const hue=hueClass(sample);
      if(hue&&(result.unsure||hue==='U')&&sample.spread<=10){
        result.value=hue;result.unsure=false;
      }
      if(shade[j]){
        const local=shadowColour(sample)||hue;
        if(local){result.value=local;result.unsure=false}
        if(local==='B'&&sample.rgb[0]<115&&i!==4)result.unsure=true;
        const [r,g,b]=sample.rgb;
        // In deep shadow Lab can favour white when the orange reference
        // brightens. Require blue dominance and a corroborating patch.
        const darkBlue=b>=16&&b<21&&b>=1.4*Math.max(r,g)&&b>=r+7;
        if((darkBlue||b>=21)&&b<50&&b>=Math.max(r,g)+5&&sample.spread<5&&
           row.filter(s=>s.rgb[2]>=Math.max(s.rgb[0],s.rgb[1])+5).length>=2){
          result.value='R';result.unsure=false;
        }
      }
      if(backlit&&j===0){
        // Reflections can bleach coloured stickers to near white.
        const [r,g,b]=sample.rgb;
        if(r>130&&g>r*.86&&g<r*1.05&&b<r*.76&&sample.spread<10){result.value='D';result.unsure=false}
        else if(result.value==='U'&&(b>r+6||g>r+6||sample.spread>7))result.unsure=true;
      }
      // A dark orange centre can pull the Lab match towards orange
      // even on a blue patch. Require independent orange hue evidence.
      const [red,green,blue]=sample.rgb;
      // Saturated orange in shade can have a hue of only 8–18 degrees.
      // Look for a separate green signal above a near-black blue channel.
      const orange=i!==4&&red>=60&&green>=.145*red&&green<.48*red&&
        (blue<.10*red&&green-blue>=.26*red||
         'RL'.includes(names[j])&&warmCluster[j]&&blue<.10*red&&green-blue>=.115*red);
      if(i!==4&&result.value==='B'&&hue!=='B'){
        if(hue==='R'||hue==='F'||hue==='L'||hue==='U'||hue==='D'){
          result.value=hue;result.unsure=false;
        }else result.unsure=true;
      }
      if(orange){result.value='B';result.unsure=false}
      // In deep shade the opposite side has no warm centre of its own.
      // A centre inferred from orientation supplies no colour calibration.
      // Ring repeated red/orange readings in deep shade on that face.
      if(i!==4&&liveCells[9*j+4]?.inferred&&red<90&&
         (result.value==='B'||result.value==='F')&&red>green&&red>blue)warm.push(9*j+i);
      if(i!==4&&liveCells[9*j+4]?.inferred&&result.value==='U'&&
         green<115&&green>Math.max(red,blue)+10)sample.tintedWhite=true;
      if(shadedOrange&&j===1&&orange&&red<110&&green-blue<.26*red)warm.push(9*j+i);
      if('FB'.includes(names[j])&&(matched[j]||shadedOrange)&&i!==4){
        const local=warmMatch(sample,row[4],names[j]);
        if(local==='ambiguous')warm.push(9*j+i);
        else if(local){result.value=local;result.unsure=false}
      }
      if(result.value==='U'&&Math.max(...sample.rgb)<55)result.unsure=true;
      if((sample.mixed||sample.spread>10)&&i!==4)result.unsure=true;
      // Clipped white and washed-out yellow are indistinguishable.
      // Only an independent, unsaturated observation may cast a vote.
      if(lit&&i!==4&&result.value==='U'&&Math.max(...sample.rgb)>=250&&Math.min(...sample.rgb)>=226){
        result.unsure=true;glare.push(9*j+i);
      }
      values.push(i===4?names[j]:result.value);
      if(i===4?!matched[j]:result.unsure||sample.centre[0]<6&&result.value!=='R')uncertain.add(9*j+i);
    }));
    return {values,uncertain,costs,palette,glare,warm};
  }
  // Diagnostics stay in this tab. Each run uses one clock, including
  // time spent turning the cube, answering questions and retrying.
  let trace=null,previous='',lastTorch;
  const logKey='cq.two.last.v1';
  const stamp=()=>Math.round(performance.now()-began);
  const square=i=>faces[Math.floor(i/9)]+(i%9+1);
  function eventLog(kind,...args){
    if(trace)trace.events.push([stamp(),kind,...args]);
  }
  function torchLog(reason,requested=null){
    if(!trace||!feed)return;
    let state=null;
    try{state=feed.getVideoTracks()[0]?.getSettings?.().torch??null}catch{}
    if(reason!=='observed'||state!==lastTorch)
      trace.torch.push([stamp(),target?.view??shots.length+1,reason,requested,state]);
    lastTorch=state;
  }
  function rawCodes(reading,rows,matched){
    // readColours assigns the expected centre even if it was rejected.
    // Do not pass that expectation off as a measured colour.
    return reading.values.map((v,i)=>{
      if(i%9===4&&!matched[Math.floor(i/9)])
        v=hueClass(rows[Math.floor(i/9)][4])||'?';
      return reading.uncertain.has(i)?v.toLowerCase():v;
    }).join('');
  }
  function logSample(ms,raw='',votes='',kept='',strength=''){
    // Keep only six colour counts per sticker for the short palette.
    // No frame history or RGB trace is needed in the embedded scanner.
    if(raw&&!target){
      const totals=voteTotals[shots.length];
      for(let i=0;i<raw.length;i++){
        const v=raw[i].toUpperCase();
        if(!faces.includes(v))continue;
        const counts=totals[i]??=new Map();
        counts.set(v,(counts.get(v)||0)+1);
      }
    }
    if(!trace)return;
    const frame=[target?.view??shots.length+1,raw,votes,kept,strength];
    const last=trace.frames.at(-1);
    if(last&&frame.every((x,i)=>last[i+1]===x))last[0].push(ms);
    else trace.frames.push([[ms],...frame]);
  }
  function report(status,cube){
    const now=performance.now(),times={...durations};
    if(phase)times[phase]+=now-phaseStart;
    return {mode:'two',status,stage,phase,edits,light:mounted?'unspecified':['day','warm','shadow'][$('light').selectedIndex],
      seconds:Math.round((now-began)/100)/10,
      phaseSeconds:Object.fromEntries(Object.entries(times).map(([k,v])=>[k,Math.round(v/100)/10])),
      guideY:yAngles(initial),faceTiming,retries,extra:answers.length,facelets:cube??null,match:cube?true:null,
      shots,answers,trace,...(preview?{draftView:preview.cells.join(''),reviewMs:stamp()-preview.log.startMs}:{}),...(baseDraft?{draftBase:baseDraft.cells.join('')}:{}),...(savedSecond?{savedSecond}:{})};
  }
  function snapshot(){
    if(!trace)return previous;
    torchLog('observed');
    return JSON.stringify(report('partial'));
  }
  function saveTrace(json){
    if(!diagnostics)return;
    previous=json;
    try{sessionStorage.setItem(logKey,json)}catch{}
  }
  function startTrace(){
    if(!diagnostics)return;
    trace={
      schema:2,pixels:[],reviews:[],
      reviewFields:'camera = last reading including tentative colours. raw = retained scan before review. shown and accepted include the retained top on scan 1. Only reviewedFaces were offered for editing. Indices start at 0 in order[view-1]. elapsedMs from review start, choiceMs from tapping sticker.',
      pixelFields:'[ms,view,medianRGB,spread,mixed,centreMatches,registered,paletteLab]. RGB triples 0-255 before white balance, spread in Lab distance and mixed bits follow order[view-1]. Face bits top/left/right. Reference Lab in URFDLB order. Match ms in frames for classification, votes and retained colours. No samples without tracking.',
      clock:'ms from start; faceTiming offsets are relative to each startMs',
      colours:'U white R blue F red D yellow L green B orange. ? unknown',
      order:[1,2].map(view=>Array.from({length:27},(_,i)=>squareNames([i],view===2)[0]).join(' ')),
      fields:'[sampleTimesMs,view,raw,votes,kept,lead]. Identical frames share timestamps. Empty raw = lost tracking. Lowercase raw = doubtful, lowercase vote = weaker. - = no vote. Lowercase kept = held back. Lead = confidence margin x10 rounded, base 36, z = 35 or more.',
      torchFields:'[ms,view,event,requested,reported]. null = unavailable. stop records last setting before release.',
      torch:[],events:[],frames:[]
    };
    lastTorch=undefined;
    toolbar.hidden=false;
  }
  const toolbar=document.createElement('div');
  toolbar.id='scan-export';
  toolbar.style.cssText='position:sticky;bottom:0;z-index:12;display:flex;gap:8px;justify-content:center;background:#e6f7ef;padding:6px 0 max(8px,env(safe-area-inset-bottom))';
  const fallback=document.createElement('dialog'),box=document.createElement('textarea');
  fallback.style.cssText='width:min(90%,440px);border-radius:14px;color:#182c48';
  box.readOnly=true;box.style.cssText='width:100%;height:30vh';
  fallback.append(box,button('OK',()=>fallback.close()));
  fallback.onclose=()=>{box.value=''};
  if(diagnostics)(mounted?root:document.body).append(fallback);
  const copyLog=button('',async()=>{
    const json=snapshot();
    try{
      await navigator.clipboard.writeText(json);
      copyLog.textContent='✓ '+word('copied');
      later(()=>copyLog.textContent=word('copyLog'),1800);
    }catch{
      if(signal.aborted)return;
      box.value=json;fallback.showModal();box.focus();box.select();
    }
  });
  const download=button('',()=>{
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([snapshot()],{type:'application/json'}));
    a.download='cube-scan-'+Date.now()+'.json';
    urls.add(a.href);document.body.append(a);a.click();a.remove();
    later(()=>{URL.revokeObjectURL(a.href);urls.delete(a.href)},30000);
  });
  toolbar.append(copyLog,download);if(diagnostics)panel.after(toolbar);
  if(diagnostics)try{previous=sessionStorage.getItem(logKey)||''}catch{}
  toolbar.hidden=!previous;
  function positionExport(){
    const prompt=stage==='turn'||stage==='ready';
    toolbar.style.pointerEvents=prompt?'none':'auto';
    copyLog.style.pointerEvents=download.style.pointerEvents='auto';
    toolbar.style.position=prompt?'fixed':'sticky';
    toolbar.style.left=toolbar.style.right=prompt?'0':'';
    toolbar.style.top=prompt?'0':'';
    toolbar.style.bottom=prompt?'auto':'0';
    toolbar.style.background=prompt?'transparent':'#e6f7ef';
  }
  function halt(){
    torchLog('stop');
    torchBusy=false;settleUntil=0;unlockedAt=null;
    tracker=GridTrack.create();token++;cancelAnimationFrame(raf);
    feed?.getTracks().forEach(t=>{t.onended=null;t.stop()});
    feed=null;video.srcObject=null;
  }
  function close(ok=false,cube=null,silent=false){
    if(signal.aborted)return;
    clearPendingReview();halt();preview=null;confirmedViews.forEach(m=>m.clear());
    if(trace){
      if(!ok)saveTrace(JSON.stringify(report('abandoned')));
      trace=null;
    }
    if(!ok)expire();
    pic.clearRect(0,0,size,size);ctx.clearRect(0,0,size,size);
    if(mounted){
      release();controller.abort();stage='idle';panel.replaceChildren();
      timers.forEach(clearTimeout);urls.forEach(url=>URL.revokeObjectURL(url));
      timers.clear();urls.clear();shell.remove();
      if(ok)options.onConfirm?.(cube);
      else if(!silent)options.onCancel?.();
      return;
    }
    $('log').hidden=!$('log').querySelector('textarea').value;
    lastAccepted.fill(null);voteTotals[0]=[];voteTotals[1]=[];
    evidence[0]=[];evidence[1]=[];animateBase=false;
    savedSecond=null;wantedZoom=null;wantLight=false;target=manualTarget=null;checked.clear();checks=[];baseDraft=baseBatch=null;selected=null;stage='idle';shots=[];answers=[];clearReadings();panel.replaceChildren();panel.hidden=true;
    positionExport();$('home').hidden=false;$('title').textContent=t('title');$('notice').textContent='';
  }
  function actions(...buttons){
    const div=document.createElement('div');div.className='stack';
    div.append(...buttons,button(t('reset'),()=>close()));panel.append(div);
  }
  function primary(label,fn){
    const b=button(word(label),fn);b.className='primary';return b;
  }
  function say(msg,tag='p'){
    const el=document.createElement(tag);el.textContent=msg;panel.append(el);
  }
  // Local elapsed time includes camera startup, pauses and repeated attempts.
  let phase,phaseStart,durations;
  // Image-plane angles, not a physical camera tilt. Use the fitted vertices
  // at each milestone, never the fallback Y on a frame with no tracking.
  function yAngles(p){
    const [x,y]=p[6];
    const degrees=(a,b)=>Math.round(Math.atan2(a,b)*1800/Math.PI)/10;
    return [degrees(y-p[5][1],x-p[5][0]),degrees(y-p[1][1],p[1][0]-x),
            degrees(p[3][0]-x,p[3][1]-y)];
  }
  let faceTiming,attemptStart,attempt;
  const elapsed=()=>Math.round(performance.now()-attemptStart);
  // Each entry is [elapsed ms, top, left, right]. Include seconds when
  // nothing has been detected and keep the final partial second separately.
  function traceProgress(){
    if(target||!attempt||attempt.endMs!==undefined)return;
    const ms=elapsed();
    while(attempt.progress.length<Math.floor(ms/1000)){
      attempt.progress.push([1000*(attempt.progress.length+1),...counts]);
    }
  }
  function beginAttempt(){
    voteTotals[shots.length]=[];
    attemptStart=performance.now();
    attempt={startMs:stamp(),view:shots.length+1,firstCentreMs:null,firstY:null,faces:{},progress:[],lightChanges:[],missing:[],maths:[],
      cameraMs:null,firstFrameMs:null,firstOutlineMs:null,firstAnchorMs:null,firstLockMs:null,
      samples:0,noOutline:0,noAnchor:0,unsettled:0};
    for(const key of ['top','left','right']){
      attempt.faces[key]={centreMs:null,finishMs:null,fromFirstMs:null,finishY:null,known:0};
    }
    faceTiming.push(attempt);
  }
  function recordFaces(reading,pose){
    const ms=elapsed();
    const gaps=squareNames(reading.uncertain,attempt.view===2).join(' ');
    if(attempt.missing.at(-1)?.[1]!==gaps)attempt.missing.push([ms,gaps]);
    const angles=pose?yAngles(pose):null;
    for(const [f,face] of Object.values(attempt.faces).entries()){
      const start=f*9;
      face.known=0;
      for(let i=start;i<start+9;i++)if(!reading.uncertain.has(i))face.known++;
      if(face.centreMs===null&&!reading.uncertain.has(start+4)){
        face.centreMs=ms;
        if(attempt.firstCentreMs===null){
          attempt.firstCentreMs=ms;attempt.firstY=angles;
        }
      }
      if(face.known===9&&face.finishMs===null){
        face.finishMs=ms;face.fromFirstMs=ms-attempt.firstCentreMs;
        face.finishY=angles;
      }
    }
  }
  function timePhase(next){
    const now=performance.now();
    if(phase)durations[phase]+=now-phaseStart;
    phase=next;phaseStart=now;eventLog('phase',next);
  }
  // Same ULF / URB ordering as the camera. Only the fixed centres matter.
  function centreDiagram(second,rescan=false,focus=null){
    const svg=(tag,attrs)=>{
      const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
      for(const [key,value] of Object.entries(attrs))node.setAttribute(key,value);
      return node;
    };
    const diagram=svg('svg',{viewBox:'0 0 300 282',role:'img','aria-label':word(second?'other':'one')});
    diagram.append(svg('ellipse',{cx:150,cy:261,rx:92,ry:12,fill:'#071d30',opacity:.6}));
    const matrices=['40 -21 40 21 30 86','40 21 0 41 30 86','40 -21 0 41 150 149'];
    [...(focus?holds[second?1:0]:expectedCentres())].forEach((face,j)=>{
      const group=svg('g',{transform:'matrix('+matrices[j]+')'});
      group.append(svg('rect',{width:3,height:3,fill:'#091e32',stroke:'#091e32','stroke-width':.105,'stroke-linejoin':'round'}));
      for(let k=0;k<9;k++){
        const fill=k===4?colours[faces.indexOf(face)]:['#66849b','#405e75','#304b63'][j];
        group.append(svg('rect',{x:k%3+.04,y:Math.floor(k/3)+.04,width:.92,height:.92,rx:.095,fill}));
      }
      if(focus&&Math.floor(focus.index/9)===j){
        const k=focus.index%9;
        for(const [stroke,width] of [['#091e32',.19],['#ffe354',.11]])
          group.append(svg('circle',{cx:k%3+.5,cy:Math.floor(k/3)+.5,r:.36,fill:'none',stroke,'stroke-width':width}));
      }
      diagram.append(group);
    });
    if(second&&!rescan)diagram.append(svg('path',{d:'M 17 62 C 5 -3 295 -3 283 62 M 267 47 L 283 64 L 295 43',fill:'none',stroke:'#ffe354','stroke-width':6,'stroke-linecap':'round','stroke-linejoin':'round'}));
    return diagram;
  }
  function setupPrompt(){
    const second=stage==='turn';
    const prompt=button('',()=>{
      if(stage!==(second?'turn':'ready'))return;
      timePhase(second?'scan2':'scan1');open();$('title').scrollIntoView({block:'start'});
    });
    prompt.style.paddingTop='58px';prompt.style.gap='clamp(6px,1.6vh,14px)';
    prompt.id=second?'turn-cube':'ready-cube';prompt.className='scan-setup';
    const add=(tag,label)=>{
      const el=document.createElement(tag);el.textContent=label;prompt.append(el);
    };
    add('small',word('scan')+' '+(second?2:1)+' / 2');
    add('strong',word(second?'rotate':'ready'));
    prompt.append(centreDiagram(second));
    add('span',word(second?'turnGrip':'matchCentres'));
    if(!second){
      add('span',word('setupTip'));
      prompt.lastChild.style.cssText='font-size:15px;line-height:1.35;max-width:340px;font-weight:450;color:#d4e9f5';
    }
    add('b',word(second?'nextScan':'firstScan'));
    panel.append(prompt);prompt.focus({preventScroll:true});
  }
  function render(){
    positionExport();eventLog('screen',stage,target?square(target.at):null);
    panel.replaceChildren();$('notice').textContent='';
    canvas.dataset.fit=String(stage==='fit');
    $('title').textContent=word('two')+' · '+Math.min(2,shots.length+1)+'/2';
    const setup=stage==='ready'||stage==='turn';
    if(mounted)$('exit').classList.toggle('setup-exit',setup);
    if(setup){setupPrompt();return}
    if(stage==='preview'){reviewView();return}
    if(stage==='review'){review();return}
    if(stage==='paused'){
      actions(primary('resume',()=>open(true)),...(target?[button(word('focusManual'),()=>finishTarget(null,true))]:[]));return
    }
    if(stage==='live')liveBar();
    panel.append(canvas);
    if(target){
      $('title').textContent=focusLabel(target);
      guide({index:target.index});guidance.textContent=word('focusGuide');panel.append(guidance);
      actions(button(word('focusManual'),()=>finishTarget(null,true)),
              button(word('focusNext'),()=>finishTarget(null)));
      return;
    }
    if(stage==='fit'){
      say(word('fit'),'small');
      actions(primary('use',accept),button(word('redo'),retry));
    }else{
      guide(hint);panel.append(guidance,strip,meter);if(shots.length)say(word('remembered'),'small');
      const b=button(word('adjust'),()=>{halt();stage='fit';draw();render()});
      const review=primary('reviewNow',()=>{if(latest)showReading(latest)});
      review.id='review-live';review.disabled=!latest||!aligned.every(Boolean);b.disabled=stage!=='live';actions(review,b);
    }
  }
  function retry(){retries++;open()}
  async function open(resuming=false){
    if(signal.aborted)return;
    halt();if(!shots.length)expire();else if(!target)notify(observed(),'partial');
    tracker=GridTrack.create();tracked=false;candidate=lostAt=null;skippedFit=0;visibleFaces=[];
    guidePose=null;nearSince=partialSince=null;
    if(!resuming){aligned=[false,false,false];if(!target)beginAttempt()}
    else attempt.resumed=true;
    lastSample=-Infinity;guide(null);canvas.removeAttribute('aria-label');if(!resuming)clearReadings();stage='opening';points=initial.map(p=>p.slice());drag=null;
    ctx.clearRect(0,0,size,size);render();
    const id=token;
    try{
      const s=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:1280}}});
      if(id!==token){s.getTracks().forEach(t=>t.stop());return}
      if(!target)attempt.cameraMs??=elapsed();
      feed=s;torchLog('open');video.srcObject=s;s.getVideoTracks()[0].onended=()=>{if(id===token)pauseCorner()};
      await video.play();if(id!==token)return;
      function paintFrame(){
        if(id!==token)return;
        const w=video.videoWidth,h=video.videoHeight,l=Math.min(w,h);
        if(l&&video.readyState>=2){
          if(!target){attempt.firstFrameMs??=elapsed();traceProgress()}
          drawCamera(video,w,h);
          if(stage==='opening'){stage='live';render()}
          sampleLive(performance.now());
          if(id!==token)return;
          draw();
        }
        raf=requestAnimationFrame(paintFrame);
      }
      paintFrame();
    }catch(error){
      if(id!==token)return;
      eventLog('cameraError',error.name);
      pauseCorner();$('notice').textContent=t('error');
    }
  }
  function pauseCorner(){
    if(!['live','opening','fit'].includes(stage))return;
    pic.clearRect(0,0,size,size);ctx.clearRect(0,0,size,size);
    halt();stage='paused';render();
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseCorner()},{signal});
  window.addEventListener('pagehide',pauseCorner,{signal});
  const checkpoint=()=>{if(trace)saveTrace(snapshot())};
  window.addEventListener('pagehide',checkpoint,{signal});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)checkpoint()},{signal});
  function accept(){
    const rows=readRows();
    if(rows.some(row=>!row)){$('notice').textContent=word('align');return}
    const manual=readColours(rows);
    eventLog('handAlign',shots.length+1,rawCodes(manual,rows,centreMatches(rows)));
    // Hand alignment may fill gaps. Keep previously established colours
    // unless the player explicitly edits them in review.
    liveCells.forEach((cell,i)=>{
      if(!cell.value)return;
      manual.values[i]=cell.value;
      if(cell.conflict)manual.uncertain.add(i);
      else manual.uncertain.delete(i);
    });
    excessColours(manual);
    showReading(manual);
  }
  // Unknown stickers are never promoted to the camera's best guess.
  function asShot(reading){
    return reading.values.map((v,i)=>reading.uncertain.has(i)&&!reading.provisional?.has(i)?'?':v).join('');
  }
  // Retakes never seed a tracker. Combine evidence only after the player
  // has presented the correct centres, in face coordinates.
  function combinedShot(reading,save=false){
    const view=shots.length,old=evidence[view],shot=[...asShot(reading)];
    const next=[];
    for(let i=0;i<27;i++){
      const cell=liveCells[i],v=shot[i],prior=old[i];
      const quality=v==='?'||cell.disputed||reading.provisional?.has(i)?0:
        Math.min(5,cell.support?.[v]||0)+Math.min(3,cell.strength||0);
      let entry={v,quality};
      if(prior&&i%9!==4&&prior.v!==v&&prior.quality>=5){
        if(v==='?'&&!cell.conflict&&!cell.disputed)entry=prior;
        else if(v!=='?'&&quality<prior.quality+2){
          entry={v:'?',quality:0};
        }
      }
      // Don't let two weak orange votes on the shaded side force a
      // different legal base when the orange centre was inferred.
      if(liveCells[22].inferred&&i>=9&&i<18&&cell.warmRisk>=2&&v==='B')entry={v:'?',quality:0};
      if((cell.disputed||(!reading.repairSurplus&&reading.provisional?.has(i))||cell.value&&cell.candidate!==cell.value&&cell.hits>=2&&cell.strength<3)&&i%9!==4)entry={v:'?',quality:0};
      next.push(entry);shot[i]=entry.v;
    }
    if(save){
      evidence[view]=next;
      if(shot.join('')!==asShot(reading))eventLog('reconciled',view+1,asShot(reading),shot.join(''));
    }
    return shot.join('');
  }
  // Number stickers in face order, rotating both top grids into the game frame.
  function squareNames(indices,second){
    return [...indices].sort((a,b)=>a-b).map(i=>square(cubeIndex(second?2:1,i)));
  }
  let pendingReview=null;
  function clearPendingReview(){pendingReview=null}
  // Only use the frame from the current tracker sample. The common U
  // coordinates are reversed in view two. B and L are already face-on.
  function visibleQuestion(cubes,steps=1){
    if(!tracked||stage!=='live'||cubes.length<2||cubes.length>6**steps)return null;
    let best=null;
    for(const f of [1,2,0]){
      if(!visibleFaces[f])continue;
      const map=project(quads[f].map(i=>points[i]));
      for(let j=0;j<9;j++){
        const at=cubeIndex(2,f*9+j);
        const groups=new Map();
        for(const c of cubes){
          if(!groups.has(c[at]))groups.set(c[at],[]);
          groups.get(c[at]).push(c);
        }
        const sets=[...groups.values()];
        if(sets.length<2||steps===1&&sets.length!==cubes.length)continue;
        // Prefer a guaranteed two-answer path. If no visible square
        // guarantees that, allow a split that works for most candidates.
        // Other branches go to a retake instead of a third question.
        const unresolved=sets.reduce((n,g)=>n+(g.length>1&&question(g,1)<0?g.length:0),0);
        if(unresolved*2>=cubes.length)continue;
        const worst=Math.max(...sets.map(g=>g.length));
        const cost=sets.reduce((n,g)=>n+g.length*g.length,0);
        const poly=[[0,0],[1,0],[1,1],[0,1]].map(([x,y])=>map((j%3+x)/3,((j/3|0)+y)/3));
        if(!poly.flat().every(v=>v>.01&&v<.99))continue;
        const width=Math.min(...poly.map(([x,y],i)=>{
          const [a,b]=poly[(i+1)%4];return Math.hypot(x-a,y-b);
        }));
        const preferred=!!liveCells[f*9+j].disputed;
        if(width>.036&&(!best||preferred&&!best.preferred||preferred===best.preferred&&(unresolved<best.unresolved||unresolved===best.unresolved&&(worst<best.worst||worst===best.worst&&
          (cost<best.cost||cost===best.cost&&width>best.width)))))
          best={at,poly,width,worst,cost,preferred,unresolved,index:f*9+j,options:[...groups.keys()]};
      }
    }
    return best;
  }
  function finishByMaths(reading,due=false,changing=false){
    const shot=combinedShot(reading);
    if(!lastFit||lastFit.shot!==shot){
      const seen=observed([shots[0],shot]);
      // Up to six unseen stickers beyond the eight on the base. A single
      // square can never distinguish more than six answers.
      if(seen.split('?').length>15){lastFit=null;return false}
      const fit=CubeComplete.fits(seen,'D',256);
      const ask=fit.count>1?question(fit.cubes,1):-1;
      lastFit={shot,cubes:fit.cubes,count:fit.count,ask,since:elapsed(),known:fit.known};
      attempt.maths.push([lastFit.since,fit.count,ask>=27&&ask<36?'D'+(ask-26):null]);
    }
    const {count,ask,since}=lastFit;
    if(!count||changing&&!due)return false;
    // Display unanimous deductions without feeding them back as votes.
    // Rebuild from the current fit on every sample. A changed reading
    // invalidates the old set, including deductions made from it.
    const derived=[];
    if(stage==='live'&&lastFit.known){
      for(const i of reading.uncertain){
        const at=cubeIndex(2,i);
        const v=lastFit.known[at];
        if(v==='?'||i%9===4||shot[i]!=='?')continue;
        paintChip(i,v);chips[i].textContent='✓';derived.push(i);
        counts[Math.floor(i/9)]=9-[...reading.uncertain].filter(k=>Math.floor(k/9)===Math.floor(i/9)&&!derived.includes(k)).length;
      }
      if(derived.length){
        meter.value=counts.reduce((a,b)=>a+b,0);
        seenLabel.textContent=meter.value+' / 27 · '+derived.length+' '+word('deduced');
        if(!lastFit.logged){
          eventLog('deduced',squareNames(derived,true));lastFit.logged=true;
        }
      }
    }
    const single=count===1?null:visibleQuestion(lastFit.cubes);
    const base=ask>=27&&ask<36;
    const next=single||(!base&&visibleQuestion(lastFit.cubes,2));
    if(next)guide({index:next.index,pair:next.options.length===2?next.options:null});
    else if(derived.includes(hint?.index))guide(null);
    const disputed=next&&liveCells[next.index].disputed;
    // If all five visible faces are complete and only the hidden base
    // differs, more frames of this view cannot answer the question.
    const baseOnly=base&&!shot.includes('?')&&!shots[0].includes('?')&&
      lastFit.cubes.every(c=>c.slice(0,27)===lastFit.cubes[0].slice(0,27)&&c.slice(36)===lastFit.cubes[0].slice(36));
    if(count!==1&&!baseOnly&&!due&&!disputed&&elapsed()-since<(single||base?380:850))return false;
    const visible=next;
    if(!visible&&count!==1&&!base)return false;
    attempt.finishBy=count===1?'unique':'baseQuestion';
    if(visible){
      attempt.finishBy='visibleQuestion';
      attempt.marked=faces[Math.floor(visible.at/9)]+(visible.at%9+1);
    }
    showReading(reading);
    return true;
  }
  function showReading(reading){
    if((shots.length&&shots[0][4]!=='U'?[4,13,22]:[13,22]).some(i=>reading.uncertain.has(i))){
      guidance.textContent=word('align');$('notice').textContent=word('align');return;
    }
    halt();pic.clearRect(0,0,size,size);ctx.clearRect(0,0,size,size);
    if(stage==='fit')attempt.manual=true;
    recordFaces(reading,stage==='fit'||tracked?points:null);
    traceProgress();
    attempt.endMs=elapsed();
    if(attempt.progress.at(-1)?.[0]!==attempt.endMs)
      attempt.progress.push([attempt.endMs,...Object.values(attempt.faces).map(f=>f.known)]);
    // Use exactly the evidence tested by the live legality check.
    shots.push(combinedShot(reading,true));
    eventLog('capture',shots.length,shots.at(-1),attempt.finishBy||stage);
    const view=shots.length,pose=tracked||stage==='fit'?points.map(p=>p.slice()):null;
    const borderline=liveCells.flatMap((cell,i)=>(cell.warmRisk>=2||cell.tintRisk>=2)?[i]:[]);
    clearReadings();
    animateBase=!savedSecond;
    if(savedSecond){
      shots.push(savedSecond);savedSecond=null;
      eventLog('reuse',2);
    }
    startPreview(view,pose,reading,borderline);
  }
  // A view review uses exactly the same sticker coordinates as sampling.
  // The second top is reversed. Keep manual readings apart from deductions.
  const lastAccepted=[null,null],voteTotals=[[],[]];
  let preview=null;
  const confirmedViews=[new Map(),new Map()];
  function startPreview(view,pose,reading,borderline){
    const raw=shots[view-1],s=observed();
    const fit=shots.length===2?(pendingReview?.s===s?pendingReview.fit:infer(s)):null;
    const cubes=fit?.cubes||[],flagged=[];
    const shown=[...raw].map((c,i)=>{
      // Keep the original top observations for the reversed view, but
      // exclude them from the first review, including its rings and gaps.
      if(view===1&&i<9)return i===4?'U':c;
      const at=cubeIndex(view,i);
      if(i%9===4)return holds[view-1][Math.floor(i/9)];
      const common=cubes.length&&cubes.every(x=>x[at]===cubes[0][at])?cubes[0][at]:null;
      const value=cubes.length&&!common?'?':common||s[at];
      // A blank recovered identically in every legal completion needs no
      // prompt. Still flag contradictions, repairs and borderline colours.
      const conflict=view===2&&i<9&&c!=='?'&&shots[0][8-i]!=='?'&&shots[0][8-i]!==c;
      if(value==='?'||conflict||c!=='?'&&value!==c||borderline.includes(i)&&c!=='?'||
         !common&&(reading.uncertain.has(i)||reading.provisional?.has(i)||square(at)===attempt.marked))flagged.push(i);
      return value;
    }).join('');
    const log={view,reviewedFaces:view===1?holds[0].slice(1):holds[1],startMs:stamp(),camera:reading.values.join(''),raw,shown,borderline:borderline.map(i=>square(cubeIndex(view,i))),flagged:flagged.map(i=>square(cubeIndex(view,i))),changes:[]};
    trace?.reviews.push(log);
    preview={view,pose,log,original:s,fit,cells:[...shown],active:null,history:[],checked:new Set()};
    timePhase('review'+view);stage='preview';render();
  }
  // Review the two original orientations. Only the second shows the top.
  const reviewNumber=at=>cameraIndex(1,at)>=9?1:2;
  function revisit(s,fit,focus,view=reviewNumber(focus)){
    const raw=shots[view-1],prior=lastAccepted[view-1];
    const cubes=fit.cubes||[],flagged=[];
    const related=cubes.length?null:excessPieces(s).find(group=>group.includes(focus));
    const shown=[...raw].map((v,i)=>{
      if(view===1&&i<9)return v;
      const at=cubeIndex(view,i),choices=new Set(cubes.map(c=>c[at]));
      const old=prior?.accepted[i]||v;
      const value=s[at]!=='?'?s[at]:old!=='?'?old:choices.size===1?[...choices][0]:'?';
      if(i%9!==4&&(at===focus||related?.includes(at)&&!confirmedViews.some(m=>m.has(at))||value==='?'||choices.size>1||
        choices.size===1&&!choices.has(value)))flagged.push(square(at));
      return value;
    }).join('');
    const log={view,recheck:true,reviewedFaces:view===1?holds[0].slice(1):holds[1],startMs:stamp(),raw,shown,flagged,changes:[]};
    trace?.reviews.push(log);
    preview={view,log,original:s,fit,cells:[...shown],history:[],active:null,verified:new Set()};
    eventLog('recheck',view,flagged,fit.count);
    timePhase('review'+view);stage='preview';render();
  }
  function recordColour(d,i,value,undo=false){
    const ms=stamp(),from=d.cells[i],at=cubeIndex(d.view,i);
    // An explicit same-colour answer is evidence too. Undo must restore
    // both the original colour and whether it had already been checked.
    const checked=d.verified||d.checked,verified=checked.has(i);
    if(from===value&&verified&&!undo)return;
    if(!undo)checked.add(i);
    d.log.changes.push({square:square(at),index:i,raw:d.log.raw[i],shown:d.log.shown[i],from,to:value,
      ms,elapsedMs:ms-d.log.startMs,choiceMs:undo?null:ms-d.selectedAt,undo});
    if(!undo)d.history.push([i,from,verified]);
    d.cells[i]=value;
  }
  function finishPreview(d,switchView=false){
    if(preview!==d)return;
    const {view,log,cells}=d,changed=[];
    const raw=[...log.raw];
    // Confirming a recheck also confirms unchanged rings. Merely
    // switching views saves explicit edits only. Never lock a blank.
    if(d.verified&&!switchView)cells.forEach((v,i)=>{
      if(v!=='?'&&log.flagged.includes(square(cubeIndex(view,i))))d.verified.add(i);
    });
    cells.forEach((v,i)=>{
      if(v===log.shown[i]&&!(d.verified||d.checked).has(i))return;
      const at=cubeIndex(view,i);
      confirmedViews[view-1].set(at,v);
      confirmedViews[2-view].delete(at);
      raw[i]=v;
      if(v!==log.shown[i])changed.push(square(at));
    });
    shots[view-1]=raw.join('');
    edits+=changed.length;
    log.endMs=stamp();log.durationMs=log.endMs-log.startMs;
    log.accepted=cells.join('');log.corrected=changed;
    lastAccepted[view-1]={accepted:log.accepted};
    eventLog('acceptView',view,changed);
    preview=null;
    log.verified=[...(d.verified||d.checked)].map(i=>square(cubeIndex(view,i)));
    if(d.verified){
      clearPendingReview();selected=null;
      if(switchView){
        const s=observed();revisit(s,infer(s),null,3-view);return;
      }
    }else if(changed.length||d.checked.size)clearPendingReview();
    else if(d.fit)pendingReview={s:d.original,fit:d.fit};
    if(shots.length===1){timePhase('turn');notify(observed(),'partial');stage='turn';render();return}
    timePhase('check');stage='review';selected=null;render();
    $('title').scrollIntoView({block:'start'});
  }
  function previewGrid(d){
    const svg=(tag,attrs)=>{
      const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
      for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);
      return node;
    };
    const pose=d.pose||initial;
    const axis=j=>pose.map(p=>p[j]),min=j=>Math.min(...axis(j)),span=j=>Math.max(...axis(j))-min(j);
    // Centre and enlarge the capture. Blend towards a regular cube so
    // steep or narrow faces still offer usable touch targets.
    const norm=pose.map((p,i)=>p.map((x,j)=>.48*((x-min(j))/(span(j)||1))+.52*(initial[i][j]-(j ? .08 : .09))/(j ? .85 : .82)));
    // A shallow, symmetrical top gives the two side grids larger targets.
    const sidesOnly=d.view===1;
    const corners=sidesOnly?[[.5,.02],[1,.12],[.98,.82],[.5,.98],[.02,.82],[0,.12],[.5,.24]]:
      quads.every(ids=>valid(ids.map(i=>norm[i])))?norm:initial;
    const diagram=svg('svg',{viewBox:'-3 -3 306 306',role:'group','aria-label':word('reviewView')+' '+d.view});
    diagram.id='view-cube';
    diagram.style.cssText='display:block;width:min(100%,45vh,366px);margin:6px auto;touch-action:manipulation';
    const select=i=>{
      d.active=i;d.selectedAt=stamp();drawPreviewSelection();
    };
    const tiles=[];
    quads.forEach((ids,f)=>{
      const map=project(ids.map(i=>corners[i]));
      for(let k=0;k<9;k++){
        const i=9*f+k,x=k%3,y=Math.floor(k/3),v=d.cells[i];
        const at=(u,w)=>map((x+u)/3,(y+w)/3).map(a=>300*a);
        const points=[[0,0],[1,0],[1,1],[0,1]].map(p=>at(...p).join(',')).join(' ');
        if(sidesOnly&&f===0){
          diagram.append(svg('polygon',{points,fill:k===4?'#fff':'#c4d2df',stroke:'#52647c',
            'stroke-width':2,'stroke-linejoin':'round','aria-hidden':'true'}));
          continue;
        }
        const label=nameOf(d.cells[f*9+4])+' '+(k+1)+' · '+(v==='?'?'?':nameOf(v));
        const tile=svg('g',{'data-cell':i,'data-square':square(cubeIndex(d.view,i)),'aria-label':label});
        tile.append(svg('polygon',{points,fill:colours[faces.indexOf(v)]||'#63758a',stroke:'#10233f','stroke-width':3.2,'stroke-linejoin':'round'}));
        const [cx,cy]=at(.5,.5);
        if(k!==4){
          tile.setAttribute('role','button');tile.setAttribute('tabindex','0');tile.style.cursor='pointer';
          tile.onclick=()=>select(i);
          tile.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select(i)}};
          const changed=d.log.shown[i]!==v||(d.verified||d.checked).has(i),marked=d.log.flagged.includes(square(cubeIndex(d.view,i)));
          const mark=v==='?'?'?':changed?'✓':'';
          if(marked&&!changed){
            tile.setAttribute('data-ring','true');
            for(const [stroke,width] of [['#10233f',5],['white',2]])
              tile.append(svg('circle',{cx,cy,r:12,fill:'none',stroke,'stroke-width':width}));
          }
          if(mark){
            tile.append(svg('circle',{cx,cy,r:10,fill:changed?'#087656':'#ffe354',stroke:'#132746','stroke-width':2}));
            const t=svg('text',{x:cx,y:cy+5,'text-anchor':'middle','font-size':15,'font-weight':900,fill:changed?'white':'#132746'});
            t.textContent=mark;tile.append(t);
          }
          const ring=svg('g',{'pointer-events':'none'});
          for(const [stroke,r] of [['#10233f',15],['white',13],['#10233f',11]])
            ring.append(svg('circle',{cx,cy,r,fill:'none',stroke,'stroke-width':2}));
          tile.append(ring);tiles.push({i,tile,ring});
        }
        diagram.append(tile);
      }
    });
    panel.append(diagram);
    const palette=document.createElement('div');palette.className='choices';
    for(const v of faces){
      const b=button('',()=>{
        if(d.active===null||d.active%9===4)return;
        recordColour(d,d.active,v);d.active=null;render();
      });
      colour(b,v);b.setAttribute('aria-label',nameOf(v));palette.append(b);
    }
    const more=button(word('moreColours'),()=>drawPreviewSelection(true));
    more.id='more-colours';
    panel.append(palette,more);
    function drawPreviewSelection(expand=false){
      for(const {i,tile,ring} of tiles){
        ring.style.display=i===d.active?'':'none';tile.setAttribute('aria-pressed',String(i===d.active));
      }
      const at=d.active===null?null:cubeIndex(d.view,d.active);
      const i=d.active;
      // Narrow the stored candidates with edits in this draft. Do not
      // run another solve or lock the user into a mistaken camera result.
      const candidates=(d.fit?.cubes||[]).filter(c=>d.cells.every((v,k)=>
        k===i||v==='?'||v===d.log.shown[k]&&!(d.verified||d.checked).has(k)||c[cubeIndex(d.view,k)]===v));
      let options=new Set(candidates.map(c=>c[at]));
      if(options.size<2){
        options.clear();
        if(i!==null&&d.log.flagged.includes(square(at))){
          const v=d.cells[i],pair=['FB','UD','LR'].find(p=>p.includes(v));
          const alt=candidates[0]?.[at];
          if(alt&&alt!==v&&v!=='?')options=new Set([v,alt]);
          else if(pair)options=new Set(pair);
          else{
            const votes=voteTotals[d.view-1][i]||new Map();
            if(votes.size>=2)options=new Set([...votes].sort((a,b)=>b[1]-a[1]).slice(0,2).map(x=>x[0]));
          }
        }
      }
      if(expand||i===null||options.size===6)options.clear();
      more.hidden=!options.size;
      [...palette.children].forEach((b,k)=>{
        b.disabled=i===null;
        b.hidden=!!options.size&&!options.has(faces[k]);
        b.textContent=options.size===2?nameOf(faces[k]):'';
      });
      palette.style.gridTemplateColumns=options.size?'repeat('+options.size+',minmax(0,1fr))':'';
    }
    drawPreviewSelection();
  }
  function reviewView(){
    const d=preview;
    $('title').textContent=word('reviewView')+' · '+d.view+'/2';
    say(word(d.verified?'recheck':d.view===1?'sidesOnly':d.log.flagged.length?'reviewMarked':'reviewTap'));
    previewGrid(d);
    const ok=primary(d.cells.includes('?',d.view===1?9:0)?'withGaps':'reviewOK',()=>finishPreview(d));ok.id='accept-view';
    const undo=button(word('back'),()=>{
      const [i,v,was]=d.history.pop();recordColour(d,i,v,true);if(!was)(d.verified||d.checked).delete(i);d.active=null;render();
    });
    undo.id='undo-view';undo.disabled=!d.history.length;
    if(d.verified){
      ok.disabled=!!d.log.flagged.length&&!d.verified.size&&!d.cells.some((v,i)=>
        v!=='?'&&d.log.flagged.includes(square(cubeIndex(d.view,i))));
      const other=button(word('reviewView')+' · '+(3-d.view)+'/2',()=>finishPreview(d,true));
      other.id='other-view';
      const retries=retryButtons(d.view===1);
      for(const b of retries){
        const rescan=b.onclick;
        b.onclick=()=>{preview=null;stage='review';rescan()};
      }
      actions(ok,undo,other,...retries);
    }else actions(ok,undo);
    $('title').scrollIntoView({block:'start'});
  }
  // Merge the repeated top in a common orientation. Disagreements are
  // unknown, so neither the first view nor the last one wins by default.
  function observed(views=shots){
    const seen=Array(54).fill('?');
    views.forEach((view,j)=>[...view].forEach((v,i)=>{
      const k=cubeIndex(j+1,i);
      if(v!=='?')seen[k]=seen[k]==='?'||seen[k]===v?v:'?';
    }));
    seen[31]='D';
    for(const m of confirmedViews)for(const [i,v] of m)seen[i]=v;
    for(const [i,v] of answers)seen[i]=v;
    if(baseBatch)seen.splice(27,9,...baseBatch.value);
    return seen.join('');
  }
  function excessPieces(s){
    const surplus=[];
    for(const c of faces)for(const type of [0,1]){
      const slots=Array.from(s,(_,i)=>i).filter(i=>i%9!==4&&i%9%2===type&&s[i]===c);
      if(slots.length>4)surplus.push(slots);
    }
    return surplus;
  }
  function infer(s,singleOnly=false){
    const fit=CubeComplete.fits(s,'D',256);
    if(fit.count!==0)return fit;
    // No direct fit. Union ALL one-reading repairs, never override a
    // person's answer and never claim certainty from a truncated search.
    const candidates=new Set(),locked=new Set(answers.map(([i])=>i)),indices=[];
    for(const m of confirmedViews)for(const i of m.keys())locked.add(i);
    // The player has checked every sticker on the displayed base.
    if(baseBatch)for(let i=27;i<36;i++)locked.add(i);
    // Each colour occurs on four corners and four edges. A repair must
    // remove every surplus and break every impossible piece or duplicate.
    const surplus=excessPieces(s);
    const conflicts=[],complete=new Map();
    for(const part of pieces){
      const known=part.filter(i=>s[i]!=='?');
      for(const i of known)for(const j of known)
        if(i<j&&faces.indexOf(s[i])%3===faces.indexOf(s[j])%3)conflicts.push([i,j]);
      if(known.length!==part.length)continue;
      const key=part.map(i=>s[i]).sort().join('');
      if(complete.has(key))conflicts.push([...part,...complete.get(key)]);
      complete.set(key,part);
    }
    function possible(i,j=-1){
      return surplus.every(a=>a.length-Number(a.includes(i))-Number(a.includes(j))<=4)&&
        conflicts.every(p=>p.includes(i)||p.includes(j));
    }
    for(let i=0;i<54;i++){
      if(s[i]==='?'||i%9===4||locked.has(i))continue;
      indices.push(i);
      if(!possible(i))continue;
      const r=CubeComplete.fits(s.slice(0,i)+'?'+s.slice(i+1),'D',256);
      if(r.count===null)return {count:null};
      for(const cube of r.cubes)candidates.add(cube);
      if(candidates.size>256)return {count:null};
    }
    if(candidates.size)return {count:candidates.size,cubes:[...candidates],repaired:true};
    if(singleOnly)return fit;
    // Only search pairs if no single change could work. A budget overrun
    // falls through to targeted recovery without claiming uniqueness.
    const end=performance.now()+180;
    for(const i of indices)for(const j of indices){
      if(j<=i||!possible(i,j))continue;
      if(performance.now()>end)return {count:null};
      const pair=[...s];pair[i]=pair[j]='?';
      const r=CubeComplete.fits(pair.join(''),'D',256);
      if(r.count===null)return {count:null};
      for(const cube of r.cubes)candidates.add(cube);
      if(candidates.size>256)return {count:null};
    }
    return {count:candidates.size,cubes:[...candidates],repaired:true,pair:true};
  }
  // Only ask when every possible reply leads to a unique candidate within
  // the remaining question budget. Prefer the base among equally short paths.
  function question(cubes,remaining=2,preferCurrent=false,pair=false){
    if(cubes.length<2||remaining<1||cubes.length>6**remaining)return -1;
    const options=[];
    for(let i=0;i<54;i++){
      const groups=new Map();
      for(const cube of cubes){
        if(!groups.has(cube[i]))groups.set(cube[i],[]);
        groups.get(cube[i]).push(cube);
      }
      if(groups.size<2)continue;
      const sets=[...groups.values()],worst=Math.max(...sets.map(a=>a.length));
      if(worst>6**(remaining-1))continue;
      options.push({i,sets,worst,other:i<27||i>=36});
    }
    options.sort((a,b)=>a.worst-b.worst||(pair&&b.sets.length-a.sets.length)||(preferCurrent&&Number(sameFace(b.i))-Number(sameFace(a.i)))||a.other-b.other||a.i-b.i);
    for(const o of options){
      if(o.sets.every(g=>g.length===1||question(g,remaining-1)>=0))return o.i;
    }
    return -1;
  }
  function rescanFirst(){
    if(stage!=='review'||shots.length!==2)return;
    confirmedViews[0].clear();savedSecond=shots[1];shots=[];clearPendingReview();manualTarget=null;
    checked.clear();checks=[];baseDraft=baseBatch=null;answers=[];selected=null;retries++;
    eventLog('retake',1);timePhase('ready');stage='ready';render();
    $('title').scrollIntoView({block:'start'});
  }
  function retryButtons(first){
    const a=button(word('retakeFirst'),rescanFirst),b=button(word('retakeSecond'),rescanSecond);
    a.id='rescan-first';b.id='rescan-second';
    return first?[a,b]:[b,a];
  }
  function weakerView(){
    // Missing anchors and incomplete readings are evidence, not proof.
    // Only use the most recent attempt for each view.
    const score=shots.map((shot,i)=>{
      const a=faceTiming.findLast(t=>t.view===i+1);
      return [...shot].filter(x=>x==='?').length+(shot[4]==='?'?4:0)+
        Math.min(2,(a?.glare?.length||0)/3);
    });
    // If the suggested retake still leaves an impossible cube, inspect
    // the other view before sending the player round the same loop.
    const last=faceTiming.at(-1)?.view;
    if(last&&faceTiming.filter(a=>a.view===last).length>1&&
       score[last-1]<=score[2-last]+2)return 2-last;
    return score[0]>score[1]?0:1;
  }
  function rescanSecond(){
    if(stage!=='review'||shots.length!==2)return;
    confirmedViews[1].clear();clearPendingReview();manualTarget=null;checked.clear();checks=[];baseDraft=baseBatch=null;answers=[];selected=null;shots.pop();timePhase('scan2');retry();
    $('title').scrollIntoView({block:'start'});
  }
  // Rank checks in cube coordinates. Repeated and opposite colours cannot
  // share a physical piece. These are hints, never proof of a correction.
  const pieces=[[8,9,20],[6,18,38],[0,36,47],[2,45,11],[29,26,15],[27,44,24],[33,53,42],[35,17,51],
    [5,10],[7,19],[3,37],[1,46],[32,16],[28,25],[30,43],[34,52],[23,12],[21,41],[50,39],[48,14]];
  function suspect(s,cubes){
    const score=Array(54).fill(0),fixed=new Set(answers.map(a=>a[0]));
    for(const m of confirmedViews)for(const i of m.keys())fixed.add(i);
    for(let i=0;i<54;i++){
      if(i%9===4||i>=27&&i<36||fixed.has(i)||checked.has(i))continue;
      const c=s[i];
      // A red/orange surplus should not send the user repeatedly to
      // unrelated top stickers. Prioritise the actual surplus pieces.
      if(c==='?')score[i]=5;
      else if(s.split(c).length-1>9)score[i]=7;
      if(i<9){
        const a=shots[0][cameraIndex(1,i)],b=shots[1][cameraIndex(2,i)];
        if(a!=='?'&&b!=='?'&&a!==b)score[i]+=4;
      }
      if(cubes.length){
        const variants=new Set(cubes.map(cube=>cube[i])).size;
        score[i]=variants>1?score[i]+variants*2:0;
      }
    }
    if(!cubes.length){
      for(const piece of pieces)for(const i of piece)for(const j of piece){
        if(i===j||s[i]==='?'||s[j]==='?')continue;
        if(faces.indexOf(s[i])%3===faces.indexOf(s[j])%3)score[i]+=10;
      }
      // If two reads were wrong, at least one must be of each surplus
      // colour. Only try pairs that can remove the surplus. Bound the
      // work and use results solely to choose where to point the camera.
      const extra=[...faces].filter(c=>s.split(c).length>10);
      if(extra.length<=2&&s.split('?').length<=14){
        const indices=[...s].map((_,i)=>i).filter(i=>i%9!==4&&s[i]!=='?'&&!fixed.has(i));
        const until=performance.now()+40;
        outer:for(const i of indices)for(const j of indices){
          if(j<=i||(!extra.length&&!score[i]&&!score[j]&&!'FB'.includes(s[i])&&!'FB'.includes(s[j]))||!extra.every(c=>s[i]===c||s[j]===c))continue;
          if(performance.now()>until)break outer;
          const t=[...s];t[i]=t[j]='?';
          if(CubeComplete.fits(t.join(''),'D',32).count>0){score[i]+=25;score[j]+=25}
        }
      }
    }
    let best=-1;
    for(let i=0;i<54;i++){
      if(!score[i]||i%9===4||i>=27&&i<36||fixed.has(i)||checked.has(i))continue;
      // Finish useful checks on the current face before turning again.
      if(best<0||sameFace(i)&&!sameFace(best)||
          sameFace(i)===sameFace(best)&&score[i]>score[best])best=i;
    }
    if(best<0)return null;
    const view=reviewNumber(best);
    const index=cameraIndex(view,best);
    return {at:best,view,index};
  }
  const focusLabel=t=>word('scan')+' '+t.view+' · '+nameOf(faces[Math.floor(t.at/9)])+' · '+word('focusTitle');
  function readTarget(matched,reading){
    const i=target.index,f=Math.floor(i/9),v=reading.values[i];
    guide({index:i});
    // The white top alone cannot tell the two orientations apart.
    aligned=matched.slice();
    if(!matched[f]||!matched.slice(1).some(Boolean)||reading.uncertain.has(i)){
      stable=0;guidance.textContent=word('focusGuide');return;
    }
    stable=target.last===v?stable+1:1;target.last=v;
    guidance.textContent=nameOf(v)+' · '+stable+' / 5';
    if(stable>=5)finishTarget(v);
  }
  function finishTarget(value,manual=false){
    if(!target)return;
    const t=target;eventLog('focusResult',square(t.at),value,manual);halt();target=null;pic.clearRect(0,0,size,size);ctx.clearRect(0,0,size,size);
    if(value){
      const replace=(j,k)=>{const row=[...shots[j]];row[k]=value;shots[j]=row.join('')};
      replace(t.view-1,t.index);
      if(t.at<9)replace(0,cameraIndex(1,t.at));
    }
    manualTarget=manual?t:null;
    if(!manual){checked.add(t.at);rememberCheck(t.at,false)}
    clearReadings();stage='review';selected=manual?t.at:null;render();
    $('title').scrollIntoView({block:'start'});
  }
  // Yellow up with green at the far edge. Keep edits in game order.
  const baseRows=[6,3,0,7,4,1,8,5,2];
  const baseStyle=document.createElement('style');
  baseStyle.textContent=`
    #corner .base-scene{--edge:min(60vw,31vh,222px);width:100%;height:calc(var(--edge)*1.55);display:grid;place-items:center;margin:5px auto;overflow:visible}
    .base-model{position:relative;width:var(--edge);height:var(--edge);transform-style:preserve-3d;transform:rotateX(-66deg) rotateY(23deg)}
    #corner .base-model .plane{position:absolute;inset:0;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);width:100%;height:100%;margin:0;box-sizing:border-box;background:#10233f;border:2px solid #10233f;border-radius:6px;gap:3px;backface-visibility:hidden;transform:var(--turn) translateZ(calc(var(--edge)*.5))}
    .base-model.roll,.base-model .plane[aria-hidden]{pointer-events:none}
    .base-model button:active{transform:none}
    .base-model.flat{transform:none;transform-style:flat}
    #corner .base-model.flat .plane{display:none}
    #corner .base-model.flat .bottom{display:grid;transform:translateY(-20.337%) matrix(.9205,-.357,.3907,.841,0,0)}
    #corner .base-model.flat .plane:nth-child(1){display:grid;transform:translate(19.535%,42.05%) matrix(.9205,-.357,0,.4067,0,0)}
    #corner .base-model.flat .plane:nth-child(2){display:grid;transform:translate(-46.025%,17.85%) matrix(.3907,.841,0,.4067,0,0)}
    .base-model i{border-radius:5px;background:#51687f}
    .base-model .bottom button{border:0;border-radius:6px;min-width:0;min-height:0;width:100%;height:100%;font-size:23px}
    .base-model button.ask,.base-model button.risk{position:relative;outline:none}
    .base-model button.ask:after,.base-model button.risk:after{content:"";position:absolute;inset:13%;border:3px solid #10233f;box-shadow:0 0 0 2px white,inset 0 0 0 2px white;border-radius:50%}
    @media(prefers-reduced-motion:no-preference){
      .base-model.roll{animation:base-roll .85s ease-in-out both}
      .base-model button.ask:after,.base-model button.risk:after{animation:base-ring 1s ease-in-out 3 alternate}
    }
    @keyframes base-roll{from{transform:rotateX(-28deg) rotateY(34deg) rotateZ(-180deg)}to{transform:rotateX(-66deg) rotateY(23deg) rotateZ(0deg)}}
    @keyframes base-ring{to{transform:scale(.84)}}
  `;
  (mounted?root:document.head).append(baseStyle);
  function baseView(grid){
    const scene=document.createElement('div'),model=document.createElement('div');
    scene.className='base-scene';
    if(baseDraft)scene.style.setProperty('--edge','min(60vw,27vh,222px)');
    model.className='base-model'+(animateBase?' roll':'');
    animateBase=false;
    scene.append(model);
    for(const [f,turn] of Object.entries({R:'rotateY(0deg)',B:'rotateY(-90deg)',F:'rotateY(90deg)',L:'rotateY(180deg)',U:'rotateX(-90deg)',D:'rotateX(90deg)'})){
      const plane=f==='D'?grid:document.createElement('div');
      plane.classList.add('plane');plane.style.setProperty('--turn',turn);
      if(f!=='D'){
        plane.setAttribute('aria-hidden','true');
        for(let j=0;j<9;j++){
          const tile=document.createElement('i');
          if(j===4)tile.style.background=colours[faces.indexOf(f)];
          plane.append(tile);
        }
      }
      model.append(plane);
    }
    panel.append(scene);
    // Flatten the resting projection for reliable touchscreen hit testing.
    const flat=()=>model.className='base-model flat';
    if(!model.getAnimations().length)flat();
    else model.addEventListener('animationend',flat,{once:true});
  }
  // Before approval, test whether removing one observed sticker reveals
  // another legal base. This is a hint only, never a replacement cube.
  function sensitiveBase(s,cube){
    const alternatives=new Set(),locked=new Set(answers.map(a=>a[0]));
    if(!s.includes('?'))return -1;
    for(let i=0;i<54;i++){
      if(s[i]==='?'||i%9===4||locked.has(i)||i>=27&&i<36)continue;
      const fit=CubeComplete.fits(s.slice(0,i)+'?'+s.slice(i+1),'D',12);
      if(fit.count>1)for(const c of fit.cubes)if(c!==cube)alternatives.add(c);
    }
    let best=-1,score=0;
    for(let i=27;i<36;i++){
      if(locked.has(i))continue;
      const n=[...alternatives].filter(c=>c[i]!==cube[i]).length;
      if(n>score){score=n;best=i}
    }
    return best;
  }
  // Keep the whole base editable even when an intermediate position
  // would be impossible. Only an explicit check runs the solver.
  function editBase(){
    const d=baseDraft;
    $('title').textContent=word('baseTitle');
    say(word('orient'));
    const grid=document.createElement('div');grid.className='bottom';grid.dataset.face='D';
    for(const k of baseRows){
      const b=button('',()=>{d.active=k;d.selectedAt=stamp();render()});
      b.dataset.index=27+k;b.disabled=k===4;colour(b,d.cells[k]);
      if(d.cells[k]==='?')b.textContent='?';
      b.setAttribute('aria-label',(k+1)+' · '+(d.cells[k]==='?'?'?':nameOf(d.cells[k])));
      if(d.active===k)b.className='ask';
      if(d.original[k]!==d.cells[k])b.style.boxShadow='inset 0 0 0 3px #152840,inset 0 0 0 5px white';
      grid.append(b);
    }
    baseView(grid);
    const palette=document.createElement('div');palette.className='choices';
    for(const f of faces){
      const b=button('',()=>{
        const k=d.active;
        if(k===null||k===4)return;
        if(f!==d.cells[k]){
          d.history.push([k,d.cells[k]]);d.cells[k]=f;
          eventLog('draftEdit',square(27+k),f,d.history.at(-1)[1],stamp()-d.selectedAt);d.failed=false;
        }
        d.active=null;render();
      });
      colour(b,f);b.disabled=d.active===null;b.setAttribute('aria-label',nameOf(f));palette.append(b);
    }
    panel.append(palette);
    say(word(d.failed?'retryBase':'draftBase'));
    const check=primary('applyBase',()=>{
      if(baseDraft!==d||!check.isConnected)return;
      const value=d.cells.join(''),previous=baseBatch,start=answers.length;
      const changes=d.cells.flatMap((v,k)=>v===d.original[k]?[]:[[27+k,v,false]]);
      baseBatch={value,previous,start,end:start+changes.length};
      const s=observed(),fit=infer(s);
      eventLog('checkBase',value,fit.count);
      if(!fit.cubes?.length){
        baseBatch=previous;d.failed=true;d.active=null;render();return;
      }
      answers.push(...changes);edits+=changes.length;
      pendingReview={s,fit};baseDraft=null;selected=null;render();
      $('title').scrollIntoView({block:'start'});
    });
    check.id='check-base';check.disabled=d.cells.includes('?')||d.cells.join('')===d.original;
    const undo=button(word('back'),()=>{
      const [k,v]=d.history.pop();eventLog('draftUndo',square(27+k),v);d.cells[k]=v;d.active=k;d.selectedAt=stamp();d.failed=false;render();
    });
    undo.disabled=!d.history.length;undo.id='undo-base';
    const cancel=button(word('discardBase'),()=>{baseDraft=null;selected=null;render()});
    cancel.id='cancel-base';
    actions(check,undo,cancel,...(d.failed?retryButtons(weakerView()===0):[]));
    $('title').scrollIntoView({block:'start'});
  }
  function review(){
    if(baseDraft){editBase();return}
    const s=observed();

    const r=pendingReview?.s===s?pendingReview.fit:infer(s),cubes=r.cubes||[];
    pendingReview=null;
    if(!cubes.length){
      expire();
      // A legal cube has at most four corners and four edges of each
      // colour. Check the offending group before trying
      // unrelated squares in numerical order, even if totals are <= 9.
      const excess=excessPieces(s).flat().find(i=>(i<27||i>=36)&&!confirmedViews.some(m=>m.has(i)));
      const at=suspect(s,cubes)?.at??excess??Array.from(s,(_,i)=>i).find(i=>
        i%9!==4&&(i<27||i>=36)&&!confirmedViews.some(m=>m.has(i)))??null;
      revisit(s,r,at);return;
    }
    if(r.pair)eventLog('twoRepairs',r.count);
    // Matching the base cannot verify a proposed repair elsewhere.
    if(r.repaired&&cubes.length===1){
      const at=[...s].findIndex((v,i)=>(i<27||i>=36)&&v!=='?'&&v!==cubes[0][i]);
      if(at>=0){revisit(s,r,at);return}
    }
    const remaining=2-checks.length;
    let ask=question(cubes,remaining,true,r.pair);
    // A final base check can still single out a cube on some branches.
    if(ask<0&&remaining===1&&cubes.length>1&&!r.repaired){
      let best=0;
      for(let i=27;i<36;i++){
        const singles=cubes.filter(c=>cubes.filter(q=>q[i]===c[i]).length===1).length;
        if(singles>best){best=singles;ask=i}
      }
    }
    if(cubes.length>1&&ask<0){
      ask=suspect(s,cubes)?.at??[...s].findIndex((_,i)=>cubes.some(c=>c[i]!==cubes[0][i]));
    }
    // When competing repairs disagree on a scanned square, settle it
    // on its original coloured view before asking about the hidden base.
    if(selected===null&&cubes.length>1&&r.repaired&&ask>=27&&ask<36){
      const visible=suspect(s,cubes);
      if(visible)ask=visible.at;
    }
    if(selected===null&&ask>=0&&(ask<27||ask>=36)){revisit(s,r,ask);return}
    const known=[...cubes[0]].map((v,i)=>cubes.every(c=>c[i]===v)?v:'?').join('');
    const focus=selected??(ask>=0?ask:31),face=Math.floor(focus/9);
    eventLog('review',r.count,focus%9===4?null:square(focus),!!r.repaired,known);
    $('title').textContent=word(face===3?'baseTitle':'checkTitle');
    notify(known,'partial');
    if(face===3)say(word('orient'));
    else say(nameOf(faces[face])+' · '+word('edge')+' '+nameOf(face===0?'R':'U'));
    const grid=document.createElement('div');grid.className='bottom';grid.dataset.face=faces[face];
    const select=i=>{
      if(i>=27&&i<36&&cubes.length===1){
        const original=known.slice(27,36);
        baseDraft={original,cells:[...original],active:i-27,selectedAt:stamp(),history:[]};
        render();$('title').scrollIntoView({block:'start'});return;
      }
      selected=i;render();
      panel.querySelector('.choices')?.scrollIntoView({block:'nearest'});
    };
    for(let j=0;j<9;j++){
      const i=face*9+(face===3?baseRows[j]:face===0?topRows[j]:j);
      const b=button(known[i]==='?'&&i===(selected??ask)?'?':'',()=>select(i));
      colour(b,known[i]);b.dataset.index=i;b.disabled=i%9===4||known[i]==='?';
      b.setAttribute('aria-label',(i%9+1)+' · '+(known[i]==='?'?'?':nameOf(known[i])));
      if(i===(selected??ask)&&i%9!==4)b.className='ask';
      grid.append(b);
    }
    if(face===3)baseView(grid);else panel.append(grid);
    if(focus%9!==4){
      say(word('ask'));
      const choices=document.createElement('div');choices.className='choices';
      for(const f of faces){
        const b=button('',()=>{
          eventLog(selected===null?'answer':'edit',square(focus),f);clearPendingReview();rememberCheck(focus,true);answers.push([focus,f,selected===null]);edits++;selected=null;render();
          $('title').scrollIntoView({block:'start'});
        });
        colour(b,f);b.disabled=selected===null&&!cubes.some(c=>c[focus]===f);
        if(selected===null){
          b.hidden=b.disabled;
          b.textContent=nameOf(f);
          b.style.cssText+=';min-height:52px;padding:6px;overflow-wrap:anywhere;border-color:#182c48';
        }
        choices.append(b);
      }
      if(selected===null)choices.style.cssText='grid-template-columns:repeat(2,minmax(0,1fr));gap:10px';
      panel.append(choices);
      if(selected===null&&face===3&&cubes.length>1){
        const other=button(word('moreColours'),()=>{
          const original=known.slice(27,36);
          baseDraft={original,cells:[...original],active:focus-27,selectedAt:stamp(),history:[]};
          eventLog('otherBase',square(focus));render();
        });
        other.id='other-base';panel.append(other);
      }
    }
    if(cubes.length===1&&selected===null){
      const cube=cubes[0];
      const risk=!r.repaired?sensitiveBase(s,cube):-1;
      if(risk>=0){
        grid.querySelector('[data-index="'+risk+'"]').classList.add('risk');
        eventLog('baseHint',square(risk));
        say(word('checkRing'));
      }
      say(word('baseHint')+' '+word('solveHold'));
      const ok=primary('baseOK',()=>{
        if(stage!=='review'||!ok.isConnected)return;
        timePhase(null);
        if(diagnostics){
          saveTrace(JSON.stringify(report('confirmed',cube)));
          $('log').hidden=false;
          $('log').querySelector('textarea').value+=previous+'\n';
        }
        notify(cube,'confirmed');close(true,cube);
      });
      ok.id='confirm-base';panel.append(ok);
    }
    const controls=[];
    if(selected!==null)controls.push(button(word('back'),()=>{selected=null;render()}));
    else if(answers.length)controls.push(button(word('back'),()=>{undoCheck();render()}));
    if(controls.length)panel.append(...controls);
    if(cubes.length>1&&selected===null){
      actions(...retryButtons(weakerView()===0));return;
    }
    say(word('editFace'),'small');
    const tabs=document.createElement('div');tabs.className='face-tabs';
    for(const f of 'UFRBLD'){
      const index=9*faces.indexOf(f);
      const b=button(nameOf(f),()=>{
        selected=f==='D'&&cubes.length===1?null:index+4;render();$('title').scrollIntoView({block:'start'});
      });
      b.setAttribute('aria-pressed',String(index===9*face));tabs.append(b);
    }
    panel.append(tabs);
    actions(...retryButtons(weakerView()===0));
  }
  function language(){
    copyLog.textContent=word('copyLog');download.textContent=word('saveLog');
    if(mounted)return;
    $('two').textContent=word('two');$('intro').textContent=word('welcome');
    if(stage!=='idle')render();
  }
  function begin(){
    if(diagnostics)$('log').hidden=true;
    faceTiming=[];durations={ready:0,scan1:0,review1:0,turn:0,scan2:0,review2:0,check:0};phase='ready';
    phaseStart=began=performance.now();retries=edits=0;startTrace();if(!mounted)$('home').hidden=true;panel.hidden=false;stage='ready';render();
  }
  if(mounted){
    language();begin();
    return Object.freeze({close:()=>close(false,null,true)});
  }
  $('start').before($('two'));$('start').classList.remove('primary');$('two').classList.add('primary');
  $('two').hidden=false;language();$('lang').addEventListener('change',language);
  $('two').onclick=begin;
})();

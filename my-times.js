'use strict';
/* My Times: every time there is for a puzzle, the newest first, and a page to add one from any timer.
   MyTimes.mount(host,{...}) puts it on the page. It needs library.js for the look of it and solve-log.js for the times.
   A time can go with a cube: one they type their solution to, which is run backwards, or scan in, or have saved already. One without is Bigfoot's. */
(root=>{
// Nobody knows which cube it was, so they all have the one name and picture. None of its words are in scramble-names.js, so no real cube can have it.
const unknown='1 Camera-Shy Vanishing Bigfoot',foot=`
BBBBBBBBBBBBBBBBBB
BBBBBBBBBWWBWWWWBB
BBBBBBWWBWWBWWWWBB
BBBWWBWWBWWBWWWWBB
BBBWWBWWBBBBWWWBBB
BBBWWBBBBBBBBBBBBB
BWWBBBWWWWWWWWWBBB
BWWBBWWWWWWWWWWWBB
BBBBWWWWWWWWWWWWBB
BBBBWWWWWWWWWWWWBB
BBBBWWWWWWWWWWWBBB
BBBBBWWWWWWWWWBBBB
BBBBBBWWWWWWWBBBBB
BBBBBBWWWWWWWBBBBB
BBBBBBWWWWWWWBBBBB
BBBBBBWWWWWWWBBBBB
BBBBBBBWWWWWBBBBBB
BBBBBBBBBBBBBBBBBB`.trim().split('\n');
const inks={B:'#40b3ff',W:'#fff'},footprint=(c,size=72)=>{c.width=c.height=size;const g=c.getContext('2d'),k=size/18;foot.forEach((r,y)=>[...r].forEach((v,x)=>{g.fillStyle=inks[v];g.fillRect(x*k,y*k,k,k)}))};
const languages=['en','cy','es','zh','ja'],order=['3x3','2x2','pyraminx'],names={'3x3':'3×3','2x2':'2×2',pyraminx:'Pyraminx'};
const words={
 title:'My Times|Fy Amseroedd|Mis tiempos|我的成绩|マイタイム',back:'Back|Yn ôl|Volver|返回|戻る',settings:'Settings|Gosodiadau|Ajustes|设置|設定',puzzles:'Puzzle|Pos|Puzle|拼图|パズル',ways:'Real or on screen|Go iawn neu ar y sgrin|Real o en pantalla|实物或屏幕|実物か画面か',
 real:'Real cube|Ciwb go iawn|Cubo real|实体魔方|本物のキューブ',pyraminx_real:'Real Pyraminx|Pyraminx go iawn|Pyraminx real|实体金字塔魔方|本物のピラミンクス',screen:'On screen|Ar y sgrin|En pantalla|屏幕上|画面で',
 best:'Best|Gorau|Mejor|最佳|ベスト',latest:'Last time|Y tro diwethaf|Último tiempo|上次|前回',add:'Add a time|Ychwanegu amser|Añadir un tiempo|添加成绩|タイムを追加',more:'Show more|Dangos mwy|Ver más|显示更多|もっと見る',
 tryStarter:'Try {0}|Rho gynnig ar {0}|Prueba {0}|试试{0}|{0}に挑戦',
 none:'No times yet. Add one from any timer, or do a Full Solve.|Dim amseroedd eto. Ychwanega un o unrhyw amserydd, neu rho gynnig ar Datrys Llawn.|Aún no hay tiempos. Añade uno de cualquier cronómetro o haz una Resolución completa.|还没有成绩。可以从任何计时器添加，或完成一次完整还原。|まだタイムがありません。タイマーのタイムを追加するか、フルソルブをしてみましょう。',
 noneScreen:'No times yet. Turn the clock on in a Full Solve.|Dim amseroedd eto. Rho’r cloc ymlaen mewn Datrys Llawn.|Aún no hay tiempos. Activa el reloj en una Resolución completa.|还没有成绩。在完整还原中打开计时。|まだタイムがありません。フルソルブで時計をオンにしましょう。',
 broken:'Your times can’t be read right now. Nothing has been lost.|Does dim modd darllen dy amseroedd ar hyn o bryd. Does dim wedi’i golli.|Ahora mismo no se pueden leer tus tiempos. No se ha perdido nada.|现在无法读取你的成绩。没有任何内容丢失。|今はタイムを読み込めません。なくなったものはありません。',retry:'Try again|Rho gynnig arall|Intentar de nuevo|重试|もう一度',
 dnf:'DNF|DNF|DNF|DNF|DNF',competition:'Competition|Cystadleuaeth|Competición|比赛|大会',off:'Not counted|Ddim yn cyfrif|No cuenta|不计入|対象外',
 min:'min|mun|min|分|分',sec:'sec|eiliad|s|秒|秒',ok:'OK|Iawn|OK|正常|OK',plus2:'+2|+2|+2|+2|+2',didnt:'Didn’t finish|Heb orffen|Sin terminar|未完成|未完成',result:'How it went|Sut aeth hi|Cómo fue|结果|結果',
 which:'Which cube was it?|Pa giwb oedd e?|¿Qué cubo era?|是哪个魔方？|どのキューブ？',pyraminx_which:'Which Pyraminx was it?|Pa Pyraminx oedd e?|¿Qué Pyraminx era?|是哪个金字塔魔方？|どのピラミンクス？',leave:'You can leave this out.|Does dim rhaid i ti ddweud.|Puedes dejarlo sin poner.|可以不填。|わからなければ空けたままで大丈夫。',
 solution:'Type in my solution|Teipio fy ateb|Escribir mi solución|输入我的解法|自分の手順を入力',solutionSay:'We’ll work out the scramble from it.|Byddwn ni’n gweithio’r cymysgiad allan ohono.|Calcularemos la mezcla a partir de ella.|我们会由此推算出打乱。|そこからスクランブルを割り出します。',
 scan:'Scan or enter it|Ei sganio neu ei roi i mewn|Escanearlo o introducirlo|扫描或输入|スキャンまたは入力',scanSay:'The way it was before you solved it.|Fel oedd e cyn i ti ei ddatrys.|Tal como estaba antes de resolverlo.|还原之前的样子。|そろえる前の状態を入れます。',
 saved:'Choose from My Scrambles|Dewis o Fy Mhosau|Elegir de Mis mezclas|从“我的打乱”中选择|マイスクランブルから選ぶ',change:'Choose a different one|Dewis un arall|Elegir otro|换一个|別のものを選ぶ',without:'Leave it out|Ei adael allan|Dejarlo sin poner|不填|空けておく',noSaved:'Nothing saved yet.|Dim byd wedi’i gadw eto.|Aún no hay nada guardado.|还没有保存的内容。|まだ保存されていません。',
 count:'Count it in My Stats|Ei gyfrif yn Fy ystadegau|Contarlo en Mis datos|计入“我的统计”|マイ記録に入れる',save:'Save|Cadw|Guardar|保存|保存',saving:'Saving…|Yn cadw…|Guardando…|正在保存…|保存中…',remove:'Delete this time|Dileu’r amser hwn|Borrar este tiempo|删除这个成绩|このタイムを削除',removeAsk:'Delete this time?|Dileu’r amser hwn?|¿Borrar este tiempo?|删除这个成绩？|このタイムを削除しますか？',removeSay:'The cube stays in My Scrambles.|Mae’r ciwb yn aros yn Fy Mhosau.|El cubo sigue en Mis mezclas.|魔方仍会留在“我的打乱”中。|キューブはマイスクランブルに残ります。',removeIt:'Delete|Dileu|Borrar|删除|削除',
 storage:'It couldn’t be saved. This device may be out of space.|Doedd dim modd ei gadw. Efallai bod y ddyfais yn llawn.|No se pudo guardar. Puede que no quede espacio.|无法保存，设备空间可能不足。|保存できませんでした。空き容量が足りないかもしれません。',
 mine:'My solution|Fy ateb|Mi solución|我的解法|自分の手順',every:'Every turn you made, from the first to the last. Start with white on top and green facing you.|Pob troad wnest ti, o’r cyntaf i’r olaf. Dechreua gyda gwyn ar ei ben a gwyrdd yn dy wynebu.|Todos los giros que hiciste, del primero al último. Empieza con blanco arriba y verde de frente.|你做的每一步，从第一步到最后一步。开始时白色朝上，绿色朝向你。|最初から最後まで、回したすべての手順。白を上、緑を手前にして始めます。',
 pyraminx_every:'Every turn you made, from the first to the last. Start with green facing you and yellow underneath.|Pob troad wnest ti, o’r cyntaf i’r olaf. Dechreua gyda gwyrdd yn dy wynebu a melyn oddi tano.|Todos los giros que hiciste, del primero al último. Empieza con verde de frente y amarillo debajo.|你做的每一步，从第一步到最后一步。开始时绿色朝向你，黄色在下。|最初から最後まで、回したすべての手順。緑を手前、黄色を下にして始めます。',
 isIt:'Is this the cube you started with?|Ai hwn yw’r ciwb wnest ti ddechrau ag e?|¿Es este el cubo con el que empezaste?|这是你开始时的魔方吗？|始めたときのキューブはこれですか？',pyraminx_isIt:'Is this the Pyraminx you started with?|Ai hwn yw’r Pyraminx wnest ti ddechrau ag e?|¿Es este el Pyraminx con el que empezaste?|这是你开始时的金字塔魔方吗？|始めたときのピラミンクスはこれですか？',yes:'Yes, that’s it|Ie, dyna fe|Sí, es este|是的|はい、これです',slip:'If it isn’t, check each turn. One missing or wrong makes a different cube.|Os na, gwiria bob troad. Mae un ar goll neu’n anghywir yn gwneud ciwb gwahanol.|Si no lo es, revisa cada giro. Uno que falte o esté mal da otro cubo.|如果不是，请检查每一步。漏掉或错一步就会变成另一个魔方。|違うときは手順を確かめてください。1手でも抜けたり違ったりすると別のキューブになります。',
 moves1:'1 move|1 symudiad|1 movimiento|1 步|1手',movesN:'{0} moves|{0} symudiad|{0} movimientos|{0} 步|{0}手',badTurn:'Check turn|Gwiria symudiad|Revisa el giro|请检查步骤|手順を確認',mineLong:'That’s too long.|Mae hynny’n rhy hir.|Es demasiado largo.|太长了。|長すぎます。',stillSolved:'Those turns cancel out, so they don’t solve anything.|Mae’r troadau hynny’n canslo ei gilydd, felly dydyn nhw ddim yn datrys dim.|Esos giros se anulan, así que no resuelven nada.|这些步骤互相抵消，没有还原任何东西。|打ち消し合う手順なので、何もそろいません。',
 held:'Every turn you made, from the first to the last. Start with it held as it is in the picture.|Pob troad wnest ti, o’r cyntaf i’r olaf. Dechreua gan ei ddal fel y mae yn y llun.|Todos los giros que hiciste, del primero al último. Empieza sujetándolo como en la imagen.|你做的每一步，从第一步到最后一步。开始时按图中的方向拿好。|最初から最後まで、回したすべての手順。絵と同じ向きで持って始めます。',solved:'Solved!|Wedi’i ddatrys!|¡Resuelto!|已还原！|完成！',left:'Not solved yet. This is how it looks after {0}.|Heb ei ddatrys eto. Dyma sut mae’n edrych ar ôl {0}.|Aún no está resuelto. Así queda después de {0}.|还没有还原。这是{0}之后的样子。|まだ完成していません。{0}のあとの様子です。',
 done:'Saved|Wedi’i gadw|Guardado|已保存|保存しました',shy:'Nobody got a good look at this one.|Chafodd neb olwg iawn ar hwn.|Nadie pudo verlo bien.|没有人看清这一个。|だれもよく見ていません。',tell:'Tell us which cube it was|Dweud pa giwb oedd e|Decir qué cubo era|告诉我们是哪个魔方|どのキューブか教える',pyraminx_tell:'Tell us which Pyraminx it was|Dweud pa Pyraminx oedd e|Decir qué Pyraminx era|告诉我们是哪个金字塔魔方|どのピラミンクスか教える',finish:'Done|Gorffen|Listo|完成|完了',one:'Your time|Dy amser|Tu tiempo|你的成绩|タイム'
};
const style=`
main:focus-visible{outline:none}.panel{display:grid;gap:10px;background:#fff;border-radius:19px;padding:16px}.two{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin:11px 0}.two div{background:#fff;border-radius:16px;padding:11px 14px}.two b{display:block;font-size:24px;letter-spacing:-.04em;line-height:1.1}
.rows{display:grid;margin:11px 0;background:#fff;border-radius:19px;padding:4px 16px}.rows button{display:grid;grid-template-columns:50px 1fr auto;gap:12px;align-items:center;text-align:left;background:none;border-radius:0;padding:12px 0;font-weight:400}.rows button+button{border-top:1px solid #dfe3ea}
.rows canvas{width:50px;height:50px;border-radius:8px}.rows b{display:block;font-size:19px;letter-spacing:-.03em;line-height:1.15}.rows strong{display:block;font-size:14px;line-height:1.25}.rows em{font-style:normal;font-size:13px;color:#545961;text-align:right}.rows .off b{color:#6b717b}
.clock{display:flex;justify-content:center;align-items:center;gap:8px;flex-wrap:wrap}.clock input{width:3.1em;text-align:center;font-size:27px;font-weight:700;letter-spacing:-.04em;padding:6px;min-height:58px}.clock input.s{width:4.4em}.clock span{color:#454b54}
.trio{display:grid;grid-template-columns:repeat(3,1fr);background:#eceef4;border-radius:50px}.picks,.trio.pair{background:#fff}.trio button{border-radius:50px;background:none;padding:6px 4px;font-size:15px}.trio [aria-pressed=true]{background:#191b20;color:#fff}.trio.pair{grid-template-columns:1fr 1fr;margin:11px 0}
.which{display:grid}.which button{width:100%;text-align:left;background:none;border-radius:0;padding:12px 0;font-size:16px}.which button+button{border-top:1px solid #dfe3ea}.which small{font-weight:400;letter-spacing:-.01em}
.it{display:grid;grid-template-columns:62px 1fr;gap:12px;align-items:center}.it canvas{width:62px;height:62px;border-radius:9px}.it b{display:block;font-size:17px;line-height:1.2;letter-spacing:-.03em}
.switch{display:flex;justify-content:space-between;align-items:center;gap:12px;width:100%;background:none;padding:4px 0;text-align:left;font-size:16px}.switch i{flex:none;width:52px;height:31px;border-radius:50px;background:#8b919b;position:relative}.switch i:after{content:'';position:absolute;width:25px;height:25px;border-radius:50%;background:#fff;top:3px;left:3px}.switch[aria-checked=true] i{background:#191b20}.switch[aria-checked=true] i:after{left:24px}
.mid{text-align:center}.mid canvas{display:block;margin:0 auto 10px;max-width:100%}.mid .foot{width:150px;height:150px;border-radius:20px}.mid h2{font-size:20px;line-height:1.2}.mid .big{font-size:40px;font-weight:700;letter-spacing:-.04em;line-height:1.2}.shown{width:160px;aspect-ratio:.9}.wide{background:#fff;display:block;width:100%;min-height:50px;border-radius:50px;margin-top:9px}.grey{background:#f0f2f6}.error{color:#a3160d;font-weight:700}.hint{text-align:center;margin:16px 0}textarea{min-height:112px;font-weight:700;line-height:1.5}
@media(max-width:350px){.trio button{font-size:13px}.rows button{grid-template-columns:42px 1fr auto;gap:9px}.rows canvas{width:42px;height:42px}}
`;
// The time as it counts, with any +2, and how it's written.
const counted=r=>r.penalty==='dnf'||r.ms===undefined?Infinity:r.ms+(r.penalty==='plus2'?2000:0),clock=ms=>{const c=Math.floor(ms/10),s=Math.floor(c/100),m=Math.floor(s/60);return (m?m+':'+String(s%60).padStart(2,'0'):s)+'.'+String(c%100).padStart(2,'0')};
const written=r=>r.ms===undefined?'DNF':r.penalty==='dnf'?'DNF ('+clock(r.ms)+')':clock(counted(r))+(r.penalty==='plus2'?' (+2)':'');
// What's being added, or put right. It's kept while they're away scanning a cube.
let draft=null;
function mount(host,options){
 const {language='en',sure=(a,b,c,go)=>go(),art,log=root.SolveLog}=options,lib=root.CubeLibrary,lang=Math.max(0,languages.indexOf(language.slice(0,2))),english=!lang;
 let puzzle=options.puzzle||'3x3',way=options.way||'real',page='list',closed=false,turn=0;
 const t=(k,...a)=>(words[puzzle+'_'+k]||words[k]).split('|')[lang].replace(/\{(\d)\}/g,(_,i)=>a[i]),moves=n=>n===1?t('moves1'):t('movesN',n);
 const el=(tag,props={},...kids)=>{const n=document.createElement(tag);for(const [k,v] of Object.entries(props))if(v!==undefined)if(k in n&&k!=='role')n[k]=v;else n.setAttribute(k,v);n.append(...kids.filter(k=>k!=null));return n};
 const button=(label,onclick,className='wide',action)=>{const b=el('button',{type:'button',className,textContent:label,onclick:()=>{if(!closed)onclick()}});if(action)b.dataset.action=action;return b};
 const shell=el('div'),view=shell.attachShadow({mode:'open'});host.replaceChildren(shell);
 const bar=el('header',{className:'bar'},button('',()=>leave(),'back','back'),el('img',{src:'./home-dynamic/brand/wordmark.svg',alt:'Cube Solve Play'}),button('•••',()=>options.more?.(),'more','more')),main=el('main',{className:'family-neutral',tabIndex:-1});
 bar.firstChild.setAttribute('aria-label',t('back'));bar.lastChild.setAttribute('aria-label',t('settings'));view.append(el('style',{textContent:lib.style+style}),bar,main);
 let leave=()=>options.back();
 const when=at=>{const d=new Date(at),day=d.toLocaleDateString(english?'en-GB':language,{day:'numeric',month:'short',year:'numeric'});return english?day+', '+d.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'}).replace(/\s/,' '):d.toLocaleString(language,{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'})};
 const nameOf=id=>id?root.ScrambleNames.saved(puzzle,id):unknown,tile=id=>{const c=el('canvas',{'aria-hidden':'true'});if(id)art?.tile?.(c,puzzle,id);else footprint(c);return c};
 const choices=(label,at,list,pick,className)=>{const nav=el('div',{className,role:'group','aria-label':t(label)});for(const [k,text] of list){const b=button(text,()=>{if(k!==at)pick(k)},'',label+'-'+k);b.setAttribute('aria-pressed',String(k===at));nav.append(b)}return nav};
 const puzzlePick=()=>choices('puzzles',puzzle,order.filter(p=>p!=='pyraminx'||options.pyraminx).map(p=>[p,names[p]]),p=>{puzzle=p;options.pick?.(p);list()},'picks');
 const put=(name,title,back,...parts)=>{page=name;turn++;leave=back;main.replaceChildren(el('h1',{className:'title',textContent:title}),...parts.filter(Boolean));main.dataset.page=name;main.dataset.puzzle=puzzle;main.focus({preventScroll:true});host.scrollIntoView?.({block:'start'})};
 const problem=key=>el('p',{className:'error',role:'alert',textContent:t(key)});

 // A solve with no clock on isn't a time, so it isn't here. A page is as many as it takes to find twenty.
 async function some(before){
  const rows=[];for(;;){const got=await log.latest(puzzle,way,100,before);for(const r of got){before={at:r.at,id:r.id};if(r.ms!==undefined||r.penalty==='dnf')rows.push(r);if(rows.length===20)return {rows,before}}if(got.length<100)return {rows,before:null}}
 }
 const bestOf=async()=>{let best=Infinity,before;for(;;){const got=await log.latest(puzzle,way,1000,before);for(const r of got)if(r.counted&&!r.helped)best=Math.min(best,counted(r));if(got.length<1000)return best;before={at:got.at(-1).at,id:got.at(-1).id}}};
 async function list(){
  draft=null;const top=()=>[puzzlePick(),choices('ways',way,[['real',t('real')],['screen',t('screen')]],k=>{way=k;list()},'trio pair')],box=el('div'),add=way==='real'?button(t('add'),()=>edit({way:'real'}),'pill','add'):null;
  put('list',t('title'),()=>options.back(),...top(),box);const mine=turn;let first,best;
  try{[first,best]=await Promise.all([some(),bestOf()])}catch(e){console.error(e);if(mine===turn&&!closed)box.append(problem('broken'),button(t('retry'),list,'pill'));return}
  if(mine!==turn||closed)return;
  if(!first.rows.length){
   const starter=!options.only&&options.starter?.(puzzle);
   return box.append(el('p',{className:'hint',textContent:t(way==='real'?'none':'noneScreen')}),...(starter?[button(t('tryStarter',starter.label),starter.open,'pill','starter')]:[]),add||'');
  }
  const rows=el('div',{className:'rows'}),more=button(t('more'),async()=>{const next=await some(first.before).catch(()=>null);if(next&&mine===turn&&!closed){first=next;show(next)}},'wide','more-times');
  const show=({rows:got,before})=>{for(const r of got){
   const tag=!r.counted?t('off'):r.mode==='competition'?t('competition'):!r.helped&&counted(r)<Infinity&&counted(r)===best?'★':'',b=button('',()=>edit({way,was:r}),r.counted?'':'off','time');b.dataset.id=r.id;
   b.append(tile(r.positionId),el('span',{},el('b',{textContent:written(r)}),el('strong',{textContent:nameOf(r.positionId)}),el('small',{textContent:when(r.at)})),el('em',{textContent:tag}));rows.append(b)}
   more.hidden=!before};
  show(first);const last=first.rows[0];box.append(el('div',{className:'two'},el('div',{},el('b',{textContent:best<Infinity?clock(best):'–'}),el('small',{textContent:t('best')})),el('div',{},el('b',{textContent:written(last)}),el('small',{textContent:t('latest')}))),add||'',rows,more)
 }
 // Adding one, or putting one right. One the game timed keeps its time. `cube` is {cube,scramble,turns,id}.
 function edit(as){
  if(as)draft={puzzle,way:as.way,was:as.was||null,min:'',sec:'',penalty:as.was?.penalty||'',counted:as.was?.counted!==false,cube:as.cube||null};
  const d=draft,{was}=d,typed=!was||was.source==='typed';if(as&&was?.ms!==undefined){const m=Math.floor(was.ms/60000);d.min=m?String(m):'';d.sec=(Math.floor((was.ms-m*60000)/10)/100).toFixed(2);d.same=d.min+':'+d.sec}
  const practice=!was||was.mode==='practice'&&!was.set,fixed=was?.positionId,out=options.only?()=>options.back():list,error=el('p',{className:'error',role:'alert',hidden:true}),save=button(t('save'),()=>keep(),'pill','save');
  // Minutes are only for a long one, and a comma is as good as a point.
  // One that's had nothing done to it is still what it was, down to the thousandths that aren't shown.
  const total=()=>{if(was?.ms&&d.min+':'+d.sec===d.same)return was.ms;const m=d.min.trim(),s=d.sec.trim().replace(',','.');if(!/^\d{0,3}$/.test(m)||!/^(\d{1,4}(\.\d{0,3})?|\.\d{1,3})$/.test(s))return s===''&&!m?0:NaN;const ms=Math.round((Number(m||0)*60+Number(s))*1000);return ms>0&&ms<86400000&&(!m||Number(s)<60)?ms:NaN};
  const sync=()=>{const ms=typed?total():was.ms;save.disabled=!(ms>0||d.penalty==='dnf'&&ms===0||!typed)};
  const box=(k,label,cls)=>{const i=el('input',{type:'text',inputMode:k==='min'?'numeric':'decimal',value:d[k],className:cls,autocomplete:'off','aria-label':t(label)});i.dataset.field=k;i.oninput=()=>{d[k]=i.value;sync()};return i};
  const panel=el('div',{className:'panel'},typed?el('div',{className:'clock'},box('min','min',''),el('span',{textContent:t('min')}),box('sec','sec','s'),el('span',{textContent:t('sec')})):el('p',{className:'mid'},el('span',{className:'big',textContent:was.ms===undefined?'DNF':clock(was.ms)})),
   // +2 is for a real one. A Competition go stands as it was.
   d.way==='real'&&practice?choices('result',d.penalty,[['',t('ok')],['plus2',t('plus2')],['dnf',t('didnt')]],k=>{d.penalty=k;edit()},'trio'):null);
  const it=d.cube||(fixed?{cube:fixed}:null),which=it?el('div',{className:'panel'},el('div',{className:'it'},tile(it.cube),el('div',{},el('b',{textContent:nameOf(it.cube)}),el('small',{textContent:[was?when(was.at):'',d.cube?.turns?t('mine')+': '+moves(d.cube.turns.length):''].filter(Boolean).join(' · ')}))),d.cube&&!d.cube.turns?button(t('solution'),solution,'wide grey','solution'):null,d.cube&&!options.only?button(t('change'),()=>{d.cube=null;d.text='';edit()},'quiet','change'):null):
   typed?el('div',{className:'panel'},el('div',{},el('h2',{textContent:t('which')}),el('small',{textContent:t('leave')})),el('div',{className:'which'},...[['solution',t('solutionSay'),solution],['scan',t('scanSay'),()=>options.enter(puzzle,got=>{if(got)draft.cube=got})],['saved','',saved]].map(([k,say,go])=>{const b=button('',go,'',k);b.append(el('span',{textContent:t(k)}));if(say)b.append(el('small',{textContent:say}));return b}))):null;
  // The choice is only there once My Stats goes by it.
  const counts=practice&&options.counts?button('',()=>{d.counted=!d.counted;counts.setAttribute('aria-checked',String(d.counted))},'switch','count'):null;if(counts){counts.setAttribute('role','switch');counts.setAttribute('aria-checked',String(d.counted));counts.append(el('span',{textContent:t('count')}),el('i'))}
  put('edit',t(was?'one':'add'),out,panel,which,counts?el('div',{className:'panel',style:'margin-top:11px'},counts):null,error,practice?save:null,was&&practice?button(t('remove'),()=>sure(t('removeAsk'),t('removeSay'),t('removeIt'),()=>drop()),'quiet','delete'):null);
  if(which)which.style.marginTop='11px';sync();if(typed&&!was&&!d.sec)view.querySelector('[data-field=sec]').focus({preventScroll:true});
  const mine=turn,failed=e=>{console.error(e);if(mine!==turn||closed)return;error.textContent=t('storage');error.hidden=false;save.textContent=t('save');sync()};
  // Nothing's told them it's saved until it has been. The cube goes in My Scrambles first, as doing that twice is harmless.
  async function keep(){
   const ms=typed?total():was.ms,penalty=d.penalty||undefined,cube=d.cube;save.disabled=true;save.textContent=t('saving');
   try{
    if(cube&&!cube.mix)cube.mix=await options.keep(puzzle,cube);
    const facts={...typed?{ms:ms||undefined}:{},penalty,outcome:penalty==='dnf'?'ended':'solved',...cube?{scramble:cube.mix,positionId:root.ScrambleNames.id(puzzle,cube.cube),moves:cube.turns?.length}:{}};let r;
    if(was&&Object.entries(facts).every(([k,v])=>was[k]===v))r=was;
    else{const solved=cube?.turns&&{taps:cube.turns.map(m=>[m,0])};r=was?await log.change(was,{...facts,...solved}):await log.add({puzzle,surface:'real',source:'typed',...facts,...solved})}
    if(!r)throw Error('storage');if(d.counted!==(was?was.counted!==false:true))await log.count(r.id,d.counted);
    // The list in My Scrambles has it as well.
    const at=r.positionId;if(r!==was){if(was?.positionId)options.untime?.(puzzle,was.positionId,counted(was),d.way,was.at);if(at&&counted(r)<Infinity)options.time(puzzle,at,counted(r),r.at);if(cube?.turns&&r.penalty!=='dnf')options.coached?.(puzzle,cube.mix.split(' '),cube.turns)}
    if(mine!==turn||closed)return;draft=null;if(!was&&!at)return shy(r);out()
   }catch(e){failed(e)}
  }
  async function drop(){try{await log.remove(was.id);if(was.positionId)options.untime?.(puzzle,was.positionId,counted(was),d.way,was.at);if(!closed)list()}catch(e){failed(e)}}
 }
 // One that's Bigfoot's, with another chance to say which it was.
 function shy(r){
  const c=tile();c.className='foot';put('shy',t('done'),list,el('div',{className:'panel mid'},c,el('h2',{textContent:unknown}),el('small',{textContent:t('shy')}),el('div',{className:'big',textContent:written(r)})),button(t('tell'),()=>edit({way:'real',was:{...r,counted:r.counted!==false}}),'pill','tell'),button(t('finish'),list,'wide','finish'))
 }
 // Their solution, run backwards. Anything they type makes some cube or other, so they're shown it and asked.
 function solution(){
  // If it's known which cube it was, they're what solves it.
  const d=draft,it=d.cube,pyra=puzzle==='pyraminx',text=el('textarea',{rows:4,value:d.text||'',spellcheck:false,placeholder:pyra?"R L' U B u":"R U R' U' F2",'aria-label':t('mine')}),status=el('p',{role:'status'}),look=el('div',{className:'panel mid',hidden:true}),yes=button(t(it?'finish':'yes'),()=>{d.cube=it?{...it,turns:got.turns}:got;edit()},'pill','yes');let got=null;text.setAttribute('autocapitalize','none');
  const check=()=>{
   const draw=(cube,...more)=>{const c=el('canvas',{width:252,height:280,className:'shown','aria-hidden':'true'});art?.cube(c,cube);look.replaceChildren(c,...more);look.hidden=false};
   d.text=text.value;got=null;if(it){
    const r=options.tried(puzzle,it.cube,text.value||'');status.className=r.error?'error':'';yes.disabled=!r.solved;if(r.error){status.textContent=t(r.error)+(r.at?' '+r.at+' · '+r.token:'');return}
    if(r.solved)got=r;status.textContent=!r.turns.length?'':r.solved?'✓ '+t('solved')+' '+moves(r.turns.length):t('left',moves(r.turns.length));return draw(r.cube)
   }
   status.textContent='';status.className='';const r=text.value.trim()?options.backwards(puzzle,text.value):null;look.hidden=true;yes.disabled=true;if(!r)return;
   if(r.error){status.className='error';status.textContent=t(r.error)+(r.at?' '+r.at+' · '+r.token:'');return}
   got=r;status.textContent=moves(r.turns.length);draw(r.cube,el('h2',{textContent:nameOf(r.cube)}),el('small',{textContent:t('slip')}));look.prepend(el('p',{textContent:t('isIt')}));yes.disabled=false
  };
  text.oninput=check;put('solution',t('mine'),()=>edit(),el('div',{className:'panel'},el('small',{textContent:t(it&&puzzle!=='3x3'?'held':'every')}),text,status),look,yes);look.style.marginTop='11px';check();text.focus({preventScroll:true})
 }
 function saved(){
  const all=options.saved(puzzle),rows=el('div',{className:'rows'});
  for(const e of all){const b=button('',()=>{draft.cube={cube:e.cube,id:e.id};edit()},'','pick');b.append(tile(e.cube),el('span',{},el('strong',{textContent:nameOf(e.cube)}),el('small',{textContent:when(e.date)})),el('em'));rows.append(b)}
  put('saved',t('saved'),()=>edit(),all.length?rows:el('p',{className:'hint',textContent:t('noSaved')}))
 }
 // Back from scanning one in, with what they were adding still here.
 if(options.resume&&draft){puzzle=draft.puzzle;way=draft.way;edit()}else if(options.only)edit({way:'real',cube:{...options.only}});else list();
 return {close(){closed=true;turn++;shell.remove()}}
}
root.MyTimes=Object.freeze({mount,unknown,footprint,clock,written,counted})
})(window);

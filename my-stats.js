'use strict';
/* My Stats: how somebody's getting on with a puzzle. It only shows what solve-log.js has. Nothing is added or changed here.
   MyStats.mount(host,{...}) puts it on the page. It needs library.js for the look of it.
   Competition and practice are never mixed unless they ask, real ones and ones on screen are never mixed at all, and an average only comes from an Average of Five. */
(root=>{
const languages=['en','cy','es','zh','ja'],names={'3x3':'3×3','2x2':'2×2',pyraminx:'Pyraminx'},order=['3x3','2x2','pyraminx'];
// Welsh, Spanish, Simplified Chinese and Japanese haven't been checked by a speaker.
const words={
 title:'My Stats|Fy ystadegau|Mis datos|我的统计|マイ記録',back:'Back|Yn ôl|Atrás|返回|戻る',settings:'Settings|Gosodiadau|Ajustes|设置|設定',puzzles:'Puzzle|Pos|Puzle|魔方|パズル',ways:'Where|Ble|Dónde|方式|どこで',
 real:'Real cube|Ciwb go iawn|Cubo real|实体魔方|本物のキューブ',pyraminx_real:'Real Pyraminx|Pyraminx go iawn|Pyraminx real|实体金字塔魔方|本物のピラミンクス',screen:'On screen|Ar y sgrin|En pantalla|屏幕上|画面で',
 practice:'Include practice|Cynnwys ymarfer|Incluir la práctica|包括练习|練習も入れる',
 since:'Since your first five you’re|Ers dy bump cyntaf rwyt ti|Desde tus cinco primeras eres|与最初五次相比|最初の5回より',quicker:'{0} quicker|{0} yn gyflymach|{0} más rápido|快了 {0}|{0} 短縮',
 sec:'sec|eiliad|s|秒|秒',best:'Best|Gorau|Mejor|最佳|ベスト',firstFive:'First five|Pump cyntaf|Cinco primeras|最初五次|最初の5回',lastFive:'Latest five|Pump diweddaraf|Cinco últimas|最近五次|最近の5回',middle:'The middle time of each five.|Amser canol pob pump.|El tiempo del medio de cada cinco.|取每五次中间的成绩。|それぞれ5回の真ん中のタイムです。',more1:'1 more solve to see how you’re improving|1 datrysiad arall i weld sut rwyt ti’n gwella|1 resolución más para ver cómo mejoras|再复原 1 次，就能看到你的进步|あと1回で上達ぶりがわかるよ',moreN:'{0} more solves to see how you’re improving|{0} datrysiad arall i weld sut rwyt ti’n gwella|{0} resoluciones más para ver cómo mejoras|再复原 {0} 次，就能看到你的进步|あと{0}回で上達ぶりがわかるよ',solves1:'1 solve|1 datrysiad|1 resolución|1 次|1回',solvesN:'{0} solves|{0} datrysiad|{0} resoluciones|{0} 次|{0}回',dnfs:'{0} DNF|{0} DNF|{0} DNF|{0} 次 DNF|DNF {0}回',
 times:'Your times|Dy amseroedd|Tus tiempos|你的成绩|タイム',timesSay:'Each dot is a solve. The line is your best so far.|Mae pob dot yn ddatrysiad. Y llinell yw dy orau hyd yma.|Cada punto es una resolución. La línea es tu mejor tiempo hasta entonces.|每个点是一次还原，线条是当时的最佳成绩。|点は1回ごとのタイム、線はその時点のベストです。',
 touch:'Touch a dot to see which one it was.|Cyffwrdd â dot i weld pa un oedd e.|Toca un punto para ver cuál fue.|点一下圆点查看是哪一次。|点に触れると詳しく見られます。',
 competition:'Competition|Cystadleuaeth|Competición|比赛|大会',practised:'Practice|Ymarfer|Práctica|练习|練習',today:'Today|Heddiw|Hoy|今天|今日',
 lately:'Your last {0}|Dy {0} diwethaf|Tus últimos {0}|最近 {0} 次|直近{0}回',
 fives:'Average of Five|Cyfartaledd Pump|Media de cinco|五次平均|5回の平均',bestFive:'Best average|Cyfartaledd gorau|Mejor media|最佳平均|ベスト平均',noAverage:'No average|Dim cyfartaledd|Sin media|没有平均|平均なし',
 fiveNone:'Five different scrambles, one go at each, in Full Solve.|Pum cymysgiad gwahanol, un cynnig ar bob un, yn Datrys Llawn.|Cinco mezclas distintas, un intento con cada una, en Solución completa.|在完整还原中进行：五个不同的打乱，每个一次机会。|フルソルブで、違うスクランブルを5つ、1回ずつ。',
 solve:'Full Solve|Datrysiad Llawn|Solución completa|完整还原|フルソルブ',every:'See every time in My Times|Gweld pob amser yn Fy Amseroedd|Ver todos en Mis tiempos|在“我的成绩”中查看全部|マイタイムですべて見る',games:'Game results and streak|Canlyniadau gemau a rhediad|Resultados de juegos y racha|游戏成绩和连续天数|ゲームの結果と連続日数',
 starterNone:'No recorded solves yet. Try a starter cube with the clock on.|Dim datrysiadau wedi’u cofnodi eto. Rho gynnig ar giwb cychwynnol gyda’r cloc ymlaen.|Aún no hay resoluciones registradas. Prueba un cubo inicial con el reloj activado.|还没有还原记录。开启计时器试试入门魔方。|まだ解いた記録がないよ。タイマーを使って入門キューブに挑戦しよう。',
 tryStarter:'Try {0}|Rho gynnig ar {0}|Prueba {0}|试试{0}|{0}に挑戦',
 none:'Nothing here yet. Do a Full Solve, or add a time in My Times.|Dim byd yma eto. Rho gynnig ar Datrys Llawn, neu ychwanega amser yn Fy Amseroedd.|Aún no hay nada. Haz una Solución completa o añade un tiempo en Mis tiempos.|这里还没有内容。完成一次完整还原，或在“我的成绩”中添加。|まだ何もありません。フルソルブをするか、マイタイムに追加しましょう。',
 noneScreen:'Nothing here yet. Do a Full Solve on screen.|Dim byd yma eto. Rho gynnig ar Datrys Llawn ar y sgrin.|Aún no hay nada. Haz una Solución completa en pantalla.|这里还没有内容。在屏幕上完成一次完整还原。|まだ何もありません。画面でフルソルブをしましょう。',
 noneComp:'No Competition times yet. Turn on Include practice to see the rest.|Dim amseroedd cystadleuaeth eto. Dewis Cynnwys ymarfer i weld y gweddill.|Aún no hay tiempos de competición. Activa Incluir la práctica para ver el resto.|还没有比赛成绩。打开“包括练习”可查看其余成绩。|大会のタイムはまだありません。「練習も入れる」で残りが見られます。',
 onlyDnf:'No finished solves with a time yet.|Dim datrysiadau gorffenedig gydag amser eto.|Aún no hay resoluciones terminadas con tiempo.|还没有带成绩的完成还原。|タイムのある完成はまだありません。',
 broken:'Your times can’t be read right now. Nothing has been lost.|Does dim modd darllen dy amseroedd ar hyn o bryd. Does dim wedi’i golli.|Ahora mismo no se pueden leer tus tiempos. No se ha perdido nada.|现在无法读取你的成绩。没有任何内容丢失。|今はタイムを読み込めません。なくなったものはありません。',retry:'Try again|Rho gynnig arall|Intentar de nuevo|重试|もう一度',
 chart:'{0} solves, from {1} to {2}. Use the arrow keys to go through them.|{0} datrysiad, o {1} i {2}. Defnyddia’r bysellau saeth i fynd drwyddyn nhw.|{0} resoluciones, de {1} a {2}. Usa las flechas para recorrerlas.|{0} 次，从 {1} 到 {2}。使用方向键逐个查看。|{0}回、{1} から {2}。矢印キーで順に見られます。'
};
const style=`
main:focus-visible{outline:none}.panel{display:grid;gap:10px;background:#fff;border-radius:19px;padding:16px;margin:11px 0}.panel h2{font-size:19px;line-height:1.2;letter-spacing:-.03em;margin:0}.panel p{margin:0;font-size:14px;line-height:1.35;color:#545961}
.trio{display:grid;grid-template-columns:1fr 1fr;background:#eceef4;border-radius:50px}.picks{background:#fff}.trio button{border-radius:50px;background:none;padding:6px 4px;font-size:15px}.trio [aria-pressed=true]{background:#191b20;color:#fff}
.switch{display:flex;justify-content:space-between;align-items:center;gap:12px;width:100%;background:none;padding:4px 0;text-align:left;font-size:16px}.switch i{flex:none;width:52px;height:31px;border-radius:50px;background:#8b919b;position:relative}.switch i:after{content:'';position:absolute;width:25px;height:25px;border-radius:50%;background:#fff;top:3px;left:3px}.switch[aria-checked=true] i{background:#191b20}.switch[aria-checked=true] i:after{left:24px}
.gain{background:#85cffe;border-radius:19px;padding:14px 18px 15px;margin:11px 0;color:#15181b}.gain span{display:block;font-size:15px;line-height:1.35}.gain b{display:block;font-size:clamp(33px,10vw,42px);letter-spacing:-.05em;line-height:1.1}
.chart{display:block;width:100%;height:auto;touch-action:pan-y;outline-offset:3px;border-radius:8px;overflow:visible}.chart text{font:400 12px CSPPoppins,sans-serif;fill:#545961}.chart .mark{font-weight:700;font-size:13px;fill:#15181b}
.whichOne{display:flex;align-items:center;gap:8px}.whichOne canvas{flex:none;width:26px;height:26px;border-radius:6px}.told .whichOne{margin-top:3px}.told{min-height:48px;font-size:14px;line-height:1.35;color:#545961}.told b{color:#15181b;font-size:16px}.key{display:flex;gap:18px;font-size:13.5px;color:#454b54}.key span{display:flex;align-items:center;gap:6px}.key svg{width:14px;height:14px}
.five{display:grid;list-style:none;margin:0;padding:0}.five li{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:10px 0}.five li+li{border-top:1px solid #dfe3ea}.five b{font-size:18px;letter-spacing:-.03em}.five small{font-size:13px;color:#545961}
.wide{background:#fff;display:block;width:100%;min-height:50px;border-radius:50px;margin-top:9px}.hint{text-align:center}.error{color:#8c1d2f}
`;
const counted=r=>r.penalty==='dnf'||r.ms===undefined?Infinity:r.ms+(r.penalty==='plus2'?2000:0);
const clock=ms=>{const c=Math.floor(ms/10),s=Math.floor(c/100),m=Math.floor(s/60);return (m?m+':'+String(s%60).padStart(2,'0'):s)+'.'+String(c%100).padStart(2,'0')},short=ms=>ms<60000?clock(ms):Math.floor(ms/60000)+':'+String(Math.floor(ms/1000)%60).padStart(2,'0');
// What the page is about: the oldest first. One that had help, or that they've said not to count, isn't here at all.
const middle=dots=>dots.map(d=>d.ms).sort((a,b)=>a-b)[2];
// How they've come on: the middle one of their first five against the middle one of the latest five, once there are ten, so one lucky or unlucky solve doesn't decide it.
const pickFrom=(rows,practice)=>{
 const mine=rows.filter(r=>r.counted!==false&&!r.helped&&(practice||r.mode==='competition')&&(r.ms!==undefined||r.penalty==='dnf')).sort((a,b)=>a.at-b.at||(a.id<b.id?-1:1));let best=Infinity;
 const dots=mine.filter(r=>counted(r)<Infinity).map(r=>({r,ms:counted(r),best:best=Math.min(best,counted(r))}));const ten=dots.length>=10;return {dots,best,first:ten?middle(dots.slice(0,5)):undefined,last:ten?middle(dots.slice(-5)):undefined,dnf:mine.length-dots.length,n:mine.length}
};
// Lines across the graph, at times somebody would choose: no more than five.
const steps=[1,2,5,10,15,30,60,120,300,600,900,1800,3600,7200,14400].map(s=>s*1000),ruler=(low,high)=>{const step=steps.find(s=>(high-low)/s<=3.2)||steps.at(-1)*Math.ceil((high-low)/steps.at(-1)/3),out=[];for(let v=Math.floor(low/step)*step;;v+=step){out.push(v);if(v>=high)return out}};
const shown=200;
// What they've chosen here, until the game's closed.
const chosen={way:{},practice:{}};
function mount(host,options){
 const {language='en',log=root.SolveLog}=options,lib=root.CubeLibrary,lang=Math.max(0,languages.indexOf(language.slice(0,2))),english=!lang;let puzzle=options.puzzle||'3x3',closed=false,turn=0,film=null;
 const t=(k,...a)=>(words[puzzle+'_'+k]||words[k]).split('|')[lang].replace(/\{(\d)\}/g,(_,i)=>a[i]);
 const el=(tag,props={},...kids)=>{const n=document.createElement(tag);for(const [k,v] of Object.entries(props))if(v!==undefined)if(k in n&&k!=='role')n[k]=v;else n.setAttribute(k,v);n.append(...kids.filter(k=>k!=null));return n};
 const draw=(tag,props={},...kids)=>{const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const k in props)n.setAttribute(k,props[k]);n.append(...kids);return n};
 const button=(label,onclick,className='wide',action)=>{const b=el('button',{type:'button',className,textContent:label,onclick:()=>{if(!closed)onclick()}});if(action)b.dataset.action=action;return b};
 const shell=el('div'),view=shell.attachShadow({mode:'open'});host.replaceChildren(shell);
 const bar=el('header',{className:'bar'},button('',()=>film?leave():options.back(),'back','back'),el('img',{src:'./home-dynamic/brand/wordmark.svg',alt:'Cube Solve Play'}),button('•••',()=>options.more?.(),'more','more')),main=el('main',{className:'family-neutral',tabIndex:-1});
 bar.firstChild.setAttribute('aria-label',t('back'));bar.lastChild.setAttribute('aria-label',t('settings'));view.append(el('style',{textContent:lib.style+style+(root.SolveReplay?.style||'')}),bar,main);
 const day=at=>new Date(at).toDateString()===new Date().toDateString()?t('today'):new Date(at).toLocaleDateString(english?'en-GB':language,{day:'numeric',month:'short',year:'numeric'});
 const choices=(label,at,list,pick,className)=>{const nav=el('div',{className,role:'group','aria-label':t(label)});for(const [k,text] of list){const b=button(text,()=>{if(k!==at)pick(k)},'',label+'-'+k);b.setAttribute('aria-pressed',String(k===at));nav.append(b)}return nav};
 const nameOf=r=>r.positionId?root.ScrambleNames.saved(puzzle,r.positionId):'1 Camera-Shy Vanishing Bigfoot';
 // Its name, with the little picture that goes with it.
 const called=(r,tag='span')=>{const box=el(tag,{className:'whichOne'});if(r.positionId&&options.art?.tile){const c=el('canvas',{'aria-hidden':'true'});options.art.tile(c,puzzle,r.positionId);box.append(c)}box.append(el('span',{textContent:nameOf(r)}));return box};
 const everything=async way=>{const all=[];let before;for(;;){const got=await log.latest(puzzle,way,1000,before);all.push(...got);if(got.length<1000)return all;before={at:got.at(-1).at,id:got.at(-1).id}}};
 // The dots are a step apart, as with the days at their true distance a busy afternoon would be one blob.
 const dot=(x,y,full)=>draw('circle',{cx:x,cy:y,r:full?4.5:4,fill:full?'#1f7fd1':'#fff',stroke:full?'#fff':'#1f7fd1','stroke-width':2});
 function graph(all){
  const dots=all.slice(-shown),W=324,H=206,left=44,right=10,top=14,low=26,lines=ruler(Math.min(...dots.map(d=>d.best)),Math.max(...dots.map(d=>d.ms))),x=i=>dots.length<2?(left+W-right)/2:left+8+i*(W-right-left-14)/(dots.length-1),y=ms=>top+(lines.at(-1)-ms)/(lines.at(-1)-lines[0])*(H-top-low);
  const svg=draw('svg',{class:'chart',viewBox:'0 0 '+W+' '+H,role:'img',tabindex:0,'aria-label':t('chart',dots.length,day(dots[0].r.at),day(dots.at(-1).r.at))}),words=(text,x,y,more={})=>{const n=draw('text',{x,y,...more});n.textContent=text;return n};
  for(const v of lines)svg.append(draw('line',{x1:left,x2:W-right,y1:y(v),y2:y(v),stroke:'#e1e4ea'}),words(v%60000===0&&v?v/60000+':00':v<60000?String(v/1000):short(v),left-7,y(v)+4,{'text-anchor':'end'}));
  let path='M'+x(0)+' '+y(dots[0].best);dots.forEach((d,i)=>{if(i)path+='H'+x(i).toFixed(1)+(d.best<dots[i-1].best?'V'+y(d.best).toFixed(1):'')});svg.append(draw('path',{d:path,fill:'none',stroke:'#1f7fd1','stroke-width':2,'stroke-linejoin':'round'}));
  // Small ones once there are too many to be apart.
  const near=(W-left-right)/Math.max(1,dots.length-1)<9;dots.forEach((d,i)=>{const c=dot(x(i),y(d.ms),d.r.mode==='competition');if(near)c.setAttribute('r',d.r.mode==='competition'?3:2.6),c.setAttribute('stroke-width',1.4);svg.append(c)});
  const first=day(dots[0].r.at),last=day(dots.at(-1).r.at);svg.append(words(first,left,H-4));if(last!==first)svg.append(words(last,W-right,H-4,{'text-anchor':'end'}));
  const told=el('p',{className:'told',role:'status'},el('span',{textContent:t('touch')})),line=draw('line',{y1:top-6,y2:H-low,stroke:'#454b54','stroke-width':1}),ring=draw('circle',{r:7,fill:'none',stroke:'#15181b','stroke-width':2});let at=-1;
  const tell=i=>{i=Math.max(0,Math.min(dots.length-1,i));if(i===at)return;at=i;const {r,ms}=dots[i];for(const k of ['x1','x2'])line.setAttribute(k,x(i));ring.setAttribute('cx',x(i));ring.setAttribute('cy',y(ms));if(!line.isConnected)svg.append(line,ring);
   told.replaceChildren(el('b',{textContent:clock(ms)+(r.penalty==='plus2'?' (+2)':'')}),' · '+day(r.at)+' · '+t(r.mode==='competition'?'competition':'practised'),called(r))};
  const from=e=>{const b=svg.getBoundingClientRect(),px=(e.clientX-b.left)/b.width*W;tell(Math.round((px-x(0))/((x(dots.length-1)-x(0))/(dots.length-1)||1)))};
  svg.addEventListener('pointerdown',from);svg.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||e.buttons)from(e)});
  svg.addEventListener('keydown',e=>{const to={ArrowLeft:at<0?dots.length-1:at-1,ArrowRight:at<0?0:at+1,Home:0,End:dots.length-1}[e.key];if(to!==undefined){e.preventDefault();tell(to)}});
  return [svg,told]
 }
 const sign=full=>{const s=draw('svg',{viewBox:'0 0 14 14','aria-hidden':'true'},dot(7,7,full));return s};
 // Each five there's been, the newest first. One that isn't finished yet isn't an average.
 // It's worked out as Full Solve does it, to the hundredth, so that both pages say the same.
 async function averages(rows){
  const sets=new Map;for(const r of rows)if(r.set){if(!sets.has(r.set))sets.set(r.set,[]);sets.get(r.set).push(r)}
  const out=[];for(const list of sets.values())if(list.length===5){const clean=list.map(({counted:_,...r})=>r),a=await log.average(clean);if(['complete','dnf'].includes(a.status))out.push({at:Math.max(...list.map(r=>r.at)),ms:a.status==='complete'?root.SolveACube.averageOf(list.slice().sort((a,b)=>a.place-b.place)).ms:Infinity})}
  return out.sort((a,b)=>b.at-a.at)
 }
 const leave=()=>{const was=film;film.close();film=null;show().then(()=>{if(!closed)(view.querySelector('[data-action='+was.key+']')||main).focus({preventScroll:true})})};
 // Their best and their last, as long as the turns are known. It's only ever those two: if one can't be shown, nothing else is called that.
 async function again(dots,best,way){
  const R=root.SolveReplay,S=options.replay,rules=await S?.rules(puzzle);if(!R||!rules)return null;
  const say=R.say(language),last=dots.at(-1),top=dots.find(d=>d.ms===best),found=[];
  for(const [key,d] of top===last?[['best',top]]:[['best',top],['last',last]]){const f=R.film(rules,d.r.scramble,await log.turnsOf(d.r),d.r.ms);if(f)found.push([key,d,f])}
  const draw=(c,...a)=>S.draw(puzzle,c,...a);
  const open=(key,d,f)=>{const spot=el('div');++turn;main.replaceChildren(el('h1',{className:'title',textContent:say(key)}),spot);film={key:'again-'+key,...R.mount(spot,{film:f,name:nameOf(d.r),title:called(d.r,'p'),puzzle,language,clock,draw})};root.scrollTo?.(0,0);main.focus({preventScroll:true})};
  if(!found.length)return way==='real'?el('section',{className:'panel','data-part':'again'},el('h2',{textContent:say('again')}),el('p',{textContent:say('real')})):null;
  return el('section',{className:'panel','data-part':'again'},el('h2',{textContent:say('again')}),el('div',{className:'again'},...found.map(([key,d,f])=>{const c=el('canvas',{width:288,height:288}),b=button('',()=>open(key,d,f),'','again-'+key);draw(c,f.states[0],'',0,{yaw:.54,pitch:.42});b.append(el('i',{},R.shape(R.stopped,17)),c,el('small',{textContent:say(key)}),el('b',{textContent:clock(d.ms)+(d.r.penalty==='plus2'?' (+2)':'')}),called(d.r));return b})))
 }
 async function show(){
  const mine=++turn,puzzles=choices('puzzles',puzzle,order.filter(p=>p!=='pyraminx'||options.pyraminx).map(p=>[p,names[p]]),p=>{puzzle=p;options.pick?.(p);show()},'picks');
  main.dataset.puzzle=puzzle;if(!main.children.length)main.replaceChildren(el('h1',{className:'title',textContent:t('title')}),puzzles);
  let rows,way,fives;const has=list=>list.some(r=>r.counted!==false&&!r.helped&&(r.ms!==undefined||r.penalty==='dnf'));
  try{
   way=chosen.way[puzzle]||'real';rows=await everything(way);
   // Nobody's shown an empty page when the other one has something on it.
   if(!chosen.way[puzzle]&&!has(rows)){const other=await everything('screen');if(has(other)){rows=other;way='screen'}}fives=await averages(rows)
  }catch(e){console.error(e);if(mine===turn&&!closed)main.replaceChildren(el('h1',{className:'title',textContent:t('title')}),puzzles,el('p',{className:'error',role:'alert',textContent:t('broken')}),button(t('retry'),show,'pill','retry'),games());return}
  if(mine!==turn||closed)return;
  const key=puzzle+way,comp=pickFrom(rows,false),both=pickFrom(rows,true),practice=chosen.practice[key]??!comp.n,now=practice?both:comp,{dots,best,first,last}=now;
  const seen=dots.length?await again(dots,best,way).catch(e=>{console.error(e);return null}):null;if(mine!==turn||closed)return;
  const pair=choices('ways',way,[['real',t('real')],['screen',t('screen')]],k=>{chosen.way[puzzle]=k;show()},'trio'),parts=[];
  const flip=both.n>comp.n?button('',()=>{chosen.practice[key]=!practice;show().then(()=>view.querySelector('.switch')?.focus({preventScroll:true}))},'switch','practice'):null;if(flip){flip.setAttribute('role','switch');flip.setAttribute('aria-checked',String(practice));flip.append(el('span',{textContent:t('practice')}),el('i'))}
  if(!dots.length){
   const starter=!now.n&&!both.n?options.starter?.(puzzle):null;
   parts.push(el('p',{className:'hint',textContent:t(starter?'starterNone':both.dots.length?'noneComp':now.n?'onlyDnf':way==='real'?'none':'noneScreen')}),
    starter?button(t('tryStarter',starter.label),starter.open,'pill','starter'):null,
    now.n||both.n?null:button(t('solve'),()=>options.solve(puzzle),starter?'wide':'pill','solve'));
  }
  else{
   const gain=first-last,facts=[gain>=10?t('best')+' '+clock(best):'',now.n===1?t('solves1'):t('solvesN',now.n),now.dnf?t('dnfs',now.dnf):''].filter(Boolean).join(' · ');
   parts.push(el('section',{className:'gain'},el('span',{textContent:t(gain>=10?'since':'best')}),el('b',{textContent:gain>=10?t('quicker',gain<60000?clock(gain)+' '+t('sec'):short(gain)):clock(best)}),el('span',{textContent:facts}),first===undefined?el('span',{textContent:dots.length===9?t('more1'):t('moreN',10-dots.length)}):el('span',{textContent:t('firstFive')+' '+clock(first)+' · '+t('lastFive')+' '+clock(last)+'. '+t('middle')})));
   parts.push(seen);const kinds=new Set(dots.slice(-shown).map(d=>d.r.mode));
   parts.push(el('section',{className:'panel','data-part':'times'},el('div',{},el('h2',{textContent:t('times')}),el('p',{textContent:t('timesSay')+(dots.length>shown?' '+t('lately',shown)+'.':'')})),...graph(dots),kinds.size>1?el('div',{className:'key'},el('span',{},sign(true),t('competition')),el('span',{},sign(false),t('practised'))):null))
  }
  if(both.n||fives.length){
   const top=Math.min(...fives.map(f=>f.ms));parts.push(el('section',{className:'panel','data-part':'fives'},el('h2',{textContent:t('fives')}),fives.length?el('ul',{className:'five'},top<Infinity&&fives.length>1?el('li',{},el('small',{textContent:t('bestFive')}),el('b',{textContent:clock(top)})):null,...fives.slice(0,5).map(f=>el('li',{},el('small',{textContent:day(f.at)}),el('b',{textContent:f.ms<Infinity?clock(f.ms):t('noAverage')})))):el('p',{textContent:t('fiveNone')})))
  }
  main.replaceChildren(el('h1',{className:'title',textContent:t('title')}),puzzles,el('div',{className:'panel'},pair,flip),...parts.filter(Boolean),button(t('every'),()=>options.times(puzzle,way),'wide','times'),games());main.dataset.way=way
 }
 const games=()=>button(t('games'),()=>options.games(),'wide','games');
 show();return {close(){closed=true;film?.close();shell.remove()}}
}
root.MyStats=Object.freeze({mount,pickFrom,ruler,words})
})(globalThis);

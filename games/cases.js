// The quicker ways (#87): a few cases to know by sight, and the turns that finish each one. The 2×2's are Ortega's, from two-ortega-cases.js.
// Each is turned with the moves showing first, then without them, and again on later days. Watching isn't here at all, as it never counted.
// It only touches its own save: {version:1, cases:{id:{s,at}}}. `s` is 1 once it's been followed, 2 from memory, and 3 and 4 when it was still there on later days.
(root=>{
'use strict';
const languages=['en','cy','es','zh','ja'],day=864e5,gaps={2:1,3:3},most=4;
// Welsh, Spanish, Simplified Chinese and Japanese haven't been checked by a speaker.
const words={
 title:'Quicker 2×2|2×2 cyflymach|2×2 más rápido|更快的二阶|もっと早い2×2',intro:'Three steps, and the whole cube is done. Cubers call it Ortega.|Tri cham, ac mae’r ciwb cyfan wedi’i orffen. Ortega mae ciwbwyr yn ei alw.|Tres pasos y el cubo está terminado. Los cuberos lo llaman Ortega.|三步完成整个魔方。玩家称之为 Ortega。|3ステップで完成。オルテガ法と呼ばれています。',
 face:'1. Make one side all one colour|1. Gwna un ochr i gyd yr un lliw|1. Haz una cara de un solo color|1. 拼好一面|1. 1面を1色にそろえる',faceSays:'Any colour. The colours round the edge don’t have to match, and that’s what makes it quick. Then hold that side underneath.|Unrhyw liw. Does dim rhaid i’r lliwiau o’i chwmpas gyfateb, a dyna sy’n ei wneud yn gyflym. Yna dal yr ochr honno oddi tano.|De cualquier color. Los colores de alrededor no tienen que coincidir, y por eso es rápido. Luego sujeta esa cara abajo.|任意颜色都行。侧面颜色不必对齐，所以很快。然后把这一面朝下。|どの色でもOK。まわりの色は合わなくてかまいません。だから早いのです。その面を下にして持ちます。',
 oll:'2. Turn the top all one colour|2. Troi’r top i gyd yr un lliw|2. Pon la cara de arriba de un color|2. 让顶面同色|2. 上の面を1色にする',ollSays:'Seven ways it can look.|Saith ffordd y gall edrych.|Siete formas posibles.|共七种情况。|形は7つあります。',
 pbl:'3. Finish both layers|3. Gorffen y ddwy haen|3. Termina las dos capas|3. 完成上下两层|3. 上下の段を完成させる',pblSays:'Five ways it can look. Look for pairs that match on the sides.|Pum ffordd y gall edrych. Chwilia am barau sy’n cyfateb ar yr ochrau.|Cinco formas posibles. Busca parejas iguales en los lados.|共五种情况。观察侧面是否有同色的一对。|形は5つあります。横で色がそろっているペアを探します。',
 s0:'New|Newydd|Nuevo|新|新しい',s1:'Followed|Wedi’i ddilyn|Seguido|已跟做|手順どおり',s2:'✓ From memory|✓ O’r cof|✓ De memoria|✓ 凭记忆|✓ 覚えた',s4:'★ Remembered|★ Wedi’i gofio|★ Recordado|★ 已记牢|★ 身についた',due:'Try it again today|Rho gynnig arall heddiw|Prueba otra vez hoy|今天再试一次|今日もう一度',
 looks:'It looks like this|Mae’n edrych fel hyn|Se ve así|样子是这样|こんな形です',above:'From above|Oddi uchod|Desde arriba|从上方看|上から見た図',top:'Top layer|Haen uchaf|Capa de arriba|上层|上の段',bottom:'Bottom layer|Haen isaf|Capa de abajo|下层|下の段',
 follow:'Follow the turns|Dilyn y troeon|Sigue los giros|跟着转|手順どおりに回す',memory:'Do it from memory|Ei wneud o’r cof|Hazlo de memoria|凭记忆做|覚えてやってみる',
 say:'Turn {0}|Tro {0}|Giro {0}|转 {0}|{0} を回す',wrong:'That was a different turn. Undo it and try {0}.|Tro gwahanol oedd hwnnw. Dad-wna fe a rho gynnig ar {0}.|Ese era otro giro. Deshazlo y prueba {0}.|转错了。撤销后试试 {0}。|ちがう回し方です。元に戻して {0} を回しましょう。',
 recall:'Which turns finish this one?|Pa droeon sy’n gorffen hwn?|¿Qué giros lo terminan?|哪些步骤能完成它？|どの手順で完成しますか？',recallTop:'Make the top all one colour.|Gwna’r top i gyd yr un lliw.|Pon la cara de arriba de un solo color.|让顶面变成同一种颜色。|上の面を1色にしましょう。',
 show:'Show me the turns|Dangos y troeon|Enséñame los giros|显示步骤|手順を見る',restart:'Start again|Dechrau eto|Empezar de nuevo|重新开始|最初から',
 done:'That’s right!|Cywir!|¡Correcto!|正确！|正解！',doneFollow:'Now see if you can do it without looking.|Nawr gwel a elli di ei wneud heb edrych.|Ahora intenta hacerlo sin mirar.|现在试试不看步骤完成。|次は見ないでやってみましょう。',doneMemory:'From memory, with no help.|O’r cof, heb gymorth.|De memoria, sin ayuda.|凭记忆完成，没有帮助。|覚えていて、ヒントなしでできました。',doneAgain:'You still remember it.|Rwyt ti’n dal i’w gofio.|Todavía te acuerdas.|你还记得。|まだ覚えていますね。',doneHelp:'You had a look this time. Try it once more.|Fe gest ti gip y tro hwn. Rho gynnig arall arni.|Esta vez miraste. Inténtalo otra vez.|这次看了提示。再试一次吧。|今回は手順を見ました。もう一度やってみましょう。',
 next:'Next: {0}|Nesaf: {0}|Siguiente: {0}|下一个：{0}|次：{0}',all:'All the cases|Pob achos|Todos los casos|全部情况|すべての形',test:'Mix them up|Eu cymysgu|Mézclalos|混合练习|まぜて練習',testSays:'One of the ones you know, turned any way round.|Un o’r rhai rwyt ti’n eu gwybod, wedi’i droi unrhyw ffordd.|Uno de los que ya sabes, girado de cualquier forma.|从你会的情况中随机出现，方向不定。|覚えた形のどれかが、いろいろな向きで出ます。',which:'Which one is it?|Pa un yw e?|¿Cuál es?|是哪一种？|どの形でしょう？',turnFirst:'Turn the top until it looks like one you know.|Tro’r top nes ei fod yn edrych fel un rwyt ti’n ei wybod.|Gira la capa de arriba hasta reconocerlo.|转动顶层，直到出现你认识的样子。|上の段を回して、知っている形にします。',another:'Another one|Un arall|Otro|再来一个|もう1つ',
 sune:'Sune|Sune|Sune|Sune|スーン',antisune:'Anti-Sune|Anti-Sune|Anti-Sune|Anti-Sune|アンチスーン',u:'U|U|U|U|U',tee:'T|T|T|T|T',l:'L|L|L|L|L',h:'H|H|H|H|H',pi:'Pi|Pi|Pi|Pi|パイ',
 diagonalboth:'Diagonal on both|Croeslinol ar y ddwy|Diagonal en las dos|上下都是对角|上下とも対角',adjacentboth:'Side by side on both|Ochr yn ochr ar y ddwy|Adyacentes en las dos|上下都是相邻|上下とも隣同士',adjacentdiagonal:'One of each|Un o bob un|Una de cada|一层相邻，一层对角|隣同士と対角',adjacentone:'Side by side on one|Ochr yn ochr ar un|Adyacentes en una|只有一层相邻|片方だけ隣同士',diagonalone:'Diagonal on one|Croeslinol ar un|Diagonal en una|只有一层对角|片方だけ対角',
 storage:'Progress could not be saved on this device.|Nid oedd modd cadw cynnydd ar y ddyfais hon.|No se pudo guardar el progreso en este dispositivo.|无法在此设备上保存进度。|この端末に進行状況を保存できませんでした。'
};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),shown=m=>m.replace("'",'′');
const named=e=>({'anti-sune':'antisune',t:'tee'}[e.id]||e.id.replace('-','')),other=m=>m[1]==='2'?m:m[1]?m[0]:m+"'";
// Held with yellow on top, as the lessons are. Each step has the cases it's made of, and what it's for.
const base='DDDDLLLLFFFFUUUURRRRBBBB',solid=(s,i)=>s[i]===s[i+1]&&s[i]===s[i+2]&&s[i]===s[i+3];
const steps=()=>[{id:'oll',list:root.TwoOrtegaCases.oll,goal:s=>solid(s,0)&&solid(s,12)},{id:'pbl',list:root.TwoOrtegaCases.pbl,goal:s=>[0,4,8,12,16,20].every(i=>solid(s,i))}],ids=()=>steps().flatMap(v=>v.list.map(e=>e.id));
const valid=v=>!!v&&Number.isInteger(v.s)&&v.s>0&&v.s<=most&&Number.isSafeInteger(v.at)&&v.at>=0;
const read=raw=>({version:1,cases:raw?.version===1&&raw.cases&&typeof raw.cases==='object'?Object.fromEntries(ids().filter(k=>Object.hasOwn(raw.cases,k)&&valid(raw.cases[k])).map(k=>[k,{s:raw.cases[k].s,at:raw.cases[k].at}])):{}});
// A backup joined to this device's: each case keeps whichever had got further.
const join=(mine,theirs)=>{const a=read(mine).cases,b=read(theirs).cases,out={};for(const k of ids()){const d=!a[k]?b[k]:!b[k]?a[k]:a[k].s!==b[k].s?(a[k].s>b[k].s?a[k]:b[k]):a[k].at>=b[k].at?a[k]:b[k];if(d)out[k]=d}return Object.keys(out).length?{version:1,cases:out}:null};
// Days are the player's own, so one done late at night is there again the next morning.
const today=(now=Date.now())=>{const d=new Date(now);return Math.floor((now-d.getTimezoneOffset()*6e4)/day)},due=(v,now)=>!!gaps[v?.s]&&today(now)>=today(v.at)+gaps[v.s];
// How far one's got after it's been done. It only goes up, and past 'from memory' it has to be a later day.
const after=(v,clean,now=Date.now())=>!clean?v&&v.s>1?v:{s:1,at:now}:!v||v.s<2?{s:2,at:now}:due(v,now)?{s:v.s+1,at:now}:v;
// The layer from above, with the stickers that show round its sides. `ink` gives each one its colour.
function drawing(s,low,ink){
 const o=low?2:0,cell=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4" fill="'+c+'"/>',face=low?[14,15,12,13].map(i=>s[i]):[0,1,2,3].map(i=>s[i]),at=[[14,14],[42,14],[14,42],[42,42]];
 return '<svg viewBox="0 0 84 84" aria-hidden="true"><rect x="11" y="11" width="62" height="62" rx="9" fill="#191b20"/>'+at.map(([x,y],i)=>cell(x+1,y+1,26,26,ink(face[i]))).join('')+
  [[21,15,1],[20,43,1]].map(([i,x,y])=>cell(x,y,26,7,ink(s[i+o],1))).join('')+[[8,15],[9,43]].map(([i,x])=>cell(x,76,26,7,ink(s[i+o],1))).join('')+[[16,15],[17,43]].map(([i,y])=>cell(1,y,7,26,ink(s[i+o],1))).join('')+[[5,15],[4,43]].map(([i,y])=>cell(76,y,7,26,ink(s[i+o],1))).join('')+'</svg>'
}
const inks={U:'#fff',D:'#ffe135',F:'#16a065',B:'#1a62cf',R:'#ef3340',L:'#ff8a1d'};
// Only where the yellow is matters for the top. For the last step it's which colours are beside each other.
const diagram=(step,s,t)=>step.id==='oll'?'<figure>'+drawing(s,false,c=>c==='D'?inks.D:'#b9bfc9')+'<figcaption>'+esc(t('above'))+'</figcaption></figure>':[false,true].map(low=>'<figure>'+drawing(s,low,c=>inks[c])+'<figcaption>'+esc(t(low?'bottom':'top'))+'</figcaption></figure>').join('');
function open(stage){
 const rules=stage.rules,t=(k,...a)=>words[k].split('|')[Math.max(0,languages.indexOf(stage.lang))].replace(/\{(\d)\}/g,(_,i)=>a[i]),all=steps(),find=id=>{for(const step of all){const e=step.list.find(v=>v.id===id);if(e)return {step,e}}},button=(act,label,first)=>'<button type="button" class="'+(first?'pill':'button')+'" data-act="'+act+'">'+esc(label)+'</button>',panel=html=>'<div class="panel">'+html+'</div>';
 let board=null,full=false,visit=0;const state=()=>read(stage.load()).cases,name=e=>t(named(e)),start=e=>rules.replay(base,e.setup),warn=()=>full?panel('<p role="alert">'+esc(t('storage'))+'</p>'):'';
 const keep=(id,clean)=>{const now=read(stage.load()),next=after(now.cases[id],clean);if(next!==now.cases[id]){now.cases[id]=next;full=stage.save(now)===false}return next};
 const says=v=>due(v)?t('due'):!v?t('s0'):v.s===1?t('s1'):v.s<most?t('s2'):t('s4');
 // The one to do next: one that's due, then the first that isn't known yet.
 const upNext=(but)=>{const have=state(),list=all.flatMap(v=>v.list).filter(e=>e.id!==but);return list.find(e=>due(have[e.id]))||list.find(e=>!(have[e.id]?.s>1))};
 function home(){
  visit++;board=null;const have=state(),on={back:()=>stage.leave(),test:()=>mixed()},up=upNext(),known=Object.values(have).filter(v=>v.s>1).length;
  const rows=step=>step.list.map(e=>{on['case-'+e.id]=()=>lookAt(e.id);return '<button type="button" class="gameRow caseRow" data-act="case-'+e.id+'">'+diagram(step,start(e),t).replace(/<figcaption>.*?<\/figcaption>/g,'')+'<b>'+esc(name(e))+'</b><span><small>'+esc(says(have[e.id]))+'</small></span></button>'}).join('');
  if(up)on.up=()=>lookAt(up.id);
  stage.page({title:t('title'),html:panel('<p>'+esc(t('intro'))+'</p>')+warn()+(up?button('up',t('next',name(up)),true):'')+(known>1?button('test',t('test'),!up)+'<p class="gameNote">'+esc(t('testSays'))+'</p>':'')+
   panel('<h2>'+esc(t('face'))+'</h2><p>'+esc(t('faceSays'))+'</p>')+all.map(step=>'<div class="caseStep"><h2>'+esc(t(step.id))+'</h2><p>'+esc(t(step.id+'Says'))+'</p></div>'+rows(step)).join(''),on})
 }
 // What it looks like, before any turning.
 function lookAt(id){
  visit++;board=null;const {step,e}=find(id),v=state()[id];
  stage.page({title:name(e),html:panel('<p>'+esc(t('looks'))+'</p><div class="caseLook">'+diagram(step,start(e),t)+'</div>')+panel('<ol class="gameTurns">'+e.moves.map(m=>'<li>'+esc(shown(m))+'</li>').join('')+'</ol>')+button('follow',t('follow'),!v)+button('memory',t('memory'),!!v)+button('all',t('all')),on:{back:home,follow:()=>play(id,true),memory:()=>play(id,false),all:home}})
 }
 // On the cube. Following, each turn has to be the next one. From memory, anything that gets it there is right. `lead` is for one that's been turned round.
 function play(id,guided,{lead=null}={}){
  const mine=++visit,{step,e}=find(id),from=lead?rules.replay(start(e),[lead]):start(e),path=[from];for(const m of e.moves)path.push(rules.replay(path.at(-1),[m]));
  let at=0,peeked=guided,wrong=false,over=false;const here=()=>mine===visit&&!!board,part=m=>m[1]==='2'?[rules.replay(path[at],[m[0]]),rules.replay(path[at],[m[0]+"'"])]:[];
  const strip=()=>'<ol class="gameTurns">'+e.moves.map((m,i)=>'<li class="'+(i<at?'past':i===at?'now':'')+'"'+(i===at?' aria-current="step"':'')+'>'+esc(shown(m))+'</li>').join('')+'</ol>';
  const head=()=>peeked?panel('<div class="caseSay" role="status">'+esc(wrong?t('wrong',shown(e.moves[at])):t('say',shown(e.moves[at])))+'</div>'+strip()):panel('<div class="caseSay" role="status">'+esc(t(lead?'which':step.id==='oll'?'recallTop':'recall'))+(lead?'<small>'+esc(t('turnFirst'))+'</small>':'')+'</div>');
  const foot=()=>(peeked?'':button('show',t('show')))+button('restart',t('restart'));
  const begin=()=>play(id,guided,{lead}),b=board=stage.board({title:lead?t('test'):name(e),cube:from,head:head(),foot:foot(),on:{back:()=>lead||guided&&!state()[id]?home():lookAt(id),restart:begin,
    // Shown the turns, they start again from the beginning with them, and it's no longer from memory.
    show:()=>{play(id,true)}},
   turned({cube}){
    if(!here()||over)return;
    if(step.goal(cube)&&(!peeked||cube===path.at(-1))){over=true;b.lock(true);const clean=!peeked,was=state()[id],next=keep(id,clean);return setTimeout(()=>{if(mine===visit)right(id,clean,was,next,!!lead)},stage.reducedMotion?300:900)}
    if(!peeked)return;
    const k=path.lastIndexOf(cube);if(k>=0&&k<e.moves.length&&k<=at+1){at=k;wrong=false}else if(part(e.moves[at]).includes(cube)){wrong=false}else if(!wrong){wrong=true;stage.missSound?.()}
    b.head(head())}})
 }
 function right(id,clean,was,now,mixing){
  visit++;board=null;const {e}=find(id),up=upNext(id);
  stage.page({title:name(e),html:'<div class="panel gameWon"><h2>'+esc(t('done'))+'</h2><p><b>'+esc(name(e))+'</b></p><p>'+esc(t(!clean?'doneFollow':was?.s>1&&now.s>was.s?'doneAgain':'doneMemory'))+'</p></div>'+warn()+(mixing?button('mixed',t('another'),true):!clean?button('memory',t('memory'),true):up?button('up',t('next',name(up)),true):button('mixed',t('test'),true))+button('all',t('all')),on:{back:home,all:home,memory:()=>play(id,false),up:()=>lookAt(up.id),mixed}})
 }
 // One they know, turned any way round, so that they have to see which it is.
 let last='';
 function mixed(){const have=state(),list=all.flatMap(v=>v.list).filter(e=>have[e.id]?.s>1),pool=list.length>1?list.filter(e=>e.id!==last):list;if(!pool.length)return home();const e=pool[Math.floor(Math.random()*pool.length)];last=e.id;play(e.id,false,{lead:['U',"U'",'U2'][Math.floor(Math.random()*3)]})}
 home();return {leave(){visit++;board=null},save(){}}
}
root.CubeGames?.add({id:'cases',puzzles:['2x2'],tint:{page:'#e6f7f2',tile:'#c5ece1',strong:'#7fd3bd'},open,join});
root.CubeCases=Object.freeze({read,join,after,due,today,words,steps,named,base});
})(globalThis);

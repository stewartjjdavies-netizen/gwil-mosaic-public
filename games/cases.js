// The quicker ways (#87): a few cases to know by sight, and the turns that finish each one. The 2×2's are Ortega's, from two-ortega-cases.js,
// and the 3×3's are the last layer's, from last-layer-cases.js: PLL first, as it's the one that helps soonest, then OLL. Those are in groups, as there are 78.
// The Pyraminx's are its last three edges, from pyraminx/last-edge-cases.mjs, which is only loaded when they're opened.
// Each is turned with the moves showing first, then without them, and again on later days. Watching isn't here at all, as it never counted.
// It only touches its own save: {version:1, cases:{id:{s,at}}}. `s` is 1 once it's been followed, 2 from memory, and 3 and 4 when it was still there on later days.
(root=>{
'use strict';
const languages=['en','cy','es','zh','ja'],day=864e5,gaps={2:1,3:3},most=4;
// Welsh, Spanish, Simplified Chinese and Japanese haven't been checked by a speaker.
const words={
 title:'Ortega: quicker 2×2|Ortega: 2×2 cyflymach|Ortega: 2×2 más rápido|Ortega：更快的二阶|オルテガ：もっと早い2×2',intro:'Three steps finish the whole cube. For steps 2 and 3, find the picture that looks like yours and do its turns.|Mae tri cham yn gorffen y ciwb cyfan. Ar gyfer camau 2 a 3, chwilia am y llun sy’n edrych fel dy giwb di a gwna ei droeon.|Tres pasos terminan todo el cubo. En los pasos 2 y 3, busca la imagen que se parezca al tuyo y haz sus giros.|三步完成整个魔方。第2步和第3步，找到和你的魔方一样的图，照着它的步骤转。|3ステップで完成します。ステップ2と3では、自分のキューブと同じ図を見つけて、その手順を回します。',
 face:'1. Make one side all one colour|1. Gwna un ochr i gyd yr un lliw|1. Haz una cara de un solo color|1. 拼好一面|1. 1面を1色にそろえる',faceSays:'Any colour. The colours round the edge don’t have to match, and that’s what makes it quick. Then hold that side underneath.|Unrhyw liw. Does dim rhaid i’r lliwiau o’i chwmpas gyfateb, a dyna sy’n ei wneud yn gyflym. Yna dal yr ochr honno oddi tano.|De cualquier color. Los colores de alrededor no tienen que coincidir, y por eso es rápido. Luego sujeta esa cara abajo.|任意颜色都行。侧面颜色不必对齐，所以很快。然后把这一面朝下。|どの色でもOK。まわりの色は合わなくてかまいません。だから早いのです。その面を下にして持ちます。',
 oll:'2. Turn the top all one colour|2. Troi’r top i gyd yr un lliw|2. Pon la cara de arriba de un color|2. 让顶面同色|2. 上の面を1色にする',ollSays:'Seven ways it can look. Cubers call it OLL.|Saith ffordd y gall edrych. OLL mae ciwbwyr yn ei alw.|Siete formas posibles. Los cuberos lo llaman OLL.|共七种情况。玩家称之为 OLL。|形は7つあります。OLLと呼ばれています。',
 pbl:'3. Finish both layers|3. Gorffen y ddwy haen|3. Termina las dos capas|3. 完成上下两层|3. 上下の段を完成させる',pblSays:'Five ways it can look. Look for pairs that match on the sides. Cubers call it PBL.|Pum ffordd y gall edrych. Chwilia am barau sy’n cyfateb ar yr ochrau. PBL mae ciwbwyr yn ei alw.|Cinco formas posibles. Busca parejas iguales en los lados. Los cuberos lo llaman PBL.|共五种情况。观察侧面是否有同色的一对。玩家称之为 PBL。|形は5つあります。横で色がそろっているペアを探します。PBLと呼ばれています。',
 titleBig:'Quicker last layer|Haen olaf gyflymach|Última capa más rápida|更快完成顶层|もっと早い最後の段',introBig:'Two steps finish the whole last layer. Learn one at a time. Each one you know saves you turns.|Mae dau gam yn gorffen yr haen olaf i gyd. Dysga un ar y tro. Mae pob un rwyt ti’n ei wybod yn arbed troeon.|Dos pasos terminan toda la última capa. Aprende una a una. Cada una que sepas te ahorra giros.|两步完成整个顶层。一次学一个，每学会一个都能少转几步。|2つのステップで最後の段が完成します。1つずつ覚えましょう。覚えるたびに手数が減ります。',
 pll:'Put the last layer in place|Rhoi’r haen olaf yn ei lle|Coloca la última capa|把顶层归位|最後の段を正しい場所へ',pllSays:'The top’s all yellow, but the pieces need to move round. Cubers call it PLL.|Mae’r top i gyd yn felyn, ond mae angen symud y darnau. PLL mae ciwbwyr yn ei alw.|Arriba ya es todo amarillo, pero hay que mover las piezas. Los cuberos lo llaman PLL.|顶面已全是黄色，但块还要换位置。魔友称为 PLL。|上の面は黄色ですが、ピースの場所がちがいます。PLLと呼ばれます。',
 top:'Make the top all yellow|Gwneud y top i gyd yn felyn|Pon toda la cara de arriba amarilla|让顶面全变黄|上の面を全部黄色にする',topSays:'All in one go, without making the cross first. Cubers call it OLL.|Y cyfan ar unwaith, heb wneud y groes yn gyntaf. OLL mae ciwbwyr yn ei alw.|De una sola vez, sin hacer antes la cruz. Los cuberos lo llaman OLL.|一次完成，不用先做十字。魔友称为 OLL。|先に十字を作らず、一度に完成させます。OLLと呼ばれます。',
 edges:'Only the edges move|Dim ond yr ymylon sy’n symud|Solo se mueven las aristas|只换棱块|エッジだけ動かす',corners:'Only the corners move|Dim ond y corneli sy’n symud|Solo se mueven las esquinas|只换角块|コーナーだけ動かす',adjacent:'Two corners side by side swap|Dwy gornel ochr yn ochr yn cyfnewid|Se cambian dos esquinas vecinas|相邻两角互换|隣のコーナー2つを入れかえる',diagonal:'Two opposite corners swap|Dwy gornel gyferbyn yn cyfnewid|Se cambian dos esquinas opuestas|对角两角互换|対角のコーナー2つを入れかえる','double-cycle':'Three corners and three edges move|Tair cornel a thair ymyl yn symud|Se mueven tres esquinas y tres aristas|三个角和三条棱轮换|コーナー3つとエッジ3つを動かす',
 cross:'The cross is there|Mae’r groes yno|La cruz ya está|已有十字|十字ができている',dot:'Just a dot in the middle|Dim ond dot yn y canol|Solo un punto en el centro|只有中间一点|真ん中だけ',line:'A line across|Llinell ar draws|Una línea|一条直线|まっすぐな線',L:'An L shape|Siâp L|Una forma de L|L 形|L字の形',known:'{0} of {1} from memory|{0} o {1} o’r cof|{0} de {1} de memoria|凭记忆 {0}/{1}|{1}個中{0}個を覚えた',
 s0:'New|Newydd|Nuevo|新|新しい',s1:'Followed|Wedi’i ddilyn|Seguido|已跟做|手順どおり',s2:'✓ From memory|✓ O’r cof|✓ De memoria|✓ 凭记忆|✓ 覚えた',s4:'★ Remembered|★ Wedi’i gofio|★ Recordado|★ 已记牢|★ 身についた',due:'Try it again today|Rho gynnig arall heddiw|Prueba otra vez hoy|今天再试一次|今日もう一度',
 looks:'It looks like this|Mae’n edrych fel hyn|Se ve así|样子是这样|こんな形です',above:'From above|Oddi uchod|Desde arriba|从上方看|上から見た図',upper:'Top layer|Haen uchaf|Capa de arriba|上层|上の段',bottom:'Bottom layer|Haen isaf|Capa de abajo|下层|下の段',
 follow:'Follow the turns|Dilyn y troeon|Sigue los giros|跟着转|手順どおりに回す',memory:'Do it from memory|Ei wneud o’r cof|Hazlo de memoria|凭记忆做|覚えてやってみる',
 say:'Turn {0}|Tro {0}|Giro {0}|转 {0}|{0} を回す',wrong:'That was a different turn. Undo it and try {0}.|Tro gwahanol oedd hwnnw. Dad-wna fe a rho gynnig ar {0}.|Ese era otro giro. Deshazlo y prueba {0}.|转错了。撤销后试试 {0}。|ちがう回し方です。元に戻して {0} を回しましょう。',
 recall:'Which turns finish this one?|Pa droeon sy’n gorffen hwn?|¿Qué giros lo terminan?|哪些步骤能完成它？|どの手順で完成しますか？',recallTop:'Make the top all one colour.|Gwna’r top i gyd yr un lliw.|Pon la cara de arriba de un solo color.|让顶面变成同一种颜色。|上の面を1色にしましょう。',
 show:'Show me the turns|Dangos y troeon|Enséñame los giros|显示步骤|手順を見る',restart:'Start again|Dechrau eto|Empezar de nuevo|重新开始|最初から',
 done:'That’s right!|Cywir!|¡Correcto!|正确！|正解！',doneFollow:'Now see if you can do it without looking.|Nawr gwel a elli di ei wneud heb edrych.|Ahora intenta hacerlo sin mirar.|现在试试不看步骤完成。|次は見ないでやってみましょう。',doneMemory:'From memory, with no help.|O’r cof, heb gymorth.|De memoria, sin ayuda.|凭记忆完成，没有帮助。|覚えていて、ヒントなしでできました。',doneAgain:'You still remember it.|Rwyt ti’n dal i’w gofio.|Todavía te acuerdas.|你还记得。|まだ覚えていますね。',doneHelp:'You had a look this time. Try it once more.|Fe gest ti gip y tro hwn. Rho gynnig arall arni.|Esta vez miraste. Inténtalo otra vez.|这次看了提示。再试一次吧。|今回は手順を見ました。もう一度やってみましょう。',
 next:'Next: {0}|Nesaf: {0}|Siguiente: {0}|下一个：{0}|次：{0}',all:'All the cases|Pob achos|Todos los casos|全部情况|すべての形',test:'Mix them up|Eu cymysgu|Mézclalos|混合练习|まぜて練習',testSays:'One of the ones you know, turned any way round.|Un o’r rhai rwyt ti’n eu gwybod, wedi’i droi unrhyw ffordd.|Uno de los que ya sabes, girado de cualquier forma.|从你会的情况中随机出现，方向不定。|覚えた形のどれかが、いろいろな向きで出ます。',which:'Which one is it?|Pa un yw e?|¿Cuál es?|是哪一种？|どの形でしょう？',turnFirst:'Turn the top until it looks like one you know.|Tro’r top nes ei fod yn edrych fel un rwyt ti’n ei wybod.|Gira la capa de arriba hasta reconocerlo.|转动顶层，直到出现你认识的样子。|上の段を回して、知っている形にします。',another:'Another one|Un arall|Otro|再来一个|もう1つ',
 sune:'Sune|Sune|Sune|Sune|スーン',antisune:'Anti-Sune|Anti-Sune|Anti-Sune|Anti-Sune|アンチスーン',u:'U|U|U|U|U',tee:'T|T|T|T|T',l:'L|L|L|L|L',h:'H|H|H|H|H',pi:'Pi|Pi|Pi|Pi|パイ',
 diagonalboth:'Diagonal on both|Croeslinol ar y ddwy|Diagonal en las dos|上下都是对角|上下とも対角',adjacentboth:'Side by side on both|Ochr yn ochr ar y ddwy|Adyacentes en las dos|上下都是相邻|上下とも隣同士',adjacentdiagonal:'One of each|Un o bob un|Una de cada|一层相邻，一层对角|隣同士と対角',adjacentone:'Side by side on one|Ochr yn ochr ar un|Adyacentes en una|只有一层相邻|片方だけ隣同士',diagonalone:'Diagonal on one|Croeslinol ar un|Diagonal en una|只有一层对角|片方だけ対角',
 titlePyra:'Quicker last edges|Ymylon olaf cyflymach|Últimas aristas más rápidas|更快完成最后的棱块|もっと早い最後のエッジ',introPyra:'One set of turns finishes the whole Pyraminx. There are only five to learn.|Mae un set o droeon yn gorffen y Pyraminx cyfan. Dim ond pump sydd i’w dysgu.|Una sola serie de giros termina todo el Pyraminx. Solo hay cinco que aprender.|一组步骤就能完成整个金字塔魔方，只需学会五种。|1つの手順でピラミンクスが完成します。覚えるのは5つだけです。',
 before:'1. Get to the last edges|1. Cyrraedd yr ymylon olaf|1. Llega a las últimas aristas|1. 做到只剩最后的棱块|1. 最後のエッジまで進める',beforeSays:'Do the points, the centres and the bottom layer as you know them. Then turn the top until its centres match the sides.|Gwna’r pwyntiau, y canolau a’r haen waelod fel rwyt ti’n eu gwybod. Yna tro’r top nes bod ei ganolau’n cyfateb i’r ochrau.|Haz las puntas, los centros y la capa inferior como ya sabes. Luego gira la parte de arriba hasta que sus centros coincidan con los lados.|按你会的方法完成尖角、中心块和底层，再转动上层，让它的中心块与侧面颜色一致。|角、センター、下の段をいつもの方法でそろえます。それから上の段を回して、センターを横の面の色に合わせます。',
 l3e:'2. Finish the last three edges|2. Gorffen y tair ymyl olaf|2. Termina las tres últimas aristas|2. 完成最后三个棱块|2. 最後の3つのエッジを完成させる',l3eSays:'Keep the finished side underneath. Look at each of the other three sides until it matches one of these.|Cadwa’r ochr orffenedig oddi tano. Edrycha ar bob un o’r tair ochr arall nes ei fod yn cyfateb i un o’r rhain.|Mantén abajo la cara terminada. Mira cada una de las otras tres caras hasta que coincida con uno de estos casos.|让完成的一面朝下，依次看另外三个面，直到与下面某一种相同。|完成した面を下にしたまま、ほかの3つの面を順に見て、同じ形をさがします。',
 flipfront:'Two to flip|Dwy i’w troi drosodd|Dos para voltear|两个要翻转|2つを裏返す',cycleright:'None match · right|Dim un yn cyfateb · de|Ninguna coincide · derecha|全不匹配 · 右|どれも合わない · 右',cycleleft:'None match · left|Dim un yn cyfateb · chwith|Ninguna coincide · izquierda|全不匹配 · 左|どれも合わない · 左',mixedright:'Two match · right|Dwy’n cyfateb · de|Dos coinciden · derecha|两处匹配 · 右|2つ合う · 右',mixedleft:'Two match · left|Dwy’n cyfateb · chwith|Dos coinciden · izquierda|两处匹配 · 左|2つ合う · 左',
 storage:'Progress could not be saved on this device.|Nid oedd modd cadw cynnydd ar y ddyfais hon.|No se pudo guardar el progreso en este dispositivo.|无法在此设备上保存进度。|この端末に進行状況を保存できませんでした。'
};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),shown=m=>m.replace("'",'′');
const named=e=>({'anti-sune':'antisune',t:'tee'}[e.id]||e.id.replace('-','')),other=m=>m[1]==='2'?m:m[1]?m[0]:m+"'";
// Held with yellow on top, as the lessons are. Each step has the cases it's made of, and what it's for. `flat` is one where all that matters is where the yellow is.
const base='DDDDLLLLFFFFUUUURRRRBBBB',solid=(s,i)=>s[i]===s[i+1]&&s[i]===s[i+2]&&s[i]===s[i+3];
const steps=()=>[{id:'oll',flat:true,list:root.TwoOrtegaCases.oll,goal:s=>solid(s,0)&&solid(s,12)},{id:'pbl',list:root.TwoOrtegaCases.pbl,goal:s=>[0,4,8,12,16,20].every(i=>solid(s,i))}],
 baseBig='DLFURB'.replace(/./g,'$&'.repeat(9)),lower=[...baseBig].map((_,i)=>i).filter(i=>i>11&&(i<18||i>20)&&(i<36||i>38)&&(i<45||i>47)),
 stepsBig=()=>[{id:'pll',list:root.LastLayerCases.pll,goal:s=>s===baseBig},{id:'top',flat:true,list:root.LastLayerCases.oll,goal:s=>s.startsWith('DDDDDDDDD')&&lower.every(i=>s[i]===baseBig[i])}],
 pyra=['flip-front','cycle-right','cycle-left','mixed-right','mixed-left'],ids=()=>[...steps(),...stepsBig()].flatMap(v=>v.list.map(e=>e.id)).concat(pyra);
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
// The 3×3's own rules want white on top. So one with yellow there is turned over in name only, turned, and named back.
const over={U:'D',D:'U',L:'R',R:'L',F:'F',B:'B'},flip=s=>s.replace(/./g,c=>over[c]),turnBig=(s,turns)=>flip(root.CubeCheck.replay(flip(s),turns));
// The board says what it has with white on top and green in front, however it's being held. This is that one with yellow on top.
const heldUp=s=>[3,4,2,0,1,5].map(f=>[...s.slice(9*f,9*f+9)].reverse().join('')).join('');
// The same for a 3×3.
const drawingBig=(s,ink)=>{
 const cell=(x,y,w,h,i,side)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" fill="'+ink(s[i],side)+'"/>',at=[14,33,52];
 return '<svg viewBox="0 0 84 84" aria-hidden="true"><rect x="11" y="11" width="62" height="62" rx="9" fill="#191b20"/>'+[0,1,2,3,4,5,6,7,8].map(i=>cell(at[i%3],at[Math.floor(i/3)],17.5,17.5,i)).join('')+at.map((v,i)=>cell(v,1,17.5,7,47-i,1)+cell(v,76,17.5,7,18+i,1)+cell(1,v,7,17.5,36+i,1)+cell(76,v,7,17.5,11-i,1)).join('')+'</svg>'
};
// A Pyraminx from above, with its three upright sides and the one it's held by nearest. It's laid out from the model's own corners.
// The three edges round the top are what tells them apart, so they're bright with the centres they're matched with, and the rest is turned down.
let last3=null;const loadPyra=()=>last3??=Promise.all([import('../pyraminx/model.mjs'),import('../pyraminx/last-edge-cases.mjs')]).then(([m,c])=>({stickers:m.stickers,solved:m.solved,list:c.lastEdgeCases}),e=>{last3=null;throw e});
const inksPyra={Y:'#ffe135',B:'#1a62cf',R:'#ef3340',G:'#16a065'};
const drawingPyra=(s,stickers)=>{const at=([x,,z])=>[42+x*15.6,55+z*15.6];
 return '<svg viewBox="0 4 84 84" aria-hidden="true">'+stickers.filter(v=>v.face).map(v=>{const p=v.points.map(at),c=[0,1].map(i=>(p[0][i]+p[1][i]+p[2][i])/3),d=k=>p.map(q=>q.map((n,i)=>(c[i]+(n-c[i])*k).toFixed(2)).join()).join(' '),ink=inksPyra[s[v.id]];return '<polygon points="'+d(1.06)+'" fill="#191b20"/><polygon data-id="'+v.id+'" points="'+d(.74)+'" stroke-width="1.2" stroke-linejoin="round" stroke="'+ink+'" fill="'+ink+'"'+(v.bands[0]===1&&v.kind!=='tip'?'':' opacity=".34"')+'/>'}).join('')+'</svg>'};
// The turns, in the few at a time they're remembered in. `at` is the one to do now.
const inParts=(e,at=-1)=>{let n=0;return '<div class="caseParts">'+(e.parts||[e.moves.length]).map(k=>{const from=n;n+=k;return '<ol class="gameTurns" start="'+(from+1)+'">'+e.moves.slice(from,n).map((m,j)=>{const i=from+j;return '<li class="'+(i<at?'past':i===at?'now':'')+'"'+(i===at?' aria-current="step"':'')+'>'+esc(shown(m))+'</li>'}).join('')+'</ol>'}).join('')+'</div>'};
const inks={U:'#fff',D:'#ffe135',F:'#16a065',B:'#1a62cf',R:'#ef3340',L:'#ff8a1d'};
// Only where the yellow is matters for the top. For the last step it's which colours are beside each other.
const diagram=(step,s,t)=>step.stickers?'<figure>'+drawingPyra(s,step.stickers)+'<figcaption>'+esc(t('above'))+'</figcaption></figure>':s.length===54?'<figure>'+drawingBig(s,step.flat?c=>c==='D'?inks.D:'#b9bfc9':c=>inks[c])+'<figcaption>'+esc(t('above'))+'</figcaption></figure>':step.id==='oll'?'<figure>'+drawing(s,false,c=>c==='D'?inks.D:'#b9bfc9')+'<figcaption>'+esc(t('above'))+'</figcaption></figure>':[false,true].map(low=>'<figure>'+drawing(s,low,c=>inks[c])+'<figcaption>'+esc(t(low?'bottom':'upper'))+'</figcaption></figure>').join('');
function open(stage){
 if(stage.puzzle!=='pyraminx')return pages(stage);
 let inner=null,left=false;const wait=role=>stage.page({title:'…',html:'<div class="panel"><p role="'+role+'">…</p></div>',on:{back:()=>stage.leave()}});
 wait('status');loadPyra().then(d=>{if(!left)inner=pages(stage,d)},e=>{console.error(e);if(!left)stage.leave()});return {leave(){left=true;inner?.leave()},save(){}}
}
function pages(stage,pyraminx=null){
 const t=(k,...a)=>words[k].split('|')[Math.max(0,languages.indexOf(stage.lang))].replace(/\{(\d)\}/g,(_,i)=>a[i]),big=stage.puzzle==='3x3',replay=big?turnBig:stage.rules.replay,all=pyraminx?[{id:'l3e',stickers:pyraminx.stickers,list:pyraminx.list,goal:s=>s===pyraminx.solved}]:big?stepsBig():steps(),ground=pyraminx?pyraminx.solved:big?baseBig:base,heading=big?'titleBig':pyraminx?'titlePyra':'title',find=id=>{for(const step of all){const e=step.list.find(v=>v.id===id);if(e)return {step,e}}},button=(act,label,first)=>'<button type="button" class="'+(first?'pill':'button')+'" data-act="'+act+'">'+esc(label)+'</button>',panel=html=>'<div class="panel">'+html+'</div>';
 let board=null,full=false,visit=0;const state=()=>read(stage.load()).cases,name=e=>big?e.name.replace(/ \((.*)\)/,' · $1'):t(named(e)),start=e=>replay(ground,e.setup),warn=()=>full?panel('<p role="alert">'+esc(t('storage'))+'</p>'):'';
 const keep=(id,clean)=>{const now=read(stage.load()),next=after(now.cases[id],clean);if(next!==now.cases[id]){now.cases[id]=next;full=stage.save(now)===false}return next};
 const says=v=>due(v)?t('due'):!v?t('s0'):v.s===1?t('s1'):v.s<most?t('s2'):t('s4');
 // The one to do next: one that's due, then the first that isn't known yet.
 const upNext=(but)=>{const have=state(),list=all.flatMap(v=>v.list).filter(e=>e.id!==but);return list.find(e=>due(have[e.id]))||list.find(e=>!(have[e.id]?.s>1))};
 // Its turns are beside it, for looking one up part way through a solve. They're in the same few at a time as on its own page.
 const parted=e=>{let n=0;return '<i class="caseTurns">'+(e.parts||[e.moves.length]).map(k=>'<span>'+esc(e.moves.slice(n,n+=k).map(shown).join(' '))+'</span>').join(' ')+'</i>'};
 const rowOf=(step,e,have)=>'<button type="button" class="gameRow caseRow" data-act="case-'+e.id+'">'+diagram(step,start(e),t).replace(/<figcaption>.*?<\/figcaption>/g,'')+'<b>'+esc(name(e))+parted(e)+'</b><span><small>'+esc(says(have[e.id]))+'</small></span></button>';
 function home(){
  visit++;board=null;const have=state(),on={back:()=>stage.leave(),test:()=>mixed()},up=upNext(),known=Object.values(have).filter(v=>v.s>1).length;
  const groups=step=>[...new Set(step.list.map(e=>e.group))].map(g=>{const list=step.list.filter(e=>e.group===g);on['group-'+g]=()=>group(step,g);return '<button type="button" class="gameRow caseRow" data-act="group-'+g+'">'+diagram(step,start(list[0]),t).replace(/<figcaption>.*?<\/figcaption>/g,'')+'<b>'+esc(t(g))+'</b><span><small>'+esc(list.some(e=>have[e.id])?t('known',list.filter(e=>have[e.id]?.s>1).length,list.length):String(list.length))+'</small></span></button>'}).join(''),
   rows=step=>big?groups(step):step.list.map(e=>{on['case-'+e.id]=()=>lookAt(e.id);return rowOf(step,e,have)}).join('');
  if(up)on.up=()=>lookAt(up.id);
  stage.page({title:t(heading),html:panel('<p>'+esc(t(big?'introBig':pyraminx?'introPyra':'intro'))+'</p>')+warn()+(up?button('up',t('next',name(up)),true):'')+(known>1?button('test',t('test'),!up)+(pyraminx?'':'<p class="gameNote">'+esc(t('testSays'))+'</p>'):'')+
   (big?'':panel('<h2>'+esc(t(pyraminx?'before':'face'))+'</h2><p>'+esc(t(pyraminx?'beforeSays':'faceSays'))+'</p>'))+all.map(step=>'<div class="caseStep"><h2>'+esc(t(step.id))+'</h2><p>'+esc(t(step.id+'Says'))+'</p></div>'+rows(step)).join(''),on})
 }
 // One group of the 3×3's, with each way it can look.
 function group(step,g){
  visit++;board=null;const have=state(),on={back:home},rows=step.list.filter(e=>e.group===g).map(e=>{on['case-'+e.id]=()=>lookAt(e.id);return rowOf(step,e,have)}).join('');
  stage.page({title:t(heading),html:'<div class="caseStep"><h2>'+esc(t(g))+'</h2></div>'+rows,on})
 }
 // Back to the list this one's in.
 const list=e=>{const step=find(e.id).step;return big?group(step,e.group):home()};
 // How to tell it apart. The other languages are in learn-words.js, and one that isn't there is left out.
 const cue=(step,e)=>{
  if(!e.look)return '';
  const english=stage.lang==='en',tell=v=>english?v:root.LearnWords?.find(v,stage.lang==='zh'?'zh-Hans':stage.lang),look=tell(e.look);if(!look)return '';
  const note=(...v)=>{const all=v.map(tell);return all.every(Boolean)?'<p class="gameNote">'+all.map(esc).join(/zh|ja/.test(stage.lang)?'':' ')+'</p>':''};
  return '<p><b>'+esc(look)+'</b></p>'+(step.id==='pll'?english?'<p class="gameNote">Face each side to read it. A <b>bar</b> is three the same, a <b>pair</b> is two the same side by side, and <b>headlights</b> are two corners the same.</p>':note('Face each side to read it.','A bar is three the same, a pair is two the same side by side, and headlights are two corners the same.'):/just (its|their) (left|right)/.test(e.look)?note('Left and right are how you see them when that side faces you.'):'')
 };
 // What it looks like, before any turning.
 function lookAt(id){
  visit++;board=null;const {step,e}=find(id),v=state()[id];
  stage.page({title:name(e),html:panel('<p>'+esc(t('looks'))+'</p><div class="caseLook">'+diagram(step,start(e),t)+'</div>'+cue(step,e))+panel(inParts(e))+button('follow',t('follow'),!v)+button('memory',t('memory'),!!v)+button('all',t('all')),on:{back:()=>list(e),follow:()=>play(id,true),memory:()=>play(id,false),all:()=>list(e)}})
 }
 // On the cube. Following, each turn has to be the next one. From memory, anything that gets it there is right. `lead` is for one that's been turned round.
 function play(id,guided,{lead=null,test=!!lead}={}){
  const mine=++visit,{step,e}=find(id),from=lead?replay(start(e),[lead]):start(e),path=[from];for(const m of e.moves)path.push(replay(path.at(-1),[m]));
  let at=0,peeked=guided,wrong=false,ended=false;const here=()=>mine===visit&&!!board,part=m=>m[1]==='2'?[replay(path[at],[m[0]]),replay(path[at],[m[0]+"'"])]:[];
  const strip=()=>inParts(e,at);
  // For a hint: all its turns from where it starts, with the one that lines up the top first if it's been turned. Once there's been one it isn't from memory.
  const line=[...lead?[other(lead)]:[],...e.moves],spots=[from];for(const m of line)spots.push(replay(spots.at(-1),[m]));let hinted=false;
  const nextTurn=()=>{if(!here()||ended)return null;const cube=big?heldUp(b.cube):b.cube,k=spots.lastIndexOf(cube);if(k>=0&&k<line.length)return {move:line[k],...test&&!hinted?{say:name(e)}:{}};
   // Half way through a half turn.
   const j=line.findIndex((m,i)=>m[1]==='2'&&[m[0],m[0]+"'"].some(q=>replay(spots[i],[q])===cube));if(j<0)return {undo:true};const q=[line[j][0],line[j][0]+"'"].find(q=>replay(cube,[q])===spots[j+1]);return {move:q}};
  const head=()=>peeked?panel('<div class="caseSay" role="status">'+esc(wrong?t('wrong',shown(e.moves[at])):t('say',shown(e.moves[at])))+'</div>'+strip()):panel('<div class="caseSay" role="status">'+esc(t(test?'which':step.flat?'recallTop':'recall'))+(lead?'<small>'+esc(t('turnFirst'))+'</small>':'')+'</div>');
  const foot=()=>(peeked?'':button('show',t('show')))+button('restart',t('restart'));
  const begin=()=>play(id,guided,{lead,test}),b=board=stage.board({title:test?t('test'):name(e),cube:from,head:head(),foot:foot(),...pyraminx?{}:{next:nextTurn,hint(){hinted=true}},on:{back:()=>test?home():lookAt(id),restart:begin,
    // Shown the turns, they start again from the beginning with them, and it's no longer from memory.
    show:()=>{play(id,true)}},
   turned({cube}){
    if(!here()||ended)return;if(big)cube=heldUp(cube);
    if(step.goal(cube)&&(!peeked||cube===path.at(-1))){ended=true;b.lock(true);const clean=!peeked&&!hinted,was=state()[id],next=keep(id,clean);return setTimeout(()=>{if(mine===visit)right(id,clean,was,next,test)},stage.reducedMotion?300:900)}
    if(!peeked)return;
    const k=path.lastIndexOf(cube);if(k>=0&&k<e.moves.length&&k<=at+1){at=k;wrong=false}else if(part(e.moves[at]).includes(cube)){wrong=false}else if(!wrong){wrong=true;stage.missSound?.()}
    b.head(head())}})
 }
 function right(id,clean,was,now,mixing){
  visit++;board=null;const {e}=find(id),up=upNext(id);
  stage.page({title:name(e),html:'<div class="panel gameWon"><h2>'+esc(t('done'))+'</h2><p><b>'+esc(name(e))+'</b></p><p>'+esc(t(!clean?'doneFollow':was?.s>1&&now.s>was.s?'doneAgain':'doneMemory'))+'</p></div>'+warn()+(mixing?button('mixed',t('another'),true):!clean?button('memory',t('memory'),true):up?button('up',t('next',name(up)),true):button('mixed',t('test'),true))+button('all',t('all')),on:{back:()=>list(e),all:()=>list(e),memory:()=>play(id,false),up:()=>lookAt(up.id),mixed}})
 }
 // One they know, turned any way round, so that they have to see which it is.
 let last='';
 function mixed(){const have=state(),list=all.flatMap(v=>v.list).filter(e=>have[e.id]?.s>1),pool=list.length>1?list.filter(e=>e.id!==last):list;if(!pool.length)return home();const e=pool[Math.floor(Math.random()*pool.length)];last=e.id;play(e.id,false,pyraminx?{test:true}:{lead:['U',"U'",'U2'][Math.floor(Math.random()*3)]})}
 home();return {leave(){visit++;board=null},save(){}}
}
root.CubeGames?.add({id:'cases',puzzles:['3x3','2x2','pyraminx'],tint:{page:'#e6f7f2',tile:'#c5ece1',strong:'#7fd3bd'},open,join});
root.CubeCases=Object.freeze({pyra,read,join,after,due,today,words,steps,stepsBig,named,base,baseBig});
})(globalThis);

// Rate me for the 2×2 and the Pyraminx: a few of them part done, no clock, to find how far someone can get. The 3×3's is in quest.js, and how the next
// one is chosen is the same for all three: CubeLearn.rating and rate, in learn.js.
// Nothing here says how to do it, and any way counts. Each puzzle has three steps, and a step starts with the ones before it done.
(root=>{
'use strict';
const words={title:'Rate me|Graddia fi|Evalúame|给我评级|レベルチェック',
 intro:'No clock. Just a few puzzles.|Dim cloc. Dim ond ychydig o bosau.|Sin reloj. Solo unos pocos puzles.|不计时，只有几个小题目。|時間は計らないよ。いくつか試すだけ。',
 ask:'What can you do on a real one? A rough guess is fine.|Beth alli di ei wneud ar un go iawn? Mae dyfalu’n iawn.|¿Qué sabes hacer con uno real? Vale una idea aproximada.|你在实物上能做到哪一步？大概猜一下就好。|本物ではどこまでできる？だいたいでいいよ。',
 guess2:'I can solve it|Galla i ei ddatrys|Sé resolverlo|我能还原它|全部そろえられる',guess1:'I can do one layer|Galla i wneud un haen|Sé hacer una capa|我能完成一层|1段そろえられる',guess0:'I can make a start|Galla i wneud dechrau|Sé empezar|我会开个头|はじめだけできる',never:'I’ve never solved one|Dydw i erioed wedi datrys un|Nunca he resuelto uno|我从没还原过|そろえたことがない',
 carry:'Carry on where I was|Cario ymlaen o’r lle roeddwn i|Seguir donde estaba|从上次的地方继续|前の続きから',last:'Last time|Y tro diwethaf|La última vez|上次|前回',
 twoStep0:'Make one layer|Gwna un haen|Haz una capa|完成一层|1段そろえよう',twoHow0:'Any colour, any way you like. Where the sides meet that layer, each side should match too.|Unrhyw liw, unrhyw ffordd. Dylai pob ochr o gwmpas yr haen gyfateb hefyd.|Del color y de la forma que quieras. Alrededor de la capa, cada lado también debe coincidir.|任意颜色，任意方法。这一层四周的每一侧颜色也要一致。|どの色でも、どんな方法でもいいよ。その段のまわりも、面ごとに色をそろえよう。',
 twoStep1:'Put the last four corners in their places|Rho’r pedair cornel olaf yn eu lle|Pon las cuatro últimas esquinas en su sitio|把最后四个角放到正确位置|残り4つのコーナーを正しい場所へ',twoHow1:'Put each one between its own colours, and keep the layer whole. Twisted is fine.|Rho bob un rhwng ei lliwiau ei hun, a chadw’r haen yn gyfan. Mae wedi’i throelli’n iawn.|Pon cada una entre sus colores y conserva la capa. Pueden quedar giradas.|把每个角放在自己的颜色之间，并保持那一层完整。方向不对也没关系。|それぞれを自分の色の間に入れよう。できた段はくずさないで。ねじれていてもいいよ。',
 twoStep2:'Solve it|Datrysa fe|Resuélvelo|还原它|完成させよう',twoHow2:'Every corner is in its place. Only some are twisted.|Mae pob cornel yn ei lle. Dim ond rhai sydd wedi’u troelli.|Todas las esquinas están en su sitio. Solo algunas están giradas.|每个角都在正确位置，只是有些方向不对。|コーナーは全部正しい場所にある。いくつかねじれているだけ。',
 pyrStep0:'Match the points and centres|Cyfateba’r pwyntiau a’r canolau|Haz coincidir puntas y centros|对齐尖角和中心块|角とセンターをそろえよう',pyrHow0:'Give each side its own colour, except for the edges.|Rho ei lliw ei hun i bob ochr, heblaw am yr ymylon.|Da a cada lado su propio color, salvo las aristas.|让每一面都有自己的颜色，棱块除外。|エッジ以外を、面ごとに同じ色にしよう。',
 pyrStep1:'Make one layer|Gwna un haen|Haz una capa|完成一层|1段そろえよう',pyrHow1:'Any side can be the bottom. The bottom row of the sides round it should match too.|Gall unrhyw ochr fod yn waelod. Dylai rhes waelod yr ochrau o’i chwmpas gyfateb hefyd.|Cualquier lado puede ser la base. La fila de abajo de los otros lados también debe coincidir.|任何一面都可以作底面。四周各面的最下面一行也要一致。|どの面が底でもいいよ。まわりの面のいちばん下の列もそろえよう。',
 pyrStep2:'Solve it|Datrysa fe|Resuélvelo|还原它|完成させよう',pyrHow2:'The bottom layer is done. Only the last three edges are left.|Mae’r haen waelod wedi’i gorffen. Dim ond y tair ymyl olaf sydd ar ôl.|La capa inferior está lista. Solo faltan las tres últimas aristas.|底层已完成，只剩最后三条棱。|下の段はできている。残りは最後の3つのエッジだけ。',
 free:'Take as long as you like. Undo is free.|Cymera faint fynni di o amser. Mae dadwneud am ddim.|Tómate el tiempo que quieras. Deshacer es gratis.|慢慢来，撤销不影响结果。|ゆっくりでいいよ。元に戻しても大丈夫。',
 another:'Try another|Rhoi cynnig ar un arall|Probar otro|换一个|別のにする',real:'I can do it on a real one|Galla i ei wneud ar un go iawn|Sé hacerlo con uno real|我在实物上会做|本物ならできる',no:'I don’t know how|Dydw i ddim yn gwybod sut|No sé cómo|我不会|やり方がわからない',
 yes:'That’s it!|Dyna fe!|¡Eso es!|就是这样！|できた！',next:'Next|Nesaf|Siguiente|下一个|次へ',step:'Step {0} of 3|Cam {0} o 3|Paso {0} de 3|第 {0} 步，共 3 步|{0}/3',
 got0:'Let’s start at the beginning|Gad i ni ddechrau o’r dechrau|Empecemos desde el principio|从头开始吧|はじめから始めよう',got1:'You can make a start|Galli di wneud dechrau|Sabes empezar|你已经会开头了|はじめの部分はできる',two1:'You can make a layer|Galli di wneud haen|Sabes hacer una capa|你会完成一层|1段そろえられる',two2:'You can put every corner in its place|Galli di roi pob cornel yn ei lle|Sabes poner cada esquina en su sitio|你能把每个角放到正确位置|コーナーを全部正しい場所に入れられる',pyr2:'You can make a layer|Galli di wneud haen|Sabes hacer una capa|你会完成一层|1段そろえられる',got3:'You can solve it!|Galli di ei ddatrys!|¡Sabes resolverlo!|你会还原它！|完成させられる！',
 word:'I’ve taken your word for what you can do on a real one.|Rwyf wedi derbyn dy air am yr hyn y galli di ei wneud ar un go iawn.|Me fío de lo que dices que sabes hacer con uno real.|实物上会做的部分，我相信你说的。|本物でできることは、あなたの言うとおりにしたよ。',
 then:'Next to learn: {0}.|Nesaf i’w ddysgu: {0}.|Lo siguiente que aprender: {0}.|接下来学习：{0}。|次に学ぶこと：{0}。',mine:'Learn can take you through it on your own one, a few turns at a time.|Gall Dysgu dy dywys drwyddo ar dy un di, ychydig o droeon ar y tro.|Aprender puede guiarte con el tuyo, unos pocos giros cada vez.|“学习”可以用你自己的一步步带你完成。|「まなぶ」では、自分のを使って少しずつ進められるよ。',
 all:'You know every step. Try one against the clock.|Rwyt ti’n gwybod pob cam. Rho gynnig ar un yn erbyn y cloc.|Conoces todos los pasos. Prueba uno contra el reloj.|每一步你都会了。试试计时还原吧。|全部のステップができる。今度はタイムに挑戦しよう。',
 learn:'Learn|Dysgu|Aprender|学习|まなぶ',solve:'Solve one|Datrys un|Resolver uno|还原一个|1つ解く',again:'Rate me again|Graddia fi eto|Evalúame otra vez|重新评级|もう一度チェック',storage:'This couldn’t be saved on this device.|Doedd dim modd cadw hyn ar y ddyfais hon.|No se pudo guardar en este dispositivo.|无法保存到此设备。|この端末に保存できませんでした。'};
const languages=['en','cy','es','zh','ja'],esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';');
// What's kept is only how far they got, and when. The latest answer stands, as on the 3×3. If two were saved at the same moment, any fixed choice will do.
function read(v){return v&&v.version===1&&[0,1,2,3].includes(v.reached)&&Number.isSafeInteger(v.at)&&v.at>0?{version:1,reached:v.reached,at:v.at}:null}
function join(a,b){a=read(a);b=read(b);return !a||!b?a||b:b.at>a.at||b.at===a.at&&b.reached>a.reached?b:a}
const pick=list=>list[Math.floor(Math.random()*list.length)];
// The 2×2, as 24 letters in the order U R F D L B. Each corner is its three stickers, with the side it's on for each.
const corners=[['URF',[3,4,9]],['URB',[1,5,20]],['ULF',[2,17,8]],['ULB',[0,16,21]],['DRF',[13,6,11]],['DRB',[15,7,22]],['DLF',[12,19,10]],['DLB',[14,18,23]]],across={U:'D',D:'U',R:'L',L:'R',F:'B',B:'F'};
// The layer on this side: one colour, and a colour each for the sides round it. Returns those, or null.
function layerOn(cube,side){
 const seen={};for(const [where,ids] of corners)if(where.includes(side))for(let i=0;i<3;i++){const c=cube[ids[i]];if((seen[where[i]]??=c)!==c)return null}
 return seen
}
const layers=cube=>[...'URFDLB'].flatMap(side=>{const seen=layerOn(cube,side);return seen?[[side,seen]]:[]});
// The other four are in their places when each has the colours of the sides it's between, whichever way it's twisted.
const placed=cube=>layers(cube).some(([side,seen])=>corners.every(([where,ids])=>where.includes(side)||(got=>[...where].every(s=>s===across[side]||got.includes(seen[s])))(ids.map(i=>cube[i]))));
const two=rules=>{
 const keep=["R U R' U R U2 R'","L' U' L U' L' U2 L","U R U' L' U R' U' L","R U R' U' R' F R2 U' R' U' R U R' F'"].map(s=>s.split(' ')),top=['U',"U'",'U2'];
 const under=rules.replay(rules.solved,['R2','L2']),last=()=>{let c=under;for(let n=0;n<8;n++)c=rules.replay(c,[...pick(keep),pick(top)]);return c};
 const until=(make,ok)=>{let c;do c=make();while(!ok(c));return c};
 return {name:'two',steps:3,passed:(i,c)=>[()=>layers(c).length>0,()=>placed(c)||rules.done(c),()=>rules.done(c)][i](),
  // Turning only the top mustn't be enough, so the corners have to be wrong whichever way it's turned.
  fresh:i=>i===0?until(()=>rules.replay(rules.solved,root.SolveACube.puzzles['2x2'].mix()),c=>!layers(c).length):i===1?until(last,c=>[[],...top.map(m=>[m])].every(m=>!placed(rules.replay(c,m)))):until(last,c=>placed(c)&&!rules.done(c))}
};
const pyraminx=(rules,P)=>{
 const part=c=>root.PyraminxLessons.advise(P,c).part,layer=c=>[0,1,2,3].some(f=>{const e=P.edgeLesson(c,f);return e.ok&&(e.solved||e.stage==='last-edges')});
 const until=(make,ok)=>{let c;do c=make();while(!ok(c));return c},upTo=n=>()=>{let c=rules.replay(rules.solved,root.SolveACube.puzzles.pyraminx.mix());for(let a;(a=root.PyraminxLessons.advise(P,c)).part<n;)c=rules.replay(c,a.moves);return c};
 return {name:'pyr',steps:3,passed:(i,c)=>[()=>part(c)>1,()=>layer(c),()=>rules.done(c)][i](),fresh:i=>i===0?until(upTo(0),c=>part(c)<2):i===1?until(upTo(2),c=>!layer(c)):until(upTo(3),c=>!rules.done(c))}
};
// Which one they're on. It isn't saved, so closing the app starts again, as on the 3×3.
const going={};
root.CubeGames?.add({id:'rateMe',puzzles:['2x2','pyraminx'],tint:{page:'#e6f7f2',tile:'#c5ece1',strong:'#7fd3bd'},join,open(stage){
 const {rules,puzzle}=stage,t=(k,...a)=>words[k].split('|')[Math.max(0,languages.indexOf(stage.lang))].replace(/\{(\d)\}/g,(_,i)=>a[i]);
 const button=(id,label,main)=>'<button type="button" class="'+(main?'pill':'button')+'" data-act="'+id+'">'+esc(label)+'</button>',panel=html=>'<div class="panel">'+html+'</div>';
 let kind=null,board=null,left=false,full=false;const name=puzzle==='2x2'?'two':'pyr',Rate=root.CubeLearn;
 const heading=n=>t(n===0?'got0':n===3?'got3':name==='pyr'?n===1?'got1':'pyr2':'two'+n),doing=i=>t(name+'Step'+i);
 const list=(reached,now)=>'<ol class="panel pyrParts">'+[0,1,2].map(i=>'<li class="'+(i<reached?'past':i===now?'now':'')+'"><b>'+(i<reached?'✓ ':'')+esc(doing(i))+'</b></li>').join('')+'</ol>';
 function choose(){
  board=null;const had=read(stage.load());
  stage.page({title:t('title')+' · '+(puzzle==='2x2'?'2×2':'Pyraminx'),html:panel('<h2>'+esc(t('ask'))+'</h2><p>'+esc(t('intro'))+'</p>')+(going[puzzle]?button('carry',t('carry'),true):'')+['guess2','guess1',...name==='pyr'?['guess0']:[],'never'].map(k=>button(k,t(k))).join('')+(had?panel('<p><b>'+esc(t('last'))+':</b> '+esc(heading(had.reached))+'</p>'):''),
   on:{back:()=>stage.leave(),carry:()=>test(),guess2:()=>start(2),guess1:()=>start(name==='pyr'?1:0),guess0:()=>start(0),never:()=>over({reached:0,real:[]})}})
 }
 // They start with what they say they can do. On the 2×2 a layer is the first step, and on the Pyraminx it's the second.
 const start=at=>{going[puzzle]={r:Rate.rating(at,3),cube:kind.fresh(at),turns:[]};test()};
 function test(){
  const g=going[puzzle],i=g.r.at,now=()=>rules.replay(g.cube,g.turns.flatMap(v=>v.turns));
  const head='<div class="panel rateAsk"><small>'+esc(t('step',i+1))+'</small><h2>'+esc(doing(i))+'</h2><p>'+esc(t(name+'How'+i))+'</p></div>',foot='<p class="gameNote">'+esc(t('free'))+'</p>'+button('another',t('another'))+button('real',t('real'))+button('no',t('no'));
  const b=board=stage.board({title:t('title'),cube:now(),undoHistory:g.turns.map(v=>({turns:v.turns.slice(),cost:v.cost})),head,foot,on:{back:choose,another:()=>on('another'),real:()=>on('real'),no:()=>on('no')},
   turned({turns,cost,undo}){
    if(!turns.length||board!==b)return;if(undo)g.turns.pop();else g.turns.push({turns,cost});
    // Done, so it can't be lost: going on is all that's left.
    if(!kind.passed(i,now()))return;board=null;on('did',true);b.lock(true);b.foot('<div class="panel gameWon" role="status"><h2>✓ '+esc(t('yes'))+'</h2></div>'+button('next',t('next'),true));stage.on({back:choose,next:()=>{const r=g.r;r.place===undefined?test():over(r)}})
   }})
  function on(how,wait){
   g.r=Rate.rate(g.r,how);g.turns=[];if(g.r.place===undefined){g.cube=kind.fresh(g.r.at);if(!wait)test()}else{delete going[puzzle];keep(g.r.reached);if(!wait)over(g.r)}
  }
 }
 const keep=reached=>{full=stage.save(join(stage.load(),{version:1,reached,at:Math.max(Date.now(),(read(stage.load())?.at||0)+1)}))===false};
 function over(r){
  board=null;if(!r.got){delete going[puzzle];keep(0)}const n=r.reached,done=n===3;
  stage.page({title:t('title'),html:panel('<h2>'+esc(heading(n))+'</h2><p>'+esc(done?t('all'):t('then',doing(n))+' '+t('mine'))+'</p>'+(r.real.some((v,i)=>v&&i<n)?'<p>'+esc(t('word'))+'</p>':''))+list(n,n)+(full?panel(esc(t('storage'))):'')+button('go',t(done?'solve':'learn'),true)+button('again',t('again')),
   on:{back:()=>stage.leave(),go:()=>stage.to(done?'solveACube':'learn'),again:choose}})
 }
 stage.page({title:t('title'),html:panel('<p role="status">…</p>'),on:{back:()=>{left=true;stage.leave()}}});
 Promise.resolve(puzzle==='2x2'?two(rules):root.PyraminxLessons.load().then(P=>pyraminx(rules,P))).then(k=>{if(left)return;kind=k;choose()},e=>{console.error(e);if(!left)stage.leave()});
 return {leave(){left=true}}
}});
// `going` says which puzzle they're on, for tests.
root.RateMe=Object.freeze({words,read,join,two,pyraminx,going:puzzle=>going[puzzle]});
})(globalThis);

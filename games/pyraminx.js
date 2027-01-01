// Solve for the Pyraminx: enter your own, or mix one up on the screen. The puzzle, the board and the exact solver are in pyraminx/.
(root=>{
'use strict';
const languages=['en','cy','es','zh','ja'];
const words={
 title:'Pyraminx|Pyraminx|Pyraminx|金字塔魔方|ピラミンクス',
 intro:'Show me your Pyraminx and I’ll find the fewest turns that solve it.|Dangosa dy Pyraminx i mi, a bydda i’n dod o hyd i’r nifer lleiaf o droadau i’w ddatrys.|Enséñame tu Pyraminx y buscaré la solución con menos giros.|输入你的金字塔魔方，我来寻找最少步数的解法。|ピラミンクスの色を教えて。いちばん少ない手数で解くよ。',
 scan:'Scan my Pyraminx|Sganio fy Mhyraminx|Escanear mi Pyraminx|扫描我的金字塔魔方|自分のピラミンクスをスキャン',
 scanLoading:'Getting the camera ready…|Wrthi’n paratoi’r camera…|Preparando la cámara…|正在准备相机…|カメラを準備中…',
 scanUnavailable:'Scanning is unavailable. You can enter the colours by hand.|Sganio ddim ar gael. Gelli roi’r lliwiau â llaw.|No se puede escanear. Puedes introducir los colores a mano.|扫描不可用。你可以手动输入颜色。|スキャンできません。色を手動で入力できます。',
 enter:'Enter my colours|Rhoi fy lliwiau|Introducir mis colores|输入我的颜色|色を入力',carryEnter:'Carry on with my colours|Dal ati â’m lliwiau|Seguir con mis colores|继续输入颜色|色の入力を続ける',
 mix:'Mix one up for me|Cymysga un i mi|Mezcla uno para mí|帮我打乱一个|1つまぜてもらう',carryMix:'Carry on solving|Dal ati i ddatrys|Seguir resolviendo|继续还原|続きから解く',
 side:'Side {0} of 4|Ochr {0} o 4|Lado {0} de 4|第 {0} 面，共 4 面|{0}/4 面',
 hold0:'Hold it with a point at the top and a side facing you. Copy that side.|Dalia fe gyda phwynt ar y brig ac ochr yn dy wynebu. Copïa’r ochr honno.|Sujétalo con una punta arriba y un lado hacia ti. Copia ese lado.|让一个尖角朝上，一面朝向你。照着这一面填色。|とがった角を上、1つの面を手前にして持ち、その面を写そう。',
 hold1:'Keep that point at the top. Turn it to the left, so the next side faces you.|Cadwa’r pwynt hwnnw ar y brig. Tro fe i’r chwith, fel bod yr ochr nesaf yn dy wynebu.|Mantén esa punta arriba. Gíralo a la izquierda para ver el siguiente lado.|保持尖角朝上，把它向左转，让下一面朝向你。|同じ角を上にしたまま左へ回し、次の面を手前に。',
 hold2:'And once more to the left. This is the last of the three.|Ac unwaith eto i’r chwith. Dyma’r olaf o’r tair.|Y una vez más a la izquierda. Es el último de los tres.|再向左转一次。这是三面中的最后一面。|もう一度左へ。3つのうち最後の面だよ。',
 hold3:'Turn it left again, back to the first side. Now tip the top away from you to see underneath.|Tro fe i’r chwith eto, yn ôl i’r ochr gyntaf. Nawr gwthia’r brig oddi wrthyt i weld oddi tano.|Gíralo otra vez a la izquierda, al primer lado. Ahora inclina la punta hacia atrás para ver la base.|再向左转，回到第一面。然后把顶部向后推倒，看到底面。|もう一度左へ回して最初の面に戻す。次に、上の角を奥へ倒して底の面を見よう。',
 next:'Next side|Ochr nesaf|Siguiente lado|下一面|次の面',prev:'Go back a side|Yn ôl un ochr|Lado anterior|上一面|前の面',find:'Solve it|Datrysa fe|Resuélvelo|开始求解|解く',clear:'Start this side again|Dechrau’r ochr hon eto|Empezar este lado de nuevo|重填这一面|この面をやり直す',
 sticker:'Sticker {0}: {1}|Sticer {0}: {1}|Pegatina {0}: {1}|贴纸 {0}：{1}|ステッカー {0}：{1}',blank:'blank|gwag|vacía|空白|空白',
 Y:'yellow|melyn|amarillo|黄色|黄',B:'blue|glas|azul|蓝色|青',R:'red|coch|rojo|红色|赤',G:'green|gwyrdd|verde|绿色|緑',
 tooMany:'There should be nine of each colour. You have {0}.|Dylai fod naw o bob lliw. Mae gen ti {0}.|Debe haber nueve de cada color. Tienes {0}.|每种颜色应有九个。现在有：{0}。|各色9枚ずつのはず。今は{0}。',
 tip:'One of the four points doesn’t match the piece it sits on. Check the colours there.|Dyw un o’r pedwar pwynt ddim yn cyfateb i’r darn oddi tano. Gwiria’r lliwiau yno.|Una de las cuatro puntas no coincide con la pieza de debajo. Revisa esos colores.|有一个尖角与它下面的块不匹配，请检查那里的颜色。|4つの角のどれかが、下のピースと合っていないよ。色を確かめてね。',
 cannot:'No Pyraminx can look like this, so a colour or two must be wrong. Check each side again.|All dim un Pyraminx edrych fel hyn, felly mae lliw neu ddau’n anghywir. Gwiria bob ochr eto.|Ningún Pyraminx puede quedar así: algún color está mal. Revisa cada lado.|金字塔魔方不可能是这样，一定有颜色填错了。请再检查每一面。|この色の並びはありえないよ。どこか色が違うはず。もう一度確かめてね。',
 already:'It’s already solved.|Mae wedi’i ddatrys yn barod.|Ya está resuelto.|它已经还原了。|もう完成しているよ。',
 working:'Working it out…|Wrthi’n cyfrifo…|Calculando…|正在计算…|計算中…',failed:'That didn’t work. Try again.|Weithiodd hynny ddim. Rho gynnig arall arni.|No ha funcionado. Inténtalo de nuevo.|没有成功，请再试一次。|うまくいかなかったよ。もう一度試してね。',again:'Try again|Rho gynnig arall arni|Intentar de nuevo|再试一次|もう一度',
 turns:'Turns|Troadau|Giros|步数|手数',time:'Time|Amser|Tiempo|时间|時間',fewest:'The fewest possible|Y lleiaf posibl|Los mínimos posibles|最少步数|最少手数',
 holdIt:'Hold yours just like this.|Dalia dy un di yn union fel hyn.|Sujeta el tuyo exactamente así.|像图中这样拿着你的魔方。|自分のも、この向きで持とう。',
 layer:'layer|haen|capa|层|段',point:'point|pwynt|punta|尖角|角',
 U:'top|uchaf|superior|顶部|上',L:'left|chwith|izquierda|左侧|左',Rr:'right|dde|derecha|右侧|右',Bb:'back|cefn|trasera|后面|奥',
 sayLayer:'Turn the {0} layer {1}|Tro’r haen {0} {1}|Gira la capa {0} {1}|{1}转动{0}层|{0}の段を{1}に回す',sayPoint:'Turn just the {0} point {1}|Tro’r pwynt {0} yn unig {1}|Gira solo la punta {0} {1}|只{1}转动{0}尖角|{0}の角だけを{1}に回す',
 cw:'clockwise|yn glocwedd|en sentido horario|顺时针|時計回り',ccw:'anticlockwise|yn wrthglocwedd|en sentido antihorario|逆时针|反時計回り',look:'Clockwise as you look at that point.|Clocwedd wrth i ti edrych ar y pwynt hwnnw.|En sentido horario mirando hacia esa punta.|顺时针是指正对那个尖角看。|時計回りは、その角を正面から見たとき。',
 back:'Go back one|Yn ôl un|Un paso atrás|后退一步|1つ戻る',step:'Next turn|Tro nesaf|Siguiente giro|下一步|次の手',play:'Play|Chwarae|Reproducir|播放|再生',pause:'Pause|Oedi|Pausar|暂停|一時停止',
 done:'Solved!|Wedi’i ddatrys!|¡Resuelto!|已还原！|完成！',another:'Another one|Un arall|Otro|再来一个|もう1つ',other:'Solve another|Datrys un arall|Resolver otro|再解一个|別のを解く',
 answer:'Show me the answer|Dangosa’r ateb|Muéstrame la solución|显示解法|答えを見る',undo:'Undo|Dadwneud|Deshacer|撤销|元に戻す',swipe:'Swipe a layer or a point to turn it. Drag beside it to look round the back.|Swipia haen neu bwynt i’w droi. Llusga wrth ei ochr i weld y cefn.|Desliza una capa o una punta para girarla. Arrastra a un lado para ver detrás.|滑动一层或尖角来转动。拖动旁边可查看背面。|段や角をスワイプで回す。横をドラッグすると裏側が見えるよ。',
 keep:'Save to My Scrambles|Cadw yn Fy mhosau|Guardar en Mis mezclas|保存到“我的打乱”|スクランブルに保存',kept:'✓ Saved in My Scrambles|✓ Wedi’i gadw yn Fy mhosau|✓ Guardado en Mis mezclas|✓ 已保存到“我的打乱”|✓ スクランブルに保存しました',notKept:'Couldn’t save. Try again.|Methu cadw. Rho gynnig arall.|No se pudo guardar. Inténtalo de nuevo.|无法保存。请重试。|保存できませんでした。もう一度試してください。',

 learnTitle:'Learn|Dysgu|Aprender|学习|まなぶ',learnIntro:'Solve your own Pyraminx in four parts. I’ll show you a few turns at a time.|Datrysa dy Pyraminx dy hun mewn pedair rhan. Byddaf yn dangos ychydig o droeon ar y tro.|Resuelve tu propio Pyraminx en cuatro partes. Te enseñaré unos pocos giros cada vez.|分四个部分还原你自己的金字塔魔方。我每次教你几步。|自分のピラミンクスを4つに分けて完成させよう。少しずつ教えるよ。',
 learnEnter:'Put mine in|Rhoi fy un i i mewn|Introducir el mío|输入我的|自分のを入力',learnMix:'Use one on screen|Defnyddio un ar y sgrin|Usar uno en pantalla|使用屏幕上的|画面のものを使う',learnCarry:'Carry on|Cario ymlaen|Continuar|继续|続ける',
 part:'Part {0} of 4|Rhan {0} o 4|Parte {0} de 4|第 {0} 部分，共 4 部分|{0}/4',stage0:'Points|Pwyntiau|Puntas|尖角|角',stage1:'Centres|Canolau|Centros|中心块|センター',stage2:'Bottom layer|Haen waelod|Capa inferior|底层|下の段',stage3:'Last edges|Ymylon olaf|Últimas aristas|最后的棱块|最後のエッジ',
 aim:'This is what you’re aiming for.|Dyma beth rwyt ti’n anelu ato.|Este es tu objetivo.|这就是目标。|これが目標だよ。',
 aim0:'Every point matches the piece it sits on.|Mae pob pwynt yn cyfateb i’r darn oddi tano.|Cada punta coincide con la pieza que tiene debajo.|每个尖角都与它下面的块颜色一致。|どの角も、下のピースと色が合っている。',
 aim1:'The corners have turned so that each side has its own colour.|Mae’r corneli wedi troi fel bod gan bob ochr ei lliw ei hun.|Las esquinas han girado y cada lado tiene su color.|转动四个角后，每一面都有自己的颜色。|4つのコーナーが回って、面ごとに色がそろっている。',
 aim2:'The bottom is finished, and so is the bottom row of every side.|Mae’r gwaelod wedi’i orffen, a rhes waelod pob ochr hefyd.|La base está terminada, y también la fila de abajo de cada lado.|底面已完成，每一面的最下面一行也完成了。|底の面と、どの面のいちばん下の列も完成している。',
 aim3:'Only the three edges round the top are left. Then it’s solved.|Dim ond y tair ymyl o gwmpas y brig sydd ar ôl. Yna mae wedi’i ddatrys.|Solo quedan las tres aristas de arriba. Después estará resuelto.|只剩顶部周围的三条棱。完成后就还原了。|残りは上のまわりの3つのエッジだけ。そろえば完成。',
 letsGo:'Let’s go|Amdani|Vamos|开始吧|はじめよう',partDone:'{0}: done|{0}: wedi gorffen|{0}: listo|{0}：完成|{0}：できた',nextTurn:'Next turn|Tro nesaf|Siguiente giro|下一步|次の手',
 whyPoint:'The two stars belong together. Turn just the point until they meet.|Mae’r ddwy seren yn perthyn i’w gilydd. Tro’r pwynt yn unig nes iddyn nhw gwrdd.|Las dos estrellas van juntas. Gira solo la punta hasta que se unan.|两颗星应在一起。只转动尖角，让它们相遇。|2つの星は仲間。角だけを回してくっつけよう。',
 whyCentre:'The two stars belong on the same side. Turn that corner to bring them together.|Mae’r ddwy seren yn perthyn ar yr un ochr. Tro’r gornel honno i ddod â nhw at ei gilydd.|Las dos estrellas van en el mismo lado. Gira esa esquina para juntarlas.|两颗星应在同一面。转动那个角，把它们放到一起。|2つの星は同じ面に入る。そのコーナーを回してそろえよう。',
 whyFirst:'None of the corners line up yet. Turn this one first, and the others can follow it.|Does dim un o’r corneli mewn llinell eto. Tro hon yn gyntaf, a gall y lleill ei dilyn.|Ninguna esquina está alineada todavía. Gira esta primero y las demás la seguirán.|四个角都还没有对齐。先转这一个，其他的再跟着它对齐。|まだどのコーナーもそろっていない。まずこれを回して、ほかを合わせていこう。',
 whyInsert:'The edge with the star goes in at the bottom, next to the other star.|Mae’r ymyl â’r seren yn mynd i mewn ar y gwaelod, wrth ymyl y seren arall.|La arista con la estrella entra abajo, junto a la otra estrella.|带星的棱块要放到底层，挨着另一颗星。|星のついたエッジを、もう1つの星のとなり、下の段に入れる。',
 whyPrepare:'The edge with the star isn’t ready to go in yet. These turns get it ready.|Dyw’r ymyl â’r seren ddim yn barod i fynd i mewn eto. Mae’r troeon hyn yn ei pharatoi.|La arista con la estrella aún no puede entrar. Estos giros la preparan.|带星的棱块还不能放进去。这几步先把它准备好。|星のついたエッジは、まだ入れられない。この手順で準備しよう。',
 whyAlign:'One turn of the top lines everything up.|Mae un tro i’r brig yn cael popeth yn ei le.|Un giro de la parte superior lo alinea todo.|转一下顶层就全部对齐了。|上の段を1回回すと、全部そろう。',
 whyCycle:'These turns move the last three edges round.|Mae’r troeon hyn yn symud y tair ymyl olaf o gwmpas.|Estos giros mueven las tres últimas aristas en círculo.|这几步让最后三条棱轮换位置。|この手順で、最後の3つのエッジを入れかえる。',
 whyFlip:'These turns flip two of the last edges over.|Mae’r troeon hyn yn troi dwy o’r ymylon olaf drosodd.|Estos giros dan la vuelta a dos de las últimas aristas.|这几步把最后的两条棱翻过来。|この手順で、最後のエッジのうち2つをひっくり返す。',
 behind:'Can’t see a star? Drag beside the Pyraminx to look round it.|Methu gweld seren? Llusga wrth ymyl y Pyraminx i edrych o’i gwmpas.|¿No ves una estrella? Arrastra junto al Pyraminx para mirar alrededor.|看不到星？在金字塔魔方旁边拖动，查看四周。|星が見えないときは、横をドラッグしてまわりを見よう。',
 wrong:'That’s a different turn. Turn it back.|Tro gwahanol yw hwnna. Tro fe’n ôl.|Ese es otro giro. Deshazlo.|这一步不对，请转回去。|ちがう手だよ。元に戻そう。',turnBack:'Turn it back|Ei droi’n ôl|Deshacer el giro|转回去|元に戻す',fromHere:'Carry on from here|Cario ymlaen o’r fan hon|Seguir desde aquí|从这里继续|ここから続ける',
 differs:'Mine looks different|Mae fy un i’n edrych yn wahanol|El mío se ve distinto|我的不一样|自分のとちがう',differsSay:'That happens to everyone. If you’ve just made a wrong turn, turn it back on yours. If you’re not sure, put yours in again and I’ll start from there.|Mae’n digwydd i bawb. Os wyt ti newydd wneud tro anghywir, tro fe’n ôl ar dy un di. Os nad wyt ti’n siŵr, rho dy un di i mewn eto a byddaf yn dechrau o’r fan honno.|Le pasa a todo el mundo. Si acabas de hacer un giro equivocado, deshazlo en el tuyo. Si no lo sabes, vuelve a introducirlo y empezaré desde ahí.|谁都会遇到。如果刚转错了一步，把你的转回去。如果不确定，就重新输入，我从那里继续。|だれにでもあること。今まちがえただけなら、自分のを元に戻そう。わからなければ、もう一度入力すれば、そこから始めるよ。',matches:'It matches now|Mae’n cyfateb nawr|Ahora coincide|现在一样了|同じになった',again2:'Put mine in again|Rhoi fy un i i mewn eto|Volver a introducirlo|重新输入|もう一度入力',
 elsewhere:'Another window or a backup has put a different one here, so this one isn’t being saved.|Mae ffenestr arall neu gopi wrth gefn wedi rhoi un gwahanol yma, felly dyw hwn ddim yn cael ei gadw.|Otra ventana o una copia de seguridad ha puesto otro aquí, así que este no se está guardando.|另一个窗口或备份在这里放了另一个，所以这一个不会被保存。|別のウィンドウかバックアップで別のものが入ったので、こちらは保存されません。',
 found:'You’ve already started one|Rwyt ti wedi dechrau un yn barod|Ya has empezado uno|你已经开始了一个|もう始めているものがあるよ',
 foundSay:'There’s a lesson here that you haven’t finished. Starting another will replace it.|Mae gwers yma dwyt ti ddim wedi’i gorffen. Bydd dechrau un arall yn cymryd ei lle.|Aquí hay una lección sin terminar. Si empiezas otra, la reemplazará.|这里有一节还没完成的课程。开始新的会取代它。|まだ終わっていないレッスンがあるよ。新しく始めると、入れかわるよ。',
 foundNew:'Start the new one|Dechrau’r un newydd|Empezar el nuevo|开始新的|新しく始める',
 lessonLost:'The lesson saved here was damaged, so it’s been cleared. Everything else is still here.|Roedd y wers a gadwyd yma wedi’i difrodi, felly mae wedi’i chlirio. Mae popeth arall yma o hyd.|La lección guardada aquí estaba dañada y se ha borrado. Todo lo demás sigue aquí.|这里保存的课程已损坏，所以已清除。其他内容都还在。|ここに保存されていたレッスンはこわれていたので消しました。ほかはそのまま残っています。',
 learnt:'You solved it, one part at a time!|Rwyt ti wedi’i ddatrys, un rhan ar y tro!|¡Lo has resuelto, parte a parte!|你一部分一部分地还原了它！|1つずつ進めて、完成できた！',
 storage:'Progress could not be saved on this device.|Nid oedd modd cadw cynnydd ar y ddyfais hon.|No se pudo guardar el progreso en este dispositivo.|无法在此设备上保存进度。|この端末に進行状況を保存できませんでした。'
};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// The sides in the order they're copied: the front, then round to the right twice, then underneath.
const sides=[3,1,2,0],letters='GRBY',blank='?'.repeat(36);
// Point on top and green in front, turned a little so a second side shows.
const view={yaw:-.72,pitch:.25,zoom:1.22,drop:.55};
let files;const load=()=>files??=Promise.all(['model','board','solver','input','playback','early-lesson','edge-lesson'].map(f=>import('../pyraminx/'+f+'.mjs'))).then(a=>Object.assign({},...a),e=>{files=null;throw e});
function read(v){
 const o=v&&typeof v==='object'&&v.version===1?v:{},turns=/^[ULRBulrb]'?$/,list=(a,n)=>Array.isArray(a)&&a.length<=n&&a.every(m=>typeof m==='string'&&turns.test(m))?a:null;
 const out={draft:typeof o.draft==='string'&&/^[YBRG?]{36}$/.test(o.draft)?o.draft:blank,at:[0,1,2,3].includes(o.at)?o.at:0,game:null},mix=list(o.game?.mix,40),done=list(o.game?.turns,5000);
 if(mix?.length&&done)out.game={mix,turns:done,ms:Number.isFinite(o.game.ms)&&o.game.ms>=0?o.game.ms:0,count:Number.isSafeInteger(o.game.count)&&o.game.count>=0?o.game.count:done.length};
 // A lesson that's been started: what they put in, where this part of it began, the turns since, and the last part whose aim they've seen.
 const l=o.lesson,whole=v=>typeof v==='string'&&/^[YBRG]{36}$/.test(v)&&[...letters].every(c=>v.split(c).length===10),since=list(l?.turns,5000);
 if(l&&whole(l.from)&&whole(l.start)&&since)out.lesson={from:l.from,start:l.start,turns:since,own:l.own===true,seen:[0,1,2,3].includes(l.seen)?l.seen:-1};
 return out
}
// Two copies as one, for a backup: this device's and the file's. Either can be missing. What's been started here stays.
function join(mine,theirs){
 const a=read(mine),b=read(theirs),drawn=a.draft!==blank?a:b,out={version:1,draft:drawn.draft,at:drawn.draft===blank?0:drawn.at,game:a.game||b.game},lesson=a.lesson||b.lesson;if(lesson)out.lesson=lesson;
 return lesson||out.game||out.draft!==blank?out:null
}
// What's started, one part at a time, to tell which have changed.
const print=v=>({draft:JSON.stringify([v.draft,v.at]),game:JSON.stringify(v.game||null),lesson:JSON.stringify(v.lesson||null)}),none=print(read(null));
const take=(to,from,part)=>{if(part==='draft'){to.draft=from.draft;to.at=from.at}else if(from[part])to[part]=from[part];else if(part==='game')to.game=null;else delete to.lesson};
// What to write, and which parts of it aren't what's in hand. `mine` is that, `was` how each part stood when it was last read or written here, and `there` what's stored now.
// If it's been changed somewhere else since, by another tab or a backup:
//  - one that hasn't been touched here is left as it's stored. A clock that's run on, or an aim that's been looked at, isn't a change.
//  - the same one carried on here is written, as it's the one in hand, and finishing it clears it.
//  - a different one is never written over or cleared.
// Colours are taken one sticker at a time: only the ones changed here are written, and looking at another side isn't a change to any of them.
const quiet=(part,text)=>{const v=JSON.parse(text);if(v&&part==='game')delete v.ms;if(v&&part==='lesson')delete v.seen;return JSON.stringify(v)};
const which=(part,text)=>{const v=JSON.parse(text);return part==='game'?v?.mix.join(' '):v?.from};
function merge(mine,was,there){
 const now=print(mine),other=print(there),out={version:1,draft:mine.draft,at:mine.at,game:mine.game},apart=[];if(mine.lesson)out.lesson=mine.lesson;
 for(const part in now){
  if(other[part]===was[part]||other[part]===now[part])continue;
  if(part==='draft'){
   const [before]=JSON.parse(was.draft),here=mine.draft!==before;
   if(now.draft===was.draft||here&&mine.draft===blank){take(out,there,part);apart.push(part)}
   else if(!here||there.draft!==blank){out.draft=[...mine.draft].map((c,i)=>c===before[i]?there.draft[i]:c).join('');if(out.draft===blank)out.at=0}
   continue
  }
  const same=which(part,other[part])===which(part,now[part]===none[part]?was[part]:now[part]);
  if(quiet(part,now[part])===quiet(part,was[part])||!same&&other[part]!==none[part]){take(out,there,part);apart.push(part)}
 }
 return {out,apart}
}
// A turn in words: "Turn the top layer clockwise". Every game's buttons use it, as a turn here is a third of the way round and not a quarter.
function sayTurn(m,lang){
 const word=(k,...a)=>words[k].split('|')[Math.max(0,languages.indexOf(lang))].replace(/\{(\d)\}/g,(_,i)=>a[i]),axis=m[0].toUpperCase();
 return word(m[0]===axis?'sayLayer':'sayPoint',word({R:'Rr',B:'Bb'}[axis]||axis),word(m[1]?'ccw':'cw'))
}
// What to teach next. `P` is the puzzle's own files.
// Which part this has got to, and the turns to do next. `stars` are pairs of stickers that belong together: where it is now, and what it has to meet.
function advise(P,cube){
 const e=P.edgeLesson(cube,0);
 if(e.ok){
  if(e.solved)return {part:4,moves:[],stars:[]};
  const n=e.next,why=n.phase==='insert'?'whyInsert':n.phase==='prepare'?'whyPrepare':n.phase==='align-top'?'whyAlign':n.name==='flip'?'whyFlip':'whyCycle';
  return {part:e.stage==='last-edges'?3:2,moves:n.moves,why,stars:why==='whyInsert'||why==='whyPrepare'?n.targets.map(t=>[t.source,t.reference]):[]}
 }
 const l=P.earlyLesson(cube),n=l.next,axis=n.axis,own=P.stickers.filter(s=>s.kind===(l.stage==='tips'?'tip':'centre')&&s.bands['ULRB'.indexOf(axis)]===(l.stage==='tips'?2:1)).map(s=>s.id);
 return {part:l.stage==='tips'?0:1,moves:[n.move],why:l.stage==='tips'?'whyPoint':n.targets.some(t=>t.reference!==null)?'whyCentre':'whyFirst',stars:n.targets.filter(t=>t.reference!==null).map(t=>[own.find(i=>cube[i]===t.colour),t.reference])}
}
// Where the lesson is, from where this part began and the turns since. A turn that isn't the next one has to come back before it goes on.
function place(P,l){
 let cube=l.start,now=advise(P,cube),at=0;const off=[];
 for(const m of l.turns){
  if(off.length||m!==now.moves[at]){if(off.at(-1)===P.inverse(m))off.pop();else off.push(m)}else at++;
  cube=P.turn(cube,m);if(!off.length&&at===now.moves.length){now=advise(P,cube);at=0}
 }
 return {...now,cube,at,off}
}
// What the end of a part looks like, with only what matters in colour.
function aim(P,part,cube){
 if(part===0){for(let a;(a=advise(P,cube)).part===0;)cube=P.apply(cube,a.moves)}else cube=P.inspect(cube).goal;
 return [...cube].map((c,i)=>{const s=P.stickers[i];return s.kind!=='edge'||part===3||part===2&&s.bands[0]===0?c:'?'}).join('')
}
const lessons=Object.freeze({advise,place,aim,load,read,print,merge});
root.CubeGames?.add({id:'pyraminx',tint:{page:'#f3edff',tile:'#e3d8fa',strong:'#cdbbf3'},join,open(stage){
 const t=(k,...a)=>words[k].split('|')[Math.max(0,languages.indexOf(stage.lang))].replace(/\{(\d)\}/g,(_,i)=>a[i]);
 const button=(id,label,main,more='')=>'<button type="button" class="'+(main?'pill':'button')+'" data-act="'+id+'" '+more+'>'+esc(label)+'</button>',panel=html=>'<div class="panel">'+html+'</div>';
 const clock=ms=>Math.floor(ms/60000)+':'+String(Math.floor(ms/1000)%60).padStart(2,'0'),big=(label,value)=>'<div><small>'+esc(label)+'</small><b>'+esc(value)+'</b></div>';
 const $=q=>document.querySelector('#solo .gamePage '+q),paint={'?':'#d3d8df',...stage.paint};
 let P,all=read(stage.load()),scanner=null,worker=null,timer=0,job=0,saved=true,practising=false;
 // `told` is the lesson they know about: the last one a page has shown them, or that they've changed themselves.
 let was=print(all),lost=false,apart=[],elsewhere=false,told=none.lesson;
 const save=()=>{
  if(practising&&all.game)all.game.ms=stage.time.ms;
  const there=read(stage.load()),next=merge(all,was,there),a=print(next.out),b=print(there),now=print(all);
  if(quiet('lesson',now.lesson)!==quiet('lesson',was.lesson))told=quiet('lesson',now.lesson);
  saved=Object.keys(a).every(part=>a[part]===b[part])||stage.save(next.out)!==false;apart=next.apart;elsewhere=apart.some(part=>now[part]!==none[part]&&quiet(part,now[part])!==quiet(part,was[part]));
  if(saved){for(const part in now)if(!apart.includes(part))was[part]=a[part];if(!apart.includes('draft'))all.draft=next.out.draft}
  const box=document.querySelector('#solo [data-warn]'),text=warning();if(box&&box.innerHTML!==text){box.innerHTML=text;box.hidden=!text}
 };
 // What's stored is picked up again before saying what's been started, or starting another. Anything changed here is saved first.
 // A lesson on a Pyraminx that can't exist is let go, and the rest is kept.
 const refresh=()=>{
  save();const there=read(stage.load()),now=print(all),other=print(there);for(const part in now)if(now[part]===was[part]||apart.includes(part)){take(all,there,part);was[part]=other[part]}
  apart=[];elsewhere=false;const l=all.lesson;if(l&&![l.from,l.start].every(c=>P.inspect(c).ok)){delete all.lesson;lost=true;save()}
 };
 const warning=()=>saved&&!elsewhere?'':panel('<p role="status">'+esc(t(saved?'elsewhere':'storage'))+'</p>'),warn=()=>{const text=warning();return '<div data-warn'+(text?'':' hidden')+'>'+text+'</div>'};
 // Stops whatever the last screen left running.
 const stop=()=>{job++;scanner?.close();scanner=null;clearTimeout(timer);timer=0;worker?.terminate();worker=null;if(practising){stage.time.stop();save();practising=false}};
 const board=onTurn=>{const b=P.createBoard($('canvas'),onTurn||(()=>{}),()=>{},{view,palette:paint,label:t('title')});b.setOrbitOnly(!onTurn);return b};
 const say=m=>sayTurn(m,stage.lang);
 const camera=()=>!!root.navigator?.mediaDevices?.getUserMedia;
 // Scans keep their provisional readings in memory only; an existing manual
 // draft or lesson is never replaced by a partial, cancelled or accepted scan.
 async function scan(){
  stop();const mine=job;
  stage.page({title:t('scan'),html:panel('<p role="status">'+esc(t('scanLoading'))+'</p><div class="pyrScanHost"></div>'),on:{back:home}});
  try{
   const module=await import('../pyraminx/scan.mjs');
   if(job!==mine)return;
   const host=$('.pyrScanHost');if(!host)return;
   host.previousElementSibling?.remove();
   scanner=module.mount(host,{language:stage.lang,paint,holds:sides.map((_,i)=>t('hold'+i)),
    onManual:()=>entry(),
    onConfirm:cube=>{if(job!==mine||!P.inspect(cube).ok)return;stage.learn?begin(cube,true,false):answer(cube,home,true,false)}});
  }catch(e){if(job!==mine)return;console.error(e);stage.page({title:t('scan'),html:panel('<p role="alert">'+esc(t('scanUnavailable'))+'</p>')+button('enter',t('enter'),true),on:{back:home,enter:()=>entry()}})}
 }
 function menu(){
  stop();refresh();const g=all.game,begun=all.draft!==blank;
  stage.page({title:t('title'),html:panel('<canvas class="pyrArt" aria-hidden="true"></canvas><p>'+esc(t('intro'))+'</p>')+(camera()?button('scan',t('scan'),true):'')+button('enter',t(begun?'carryEnter':'enter'),!camera())+button('mix',t(g?'carryMix':'mix'))+warn(),
   on:{back:()=>{stop();stage.leave()},scan,enter:()=>entry(),mix:practise}});
  P.drawIllustration($('.pyrArt'),P.turn(P.solved,'u'),view)
 }
 function entry(problem=''){
  stop();refresh();const face=sides[all.at],flat=P.flatFace(face),from=face*9,filled=()=>!all.draft.slice(from,from+9).includes('?');let ink=all.ink||letters[all.at];
  const shape=c=>{const q=P.roundedSticker(c.points.map(([x,y])=>[4+x*200,4+y*173])).map(({from:a,corner,to},i)=>(i?'L':'M')+a.map(v=>v.toFixed(2)).join(' ')+'Q'+corner.map(v=>v.toFixed(2)).join(' ')+' '+to.map(v=>v.toFixed(2)).join(' ')).join('')+'Z';return '<path d="'+q+'" data-s="'+c.id+'" role="button" tabindex="0"/>'};
  stage.page({title:t('title'),html:panel('<h2>'+esc(t('side',all.at+1))+'</h2><div class="pyrDots" aria-hidden="true">'+sides.map((_,i)=>'<i'+(i<=all.at?' class="on"':'')+'></i>').join('')+'</div><p>'+esc(t('hold'+all.at))+'</p>'+
    '<svg class="pyrFace" viewBox="0 0 208 182" role="group" aria-label="'+esc(t('side',all.at+1))+'"><path class="body" d="'+(flat.inverted?'M0 0H208L104 182Z':'M104 0L208 181H0Z')+'"/>'+flat.cells.map(shape).join('')+'</svg>'+
    '<div class="pyrInks">'+[...letters].map(c=>'<button type="button" data-act="ink'+c+'" style="--ink:'+paint[c]+'" aria-label="'+esc(t(c))+'"></button>').join('')+'</div>')+
    (problem?panel('<p role="alert">'+esc(problem)+'</p>'):'')+button('next',t(all.at===3?'find':'next'),true)+(all.at?button('prev',t('prev')):'')+button('clear',t('clear'))+warn(),
   on:{back:home,prev:()=>{all.at--;all.ink=null;entry()},next,clear:()=>{const at=all.at;refresh();all.at=at;all.draft=all.draft.slice(0,from)+'?????????'+all.draft.slice(from+9);save();sync()},...Object.fromEntries([...letters].map(c=>['ink'+c,()=>{all.ink=ink=c;sync()}]))}});
  const net=$('.pyrFace'),cells=[...net.querySelectorAll('[data-s]')];
  function sync(){
   for(const el of cells){const c=all.draft[el.dataset.s];el.style.fill=paint[c];el.setAttribute('aria-label',t('sticker',el.dataset.s%9+1,t(c==='?'?'blank':c)))}
   for(const c of letters)$('[data-act=ink'+c+']').setAttribute('aria-pressed',String(ink===c));$('[data-act=next]').disabled=!filled()
  }
  const put=(id,c=ink)=>{if(all.draft[id]===c)return;all.draft=all.draft.slice(0,id)+c+all.draft.slice(+id+1);save();sync()};
  // Tap or drag to colour. Tapping a sticker that already has the colour clears it.
  let drag=false;
  net.addEventListener('pointerdown',e=>{const s=e.target.dataset.s;if(s===undefined)return;e.preventDefault();drag=true;put(s,all.draft[s]===ink?'?':ink)});
  net.addEventListener('pointermove',e=>{if(drag&&e.buttons){const s=document.elementFromPoint(e.clientX,e.clientY)?.dataset?.s;if(s!==undefined)put(s)}else drag=false});
  net.addEventListener('keydown',e=>{const s=e.target.dataset?.s;if(s!==undefined&&(e.key===' '||e.key==='Enter')){e.preventDefault();put(s,all.draft[s]===ink?'?':ink)}});
  function next(){
   if(!filled())return;if(all.at<3){all.at++;all.ink=null;save();return entry()}
   const wrong=check(all.draft);if(wrong)return entry(wrong);
   const cube=all.draft;all.ink=null;save();if(stage.learn)return begin(cube,true);answer(cube,()=>{refresh();if(all.draft===blank){all={...all,draft:cube,at:3,ink:null};save()}entry()},true)
  }
  sync()
 }
 // Why these colours can't be a real Pyraminx, or ''.
 function check(cube){
  const empty=sides.findIndex(f=>cube.slice(f*9,f*9+9).includes('?'));if(empty>=0){all.at=empty;return t('cannot')}
  const r=P.inspect(cube);if(r.ok)return '';
  const n=[...letters].map(c=>[c,[...cube].filter(x=>x===c).length]);
  return n.some(([,k])=>k!==9)?t('tooMany',n.filter(([,k])=>k!==9).map(([c,k])=>k+' '+t(c)).join(', ')):t(/tip has the wrong/.test(r.reason)?'tip':'cannot')
 }
 // The shortest answer, one turn at a time. `back` is where the back arrow goes. `typed` is for colours they put in themselves:
 // those are kept until their own answer is ready, and no other answer clears them.
 function answer(cube,back,typed=false,clearDraft=typed){
  const ready=()=>{if(clearDraft)all={...all,draft:blank,at:0,ink:null};save()};
  stop();const mine=job;
  const say1=(html,on={})=>stage.page({title:t('title'),html,on:{back,...on}});
  if(P.inspect(cube).canonical===P.solved){ready();return say1(panel('<h2>'+esc(t('done'))+'</h2><p>'+esc(t('already'))+'</p>')+button('enter',t('enter'),true)+button('mix',t(all.game?'carryMix':'mix')),{enter:()=>entry(),mix:practise})}
  say1(panel('<canvas class="pyrBoard" tabindex="0"></canvas>')+panel('<p role="status">'+esc(t('working'))+'</p>'));board().show(cube);
  const fail=()=>{if(job!==mine)return;stop();say1(panel('<p>'+esc(t('failed'))+'</p>')+button('again',t('again'),true),{again:()=>answer(cube,back,typed,clearDraft)})};
  try{
   worker=new Worker(new URL('pyraminx/worker.mjs',document.baseURI),{type:'module'});worker.onerror=worker.onmessageerror=fail;
   worker.onmessage=({data})=>{if(job!==mine||data.kind==='progress')return;if(data.kind!=='answer'||!P.verifyAnswer(cube,data.answer))return fail();worker.terminate();worker=null;ready();show(cube,data.answer.moves,back,typed)};
   worker.postMessage({id:1,state:cube})
  }catch(e){console.error(e);fail()}
 }
 function show(start,moves,back,typed){
  let at=0,state=start,playing=false;const mine=job;
  stage.page({title:t('title'),html:'<div class="panel gameNumbers"><div><small>'+esc(t('fewest'))+'</small><b>'+moves.length+'</b></div></div><div class="panel"><canvas class="pyrBoard" tabindex="0"></canvas></div>'+
    '<div class="panel pyrSay" role="status"></div><ol class="gameTurns">'+moves.map(m=>'<li>'+esc(m)+'</li>').join('')+'</ol><div class="pyrSteps">'+button('prev','‹',false,'aria-label="'+esc(t('back'))+'"')+button('play',t('play'),true)+button('step','›',false,'aria-label="'+esc(t('step'))+'"')+'</div>'+(typed&&stage.shelf&&!stage.shelf.list().some(e=>e.cube===start)?button('keep',t('keep')):'')+button('other',t('other')),
   on:{async keep(b){
     b.disabled=true;let ok=false;try{const mix=await stage.shelf.mixFor(start);stage.shelf.add(start,'',mix);ok=true}catch(e){console.error(e)}
     if(b.isConnected){b.textContent=t(ok?'kept':'notKept');b.disabled=ok}
    },back:()=>{stop();back()},other:menu,prev:()=>{pause();if(at){const m=P.inverse(moves[--at]),was=state;state=P.turn(state,m);b.animate(was,m,state);sync()}},step:()=>{pause();step()},play:()=>{if(playing)return pause(),sync();if(at===moves.length){at=0;state=start;b.show(state)}playing=true;run()}}});
  const b=board(),pause=()=>{playing=false;clearTimeout(timer)};b.show(state);
  function step(){if(at===moves.length)return;const was=state,m=moves[at++];state=P.turn(state,m);b.animate(was,m,state);sync()}
  function run(){if(!playing||job!==mine)return;step();if(at===moves.length){pause();sync()}else timer=setTimeout(run,1100)}
  function sync(){
   const end=at===moves.length;$('.pyrSay').innerHTML=end?'<b>✓ '+esc(t('done'))+'</b>':'<b>'+esc(say(moves[at]))+'</b><small>'+esc(t(at?'look':'holdIt'))+'</small>';
   [...document.querySelectorAll('#solo .gameTurns li')].forEach((el,i)=>{el.className=i<at?'past':i===at?'now':'';if(i===at)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current')});
   $('[data-act=prev]').disabled=!at;$('[data-act=step]').disabled=end;$('[data-act=play]').textContent=t(playing?'pause':'play')
  }
  sync()
 }
 // The one that's been started, or a new one. It looks again first, as one may have been put there since the button was drawn.
 function practise(){
  stop();refresh();
  if(!all.game){
   // Twelve turns of the layers, never the same one twice running, then the points.
   const mix=[];while(mix.length<12){const m='ULRB'[Math.floor(Math.random()*4)];if(m!==mix.at(-1)?.[0])mix.push(m+(Math.random()<.5?"'":''))}
   for(const m of 'ulrb'){const n=Math.floor(Math.random()*3);if(n)mix.push(m+(n===2?"'":''))}
   all.game={mix,turns:[],ms:0,count:0};if(P.apply(P.solved,mix)===P.solved){all.game=null;return practise()}save()
  }
  const g=all.game;let state=P.apply(P.apply(P.solved,g.mix),g.turns);if(state===P.solved){all.game=null;return practise()}
  const key=m=>'<button type="button" class="side" data-act="t'+m.replace("'",'i')+'" aria-label="'+esc(say(m))+'">'+esc(m)+'</button>',names=[...'ULRB',...'ulrb'].flatMap(m=>[m,m+"'"]);
  stage.page({title:t('title'),html:'<div class="panel gameNumbers"></div><div class="panel"><canvas class="pyrBoard" tabindex="0"></canvas></div><p class="gameNote">'+esc(t('swipe'))+'</p><div class="turnKeys pyrKeys">'+names.map(key).join('')+'</div>'+'<div class="pyrPair">'+button('undo',t('undo'))+button('answer',t('answer'))+'</div>'+warn(),
   on:{back:menu,undo,answer:()=>answer(state,practise),...Object.fromEntries(names.map(m=>['t'+m.replace("'",'i'),()=>turn(m)]))}});
  const b=board(turn);b.show(state);stage.time.reset(g.ms);practising=true;stage.time.start();
  function numbers(){$('.gameNumbers').innerHTML=big(t('turns'),g.count)+big(t('time'),clock(stage.time.ms));$('[data-act=undo]').disabled=!g.turns.length}
  function go(m){const was=state;state=P.turn(state,m);b.animate(was,m,state);save();numbers()}
  function turn(m){
   if(state===P.solved)return;g.turns.push(m);g.count++;go(m);
   if(state===P.solved){const ms=stage.time.ms,count=g.count;stop();all.game=null;save();const mine=job;timer=setTimeout(()=>{if(job===mine)won(ms,count)},450)}
  }
  function undo(){const m=g.turns.pop();if(m){g.count++;go(P.inverse(m))}}
  const mine=job;(function beat(){if(job!==mine)return;numbers();timer=setTimeout(beat,1000)})()
 }
 function won(ms,count){
  stage.page({title:t('title'),html:panel('<h2>'+esc(t('done'))+'</h2>')+'<div class="panel gameNumbers">'+big(t('turns'),count)+big(t('time'),clock(ms))+'</div>'+warn()+button('another',t('another'),true)+button('enter',t('enter')),on:{back:menu,another:practise,enter:()=>entry()}})
 }

 // Learn: the same four parts every time, in the order points, centres, bottom layer, last edges. It's held one way throughout, with the same point on top.
 // The rules for what to do next are in pyraminx/early-lesson.mjs and edge-lesson.mjs. This is the page for them.
 const home=()=>stage.learn?learn():menu();
 const advise=cube=>lessons.advise(P,cube),place=l=>lessons.place(P,l),aim=(part,cube)=>lessons.aim(P,part,cube);
 function learn(){
  stop();refresh();told=quiet('lesson',print(all).lesson);const l=all.lesson,sorry=lost?panel('<p role="alert">'+esc(t('lessonLost'))+'</p>'):'';lost=false;let part=-1;if(l)part=place(l).part;
  stage.page({title:t('learnTitle')+' · '+t('title'),html:panel('<canvas class="pyrArt" aria-hidden="true"></canvas><p>'+esc(t('learnIntro'))+'</p>')+sorry+(l?button('go',t('learnCarry')+' · '+t('stage'+Math.min(3,part)),true):'')+(camera()?button('scan',t('scan'),!l):'')+button('enter',t(all.draft!==blank?'carryEnter':'learnEnter'),!l&&!camera())+button('mix',t('learnMix'))+
    '<ol class="panel pyrParts">'+[0,1,2,3].map(i=>'<li'+(i===part?' class="now"':'')+'><b>'+esc(t('stage'+i))+'</b><small>'+esc(t('aim'+i))+'</small></li>').join('')+'</ol>'+warn(),
   on:{back:()=>{stop();stage.leave()},go:()=>teach(),scan,enter:()=>entry(),mix:()=>begin(P.apply(P.solved,root.SolveACube.puzzles.pyraminx.mix()),false)}});
  P.drawIllustration($('.pyrArt'),P.turn(P.solved,'u'),view)
 }
 // If there's a lesson they haven't been told about, they choose which to go on with.
 function begin(cube,own,clearDraft=true){
  refresh();const now=quiet('lesson',print(all).lesson);
  if(all.lesson&&all.lesson.from!==cube&&now!==told)return stage.page({title:t('learnTitle'),html:panel('<h2>'+esc(t('found'))+'</h2><p>'+esc(t('foundSay'))+'</p>')+button('go',t('learnCarry')+' · '+t('stage'+Math.min(3,place(all.lesson).part)),true)+button('fresh',t('foundNew')),on:{back:learn,go:teach,fresh:()=>{told=now;begin(cube,own,clearDraft)}}});
  if(all.lesson?.from!==cube||!own)all.lesson={from:cube,start:cube,turns:[],own,seen:-1};
  if(clearDraft&&all.draft===cube)all={...all,draft:blank,at:0,ink:null};
  save();if(advise(all.lesson.start).part<4)return teach();
  delete all.lesson;save();stage.page({title:t('learnTitle'),html:panel('<h2>'+esc(t('done'))+'</h2><p>'+esc(t('already'))+'</p>')+button('enter',t('learnEnter'),true)+button('mix',t('learnMix')),on:{back:learn,enter:()=>entry(),mix:()=>begin(P.apply(P.solved,root.SolveACube.puzzles.pyraminx.mix()),false)}})
 }
 const dots=part=>'<div class="pyrDots" role="img" aria-label="'+esc(t('part',part+1))+'">'+[0,1,2,3].map(i=>'<i'+(i<=part?' class="on"':'')+'></i>').join('')+'</div>';
 function teach(){
  stop();const l=all.lesson;let now=place(l);
  if(now.part===4)return learnt();
  if(now.part!==l.seen){
   // Each part begins with what it's aiming for.
   const done=l.seen>=0&&now.part>l.seen?'<p class="pyrDone" role="status"><b>✓ '+esc(t('partDone',t('stage'+l.seen)))+'</b></p>':'';
   stage.page({title:t('learnTitle'),html:panel(done+dots(now.part)+'<h2>'+esc(t('stage'+now.part))+'</h2><canvas class="pyrBoard" tabindex="0"></canvas><p><b>'+esc(t('aim'))+'</b> '+esc(t('aim'+now.part))+'</p>')+button('go',t('letsGo'),true)+warn(),on:{back:learn,go:()=>{l.seen=now.part;save();teach()}}});
   return board().show(aim(now.part,now.cube))
  }
  stage.page({title:t('learnTitle')+' · '+t('stage'+now.part),html:panel(dots(now.part)+'<canvas class="pyrBoard" tabindex="0"></canvas>')+'<div class="panel pyrSay" role="status"></div><p class="gameNote" data-why></p><ol class="gameTurns"></ol><div class="pyrLearn"></div>'+(l.own?button('differs',t('differs')):'')+warn(),
   on:{back:learn,differs,step:()=>turn(now.moves[now.at]),turnBack:()=>turn(P.inverse(now.off.at(-1))),undo:()=>{const m=l.turns.pop();if(m){save();const was=now.cube;now=place(l);b.animate(was,P.inverse(m),now.cube);sync()}},fromHere:()=>{l.start=now.cube;l.turns=[];save();teach()}}});
  const b=board(turn);b.show(now.cube);
  function turn(m){
   const was=now.cube,before=now.off.length,part=now.part;l.turns.push(m);now=place(l);
   // A new part starts from here, so the list of turns stays short.
   const on=now.part!==part&&!now.off.length;if(on){l.start=now.cube;l.turns=[]}save();
   b.animate(was,m,now.cube);if(now.off.length>before)stage.missSound();else stage.moveSound();sync();
   if(on){document.querySelectorAll('#solo .pyrLearn button').forEach(el=>el.disabled=true);const mine=job;timer=setTimeout(()=>{if(job===mine)teach()},450)}
  }
  function sync(){
   const lost=now.off.length>0,seen=b.visible(),pair=lost||now.at?null:now.stars.map(v=>({v,n:v.filter(i=>seen.includes(i)).length})).sort((x,y)=>y.n-x.n)[0],next=lost?P.inverse(now.off.at(-1)):now.moves[now.at];
   if(next===undefined)return;
   b.star(pair?.v||[]);
   $('.pyrSay').innerHTML='<b>'+esc(lost?t('wrong'):say(next))+'</b><small>'+esc(lost?say(next):t(l.own&&!l.turns.length&&l.start===l.from?'holdIt':'look'))+'</small>';
   $('[data-why]').textContent=lost?'':t(now.why)+(pair&&pair.n<2?' '+t('behind'):'');
   const row=document.querySelector('#solo .gameTurns');row.hidden=lost;row.innerHTML=now.moves.map((m,i)=>'<li class="'+(i<now.at?'past':i===now.at?'now':'')+'"'+(i===now.at?' aria-current="step"':'')+'>'+esc(m.replace("'",'′'))+'</li>').join('');
   const had=document.activeElement?.dataset?.act;$('.pyrLearn').innerHTML=lost?button('turnBack',t('turnBack'),true)+button('fromHere',t('fromHere')):'<div class="pyrTwo">'+button('undo','‹',false,'aria-label="'+esc(t('back'))+'"'+(l.turns.length?'':' disabled'))+button('step',t('nextTurn'),true)+'</div>';
   if(had)$('.pyrLearn [data-act="'+had+'"]')?.focus({preventScroll:true})
  }
  sync()
 }
 function differs(){
  stop();stage.page({title:t('learnTitle'),html:panel('<h2>'+esc(t('differs'))+'</h2><p>'+esc(t('differsSay'))+'</p>')+button('go',t('matches'),true)+button('enter',t('again2')),on:{back:teach,go:teach,enter:()=>entry()}})
 }
 function learnt(){
  // Solved as theirs is, with their own colours on each side.
  const {own,from}=all.lesson,goal=P.inspect(from).goal;delete all.lesson;save();
  stage.page({title:t('learnTitle'),html:panel('<canvas class="pyrBoard"></canvas><h2>'+esc(t('done'))+'</h2><p>'+esc(t('learnt'))+'</p>')+warn()+button(own?'enter':'mix',t('another'),true)+button('levels',t('learnTitle')),on:{back:learn,levels:learn,enter:()=>entry(),mix:()=>begin(P.apply(P.solved,root.SolveACube.puzzles.pyraminx.mix()),false)}});
  board().show(goal)
 }
 const cube=stage.cube;let left=false;
 stage.page({title:t('title'),html:panel('<p role="status">…</p>'),on:{back:()=>stage.leave()}});
 load().then(m=>{if(left)return;P=m;if(typeof cube==='string'&&/^[YBRG]{36}$/.test(cube)&&P.inspect(cube).ok){refresh();stage.learn?begin(cube,true):answer(cube,menu)}else home()},e=>{console.error(e);if(!left)stage.page({title:t('title'),html:panel('<p>'+esc(t('failed'))+'</p>'),on:{back:()=>stage.leave()}})});
 return {leave(){stop();save();left=true},save}
}});
root.PyraminxWords=words;root.PyraminxLessons=lessons;root.PyraminxTurn=sayTurn;root.PyraminxView=view;
})(globalThis);

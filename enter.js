'use strict';
/* Putting a real puzzle in: one page for the 3×3, the 2×2 and the Pyraminx, with the three of them along the top.
   CubeEnter.mount(host,{...}) puts it on the page. It needs library.js for the look of it, and solver/complete.js for the 3×3.
   There are three ways in: the camera, the colours, and the turns of a scramble. Whichever it is, `purpose` says what comes after:
    'save'   what it's called, and then `saved(puzzle,id)`. Turns that have been typed are always saved first, unless it's for a lesson.
    'solve'  `done({puzzle,cube})`, for its answer
    'teach'  `done({puzzle,cube})`, for a lesson on it
    'time'   `done({puzzle,cube,text,scramble})`, to go with a time in My Times. It's for the one puzzle, so there's none to choose along the top.
   Colours are typed the same way on all three: four sides, one sticker after another. A 3×3 then asks about any stickers on the top and
   bottom that it needs to be sure, and the other two can already be worked out. Then they check it against the real one. That matters, as
   a wrong colour can still make a cube that could be real.
   What's half typed stays in `drafts` until it's used or cleared, so they can look at another puzzle, or go away and come back. */
(root=>{
const languages=['en','cy','es','zh','ja'],order=['3x3','2x2','pyraminx'],names={'3x3':'3×3','2x2':'2×2',pyraminx:'Pyraminx'};
const words={
 title:'Scan or enter a puzzle|Sganio neu roi pos i mewn|Escanear o introducir un puzle|扫描或输入魔方|パズルをスキャン・入力',
 back:'Back|Yn ôl|Atrás|返回|戻る',settings:'Settings|Gosodiadau|Ajustes|设置|設定',puzzles:'Puzzles|Posau|Puzles|魔方类型|パズル',
 faces:'Scan each face|Sganio pob wyneb|Escanear cada cara|逐面扫描|1面ずつスキャン',facesSay:'Show the camera one side at a time.|Dangosa un ochr ar y tro i’r camera.|Enseña un lado a la vez a la cámara.|一次让相机看一面。|カメラに1面ずつ見せよう。',
 colours:'Type in the colours|Teipio’r lliwiau|Introducir los colores|输入颜色|色を入力',coloursSay:'Copy it, one sticker at a time.|Copïa fe, un sticer ar y tro.|Cópialo, pegatina a pegatina.|一格一格照着填。|1マスずつ写そう。',
 carry:'Carry on with my colours|Dal ati â’m lliwiau|Seguir con mis colores|继续输入颜色|色の入力を続ける',
 sent:'Somebody sent you this scramble. Save it to have a go.|Mae rhywun wedi anfon y cymysgiad hwn atat ti. Cadwa fe i roi cynnig arno.|Alguien te ha enviado esta mezcla. Guárdala para probarla.|有人给你发来了这个打乱。保存后就可以试一试。|だれかがこのスクランブルを送ってくれました。保存して挑戦しましょう。',
 badShare:'That message hasn’t got a whole scramble in it. Ask them to send it again.|Does dim cymysgiad cyfan yn y neges yna. Gofynna iddyn nhw ei anfon eto.|Ese mensaje no contiene una mezcla completa. Pide que te la envíen otra vez.|那条消息里没有完整的打乱。请对方再发一次。|そのメッセージには完全なスクランブルがありません。もう一度送ってもらってください。',
 moves:'Type or paste moves|Teipio neu ludo troadau|Escribir o pegar movimientos|输入或粘贴转动步骤|手順を入力・貼り付け',movesSay:'Got a scramble written down? Put it in here.|Oes gen ti gymysgiad wedi’i ysgrifennu? Rho fe yma.|¿Tienes una mezcla escrita? Ponla aquí.|有写下来的打乱吗？在这里输入。|メモしたスクランブルをここに入れよう。',
 mixed:'Carry on solving the one on screen|Dal ati i ddatrys yr un ar y sgrin|Seguir con el de la pantalla|继续还原屏幕上的|画面のパズルの続きを解く',
 download:'The first one you choose starts a 30 MB download. After that it works offline.|Bydd yr un cyntaf yn dechrau lawrlwytho 30 MB. Wedyn mae’n gweithio all-lein.|La primera que elijas inicia una descarga de 30 MB. Después funciona sin conexión.|首次选择会下载 30 MB，之后可离线使用。|最初に選ぶと30 MBをダウンロードするよ。その後はオフラインで使える。',
 camera:'Getting the camera ready…|Yn paratoi’r camera…|Preparando la cámara…|正在准备相机…|カメラを準備中…',
 noCamera:'The scanner needs a connection the first time. You can type the colours instead.|Mae angen cysylltiad ar y sganiwr y tro cyntaf. Gelli di deipio’r lliwiau yn lle hynny.|El escáner necesita conexión la primera vez. Puedes introducir los colores.|扫描功能首次使用需要联网。你也可以手动输入颜色。|スキャナーは初回だけ接続が必要。色を入力することもできるよ。',
 leave:'Stop this scan?|Rhoi’r gorau i’r sgan hwn?|¿Dejar este escaneo?|停止这次扫描？|スキャンをやめる？',leaveSay:'The sides you’ve scanned will be lost.|Bydd yr ochrau rwyt ti wedi’u sganio yn cael eu colli.|Se perderán los lados que has escaneado.|已扫描的面将会丢失。|読み取った面は消えてしまうよ。',leaveIt:'Stop scanning|Rhoi’r gorau i sganio|Dejar de escanear|停止扫描|やめる',
 loading:'Getting it ready…|Yn paratoi…|Preparando…|准备中…|準備中…',noFiles:'This needs a connection the first time.|Mae angen cysylltiad y tro cyntaf.|Necesita conexión la primera vez.|首次使用需要联网。|初回は接続が必要だよ。',retry:'Try again|Rho gynnig arall arni|Volver a intentarlo|重试|もう一度',
 steps:'Sides|Ochrau|Lados|面|面',side:'Side {0}|Ochr {0}|Lado {0}|第 {0} 面|面 {0}',top:'Top|Top|Arriba|顶面|上の面',bottom:'Bottom|Gwaelod|Abajo|底面|下の面',sticker:'{0}, sticker {1}: {2}|{0}, sticer {1}: {2}|{0}, pegatina {1}: {2}|{0}，贴纸 {1}：{2}|{0}、ステッカー {1}：{2}',blank:'empty|gwag|vacía|空白|空白',inks:'Colours|Lliwiau|Colores|颜色|色',
 tapColour:'Tap the colour of the outlined sticker.|Tapia liw’r sticer sydd ag amlinell.|Toca el color de la pegatina marcada.|点按被框出的贴纸的颜色。|囲まれたマスの色をタップ。',tapSquare:'Tap a sticker to change it.|Tapia sticer i’w newid.|Toca una pegatina para cambiarla.|点按贴纸即可修改。|変えたいマスをタップ。',
 next:'Carry on with side {0}|Ymlaen gydag ochr {0}|Seguir con el lado {0}|继续第 {0} 面|面 {0} へ進む',again:'Check again|Gwirio eto|Comprobar otra vez|再检查一次|もう一度確かめる',restart:'Start again|Dechrau eto|Empezar de nuevo|重新开始|最初からやり直す',
 clear:'Clear these colours?|Clirio’r lliwiau hyn?|¿Borrar estos colores?|清除这些颜色？|この色を消す？',clearSay:'You’ll need to put them in again.|Bydd angen eu rhoi i mewn eto.|Tendrás que volver a ponerlos.|你需要重新输入。|もう一度入力が必要になるよ。',clearIt:'Clear them|Clirio|Borrar|清除|消す',
 one:'Just this one sticker. What colour is it?|Dim ond y sticer hwn. Pa liw yw e?|Solo esta pegatina. ¿De qué color es?|只看这一格，是什么颜色？|このマスだけ。何色？',backOne:'Back one sticker|Yn ôl un sticer|Atrás una pegatina|退回一格|1マス戻る',
 cantGo:'{0} can’t go there with the sides you typed. Look at that sticker again.|All {0} ddim mynd yno gyda’r ochrau deipiaist ti. Edrycha ar y sticer eto.|{0} no puede ir ahí con los lados que pusiste. Mira esa pegatina otra vez.|按已输入的各面，{0}不可能在那里。请再看看那一格。|入力した面だと、そこは{0}にならないよ。もう一度見てね。',
 sure:'It really is that colour. Check the sides|Dyna’r lliw go iawn. Gwirio’r ochrau|Es ese color de verdad. Revisar los lados|确实是那个颜色，检查各面|本当にその色。面を確かめる',
 match:'Does yours look like this? Check every sticker.|Ydy d’un di’n edrych fel hyn? Gwiria bob sticer.|¿El tuyo es así? Comprueba cada pegatina.|你的是这样吗？请检查每一格。|これと同じ？ 全部のマスを確かめてね。',
 match2:'Does yours look like this? Turn back to side 1, then check the top and the bottom.|Ydy d’un di’n edrych fel hyn? Tro’n ôl i ochr 1, yna gwiria’r top a’r gwaelod.|¿El tuyo es así? Vuelve al lado 1 y comprueba arriba y abajo.|你的是这样吗？转回第 1 面，再检查顶面和底面。|これと同じ？ 面1に戻して、上と下を確かめてね。',
 topEdge:'Top, with blue at the top edge|Top, gyda glas ar yr ymyl uchaf|Arriba, con azul en el borde superior|顶面，蓝色在上边|上の面。青が上のふち',bottomEdge:'Bottom, with green at the top edge|Gwaelod, gyda gwyrdd ar yr ymyl uchaf|Abajo, con verde en el borde superior|底面，绿色在上边|下の面。緑が上のふち',
 topTip:'Top: tip it towards you. Side 1 is below.|Top: gogwydda fe atat ti. Mae ochr 1 oddi tano.|Arriba: inclínalo hacia ti. El lado 1 queda debajo.|顶面：向你倾斜，第 1 面在下方。|上の面：手前に倒す。面1は下。',bottomTip:'Bottom: tip it up. Side 1 is above.|Gwaelod: gogwydda fe i fyny. Mae ochr 1 uwchben.|Abajo: inclínalo hacia arriba. El lado 1 queda encima.|底面：向上翻，第 1 面在上方。|下の面：上に倒す。面1は上。',
 yes:'Yes, it matches|Ydy, mae’n cyfateb|Sí, coincide|是的，一样|うん、同じ',no:'No, something’s different|Nac ydy, mae rhywbeth yn wahanol|No, algo es distinto|不，有不同|ちがうところがある',changeLast:'Change my last sticker|Newid fy sticer olaf|Cambiar mi última pegatina|修改最后一格|最後のマスを変える',
 oneWrong:'One of the four sides probably has a wrong colour. Check each one and tap any sticker that’s wrong.|Mae’n debyg bod lliw anghywir ar un o’r pedair ochr. Gwiria bob un a thapia unrhyw sticer sy’n anghywir.|Seguramente uno de los cuatro lados tiene un color mal. Revísalos y toca la pegatina equivocada.|四个面中很可能有一格颜色错了。请逐面检查，并点按错误的贴纸。|4つの面のどこかの色が違うみたい。確かめて、違うマスをタップしてね。',
 cannot:'A real one can’t have these colours. Check each side and tap any sticker that’s wrong.|All un go iawn ddim cael y lliwiau hyn. Gwiria bob ochr a thapia unrhyw sticer sy’n anghywir.|Uno real no puede tener estos colores. Revisa cada lado y toca la pegatina equivocada.|真实的魔方不可能是这些颜色。请检查每一面，并点按错误的贴纸。|本物ではありえない色だよ。面を確かめて、違うマスをタップしてね。',
 tooMany:'There should be nine of each colour. You have {0}.|Dylai fod naw o bob lliw. Mae gen ti {0}.|Debe haber nueve de cada color. Tienes {0}.|每种颜色应有九个。现在有：{0}。|各色9枚ずつのはず。今は{0}。',
 tip:'One of the four points doesn’t match the piece it sits on. Check the colours there.|Dyw un o’r pedwar pwynt ddim yn cyfateb i’r darn oddi tano. Gwiria’r lliwiau yno.|Una de las cuatro puntas no coincide con la pieza de debajo. Revisa esos colores.|有一个尖角与它下面的块不匹配，请检查那里的颜色。|4つの角のどれかが、下のピースと合っていないよ。色を確かめてね。',
 white:'white|gwyn|blanco|白色|白',red:'red|coch|rojo|红色|赤',green:'green|gwyrdd|verde|绿色|緑',yellow:'yellow|melyn|amarillo|黄色|黄',orange:'orange|oren|naranja|橙色|オレンジ',blue:'blue|glas|azul|蓝色|青',
 big0:'Hold it with white on top and green facing you.|Dalia fe gyda gwyn ar ben a gwyrdd yn dy wynebu.|Sujétalo con el blanco arriba y el verde hacia ti.|白色朝上，绿色朝向你。|白を上、緑を手前にして持とう。',big1:'Turn the whole cube so red faces you. Keep white on top.|Tro’r ciwb cyfan fel bod coch yn dy wynebu. Cadwa wyn ar ben.|Gira todo el cubo para que el rojo mire hacia ti. Blanco arriba.|转动整个魔方，让红色朝向你，白色仍朝上。|全体を回して赤を手前に。白は上のまま。',
 big2:'Turn it again so blue faces you. Keep white on top.|Tro fe eto fel bod glas yn dy wynebu. Cadwa wyn ar ben.|Gíralo otra vez para que el azul mire hacia ti. Blanco arriba.|再转一次，让蓝色朝向你，白色仍朝上。|もう一度回して青を手前に。白は上のまま。',big3:'Turn it once more so orange faces you. Keep white on top.|Tro fe unwaith eto fel bod oren yn dy wynebu. Cadwa wyn ar ben.|Gíralo una vez más para que el naranja mire hacia ti. Blanco arriba.|再转一次，让橙色朝向你，白色仍朝上。|さらに回してオレンジを手前に。白は上のまま。',
 bigU:'Start with green facing you, then tip the cube so white faces you and blue is at the top.|Dechreua gyda gwyrdd yn dy wynebu, yna gogwydda’r ciwb fel bod gwyn yn dy wynebu a glas ar y brig.|Empieza con el verde hacia ti e inclina el cubo para ver el blanco, con el azul arriba.|先让绿色朝向你，再倾斜魔方，让白色朝向你、蓝色在上。|緑を手前にしてから倒し、白を手前、青を上に。',bigD:'Start with green facing you, then tip the cube so yellow faces you and green is at the top.|Dechreua gyda gwyrdd yn dy wynebu, yna gogwydda’r ciwb fel bod melyn yn dy wynebu a gwyrdd ar y brig.|Empieza con el verde hacia ti e inclina el cubo para ver el amarillo, con el verde arriba.|先让绿色朝向你，再倾斜魔方，让黄色朝向你、绿色在上。|緑を手前にしてから倒し、黄を手前、緑を上に。',
 two0:'Hold it any way you like. Keep the same side on top all the way round.|Dalia fe sut bynnag y mynni. Cadwa’r un ochr ar ben yr holl ffordd o gwmpas.|Sujétalo como quieras. Mantén el mismo lado arriba todo el tiempo.|随意拿着，全程保持同一面朝上。|好きな向きで持とう。上の面はずっと同じままで。',two1:'Turn the whole cube so the side on the right faces you. Keep the same side on top.|Tro’r ciwb cyfan fel bod yr ochr dde yn dy wynebu. Cadwa’r un ochr ar ben.|Gira todo el cubo para que el lado derecho mire hacia ti. El mismo lado arriba.|转动整个魔方，让右面朝向你，保持同一面朝上。|全体を回して右の面を手前に。上の面は同じまま。',
 two2:'Turn it the same way again. Keep the same side on top.|Tro fe yr un ffordd eto. Cadwa’r un ochr ar ben.|Gíralo otra vez igual. El mismo lado arriba.|同方向再转一次，保持同一面朝上。|同じ向きにもう一度。上の面は同じまま。',two3:'Turn it the same way once more. Keep the same side on top.|Tro fe yr un ffordd unwaith eto. Cadwa’r un ochr ar ben.|Gíralo igual una vez más. El mismo lado arriba.|同方向再转一次，保持同一面朝上。|同じ向きにもう1回。上の面は同じまま。',
 pyr0:'Hold it with a point at the top and a side facing you.|Dalia fe gyda phwynt ar y brig ac ochr yn dy wynebu.|Sujétalo con una punta arriba y un lado hacia ti.|让一个尖角朝上，一面朝向你。|とがった角を上、1つの面を手前にして持とう。',pyr1:'Turn it to the left so the next side faces you. Keep that point at the top.|Tro fe i’r chwith fel bod yr ochr nesaf yn dy wynebu. Cadwa’r pwynt ar y brig.|Gíralo a la izquierda para ver el siguiente lado. Mantén esa punta arriba.|向左转，让下一面朝向你，尖角仍朝上。|左へ回して次の面を手前に。角は上のまま。',
 pyr2:'Turn it to the left again. Keep that point at the top.|Tro fe i’r chwith eto. Cadwa’r pwynt ar y brig.|Gíralo otra vez a la izquierda. Mantén esa punta arriba.|再向左转，尖角仍朝上。|もう一度左へ。角は上のまま。',pyr3:'Turn it left again, back to side 1. Now tip the top away from you to see underneath.|Tro fe i’r chwith eto, yn ôl i ochr 1. Nawr gwthia’r brig oddi wrthyt i weld oddi tano.|Gíralo otra vez, hasta el lado 1. Ahora inclina la punta hacia atrás para ver la base.|再向左转回第 1 面，然后把顶部向后推倒，看底面。|もう一度左へ回して面1に戻し、角を奥へ倒して底の面を見よう。',
 frame:'Start with it solved: white on top, green facing you.|Dechreua gydag un wedi’i ddatrys: gwyn ar ben, gwyrdd yn dy wynebu.|Empieza con él resuelto: blanco arriba, verde hacia ti.|从还原状态开始：白色朝上，绿色朝向你。|完成した状態から。白が上、緑が手前。',framePyraminx:'Start with it solved: yellow underneath, green facing you.|Dechreua gydag un wedi’i ddatrys: melyn oddi tano, gwyrdd yn dy wynebu.|Empieza con él resuelto: amarillo debajo, verde hacia ti.|从还原状态开始：黄色朝下，绿色朝向你。|完成した状態から。黄が下、緑が手前。',
 syntax:"Use U R F D L B with spaces. Add ' for anticlockwise or 2 for a half turn.|Defnyddia U R F D L B gyda bylchau. Ychwanega ' am dro gwrthglocwedd neu 2 am hanner tro.|Usa U R F D L B con espacios. Añade ' para girar en sentido antihorario o 2 para media vuelta.|用空格分隔 U R F D L B。加 ' 表示逆时针，2 表示半圈。|U R F D L B を空白で区切ります。逆時計回りは '、半回転は 2 を付けます。",
 syntaxPyraminx:"Use U L R B with spaces, and small u l r b for the points. Add ' for anticlockwise.|Defnyddia U L R B gyda bylchau, ac u l r b bach am y pwyntiau. Ychwanega ' am dro gwrthglocwedd.|Usa U L R B con espacios, y u l r b minúsculas para las puntas. Añade ' para girar en sentido antihorario.|用空格分隔 U L R B，小写 u l r b 表示尖角。加 ' 表示逆时针。|U L R B を空白で区切り、角は小文字の u l r b。逆時計回りは ' を付けます。",
 wide:'Saved with side turns only, and it’s the same scramble: {0}|Caiff ei gadw â throadau ochr yn unig, a’r un cymysgiad yw e: {0}|Se guarda solo con giros de las caras, y es la misma mezcla: {0}|只用外层转动保存，打乱结果相同：{0}|外側の回転だけで保存します。スクランブルは同じです：{0}',
 badTurn:'Check turn|Gwiria’r tro|Revisa el giro|检查转动|手順を確認',limit:'That’s too many turns.|Mae hynny’n ormod o droadau.|Son demasiados giros.|步骤太多。|手順が長すぎます。',stillSolved:'These turns leave it solved.|Mae’r troadau hyn yn ei adael wedi’i ddatrys.|Estos giros lo dejan resuelto.|这些步骤之后仍是还原状态。|この手順だと完成したままです。',
 calledIt:'This one is called|Enw hwn yw|Se llama|它叫|このスクランブルの名前',save:'Save|Cadw|Guardar|保存|保存',saving:'Saving…|Yn cadw…|Guardando…|正在保存…|保存中…',exists:'Already saved|Wedi’i gadw eisoes|Ya guardado|已保存|保存済み',go:'Carry on|Ymlaen|Continuar|继续|続ける',
 solvedOne:'This one’s already solved.|Mae hwn wedi’i ddatrys yn barod.|Este ya está resuelto.|这个已经还原了。|これはもう完成しているよ。',
 unready:'It isn’t saved yet. Your puzzle is still here, so press Save again.|Dyw e ddim wedi’i gadw eto. Mae dy bos yma o hyd, felly pwysa Cadw eto.|Aún no se ha guardado. Tu puzle sigue aquí, así que pulsa Guardar otra vez.|还没有保存。你的拼图还在，请再按一次保存。|まだ保存できていないよ。パズルは残っているから、もう一度保存を押してね。',
 storage:'It couldn’t be saved. This device may be out of space.|Doedd dim modd ei gadw. Efallai bod y ddyfais yn llawn.|No se pudo guardar. Puede que no quede espacio.|无法保存，设备空间可能不足。|保存できなかったよ。空き容量が足りないかも。'
};
const style=`
main:focus-visible{outline:none}.ways{display:grid;gap:9px}.ways button{width:100%;min-height:62px;padding:10px 18px;border-radius:19px;text-align:left;font-size:17px;background:#fff}.ways small{font-weight:400;font-size:14px;line-height:1.3;margin-top:2px;letter-spacing:-.01em}
.ways .first{background:#191b20;color:#fff}.ways .first small{color:#d5d8de}.say{font-weight:700;text-align:center;margin:10px 0 12px;min-height:2.7em;display:grid;place-items:center}.hint{text-align:center;font-size:15px;color:#273942;margin:12px 0!important}
.wide{display:block;width:100%;min-height:50px;border-radius:50px;background:#fff;font-size:16px}.sheet{padding:14px}
.cs-steps{display:flex;gap:10px;justify-content:center}.cs-steps button{width:44px;height:44px;min-height:44px;padding:0;border-radius:50%;background:#fff;font-size:17px}.cs-steps .on{background:#191b20;color:#fff}.cs-steps :disabled{color:#767980;cursor:default}
.cs-grid{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:5px;width:min(100%,224px);margin:auto;background:#191b20;padding:7px;border-radius:14px}.cs-sq{display:block;aspect-ratio:1;min-height:0;padding:0;border:0;border-radius:14%;background:#dfe3ea}.cs-sq:disabled{cursor:default}
.cs-sq.on{outline:4px solid #fff;outline-offset:-4px;box-shadow:0 0 0 4px #191b20;z-index:1}.cs-sq.on.none{animation:cs 1.1s infinite alternate}@keyframes cs{to{background:#9fb8d4}}
svg.cs-grid{display:block;background:none;padding:0;border-radius:0;width:min(100%,258px)}.body{fill:#191b20;stroke:#191b20;stroke-width:10;stroke-linejoin:round}path.cs-sq{fill:#dfe3ea;cursor:pointer;outline:0}path.cs-sq.on{outline:0;stroke:#fff;stroke-width:5;box-shadow:none}path.cs-sq.on.none{animation:csp 1.1s infinite alternate}@keyframes csp{to{fill:#9fb8d4}}path.cs-sq:focus-visible{stroke:#4aa3ff;stroke-width:5}
@media(prefers-reduced-motion:reduce){.cs-sq.on.none,path.cs-sq.on.none{animation:none}}
.cs-colours{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.cs-colours.four{grid-template-columns:repeat(2,1fr)}.cs-colours button{min-height:54px;padding:0 4px;background:var(--c);box-shadow:inset 0 0 0 1px #15181b26}.cs-colours span{background:#fff;border-radius:50px;padding:2px 11px;font-size:15px}
.cs-pair{display:grid;grid-template-columns:1fr 1fr;gap:14px}.cs-pair figure{margin:0}.cs-pair figcaption{font-size:13px;text-align:center;margin-top:6px}.cs-pair .cs-grid{width:min(100%,150px)}
.shown{width:150px;margin:0 auto}.shown canvas{display:block;width:100%;aspect-ratio:.9}.note2{background:#fff0c2;border-radius:14px;padding:10px 14px;margin:0 0 10px;font-weight:700;font-size:15px}
@media(max-width:350px){.cs-colours span{padding:2px 6px;font-size:13px}}@media(max-height:700px){.cs-grid{width:min(100%,190px)}svg.cs-grid{width:min(100%,215px)}.cs-colours button{min-height:48px}}
`;
const F='URFDLB',at=(f,i)=>F.indexOf(f)*9+i,at2=(f,i)=>F.indexOf(f)*4+i,round='FRBL',skip4=[0,1,2,3,5,6,7,8],cubeInks={U:'white',R:'red',F:'green',D:'yellow',L:'orange',B:'blue'};
// What's different about each puzzle. A sticker is known by its place in the whole puzzle. `spots` are those on a side that are typed, in
// order, and `settle` says what the four sides come to: a whole one, a sticker to ask about, or what's wrong.
const kits=({P,finish,fits})=>({
 '3x3':{inks:cubeInks,holds:['big0','big1','big2','big3'],blank:()=>[...F].map(f=>'????'+f+'????').join(''),spots:k=>skip4.map(i=>at(round[k],i)),all:k=>Array.from({length:9},(_,i)=>at(round[k],i)),size:3,
  settle(typed,k){const r=fits(typed.join(''),round[k]);return !r.count?{wrong:'cannot'}:r.count>1?{ask:r.ask,guess:r.cubes}:{cube:r.cubes[0],guess:r.cubes}},
  show:{match:'match',cells:[0,27].map(n=>Array.from({length:9},(_,i)=>n+i)),says:['topEdge','bottomEdge']}},
 '2x2':{inks:cubeInks,holds:['two0','two1','two2','two3'],blank:()=>'?'.repeat(24),spots:k=>[0,1,2,3].map(i=>at2(round[k],i)),all:k=>[0,1,2,3].map(i=>at2(round[k],i)),size:2,
  settle(typed){const cube=finish(typed);return cube?{cube}:{wrong:'cannot'}},show:{match:'match2',cells:[0,12].map(n=>[0,1,2,3].map(i=>n+i)),says:['topTip','bottomTip']}},
 // The front, then round to the right twice, then underneath.
 pyraminx:P&&(flat=>({inks:{G:'green',R:'red',B:'blue',Y:'yellow'},holds:['pyr0','pyr1','pyr2','pyr3'],blank:()=>'?'.repeat(36),spots:k=>flat(k).cells.map(c=>c.id),all:k=>flat(k).cells.map(c=>c.id),flat,rounded:P.roundedSticker,
  settle(typed,_,t){
   const cube=typed.join(''),r=P.inspect(cube);if(r.ok)return {cube};
   const n=Object.keys(this.inks).map(c=>[c,typed.filter(x=>x===c).length]).filter(([,k])=>k!==9);
   return {wrong:n.length?'tooMany':/tip has the wrong/.test(r.reason)?'tip':'cannot',more:n.map(([c,k])=>k+' '+t(this.inks[c])).join(', ')}
  },show:{match:'match',sides:[0,1,2,3]}}))(k=>{
  // Row by row from the top, and each row from the left, as anyone would read them off.
  const face=P.flatFace([3,1,2,0][k]),mid=(c,i)=>c.points.reduce((n,p)=>n+p[i],0)/3,row=c=>Math.floor(mid(c,1)*3);return {...face,cells:[...face.cells].sort((a,b)=>row(a)-row(b)||mid(a,0)-mid(b,0))}
 })
});
const drafts={},texts={},loose=draft=>!!draft&&draft.typed.some((c,i)=>c!=='?'&&!(draft.typed.length===54&&i%9===4));
const same=cube=>{const n=cube.length===36?9:cube.length/6;return Array.from({length:cube.length/n},(_,k)=>cube.slice(k*n,k*n+n)).every(s=>s===s[0].repeat(n))};
let last=null;

function mount(host,options){
 const {purpose='solve',language='en',hex,sure=(a,b,c,go)=>go()}=options,lib=root.CubeLibrary,lang=Math.max(0,languages.indexOf(language.slice(0,2)));
 const t=(k,...a)=>words[k].split('|')[lang].replace(/\{(\d)\}/g,(_,i)=>a[i]),cap=s=>s[0].toUpperCase()+s.slice(1);
 const el=(tag,props={},...kids)=>{const n=document.createElement(tag);for(const [k,v] of Object.entries(props))if(v!==undefined)if(k in n&&k!=='role')n[k]=v;else n.setAttribute(k,v);n.append(...kids.filter(k=>k!=null));return n};
 const svg=(tag,props)=>{const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(props))n.setAttribute(k,v);return n};
 const puzzles=order.filter(p=>purpose==='time'?p===options.puzzle:p!=='pyraminx'||options.pyraminx);
 let puzzle=puzzles.includes(options.puzzle)?options.puzzle:'3x3',page='ways',kit=null,closed=false,turn=0,given=null;
 const shell=el('div'),view=shell.attachShadow({mode:'open'});host.replaceChildren(shell);
 const button=(label,onclick,className='wide',action)=>{const b=el('button',{type:'button',className,textContent:label,onclick:()=>{if(!closed&&!b.closest('[inert]'))onclick()}});if(action)b.dataset.action=action;return b};
 const bar=el('header',{className:'bar'},button('',()=>back(),'back','back'),el('img',{src:'./home-dynamic/brand/wordmark.svg',alt:'Cube Solve Play'}),button('•••',()=>options.more?.(),'more','more')),main=el('main',{className:'family-neutral',tabIndex:-1});
 bar.firstChild.setAttribute('aria-label',t('back'));bar.lastChild.setAttribute('aria-label',t('settings'));
 view.append(el('style',{textContent:lib.style+style}),bar,main);
 // A scan that's begun is lost if they leave it, so that's asked about. Nothing else is: what's typed is still there when they come back.
 let scan=null;const stopScan=()=>{scan?.close();scan=null},askLeave=then=>sure(t('leave'),t('leaveSay'),t('leaveIt'),()=>{if(!closed)then()}),leaving=then=>scan?.started?askLeave(then):then();
 const back=()=>leaving(()=>{turn++;if(page==='name')return go(given?.scanned?'ways':'colours');if(page==='ways')return options.back();go('ways')});
 const draft=()=>drafts[puzzle]||=fresh(),spotsOf=k=>kit.spots(k),full=(d,k)=>spotsOf(k).every(i=>d.typed[i]!=='?'),unfinished=d=>[0,1,2,3].find(k=>!full(d,k));
 const fresh=(p=puzzle)=>{
  const d={typed:[...kit.blank()],side:0,spot:0,view:'type',again:false,extras:[]};d.spot=spotsOf(0)[0];
  // Whether any colour here isn't on the device, going by what's there now. Another window may have changed it since.
  d.lost=()=>{const there=stored(p)?.get();return d.typed.some((c,i)=>c!=='?'&&c!==there?.[i])};return d
 };
 // Used, so it's let go of. Another window may have begun a different one since, and that's left where it is.
 const used=(p,d=drafts[p])=>{const shelf=stored(p),there=shelf?.get();delete drafts[p];if(there&&d&&(there===d.kept||there===d.typed.join('')))shelf.set(null)};
 // Starting again. There's one of these on a device, so whatever's there goes. If that can't be written yet, `gone` is what to take no notice of until it is.
 const restart=()=>{const shelf=stored(),there=shelf?.get(),d=drafts[puzzle]=fresh();if(there&&!shelf.set(null))d.gone=there};
 // What's half typed is kept on the device as well, for when they close the game and come back.
 const stored=(p=puzzle)=>options.stored?.(p),readable=text=>typeof text==='string'&&text.length===kit.blank().length&&[...text].every(c=>c==='?'||c in kit.inks)&&[0,1,2,3].flatMap(spotsOf).some(i=>text[i]!=='?');
 // If another window has been putting colours in too, only the stickers changed here are written over, and the rest are taken from there.
 const keepDraft=()=>{
  const shelf=stored(),d=draft();if(!shelf)return;
  const there=shelf.get();if(there!==d.gone&&readable(there))d.typed=d.typed.map((c,i)=>c===(d.kept||kit.blank())[i]?there[i]:c);
  // `kept` is only ever what's really on the device. If it can't be written, what's been changed here still counts as changed the next time.
  const now=d.typed.join('');if(shelf.set(now)){d.kept=now;delete d.gone}
 };

 function picks(){
  const nav=el('nav',{className:'picks','aria-label':t('puzzles')});if(puzzles.length<2)return null;
  for(const p of puzzles){
   const b=button('',()=>{if(p!==puzzle)leaving(()=>{turn++;puzzle=p;options.pick?.(p);go(page).then(()=>view.querySelector('[data-action="puzzle-'+p+'"]')?.focus({preventScroll:true}))})},'','puzzle-'+p);
   b.setAttribute('aria-pressed',String(p===puzzle));b.textContent=names[p];nav.append(b)
  }
  return nav
 }
 function put(title,note,...parts){
  main.replaceChildren(...[title?el('h1',{className:'title',textContent:title}):null,page==='name'?null:picks(),note?el('p',{className:'note2',role:'alert',textContent:note}):null,...parts].filter(Boolean));main.dataset.page=page;main.dataset.puzzle=puzzle
 }
 const wait=(key='loading')=>put(t('title'),'',el('p',{className:'hint',role:'status',textContent:t(key)}));
 // Each page waits for the files its puzzle needs. Anything else that's tapped meanwhile wins.
 async function go(to,note){
  stopScan();page=to;const mine=++turn,p=puzzle;let parts;
  // The last page is still showing until they're here. Only the puzzles along the top can be used, as its colours belong to the one before.
  for(const e of main.children)if(!e.matches('.picks'))e.inert=true;
  try{let ready=false;setTimeout(()=>{if(!ready&&mine===turn&&!closed)wait()},120);try{parts=kits(await options.files(p))[p]}finally{ready=true}}catch(e){if(mine===turn&&!closed)put(t('title'),t('noFiles'),button(t('retry'),()=>go(to),'pill'));return}
  if(mine!==turn||closed)return;kit=parts;
  if(!drafts[puzzle]){const had=stored()?.get();if(readable(had)){const d=drafts[puzzle]=fresh();for(const i of [0,1,2,3].flatMap(spotsOf))d.typed[i]=had[i];d.kept=had;d.side=unfinished(d)??0;d.again=unfinished(d)===undefined;d.spot=d.again?-1:spotsOf(d.side).find(i=>d.typed[i]==='?');if(d.again)regain(d,had)}}
  last=puzzle;pages[to](note);if(to!=='moves')main.focus({preventScroll:true});host.scrollIntoView?.({block:'start'})
 }
 // The stickers on top and underneath that were asked for, in the order they were asked, so that going back one still works. Any that don't go
 // with these four sides are left out, and asked for again.
 const regain=(d,had)=>{for(let r;(r=kit.settle(d.typed,0,t)).ask!==undefined&&had[r.ask] in kit.inks;){d.typed[r.ask]=had[r.ask];if(kit.settle(d.typed,0,t).wrong){d.typed[r.ask]='?';return}d.extras.push(r.ask)}};
 const choice=(way,label,say,onclick,first)=>{const b=button('',onclick,first?'first':'',way);b.append(el('b',{textContent:label}));if(say)b.append(el('small',{textContent:say}));return b};
 const pages={
  ways(note){
   const started=loose(drafts[puzzle]),mixed=options.mixed?.(puzzle);
   put(t('title'),note,el('div',{className:'panel ways'},options.scanner?choice('faces',t('faces'),t('facesSay'),()=>{options.begin?.(puzzle);go('scan')},true):null,
     choice('colours',t(started?'carry':'colours'),started?'':t('coloursSay'),()=>{options.begin?.(puzzle);go('colours')},!options.scanner),choice('moves',t('moves'),t('movesSay'),()=>go('moves')),mixed?choice('mixed',t('mixed'),'',mixed):null),
    puzzle==='3x3'&&options.heavy?.()?el('p',{className:'hint heavy',textContent:t('download')}):null)
  },
  colours(note){colours(note)},moves,name:naming,scan:scanning
 };
 // The camera has everything under the pills. Changing puzzle closes it and starts again on the other.
 async function scanning(){
  const box=el('div',{className:'scan'}),mine=turn;put('','',box);box.append(el('p',{className:'hint',role:'status',textContent:t('loading')}));
  try{
   const at=await options.scanner(puzzle);if(mine!==turn||closed)return;
   scan=at(box,{sure:askLeave,complete:typed=>kit.settle([...typed],0,t).cube||null,onConfirm:cube=>{scan=null;finish(cube,true)},onManual:()=>{scan=null;go('colours')}})
  }catch(e){if(mine===turn&&!closed){console.error(e);go('ways',t('noCamera'))}}
 }

 // One side, as flat as it can be drawn. `pick` is given the sticker that's tapped.
 function side(label,cells,state,{pick,on,flat}={}){
  const say=(i,n)=>t('sticker',label,n+1,t(kit.inks[state[i]]||'blank')),box=flat?svg('svg',{class:'cs-grid',viewBox:'-6 -8 220 196',role:'group','aria-label':label}):el('div',{className:'cs-grid',role:'group','aria-label':label});
  if(flat)box.append(svg('path',{class:'body',d:flat.inverted?'M0 0H208L104 182Z':'M104 0L208 181H0Z'}));else box.style.setProperty('--n',kit.size);
  cells.forEach((i,n)=>{
   const fixed=!pick||puzzle==='3x3'&&i%9===4,cls='cs-sq'+(i===on?' on':'')+(state[i]==='?'?' none':'');let q;
   if(flat){
    const line=kit.rounded(flat.cells[n].points.map(([x,y])=>[4+x*200,4+y*173])).map(({from,corner,to},k)=>(k?'L':'M')+from.map(v=>v.toFixed(2)).join(' ')+'Q'+corner.map(v=>v.toFixed(2)).join(' ')+' '+to.map(v=>v.toFixed(2)).join(' ')).join('')+'Z';
    q=svg('path',{class:cls,d:line,role:fixed?'img':'button',...fixed?{}:{tabindex:0}});if(hex[puzzle][state[i]])q.style.fill=hex[puzzle][state[i]];
    if(!fixed){q.onclick=()=>pick(i);q.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(i)}}}
   }else{
    q=el(fixed?'span':'button',{className:cls});q.style.background=hex[puzzle][state[i]]||'';if(fixed)q.setAttribute('role','img');else{q.type='button';q.onclick=()=>pick(i)}
   }
   q.dataset.at=i;q.setAttribute('aria-label',say(i,n));if(i===on)q.setAttribute('aria-current','true');box.append(q)
  });
  return box
 }
 const inks=onclick=>{
  const list=Object.entries(kit.inks),box=el('div',{className:'cs-colours'+(list.length===4?' four':''),role:'group','aria-label':t('inks')});
  for(const [c,word] of list){const b=button('',()=>onclick(c),'');b.setAttribute('aria-label',cap(t(word)));b.style.setProperty('--c',hex[puzzle][c]);b.dataset.ink=c;b.append(el('span',{textContent:cap(t(word))}));box.append(b)}
  return box
 };
 // What to do next, given everything typed so far.
 function move(){
  const d=draft(),left=unfinished(d);
  if(left!==undefined){d.view='type';d.side=left;d.spot=spotsOf(left).find(i=>d.typed[i]==='?');return colours()}
  const r=kit.settle(d.typed,d.side,t);if(r.guess&&purpose==='solve')options.guess?.(r.guess);
  if(r.wrong){Object.assign(d,{view:'type',side:0,spot:-1,again:true});return colours(t(r.wrong,r.more))}
  if(r.ask!==undefined){d.view='ask';d.spot=r.ask;return colours()}
  // On a small phone they've scrolled down to the colours by now.
  d.view='check';colours();host.scrollIntoView?.({block:'start'})
 }
 const undo=()=>{const d=draft();d.typed[d.extras.pop()]='?';keepDraft();move()};
 const tops=()=>{if(puzzle==='3x3')for(const f of 'UD')for(const i of skip4)draft().typed[at(f,i)]='?'};
 const recheck=()=>{const d=draft();tops();Object.assign(d,{again:true,view:'type',side:0,spot:-1,extras:[]});keepDraft();colours(t('oneWrong'))};
 function ink(c){
  const d=draft();if(d.spot<0)return;const spot=d.spot;d.typed[spot]=c;
  if(d.view==='ask'){
   // Nothing has these four sides and this colour here, so keep the sides and ask for this sticker again.
   if(kit.settle(d.typed,d.side,t).wrong){d.typed[spot]='?';return colours(t('cantGo',cap(t(kit.inks[c]))),true)}
   d.extras.push(spot);keepDraft();return move()
  }
  // A side that's been put right changes what was asked for, so the top and bottom are forgotten.
  d.extras=[];tops();keepDraft();
  if(d.again){d.spot=-1;return colours()}
  const next=spotsOf(d.side).find(i=>d.typed[i]==='?');if(next!==undefined){d.spot=next;return colours()}
  move()
 }
 function colours(note,doubt){
  const d=draft(),at3=puzzle==='3x3'?d.spot/9|0:0,title=t('colours'),again=()=>loose(d)?button(t('restart'),()=>{const go=()=>{restart();colours()};if([0,1,2,3].flatMap(spotsOf).filter(i=>d.typed[i]!=='?').length<6)go();else sure(t('clear'),t('clearSay'),t('clearIt'),go)},'quiet','restart'):null;
  if(d.view==='check'){
   const r=kit.settle(d.typed,0,t);if(!r.cube){d.view='type';return move()}const s=kit.show;
   return put(title,note,el('div',{className:'panel sheet'},el('p',{className:'say',textContent:t(s.match)}),
     el('div',{className:'cs-pair'},...s.sides?s.sides.map(k=>el('figure',{},side(t('side',k+1),kit.all(k),r.cube,{flat:kit.flat(k)}),el('figcaption',{textContent:t('side',k+1)}))):s.cells.map((cells,k)=>el('figure',{},side(t(k?'bottom':'top'),cells,r.cube),el('figcaption',{textContent:t(s.says[k])})))),
     button(t('yes'),()=>finish(r.cube),'pill','yes'),d.extras.length?button(t('changeLast'),undo,'wide','undo'):null,button(t('no'),recheck,'wide','no')),again())
  }
  if(d.view==='ask'){
   const top=at3===0;
   return put(title,note,el('div',{className:'panel sheet'},el('p',{className:'say',textContent:t(top?'bigU':'bigD')}),side(t(top?'top':'bottom'),Array.from({length:9},(_,i)=>at3*9+i),d.typed,{on:d.spot,pick:()=>{}}),el('p',{className:'hint',textContent:t('one')}),inks(ink),
     d.extras.length?button(t('backOne'),undo,'wide','undo'):null,doubt?button(t('sure'),recheck,'wide','sure'):null),again())
  }
  const left=unfinished(d),steps=el('div',{className:'cs-steps',role:'group','aria-label':t('steps')});
  for(const k of [0,1,2,3]){
   const b=button(full(d,k)&&k!==d.side?'✓':String(k+1),()=>{d.side=k;d.spot=d.again?-1:spotsOf(k).find(i=>d.typed[i]==='?')??-1;colours()},k===d.side?'on':'');b.setAttribute('aria-label',t('side',k+1));b.disabled=!full(d,k)&&k!==d.side&&k!==left&&!d.again;if(k===d.side)b.setAttribute('aria-current','step');steps.append(b)
  }
  const was=view.activeElement?.dataset;
  put(title,note,el('div',{className:'panel sheet'},steps,el('p',{className:'say',textContent:t(kit.holds[d.side])}),side(t('side',d.side+1),kit.all(d.side),d.typed,{on:d.spot,flat:kit.flat?.(d.side),pick:i=>{d.spot=i;colours()}}),
    el('p',{className:'hint',textContent:t(d.spot<0?'tapSquare':'tapColour')}),inks(ink),d.again||left===undefined?button(t('again'),move,'pill','check'):full(d,d.side)?button(t('next',left+1),move,'pill','next'):null),again());
  // The same button is still under a keyboard's finger.
  if(was?.ink)view.querySelector('[data-ink="'+was.ink+'"]')?.focus({preventScroll:true});else if(was?.at)view.querySelector('[data-at="'+was.at+'"]')?.focus({preventScroll:true})
 }
 // It's all there. A 3×3's letters are changed to the way round that the solver and the saved ones have them.
 function finish(whole,scanned){
  const cube=puzzle==='3x3'?options.toGame(whole):whole;
  if(purpose!=='solve'&&same(whole))return scanned?go('ways',t('solvedOne')):colours(t('solvedOne'));
  if(purpose==='save'){given={cube,scanned};return go('name')}
  // The Pyraminx's own page lets go of its colours, once it has an answer to them.
  const p=puzzle;if((p!=='pyraminx'||purpose==='time')&&!scanned)used(p);options.done({puzzle:p,cube})
 }

 // The name, and what's done with it. `cube` is asked for when it's wanted, as the turns may still be changing.
 function saving(form,get){
  // Every one has a name of its own already, so there's only Save to press.
  const named=el('p',{className:'called',hidden:true}),save=el('button',{type:'submit',className:'pill',textContent:t('save')}),problem=el('p',{className:'error',role:'alert',hidden:true});
  const direct=['teach','time'].includes(purpose);let had=null;form.append(named,save,problem);
  const sync=()=>{const v=get();had=v&&!direct?options.find(puzzle,v.cube):null;save.disabled=!v;save.textContent=t(direct?'go':had?'exists':'save');named.hidden=direct||!v;if(!named.hidden){const c=el('canvas',{'aria-hidden':'true'});options.art?.tile?.(c,puzzle,v.cube);named.replaceChildren(c,el('b',{textContent:root.ScrambleNames.saved(puzzle,v.cube)}))}};
  form.onsubmit=async e=>{
   e.preventDefault();const v=get();if(!v||closed)return;
   // A save can take a moment. By then they may be on another puzzle, or have changed this one, and that's left alone.
   const p=puzzle,d=drafts[p],was=d?.typed.join('');
   const finished=()=>{if(!v.typed){if(texts[p]===v.text)delete texts[p]}else if(drafts[p]===d&&d?.typed.join('')===was)used(p)};
   if(direct){finished();return options.done({...v,puzzle})}
   if(had){const {id}=had;finished();return options.saved(puzzle,id)}
   const mine=turn;problem.hidden=true;save.disabled=true;save.textContent=t('saving');
   try{const id=await options.add(p,v);if(!id)throw Error('storage');finished();if(mine===turn&&!closed)options.saved(p,id)}
   catch(err){console.error(err);if(mine!==turn||closed)return;problem.textContent=t(err.message==='worker'?'unready':'storage');problem.hidden=false;sync()}
  };
  sync();return {sync,save}
 }
 const picture=cube=>{const c=el('canvas',{width:252,height:280,'aria-hidden':'true'});options.art?.cube(c,cube);return el('div',{className:'shown'},c)};
 function naming(){
  if(!given)return go('ways');const form=el('form',{className:'panel'},picture(given.cube));put(t('calledIt'),'',form);saving(form,()=>({cube:given.cube,typed:!given.scanned})).save.focus()
 }
 function moves(note){
  const pyra=puzzle==='pyraminx',box=el('textarea',{rows:3,placeholder:pyra?"R L' U B u":"R L' U2 F",value:texts[puzzle]||'',spellcheck:false,'aria-label':t('moves')}),status=el('div',{'aria-live':'polite'});box.setAttribute('autocapitalize',pyra?'none':'characters');
  const form=el('form',{className:'panel'},el('p',{textContent:t(pyra?'framePyraminx':'frame')}),el('small',{textContent:t(pyra?'syntaxPyraminx':'syntax')}),box,status);put(t('moves'),note,form);
  let got=null;const part=saving(form,()=>got);
  const check=()=>{
   // A whole message that somebody sent, or the link out of one. What goes in the box is only its turns, and the puzzle is the one they're for.
   if(/#scramble|[:：]/.test(box.value)){
    const share=v=>root.ScrambleShare?.read(box.value,v)||{error:'missing'};let r=share();if(r.error==='puzzle')r=share({puzzle});
    if(!r.error&&puzzles.includes(r.puzzle)){
     const words=r.turns.join(' ');if(r.puzzle===puzzle)box.value=words;
     else{delete texts[puzzle];puzzle=r.puzzle;texts[puzzle]=words;options.pick?.(puzzle);return void go('moves')}
    }else if(/#scramble/.test(box.value)){texts[puzzle]=box.value;got=null;status.replaceChildren(el('p',{className:'error',textContent:t('badShare')}));return part.sync()}
   }
   const text=texts[puzzle]=box.value;got=null;status.replaceChildren();
   if(text.trim()){const r=options.read(puzzle,text);if(r.error)status.append(el('p',{className:'error',textContent:t(r.error)+(r.at?' '+r.at+' · '+r.token:'')}));else{got={cube:r.cube,scramble:r.scramble,text};status.append(picture(r.cube));if(r.plain)status.append(el('p',{className:'hint plain',textContent:t('wide',r.plain)}))}}
   part.sync()
  };
  box.oninput=check;check();box.focus()
 }
 if(options.sent)texts[puzzle]=options.sent;
 go(options.start||'ways',options.note||(options.sent?t('sent'):''));
 return {light(){view.querySelector('.heavy')?.remove()},close(){closed=true;turn++;stopScan();shell.remove()}}
}
root.CubeEnter=Object.freeze({mount,busy:()=>Object.values(drafts).some(loose),
 // Colours that couldn't be kept on the device, so they'd go if the page were reloaded.
 unkept:()=>Object.values(drafts).some(d=>loose(d)&&d.lost()),get last(){return last},forget(puzzle){for(const k in drafts)if(!puzzle||k===puzzle)delete drafts[k]}})
})(globalThis);

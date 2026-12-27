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
const slices='MES';
// M follows L, E follows D, S follows F. Keep the solver's outer move set unchanged.
function layerInfo(move){
 const middle=slices.indexOf(move[0]),f=middle<0?sides.indexOf(move[0]):[1,3,4][middle];
 return {axis:f>>1,sign:f%2?-1:1,slice:middle>=0}
}
function turn(state,move){
 const {axis,sign,slice}=layerInfo(move);
 for(let k=move.endsWith('2')?2:move.endsWith("'")?3:1;k;k--){
  const next=state.slice();
  points.forEach((p,i)=>{
   if(slice?p[axis]!==0:p[axis]*sign<1)return;
   const q=p.slice(),a=(axis+1)%3,b=(axis+2)%3;
   q[a]=sign*p[b];q[b]=-sign*p[a];
   next[points.findIndex(r=>r.every((v,j)=>v===q[j]))]=state[i]
  });
  state=next
 }
 return state
}
const strings=`
Middle layers cost 2 turns each. M follows L, E follows D and S follows F.|Mae pob tro haen ganol yn cyfrif fel 2 dro. Mae M yn dilyn L, E yn dilyn D ac S yn dilyn F.|中层每次算 2 步。M 与 L 同向，E 与 D 同向，S 与 F 同向。|中層の回転は各2手。M は L、E は D、S は F と同じ向きです。|Cada giro de capa central cuenta como 2. M sigue a L, E a D y S a F.
Home view|Golwg wreiddiol|初始视角|視点を戻す|Vista inicial
Hidden faces|Wynebau cudd|隐藏面|裏側の面|Caras ocultas
Drag any row or column. Drag the background to look around. Match F.|Llusga unrhyw res neu golofn. Llusga’r cefndir i edrych o gwmpas. Cyfateba F.|拖动任意行或列，拖动背景旋转视角。让正面 F 与目标相同。|行や列をドラッグして回そう。背景をドラッグして視点を変え、正面 F を見本に合わせよう。|Arrastra cualquier fila o columna. Arrastra el fondo para mirar alrededor. Iguala la cara F.
Match the small target on the large cube. The clock stops when all nine squares match.|Copïa’r patrwm bach ar y ciwb mawr. Mae’r cloc yn stopio pan fydd pob un o’r naw sgwâr yn cyfateb.|在大魔方上拼出左边的小图案。九个色块全部相同时，计时自动停止。|大きなキューブで小さな見本と同じ模様を作ろう。9マスがすべて合うとタイマーが止まります。|Copia el modelo pequeño en el cubo grande. El reloj se para cuando coinciden las nueve casillas.
Using a real cube? Tap the tick under the target when you finish. Only on-screen turns are counted.|Yn defnyddio ciwb go iawn? Tapia’r tic o dan y patrwm ar ôl gorffen. Dim ond y troadau ar y sgrin sy’n cael eu cyfrif.|用实体魔方时，完成后点目标下方的勾。只统计屏幕上的转动步数。|実物のキューブを使うときは、完成したら見本の下のチェックを押してね。手数は画面上の操作だけを数えます。|¿Usas un cubo real? Pulsa la marca bajo el modelo al terminar. Solo se cuentan los giros en pantalla.
Turn on Beat the clock before picking a face. After the countdown, the target appears and the clock starts. Reset starts the same face again from zero.|Dewisa Ras yn erbyn y cloc cyn dewis patrwm. Ar ôl y cyfri i lawr, bydd y patrwm yn ymddangos a’r cloc yn dechrau. Mae ailosod yn dechrau’r un patrwm eto o sero.|选图案前开启计时挑战。倒计时结束后显示目标并开始计时。重置会从零开始重试同一图案。|見本を選ぶ前にタイムアタックをオンにしよう。カウントダウンが終わると見本が現れ、計測が始まります。リセットすると同じ問題で0秒から再スタートします。|Activa Contrarreloj antes de elegir una cara. Tras la cuenta atrás aparece el modelo y empieza el tiempo. Al reiniciar, vuelves a empezar la misma cara desde cero.
Choose a level to start the clock straight away. Reset clears the cube but the clock keeps running. Pause hides both faces.|Dewisa lefel i ddechrau’r cloc ar unwaith. Mae ailosod yn clirio’r ciwb ond mae’r cloc yn dal i redeg. Mae oedi’n cuddio’r ddau wyneb.|选好难度后立即开始计时。重置魔方时计时继续。暂停时两个图案都会隐藏。|レベルを選ぶとすぐに計測が始まります。キューブをリセットしても時計は進みます。一時停止すると両方の面が隠れます。|Elige un nivel y el reloj empezará al instante. Al reiniciar el cubo, el reloj sigue en marcha. La pausa oculta ambas caras.
Draw a face, then tap Try my design. Go back to keep editing. Practice times do not count towards records.|Llunia batrwm, yna tapia Rhoi cynnig ar fy nyluniad. Dos yn ôl i barhau i olygu. Nid yw amseroedd ymarfer yn cyfrif tuag at recordiau.|画好图案后，点“挑战我的设计”。返回即可继续编辑。练习时间不计入纪录。|模様を描いたら「自分のデザインに挑戦」を押してね。戻ると編集を続けられます。練習タイムは記録に入りません。|Dibuja una cara y pulsa Probar mi diseño. Vuelve atrás para seguir editando. Los tiempos de práctica no cuentan para los récords.
Only your first time at each level counts towards the daily total. You can practise as often as you like.|Dim ond dy amser cyntaf ar bob lefel sy’n cyfrif tuag at gyfanswm y dydd. Gelli di ymarfer faint fynni di.|每天每关只有第一次的用时计入总成绩。之后可无限练习。|各レベルの初回タイムだけがその日の合計に入ります。その後は何度でも練習できます。|Solo el primer tiempo de cada nivel cuenta para el total del día. Puedes practicar todas las veces que quieras.
Animated solution|Datrysiad wedi’i animeiddio|动画解法|解き方のアニメーション|Solución animada
Watch the solution|Gwylia’r ateb|观看解法|解き方を見る|Ver la solución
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
Tap a cube to solve it or watch the solution. Tap a colour to draw.|Tapia giwb i’w ddatrys neu i wylio’r ateb. Tapia liw i dynnu llun.|点一个魔方来挑战或观看解法。点颜色开始绘画。|キューブをタップして挑戦するか、解き方を見よう。色をタップして描こう。|Toca un cubo para resolverlo o ver la solución. Toca un color para dibujar.
Start picture again?|Dechrau’r llun eto?|重新开始这幅图？|この絵をやり直す？|¿Reiniciar esta imagen?
Clear ticks, time and moves for this picture only.|Clirio’r ticiau, yr amser a’r troadau ar gyfer y llun hwn yn unig.|只清除此图的勾选、时间和步数。|この絵のチェック、時間、手数だけを消します。|Borra las marcas, el tiempo y los giros solo de esta imagen.
Total time|Cyfanswm yr amser|总用时|合計タイム|Tiempo total
Total moves|Cyfanswm y troadau|总步数|合計手数|Giros totales
Minimum moves|Lleiafswm y troadau|最少步数|最少手数|Giros mínimos
Cube breakdown|Manylion pob ciwb|各魔方详情|キューブ別の記録|Resultados por cubo
Slowest first|Yr arafaf gyntaf|用时最长的在前|時間が長い順|Los más lentos primero
Most extra moves first|Y nifer mwyaf o droadau ychwanegol gyntaf|超出最少步数最多的在前|余分な手数が多い順|Más giros de sobra primero
Tap a cube to retry it. Your previous score is safe.|Tapia giwb i roi cynnig arall arno. Mae dy sgôr flaenorol yn ddiogel.|点一个魔方重试。原成绩会保留。|キューブをタップして再挑戦。前の記録は保護されます。|Toca un cubo para volver a intentarlo. Tu puntuación anterior está a salvo.
Improve a cube|Gwella dy sgôr ar giwb|挑战单个魔方|キューブに再挑戦|Mejorar un cubo
Tap a cube in the picture to retry it.|Tapia giwb yn y llun i roi cynnig arall arno.|点图中的魔方重试。|絵の中のキューブをタップして再挑戦。|Toca un cubo de la imagen para volver a intentarlo.
New score!|Sgôr newydd!|新成绩！|記録更新！|¡Nueva puntuación!
Previous score kept|Cadwyd y sgôr flaenorol|已保留原成绩|前の記録を保持しました|Se mantiene la puntuación anterior
Previous score|Sgôr flaenorol|原成绩|前の記録|Puntuación anterior
Which score should count?|Pa sgôr ddylai gyfrif?|保留哪个成绩？|どちらの記録を使う？|¿Qué puntuación quieres conservar?
Keep previous|Cadw’r sgôr flaenorol|保留原成绩|前の記録を残す|Conservar la anterior
Use this solve|Defnyddio’r cynnig hwn|使用本次成绩|今回の記録を使う|Usar este intento
Retry this cube|Rhoi cynnig arall ar y ciwb hwn|重试此魔方|このキューブに再挑戦|Reintentar este cubo
This cube needs no turns.|Does dim angen troi’r ciwb hwn.|此魔方无需转动。|このキューブは回す必要がありません。|Este cubo no necesita giros.
Congratulations!|Llongyfarchiadau!|恭喜你！|おめでとう！|¡Enhorabuena!
Solve method not recorded|Dull datrys heb ei gofnodi|未记录解题方式|解き方の記録なし|Método sin registrar
Solution use not recorded|Defnydd o’r ateb heb ei gofnodi|未记录是否查看解法|手順を見たか不明|Consulta de solución sin registrar
Solved on screen|Wedi datrys ar y sgrin|全部在屏幕上完成|すべて画面で完成|Resuelto en pantalla
Solved with a physical cube|Wedi datrys gyda chiwb go iawn|全部用实体魔方完成|すべて実物のキューブで完成|Resuelto con cubo físico
Screen and physical cube|Ar y sgrin a gyda chiwb go iawn|屏幕和实体魔方|画面と実物のキューブ|Pantalla y cubo físico
No turns needed|Dim angen troi|无需转动|回転は不要です|Sin giros
No solution viewed|Heb weld yr ateb|未查看解法|手順を見ずに完成|Sin consultar la solución
Moves not recorded|Troadau heb eu cofnodi|未记录步数|手数の記録なし|Giros sin registrar
Picture complete!|Llun wedi’i gwblhau!|拼图完成！|絵が完成！|¡Imagen completada!
On-screen turns only|Troadau ar y sgrin yn unig|仅统计屏幕上的步数|画面上の手数のみ|Solo giros en pantalla
Solution viewed|Wedi gweld yr ateb|已查看解法|手順を確認済み|Solución consultada
Back to picture|Yn ôl i’r llun|返回拼图|絵に戻る|Volver a la imagen
Time includes watching the solution. Only completed cubes count.|Mae’r amser yn cynnwys gwylio’r ateb. Dim ond ciwbiau wedi’u cwblhau sy’n cyfrif.|时间包括观看解法的时间。只统计已完成的魔方。|手順を見る時間も含みます。完成したキューブだけを合計します。|El tiempo incluye ver la solución. Solo cuentan los cubos completados.
1 Cube|1 Ciwb|1 个魔方|1個|1 cubo
Single Cube|Un ciwb|单个魔方|キューブ1個|Un cubo
Reset cube and timer|Ailosod y ciwb a’r amserydd|重置魔方和计时器|キューブとタイマーをリセット|Reiniciar cubo y cronómetro
Reset cube|Ailosod y ciwb|重置魔方|キューブをリセット|Reiniciar cubo
I matched it on my cube|Wedi llwyddo ar fy nghiwb|我用实体魔方拼好了|実物のキューブで完成|Lo hice con mi cubo
Try my design|Rhoi cynnig ar fy nyluniad|挑战我的设计|自分のデザインに挑戦|Probar mi diseño
Edit design|Golygu’r dyluniad|编辑设计|デザインを編集|Editar diseño
Start practice timer|Dechrau amserydd ymarfer|开始练习计时|練習タイマーを開始|Iniciar cronómetro de práctica
Hide targets and start the timer after 3 seconds.|Cuddio’r patrymau a dechrau amseru ar ôl 3 eiliad.|隐藏目标，倒计时3秒后开始计时。|見本を隠し、3秒後に計測開始。|Oculta los objetivos e inicia el cronómetro tras 3 segundos.
Match the face|Copïa’r wyneb|拼出图案|見本に合わせる|Copia la cara
Beat the clock|Ras yn erbyn y cloc|计时挑战|タイムアタック|Contrarreloj
Fewest moves|Lleiaf o symudiadau|最少步数|最少手数|Menos giros
Daily challenge|Her ddyddiol|每日挑战|今日のチャレンジ|Reto diario
Free play|Chwarae rhydd|自由创作|自由に遊ぶ|Juego libre
Start solved. Front face (F) green, Upper face (U) white, Right face (R) red. Match only the front.|Dechreua gyda’r ciwb wedi’i ddatrys. Blaen (F) gwyrdd, Uchaf (U) gwyn, De (R) coch. Copïa’r blaen yn unig.|从还原的魔方开始。绿面朝前，白面朝上，红面朝右。只需拼出正面。|そろった状態で緑を手前、白を上、赤を右に。正面だけを合わせよう。|Empieza con el cubo resuelto. Verde al frente, blanco arriba y rojo a la derecha. Copia solo la cara frontal.
Minimum turns|Lleiafswm troadau|最少转动次数|最少手数|Giros mínimos
Swipe any row or column.|Llithra unrhyw res neu golofn.|滑动任意一行或一列。|どの行や列でもスワイプできます。|Desliza cualquier fila o columna.
Target face|Nod|目标|見本|Objetivo
Your cube|Dy giwb|你的魔方|自分のキューブ|Tu cubo
This also controls sharing cube results and moves.|Mae hyn hefyd yn rheoli rhannu canlyniadau a symudiadau’r ciwb.|此设置也控制成绩和转动步骤的分享。|結果と手順の共有もここで管理します。|También controla el uso compartido de resultados y giros.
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
Opposite turns cancel. R R counts as R2, R R R counts as three turns and four identical turns cancel. Undo reverses your last tap or swipe.|Mae troadau croes yn canslo. Mae R R yn cyfrif fel R2, mae R R R yn cyfrif fel tri thro ac mae pedwar tro unfath yn canslo. Mae Dadwneud yn gwrthdroi’r tap neu’r llithriad olaf.|反向转动相互抵消。R R 算 R2，R R R 算三步，连续四次相同转动抵消。撤销会退回最后一次点击或滑动。|逆向きの回転は相殺されます。R R は R2、R R R は3手、同じ回転4回は0手です。元に戻すと最後のタップかスワイプを取り消します。|Los giros opuestos se anulan. R R cuenta como R2, R R R son tres giros y cuatro giros iguales se anulan. Deshacer revierte el último toque o deslizamiento.
Your solution|Dy ateb di|你的解法|あなたの手順|Tu solución
Your time|Dy amser di|你的用时|あなたのタイム|Tu tiempo
Share your result with your time and on-screen moves. Daily practice results stay private.|Rhanna dy ganlyniad gyda dy amser a dy symudiadau ar y sgrin. Mae canlyniadau ymarfer Pump y Dydd yn aros yn breifat.|分享成绩时会包含用时和屏幕上的转动步骤。每日练习成绩不分享。|タイムと画面上の手順を含む結果を共有できます。毎日の練習結果は共有できません。|Comparte tu resultado con el tiempo y los giros en pantalla. Los resultados de práctica del reto diario son privados.
Free play reset colour|Lliw ailosod Chwarae rhydd|自由创作重置颜色|自由に遊ぶときのリセット色|Color de reinicio del juego libre
Reset face|Ailosod yr wyneb|重置图案|面をリセット|Reiniciar cara
Reset fills all nine squares. Undo restores your drawing.|Mae ailosod yn llenwi’r naw sgwâr. Mae Dadwneud yn adfer dy lun.|重置会填满九格。撤销可恢复你的图案。|リセットすると9マスが同じ色になります。元に戻すと絵が戻ります。|Reiniciar rellena las nueve casillas. Deshacer recupera tu dibujo.
In challenges, Reset uses the target’s centre colour.|Mewn heriau, mae ailosod yn defnyddio lliw canol y patrwm.|挑战中，重置使用目标中心块的颜色。|チャレンジでは見本の中央の色にリセットされます。|En los retos, se reinicia con el color del centro del modelo.
Move sequence|Dilyniant y symudiadau|转动公式|手順|Secuencia de giros
Clockwise|Clocwedd|顺时针|時計回り|Horario
Counter-clockwise|Gwrthglocwedd|逆时针|反時計回り|Antihorario
Half turn|Hanner tro|半圈|半回転|Media vuelta
Tap R for clockwise or R′ for anticlockwise, looking straight at the right face. Tap twice for R2.|Wrth edrych yn syth ar yr wyneb dde, tapia R i droi’n glocwedd neu R′ i droi’n wrthglocwedd. Tapia ddwywaith am R2.|正对右面时，点 R 顺时针转，点 R′ 逆时针转。连点两次即为 R2。|右面を正面から見て、R は時計回り、R′ は反時計回り。2回押すと R2。|Mirando la cara derecha de frente, toca R para girar en sentido horario o R′ en sentido antihorario. Toca dos veces para R2.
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
const refreshTip=()=>{
 if(!inkEnabled){
  const tip=tr('Tap a cube to solve it. Drag to scroll. Tap a colour to draw.');
  $('brushHint').textContent=tip;g.setAttribute('aria-label',tip)
 }
};
refreshTip();
$('language').addEventListener('click',refreshTip);
$('palette').addEventListener('click',refreshTip);
$('zoomPaint').addEventListener('click',refreshTip);

const dailyNotice=document.createElement('p');
dailyNotice.textContent='This also controls sharing cube results and moves.';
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
#pictureResults{width:min(96vw,490px);max-height:95dvh;text-align:center;padding:14px;overscroll-behavior:contain}
#pictureResults .bar h2{font-size:21px;margin:0}
#pictureResults p{margin:9px 0;font-size:15px}
#pictureResults>button{width:100%;margin:7px 0;min-height:46px}
#finalPicture{width:min(100%,41dvh);display:block;aspect-ratio:1;margin:12px auto;border:3px solid #172947;border-radius:10px}
.pictureStats{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px auto}
.pictureStats button{display:flex;flex-direction:column;background:#edf4ff;gap:4px;font-size:14px;min-width:0;padding:8px 3px}
.pictureStats button.chosen{background:#ffdf47}
.pictureStats b{font-size:clamp(15px,4.6vw,22px);font-variant-numeric:tabular-nums}
.pictureRows{display:grid;gap:10px;padding:4px 0}
.pictureRows button{display:grid;grid-template-columns:52px 1fr auto;gap:9px;text-align:left;padding:9px;font-weight:normal;font-size:14px;line-height:1.45;align-items:center}
.pictureRows button:disabled{opacity:.78;box-shadow:none}
.pictureRows canvas{width:52px;border:2px solid;border-radius:7px}
.pictureRows strong{color:#126550}
.tileStats button[data-view],#enlarge .tileStats button[data-view]{font-size:14px;background:white;border:1px solid #8cbcb2;padding:4px 7px;min-height:42px}
.tileProgress button[data-view=result]{display:block;width:100%;background:#ffdf47;margin:6px auto}
#pictureResults.winner .retryHint{font-size:13px;font-weight:650;color:#214776;margin:4px 0}
#finalPicture[role=button]{cursor:pointer;touch-action:manipulation}
#pictureResults.winner>button[data-view=time]{background:#e1f4ff;color:#153567;font-weight:750;text-decoration:none}
#solo .chooseScore{padding:9px;background:#e6f2ff;border-radius:14px;margin:10px 0}
#solo .chooseScore button{flex-direction:column;min-height:66px}
#solo .chooseScore small{font-variant-numeric:tabular-nums}
#solo .podium{background:radial-gradient(ellipse at top,#275397,#14284b);color:white;padding:10px 8px;border-radius:18px;margin-bottom:10px}
#solo .podium strong{display:block;font-size:22px;color:#ffdf47;margin-bottom:3px}
#solo .podium .cup{font-size:29px;display:block}
#solo .resultFacts{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:6px;margin:9px 0}
#solo .resultFacts span{padding:6px 10px;border-radius:12px;background:#ddf6ef;font-weight:bold;font-size:14px;color:#115343}
#solo .resultFacts span+span{background:#e5efff;color:#173154}
#solo .dailyMethod{font-weight:normal;display:block;font-size:13px;text-align:left;margin-top:4px}
#pictureSave a{display:block;padding:12px}

#pictureResults.winner{padding:0 14px 12px;background:#f6fbff;border:3px solid #172947;border-radius:24px;max-height:96dvh;box-shadow:0 6px #172947,0 22px 70px #07183155}
#pictureResults.winner::backdrop{background:rgba(9,24,49,.72)}
.winner .victory{margin:0 -14px;position:relative;isolation:isolate;overflow:hidden;background:radial-gradient(ellipse at top,#275397,#14284b);padding:8px 12px 13px;color:white}
.winner .victory h2{color:#ffdf47;font-size:clamp(21px,6.5vw,31px);line-height:1.15;margin:3px 0 4px;letter-spacing:-.02em}
.winner .victory strong{font-size:14px}
.winner .victory button{position:absolute;right:7px;top:7px;border:0;background:#ffffff21;box-shadow:none;color:white;width:42px;min-height:42px;font-size:26px;padding:0}
.winner .cup{display:block;font-size:39px;line-height:1.12}
.winner .cup:before,.winner .cup:after{content:'✦';color:#ffdc45;font-size:21px;vertical-align:middle;margin:0 13px}
.victory i{position:absolute;z-index:-1;width:6px;height:12px;border-radius:2px;transform:rotate(var(--spin))}
@media(prefers-reduced-motion:no-preference){
 .winner .cup{animation:cupRise .65s ease-out}
 .victory i{animation:sprinkle 1.3s ease-out backwards;animation-delay:var(--delay)}
 @keyframes cupRise{0%{transform:scale(.4) rotate(-15deg)}65%{transform:scale(1.17) rotate(6deg)}}
 @keyframes sprinkle{from{transform:translateY(-125px) rotate(-280deg)}}
}
#pictureResults.winner #finalPicture{width:min(100%,max(130px,calc(93dvh - 434px)),340px);margin:12px auto;border:4px solid white;box-shadow:0 0 0 2px #172947,0 4px 0 #172947;border-radius:12px;image-rendering:pixelated}
.winner .pictureStats{margin:10px 0 6px}
.winner .pictureStats button{background:#e4efff;border:0;box-shadow:none;min-height:56px;color:#14294b;padding:6px 2px;font-size:13px;gap:2px}
.winner .pictureStats button+button{background:#d6f6ee}
.winner .pictureStats b{font-size:clamp(19px,5.8vw,26px)}
#pictureResults.winner p{margin:5px 0}
.winner .solveInfo{display:flex;align-items:center;justify-content:center;gap:4px 12px;flex-wrap:wrap;font-weight:650;font-size:13px;color:#24496a}
#pictureResults.winner>button.primary{font-size:18px;min-height:50px;margin:10px 0 4px}
#pictureResults.winner>button[data-view=time]{font-size:14px;min-height:40px;margin:4px 0 0;border:none;box-shadow:none;background:transparent;text-decoration:underline}
@media(max-height:660px){
 .winner .cup{font-size:28px}
 .winner .victory{padding:5px 8px 7px}
 #pictureResults.winner #finalPicture{margin:8px auto}
}
@media(orientation:landscape) and (max-height:530px){
 #pictureResults.winner[open]{width:94vw;display:grid;grid-template-columns:37% 1fr;gap:0 14px;padding-right:24px;align-items:center}
 .winner .victory{grid-column:1/-1;margin-right:-24px}
 .winner .cup{display:none}
 #pictureResults.winner #finalPicture{grid-column:1;grid-row:2/8;width:min(94%,58dvh)}
}

#tileChallenge{width:min(98vw,540px);max-width:98vw;max-height:97dvh;overscroll-behavior:contain;padding:0;border-radius:20px;border:3px solid #172947;color:#172947}
#tileChallenge #solo{border:0;box-shadow:none}
#tileChallenge #solo .bar{margin-bottom:5px}
#tileChallenge #solo .running{margin:0}
#tileChallenge #solo .watch{margin-top:8px}
#tileChallenge #solo .bar h2{font-size:19px}
.tileSurface{position:relative;min-width:0}
#enlarge:not(.preview) .tileSurface{width:max-content}
.tileTicks{position:absolute;inset:0;pointer-events:none;display:grid;grid-template-columns:repeat(var(--columns),1fr);grid-template-rows:repeat(var(--columns),1fr);container-type:inline-size}
.tileTicks i{font:900 clamp(11px,3.2cqw,22px)/1 system-ui;display:grid;place-items:center;justify-self:end;align-self:start;color:white;background:#00644e;border:1.5px solid white;border-radius:50%;width:1.35em;height:1.35em;margin:2px;box-shadow:0 1px 3px #15294199}
.tileSurface:has(#grid:not(.scrollOnly)) .tileTicks{display:none}
.tileProgress{text-align:center;padding:5px 0;color:#172947;font-size:14px}
.tileStats{display:flex;flex-wrap:wrap;gap:5px;justify-content:space-between;align-items:center;padding:3px 6px;font-weight:bold;font-variant-numeric:tabular-nums;background:#def6ef;border-radius:12px}
.tileStats strong{color:#005748}
.tileStats button,#enlarge .tileStats button{font-size:20px;min-height:40px;min-width:40px;padding:2px;box-shadow:none}
@media print{.tileTicks,.tileProgress{display:none!important}}
#soloLaunch{background:white;border:2px solid #365787;line-height:1.1}
body[data-one] main>section{display:flex;flex-direction:column;align-items:stretch;gap:10px}
body[data-one] main{width:min(96%,540px);max-width:none}
body[data-one] main>section>.board,body[data-one] main>section>aside,body[data-one] #extrasHome{display:none}
#solo{width:100%;min-width:0;padding:clamp(10px,3vw,18px);text-align:center;background:white}
#solo .bar h2{flex:1}
#solo .bar>span{width:44px}
#solo .turnTotal{display:flex;align-items:center;justify-content:center;font-size:15px;font-weight:bold;gap:9px;margin-top:10px}
#freeCount{background:#172947;color:#ffdf47;min-width:40px;border-radius:10px;font-size:21px;line-height:1.5}
#solo[data-phase=free] .end{margin:6px auto 0;width:100%}
#solo[data-phase=free] .edit{width:min(245px,33svh)}
#solo[data-phase=free] .swatch[aria-pressed=true]{outline-color:#172947}
#solo[data-phase=free] .swatch{min-height:44px}
@media(max-height:690px){
 #solo[data-phase=free] .bar,#solo[data-phase=free] p{margin:2px auto}
 #solo[data-phase=free] .edit{width:min(245px,29svh)}
}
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
#resetFacePrefs{margin:16px 0 8px;padding:12px;border-radius:15px;background:#eaf2fc;text-align:left}
#resetFacePrefs p{margin:8px 0 0;font-size:14px}
#resetFacePrefs .choices{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px;margin:10px 0}
#resetFacePrefs button{min-width:0;min-height:44px;padding:0;border-radius:10px;box-shadow:none;font-size:20px}
#resetFacePrefs button[aria-pressed=true]{outline:2px solid #172947;outline-offset:2px}
#resetFacePrefs i{display:inline-block;vertical-align:middle;margin-right:5px;width:20px;height:20px;border:2px solid #172947;border-radius:50%;background:var(--tile)}
#solo .route{display:flex;justify-content:center;flex-wrap:wrap;gap:5px;margin:12px 0 6px}
#solo[data-phase=finished] .played{flex-wrap:wrap;justify-content:center;white-space:normal}
#solo[data-phase=finished] .played b{margin:0}
#solo .played{display:flex;align-items:center;gap:8px;width:100%;min-width:0;overflow-x:auto;white-space:nowrap;overscroll-behavior-x:contain;scrollbar-width:thin;background:#e9f1fd;border-radius:12px;margin:9px 0;padding:5px 10px;min-height:43px;font:700 20px/1.3 monospace}
#solo .played>*{flex:none}
#solo .played>:first-child{margin-left:auto}
#solo .played>:last-child{margin-right:auto}
#solo .played b:last-child{background:#ffdf47;padding:2px 7px;border-radius:6px}
#solo .played small{font:600 14px system-ui;color:#405879}
#solo .route span{background:#dbebff;padding:5px 7px;border-radius:6px;font:700 17px monospace}
@media(max-width:370px){#solo .step{gap:4px;font-size:13px}}
#solo .end{margin:24px 0 4px auto}
#solo .edit{width:min(100%,245px);padding:6px;gap:6px}
#solo .swipeFace{touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab;position:relative;outline:3px solid #49bdaa;outline-offset:1px}
#solo .swipeFace:active{cursor:grabbing}
#solo .swipeFace .turning{box-shadow:inset 0 0 0 3px #172947,inset 0 0 0 5px white}
#solo .swipeFace[data-preview]::after{content:attr(data-preview);position:absolute;inset:50% auto auto 50%;transform:translate(-50%,-50%);padding:4px 10px;background:#172947;color:#ffdf47;border-radius:9px;font-size:20px;font-weight:bold;white-space:nowrap;pointer-events:none}
#solo .swipeHint{font-size:14px;color:#274768;line-height:1.3}
#solo .viewTools{display:flex;gap:6px;margin:10px auto;max-width:500px;align-items:stretch}
#solo .viewTools button{flex:auto;font-size:14px;padding:5px;min-width:40px;min-height:44px}
#solo .spacePlay{max-width:430px;margin:auto}
#solo .reference{display:flex;gap:10px;align-items:center;font-size:14px;font-weight:bold;justify-content:center}
#solo .reference .face{flex:none;width:75px;padding:3px;gap:2px;margin:3px 0}
#solo .reference button{background:#d7f6ee;font-size:14px;max-width:43%}
#solo .viewport{touch-action:none;cursor:grab;background:#edf6ff;border:1px solid #bbd2e7;border-radius:20px;margin:6px auto;position:relative}
#solo .viewport canvas{display:block;width:100%;max-width:min(40svh,390px);height:auto;touch-action:none;cursor:grab;margin:auto;user-select:none}
#solo .viewport canvas:active{cursor:grabbing}
#solo .viewport b:not(:empty){position:absolute;top:6px;left:6px;color:white;background:#172947;border-radius:8px;padding:4px 9px;pointer-events:none}
#solo .rear{display:flex;justify-content:space-evenly;font-weight:bold;font-size:14px}
#solo .rear .face{width:min(64px,14vw);margin:2px auto;padding:3px;gap:2px}
#solo #dragTip{font-size:14px}
#solo .duel{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.92fr);gap:15px;max-width:535px;align-items:center;margin:14px auto;font-weight:bold;font-size:15px;overflow-wrap:anywhere}
#solo .duel .face{width:100%;margin:9px auto}
#solo .duel .goal{max-width:135px;justify-self:center;width:100%}
#solo .duel button{width:100%;background:#d7f6ee;font-size:14px;min-height:50px}
#solo .turnKeys button{min-height:54px;font-size:19px}
#solo .turnKeys .side{touch-action:manipulation;font-weight:800;font-size:22px;gap:5px;padding:4px;white-space:nowrap}
#solo .turnKeys .side:nth-child(even){background:#e6effc}
#solo .turnKeys .side .dot{width:15px;height:15px}
#solo .timerOption{width:100%;margin:10px auto;min-height:50px}
#solo .running{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:9px;flex-wrap:wrap}
#solo .running button{min-width:88px}
#solo .running .clock{font-size:24px}
#solo .mode small{font-size:14px}
@media(max-width:410px){#solo .slots{gap:7px}#solo .mini{font-size:12px;padding:4px}#solo .swatch{min-height:42px}}
`;
document.head.append(style);
const box=document.createElement('div');box.hidden=true;box.className='panel';box.setAttribute('role','region');
box.id='solo';box.dataset.user='';box.setAttribute('aria-labelledby','soloHeading');$('sizeBox').after(box);
const modes={1:'Match the face',2:'Match the face',3:'Daily Five',4:'Free play'};
const sideNames=['Right face','Left face','Upper face','Bottom face','Front face','Back face'],dirs=['Clockwise','Counter-clockwise','Half turn'],arrows=['↻','↺','↻'],suffix=['',"'","2"];
const angles=['90°','90°','180°'];
const direction=i=>tr(dirs[i])+' ('+angles[i]+')';
const moveStrip=path=>path.length?`<div class="route" aria-label="${tr('Move sequence')}">${path.map(m=>'<span>'+m+'</span>').join(' ')}</div>`:'';
const hues=['Red','Orange','White','Yellow','Green','Blue'];
const startText='Start solved. Front face (F) green, Upper face (U) white, Right face (R) red. Match only the front.';
const originalPaint=paint.slice();
let customColours=false;
window.setSoloColours=changed=>{
 customColours=changed;
 [...colours].forEach((k,i)=>{paint[i]=changed?col[k]:originalPaint[i];hues[i]=names[k]})
};
function setupText(){
 if(!customColours)return tr(startText);
 return tr('Start solved and keep the cube facing you. Read each arrow looking at the named side.')+'<br>'+
 [4,2,0].map(i=>tr(sideNames[i])+' ('+sides[i]+') '+dot(i)+' '+tr(hues[i])).join(' · ')
}
const rule='Look straight at the named face. A half turn (180°) counts as one move.';
let mode,level,id,phase,history,hint,elapsed,started,tick,brush;
const button=(a,t,c='',attrs='')=>`<button data-do="${a}" class="${c}" ${attrs}>${t}</button>`;
const slots=(n,t)=>`<div class="slots" style="--n:${n}">${t}</div>`;
const dot=i=>`<i class="dot" style="--tile:${paint[i]}"></i>`;
const board=(s,edit=false,swipe=false)=>`<div class="face ${edit?'edit':swipe?'swipeFace':''}"${swipe?' aria-describedby="swipeHint"':''}>${[...s].map((v,i)=>{
 const k=colours.indexOf(v),attr=`style="--tile:${paint[k]}" aria-label="${i+1} · ${tr(hues[k])}"`;
 return edit?button('tile'+i,'','',attr):`<i role="img" ${attr}></i>`
}).join('')}</div>`;
function draw(title,body,back='home'){
 const focus=box.querySelector(':focus')?.dataset.do;
 box.innerHTML=`<div class="bar">${back?button(back,'←','',`aria-label="${tr('Back')}"`):'<span></span>'}<h2 id="soloHeading">${tr(title)}</h2><span aria-hidden="true"></span></div>${body}`;
 if(mode===5&&phase==='finished'){
  const close=box.querySelector('[data-do=picture]');
  close.textContent='×';close.setAttribute('aria-label',tr('Close'))
 }
 const strip=box.querySelector('.played');
 if(strip)strip.scrollLeft=strip.scrollWidth;
 const same=box.dataset.phase===phase;
 box.dataset.phase=phase;
 const next=same&&focus&&box.querySelector('[data-do="'+focus+'"]');
 if(next)next.focus({preventScroll:true});
 else {box.querySelector('h2').tabIndex=-1;box.querySelector('h2').focus({preventScroll:true})}
 if(!same&&!box.hidden){if(mode===5)tileDialog.scrollTop=0;else window.scrollTo(0,0)}
}
const soloTips=["Match the small target on the large cube. The clock stops when all nine squares match.", "Using a real cube? Tap the tick under the target when you finish. Only on-screen turns are counted.", "Turn on Beat the clock before picking a face. After the countdown, the target appears and the clock starts. Reset starts the same face again from zero.", "Choose a level to start the clock straight away. Reset clears the cube but the clock keeps running. Pause hides both faces.", "Draw a face, then tap Try my design. Go back to keep editing. Practice times do not count towards records.", "Only your first time at each level counts towards the daily total. You can practise as often as you like."];
const soloGuide=document.createElement('dialog');
soloGuide.className='pop';soloGuide.dataset.user='';soloGuide.setAttribute('aria-labelledby','soloGuideTitle');
document.body.append(soloGuide);
function showSoloGuide(){
 const part=(title,...tips)=>'<h3>'+tr(title)+'</h3>'+tips.map(t=>'<p>'+tr(t)+'</p>').join('');
 soloGuide.innerHTML='<div class="bar"><h2 id="soloGuideTitle">'+tr('How to play')+'</h2><button aria-label="'+tr('Close')+'">×</button></div>'+
 part('Match the face',setupText(),soloTips[0],'Swipe any row or column.','Tap R for clockwise or R′ for anticlockwise, looking straight at the right face. Tap twice for R2.',dragTip,sliceTip,rule,mergeTip,soloTips[1],'Share your result with your time and on-screen moves. Daily practice results stay private.')+
 part('Beat the clock',soloTips[2])+part('Daily Five',soloTips[3],soloTips[5])+part('Free play',soloTips[4],'Free play reset colour','Reset fills all nine squares. Undo restores your drawing.','In challenges, Reset uses the target’s centre colour.')+
 '<div class="tools"><button>🔊 '+tr('Listen')+'</button><button class="primary">'+tr('Got it')+'</button></div>';
 const [close,hear,ok]=soloGuide.querySelectorAll('button');
 close.onclick=ok.onclick=()=>soloGuide.close();
 hear.onclick=()=>{if(!tip([...soloGuide.querySelectorAll('h3,p')].map(el=>el.innerText).join('. ')))hear.textContent=tr('No offline voice')};
 soloGuide.onclose=()=>window.speechSynthesis?.cancel();
 soloGuide.showModal();soloGuide.scrollTop=0
}
$('helpButton').addEventListener('click',e=>{
 if(!box.hidden){e.stopImmediatePropagation();showSoloGuide()}
},true);
function home(){
 clearInterval(tick);practiceTimer=false;phase='home';
 const n=Object.keys(data.records).length;
 draw('Single Cube',board('WWWRGGYBB').replace('class="face ','style="width:82px;padding:3px" class="face ')+
 `<b>${tr('Challenges completed')} · ${n} / 100</b>`+
 slots(2,button('mode2','<strong>🎯</strong>'+tr('Match the face')+'<small>'+tr('Fewest moves')+' · '+tr('Beat the clock')+'</small>','mode')+
 button('mode3','<strong>📅</strong>'+tr(modes[3]),'mode')+button('mode4','<strong>🎨</strong>'+tr(modes[4]),'mode'))+
 button('soloGuide','? '+tr('How to play'),'timerOption')+
 (n||data.daily||data.official?button('clear',tr('Clear records'),'end'):''),'')
}
const timerOption=()=>button('toggleClock',(mode===1?'✓ ':'⏱ ')+tr('Beat the clock'),'timerOption'+(mode===1?' picked':''),'aria-pressed="'+(mode===1)+'"')+'<p>'+tr('Hide targets and start the timer after 3 seconds.')+'</p>';
function tiers(){
 phase='tiers';
 draw(modes[mode],timerOption()+`<p>${setupText()}</p>`+slots(1,levels.map((l,i)=>{
 const ids=bank.map((p,j)=>p[1].length===i+1?j:-1).filter(j=>j>=0);
 return button('level'+i,`<b>● ${tr(l)}</b><span>${ids.filter(j=>data.records[j]).length} / ${ids.length}</span>`,'tier l'+i)
 }).join('')))
}
function list(){
 practiceTimer=false;
 phase='list';
 draw(levels[level],timerOption()+`<b class="pill l${level}">${tr('Minimum turns')} · ${level+1}</b>`+slots(3,bank.map(([p,path],i)=>{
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
   return {elapsed:slot.elapsed,since:0,token:'',moves:savedMoves(slot)}
  }))
 }
}
let practice=false,runToken='',rawMoves=[];
function savedMoves(slot){
 return Array.isArray(slot?.moves)&&slot.moves.length<=4096&&slot.moves.every(m=>typeof m==='string'&&/^[RLUDFBMES][2']?$/.test(m))?slot.moves.slice():[]
}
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
 rawMoves=savedMoves(prior);
 history=[];
 for(const move of rawMoves)history.push(turn(history.at(-1)||solved,move));
 slots[level]={elapsed,since:Date.now(),token:runToken,moves:rawMoves.slice()};
 storeSlots(dayKey,slots);save(true)
}
function writeAttempt(ms){
 syncOfficial();
 const slots=slotsFor(dayKey);
 if(!runToken||slots[level]?.token!==runToken)return false;
 slots[level]=ms||{elapsed:Math.ceil(elapsed),since:0,token:runToken,moves:rawMoves.slice()};
 storeSlots(dayKey,slots);save(true);return true
}
function shareable(r){
 if(!r||r!==result||box.hidden)return false;
 if(mode!==3)return phase==='finished'&&r.kind==='match'&&r.pattern===puzzle[0];
 return isOfficial(r)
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
let practiceTimer=false,editorHistory=[];
const timed=()=>mode===1||mode===3||mode===5||practiceTimer;
const frameForPlay=()=>frames[puzzle[0][4]];
const initialCube=()=>recolour(solved,frameForPlay());
const centreDot=i=>dot(colours.indexOf(frameForPlay()[i]));
const previewedDrawings=new Set();
function tryDrawing(){
 if(phase==='free')editorHistory=history;
 puzzle=[data.drawing,findPath(data.drawing)];id=null;history=[];rawMoves=[];hint=previewedDrawings.has(data.drawing);homeView();elapsed=0;phase='play';practiceTimer=false;started=performance.now();
 play()
}
function editDrawing(){practiceTimer=false;history=editorHistory;free()}
function daily(){
 clearInterval(tick);syncOfficial();practice=false;runToken='';result=null;phase='daily';mode=3;dayKey=today();dailyDate=dateOf(dayKey);
 const times=timesFor(dayKey),count=times.filter(Boolean).length;
 const details=times.map((ms,i)=>officialDetails(i,ms));
 let body=`<b class="pill">📅 ${dailyDate} · ${count} / 5</b><p>${setupText()}</p><p>${tr(soloTips[3])}</p><p>${tr('One official attempt per level. Tap a tick to see your result or practise.')}</p>`;
 if(count===5){
  const methods=new Set(details.map(v=>v.method));
  const method=methods.has(unknownMethod)?unknownMethod:methods.size>1?'Screen and physical cube':details[0].method;
  const help=details.some(v=>v.help)?true:details.some(v=>v.help==null)?null:false;
  result={date:dailyDate,times:times.slice(),details,method,help};
  body=podium('Official total')+`<div class="clock">${fmt(total(times))}</div>`+facts(result)+shareButton()+'<b>'+dailyDate+'</b>'
 }
 body+=slots(1,levels.map((name,i)=>button('daily'+i,`<b>${times[i]?'✓':'●'} ${tr(name)}${times[i]?'<small class="dailyMethod">'+tr(details[i].method)+'</small>':''}</b><span style="flex:none">${times[i]?fmt(times[i]):slotsFor(dayKey)[i]?'▶ '+tr('Resume'):'▶'}</span>`,'tier l'+i)).join(''));
 if(count!==5)body+=`<p>${tr('Finish all five for a combined time.')}</p>`;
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
 practiceTimer=false;
 const go=()=>{
  id=i;puzzle=mode===3?dailyEntry(dayKey,i):bank[i];
  level=mode===3?i:puzzle[1].length-1;history=[];rawMoves=[];hint=false;homeView();elapsed=0;phase='play';
  if(mode===3){
   syncOfficial();practice=!!timesFor(dayKey)[i];result=null;
   if(!practice)beginOfficial()
  }
  if(timed())clock();else started=performance.now();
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
 pausedScreen()
}
function pausedScreen(){
 if(mode===5)return draw('Pause',`<div class="clock">${fmt(elapsed)}</div>`+button('resume','▶ '+tr('Resume'),'action')+button('picture',tr('Back to picture'),'end'),'');
 draw('Pause',`<div class="clock">${fmt(elapsed)}</div>`+button('resume','▶ '+tr('Resume'),'action')+button('leave',tr(mode===3&&!practice?'Save and leave':'End attempt?'),'end'),'')
}
const sliceTip='Middle layers cost 2 turns each. M follows L, E follows D and S follows F.';
const mergeTip='Opposite turns cancel. R R counts as R2, R R R counts as three turns and four identical turns cancel. Undo reverses your last tap or swipe.';
// Keep individual inputs for Undo and saved attempts. Combine pairs only for notation and scoring.
function playedMoves(){
 // Preserve direction until after cancellations. R R R is three deliberate
 // inputs, while R R R' leaves just R. Undo always uses the original taps.
 const runs=[];
 for(const m of rawMoves){
  const last=runs.at(-1),step=m[1]==="'"?-1:m[1]==='2'?2:1;
  if(last?.side===m[0]){
   last.count=(last.count+step)%4;
   if(!last.count)runs.pop()
  }else runs.push({side:m[0],count:step})
 }
 return runs.flatMap(({side,count})=>Math.abs(count)===2?[side+'2']:Array(Math.abs(count)).fill(side+(count<0?"'":'')))
}
function moveScore(sequence){
 return sequence.reduce((sum,m)=>sum+(slices.includes(m[0])?2:1),0)
}
function playedStrip(moves){
 const label=tr('Move sequence');
 return `<div class="played" role="group" tabindex="0" aria-label="${label}" aria-live="polite">${moves.length?moves.map(m=>'<b>'+m+'</b>').join(' '):'<small>'+label+'</small>'}</div>`
}
// Camera and previews are independent of puzzle state, timing and scoring.
const camera={yaw:.54,pitch:.42};
let spatial=true,showHidden=false;
function homeView(){camera.yaw=.54;camera.pitch=.42}
const dragTip='Drag any row or column. Drag the background to look around. Match F.';
function viewTools(){
 const choice=(name,label,on)=>button(name,label,on?'picked':'','aria-pressed="'+on+'"');
 return '<div class="viewTools">'+choice('flat','2D',!spatial)+choice('space','3D',spatial)+
 (spatial?button('orient','⌂ '+tr('Home view'))+choice('hiddenFaces','◩ '+tr('Hidden faces'),showHidden):'')+'</div>'
}
function playSpace(pattern){
 return '<div class="spacePlay"><div class="reference"><div>'+tr('Target face')+' · F</div>'+board(pattern)+
 button('physical','✓ '+tr('I matched it on my cube'))+'</div>'+
 '<div class="viewport"><canvas width="760" height="760" aria-label="'+tr('Your cube')+'" aria-describedby="dragTip"></canvas><b></b></div>'+
 (showHidden?'<div class="rear"></div>':'')+'<p id="dragTip">'+tr(dragTip)+'</p></div>'
}
// Each face is read straight on, with U above the sides and B above U.
const faceOrder=[p=>[-p[2],p[1]],p=>[p[2],p[1]],p=>[p[0],-p[2]],p=>[p[0],p[2]],p=>[p[0],p[1]],p=>[-p[0],p[1]]]
 .map((xy,f)=>points.map((p,i)=>({p,i})).filter(({p})=>p[f>>1]===(f%2?-2:2))
 .sort((a,b)=>{const [x,y]=xy(a.p),[u,v]=xy(b.p);return v-y||x-u}).map(o=>o.i));
function bindSpace(state){
 const canvas=box.querySelector('.viewport canvas'),rear=box.querySelector('.rear'),badge=canvas.nextElementSibling;
 let model,gesture,frame,previous='';
 function paintView(move='',fraction=0,from=state){
  model=renderCube(canvas,from,move,fraction,camera);
  badge.textContent=move;
  if(!rear)return;
  const hidden=[0,2,4].flatMap(f=>Math.abs(model.eye[f>>1])<.08?[f,f+1]:[f+Number(model.eye[f>>1]>=0)]);
  if(previous===hidden.join(''))return;
  previous=hidden.join('');
  rear.innerHTML=hidden.map(f=>'<div title="'+tr(sideNames[f])+'">'+sides[f]+board(faceOrder[f].map(i=>state[i]).join(''))+'</div>').join('')
 }
 function settle(move,start,end,from){
  const begin=performance.now(),duration=(move.endsWith('2')?300:165)*Math.abs(end-start);
  function tick(now){
   if(!canvas.isConnected)return;
   const t=Math.min(1,Math.max(0,(now-begin)/duration));
   if(t<1){paintView(move,start+(end-start)*(1-(1-t)**2),from);frame=requestAnimationFrame(tick)}
   else paintView()
  }
  if(duration>1&&!matchMedia('(prefers-reduced-motion: reduce)').matches)tick(begin)
 }
 canvas.animateTurn=settle;
 paintView();
 const surface=canvas.parentElement;
 surface.onpointerdown=e=>{
  if(gesture||e.button!==0||!e.isPrimary)return;
  cancelAnimationFrame(frame);paintView();
  const rect=canvas.getBoundingClientRect(),scale=canvas.width/rect.width;
  const hit=model.hits.find(h=>canvas.getContext('2d').isPointInPath(h.path,(e.clientX-rect.left)*scale,(e.clientY-rect.top)*scale));
  gesture={id:e.pointerId,x:e.clientX,y:e.clientY,width:rect.width,...camera,hit};
  surface.setPointerCapture(e.pointerId)
 };
 function drag(e){
  const g=gesture;if(!g||e.pointerId!==g.id)return;
  const dx=e.clientX-g.x,dy=e.clientY-g.y;
  if(!g.hit){
   camera.yaw=g.yaw-dx*4.5/g.width;
   camera.pitch=Math.max(-1.49,Math.min(1.49,g.pitch+dy*4.5/g.width));
   paintView();return
  }
  if(!g.axis){
   if(Math.hypot(dx,dy)<7)return;
   // Choose between the two screen-projected sticker tangents. The
   // perpendicular local axis identifies the layer even after orbiting.
   const {p,k}=g.hit,origin=model.project([0,0,0]);
   const choices=[1,2].map(offset=>{
    const t=(k+offset)%3,a=3-k-t,v=[0,0,0];v[t]=1;
    const [x,y]=model.project(v),len=Math.hypot(x-origin[0],y-origin[1]);
    const u=(x-origin[0])/len,w=(y-origin[1])/len;
    return {a,t,u,w,score:Math.abs(u*dx+w*dy)}
   }).sort((a,b)=>b.score-a.score);
   if(choices[0].score-choices[1].score<.6||choices[0].score<5)return;
   const {a,t,u,w}=choices[0];
   const sign=Math.sign(p[a])||[-1,-1,1][a];
   // Same positive-turn convention as turn(): q[a+1] = sign * p[a+2].
   g.axis={u,w,side:p[a]===0?slices[a]:sides[2*a+Number(sign<0)],sense:sign*Math.sign(p[k])*(t===(a+1)%3?1:-1)}
  }
  const {u,w,side,sense}=g.axis,d=(dx*u+dy*w)*sense;
  g.move=side+(d<0?"'":'');
  g.distance=Math.abs(d);
  g.progress=Math.min(1,g.distance/(g.width*.33));
  paintView(g.move,g.progress)
 }
 surface.onpointermove=drag;
 surface.onpointerup=e=>{
  if(gesture?.id!==e.pointerId)return;
  drag(e);const g=gesture;gesture=null;
  if(!g.move)return;
  if(g.distance>=Math.max(14,g.width*.055))playTurn(g.move,g.progress);
  else paintView()
 };
 surface.onlostpointercapture=surface.onpointercancel=e=>{
  if(gesture?.id===e.pointerId){gesture=null;paintView()}
 }
}

function play(){
 const [pattern,path]=puzzle,r=data.records[id],state=history.at(-1)||initialCube();
 const dailyRun=mode===3,custom=mode===4||mode===5;
 const moves=playedMoves();
 const timeLabel=mode===5?(hint?'▶ '+tr('Solution viewed'):tr('Minimum turns')+' · '+path.length):dailyRun?tr(practice?'Practice only':'Official attempt'):practiceTimer?tr('Practice only'):tr('Best time')+' '+(r?.ms?fmt(r.ms):'—');
 let body='';
 const orientation=[4,2,0].map(i=>centreDot(i)+' '+tr(sideNames[i])+' ('+sides[i]+')').join(' · ');
 if(timed())body+=`<div class="running"><strong class="clock" id="soloTime">${fmt(elapsed+performance.now()-started)}</strong><small>${timeLabel}</small>${button('pause','Ⅱ '+tr('Pause'))}</div>`;
 body+=playedStrip(moves);
 body+=viewTools();
 if(spatial)body+=playSpace(pattern);
 else body+='<div class="duel"><div class="goal">'+tr('Target face')+board(pattern)+button('physical','✓ '+tr('I matched it on my cube'))+'</div><div>'+tr('Your cube')+board(face(state),false,true)+'</div></div>';
 body+='<b aria-live="polite">'+tr('Turns')+' · '+moveScore(moves)+(dailyRun||mode===5?'':' &nbsp; '+tr('Minimum turns')+' · '+path.length)+(custom||dailyRun?'':' &nbsp; '+tr('Best moves')+' · '+(r?.moves||'—'))+'</b><div class="turnKeys">';
 body+=slots(4,sideNames.map((name,i)=>[0,1].map(prime=>{
  const label=tr(name)+' · '+direction(prime);
  return button((prime?'prime':'side')+i,dot(colours.indexOf(state[faceOrder[i][4]]))+sides[i]+(prime?'′':''),'side',`aria-label="${sides[i]}${prime?'′':''} · ${label}" title="${label}"`)
 }).join('')).join(''));
 body+=slots(6,[...slices].map((side,i)=>[0,1].map(prime=>{
  const label=side+(prime?'′':'')+' · '+tr(sideNames[[1,3,4][i]])+' · '+direction(prime);
  return button((prime?'inverseSlice':'slice')+i,side+(prime?'′':''),'side',`aria-label="${label}" title="${label}"`)
 }).join('')).join(''));
 body+='<small>'+tr(sliceTip)+'</small>';
 body+=slots(2,button('undo','↶ '+tr('Undo'),'',history.length?'':'disabled')+button('reset',centreDot(4)+tr(dailyRun||mode===5||!timed()?'Reset cube':'Reset cube and timer'),'','title="'+tr(hues[colours.indexOf(pattern[4])])+'"') )+'</div>';
 if(mode===5){
  body+=watch()+'<p>'+tr('Time includes watching the solution. Only completed cubes count.')+'</p>';
  if(doneTile(tileRun.previous))body+='<p>'+tr('Previous score')+' · '+tileScore(tileRun.previous)+'</p>'
 }
 if(!timed()&&path.length&&!history.length)body+=button('startTimer','⏱ '+tr('Start practice timer'),'timerOption');
 body+=`<p class="swipeHint" id="swipeHint">${tr('Swipe any row or column.')} ${tr('Tap R for clockwise or R′ for anticlockwise, looking straight at the right face. Tap twice for R2.')}</p><p>${tr(soloTips[0])}</p><p>${custom?orientation:setupText()}</p>`;
 if(!path.length)body+='<p>'+tr('No turns needed. Hold the solved cube as shown.')+'</p>';
 if(!timed()){
  if(!hint)body+=watch()+button('hint',tr('Show solution'),'end');
  else {
   body+=watch()+'<b>'+tr('Practice only')+'</b>'+solution(path)
  }
  if(!hint)body+=`<p>${tr(rule)}</p>`
 }
 if(mode===5)draw(tileRun.label,body,'picture');
 else draw(mode===4?'Match the face':modes[mode],body,mode===3?'home':mode===4?'edit':'list');
 if(spatial)bindSpace(state);else bindSwipe(box.querySelector('.swipeFace'))
}
const watch=()=>button('watch','▶ '+tr('Watch the solution'),'watch');
function solution(path){
 return moveStrip(path)+`<p>${tr(rule)}</p>`+path.map((m,i)=>{
    const f=sides.indexOf(m[0]),d=suffix.indexOf(m.slice(1));
    return `<div class="step"><strong>${m}</strong>${centreDot(f)}<span>${tr(sideNames[f])}</span><b>${arrows[d]} ${direction(d)}</b></div>`
   }).join('')
}
function resultCard(r){
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 const rows=[];
 if(r.sequence)for(let i=0;i<r.sequence.length;i+=12)rows.push(r.sequence.slice(i,i+12).join(' '));
 const extra=112+(rows.length?90+rows.length*46:0);
 canvas.width=900;canvas.height=1080+extra;
 const navy='#172947';
 function rect(x,y,w,h,r,c){
  ctx.fillStyle=c;ctx.beginPath();
  if(ctx.roundRect)ctx.roundRect(x,y,w,h,r);else ctx.rect(x,y,w,h);
  ctx.fill()
 }
 function label(y,txt,size,c=navy){
  ctx.fillStyle=c;ctx.textAlign='center';ctx.font='bold '+size+'px system-ui, sans-serif';ctx.fillText(txt,450,y,800)
 }
 rect(0,0,900,canvas.height,0,navy);
 label(88,tr(r.times?'Daily Five':r.kind==='match'?(r.level===null?'Free play':'Match the face'):'Daily challenge'),56,'#ffdf47');
 label(148,r.date,36,'white');
 rect(44,188,812,838+extra,48,'#eff7ff');
 const footer=canvas.height-142;
 label(footer,tr(r.method),34,'#116252');
 label(footer+46,tr(helpStatus(r)),32);
 if(r.times){
  r.times.forEach((ms,i)=>{
   const y=270+i*112;
   rect(84,y-38,28,28,14,['#08784c','#1863c6','#c35a00','#ca2447','#7439c3'][i]);
   ctx.font='bold 37px system-ui,sans-serif';ctx.fillStyle=navy;
   ctx.textAlign='left';ctx.fillText(tr(levels[i]),132,y,440);
   ctx.textAlign='right';ctx.fillText(fmt(ms),806,y,222);
   ctx.textAlign='left';ctx.font='27px system-ui,sans-serif';ctx.fillText(tr(r.details[i].method),132,y+37,670)
  });
  rect(80,793,740,180,48,'#ffdf47');
  label(864,tr('Official total'),30);
  label(946,fmt(total(r.times)),74);
  return canvas
 }
 label(222,tr(r.training?'Practice only':r.level===null?'Matched!':levels[r.level]),29);
 rect(225,228,450,450,38,navy);
 [...r.pattern].forEach((v,i)=>rect(237+i%3*146,240+Math.floor(i/3)*146,134,134,18,paint[colours.indexOf(v)]));
 label(752,tr(r.kind==='match'?'Your time':'Official time'),38);
 label(865,fmt(r.ms),100);
 rect(105,909,690,82,41,'#ffdf47');
 label(964,tr('Minimum turns')+' · '+r.moves,40);
 if(rows.length){
  label(1050,tr('Your solution')+' · '+moveScore(r.sequence),36);
  rows.forEach((line,i)=>label(1106+i*46,line,36))
 }
 return canvas
}
// Share a result card without player names or storage identifiers.
async function shareResult(r){
 if(!permitted()||!shareable(r))return;
 if(r.sequence?.length>1800){
  const text=[tr('Matched!'),fmt(r.ms),tr(r.method),tr(helpStatus(r)),tr('Turns')+' '+moveScore(r.sequence),r.sequence.join(' ')].join('\n');
  if(navigator.share)try{await navigator.share({text});return}catch(e){if(e.name==='AbortError')return}
  if($('resultSave'))$('resultSave').textContent=text;
  return
 }
 return sendCard(resultCard(r),'cube-'+r.date+'-'+(r.times?'five':r.level===null?'design':r.level+1)+'.png',$('resultSave'),()=>shareable(r))
}
async function sendCard(canvas,name,save,current){
 if(!permitted()||!save||!current())return;
 const png=canvas.toDataURL('image/png');
 try{
  if(navigator.share&&navigator.canShare){
   const bytes=Uint8Array.from(atob(png.split(',')[1]),ch=>ch.charCodeAt(0));
   const files=[new File([bytes],name,{type:'image/png'})];
   if(navigator.canShare({files})){await navigator.share({files});return}
  }
 }catch(e){if(e.name==='AbortError')return}
 if(!permitted()||!current()||!save.isConnected)return;
 const link=document.createElement('a');
 link.href=png;link.download=name;link.textContent=tr('Save picture (PNG)');
 save.replaceChildren(tr('Save the picture and attach it in your messaging app.'),document.createElement('br'),link);
 link.scrollIntoView({block:'nearest'})
}
function solutionSummary(moves){
 return '<h3>'+tr('Your solution')+'</h3>'+playedStrip(moves)
}
// Keep today's official sequences on this device so revisiting a result includes the same moves.
const screenMethod='Solved on screen',physicalMethod='Solved with a physical cube';
const unknownMethod='Solve method not recorded';
const helpStatus=r=>r.help==null?'Solution use not recorded':r.help?'Solution viewed':'No solution viewed';
function facts(r){
 return `<div class="resultFacts"><span>${tr(r.method)}</span><span>${tr(helpStatus(r))}</span></div>`
}
function podium(title){
 return `<div class="podium"><span class="cup" aria-hidden="true">🏆</span><strong>${tr('Congratulations!')}</strong>${tr(title)}</div>`
}
function officialDetails(i,ms,fresh){
 const k=key+'.sequences';
 const fallback=fresh||{method:unknownMethod,help:null,sequence:null};
 try{
  const stored=JSON.parse(localStorage.getItem(k)||'null');
  const entries=stored?.date===dailyDate?stored.entries||{}:{};
  if(fresh){
   entries[i]={ms,moves:fresh.sequence,physical:fresh.method===physicalMethod,help:fresh.help};
   localStorage.setItem(k,JSON.stringify({date:dailyDate,entries}));
  }else if(entries[i]?.ms===ms&&ms){
   const item=entries[i],saved=savedMoves(item);
   if(item.physical===true)return {method:physicalMethod,help:!!item.help,sequence:null};
   if(saved.length&&face(saved.reduce(turn,solved))===dailyEntry(dayKey,i)[0])
    return {method:screenMethod,help:!!item.help,sequence:saved}
  }
 }catch{}
 return fallback
}
function dailyFinish(ms,turns=null,fresh=false){
 phase='finished';
 const attempt={method:turns?screenMethod:physicalMethod,help:!!hint,sequence:turns};
 const detail=practice?attempt:officialDetails(level,ms,fresh?attempt:null);
 turns=detail.sequence;
 result=practice?null:{date:dailyDate,level,pattern:puzzle[0],ms,moves:puzzle[1].length,...detail};
 const t=timesFor(dayKey),complete=t.every(Boolean);
 let body=podium(practice?'Practice only':'Official time')+`<b class="pill l${level}">${tr(levels[level])} · ${dailyDate}</b>`+board(puzzle[0])+
  `<div class="clock">${fmt(ms)}</div>`+
  `<p><b>${tr('Minimum turns')} · ${puzzle[1].length}</b></p>`;
 body+=facts(detail);
 if(turns!==null)body+=solutionSummary(turns)+'<p>'+tr('Turns')+' · '+moveScore(turns)+'</p>';
 if(!practice)body+=shareButton();
 body+=button('retry','↻ '+tr('Practise'),'action')+watch()+
  `<details><summary style="padding:12px;cursor:pointer">${tr('Show solution')}</summary>${solution(puzzle[1])}</details>`;
 const go=button('hub',(complete?'🏆 ':'← ')+tr('Daily Five')+' · '+(complete?fmt(total(t)):t.filter(Boolean).length+' / 5'),'action');
 draw('Daily challenge',body+go,'hub')
}
function finish(physical=false){
 if(phase!=='play')return;
 clearInterval(tick);
 const raw=elapsed+performance.now()-started;
 const moves=physical?null:playedMoves();
 const ms=mode===3?Math.max(10,Math.floor(raw/10)*10):Math.max(10,Math.round(raw));
 if(mode===5)return finishTile(ms,moves);
 if(mode===3){
  if(!practice&&!writeAttempt(ms))return daily();
  return dailyFinish(ms,moves,true)
 }
 const custom=mode===4,back=custom?'edit':'list';
 if(!hint&&!custom){record(id,{ms:mode===1?ms:0,moves:moves?moveScore(moves):0});save()}
 phase='finished';
 result={kind:'match',date:dateOf(today()),level:custom?null:level,pattern:puzzle[0],ms,moves:puzzle[1].length,sequence:moves,training:hint||practiceTimer,method:physical?physicalMethod:screenMethod,help:!!hint};
 let body=board(puzzle[0]);
 if(hint||practiceTimer)body+='<b>'+tr('Practice only')+'</b>';
 if(ms)body+=`<div class="clock">${fmt(ms)}</div>`;
 body+=facts(result);
 if(mode===1)body+=tr('Best time')+' · '+fmt(data.records[id].ms);
 if(!physical)body+=solutionSummary(moves)+'<p>'+tr('Turns')+' · '+moveScore(moves)+(!hint&&!custom?' / '+tr('Best moves')+' · '+data.records[id].moves:'')+'</p>';
 body+='<p>'+tr('Minimum turns')+' · '+puzzle[1].length+'</p>';
 draw('Matched!',body+shareButton()+watch()+button('retry',tr('Try again'),'action')+button(back,tr(custom?'Edit design':levels[level])),back)
}
// Store a palette slot, so a replacement shade follows the player's choice.
const resetIndex=()=>Number.isInteger(prefs.resetFace)&&paint[prefs.resetFace]?prefs.resetFace:4;
const resetPrefs=document.createElement('section');
resetPrefs.id='resetFacePrefs';resetPrefs.dataset.user='';
$('voiceNote').after(resetPrefs);
function showResetFace(){
 const selected=resetIndex(),active=!box.hidden&&['play','paused'].includes(phase);
 const label=i=>dot(i)+tr(hues[i]);
 resetPrefs.innerHTML='<strong>'+tr('Free play reset colour')+' · '+tr(hues[selected])+'</strong>'+
  '<div class="choices">'+paint.map((c,i)=>`<button type="button" value="${i}" style="background:${c};color:${stickerInk(c==='#fff'?'#ffffff':c)}" aria-label="${tr(hues[i])}" aria-pressed="${i===selected}">${i===selected?'✓':''}</button>`).join('')+'</div>'+
  '<p>'+tr('Reset fills all nine squares. Undo restores your drawing.')+'</p><p>'+tr('In challenges, Reset uses the target’s centre colour.')+'</p>'+
  (active?'<p><b>'+tr('Reset cube')+' · '+label(colours.indexOf(puzzle[0][4]))+'</b></p>':'')
}
resetPrefs.onclick=e=>{
 const choice=e.target.closest('button');if(!choice)return;
 prefs.resetFace=Number(choice.value);putItem(prefKey,prefs);showResetFace();
 resetPrefs.querySelector('[aria-pressed=true]').focus({preventScroll:true})
};
$('options').addEventListener('click',showResetFace);
$('language').addEventListener('click',showResetFace);
const freeCount=document.createElement('output');
freeCount.id='freeCount';
function free(){
 phase='free';
 draw('Free play',`<p>${tr('Choose a colour, then tap a square.')} ${tr('Try my design')} ↓</p>`+board(data.drawing,true)+`<div class="turnTotal"><span>${tr('Minimum turns')}</span></div>`+slots(6,paint.map((c,i)=>button('ink'+i,brush===i?'✓':'','swatch',`style="--tile:${c};color:${stickerInk(c==='#fff'?'#ffffff':c)}" aria-label="${tr(hues[i])}" aria-pressed="${brush===i}"`)).join(''))+slots(2,button('undoDrawing','↶ '+tr('Undo'),'',history.length?'':'disabled')+button('resetFace',dot(resetIndex())+tr('Reset face'),'','title="'+tr(hues[resetIndex()])+'"'))+button('tryDrawing','🎯 '+tr('Try my design'),'action')+watch())
 box.querySelector('.turnTotal').append(freeCount);
 window.mosaicMinimum(data.drawing,freeCount,n=>{freeCount.textContent=String(n)});
 if(!freeCount.textContent)freeCount.textContent='…'
}
function act(a){
 const i=Number(a.match(/\d+$/)?.[0]);
 if((a==='edit'||a==='exit'||a==='list'||a==='home')&&timed()&&phase==='play')return pause();
 switch(a){
 case 'space':case 'flat':spatial=a==='space';return play();
 case 'orient':homeView();return play();
 case 'hiddenFaces':showHidden=!showHidden;return play();
 case 'picture':return leaveTile();
 case 'retryTile':{if(!tileRun)return;const k=tileRun.k;leaveTile();return enterTile(k)}
 case 'keepTile':return settleTile(false);
 case 'useTile':return settleTile(true);
 case 'soloGuide':return showSoloGuide();
 case 'toggleClock':mode=mode===1?2:1;return phase==='list'?list():tiers();
 case 'physical':return finish(true);
 case 'tryDrawing':return tryDrawing();
 case 'edit':return editDrawing();
 case 'startTimer':return countdown(()=>{practiceTimer=true;elapsed=0;history=[];rawMoves=[];clock();play();window.scrollTo(0,0)});
 case 'leave':if(mode===4)return editDrawing();if(mode===3)return daily();
 case 'exit':return home();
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
 case 'retry':if(mode===4)return tryDrawing();return mode===3&&dayKey!==today()?daily():start(id);
 case 'result':{const r=result;if(shareable(r))protect(()=>shareResult(r));return}
 case 'watch':
  if(mode===5){
   hint=true;
   const row=runFor().slice();
   row[tileRun.k]={...row[tileRun.k],help:true};storeRun(row);
   play();return teach(puzzle[0],puzzle[1],tileRun.label)}
  if(phase==='free'){previewedDrawings.add(data.drawing);return teach(data.drawing)}
  if(phase==='play'){
   if(timed())return;
   if(mode===4)previewedDrawings.add(puzzle[0]);
   hint=true;play()
  }
  if(phase==='finished'||phase==='play')teach(puzzle[0],puzzle[1]);
  return;
 case 'done':return finish(true);
 case 'hint':if(mode===4)previewedDrawings.add(puzzle[0]);hint=true;play();box.querySelector('.route')?.scrollIntoView({block:'nearest'});return;
 case 'undo':rawMoves.pop();history.pop();return play();
 case 'undoDrawing':data.drawing=history.pop()||data.drawing;save();return free();
 case 'resetFace':{
  const next=colours[resetIndex()].repeat(9);
  if(data.drawing!==next){history.push(data.drawing);data.drawing=next;save()}
  brush=-1;return free()
 }
 case 'reset':
  if(phase!=='play')return;
  history=[];homeView();
  // An official or practice daily run keeps its original clock and attempt.
  rawMoves=[];
  if(mode!==3&&mode!==5){elapsed=0;if(timed())clock();else started=performance.now()}
  return play()
 }
 if(a.startsWith('mode')){
  mode=i;
  if(mode===3)return daily();
  if(mode===4){brush=-1;editorHistory=[];history=[];return free()}
  return tiers()
 }
 if(a.startsWith('daily'))return selectDaily(i);
 if(a.startsWith('level')){level=i;return list()}
 if(a.startsWith('pick'))return start(i);
 if(a.startsWith('ink')){brush=brush===i?-1:i;return free()}
 if(a.startsWith('tile')&&brush>=0&&data.drawing[i]!==colours[brush]){
  history.push(data.drawing);data.drawing=data.drawing.slice(0,i)+colours[brush]+data.drawing.slice(i+1);save();return free()
 }
 if(a.startsWith('slice')||a.startsWith('inverseSlice'))return playTurn(slices[i]+(a.startsWith('inverse')?"'":''));
 if(a.startsWith('prime'))return playTurn(sides[i]+"'");
 if(a.startsWith('side'))playTurn(sides[i])
}
// All inputs commit exactly one legal outer-layer turn through the same path.
function playTurn(move,progress=0){
 if(phase!=='play'||box.hidden)return;
 rawMoves.push(move);
 const before=history.at(-1)||initialCube();
 history.push(turn(before,move));
 if(face(history.at(-1))===puzzle[0])return finish();
 play();
 if(spatial)box.querySelector('.viewport canvas')?.animateTurn(move,progress,1,before)
}
function bindSwipe(el){
 let start=null;
 function clear(){
  delete el.dataset.preview;
  for(const cell of el.children)cell.classList.remove('turning')
 }
 function classify(e){
  const dx=e.clientX-start.x,dy=e.clientY-start.y,x=Math.abs(dx),y=Math.abs(dy);
  if(Math.max(x,y)<start.threshold||Math.max(x,y)<1.5*Math.min(x,y))return null;
  const horizontal=x>y,line=horizontal?start.row:start.column;
  const side=horizontal?'UED'[line]:'LMR'[line];
  const clockwise=horizontal?(line===0?dx<0:dx>0):(line===2?dy<0:dy>0);
  const arrow=horizontal?(dx<0?'←':'→'):(dy<0?'↑':'↓');
  const move=side+(clockwise?'':"'");
  return {horizontal,line,move,arrow}
 }
 el.onpointerdown=e=>{
  if(start||e.button!==0||!e.isPrimary)return;
  const r=el.getBoundingClientRect(),cell=n=>Math.max(0,Math.min(2,Math.floor(n*3)));
  start={id:e.pointerId,x:e.clientX,y:e.clientY,row:cell((e.clientY-r.top)/r.height),
   column:cell((e.clientX-r.left)/r.width),threshold:Math.max(14,r.width*.12)};
  el.setPointerCapture(e.pointerId)
 };
 el.onpointermove=e=>{
  if(!start||e.pointerId!==start.id)return;
  const turn=classify(e);
  if(!turn)return clear();
  el.dataset.preview=turn.arrow+' '+turn.move;
  [...el.children].forEach((cell,i)=>cell.classList.toggle('turning',(turn.horizontal?Math.floor(i/3):i%3)===turn.line))
 };
 el.onpointerup=el.onpointercancel=el.onlostpointercapture=e=>{
  if(!start||e.pointerId!==start.id)return;
  const action=e.type==='pointerup'&&el.isConnected&&classify(e);
  clear();start=null;
  if(action)playTurn(action.move)
 }
}
window.addEventListener('storage',e=>{
 if(e.key===key&&!box.hidden&&mode===3){
  syncOfficial();
  if(phase==='daily'||(!practice&&['play','paused'].includes(phase)&&slotsFor(dayKey)[level]?.token!==runToken))daily()
 }
 if(!permitted()){$('resultSave')?.replaceChildren();$('pictureSave')?.replaceChildren()}});
box.onclick=e=>{const b=e.target.closest('button');if(b)act(b.dataset.do)};
// The size selector stays on screen. The mosaic editor retains its own state.
function markSize(){
 $('soloLaunch').setAttribute('aria-pressed',String(!box.hidden));
 for(const [key,z] of [['miniSize',9],['small',18],['large',30]])
  $(key).setAttribute('aria-pressed',String(box.hidden&&side===z))
}
$('soloLaunch').onclick=()=>{
 if(!box.hidden||active!==null)return;
 document.body.dataset.one='';box.hidden=false;markSize();
 if(phase==='paused'&&(mode!==3||dayKey===today())){
  pausedScreen();window.scrollTo(0,0)
 }else if(phase==='free')free();
 else home()
};
for(const key of ['miniSize','small','large']){
 const select=$(key).onclick;
 $(key).onclick=()=>{
  if(!box.hidden){
   pause();box.hidden=true;delete document.body.dataset.one;
   clearTimeout(pendingTotals.get(freeCount));
   window.scrollTo(0,0)
  }
  select();markSize()
 }
}
markSize();
$('options').addEventListener('click',()=>{if(!box.hidden)pause()});
$('settings').addEventListener('close',()=>{
 if(box.hidden)return;
 markSize();
 if(phase==='free')free();
 else if(phase==='home')home();
 else if(phase==='list')list();
 else if(phase==='tiers')tiers();
 else if(phase==='daily')daily();
 else if(phase==='play')play();
 else if(phase==='paused')pausedScreen()
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!box.hidden)pause()});
setInterval(()=>{if(!box.hidden&&phase==='daily'&&dayKey!==today()&&!$('adultPanel').open&&!$('confirmBox').open)daily()},30000);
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
// Each five-character base36 entry holds a normalised face index × 10 plus
// its exact turn distance. Unlisted faces (including drawings) use findPath.
const distances=new Map();
const packedDistances="000060001b0007y000870009w000gu000hz000re001470015b001at001by001ks001ly001vx0025y003c6003k8004nd0051a00600006bz006o4006p9006pj006v4006ve006vo006vv006w8006xu007nz007pw007x7007y0007ya007zx00807008bb008da008dk008jx008lv009xy00c3f00h5v00hcw00hky00ia800jo800k0500kon00krx00o0100o3b00ofv00ond00onx00ozb00qri00rc100rfn00rfu00rzw011o9011pu011rk011zw01404014190147y014gu014qu014rx015090150u0153u015450155k015820159z015aa015ar015bc015bn015bw015c7015e4015ku015ly016u3016uo016z1016zx01762017bb017fi018000183d018bp018k1018na018nw0190y01aa001aar01abk01abw01adb01ao201ap701as001avw01axl01b0001b0c01b0w01b5301b5o01b5w01bbg01bc101bcl01bfd01bfw01bk101bnz01bo901bp301bpn01bq701bs401bt901bu201bw101bwm01bxz01byr01bz201bzc01bzt01c0601c1u01c9w01cbk01cbs01dcj01dnv01do401dzb01dzu01f4601fdn01fe501fg401flx01fmh01fnw01ind01inx01lzw01m7z01m9u01mbt01ppa01pqe01uvw01vze025cm025zy02bcp02ffv02tbx02tnm02uzw02w2002zc202zyt02zzd02zzu03bo703fg103fjx03gny03gp203ivw03jzd03jzx0400m043zx047kb04h4q04hbx04iz204jbm04k3d04kk104kna04knv04mbl04mvx04nbh04nc004nw104nzu05600056nw056vw057c1057pe057zy058c60601l061nz064cx065bx069g006abk06bny06bz306bzu06cbt06job06n3y06o0706o1c06p4706rcq06rjd06rjy06s0206sk206sne06t7e06t7n06u5106ua106ubo06uo506up006upa06utz06uv306uve06uvx06uw806vd706vfy06vi606vo006voa06vpy06vs606vtb06vuz06vw206vy006vyb06vyv06vz406vze06vzo06vzy06w0806wln06xc006xos06xpn06xpw06xzw0755x075rn075ze075zy078ni07a8607c0c07eop07fc107fcm07ffw07fw207j9607pnz07poa07ppv07rpm07s0507t5b07tas07tbx07u0y07w0b07wk207ya007ybl07yo307yvw07z0207zc107zcb07zfx07zn607znz07zpx07zs507zuy07zw107zya07zys07zzc07zzv081or081za0838y083le089zx08blr08kc608lny08lzv0903w093cw098zp09hat09hbx09ncl09nnz09nzw09odi09pnw09po509xzx09y9w09zy609zzv0agv50b64v0bc9x0bpo60buq20busm0buvv0c5w20c5zx0c8pz0ckol0cuz20cuzx0czzu0d8ld0e9ex0embx0f9dy0fhpx0gntj0guvx0guw80guxl0gv5y0gvzy0gwjy0gwp80h2sz0h3p70h49r0h4vy0h55o0h55x0h5zo0h5zy0h7px0hfzy0hlee0hpzy0hubs0huzy0hyq30hzzw0i0070ijzx0ip3w0iqkd0k7zx0knfl0kok40l5by0laby0lb030lbpx0lbwx0lbzo0nfjd0nfjx0ngg60ngne0nio40nip90nity0nivv0nje90nji40njpw0njzw0o3fw0o3y00o3zx0ojc50okmt0oknc0onc00onrb0onzv0osc20oxvs0oybv0p6sm0qupb0qus20qusm0qvzy0rcjk0rck40rdrn0reab0rffx0rftb0rfzf0rfzy0rvg30rwny0rzzx0s0bw0sisn0skjx0tvbl0tw1o0tz7v0u11n0u7zy0uccm0ucw20wpzy0y8tv0z07y0z59m0z6by0z6oz0z6vv0z7zx0zh0x1000b100vx101zx10aby10anw10bzv10cbu10knm10l1810mbu10u0b10upb10vzx117f311gmr11h4811o9811pq811pzy11re811uc2124vt12n8d13pzv140051401a1403g1406r1407w1408g140o014146141as141bx143g11457w146o6146pa146vw147c1147zx14gbo14kqs14l8n14o3b14ok214vas14zyc1501l15406154o115546155as155bx15auw15bc215by915bzx15pof15pqy15pv115q0y15qj915qny15quy15uvx15z5v164pv16uz317c0617fe217fg117fjd17fjn17fjw17fll17g3c17gg517gkc17gnd17io617ive17ivw17j8517jev17poe17zod18gqv18k0218k0m18kk118knc18knx18nc118nzx18q4d18wxn195051957n1957x1959v1969q196ln196o6197zx1989w19phn19rfx1a1fy1aa001aa9q1aa9z1aabm1aabx1abzy1ao061ao1k1ao6s1ao7y1aozz1ap471apbd1aq021arg21arjd1arjx1artd1at1a1at5z1at6t1at7m1aua01aubn1auo31auoo1auoy1aup91aupj1auqx1aurz1ausl1autx1auu91auus1auvd1auvu1auw71auxk1auxt1auy41auz91av011av5d1av5v1av8z1av991avbz1avcl1avfv1avi31avj81avkx1avnx1avo81avp31avpv1avrl1avs41avt91avtj1avu21avxy1avys1avzc1avzw1aw061aw241aw9w1awbt1awc51axo81axpw1b4q41b4sm1b4zu1b50y1b55v1b57l1b5c01b5pw1b5zx1b6081b7o81bevv1bf831bf991bfc01bfcm1bffu1bfzw1bj1y1boo41bp0x1bp5v1bpjj1bpo91bppd1bppu1bprk1bpya1bpzx1bq7z1bqbl1btat1btby1bu0y1buu41bw021bwk21bwkn1bwkx1bwnc1bwny1bya01byo41bys11byvx1bz541bza31bzc11bzfy1bzhv1bzi51bznz1bzoa1bzpn1bzpx1bzs41bzta1bzw01bzwm1bzyt1bzz31bzzd1bzzn1bzzv1c0071c0101c01l1c01v1c0bu1c1nd1c1pw1c9nz1ca381ca9v1cabl1cabu1cio61civx1ciw81ckdj1ckk51cklu1cko21cl001cl651clg61clgp1clpu1cly71ct041d34v1dok81dpn31dpnn1dpo61dppv1dzy61e1by1e76i1eriq1fbzd1fbzx1fmkj1fnm11fnnx1g9km1hzyd1infy1iuny1iy0s1j0061j8da1kdny1kj9n1kkbo1kp471krte1kupa1kv6j1kvpx1kvzx1kxc01lzc11lzzn1lzzw1m9c21m9yu1m9zy1ma9w1mc061mh7n1mio41mipa1mjny1mjzw1mkc51mkda1mkdj1mkk61mklv1mvny1npdx1npo61nxnq1nxzw1o16z1o6vw1o7zx1o81w1oah31ob461obbz1ogo51ogz91oqal1ornq1oybq1p4ry1p5as1p5by1p6a41p6s61p6u41p6w21p6zy1p8k21p8nb1pbfx1pbzu1pc071pc9x1pfkt1pp701ppbz1qg8l1qoiy1qwwl1qzfy1qzze1qzzv1rfjd1rjzy1sbr41tiu71udzv1uuvx1uwk81v4vy1v5zy1vaw31vppo1vzzx1w3ct1wgke1xnzw1xv4y1y4br1ybxn1yczz1ygbn1ygk11yh5w1yhze1z3471z4bs1z5ar1z6031z6zx1zbzu1zpog1zsiz1zuvv1zvfx1zw9y1zya6200042000z200532005x200u5200w2200z4200zy20180201o3201q2202nd203cy2046o204w8205022050x205212053z205542055e2055o2055v205682056s205fw205px205u3205w2205xz205z4205zd205zo205zw20611206bv206tx206vv2075w207i3207xy207zw20a0420abr20adq20af320bo220c3b20ck220fay20fbr20fc020ffu20fm120fw120h0m20kmd20koa20kpy20ku420o1l20p5v20pny20pot20ppu20pq720so120tar20tbc20tc720tvy20u0220u0x20u5420ubq20uf420unz20up420usf20uu320uue20uz120uzd20uzx20v8u20v9420vbm20vq120w0120w0m20wie20wna20wnw20wu220x7n20xcl20xfg20xrn20xzy20y9z20yb220ybk20yln20yo220ys020yw820z0020z0c20z2020z5220z5v20za120zbg20zbq20zc120zcl20zea20zfw20zh120zhk20znz20zo920zpw20zru20zs420zu120zux20zw120zwm20zxz20zz220zzc20zzm20zzt210102101k2101u210432108k2108t2109w210b0210ba210bk210bs211o4213at213c82140y215b2215bw219rl219rv219ze21a1l21a9d21abj21abu21pq221q3y21qkn21qne21t0d21t5w21tc021tzx21uu7220yr222sn22dpv22har22i0x22icm22iya22izx22k0122kna22n0222n2122nbz22nnx22nyt22nzu230ur23f0623fj123gbn23gby23h0n23h5v23hpw23hzx23nda241pw241zx2460y246cn246zx249cw249zy24a9z24abk24abv24avx24bzu24c4424hb324knm24uo524vnz24vze24vzx24wbl24zq62505y250pf250u5250z5251td252k3253hn254bz254vy255032550o2550y2553z2555e2555n2555w255cl255fx255o9255py255u4255yu255ze255zo255zy256092569x256k7256u7257pd257px257zm257zw25abr25f5x25fcm25ffv25fwn25p3h25ppw25pzx25s1025tas25tpa25u0325upy25uu425uz225uzn25uzy25v0825w0125wk225wnb25y3a25y9z25yp925z0225z0m25z0w25z5w25zc025zcl25zfo25zny25zo925zpx25zrv25zs525zuy25zw125zwm25zz225zzc25zzv2608a260bu261pc269zw26a0t26a9w26bi426bzw26o1026uu726vc026vo826vpw26vzw273fv275o727iz227izx27nfx27nny27nzv27obu27pnv27tbw27wtz27xzx285tn2ayrs2azzw2b0a92bei62bpoz2bpty2bq022bqi42brg02bt0x2bt4u2bt5v2btpw2c0032c05w2c3fw2c3zx2c5s42cknd2clq02cmab2cn022cnbr2cnc02cnzd2cnzv2cr822dast2eygt2f55x2f5zy2f7l72faug2fffx2ffzy2fv1x2fz5x2fzfy2g60d2ghst2gv472gvj82hpzv2jbc32k0zx2k18k2k4652kfff2kk5y2knrf2ko012kokl2kw3e2ljdi2ltzx2mf472mgph2mnpy2mnz42mnzw2n6vw2nfcy2nfjm2ng0b2ngby2nh0x2nh3y2nitx2nrfw2o17w2o1q82o21w2o8nn2o9zz2oa642oabm2oaby2obz32obzv2odnn2p3cp2p6312pigt2py002qfsm2rdpy2rfzw2s0062s1qz2saa52sb502sb6y2srv92t5at2t5pv2tbzy2tqtb2tvnr2tz5b2u0032u00y2u0512u05m2u0f22u0p22u0uy2u0y92u0z22u0zx2u5042u50y2u5532u55w2uczw2ukp12usq02uuz22uz022uz5y2uzoa2uzpy2uzy02uzyu2uzz52uzzo2uzzx2v0bw2vi8d2vipa2vivy2vpm42vpmp2vpoc2vpox2vptd2vptw2vq3c2vq8x2vqk22vqnd2vqnx2vt042vt5x2w00m2w0nd2wbkh2wjc52wk022wk0m2wkk12wknc2wknx2wma02wmo62wnfy2wnzx2x50z2x6462x88v2xf7o2xfcx2xffz2xfhn2xgbn2xgbx2xh042xh5x2xhzy2y1402y5at2y65z2y8kc2y9c32ya1y2yaa02yaas2yabd2yabm2yabx2yb5p2ybzx2yilr2yrtz2ysdy2yuo42yupa2yuqy2yuvv2yuxu2yuy52yvzx2yybu2z0032z00e2z0522z05y2z0u42z1td2z1tx2z2c02z3hm2z3zz2z49z2z4aa2z4bd2z4p92z4q22z4qx2z4s02z4vv2z4y32z4z92z5012z50b2z50m2z50w2z51z2z52l2z53x2z54t2z55d2z55n2z55u2z5672z57b2z57k2z57t2z5a22z5ax2z5bz2z5ck2z5fv2z5k22z5kx2z5nx2z5pv2z5s42z5tt2z5u22z5ux2z5v72z5w02z5xy2z5ys2z5z32z5zc2z5zw2z6432z64w2z69w2z6bt2z6sk2z6tx2z6u72zaw22zc0m2zdrn2zfc02zffu2zfzw2zo002zpo92zppu2zpxq2zpzx2zrck2zt462ztas2ztbd2zu042zu0z2zu182zw012zwk22zwny2zxq02zya02zybm2zyby2zyk02zyo42zz012zz0m2zz0w2zz3z2zz542zz5w2zzcl2zzdg2zzfx2zzn52zzng2zznz2zzoa2zzpx2zzrm2zzrv2zzts2zzu22zzux2zzvz2zzwm2zzxy2zzyt2zzz32zzzd2zzzo2zzzv300083009x300bu3013y301pv309zn309zw30a9v30abk30bny30bzv30kex30lfw30sza30t0430t0y30t4030t5x30tzx30u1w30uox30utx30uu530uvb30vo730vpl30vpu30vz1313c231o9z31po631pzw31xzx324wm32x0934ffw34wnc34zcm34zw235elt35uty35uvw360kd367ht367mt38vzy38xgh3910t391td392xe3950o3955w3969y39f5x39zc13a01w3a1s33a3463a9s53a9z43a9zy3aa9w3abnz3abo83ahst3arhm3at023atuo3aup73aurz3autw3auvv3bc003bizx3bnoj3bnpy3bnzv3bpn23bpnx3bpo63bs543by0r3by9x3bzxy3bzyt3bzzm3c1by3c6o43c6vv3c7zx3ch5v3ci1w3ckqs3clat3clbx3crfd3crfu3crzw3d4053d4tm3d5as3d5bx3dao43das13dbbz3dbck3dbys3dbzu3ddpu3efc23enhf3f6l73fasl3g1on3gak33ggo13gk023gnzv3goa93h0w53hqbx3i7kj3io1v3iolc3iuam3iuvw3ivzy3j5zz3j8lb3j9nx3jffw3jfzo3jfzx3jg1w3jt003jzzx3mgvx3mq5t3n1zx3nuvw3o5fx3o5u53o5zx3oacm3oaze3ofc13offu3ofzv3ou033ouc13ouz23ouzx3ow023owji3oz013oz0d3ozc03ozcw3ozny3ozzu3p5933p5s03pov03pzl23pzyc3q04i3q0nw3qgmf3qi8q3qnc03qnyb3qnzv3qobu3qowp3qp013s4wp3s8k23t0053t55x3t5zy3t6093taw23tevx3tfa33tfzx3tkxs3tuzy3tzzw3uuu73v5473vfkx3wj023wkqt3wkrx3womu3wone3wozw3wqo53wqvw3wrzy3x4053x40z3x4ng3x4z43x5ar3x5bx3x8ca3x8nc3x8nx3xanm3xbc03xbrb3xbzv3xdzv3y0523y5zy3yaf33yafy3yaz33yazx3ycck3ycn43ycz13yfc23yfzx3ytv43yu023yuz13yuzw3yvoy3yw023ywnc3ywnx3yz023yza33yzc03yzfx3yzzv3zco13zfjx3zg2b3zhg03zio53zipa3zivv3zjzx3zo043zo1s3zpoe3zqny3zt033zt0y3zt1i3zta43ztc03ztzx3zuzi3zx9r3zxat3zzg33zzjy3zzk83zzq23zzzi3zzzt400024000n4002b4003c4003x40046400k3400ko400mu400nd400ny400xc401zz402o4402vv403024035w40384403bh403c1403cl403eu403f4403fe403fv403g8403lt403m2403mm403nz403s5403w2403wd403wm403xz403ya403yt403z4403ze403zn403zw404084041v4049w404bl404bv4055v405pb405pw40cby40cu040d5440dc140dpv40dw140dzd40dzn40dzx40e0840g0540har40hb240hbx40ibq40ic040iu440iz140izx40jc440jco40jcz40jje40jo240jte40jtx40jwq40k0140k0m40k3e40k3y40k7a40kbz40kc940kdx40kk140kkc40kkm40kma40kn140knb40knw40kpm40kpv40kul40kxe40kxy40kz040kzl40kzv40lis40lo140lzz40m1x40mbl40mbx40mly40mo540moo40mp940mt640muu40mvx40n0340n0b40n0w40n2040n5x40n8340na240nbg40nbq40nbz40ncc40nck40nfd40nfw40ng840nm240nn440nnq40nnx40no940npx40ns440nt940nu340nvs40nw040nwm40nxz40nyt40nz340nzc40nzn40nzu40o0740o1l40o9x40obt40pc940pnc40pnw40po540ppu40pzl40pzu40rat40rc840rfj40rs240su440u0240ufl40uz140uzv40wri40xfw40xxz40xzw40y1v40y6040y9v40ybk40ybu40zy640zzv41hzy41q8341qbn41rpy41ru441rw341rz441rzy420k1427da427o3428nc428nx429o1429rx42abd42abl42abx42adv42bc242bzv42cbu42do642hqn42upa42uvw42vzy42zt6431td432gi435034350x4355e4381a439464394r439bf439by439e643af443au543aw343az443boz43bw643c0343c0n43c3d43c3y43ck343ckn43cne43cnz43dkr43dry43ebn43eby43epa43evx43f0x43f2m43f8543fc243fcm43fdz43feu43ff343ffe43ffn43ffw43fhv43fo043fpy43fs543fu443fue43fw343fwd43fwm43fxz43fyu43fz443fze43fzo43fzy43g0943g1w43g6m43g9x43gbl43gbw43h4843hfw43hmk43ho843hpx43mlr43mm043o8343pob43ppx43pyb43qbv43tas43u0443u0n43uw243uz243vte43w0243w0m43w0w43w3e43w3y43wk243wkd43wkn43wnc43wnx43wzm43xzq43xzz43y0k43y1n43y8343y9z43ybm43yo543yp943z0343z0x43z5y43z8543zay43zc043zcl43zfe43zfx43zm243znz43zo943zpx43zu343zw143zys43zz243zzd43zzm43zzw440074409x440bv4415w441bz441pw441za446p3449fw449px44a1m44a9x44ia144xc9450024503y450k3450kd450ne450ny450uo453044535x453fx453zx4549x4553x45547455e8455fw455nx455o8455pw45do045dpx45k0145k0m45k3e45knd45nfx45nny45nzn45nzw45o9z45p0045p0l45p0v45pnw45po545pp245pzu45zzw46f3047bzo47v3r48sfr498ld49ifc4a1ro4a3zx4abps4ac8o4acdo4agt34ai8r4aknx4anc24bk054bk244blby4bmz24bpkf4bqdc4brc04brwc4c1pw4c1y04c1zx4c3fd4c7cf4c80n4c9hy4c9o14cabd4cabm4caby4cbc14cbo04cbzv4ccbu4cnsp4cs034d2zx4d46g4d55x4d8ry4de834deby4deo54dffx4dfkf4dfpy4dfyt4dfzx4dh5w4dj0u4dktw4dphn4dpot4dppx4dpyv4dpzy4dr2c4drpx4drzx4dyo64dzzn4dzzx4e0bl4e1zc4ebg64f55v4ffo84fpnx4g0054g6vf4g7ov4gh5y4gk044gkkf4gknh4gko04gkqt4gkrc4gkrx4gkym4gl0t4glas4gma44grc24grcl4grfw4grw24grzx4gv0t4h4064h40q4h47e4h4k64h5004h55k4h59z4h5at4h6u44hbc14hbzx4hdoj4hu0a4i05d4iaa34iabr4iac04iaf34iafc4iafx4iau34iauo4iaz24iazx4ifc24ifcl4iffw4ifw24ifzx4iiyn4inar4ip5y4ipoa4itat4iu044iuf44iuo04iuu34iuz24iyo54izzx4jdby4jfjc4jipa4jq3d4jq3y4jwqs4jyf24jyzf4jzir4jzo14jzw34k0004k00l4k01q4k03a4k03n4k03w4k0ac4k0by4k0dd4k0g44k0k14k0km4k0kw4k0nc4k0nw4k0o74k0um4k0zv4k29z4k2p94k3854k3c24k3cm4k3fc4k3fv4k3w24k3wn4k3ze4k3zw4k5474k5y64ka3d4kc1e4kc1l4kgpr4kic24kidr4kih24kjcp4kk024kk0m4kk3c4kkk24kkkn4kknb4kknw4km004kmo54kn034knc14knfg4knfy4kng94kno04knta4knwm4knya4knze4knzw4ko9f4kob14koye4kp024kuy64ky9x4l57m4l6bn4l6pa4lcj14lfhm4lo3d4lp4m4lpcm4lprk4lprw4lptt4lpzy4lq9y4lqbm4lqbx4lrc24lrcm4lrfw4lrhv4lrpx4lrzo4lrzx4m8ad4ma004ma9z4mabm4mabx4mb044mb564mbze4mbzx4mrje4mt7n4muo44mupa4musm4muvd4muvv4muxl4mv5w4mvfw4mvyt4mvzx4mw254mwbu4n1ty4n5034n50y4n52m4n53y4n55v4n5a34n5z34n5zx4n8k54n8ni4n8o24n8qt4n9454na044naa34nabq4naf34naz34nbo34nc014nc0c4nc0m4nc3b4nc3x4ncbz4nck24nckd4nckn4ncnd4ncny4ndol4ndpz4ndrx4ne9z4neby4neo24neox4nepi4nes04nevu4nf004nf0l4nf1z4nf5u4nf824nfa04nfaw4nfbg4nfbr4nfbz4nfca4nfcl4nfdx4nfe94nfes4nff24nffc4nffm4nfft4nfg64nfh04nfhk4nfhs4nfml4nfnx4nfo94nfpu4nfs44nfu14nfw04nfwm4nfys4nfz24nfzc4nfzl4nfzv4ng064ng1u4ng604ng6l4ng7y4ng9m4ng9v4ngb84ngbj4ngbt4nh0w4nh3w4nh464nh4s4nh5t4nho84nhpv4nhy74nkk44nmdy4nmnd4no0a4np0x4np5o4npfv4npm04npmm4npny4npoa4npp34nppu4npyt4npzx4nq084nq7z4nq9w4nqbu4ns064nsa64nsk54nsrx4nt464ntbd4ntc74nte64nu034nu0y4nufy4nuu44nuuf4nuys4nvq34nvw64nw024nw0m4nw0w4nw3e4nw3x4nwk34nwkn4nwnc4nwnx4nxq04nxrx4nxzz4ny0a4ny0l4nya04nybd4nybl4nybx4nynv4nyo44nyof4nyp94nyvf4nyvx4nyxv4nyy54nyyz4nz024nz5x4nz854nzbr4nzc04nzcl4nzcv4nzff4nzfo4nzfx4nzmm4nznz4nzo94nzpy4nzq84nzs44nzvh4nzw04nzwm4nzxy4nzya4nzyu4nzz34nzzd4nzzn4nzzv4o0084o01l4o01v4o06m4o09x4o0a94o0ah4o0bl4o0bu4o15v4o1mt4o1nx4o1o64o1pv4o1ys4o1z24o1zv4o3at4o3ks4o8pi4o8vx4o9c04o9fx4o9ny4o9zw4oa604oa9n4oa9v4oabl4oabu4oad04obzm4ojq94ouqw4p0014p03d4p3c24p3cl4p3fw4p3g74p3m24p3o04p3zw4p4u54p4zh4p5004p50m4p50v4p53w4p5444p5k14p5km4p5o64p5p94p5zu4pdoa4pfo74ph464pmbx4pnff4pnzx4poy34ppo64ppp24pppv4ppz24ppzw4py9y4qnyd4qtny4rtex4ryed4scan4suzn4u3cm4u3fv4ugo24ugpr4ukk24uknb4uknv4ulkr4umpa4umvy4unc24uns54unzw4vqbm4vtzv4wgx74wuvx4x6oz4xdrm4xedd4xfc14xffv4xfw24xfzw4xh464xywi4xzs54xzzw4y8a04y8ll4y9fw4y9zy4ya9e4ya9w4ybz34yv854ywqt4z00w4z2004z3c14z3dy4z3f34z3fn4z3fu4z3ny4z3zw4z49w4z5014z52k4z53v4z5464z55u4z5m04z5nx4z5o74z5pw4z8rb4zdpv4zfe64zjo34znc14znnx4znz34znzn4znzv4zooy4zp014zpnw4zpzv4zxxy4zxzd4zxzn4zxzw4zy9x4zyo34zzp34zzzm506vw507s6507u4507zx50cw250vbo50vby511nf511pu51411514ro515ar515bx518nb51avx51b5x51bbz51bnx51bzu51cbt51e0651fnv51nnd52koa52kpx52kzy53abv53ccp550v355cfp55cpf561pw56pv456qv056uvx56vzy57j1y57poa57ppw57s0657t0a57zzx58wyd59dpx59ffv59ixg59mab5b1zx5b6zn5bol15c5u45c5w25c5zx5c75x5ckk35ckp35ckzy5cmk25cpm15cpny5cpo95cppu5cprk5cpzw5crpv5cuu45cuz25cuzn5cuzy5cybx5cz175czzu5d1s35djkp5f7kf5fcwn5g4mp5h1te5h2ky5h55x5h5zy5hkob5hkpy5hmdc5hp5x5hppw5hrdy5hv075hzzw5i1pn5i1zm5ip1x5ivnz5jfnw5jzbq5k92v5lq725njcd5nrrz5o00e5o3fw5o3s65o3y05o3zx5o41v5o5jt5o5zw5o91w5oa0n5oadx5oalz5obod5odpv5odzd5odzx5oj625ojty5oknd5okny5onc25ono05onpx5onzv5oobu5p4r25pkvl5po3e5poae5prpy5pzre5q01y5q0bo5q0by5q83p5qart5qbzw5qr775r8qu5r9eh5rb3v5rc4t5rcne5rfcn5rffx5rfw35rfzy5rh3p5rir55ro015rpo05rppx5rpzy5rq9x5rwny5rxt25rzz35rzzx5tfo75tp035u6vw5unod5urfw5uv0t5uvby5v0a15v5ar5v5bw5v9o15va005vaas5vabw5vamr5vanm5vao45vbc05vbzv5vcbu5vds45w5045wboe5wczn5wfpy5wio25wjog5wkc25wky05wkzy5wpnz5wpob5wppx5wpzy5wqbn5wtct5wune5wuz15wuzc5wuzx5wwnc5wybm5wylo5wynm5wzne5wzny5wzzv5xfnu5xgny5y03d5y0ny5y2y65yadx5yafm5yand5ydc15ydfx5ydpw5ydz45ydzy5yk005yknb5yknw5yl195yl7y5ylry5ylz65ym0a5ymbx5yn205yn5x5ync15ynw15ynzv5yund5yuz15yw3d5yz985z01b5z06s5z1465z1v25z5055z50z5z6bz5z6ty5z6vv5z75w5z7zx5zcuz5zdtd5zfhm5zh035zh0c5zh0x5zh205zh5v5zhzx5zone5zpo15zpol5zpq05zq8n5zqbn5zrcm5zrfv5zrhu5zrta5zryt5zrzx5zt465zuu65zv0s5zwjv5zwp25zybq5zyk15zz055zzc35zzg15zzo25zzry5zzzh600006000b6001m6001x6008m600a1600ac600b4600bn600by600sm600vw601026010n6010x6015w601cm601fw601ja601k3601nz601oa601ou601p4601pe601po601pv601q8601u3601uy601w1601wm601xr601y0601ya601yt601zd601zo601zx6021w6029x602bv603dx603et603fm603fv603xz603zv604056054560564605b2605bx60603606u4606z1606zx608k2608nb608nx608z0609046097o6097y609cn609g0609h4609ho609hx609o1609ol609ro609rx609zg609zz60a0a60a1460a1o60a1y60a4560a5060a6360a8260a8b60a8m60a9660aa060aaa60ab260abc60abl60abx60aka60alo60anm60anv60ao560aoy60ap960apj60as060auu60avx60b0360b0b60b0l60b0w60b3y60b5460b5w60b6s60ba260bbg60bbz60bcl60be060bfe60bfx60bi360bnq60bnx60bo860bpn60bpw60brv60bs460bu360bux60bw160bxy60bya60byk60bys60bz360bzd60bzm60bzu60c0760c1c60c1l60c1v60c2460c9x60cbl60cbt60cp760d3w60dnc60dnw60dos60dvz60dzu60e7y60gu460gzy60io860ixc60izm60k1o60kby60knm60knv60lc060lcl60lfw60lpw60lw160lzw60m9v60mbk60mbu60moy60ne760nnx60no860nxn60nxy60nzv60u5060vzx615046155w61662616bl61c0n61cny61doc61drn61e8361ec961fbs61fc261ffw61fob61fpx61gbw61kuy61kz461mdd61mk261mmu61mne61mnz61n6161o0161o1n61oa161oac61obo61obz61oq461ovy61p0361p0y61p5e61p5x61pc261pf461pfx61pi661pjb61pk361pnz61poa61pp361ppe61ppx61prm61pv961pyu61pz461pze61pzp61pzy61q0861q9x61qbw61r8561ra261re861rfw61rn461rpn61rpw61rxp61rzn61t4661tas61tbx61u0y61vqm61vzh61w0161wnc61wnw61ww061y0061y0k61y1o61y8m61yab61ybm61ybx61yo561yq361z0361z0x61z2161z3z61z5461z8561zc161zcl61zfy61zhv61zny61zo961zoj61zpx61zu361zxz61zya61zyr61zz261zzc61zzm61zzw62006620896209x620bv62101621yh621z0621zb629pw629zx62a2562a9w62akj62tzx62vpw62zd1630o9630yi633fx633zx637q463c0163ca163dzx63e9x63f5263fcj63ffw63fny63fo863fpw63m0a63mbm63mbx63n5x63nfy63nzw63obv63oc563pnw63po563r4763xzy63y9x63zxx647zp64unh64v0t64v2764vat64vmh651ml651o0651pw651zx6540665441655at655by655ci658nd65bzx665z566fzp66h2b66k0y66knf66knz66koa66kp366kpx66krv66ku366kz366kzx66mdx66p5x66po966ppw66pzx66u0466uz366xzg66ybe66zzp66zzy674o967oj16803d683md683zx6871y688ot688p268a8268aa168ac868ada68adw68afk68aji68ak168anc68ap068c0068dml68do068do968dpw68dzx68k0268kk268knc68knx68ko768kz168mbn68nzx69cfd69h0y69o3b69q1n69rm269rzw69ydn69z7l69zc169zzy6a0096a00r6a01k6a01v6a06w6a09z6a0aj6a0bl6a0bx6a0k96a1o06a1oa6a1pw6a1y06a1zw6a3ti6a6u46a80c6a8nw6aa0a6aaa06aabm6aabw6ab036abnz6abpq6abpz6abzp6abzx6aj4w6aupa6auvv6avo96avxz6avzx6b4e66b4qn6b50x6b55v6b5c06b5pw6b5u36bfbh6bfc06bfcb6bfea6bffu6bfm16bfpv6bfwm6bfzn6bfzw6bg616bgbu6bj0t6bj146bj466bjat6bjq46bkng6bkp36bkpy6bkz36bm0w6bma16bmc06bmca6bmdc6bnz66bnzz6bo1m6bo1x6boby6boo26bop86bp006bp0v6bp3y6bp496bp5u6bpbz6bpdy6bpe96bpfu6bpi26bpk06bpkw6bplz6bpml6bpn56bpne6bpnp6bpnx6bpo86bpoj6bpos6bpp26bppc6bppl6bppt6bpq66bprj6bprs6bps36bpuw6bpw06bpxy6bpy96bpyt6bpz26bpzb6bpzm6bpzv6bq066bq1u6bq7z6bq896bq9w6bqbt6brcj6brdw6bre66brft6bro76brpm6brpv6bs056bt466btbn6btbx6btly6bu036butv6buu46buz26bw016bwbz6bwdx6bwk26bwkn6bwlq6bwnb6bwnx6by006by9r6bya06byab6bybc6bybm6byby6byoz6bytq6byvy6bz026bz0x6bz5x6bzc16bzcm6bzfy6bzny6bzo96bzpo6bzpx6bzu26bzw06bzxz6bzya6bzyt6bzz36bzzd6bzzn6bzzv6c0076c01u6c08a6c09x6c0bl6c0bu6c1m06c1n26c1o76c1pn6c1pw6c1zm6c5936c8nb6c8o56c8ve6c9nf6c9o86c9px6c9zw6ca7y6ca9v6cabu6clxe6cpa96d70t6d8u36da016dd036dd406ddoa6ddpw6deo16deom6deu56df646dfca6dfdb6dfdw6dfe46dffk6dfo66dfoz6dnze6dnzw6do9y6dobv6dpnx6dpo66dppv6dpzw6e0066edlx6ff466flzy6h5946huib6iabz6iand6idpw6iuzv6jgn26jwhw6jzzz6k01l6k0ab6k0nv6k15x6k1u26k1zv6k5476ka006kabv6kbpp6kbzx6kcbw6knfd6l55x6lkk46lop96lppw6lpzx6lq9x6lzc06lzy06lzzv6m4u56m4zy6m6xb6m8ac6m9546m9u36m9zy6ma9w6mby76mbzd6mio56mku76mzc56n50w6n5466nbc36ncu96ndny6ndo96ndok6ndpu6ndrt6ndxz6ndzw6ne8a6ne9w6nfbg6nfca6nfck6nfdn6nfdv6nfe56nffu6nfma6nfnx6nn0w6nnyt6nnz36nnzv6no9y6npnm6npnx6npzv6nwnn6nxw06nxxq6nxxz6nxzw6ny7p6ny9w6nybv6nzpd6o0076o01b6o1au6o3g16o5rp6o6o56o6vw6o7o06o7tb6o7zy6odcq6oh216ohu36okk66oko26okon6okqt6omk56orcm6orm26orzx6ouqu6ouvb6ov0a6ov0t6ov1x6p00b6p1e06p1pw6p4056p41a6p47y6p4hy6p4o16p4om6p4qu6p4re6p4ry6p4tm6p5006p5096p51y6p5466p55b6p55u6p56y6p5aa6p5as6p5bd6p5bo6p5by6p5ku6p5lz6p6z26p6zx6p71d6p7936p8016p80m6p82t6p8k26p8kn6p8nb6p8nx6pa9z6pabm6pao46pap96pavo6pavw6pb026pbc06pbcl6pbfw6pbny6pbs46pbyb6pbys6pbzd6pbzn6pbzv6pcbu6pdn26pdnw6pejm6pfdn6pfg46pfly6pfmi6pfnw6pl7l6pmbl6pmbu6pwvn6py2z6q8yx6qngc6qs056qtat6qtby6qtog6quyu6quzy6qzzw6rc1v6rg0m6rjo06s7kc6sadx6shat6shby6sizy6sk3d6skmt6sknc6smo56snzw6t06v6t6bo6tagu6tb6z6tvbz6u5at6u5by6uaa06uabm6ubzw6uo076up5c6upbz6uuvx6uvsr6uvtc6uvzz6vcnx6vf236vfbj6vffw6vt476vt836vtat6vtbz6vuu56vvg26vvzs6vwnc6vya06vybn6vyo56vypa6vyvy6vzcm6vzfy6vzs66vzw26vzyl6vzyt6vzze6vzzo6vzzw6w0086w01w6w08b6w0bm6w0bv6w1pn6wa1n6wc076wc6u6wfln6wklw6xhby6xok76yhzy6yi456ymmo6ymmx6ymv96yplt6ypvk6yvts6yweb6z5b46z5by6z5ku6z6pz6z6z36z6zy6zaby6zbzx6zc9y6zfau6zhbn6zvi6700057000f7000z700547005y705037050y7055w705c2705px705s5705zo705zx707w170acm70af370afy70fc170fcm70ffv70kcd70kob70kp370kpy70pnz70poa70s0570t4670tby70tvy70tzu70u0370u0y70u5470u5z70uf470ufy70uk470un670unf70uo070up370upo70upy70urn70uu470uuz70uw270uy070uz370uze70uzo70uzy70v0770v9y70wk270wn370wnc70ybl70ybx70z5w70zc170zfw70zk270znz70zpe70zs570zu370zuy70zw170zwm70zxz70zyk70zz270zzd70zzn70zzv7100q7109w710bb710bu711nx711o6714gs714rm7158u71594715as715bm715bw719rl71abu71aoy71bc071bo771fqn71o0471rqc71t0471tzy72i5472iz272izy72j9z72joc72knc72knx72nzx73h2173i9y73mf473n6n73prm746z3746zy74ab374abm74abx74bzx74pv474qjc74ygu74z527500z750u6750v0755047550z7555x755zz75fc275o0175oby75u0475upz75uvt75uy175uz375uzz75w0275y0075z0y75z3h75zfe75zu475zzw760087609y761mc76ymo76ytv77iu577iz377j0877mo677n18783db78k0778ngo78opx78yde78ymc7943i7957i795by7983z798mt798nd798ny79bzx79cbw7a6bn7a8mz7aazz7aevx7afc37aha47alic7auz37auzy7awn47awnd7awny7aybe7azw27azze7b3ub7bfdb7bfdk7bfje7bgne7bgny7bipa7bivw7bnt67bpoy7bptx7bq0n7bsoq7bt037bt4a7btcm7btk47bzcq7bzq27bzzj7c0037c00n7c03d7c03y7c0dy7c0k37c0kn7c0ne7c0nz7c1pz7c1qb7c2007c3037c3c27c3cm7c3cv7c3ea7c3f47c3fe7c3fw7c3mn7c3q97c3w27c3wn7c3ze7c3zx7c41w7c4627c9wq7cany7ccu07cdcn7cdnz7cdzx7cffw7ch817chat7chby7ciu47cizy7cjcp7cjda7cjjy7cjln7cjo37cjox7cjte7cjty7ck027ck0n7ck2l7ck3e7ck3y7ckbp7ckc07ckdd7ckdy7ckg57ckk27ckkm7ckm17ckmt7cknc7ckno7ckny7cko77ckpv7ckxe7ckxz7ckzm7ckzw7cmab7cmbd7cmby7cmm97cmnb7cmo57cmop7cmvw7cn037cn5w7cnc07cncc7cncl7cnfe7cnfx7cnnz7cnpw7cns57cnw17cnwc7cnwm7cnxz7cnzd7cnzw7co077co9x7cobv7cpk27cpnx7cpo77cppv7ctjy7cuwa7cuxe7cuxy7cuzn7cwsc7cwvx7cxru7cybm7cybu7d3je7d5hf7det07dnv27do3y7dpqb7dq0b7drc37drzy7e80n7e8k37e8nd7e8ny7eabe7eabn7eaby7eac77eb5x7ebze7ebzn7ebzx7edo77eidf7es7c7esko7euo67f98n7fbpu7fc047fc0o7fc3e7fc3z7fck47fcko7fcnf7fcnz7fepb7fevy7ff057ff0y7ff5y7ffc27ffcn7ffeu7ffff7fffx7ffhw7ffw37ffwn7ffy07ffzf7ffzz7fgbn7fh487fpcx7fpyb7fvje7fvt47fw027fw0n7fw3f7fw3z7fwg67fwk37fwkn7fwm17fwnd7fwno7fwnz7fwpx7fwz27fyo67fyut7fz047fz187fz5y7fz7m7fzc27fzcm7fzfe7fzfy7fzo07fzpy7fzuz7fzw27fzwm7fzz37fzze7fzzx7g0087g00s7g01w7g0457g09y7g0bm7g0bw7g1nz7g1o87g6xe7ga6d7gabm7gby87gjfp7gq907gqk37h03d7h50w7h55w7hawb7hez87hknd7hkny7hkxz7hm477hnzy7ho087hpny7hpo77hpxy7hpzw7hu5o7ihc27iiqn7j4x97j5by7jaby7jaln7jghd7kkk47kkng7ko017kuz37kwny7kzzx7l7tn7lgne7lr2z7lwo37lzbx7m02b7m8b07ma0n7maan7many7mjjy7mkk17mkno7mknx7ml7z7mlo37mmbn7mmby7mmd37mmo67mnfx7mnzx7mo1v7muz27mw9s7mwnn7mwnx7n6pa7n6vw7nfcz7nfro7ng6z7ngbo7nhu47nitn7nok37npom7nprn7npry7nqbz7nqs27nrc17nrfw7nrok7nrzw7nydd7nz067nzz77o0017o00b7o01n7o01y7o0a17o0ac7o0bz7o1037o1o07o1po7o1pw7o1y07o1yb7o1zx7o2807o5as7o5by7o5cs7o5nv7o6z37o71v7o7q27o8m17o8nc7o8ny7o90z7o97y7o9co7o9cy7o9g07o9he7o9hn7o9hy7o9o27o9ov7o9r47o9ro7o9ry7o9zz7oa1z7oa467oa5u7oa827oa8b7oa8w7oaa07oaab7oaat7oabd7oabn7oaby7oac77oadc7oadw7oagz7oak17oaln7oaly7oam87oanc7oanw7oao57oap97oavd7oavw7ob037ob0x7ob1s7ob3y7ob547ob5v7obc17obfw7obnf7obny7obo97obpw7obw17obxz7obya7obze7obzn7obzw7oc077oc7z7oc9w7ocbm7ocbv7ocdj7od3y7odnx7odo67odpm7ofdn7oj067ojhz7ojoc7ok297okdn7okdx7oknm7ol5x7olc17olhu7om9w7ombm7onzw7op707oupa7ovtb7pd4o7pffx7pj5b7pmjk7pn6v7po027po0b7po1o7po1z7poac7pow97ppcm7ppfy7ppo07ppoa7pppy7ppw27ppyv7ppzp7ppzz7pq097pq1x7pqbx7przx7pt467pt5b7ptbz7pwnd7py007py1z7py477py827pyab7pybo7pybz7pynn7pynx7pyvy7pz0y7pz547pz5y7pzc17pzfy7pzpy7pzs67pzu47pzya7pzyu7pzze7pzzo7pzzx7q0bw7q83o7q8nx7qhlb7r2in7rc0c7rc1o7rckc7rfzn7rfzw7rm1o7rm657rmbn7rnc27rw3o7s0057s07x7s1007s1au7s6vw7s7o07s7zy7sgzu7sh0y7sh5w7shu47skni7skqt7skr37skrx7smg87srcm7ss6n7su6t7suo27suz67suzz7sv097sv0s7t0vx7t1e07t1oa7t4037t40e7t40y7t4187t41j7t46s7t47x7t4c17t4cw7t4hw7t4k37t4nf7t4nz7t4qt7t4r37t4rw7t4u47t4up7t4z37t4zx7t5087t51w7t5447t54f7t54p7t54z7t5597t55t7t5637t57h7t5807t5957t5aq7t5b17t5bb7t5bl7t5bw7t5c67t5e47t5kt7t5lx7t5mf7t5q37t5zt7t6027t60d7t6c07t6z17t6zm7t6zx7t79y7t8007t8gp7t8k17t8na7t8nw7t9037ta457ta9g7ta9z7taaa7taar7tab17tabk7tadv7taf07tao37taop7tap87tavx7taxl7tb027tb547tbbg7tbc07tbcj7tbet7tbfx7tbhl7tbn57tbnz7tbo87tbpy7tbs47tbw17tbwm7tby07tbys7tbz37tbzd7tbzn7tbzv7tc1u7tc437tc9y7tcbb7tcbk7tcbu7tddx7tdhj7tdmj7tdzt7te057tery7tf2i7tfly7tfmg7th9y7tkxm7tmbl7togv7tpv37tqz37tupa7tuvw7tv0y7tybu7u0047u0z47u1447u5047u50y7u5px7u9b57uacm7uaf37uafx7uanz7uaz37ucjt7uck27ucn37ufc27ufcm7ukfx7uknf7uknz7ukoa7ukpx7ukz37ukzy7upnq7upoa7uppw7us057us0g7us6t7ut467ut5u7utar7utbx7utmg7utod7utq27utv37utvd7utzs7uu017uu0w7uu167uu527uu5w7uua27uubp7uubz7uuck7uuf37uuk27uund7uunx7uup27uuq77uutt7uuu37uuud7uuum7uuv77uuvr7uuw17uuxf7uuyr7uuz07uuzb7uuzl7uuzw7uv067uv0q7uv4x7uv937uv9w7uvbt7uw007uwby7uwna7uwnw7uxhn7uxzx7uy3a7uy637uy9z7uybk7uyo47uyoz7uyqw7uyvx7uz027uz5x7uzc17uzck7uze07uzfx7uzne7uznz7uzo87uzpx7uzu27uzuy7uzwm7uzz37uzze7uzzn7uzzv7v0067v09x7v0b17v0bl7v0bu7v0o27v1n37v1nv7v1o57v1or7v5937v5aq7v8jz7v97m7v9ze7vabm7vfcp7vfda7vfg07vfjd7vfjx7viog7vipa7vism7vivv7vjcm7vjfw7vjs67vjze7vk9y7vpjy7vpo37vptd7vpty7vsqy7vsvx7vt0y7vtu47vtzd7vuu67vyz47vzc57vzo27w0017w00m7w03b7w03x7w0an7w0bz7w0k27w0kn7w0nd7w0ny7w1on7w2vx7w3bs7w3c27w3cn7w3fe7w3fw7w3w27w3wn7w3zd7w3zx7w4627w70t7w8cd7wac97wadc7wak17walq7wand7wde07wdfx7wdoa7wdpv7wdzd7wdzx7we817webv7wg057wgk47wgo07wh467wh5u7whar7whb27whbc7whbx7whch7wi027wiu47wivs7wiz17wizx7wjc27wjcm7wjd77wjg17wjjc7wjjw7wjo07wjoa7wjq07wjtc7wjtw7wjw47wjzq7wjzz7wk0k7wk0u7wk1e7wk3c7wk3w7wk507wka07wkbn7wkbx7wkdc7wkdv7wkgo7wkh97wki17wkic7wkk17wkkb7wkkm7wkkv7wklp7wklz7wkmq7wkn07wkn97wknk7wknv7wko57wkp07wkpt7wkq47wkxc7wkyy7wkz97wkzt7wl7x7wlnr7wloa7wlq07wlzy7wm097wm0j7wm0u7wm637wm8c7wm9r7wma07wmaa7wmbb7wmbk7wmbx7wmdv7wmly7wmnu7wmo47wmof7wmoo7wmp97wmsl7wmvx7wmyf7wn027wn217wn5y7wnc07wnck7wnea7wnfx7wnnz7wno87wnpx7wnrv7wns57wnu37wnw17wnwm7wnya7wnyt7wnz37wnzd7wnzo7wnzv7wo077wo1v7wo617wo9o7wo9y7wobl7wobu7wojx7wp007wpe77wpnd7wpnw7wpo57wppv7wpq57wpzu7wuxc7wuxy7wuy77wuyz7wx7w7wxhw7wxzx7wy9w7wyb17wybl7wybv7wz667x51a7x57n7x57x7x5ho7x6a07x6o57x6pa7x7px7x7zy7x8k77xfbv7xfco7xfd87xffz7xfhn7xgbo7xgqz7xh037xh0y7xh5w7xh7w7xhuz7xlb47xob67xpe27xpob7xprm7xq007xq967xqa07xqby7xrbh7xrcm7xrea7xrfv7xrnz7xrzn7xrzx7xud87xzo27xzzz7y01m7y0bn7y0by7y0ln7y1fw7y1o07y1oa7y1pw7y1yb7y4hx7y4ng7y4u57y51x7y5457y5a07y5ar7y5b27y5bx7y60y7y6jt7y6z17y6zm7y6zx7y7cn7y7g27y8007y80b7y8a17y8dx7y8k17y8lq7y8na7y8nl7y8nw7y8o67y8zu7y9027y90w7y9177y97m7y97w7y9c07y9ck7y9fz7y9hm7y9m17y9nz7y9o97y9ok7y9pz7y9rm7y9zo7y9zx7ya087ya0j7ya1l7ya1w7ya437ya4y7ya627ya6m7ya6w7ya807ya8b7ya957ya9f7ya9p7ya9y7yaa97yaaj7yaaq7yab07yaba7yabj7yabv7yac67yad97yalm7yalw7yan87yank7yant7yao47yavx7yb027yb0w7yb5x7yb8z7ybc17ybck7ybdg7ybfx7ybi57ybny7ybo97yboj7ybpe7ybpx7ybs57ybu37ybw27ybwm7ybxz7ybyk7ybyt7ybz47ybze7ybzn7ybzv7yc077yc9x7yca87ycbk7ycbu7ycc47ydnn7ydnw7ydo57ydpu7ydzu7yj057ykbm7yklm7ykn97yknl7yko57ym9x7ymbm7ymbv7yo067yo6t7yobu7yp467ypby7yppa7yrg27yt2n7yt5z7yt9b7yuo57yuof7yuoq7yuoz7yupa7yupj7yuqd7yuqy7yus17yusl7yuty7yuut7yuvd7yuvn7yuvw7yuxl7yuy57yuza7yv037yv5x7yv857yv9a7yvbi7yvc17yvcl7yvfx7yvi57yvja7yvli7yvnz7yvpp7yvpx7yvs67yvtb7yvyu7yvzx7yw077yw257yw9x7ywbm7ywlv7yxnz7yyf67yyu67yzo67z0047z00o7z0k57z0uz7z1td7z2037z2k37z2ne7z34c7z3cy7z3fz7z3hy7z4bz7z4o57z4pa7z4q37z4qy7z4vx7z4yf7z4zu7z5027z50d7z50n7z50y7z5177z5207z53q7z53z7z55e7z55o7z55w7z57l7z5a37z5ay7z5bs7z5c17z5cm7z5fx7z5k37z5ky7z5ls7z5ng7z5nz7z5px7z5u37z5uz7z5zx7z61w7z6437z64e7z64y7z67z7z69y7z6o47z6op7z6p77z6vv7z8ni7z97j7zacm7zafy7zbc67zc027zc0n7zc3d7zc3y7zcc07zck37zcko7zcne7zcny7zdk57zdqb7zdyd7ze8c7zea07zes17zesm7zev47zevx7zf027zf207zf2m7zf5x7zf997zfa27zfax7zfbi7zfbs7zfc17zfcc7zfcm7zfd67zfdz7zfea7zfet7zffc7zffn7zffv7zfhl7zfhu7zfm17zfmm7zfnq7zfnz7zfoa7zfoj7zfpx7zfvr7zfw17zfwb7zfwn7zfze7zfzn7zfzw7zg1m7zg617zg6m7zg7p7zg9x7zgbl7zh5v7zhfv7zivu7ziz57zkli7zku57zkz47zkzy7zmad7zmdd7zmlr7zn057zno27znrd7zo007zo1m7zo3b7zo597zoab7zoby7zoo47zoua7zovw7zp027zp4a7zp5w7zp857zpa27zpc17zpcc7zpcm7zpdz7zpea7zpfw7zpi47zpif7zpj97zpk17zpm07zpml7zpnf7zpnq7zpny7zpoa7zpoj7zppd7zppm7zppv7zpq67zprk7zpta7zpu27zpxz7zpyb7zpyk7zpz47zpzn7zpzw7zq8a7zq9x7zqbm7zqbv7zr967zre67zrpw7zry87zs047zs0f7zs0p7zs0z7zs197zs6t7zs7y7zsbt7zsc37zslt7zso17zsrx7zsu57zsz57zszz7zt0u7zt467zt4g7zt4q7zt507zt5b7zt5u7zt647zt827zt8d7ztas7ztbd7ztbn7ztbx7ztc87zte57ztly7zto57ztoe7ztq37zty67ztzt7zu037zu0d7zu0n7zu0y7zu177zu537zu5y7zu857zuay7zubr7zuc17zune7zunp7zunz7zuoj7zup37zus57zusg7zutu7zuu47zuue7zuuo7zuuz7zuv87zuvr7zuw17zuxr7zuy07zuyt7zuz27zuzd7zuzn7zuzx7zv077zv9x7zvaq7zvbv7zvco7zvg27zvgl7zvhq7zvo27zvob7zvq27zvw57zvy37zvzg7zvzr7zw017zw0b7zw0l7zw0v7zw1p7zw207zw3c7zw3y7zw6p7zwa27zwal7zwbp7zwbz7zwc97zwdm7zwg57zwha7zwi37zwji7zwjs7zwk27zwkc7zwkn7zwkw7zwlq7zwm07zwmb7zwmt7zwn37zwnb7zwnn7zwnw7zwo77zwpv7zwu17zwxy7zwz07zx047zx0o7zx7n7zx7y7zxaz7zxc27zxcd7zxcm7zxcx7zxh47zxhy7zxmn7zxo17zxoa7zxq07zxrn7zxrx7zxu57zxz57zxzp7zxzy7zy097zy1x7zy457zy4z7zy637zy6n7zy827zy8b7zy967zy9q7zya07zyab7zyak7zyas7zyb27zybc7zybl7zybw7zyc77zyda7zydm7zydw7zyjz7zyna7zynv7zyo17zyoc7zyom7zyow7zyp77zypi7zypr7zyq07zyqw7zyrg7zyrz7zysl7zytx7zyu97zyut7zyv47zyve7zyvn7zyvv7zyw77zywh7zyxb7zyxk7zyxt7zyy27zyzq7zyzz7zz0a7zz0k7zz0v7zz157zz1q7zz1z7zz3e7zz3x7zz497zz4u7zz537zz5d7zz5n7zz5v7zz677zz717zz7k7zz7t7zz827zz8n7zz997zza07zzaw7zzbf7zzbp7zzby7zzc97zzck7zzcu7zzde7zzdo7zzdx7zze97zzet7zzf47zzfd7zzfn7zzfv7zzg67zzh17zzhj7zzht7zzi27zzix7zzj97zzjj7zzk07zzkw7zzlg7zzlz7zzma7zzml7zzmv7zzn37zznd7zznn7zznw7zzo87zzoi7zzot7zzp37zzpd7zzpm7zzpv7zzq77zzra7zzrk7zzrt7zzs37zzso7zzsy7zzt87zztt7zzu17zzud7zzun7zzuw7zzv77zzvh7zzvr7zzw07zzwb7zzwl7zzwv7zzx57zzxf7zzxp7zzxy7zzy97zzyk7zzyr7zzz17zzzb7zzzl7zzzs800078000g8000q8001a8001j8001t800238003i800428004x80056800608007p8007y8008a8008j8008t8009n8009x800a6800af800ap800az800b9800bj800br800di800lu800o2800u7800vc800vv801008010u8012u801478015v801by801ci801dx801e6801fl801fu801g4801i3801j7801k1801kn801lz801ms801n1801nc801nm801nv801o5801os801p2801pc801pm801pu801rj801s3801uc801uv801w0801xw801y7801yg801z0801za801zk801zs803bz803fu80404805ai806xy8079w808gn808jz808lm808nm808o4808pj808q2808s1808vv808xu808y4809018090w809178093z8095w8097m809c0809fw809hm809hu809mw809ny809o9809ok809pw809rm809ru809s4809wn809zn809zv80a1m80a1u80a2380a6v80a7p80a7y80a9380a9m80a9v80aah80aaq80ab180aba80abk80abs80bbz80bnw80bo680bpv80bw080bz280bzl80bzt80ipa80kda80kgv80klv80lo880svy80t0z80uk880uty80vno80vo8813c2813cm8146n8150n8153x81546815ck81adc81dfx81dob81dpw81f0281f0w81fck81fe681fny81fwk81g0581ggu81hby81i5381iu381iuy81iyt81iz281izx81j0781k0181kk181knc81knx81lo181lqa81lz581m9z81mbl81mbx81mdb81mjz81mo481mp881mvx81mxv81n0281n5f81n5y81nbh81nc181nff81nfx81nnz81no981np481npy81nrl81ns481nu381nw181nwl81nxz81nya81nyt81nz281nzd81nzn81nzx81o0681o1k81o1v81o2681o9y81oa981obl81obv81oc281odh81ojw81ok681oo081oow81op581ou681ozz81p0t81p3x81p4681p5u81pbx81pch81pdc81pdw81pe681pi281pk081pkm81pmr81pn181pnb81pnl81pnv81po381pog81pp081ppa81ppk81pps81pq481ps281pt781pvz81pxx81py781pz081pzb81pzj81pzt81skz81x0381xhm81xnz81xzw81y1m81ybk81ybv81znw81zvz81zxx81zy581zzu82kni82kr482lfb82utn8329f833ej83546835as835bn835ly835nv83bpx83bzw83dny83do683dzw83e1b83f4783wda8407n84af484ag884qib84tby84tof84uz284zc184zz384zzw850d9851ny851o6851zm852bb855as85bny85h9n865uo8663t86fca86fe586knb86knw86ko786ku286mp986nzw86o1186oc586p4886pe786pnc86pny86po686z5x87if087ioz87jnz87prm87sgn87t45883pm883wc885o6886z3888nc889zq88a4588abm88abx88ac788ak088anb88boa88bzv88coy88d4788dny88do688dzm88kbx88nfx88v6j88wc788wdb88xcb89054894o689cux89h0n89nps89okl89rcb89rpd89v1m89wiz89wny89zc189znz89zpx89zw289zzd89zzv8a0068a01u8a09w8a0bk8a1488a1ny8a1o68a1pv8a1xy8a3478a4z48a8468a8a18a8vy8a9py8a9z58a9zy8aa9w8abpk8aiy68akda8akjy8at188ata48aue48auez8auoz8b3c28b3cm8b3w28b41w8b50m8b5208b53x8b5468b5ny8b5o88b5zv8bcs28bcu08bdhm8bdoa8bf2b8bfcb8bfck8bfe68bffm8bffw8bfmb8bi2n8bixz8bk3x8bkbz8bkk28bkn38bknc8bkny8blg08bm448bmbl8bmo48bn028bn5w8bnc18bncm8bnfw8bnoa8bnpx8bnw08bnys8bnz38bnzd8bnzn8bnzv8bo078bo1k8bo7z8bo9x8bobl8bobt8bod98bojy8bok78boo18botx8bp008bp0m8bp338bp3y8bp478bpam8bpby8bpca8bpdx8bpha8bpi38bplz8bpn38bpnc8bpnn8bpnw8bpo48bppt8bpxw8bpy78bpzu8brau8bsu58bw008bx7m8bxc18bxhv8bxrv8bxzw8by9v8bybu8bzfn8bzne8bzwu8bzz28bzzm8c0078c4ne8c6vw8d8u18dao48dbny8dbw18dbzv8ddo68de058dfbx8dfkt8dfnw8dlfv8dlzv8dm258dm9v8dny68dnzv8ertj8ezzw8f4zx8h4ae8hxez8i1yb8iabn8io088io6u8ivzy8k9zx8kdfm8lkya8lzzu8mbra8n5bx8nu1z8o55x8o5zx8o7o88ouzx8ozzd8ozzw8p0bu8p1b68p1nx8p4zy8p5448p5938p5bm8p6xx8p9zw8pabt8pqne8quxd8qwin8qzzw8r6ua8r9n58sgzz8skbx8sn208t1f08t55w8tyo58tzzx8u5938ua9x8uno78vnzw8vou98vy958vyo48vzzu8wqxw8x3do8x3qi8xiu28yij38z59e8zgxz9000n9003y900ky900ne903c1903cn903fe903fx903w2903y09070b90jo490knd90knx90ko790m0090npx90nzd90nzw90o0990pcb90re690u3y90und90uxd90uxo90uxy90uz290uzm90xc090xw190xzw90y9v90ybl90ybu90zwk913nb91df091hwd92klx92knw92xg7938qu93acn93auq93c3d93eal93ffx93fzy93g0993hp493opa93wny9409y948gf949zy94a9x950mb95bah95iz395n0495nzx95oi095pny95zwl97mbv989ji98ybo998nx99amr9akne9auz19bfbu9c00b9c1pw9c1y09c21w9c33e9c51y9c8nx9cabn9cabx9cac79cbpx9cbz29cbze9cbzw9ccbv9cdno9cdny9chbl9ckb49ckbo9ckjz9ckly9cknc9cknm9cko59clc09clzw9cm9v9cmba9dj4s9dmkx9do1o9doam9dp0y9dppo9dppx9drpe9dybe9dyby9e8nw9e9zy9ebxy9efuk9ew8t9fc1o9fc8n9fcac9fe1x9fffw9ffo89fmnn9fmnx9fmuu9fnzx9fwly9fwnc9fxw29h4069h5469h5at9h5bx9h6049h6zy9hb5z9hdnx9he0y9hec29heo09hf1w9hf4f9hfat9hfbw9hfe59hff99hfkr9hfm79hfmg9hh9x9hix29hlyu9hm9w9hmbl9iu049iuz39iv1c9iv949ivbm9j2199j3nc9j4hv9j4u49j4z39j51l9j54e9j58s9j5919ja9w9jabw9k03d9kk029kk0c9kkc09kkk19kknc9kknw9kmby9knff9knfy9knzx9kt5s9kt929ku009kufj9kukm9kul69kunc9kuxa9kuxw9kuzu9kwlx9kxhm9kxhw9ky4e9ky9w9l57n9lda99lfcy9ls0t9m9c39m9zg9maa09mabm9madb9maln9mbze9mbzw9mcbv9mes89miu29mjc19mjrl9mjtj9mjw29mjz59mk979mka09mkbm9mkda9mklk9mklw9mkna9mknk9mlzx9mm9w9mmbl9mmbw9mny79mup99muvw9muw89mv5e9mvzx9mwlm9mzo69n4vx9n50x9n55w9n69x9n6o49n7bh9n7ip9ndrm9neo59nfc19nfcl9nffw9nfhu9nfrv9nfwm9npc19npj89npny9npo99npoj9nppv9nprl9npxq9npya9ns069nt479ntby9nte69ntku9nuu49nuyu9nwca9nwk29nwkn9nwkx9nwnc9ny0a9nya19nybd9nypk9nys19nyvw9nyzt9nz029nz0w9nz5f9nz5o9nz5x9nzc19nzcl9nzea9nzf59nzff9nzfx9nznz9nzpx9nzs49nzuy9nzxz9nzyu9nzz39nzzd9nzzo9nzzx9o0089o01b9o01v9o07z9o09w9o0a99o0bv9o0o39o1bz9o1o79o1pu9o2059o3kt9o3ly9o3mh9o4yu9o4z49o58t9o5939o59y9o6k39o6vp9o6xc9o8bo9o8by9o8i29o8lm9o8nm9o8o29o8p89o8pi9o8vv9o8xk9o9009o90w9o95v9o9bz9o9ck9o9fm9o9fv9o9hk9o9hu9o9m09o9nx9o9o99o9pv9o9rk9o9s49o9w09o9yt9o9zd9o9zm9o9zv9oa079oa1k9oa1t9oa239oa419oa579oa5g9oa5z9oa7x9oa899oa8s9oa929oa9c9oa9m9oa9t9oaa79oaag9oab09oab99oabi9oabt9obc09obos9obpv9oby59obz19obzc9obzu9okk79ovzx9p3fx9p53x9pdoa9pkzx9pnta9pnwm9pnyb9pnzw9po099po9z9poa89ppmu9pppv9ppxx9ppys9psz39ptbx9pund9px7x9pxzx9py079py9x9pybw9pyk69pz009pzkm9pzo59pzpb9pzxv9pzy49pzzt9q0059q6o69qlxd9qv0s9r4049r5bx9r6zx9rbzo9rbzv9rc9y9rd209rdnw9re059rfas9rfks9rfmh9rgzy9rlzx9s5zx9saa49scne9skp39so009stqy9szoj9szzn9szzv9t0809t0ow9t0vl9t1o69t4gs9t4nf9t4z29t5439t5ar9t9zw9tavx9tbnx9tfjd9ts3c9u00d9uj1v9ujcn9uk019ukby9ukdd9ukna9uknw9ukzu9umbl9umvx9unw19unzv9uoar9up0v9up3x9upc89updx9upnw9upo79us0p9uu019uunb9uunx9uuu29uuvq9uuxc9uuxx9uuz09uuzm9uwlm9uxc19uxu39uxw19uxzw9uy9v9uz5n9vnc69vzc29vzzz9w1ok9w3px9w4059w9rn9w9zy9wa099wa969waak9wabk9wabw9wadb9wan99wb5x9wbo99wbu29wbzv9wc089wcbu9wco39wd0k9wdnw9wdzl9wfl49wixc9wjom9wk1n9wka09wkbx9wkk09wkll9wkna9wlxq9wlzx9wmbv9wn8y9wnfn9wnzw9wuo69wuvw9wwjy9x4pa9x50x9x5o99x5vt9x6o49x6oy9x6vc9xffw9xfzd9xfzy9xhkx9xpfw9xpo99xppv9xu0e9xw029xw0m9xwnc9xwzm9xxz69xxzp9xy0j9xya09xyd29xyo49xyvx9xz029xzc19xzck9xzfx9xznz9xzo89xzpx9xzu39xzw29xzys9xzzc9xzzn9xzzv9y0079y01v9y09x9y0bt9y0u79y1nw9y1o59y1pv9y1zu9y2bu9y3479y3au9y3ks9y3zu9y4tv9y4u49y5929y6k29y6nd9y6ny9y6xc9y6xy9y6zv9y8009y89h9y89r9y8a19y8bn9y8by9y8lm9y8nc9y9019y90x9y95e9y95w9y9c09y9fw9y9np9y9ny9y9px9y9s59y9ta9y9w29y9yt9y9z49y9ze9y9zn9y9zw9ya1l9ya249ya8t9ya9d9ya9n9ya9u9yaa79yabj9yabu9yak89ybg69ybos9ybpw9yby69yio59yivv9yjzx9ykbw9ykda9ypoe9yq2b9ys0a9yt039yt0y9yt5v9yuo49yutx9yuu69yv019yvo89yyf39yyxr9yzoo9z0029z3cm9z3fv9z3zx9z46n9z4a99z50m9z51p9z53w9z5459z55b9z5dx9z5nx9z5zu9z8y09zak29zbz69zbzz9zdfw9zdnz9zdoa9zdok9zdpv9ze9x9zesl9zfbg9zfbz9zfca9zfck9zfml9zfzu9zg1j9zhar9zi039ziz19zizx9zk019zkk29zkkx9zknb9zknx9zl059zlo09zlzq9zlzz9zma09zmbl9zmc79zmo29zmod9zmox9zmpi9zmsm9zmvw9zn009zn0w9zn169zn209zn359zn5w9znbz9zncl9zncv9znfw9zni39znmb9znnx9zno99znoj9znpw9znq89znru9znvi9znw19znwb9znxz9znya9znys9znz29znzc9znzm9znzt9zo079zo1t9zo249zo7z9zo9o9zo9x9zoar9zob09zobj9zobs9zoc49zod89zohz9zojx9zomz9zoow9zp009zp3x9zp489zpby9zpdd9zpdx9zpg59zpj89zplz9zpmr9zpnc9zpnm9zpnu9zpo59zppc9zppu9zpxx9zpzk9zpzt9zqc49zr469zr5b9zs049zsz39zt929zt9y9zuf19zuk29zunx9zuu19zuxb9zvg09zvrx9zvzq9zvzz9zwa09zwjg9zwk09zwkb9zwo39zwp89zwvw9zxc09zxfn9zxfw9zxif9zxn59zxny9zxo99zxpw9zxu29zxwm9zxxy9zxyt9zxzd9zxzn9zxzu9zy1u9zy8a9zy8u9zy9v9zyag9zybk9zybt9zyp79zz019zzbz9zzfv9zzmk9zznv9zzo69zzpw9zzuv9zzwa9zzxw9zzy59zzzb9zzzm9zzzu";
for(let i=0;i<packedDistances.length;i+=5){
 const value=parseInt(packedDistances.slice(i,i+5),36);
 distances.set(Math.floor(value/10),value%10)
}
function faceIndex(target){
 let k=0;
 const frame=frames[target[4]];
 for(let j=0;j<9;j++)if(j!==4)k=6*k+frame.indexOf(target[j]);
 return k
}
if(typeof gradeMosaics==="function")gradeMosaics(target=>distances.get(faceIndex(target)));
const pendingTotals=new WeakMap();
// Use the same cache and deferred solver for the board, chooser and print.
window.mosaicMinimum=(s,el,render)=>{
 clearTimeout(pendingTotals.get(el));
 let k=0,total=0;
 el.replaceChildren();
 function calculate(){
  while(k<s.length/9){
   const target=cubeFace(s,k),id=faceIndex(target);
   if(!distances.has(id)){
    pendingTotals.set(el,setTimeout(()=>{
     distances.set(id,findPath(target).length);
     calculate()
    },k===0||!el.dataset.working?140:10));
    el.dataset.working='yes';
    return
   }
   total+=distances.get(id);k++
  }
  if(render)render(total);else el.replaceChildren('Minimum moves from solved',' · '+total)
 }
 delete el.dataset.working;
 calculate()
};
updateMinimum();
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
function renderCube(canvas,state,move,progress,view){
 const hits=[];
 const c=canvas.getContext('2d'),size=canvas.width;
 c.clearRect(0,0,size,size);
 const yaw=view?.yaw??.54,pitch=view?.pitch??.42,s=Math.sin(yaw),u=Math.cos(yaw),v=Math.sin(pitch),w=Math.cos(pitch);
 const eye=[s*w,v,u*w],scale=size*(view ? .17 : .193);
 function project([x,y,z]){
  return [size/2+scale*(x*u-z*s),size/2+scale*(v*(s*x+u*z)-w*y)]
 }
 const {axis,sign,slice}=move?layerInfo(move):{axis:0,sign:1,slice:false};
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
 // Draw from far to near. A rotating middle slice has a fixed slab on each side.
 const near=eye[axis]>=0?1:-1;
 const layers=!move?[null]:slice?[-near,0,near]:near===sign?[null,sign]:[sign,null];
 for(const slab of layers){
  const moving=!!move&&slab===(slice?0:sign);
  if(move){
   const center=[0,0,0];center[axis]=(slice?(slab===0?near:slab):sign)*.5;
   square(center,axis,1.5,moving,ink,ink,2)
  }
  points.forEach((point,i)=>{
   if(move&&(slice?Math.sign(point[axis])!==slab:moving!==(point[axis]*sign>=1)))return;
   const k=point.findIndex(n=>Math.abs(n)===2),normal=[0,0,0];
   normal[k]=Math.sign(point[k]);
   const n=moving?rotate(normal):normal;
   if(n[0]*eye[0]+n[1]*eye[1]+n[2]*eye[2]<=0)return;
   const pos=point.slice();pos[k]*=.75;
   if(view&&!move){
    const path=new Path2D();
    for(const [x,y] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
     const q=pos.slice();q[(k+1)%3]+=x*.5;q[(k+2)%3]+=y*.5;
     path.lineTo(...project(q))
    }
    path.closePath();hits.push({p:point,k,path})
   }
   square(pos,k,.5,moving,ink,ink,2);
   square(pos,k,.461,moving,paint[colours.indexOf(state[i])],moving?'#fff5a3':ink,moving?4:2);
   if(view&&point.every(v=>v===0||Math.abs(v)===2)&&Math.abs(eye[k])>.24){
    const [x,y]=project(moving?rotate(pos):pos);
    c.font='bold 34px sans-serif';c.textAlign='center';c.textBaseline='middle';
    c.lineWidth=7;c.strokeStyle='white';c.fillStyle=ink;
    const label=sides[2*k+Number(point[k]<0)];
    c.strokeText(label,x,y);c.fillText(label,x,y)
   }
  })
 }
 return {eye,project,hits}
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
// Cube-by-cube mosaic runs are independent of one-cube scores and daily attempts.
const tileDialog=document.createElement('dialog');
tileDialog.id='tileChallenge';tileDialog.setAttribute('aria-labelledby','soloHeading');
document.body.append(tileDialog);
const progressKey='studio3.pictureRuns.v1';
let runs=getItem(progressKey,{}),tileRun=null,restoreSolo=null,paintSignature='',savedOK=true;
if(!runs||typeof runs!=='object'||Array.isArray(runs))runs={};
const tileLabel=k=>tr('Row')+' '+(Math.floor(k/(side/3))+1)+' · '+tr('Column')+' '+(k%(side/3)+1);
const runFor=()=>Array.isArray(runs[pixels])?runs[pixels]:[];
const doneTile=v=>v&&Number.isSafeInteger(v.ms)&&v.ms>=0&&(v.moves===null||Number.isSafeInteger(v.moves)&&v.moves>=0);
function storeRun(row){
 if(row.length)runs[pixels]=row;else delete runs[pixels];
 savedOK=putItem(progressKey,runs);
 paintSignature='';paintProgress()
}
const pictureDialog=document.createElement('dialog');
pictureDialog.id='pictureResults';pictureDialog.className='pop';pictureDialog.dataset.user='';
pictureDialog.setAttribute('aria-labelledby','pictureHeading');
document.body.append(pictureDialog);
function pictureStats(){
 const count=side*side/9,entries=runFor().slice(0,count),done=entries.filter(doneTile);
 return {count,entries,completed:done.length,finished:done.length===count,
  sum:done.reduce((a,v)=>a+v.ms,0),moves:done.reduce((a,v)=>a+(v.moves||0),0),
  unknown:done.some(v=>v.moves===null),assisted:entries.some(v=>v?.help)}
}
function playedTiles(stats){
 const list=[];
 stats.entries.forEach((v,k)=>{
  if(!doneTile(v))return;
  const face=cubeFace(pixels,k),key=faceIndex(face);
  if(!distances.has(key))distances.set(key,findPath(face).length);
  list.push({...v,k,face,min:distances.get(key)})
 });
 return list
}
// Uniform faces need no turns and therefore carry no solving method.
const solveMethod=s=>s.unknown?(s.moves?'Screen and physical cube':'Solved with a physical cube'):(s.moves?'Solved on screen':'No turns needed');
const solutionUse=s=>s.assisted?'Solution viewed':'No solution viewed';
const formatScore=s=>s.unknown?(s.moves?s.moves+'*':'—'):String(s.moves);
const moveNote=s=>!s.unknown?'':tr(s.moves?'On-screen turns only':'Moves not recorded');
function victoryHeader(s,updated){
 const colours=['#ffdf47','#ff8271','#55e3be','#73baff'];
 const pieces=Array.from({length:20},(_,i)=>{
  const left=i%2?100-(3+i*3%19):2+i*3%19;
  return `<i aria-hidden="true" style="left:${left}%;top:${(i*37)%90}%;background:${colours[i%4]};--spin:${i*61}deg;--delay:${(i%6)*60}ms"></i>`
 }).join('');
 return `<div class="victory">${pieces}<span class="cup" aria-hidden="true">🏆</span><h2 id="pictureHeading">${tr('Congratulations!')}</h2><strong>${tr(updated?'New score!':'Picture complete!')} · ${s.count}/${s.count}</strong><button data-view="close" aria-label="${tr('Close')}">×</button></div>`
}
const scoreNotes=s=>(s.unknown?'<small>'+(s.moves?'* ':'')+moveNote(s)+'</small> ':'')+(s.assisted?'<small>▶ '+tr('Solution viewed')+'</small>':'');
function pictureCard(s,min){
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 canvas.width=900;canvas.height=1230;
 const text=(y,t,size,colour='#172947')=>{
  ctx.font='bold '+size+'px system-ui,sans-serif';ctx.fillStyle=colour;
  ctx.textAlign='center';ctx.fillText(t,450,y,820)
 };
 ctx.fillStyle='#edf5ff';ctx.fillRect(0,0,900,1230);
 ctx.fillStyle='#172947';ctx.fillRect(0,0,900,118);
 text(79,'★  '+tr('Congratulations!')+'  ★',52,'#ffdf47');
 text(160,tr('Picture complete!')+'  ·  '+s.count+' / '+s.count+'  ·  '+dateOf(today()),29);
 ctx.fillStyle='#172947';ctx.fillRect(84,182,732,732);
 const step=720/side;
 for(let i=0;i<pixels.length;i++){
  ctx.fillStyle=col[pixels[i]];
  ctx.fillRect(90+i%side*step,188+Math.floor(i/side)*step,step,step)
 }
 text(982,tr('Total time')+'  '+fmt(s.sum),53);
 text(1040,s.unknown&&!s.moves?moveNote(s):tr(s.unknown?'On-screen turns only':'Total moves')+' · '+s.moves,38);
 text(1092,tr('Minimum moves')+' · '+min,36);
 text(1150,tr(solveMethod(s)),32,'#146050');
 text(1195,tr(solutionUse(s)),30);
 return canvas
}
function showPicture(view='result',updated=false){
 const s=pictureStats();
 if(!s.completed)return;
 const list=playedTiles(s),min=list.reduce((sum,e)=>sum+e.min,0);
 if(!s.finished&&view==='result')view='time';
 const summary=view==='result',target=pixels;
 const action=(key,label,cls='')=>`<button type="button" class="${cls}" data-view="${key}">${label}</button>`;
 pictureDialog.classList.toggle('winner',summary);
 let html=summary?victoryHeader(s,updated):`<div class="bar"><h2 id="pictureHeading">${tr('Cube breakdown')}</h2><button data-view="close" aria-label="${tr('Close')}">×</button></div>`;
 const shortcuts=`<div class="pictureStats">${action('time','<span>'+tr('Total time')+'</span><b>'+fmt(s.sum)+'</b>',view==='time'?'chosen':'')}${action('moves','<span>'+tr('Total moves')+'</span><b>'+formatScore(s)+'</b>',view==='moves'?'chosen':'')}</div>`;
 if(summary){
  const retryable=list.some(e=>e.min>0);
  html+='<canvas id="finalPicture" '+(retryable?'role="button" tabindex="0" ':'')+' width="720" height="720" aria-label="'+tr(retryable?'Tap a cube in the picture to retry it.':'Picture complete!')+'"></canvas>'+
   (retryable?'<p class="retryHint" role="status">'+tr('Tap a cube in the picture to retry it.')+'</p>':'')+shortcuts+
   '<p><b>'+tr('Minimum moves')+' · '+min+'</b></p>'+
   `<div class="solveInfo"><span>${tr(solveMethod(s))}</span><span>${s.assisted?'▶':'✓'} ${tr(solutionUse(s))}</span>${s.unknown?'<span>'+(s.moves?'* ':'')+moveNote(s)+'</span>':''}</div>`+
   action('share',(permitted()?'↗ ':'🔒 ')+tr('Share result'),'primary')+'<div id="pictureSave" role="status"></div>'+
   action('time',retryable?'↻ '+tr('Improve a cube'):tr('Cube breakdown'))
 }else{
  const excess=e=>e.moves===null?-Infinity:e.moves-e.min;
  list.sort((a,b)=>(view==='time'?b.ms-a.ms:excess(b)-excess(a))||a.k-b.k);
  html+=shortcuts+'<p>✓ '+s.completed+'/'+s.count+' · '+tr(view==='time'?'Slowest first':'Most extra moves first')+'</p>'+scoreNotes(s)+
    (s.finished?action('result','🏆 '+tr('Picture complete!')):'')+
    '<p>'+tr('Tap a cube to retry it. Your previous score is safe.')+'</p><div class="pictureRows">';
  for(const e of list){
   html+=`<button type="button" data-tile="${e.k}" ${e.min?'':'disabled'}><canvas width="90" height="90"></canvas><span><b>${tileLabel(e.k)}</b> ${e.help?'▶':''}<br>⏱ ${fmt(e.ms)} · ${tr('Turns')} ${e.moves??'—'}<br>${tr('Minimum moves')} ${e.min}</span><strong>${!e.min?'✓':view==='moves'&&excess(e)>0?'+'+excess(e)+' ↻':'↻'}</strong></button>`
  }
  html+='</div>'
 }
 pictureDialog.innerHTML=html;
 function replay(k){
  if(target!==pixels)return pictureDialog.close();
  pictureDialog.close();
  if(tileRun)leaveTile();
  enterTile(k)
 }
 if(summary){
  const image=$('finalPicture');
  paintPicture(image,pixels);
  if(image.hasAttribute('role')){
   image.onclick=e=>{
    const r=image.getBoundingClientRect(),n=side/3;
    const cell=v=>Math.max(0,Math.min(n-1,Math.floor(v*n)));
    const k=cell((e.clientY-r.top-image.clientTop)/image.clientHeight)*n+cell((e.clientX-r.left-image.clientLeft)/image.clientWidth);
    if(!list[k]?.min){pictureDialog.querySelector('.retryHint').textContent=tr('This cube needs no turns.');return}
    replay(k)
   };
   image.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showPicture('time')}}
  }
 }
 else pictureDialog.querySelectorAll('[data-tile] canvas').forEach((c,i)=>paintPicture(c,list[i].face));
 const save=$('pictureSave');
 pictureDialog.onclick=e=>{
  const b=e.target.closest('button');if(!b||b.disabled)return;
  if(target!==pixels){pictureDialog.close();return}
  if(b.dataset.tile!==undefined)return replay(Number(b.dataset.tile));
  const next=b.dataset.view;
  if(next==='close')return pictureDialog.close();
  if(next==='share'){
   const current=()=>pictureDialog.open&&target===pixels&&save?.isConnected;
   return protect(()=>{if(permitted()&&current())sendCard(pictureCard(s,min),'mosaic-'+s.count+'-'+dateOf(today())+'.png',save,current)})
  }
  if(next)showPicture(next)
 };
 if(!pictureDialog.open)pictureDialog.showModal();
 pictureDialog.scrollTop=0;
 pictureDialog.querySelector('[data-view=close]').focus({preventScroll:true})
}
function paintPicture(canvas,pattern){
 const ctx=canvas.getContext('2d'),n=Math.sqrt(pattern.length),step=canvas.width/n;
 for(let i=0;i<pattern.length;i++){
  ctx.fillStyle=col[pattern[i]];
  ctx.fillRect(i%n*step,Math.floor(i/n)*step,step,step)
 }
}
function offerPicture(){
 if(pictureStats().finished)showPicture()
}

function paintProgress(){
 if(!$('pictureRun'))return;
 const signature=locale()+pixels+inkEnabled+pan;
 if(signature===paintSignature)return;
 paintSignature=signature;
 const stats=pictureStats(),{entries,completed,finished,sum}=stats;
 const badges=entries.map((v,k)=>doneTile(v)?`<i style="grid-area:${1+Math.floor(k/(side/3))}/${1+k%(side/3)}">✓</i>`:'').join('');
 for(const zoomView of [false,true]){
  const marks=$(zoomView?'zoomTicks':'pictureTicks'),panel=$(zoomView?'zoomRun':'pictureRun');
  marks.style.setProperty('--columns',side/3);
  marks.innerHTML=badges;
  panel.hidden=!completed;
  panel.innerHTML=completed?`<div class="tileStats"><strong>${finished?'🏆':'✓'} ${completed}/${stats.count}</strong><button type="button" data-view="moves" aria-label="${tr('Total moves')} ${formatScore(stats)}">↻ ${formatScore(stats)}</button><button type="button" data-view="time" aria-label="${tr('Total time')} ${fmt(sum)}">⏱ ${fmt(sum)}</button><button type="button" data-reset title="${tr('Start picture again?')}" aria-label="${tr('Start picture again?')}">↺</button></div>`+
   (finished?'<button type="button" data-view="result">🏆 '+tr('Picture complete!')+'</button>':'')+scoreNotes(stats)+(!savedOK?'<p>'+tr('Time not saved. Check storage.')+'</p>':''):'';
  panel.onclick=e=>{
   const b=e.target.closest('button');if(!b)return;
   if(b.dataset.view)return showPicture(b.dataset.view);
   if(b.hasAttribute('data-reset')&&confirm(tr('Start picture again?')+' '+tr('Clear ticks, time and moves for this picture only.')))storeRun([])
  }
 }
}
window.paintCubeProgress=paintProgress;
$('language').addEventListener('click',()=>paintProgress());
window.addEventListener('storage',e=>{
 if(e.key===progressKey){if(pictureDialog.open)pictureDialog.close();runs=getItem(progressKey,{})||{};paintSignature='';paintProgress()}
});
function enterTile(k){
 if(tileRun||!box.hidden||active!==null||runClock)return;
 const target=cubeFace(pixels,k);
 // A solved cube already has this face. Repeated taps preserve the original result.
 if(target===target[4].repeat(9)){
  const row=runFor().slice();
  if(!doneTile(row[k])){
   row[k]={ms:0,moves:0,help:false};
   storeRun(row);offerPicture()
  }
  return
 }
 const path=findPath(target);
 // Restore a paused one-cube challenge or Free Play editor on return.
 const prior={mode,level,id,phase,history,hint,elapsed,started,brush,puzzle,rawMoves,practiceTimer};
 restoreSolo=()=>{({mode,level,id,phase,history,hint,elapsed,started,brush,puzzle,rawMoves,practiceTimer}=prior)};
 tileRun={k,board:pixels,label:tileLabel(k),previous:runFor()[k]};
 mode=5;id=null;phase='play';practiceTimer=false;history=[];rawMoves=[];homeView();hint=false;elapsed=0;
 puzzle=[target,path];tileDialog.append(box);box.hidden=false;box.dataset.phase='';
 tileDialog.showModal();tileDialog.scrollTop=0;
 clock();play()
}
function leaveTile(){
 if(!tileRun)return;
 clearInterval(tick);
 tileRun=null;box.hidden=true;box.replaceChildren();box.dataset.phase='';
 $('sizeBox').after(box);tileDialog.close();restoreSolo();restoreSolo=null;
 paintSignature='';paintProgress();

}
tileDialog.oncancel=e=>{e.preventDefault();leaveTile()};
const tileScore=r=>'⏱ '+fmt(r.ms)+' · '+(r.moves===null?tr('Moves not recorded'):'↻ '+r.moves);
function finishTile(ms,sequence){
 if(!tileRun)return;
 phase='finished';
 const previous=runFor()[tileRun.k];
 const attempt={ms,moves:sequence?moveScore(sequence):null,help:hint||!!previous?.help};
 tileRun.attempt=attempt;tileRun.sequence=sequence;
 tileRun.previous=doneTile(previous)?previous:null;
 if(!tileRun.previous)return settleTile(true);
 // Never combine a time from one solve with a move count from another.
 const dt=ms-previous.ms,dm=attempt.moves-previous.moves;
 if((previous.moves===null)!==(attempt.moves===null)||dt*dm<0)return renderTileResult('choose');
 settleTile(dt<=0&&dm<=0&&(dt<0||dm<0))
}
function settleTile(use){
 if(!tileRun||!tileRun.attempt||tileRun.board!==pixels)return;
 const {k,attempt,previous}=tileRun;
 if(use){
  const row=runFor().slice();
  row[k]=attempt;storeRun(row)
 }
 renderTileResult(!use?'kept':previous?'updated':'first');
 if(use&&pictureStats().finished)showPicture('result',!!previous)
}
function renderTileResult(status){
 const {attempt,previous,sequence}=tileRun;
 const [pattern,path]=puzzle;
 const frozen=sequence?`<div class="duel"><div class="goal">${tr('Target face')}${board(pattern)}</div><div>${tr('Your cube')}${board(face(history.at(-1)))}</div></div>`:board(pattern);
 const counts=sequence?tr('Turns')+' · '+moveScore(sequence)+' &nbsp; ':'';
 let body=`<div class="clock">✓ ${fmt(attempt.ms)}</div>${frozen}<b>${counts}${tr('Minimum moves')} · ${path.length}</b>`+
  (hint?'<p>▶ '+tr('Solution viewed')+'</p>':'');
 if(status==='choose'){
  body+='<div class="chooseScore"><b>'+tr('Which score should count?')+'</b>'+slots(2,
   button('keepTile',tr('Keep previous')+'<small>'+tileScore(previous)+'</small>')+
   button('useTile',tr('Use this solve')+'<small>'+tileScore(attempt)+'</small>','picked'))+'</div>'
 }else{
  if(previous)body+='<p><b>'+tr(status==='kept'?'Previous score kept':'New score!')+'</b><br>'+tr('Previous score')+' · '+tileScore(previous)+'</p>';
  body+=button('retryTile','↻ '+tr('Retry this cube'),'timerOption')
 }
 body+=button('picture','← '+tr('Back to picture'),'action')+(sequence?solutionSummary(sequence):'');
 draw('Matched!',body,'picture')
}
paintProgress();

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
  enterTile(y*n+x)
 })
}
bindLesson(g);bindLesson($('zoomCanvas'));

window.addEventListener('pagehide',()=>{if(!box.hidden)pause()});
})();

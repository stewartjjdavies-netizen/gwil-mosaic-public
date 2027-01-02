// Mosaics for the Pyraminx. Each puzzle is one triangle of the picture, pointing up or down, and any of its four faces will do, any way round.
// It's part of the same game as games/mosaic-two.js, which is registered for both, and it saves under a name of its own.
// games/mosaic-pyraminx-faces.mjs works out how a face is made and where each puzzle goes, and is loaded when this opens.
(root=>{
'use strict';
const words={
 sun:"Sun|Haul|Sol|太阳|太陽",
 gem:"Gem|Gem|Gema|宝石|宝石",
 cube:"Cube|Ciwb|Cubo|立方体|立方体",
 petals:"Petals|Petalau|Pétalos|花瓣|花びら",
 kite:"Kite|Barcud|Cometa|风筝|たこ",
 waves:"Waves|Tonnau|Olas|波浪|波",
 heart:"Heart|Calon|Corazón|爱心|ハート",
 compass:"Compass|Cwmpawd|Brújula|指南针|コンパス",
 honey:"Honeycomb|Crwybr|Panal|蜂巢|蜂の巣",
 sail:"Sailboat|Cwch hwylio|Velero|帆船|帆船",
 bow:"Butterfly|Glöyn byw|Mariposa|蝴蝶|ちょう",
 snow:"Snowflake|Pluen eira|Copo de nieve|雪花|雪の結晶",
 flare:"Starburst|Ffrwydrad seren|Destello|星芒|星の光",
 melon:"Watermelon|Melon dŵr|Sandía|西瓜|スイカ",
 tree:"Fir tree|Ffynidwydden|Abeto|杉树|モミの木",
 volcano:"Volcano|Llosgfynydd|Volcán|火山|火山",
 ladybird:"Ladybird|Buwch goch gota|Mariquita|瓢虫|テントウムシ",
 sky:"Sunset|Machlud|Atardecer|日落|夕焼け",
 title:'Mosaics|Mosaigau|Mosaicos|马赛克|モザイク',intro:'Build a picture out of Pyraminxes. Each triangle is one face.|Adeilada lun o Pyraminxes. Un wyneb yw pob triongl.|Construye un dibujo con Pyraminx. Cada triángulo es una cara.|用金字塔魔方拼出图画，每个三角形是一个面。|ピラミンクスで絵を作ろう。三角形1つが1つの面だよ。',
 pieces:'{0} triangles|{0} triongl|{0} triángulos|{0} 个三角形|三角形{0}個',carry:'Carry on|Cario ymlaen|Continuar|继续|続ける',start:'Start|Dechrau|Empezar|开始|はじめる',
 tap:'Tap a triangle to make it. The pale ones are still to do.|Tapia driongl i’w wneud. Mae’r rhai golau ar ôl i’w gwneud.|Toca un triángulo para hacerlo. Los pálidos aún faltan.|点一个三角形来完成它。浅色的还没做。|三角形をタップして作ろう。うすい色はまだのもの。',
 next:'Next triangle|Y triongl nesaf|Siguiente triángulo|下一个三角形|次の三角形',picture:'Back to the picture|Yn ôl at y llun|Volver al dibujo|返回图画|絵にもどる',pictures:'Choose a picture|Dewis llun|Elegir un dibujo|选择图画|絵をえらぶ',
 make:'Make this on any side. Any way round is fine.|Gwna hwn ar unrhyw ochr. Mae unrhyw ffordd i fyny’n iawn.|Haz esto en cualquier cara. Vale en cualquier posición.|在任意一面做出这个图案，方向不限。|どこかの面に、これを作ろう。向きは自由だよ。',
 moves:'Moves|Symudiadau|Movimientos|步数|手数',fewest:'Fewest|Lleiaf|Mínimo|最少|最少',undo:'Undo is free.|Mae dadwneud am ddim.|Deshacer es gratis.|撤销不计步数。|元に戻しても手数は増えない。',show:'Show me the turns|Dangos y troeon|Enséñame los giros|演示步骤|手順を見る',now:'Now you try it.|Dy dro di nawr.|Ahora te toca a ti.|现在你来试试。|今度は自分でやってみよう。',try:'Try it|Rho gynnig arni|Probar|试试|やってみる',
 yes:'That’s it!|Dyna fe!|¡Eso es!|就是这样！|できた！',perfect:'Fewest turns!|Y nifer lleiaf o droeon!|¡El mínimo de giros!|最少步数！|最少の手数！',filled:'It fills {0} triangles in the picture.|Mae’n llenwi {0} triongl yn y llun.|Completa {0} triángulos del dibujo.|它填好了图画中的 {0} 个三角形。|絵の中の{0}個がうまった。',
 made:'You made every different face in {0} turns.|Gwnest ti bob wyneb gwahanol mewn {0} tro.|Hiciste cada cara distinta en {0} giros.|每个不同的面共用了 {0} 步。|ちがう面を全部、合計{0}手で作った。',
 done:'You built it!|Rwyt ti wedi’i adeiladu!|¡Lo has construido!|拼好了！|完成！',total:'You made every different face in {0} turns. The fewest possible is {1}.|Gwnest ti bob wyneb gwahanol mewn {0} tro. Y lleiaf posib yw {1}.|Hiciste cada cara distinta en {0} giros. El mínimo posible es {1}.|每个不同的面共用了 {0} 步，最少可以是 {1} 步。|ちがう面を全部、合計{0}手で作った。最少は{1}手。',
 storage:'Progress couldn’t be saved on this device.|Doedd dim modd cadw’r cynnydd ar y ddyfais hon.|No se pudo guardar el progreso en este dispositivo.|无法在此设备上保存进度。|この端末に進み具合を保存できませんでした。',
 failed:'This couldn’t be opened. Please try again.|Doedd dim modd agor hwn. Rho gynnig arall arni.|No se pudo abrir. Inténtalo de nuevo.|无法打开，请再试一次。|開けませんでした。もう一度ためしてね。',
 hold:'On your own one, start with it solved, {0} in front and {1} underneath. A small letter turns just the point.|Ar dy un di, dechreua gydag ef wedi’i ddatrys, {0} o dy flaen a {1} oddi tano. Mae llythyren fach yn troi’r pwynt yn unig.|En el tuyo, empieza con él resuelto, {0} al frente y {1} abajo. Una letra minúscula gira solo la punta.|用你自己的魔方时，从还原状态开始，{0}朝前，{1}在下。小写字母只转动尖角。|自分のものでは、完成状態から{0}を手前、{1}を下にします。小文字は角だけを回します。',
 right:'The right side should be {0}.|Dylai’r ochr dde fod yn {0}.|El lado derecho debe ser {0}.|右侧应为{0}。|右側は{0}になります。',other:'Mine has other colours there|Mae lliwiau eraill yno ar fy un i|El mío tiene otros colores ahí|我的颜色位置不同|わたしのは色の場所がちがう',
 stand:'Building it on a table|Ei adeiladu ar fwrdd|Construirlo en una mesa|在桌上拼|机の上で作る',roll:'Roll up a strip of card and tape it to make a ring for each one. Stand the Pyraminx in it point down, with the side you made flat on top.|Rholia stribed o gerdyn a’i dapio i wneud cylch i bob un. Rho’r Pyraminx ynddo â’i bwynt i lawr, a’r ochr wnest ti’n wastad ar y top.|Enrolla una tira de cartulina y pégala con cinta para hacer un aro para cada uno. Apoya el Pyraminx dentro con la punta hacia abajo y la cara que has hecho plana arriba.|把一条卡纸卷成圈并用胶带粘好，每个魔方一个。把金字塔魔方尖角朝下放进去，让做好的那一面平放在上面。|細長い厚紙を丸めてテープでとめ、1個につき1つ輪を作ろう。ピラミンクスをとがった方を下にして立て、作った面を平らに上へ向けよう。',
 inkY:'yellow|melyn|amarillo|黄色|黄',inkB:'blue|glas|azul|蓝色|青',inkR:'red|coch|rojo|红色|赤',inkG:'green|gwyrdd|verde|绿色|緑',
 own:'My drawing {0}|Fy llun {0}|Mi dibujo {0}|我的画作 {0}|自分の絵 {0}',pinwheel:'Pinwheel|Melin wynt|Molinillo|风车|かざぐるま',star:'Star|Seren|Estrella|星星|星',flower:'Flower|Blodyn|Flor|花|花',mountain:'Mountain|Mynydd|Montaña|山|山',fish:'Fish|Pysgodyn|Pez|鱼|さかな',world:'World map|Map o’r byd|Mapamundi|世界地图|世界地図'};
const languages=['en','cy','es','zh','ja'],esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';');
// Nine stickers for each puzzle. All of them can be made, whichever way round the colours go: tests/mosaic-pyraminx.mjs checks.
const art={pinwheel:'BBBRGYRGGYRBGBBGRGBGYBRBGGRBGYBRBGGRYRBGBBGRGBBBRGYRGG',
 star:'BBBBBBBBBBBBBBYBBYYBBBBBBBBBBYBBBBBBBBBBBBBBBBBBBBYBBBBBYBYYBYYYBBYBYYBYBBBBBYBBBBBBBBBBBBYBBBBBYBBYYYBBBYYBYRYYYYYYYYYYBBBYYBBBYBBBBYBBBYBBBBBBYYYYRYYYYYRYRRRRRRYYYRYYYYYYBBBBBBBBYBBYBYYBYRRYRRYRRRYRRRRYRRRBBYBYYBYYBBYBYYBYYYRRRRYRRRRRYRRYRRRYBBYBYYBYYBBBBBBBBYYYRYYYYYYRYRRRRRRYYYYRYYYYBBYBBBBBBBBYBBBBYBYYYBBBYYBYRYYYYYYYYYYBBBYYBYBBBBBYBBBBBBBBBBBBBBBBYBBBYBBYBYYBYBBYBYYBYYBBBBBYBBBBBBBBBBBBBBYBBBBBBYBBBBBBBBBBBBBYBBYBBBBBBBBB',
 flower:'BBBBBBBBBBBBBBGBBBBBBBBBBBBBBBBBBBBBGBBBBBBBBBBGBBBBBBBBBBBBBBBBBBBBGBBBRRGRRRRRRGRRRRRRRRBBBBBGBBBGBBBBBBBBRRGRRRRRRRGRRRGRRGGRRRRRRRRBBGBBBBBBBBGBBBBBBGRRRGRGRRRBRYYYBBYRRGGRRRGRGBBBBBBBBBBBBBBBBBRRRRRGRRRYYRYBRYBBRYYBYRBYBRRRRRGRRRBBBBBBBBBBBBBBBBBBRRRRRGRRRRYYBYRBYBYYRYBRYBBRRRRRGRRRBBBBBBBBBGBBBBBBBBRRGGRRRGRRBRYYYBBYGRRRGRGRRBBGBBBBBBBBGBBBBBBGRRRRRRRRRGRRRGRRGRRGRRRRRRGBBBBBBBBBBBBBGBBBGRRRRRRRRRRGRRRRRRBBBBBGBBBBBBBBBBBBBBGBBBBBBGBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBGBBBBBBBBBBBB',
 mountain:'BBBBBBBBBBBBYYYBBYYYBYBBYBBBYYBYBBYBBYYBYBBYBYYBYBBYBBBBBBBBBBBBBBYYYBBYBBBBBBBBBBBBBRRBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBRRBRBBRBBBBBBBBBBBBBBBBBBBBBRBRRBBBRRBRRRRRRBBBBRRBBBBBBBBBBBBBBBBBBBBBRRRRRRRRRBRRBRBBRBRRRRRRRRRBBBBBBBBBBBRRRRBBRRRRRRRRRRRRRRRRRRRRRRRRRRRRBBBRRRBBRRRRRRBRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRBRRRGGGGGGGGGGGGGGGGGGGGGGGGGGGGBGBBBBBBGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGBGGGGGGGGGGBGBGGBGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGBBBBBGBBBGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGBBGBGGBGGGGBGBBGBBGGGGGGGGGGGGGGGGGGGGGGGGGGG',
 fish:'BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBRBBRBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBRRBBBBRBBBRRBBBBRBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBYYBBYBRRRYRRRRRRBRRRRRRBBBBBBBBBBBBBBRBBRBBBBBBBBBYYBBBBYBBRYYRYBRYYRYYRYRRYYBYYBBBBYBRYBBBBRBBBBBBBBBBBBBBBBBBBBBYYYYYYYYYRRYRRYRRYYRYRYYRYYYBYYYYYYYYRYRYYRYBBBBBBBBBBBBBBBBBBYYBYBBYBBYBYBBYBYBYRRYRRYRRYRRYRRYRRYYYYYBYYYBRRBRRBRRBBBBBBBBBBBBBBBBBBBYYBYGBYGYYYYYYYYYRRYRYRRYRRRYRYRRYRYYYYYBYYYRRBRBRRBRBBBBBBBBBBBBBBBBBBYYGYYYYYYRYYRYYRYYRYYRYYRYYBYYYYYYYYRYYRYYRYYBBBBBBBBBBBGBGBBBBGYYBBBBYBYRRYRBYRRYYRYRBYRYYYBBBBYBBBYRGBBGRBBBBBBBBBBBGGBGGBGGBBBYBYBBYBBBYRRBBRBBBBRRBBRGBBGBBGBBBBBBBRBBRBGBBGGGGGBBBBBBBBBBBBBBGBBBBBBBBBBBBBBGBBBBBBBBBBBGBBBBBGBGBBGBGGGBBBGGBBGGBBBBGBBBBBBBBBBGGGGBGGGGGBGGGGGGGGGGGGGGGGGGBGGGGGGBBGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG',
 world:'BBBBBBBBBBYYBBRBYYYYYYYYYYYBBBBBBBBBBBBBBBBBBBBBBBGBBYBBBBBBBBBRRBBBBBBBRRRBBBRRBYBYYBYYBYBBYBYBBBBBBBBBBBBBGGBBBBGBBGGGBBBBGBBBBBBBBBBRRRRRBRRRRRRRBRRRRYYYBBBBYBYYRBBBYBBBBBRRRRRRBBBGGGGGGBBBGGGGGGBBBGGBGGBBBBBBRBBRRRRRRRRRRBRRRBRRRRBBBBBBBBBRRRRBRRRRGRRGRRRRRGGGGGGGGGBGGBGGGGGBBBBBBBBBBBBBBBBBBRRRRRRRRRRRBBBBRBBBBBBBBBBBRRRYBYRRYRRGGGGGGGGGGGGGGGGGGBGBGGBBBBBBBBBBBBBBBBBBBBRBBRBBRBBBBBBRRBBRBBBBBBBBBYYBYBBYBRGYYGBGGYGGGGGGGGGGGGGGGGGGGBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBRBBBGBBBBBBBBBGBBBBYYBYBYYBYYGYYYYYYGBGBBBBBBBGBBBBGBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBGGGGGBGGGBBGBBBBBBYYBYBYYBYBBYBYGBBYBBBBBBBBBRBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBGGBGBGGBGBBBBBGBBBBYBYBBYBYBBBBBBBBBBBBBBBBBBBBRRRRRRBBBBBBBBBBBBBBBBBBBBBBBBBBBBGGGGGBGGBBBBBBBBBBBBBYYBYYBBBBBBBBBRBBRBBRBBBBRBBBBBBBBBBBBBBBBBBBBBBBBGBBGBBGBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB',
 sun:"BRBYYYRRYYYBYRBYRRBYYRYBRYRBYYRYBRYRYYBYRBYRRBRBYYYRRY",
 gem:"GGGBRYGGRYBGBGGBGGGRYGRGGRGGBYGBGGBGYRGRGGRGGGGGRBYGGR",
 cube:"BBBYYYYYYGGBYBBGGYBRRBYBRRYBGGBGBGGGRRBRBBRRRBBBRGRRGR",
 petals:"GRGRRYGGRYRGRRGRGGGRYRRGGRGGRYRRGGRGYRGRRGRGGGRGRRYGGR",
 kite:"BGBYGGBBGYYBBBBYBBBGGBBBBGBBRRBBBBRBRRBBBBRBBBRBRRRBBR",
 waves:"BBYYYGBYYYGGYYBYGYYGGYGYGGYRGGRGRRGRRRGRRBRGRBBRRRGBRR",
 heart:"YYYYYRYYYYYYYYRYYYRRYYYYRYYRYRYYYYYYYRRYYYYRYYRRRRRRRRRRRRRRRRRRRYRRRRRRRYYYYYRYYRRRRRRRRRRRRRRRRRRYYRYYYYRYYYYYYYYYYRRRRRRRRRRRRRRRRRRYYYYYYYYYYYYYYYYYYRRRRRRRRRYYYYYYYYYYYYYYYYYYYRYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYY",
 compass:"BBBBBBBBBBBBBBBBBBBBBBBBBBBBRBBBBBBRBBBBBBBBBBBBBBBBBBBRBRRGRRRBBBBBBBBBYBBBBBBBBGYYRBBRYBYYGBRBYRBBBYBBBBBBBBYBBBBBBYYGBYBYYBGYYYBBYYBYBBBBBBBBBBBBBBBBBBYBYYGYYYBBBBBBBBBBBBBBBBBBBYBBBBBBYBBBBBBBBBBBBBBBBBBBBBBBBBBB",
 honey:"BBBBBYBBYBBBBBYBBYYBBBBBYBBGGGYYBYYBBBYBBBBYBBYGYGGBYYGGGRRYGGYGYBGYGYBYYBBBBBYBBYRGRGGYGGGRYGRGGYGBBYBBBBYBBBYBBBBYBGRYGRGGYGYRGRGGYGGYBBBBBYBBGYBGYGYBYGGGRRYGGYBYGYGGBYYBBYBBBBYBGGGYYBYYBYBBBBBYBBBBBBBYBBYBBBBBYBBY",
 sail:"YYYYYYYYYYYYYYYYYYYYYYYYYYYYBYYYBYYBYYYYYYYYYYYYYYYYYYGBRGRBGRBYYYYYYYYYYYYYYYYYYGGGGGYGGGRRRRRYRRRYYYYYYYYYYYYYYYYYYGGGRRRGGRRRRRRRRRRYYYYYYYYYRRYRRGRYRRRRRRBRRRYRRRRRYRRBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB",
 bow:"BBBBBRBBBBBBBBRBBBRYRRBBRRBRYRBBBBBBRYRBRBRRBRYYYYRYYYRYRRRYRRYYYRYYRYYYRBBRBRRBRBRRRYRRRRRRBYRRRRRBBRBRRBRRBBRBGBBBBRRBGGGGGGBRRGGGGGGRBBGBBBBBGGBGGRGGGGYGGGYGGYBGGGGRGGGBGGBBBBGBGYGBBBBBBGGBBBBGBBBBBBBGBBBBBBBBGBBB",
 snow:"GGGGGGGGGGGGYYYYYYYYYYYYYYYYYYYYYYYYGGGGGGGGGYYYYYYYYYBYYBBBYYBYYBBBBYYBYYYYYYYYYGGGGGGGGGYYGYGGYYYBBYBYBBYYYYYBBYYYBYBBYBBYBYGYYGYGYYYYYYYYYYYYYBYBYYBYYBYBBBYBBYYBYYBYYBYYYYYYYYYYBBBBYYBYYYBBBYBYBBBBYYBBBYBBBBYBYYBYBBBYBYYBYBBYYBBBYBYBBBYBYBBBBBBYYBYYYYYYYYYYYYBYYBYYBYBYBBBYBBYYBYBYYBYYYYYYYYYYYGYYGYGYYYYBBYBBYBYYYYBBYYYBBBYBYBBYYYYGYGGYYYGGGGGGGGGYYYYYYYYYYYBBBBYYBBYYBBBYYBYYYYYYYYYGGGGGGGGGYYYYYYYYYYYYYYYYYYGGGYYYYYYGGGGGGGGG",
 flare:"RRRRRRRRRRRRRRRRRRRGGRGRRGRBBRBRRBRRRRRRRRRRRRBBRBRRBRGGRGGGGRGRBBBBBRBBGGRGRRGRRRRRRRRRRRRRRRRRRRRBBRBBBBRBBRGRRRRRRRGGGGGRGGRRRRRRRRRRRRGGGRRGRRBRRGRRRGRBYYYYYYGRRRRBRRRRRRBBBRRBGGGGGRGGRYYGYRBYYYBYYRYGYYYBBBBBRBBRBBBBBRBBRBYYRYGYYYYYGYRBYYYGGGGGRGGRRRRBBBRRBGRRRRBRRRGRBYYYYYYRRBRRGRRRRRRGGGRRGRRRRRRRRRRGGGGGRGGBRGRRRRRRBBRBBBBRBRRRRRRRRRRRRRRRRRRGGRGRRGRRRBBBBBRBBGGRGGGGRGRBBRBRRBRRRRRRRRRRBBRBRRBRRRGGRGRRGRRRRRRRRRRRRRRRRRRR",
 melon:"YYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYGRRYYRYYYRRRYYRYYYRRRYYRYYYRRRYYRYYYRGRYYRGGYGYYGYYRRRRRYRRRRRRRRYRRRRRRRRYRRRRRRRRYRRRYGGYGYYGYYGGYGYYGYRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRGGYGYYGYYRGGRGRRGRRRRRRBRRBRRRRRRRRRRRRRRBRRBGGRGRRGRRGGRGGGGGGRRRRRRRRRBRRBBRBBBRRRRRRRRRRGGGGGGGGRGGRGRRGRRRRRRRRRRRRRRRRRRRGGRGRRGRRYGGYGYYGYRRRGGGRRGRRRGGGRRGGGYGYYGYYYYYGGGYYGGGGGGRGGGYYYGGGYYG",
 tree:"YYYYYYYYYYYYYYYYYYYBBYBBYBBBBYBYBBYBBBGBGGBBBGBBGBRBBBBBBBBBBBBRGGGGGGGGBBBBBBBBBBBBBBBBBBGRGGGGRGGBBBBBBBBBBBBBBBBBBGGGGRGGGRGRGGGGRGGBBBBBBBBBBBBBBBBBBGGGGGRGGGRGGGGGGGGBBBBBBBBBBBBBBBBBBRBBGBGGBGGGGGGRGGGBBGBGGBRGBBBBBBBBBBBBBBBBBBGRGGGGRGGGGGGRGGGRGGGGGGGGGBBBBBBBBBBBBBBBBBBGGGGRGGGRGRGGGGRGGGGGGGGGGGGGRGGGGRGBBBBBBBBBBBBBBBBBBGGGGRBGGGRGGGGBGGGGGRRGBGRGGGGGGBGGGBBBBBBBBBBBBBBBBBBBBBGGGBBGBBBGGRBBGRRRRRGRRGBBBGGGBBGBBBGRGBBRBBBBBBBBBBBBGGGGGGBBBGGGGGGBBBGGGGGGRRRGGGGGGBBBGGGGGGBBBGGGGGGBBBGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG",
 volcano:"YRYRRRRRRYRYRRRRRRRYRYYYYYYRYRYYYYYYRYRRYRRYRRYRYRRYRRRYYRYRYYYRRRRRRRRRYYRYRRYYYYYYYYYYYYRRRRRRRRRYYYYYYYYYYYYYYYYYYRRRRRRRRRRRRRRRRRRYYYYYYYYYYYYYBBYYYBBRBRBBRBBBBBBBBBBYYYBYBYYYYYYYYYYYYBBBBBBBBBRRBBRRRRBBBBBBBBBBYYYYYYYYYYYBYBBYBBBBBBBBBBBBBRRRBBRRBBBBBBBBBBYYBYBBYBBYYYYYYYYBBBBBBBBBRRBRBBRBBBBBBBRBBBBBBBBBBBBYYBYYYYYYYYBBBBYBBBBBBBBBBBBBRBBBBBBRBBRBBBBRBBBBBBBBBBYYBBBBYBBYYYYYBYYBBBBBBBBBBBBBBBBBBBRBRBRRBBBBBBBBBBBBBBBBBBBBYYBYYYYBYGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG",
 ladybird:"GGGGGGGGGGGGGGBGGGGGGGGBGGGGGGGGGGGGGGGGGGGGGBGGGGGGGGBBBBBGBBGGGBGGGGGGGGGGGGGGGGGGGGGGGGGGBBBRGBBBBBBBBBBBBGGBBRBGBGGGGGGGGGGGGGGGGGGRBGBGGBGGBBBYYYBBYBBBYYYBBYGBRGBGGBGGGGGGGGGGGGGGGGGGGBRRRRRRRRBBBBBBBBBBBBBBBBBBRRBRRRRRRGGGGGGGGGGGGGGGGGGRRGRGGRBBBBRBRRBBRRBRBBBBBBRBBRBRBBRGRRGRGBRBGGGGGGGGGGGGGGGGGGGRRRRRRRRRBBRRRBBRRBRBBBBBBBBRRRRBBRRRGRRRRRRGGGGGGGGGGGGGGGGGGRGGBGGBGGRBRRRRRRRBRRRRBRRRRRBRRBRRRRBRRRRRRRGGRGBGGBGGGGGGGGGGGGGGGGGGGGGRGBGGBGBBBBBRBBBRRBRRRRRRBRRRRRRRRBBBBBRBBBRGGBGGBGGGGGGGGGGGGGGGGGGGGRRGBRRRRRRRRRRRRRRRBRBBBBBBRRRRRRRRRGRRRBRRRRGGGGGGGGGGGGGGGGGGGRRGRGBRRRRRBBBRBBRBRBBBBBBRRRBBBBRBRRGRGGRBRGGGGGGGGGGGGGGGGGGRRRRRRRRRBBBRBRRBBBBBBRRBRBRRRRRRRRRGGGGGGGGGGGGGGGGGGGRRGRGGRGBRBRRRRRRBRBRRRRRRRRGRGGRGGGGGGGGGGGGGGGGGGGGRGGRRRRGRRBRBBBBBBGGRRRRGRRGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG",
 sky:"BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBRRRRRRBBBRRRRRRBBBRRRRRRBBBYYYRYYBBBYYYYRYBBBRRRRRRBBBRRRRRRBBBRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRYYYYRRYYRYYYYYYYYYYYYRYRYYRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRYYYYYYYYYYYYYYYYYYYYYYYYYYYRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRYYRYYYYYYYYYYYYYYYYYYYYYYYYRYYYYYYYYRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRGRRBRRRRRBRRBRRRRRBRRBYYYYYBYYBYYYYYYYYYYYYYYYYYYYYYYYBYYBRRRRRBRRBRRRRRBRRBRRRRRBRRBGGGBBRBGRBBBBBRBBRBBBBBRBBRBBBYYYYYYBBBYYYYYYBBBYYYYYYBBBBBRBBRBBBBBRBBRBBBBBRBBRGGGGGGGGGGGBGGGGGGBBBGGGBBGBBBBYGBYGYBBYYBYYYBBBYBBYBBBBBBBGBBBBBBGGGBBGBGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGBGGGGGGYYYGGYBBGYYYBBYGGGBBBGGBGGGGGBGGBGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG"};
const few=[
 "BBBBBYBBB BBYBYYBYY BBBBBGBBB GRRRRRRRR BBBYYYBBY BBBRRRBBR BRRRRRRRR BGGGGGGGG BBGBGGBGG BBBGGGBBG BYYYYYYYY GYYYYYYYY BBRBRRBRR BBBBBRBBB GGRGRRGRR RYYYYYYYY RRRRRYRRR GGGGGYGGG GGGRRRGGR RRYRYYRYY GGYGYYGYY GGGGGRGGG GGGYYYGGY",
 "RRYRRYRRR BBRRRRBBR BBGBBGBBB BBBYBRBBR BYYBYGBYG BBBYRRBBR YBYBYYBYY RBYRYRRYR BBGGGGBBG GGGBYYGGY BBBBYYBYY GBYGBGGBG GGGRRYGGR RYRYYYYYY BGRGGGGGG BGGGGRGGG BBBYBYYBY BRGRRRRRR RGYRYYRYY RRYGYYRYY BBGBGRBGG BBBGGRBBG RRRYYRRRY GBRGBGGBG BBRBBRBBB BRRBRRBRB BRBRRRRRR BBGYYYBBY",
 "YRYYYYYYY RBRYYYBBY BBGGGGBGG BBBRBRBBR BBBBRRBBR BBBBYYBBY BBBYBYBBY RRRRYYRRY RRYYYYRYY BRRBRRBRR RRRYRYRRY BBRRRRBRR RYYRYYRYY BGGBGGBGG BBBBGGBBG BBBGBGBBG GBGGGGGGG RBRRRRRRR BBBYYYBRY BBYYYYBYY BRBYYYRRY GGGBRYGGR GBYGRGGRG BRBRRGRRR BRGBYYBRY BBYRYGBYR BYBYYGYYY BBGBGGBRG BBBGRGBBR BBRRRBBBR GRRGRRGRR GGRRRRGRR",
 "GRRRGRGRR BBBBRRBBB BRRRYRRRR BRRYYYYRY RRRYYYYRY BBBGBGBBB BBGBYYBBY BYYRRRRYR BYYRYRYYR BGBBYRBGR BBGGGGGGG BBBRBRBBB BBBYBYBBB BBGBGGBBG BBYBYYBBY BBYBYRBYB BRRRBRRRR GRRGRRRRR BGGBGGGGG GGGRGRGGG BBRGBBBBB BBBYYYBYY BBBBGBBGB BBBGGGBGG BGBYGGBBG BRBRRRBBR BBYYYGBYY BYYYGGYYG GGYGYYGYG BBRRRGBRR BYGBYYBYY GGGRRYGGY BYYYBYBYY BGGRBRBGR BRRBYRBRR BBRRYRBRR RRYYRRRYR BBBGBRBBB BBBBGRBBB GGYYGGGYG BBYYBBBYB GGGGRGGRG GGGGRGGGR BGGRGGGGG BYYBYYYYY BBYYYYYYY BBRRRBBRR BBRGBGBBG BGGBBRBGB BBRBRRBBR BBRBRRBRB GBRGGGGBG GGGBGRGGB GRRRBRRRR BBBBYGBYG BBBBYBBBY",
 "BBBBBYBBY BBBBBGBBG BBBBBRBBR BGBBGGGGG BYYBBRBYY BBYBYGBBY BGGGGGBGG BBBGYGGYG BBBYRRYRR BBBRGRRGR GRGRRYGGR RYYYYYRYY BBBBRBRBB BBBBYBYBB RRRRRYRRY BBRBYRBBB BGGRGRGGG BRRGGGGGG BBGBYGBBB GGGGGRGGR BYYRYGYYY BRRRRRBRR BRRBBRBBB BBRBGGBBB BRGGGRGGR GRRRRRGRR BBBBRRBRB BYYYYYBYY BBBRBRRBB GBRGBGGRB BYBBYYYYY",
 "BBRBRRBBB BBBBBGBBY BBBRRRRRR BBBGGGGGG BBBGGBGGB BBBYYYYYY BRRRRGRRG BYGYGGBYY GRRRRYRRY GGGYYYYYY BBGBGGBBB GGRGRRGGG RRRYYYYYY BRRRBRRBR GGGRRRBBR GGGRRRRBR GGGRRRBRR BBBYYYRYY BBBYYYYRY GRRRRRBRR",
 "BBBRGYRGG YBYBBYBBY"
];
// The same face turned round is the same face, so each goes by whichever of its three ways comes first.
const spin=[2,4,5,1,3,0,7,8,6],turned=p=>spin.map(i=>p[i]).join(''),same=p=>{const a=turned(p);return [p,a,turned(a)].sort()[0]},plain=p=>p===p[0].repeat(9);
// The fewest turns each one takes, as `few` has them: the first list is one turn, the next two, and so on. Some faces take more on a Pyraminx whose colours
// go round the other way, and some take fewer, so these are the least on either. The page works out the least for the one being used.
const least=new Map(few.flatMap((s,i)=>s.split(' ').map(p=>[p,i+1]))),piecesIn=px=>px.match(/.{9}/g).map(same),lists={},piecesOf=(id,px=pixels(id))=>lists[px]??=piecesIn(px);
// Their own drawings are in draw-two.js, and go by `own-` and the drawing's id.
const ids=Object.keys(art),owned=()=>root.CubeDrawPyraminx?.pictures()||{},pixels=id=>Object.hasOwn(art,id)?art[id]:owned()[id],known=id=>!!pixels(id),named=id=>typeof id==='string'&&/^[a-z0-9][a-z0-9-]{0,60}$/.test(id);
// What's been built: for each picture, the turns each different face took. Fewer than it can be done in isn't a real result.
// A picture this version doesn't know is kept for one that does. `other` is whether their own one has its colours the other way round.
function read(v){
 const out={version:1,now:'',pics:{}};if(!v||v.version!==1)return out;
 for(const [id,row] of Object.entries(v.pics&&typeof v.pics==='object'?v.pics:{}))if(named(id)&&row&&typeof row==='object'){
  const here=Object.hasOwn(art,id)&&new Set(piecesOf(id)),good=Object.entries(row).filter(([k,n])=>/^[YBRG]{9}$/.test(k)&&same(k)===k&&!plain(k)&&(!here||here.has(k))&&Number.isSafeInteger(n)&&n<100000&&n>=(least.get(k)||1));
  if(good.length)out.pics[id]=Object.fromEntries(good)
 }
 if(named(v.now))out.now=v.now;if(v.other===true)out.other=true;return out
}
// Two are joined to everything that's in either, with the better of each. `a` is the one in hand, so it says which picture they're on and how theirs is coloured.
function join(a,b){
 a=read(a);b=read(b);const mine=a.now||Object.keys(a.pics).length?a:b,out={version:1,now:a.now||b.now,pics:{...a.pics},...mine.other?{other:true}:{}};
 for(const id in b.pics){const row={...out.pics[id]};for(const k in b.pics[id])row[k]=Math.min(row[k]??Infinity,b.pics[id][k]);out.pics[id]=row}
 return out.now||Object.keys(out.pics).length?out:null
}
const standing=(id,all,px)=>{const list=piecesOf(id,px),row=all.pics[id]||{},done=list.filter(k=>plain(k)||row[k]).length;return {list,row,done,count:list.length,begun:Object.keys(row).length>0}};
// On Home, how much of the one they're on is built.
const note=raw=>{const all=read(raw),s=known(all.now)&&standing(all.now,all);return s&&s.begun?(s.done===s.count?'✓ ':'')+s.done+' / '+s.count:''};
const bounds=tiles=>{const p=tiles.flatMap(t=>t.ps),x=p.map(v=>v[0]),y=p.map(v=>v[1]),l=Math.min(...x),t=Math.min(...y);return {l,t,w:Math.max(...x)-l,h:Math.max(...y)-t}};
// A picture as Pyraminxes, as large as the canvas lets it be. With `row`, the ones that haven't been made are pale.
const fitted=(tiles,w,h)=>{const b=bounds(tiles),pad=Math.max(2,w*.01),z=Math.min((w-2*pad)/b.w,(h-2*pad)/b.h),X=(w-b.w*z)/2-b.l*z,Y=(h-b.h*z)/2-b.t*z;return {X,Y,z,to:([x,y])=>[X+x*z,Y+y*z]}},heightOf=(tiles,w)=>{const b=bounds(tiles);return Math.round(.98*w*b.h/b.w+.02*w)};
function drawOn(canvas,px,tiles,row,paint,wave){
 const c=canvas.getContext('2d'),{width:w,height:h}=canvas,{X,Y,z}=fitted(tiles,w,h);
 const shape=(ps,k)=>{const mx=(ps[0][0]+ps[1][0]+ps[2][0])/3,my=(ps[0][1]+ps[1][1]+ps[2][1])/3;c.beginPath();ps.forEach(([x,y],i)=>c[i?'lineTo':'moveTo'](X+(mx+(x-mx)*k)*z,Y+(my+(y-my)*k)*z));c.closePath()};
 c.clearRect(0,0,w,h);
 tiles.forEach((t,k)=>{
  const s=px.slice(k*9,k*9+9),on=wave?wave[k]<.5:!row||plain(s)||row[same(s)];c.globalAlpha=1;
  // Rotate the triangular face about its own vertical centre line. This
  // keeps the point and base where they belong for both tile orientations.
  const turning=wave&&wave[k]>0&&wave[k]<1;
  if(turning){
   const x=X+t.mid[0]*z;
   c.save();c.translate(x,0);c.scale(Math.abs(Math.cos(Math.PI*wave[k])),1);c.translate(-x,0)
  }
  if(on){c.fillStyle='#191b20';shape(t.ps,.985);c.fill()}
  c.globalAlpha=on?1:.26;t.cells.forEach((cell,i)=>{c.fillStyle=paint[s[i]];shape(cell,.84);c.fill()});
  if(turning)c.restore()
 });
 c.globalAlpha=1;return {at:(x,y)=>[(x-X)/z,(y-Y)/z]}
}
// Which puzzle a place in the picture is on.
const hit=(tiles,[x,y])=>tiles.findIndex(({ps})=>{const s=ps.map((p,i)=>{const q=ps[(i+1)%3];return (q[0]-p[0])*(y-p[1])-(q[1]-p[1])*(x-p[0])});return s.every(v=>v>=0)||s.every(v=>v<=0)});
function open(stage){
 const t=(k,...a)=>words[k].split('|')[Math.max(0,languages.indexOf(stage.lang))].replace(/\{(\d)\}/g,(_,i)=>a[i]),paint=stage.paint,ink=c=>t('ink'+c);
 const button=(id,label,main,more='')=>'<button type="button" class="'+(main?'pill':'button')+'" data-act="'+id+'" '+more+'>'+esc(label)+'</button>',panel=html=>'<div class="panel">'+html+'</div>';
 const el=q=>root.document.querySelector('#solo .gamePage '+q);
 const shapeOf=id=>faces.shapes[id]||faces.boards[pixels(id).length/9],nameOf=id=>Object.hasOwn(art,id)?t(id):t('own',root.CubeDrawPyraminx.numberOf(id)||1),
  // A drawing with a triangle that can't be made waits in Draw until it's been changed. Nor is there anything to do if every triangle is one colour.
  // It's asked again at each step, as one may be changed or deleted in another tab. What's being made goes by the picture as it was shown.
  ready=id=>Object.hasOwn(art,id)||mine().includes(id),mine=()=>Object.keys(owned()).filter(id=>piecesOf(id).some(k=>!plain(k))&&piecesOf(id).every(k=>plain(k)||faces.make(k)&&faces.make(k,true)));
 let all=read(stage.load()),full=false,board=null,faces=null,gone=false;const first=wanted;wanted='';
 // It may be open twice, so what's there is joined with what's here.
 const save=()=>{all=join(all,stage.load())||all;full=stage.save(all)===false},warn=()=>full?panel(esc(t('storage'))):'';
 const ring='<svg style="width:96px;height:96px" viewBox="-1.05 -.85 2.1 2.1" aria-hidden="true"><path d="M-.95 -.72H.95L0 .8z" fill="'+paint.G+'" stroke="#191b20" stroke-width=".06" stroke-linejoin="round"/><path d="M-.32 -.72L-.63 -.21H.63L.32 -.72L0 -.21zM-.63 -.21L-.32 .3L0 -.21L.32 .3L.63 -.21" fill="none" stroke="#191b20" stroke-width=".05" stroke-linejoin="round"/><path d="M-.72 .02V.95A.72 .15 0 0 0 .72 .95V.02A.72 .15 0 0 1 -.72 .02z" fill="#dfe3ee" stroke="#191b20" stroke-width=".05" stroke-linejoin="round"/><path d="M.22 .165V1.09L.44 1.065V.14z" fill="#fff" stroke="#191b20" stroke-width=".03"/></svg>';
 const stand=()=>'<div class="panel mosaicStand">'+ring+'<div><h2>'+esc(t('stand'))+'</h2><p>'+esc(t('roll'))+'</p></div></div>';
 const filters={},motion=root.MosaicShelf.motion();let stopShelf;
 function choose(){
  motion.reset();stopShelf?.();board=null;
  const list=[...mine(),...ids],now=list.includes(all.now)&&standing(all.now,all),on={back:()=>stage.leave(),carry:()=>picture(all.now)};
  const rows=list.map((id,index)=>{
   const px=pixels(id),s=standing(id,all,px);
   on['pic'+index]=()=>picture(id);
   return {index,id,px,name:nameOf(id),count:s.count,note:!s.begun?t('pieces',s.count):s.done===s.count?'✓':s.done+' / '+s.count,
    rank:root.MosaicShelf.band(s.list,key=>plain(key)?0:faces.make(key,!!all.other).moves.length,[13,25,55,100])}
  });
  const shelf=root.MosaicShelf.view({rows,state:filters,triangles:n=>t('pieces',n)});
  stage.page({title:t('title'),html:root.MosaicShelf.tabs('pyraminx')+'<p class="mosaicIntro">'+esc(t('intro'))+'</p>'+
   (now&&now.done<now.count?'<button type="button" class="action questStart" data-act="carry">'+esc(t('carry')+' · '+nameOf(all.now)+' · '+now.done+' / '+now.count)+'</button>':'')+shelf.html+stand()+warn(),on});
  const page=root.document.querySelector('#solo .gamePage');
  root.MosaicShelf.bindTabs(page,'pyraminx',next=>root.MosaicShelf.switchGame(stage,next));
  stopShelf=shelf.mount(page,choose,(canvas,r)=>drawOn(canvas,r.px,faces.shapes[r.id]||faces.boards[r.count],null,paint))
 }
 const nextOf=s=>s.list.findIndex(k=>!plain(k)&&!s.row[k]);
 function picture(id){
  stopShelf?.();
  board=null;if(!ready(id))return choose();if(all.now!==id){all.now=id;save()}
  const px=pixels(id),tiles=shapeOf(id),s=standing(id,all),next=nextOf(s),over=next<0,kinds=[...new Set(s.list.filter(k=>!plain(k)))],
   // If some were made with the colours the other way round, all of them together can come to fewer than these would take. Then that isn't said.
   used=over?kinds.reduce((a,k)=>a+s.row[k],0):0,best=over?kinds.reduce((a,k)=>a+faces.make(k,!!all.other).moves.length,0):0;
  stage.page({title:nameOf(id),html:'<div class="panel gameUsed"><span><b>'+esc(nameOf(id))+'</b></span><span role="status"><b>'+s.done+' / '+s.count+'</b></span>'+(over?'':root.MosaicShelf.previewKey())+'</div><div class="panel mosaicBoard"><canvas width="1200" height="'+heightOf(tiles,1200)+'" role="img" aria-label="'+esc(nameOf(id)+' '+s.done+' / '+s.count)+'"></canvas></div>'+
    (over?panel('<h2>'+esc(t('done'))+'</h2><p>'+esc(used<best?t('made',used):t('total',used,best))+'</p>')+(id.includes('own-')?'':stage.shareButton)+stand():'<p class="gameNote">'+esc(t('tap'))+'</p>'+button('next',t(s.begun?'next':'start'),true))+warn()+button('choose',t('pictures'),over),
   on:{back:choose,choose,next:()=>face(id,next,px),share:b=>{motion.stop();drawOn(c,px,tiles,s.row,paint);stage.card({title:t('title'),caption:nameOf(id)+' · Pyraminx · '+s.count+' / '+s.count,name:'mosaic-pyraminx',picture:el('.mosaicBoard canvas'),label:t('done'),moves:used,fewest:used<best?null:best},b.nextElementSibling)}}});
  const c=el('.mosaicBoard canvas'),fit=fitted(tiles,c.width,c.height);
  motion.show({canvas:c,id,px,done:s.list.map(key=>plain(key)||!!s.row[key]),
   positions:tiles.map(t=>t.mid),button:el('.mosaicPreview'),
   render:wave=>drawOn(c,px,tiles,s.row,paint,wave)});
  c.onclick=e=>{const r=c.getBoundingClientRect(),k=hit(tiles,[((e.clientX-r.left)/r.width*c.width-fit.X)/fit.z,((e.clientY-r.top)/r.height*c.height-fit.Y)/fit.z]);if(k>=0&&!plain(s.list[k]))face(id,k,px)}
 }
 // The one to make, with its point upwards however it goes in the picture.
 const goal=s=>{const {ps,cells}=faces.upright,d=(p,k)=>{const x=(p[0][0]+p[1][0]+p[2][0])/3,y=(p[0][1]+p[1][1]+p[2][1])/3;return 'M'+p.map(v=>[x+(v[0]-x)*k,y+(v[1]-y)*k].map(n=>n.toFixed(3)).join(' ')).join('L')+'z'},l=Math.min(...ps.map(p=>p[0])),y=Math.min(...ps.map(p=>p[1]));
  return '<div class="panel gameTarget mosaicGoal"><svg style="width:104px;height:92px" viewBox="'+[l-.02,y-.02,1.04,.91].join(' ')+'" role="img" aria-label="'+esc([...s].join(' '))+'"><path d="'+d(ps,1)+'" fill="#191b20" stroke="#191b20" stroke-width=".03" stroke-linejoin="round"/>'+cells.map((p,i)=>'<path d="'+d(p,.84)+'" fill="'+paint[s[i]]+'" stroke="none"/>').join('')+'</svg><p>'+esc(t('make'))+'</p></div>'};
 function face(id,k,px){
  motion.stop();
  if(pixels(id)!==px)return picture(id);
  const s=px.slice(k*9,k*9+9),key=same(s),{goal:from,moves:path}=faces.make(s,!!all.other),turns=[];let used=0;
  const head=()=>goal(s)+'<div class="panel gameUsed"><span role="status">'+esc(t('moves'))+' <b>'+used+'</b></span><span>'+esc(t('fewest'))+' <b>'+path.length+'</b></span></div>',back=()=>picture(id);
  const b=board=stage.board({title:nameOf(id),cube:from,head:head(),foot:'<p class="gameNote">'+esc(t('undo'))+'</p>'+button('show',t('show')),on:{back,show:()=>show(id,k,px)},turned({turns:list,cost,undo}){
   if(board!==b||!list.length)return;if(undo)used-=turns.pop();else{turns.push(cost);used+=cost}b.head(head());
   if(!faces.shows(b.cube,s))return;
   board=null;b.lock(true);const was=standing(id,all,px).done,row=all.pics[id]||{};all.pics={...all.pics,[id]:{...row,[key]:Math.min(row[key]??Infinity,used)}};save();
   const now=standing(id,all,px),next=nextOf(now),many=now.done-was;
   // At the top, where the one to make was, so it's seen without scrolling.
   b.foot('');b.head('<div class="panel gameWon" role="status"><h2>✓ '+esc(t('yes'))+'</h2>'+(used===path.length?'<b>👑 '+esc(t('perfect'))+'</b>':'')+(many>1?'<p>'+esc(t('filled',many))+'</p>':'')+'</div>'+warn()+(next<0?button('picture',t('picture'),true):button('next',t('next'),true)+button('picture',t('picture'))));
   stage.on({back,picture:back,next:()=>face(id,next,px)})
  }})
 }
 // Watching doesn't count. Afterwards it's a solved one again, and theirs to turn. Some have their colours the other way round, and need other turns.
 async function show(id,k,px){
  board=null;if(pixels(id)!==px)return picture(id);
  const s=px.slice(k*9,k*9+9),{goal:from,moves:path}=faces.make(s,!!all.other),back=()=>picture(id);
  const w=stage.board({title:nameOf(id),cube:from,locked:true,head:goal(s),foot:'',on:{back}});board=w;await w.play(path);if(board!==w)return;
  w.lock(true);w.foot('<p class="gameNote" role="status"><b>'+esc(path.join(' ').replaceAll("'",'′'))+'</b><br>'+esc(t('now'))+'</p>'+button('try',t('try'),true)+panel('<p>'+esc(t('hold',ink(from[27]),ink(from[0]))+' '+t('right',ink(from[9])))+'</p>')+button('other',t('other')));
  stage.on({back,try:()=>face(id,k,px),other:()=>{all.other=!all.other;const other=all.other;save();all.other=other;show(id,k,px)}})
 }
 stage.page({title:t('title')+' · Pyraminx',html:panel('<p role="status">…</p>'),on:{back:()=>stage.leave()}});
 load().then(m=>{if(gone)return;faces={...m,upright:m.shapes.pinwheel.find(v=>v.up)};if(first&&mine().includes(first))picture(first);else choose()},e=>{console.error(e);if(!gone)stage.page({title:t('title')+' · Pyraminx',html:panel('<p role="status">'+esc(t('failed'))+'</p>'),on:{back:()=>stage.leave()}})});
 return {leave(){motion.reset();stopShelf?.();board=null;gone=true}}
}
// One to open at next time, for Draw, and the rest of what it needs.
let wanted='';const start=id=>{wanted=id},load=()=>import('./mosaic-pyraminx-faces.mjs');
root.CubeMosaicPyraminx=Object.freeze({open,join,read,note,words,art,least,same,plain,piecesOf,piecesIn,spin,start,faces:load,draw:drawOn,fitted,heightOf});
})(globalThis);

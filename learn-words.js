// Words for Learn, Rate me, the Coach and the solver in the other languages: English|Cymraeg|Español|简体中文|日本語.
// index.html looks here for anything its own lists don't have. Drafts from #188, not yet checked by anyone who speaks them.
(()=>{
const order=['cy','es','zh-Hans','ja'],counts=['one','two','three','four','five','six'],plain=new Map(),shapes=[];
for(const line of `Learn to solve it yourself.|Dysga sut i’w ddatrys dy hun.|Aprende a resolverlo por tu cuenta.|学会自己还原魔方。|自分で解けるようになろう。
Coach|Hyfforddwr|Entrenador|教练|コーチ
I’ll watch how you solve, and pick lessons for you|Byddaf yn gwylio sut rwyt ti’n datrys ac yn dewis gwersi i ti|Observaré cómo resuelves y elegiré lecciones para ti|我会观察你的还原方法，为你挑选课程|解き方を見て、きみに合ったレッスンを選ぶよ
Teach me on my own cube|Dysga fi ar fy nghiwb fy hun|Enséñame con mi propio cubo|用我自己的魔方教我|自分のキューブで教えて
Put it in once, and I’ll help you solve it|Rho fe i mewn unwaith, a byddaf yn dy helpu i’w ddatrys|Introdúcelo una vez y te ayudaré a resolverlo|输入一次，我就会帮你还原|一度入力すれば、解くのを手伝うよ
Teach me on my own 2×2|Dysga fi ar fy 2×2 fy hun|Enséñame con mi propio 2×2|用我自己的 2×2 教我|自分の2×2で教えて
The same turns, on a smaller cube|Yr un troadau, ar giwb llai|Los mismos giros, en un cubo más pequeño|同样的转法，用在更小的魔方上|同じ回し方を、小さいキューブで
Solved one before? Rate me|Wedi datrys un o’r blaen? Graddia fi|¿Ya has resuelto uno? Evalúame|以前还原过吗？给我评级|解いたことがある？レベルチェック
A few cubes, no clock, to find where to start|Ychydig o giwbiau, heb gloc, i ganfod ble i ddechrau|Unos pocos cubos, sin reloj, para saber por dónde empezar|用几个魔方、不计时，找出适合你的起点|いくつか解いて、時間を気にせず始める場所を見つけよう
New|Newydd|Nuevo|新学|はじめて
White corners|Corneli gwyn|Esquinas blancas|白色角块|白いコーナー
Quicker ways|Ffyrdd cyflymach|Formas más rápidas|更快的方法|もっと速い方法
The quick cross|Y groes gyflym|La cruz rápida|快速十字|素早いクロス
The quick corner|Y gornel gyflym|La esquina rápida|快速角块归位|素早いコーナー
Two at once|Dau ar yr un pryd|Dos a la vez|两块一起|2つ同時に
The quick L|Yr L gyflym|La L rápida|快速 L 形|素早いL
Yellow with Sune|Melyn gyda Sune|Amarillo con Sune|用 Sune 完成黄色面|Suneで黄色をそろえる
The quick finish|Gorffeniad cyflym|El final rápido|快速收尾|素早い仕上げ
Corners, then edges|Corneli, yna ymylon|Esquinas, luego aristas|先角块，再棱块|コーナー、次にエッジ
Quicker last layer|Haen olaf gyflymach|Última capa más rápida|更快的最后一层|最後の層をもっと速く
Every way it can look, and the turns that finish it. Cubers call them PLL and OLL|Pob ffordd y gall edrych, a’r troadau i’w gorffen. Mae ciwbwyr yn eu galw’n PLL ac OLL|Todas las formas que puede presentar y los giros para terminarla. Se llaman PLL y OLL|最后一层的各种情况及其还原转法。玩家称它们为 PLL 和 OLL|最後の層のすべての形と、完成させる回し方。キューバーはPLLとOLLと呼ぶよ
Cube words|Geiriau’r ciwb|Vocabulario del cubo|魔方词汇|キューブの用語
Corner, layer, home, Righty: what they all mean|Cornel, haen, cartref, Righty: beth mae’r geiriau’n ei olygu|Esquina, capa, sitio correcto, Righty: qué significa cada término|角块、层、归位、Righty：这些词的意思|コーナー、層、正しい位置、Righty：それぞれの意味
My own 2×2|Fy 2×2 fy hun|Mi propio 2×2|我自己的 2×2|自分の2×2
My own cube|Fy nghiwb fy hun|Mi propio cubo|我自己的魔方|自分のキューブ
I’ll help you solve it, a few turns at a time.|Byddaf yn dy helpu i’w ddatrys, ychydig o droadau ar y tro.|Te ayudaré a resolverlo, unos pocos giros cada vez.|我会帮你还原，每次教几个转法。|少しずつ回しながら、解くのを手伝うよ。
Put my 2×2 in|Rhoi fy 2×2 i mewn|Introducir mi 2×2|输入我的 2×2|自分の2×2を入力
Type in the colours|Teipia’r lliwiau|Introduce los colores|输入颜色|色を入力する
It’s the corners of a 3×3, so it uses the same turns: Righty and Niklas. If you haven’t met them, you’ll be shown.|Corneli 3×3 sydd ganddo, felly mae’n defnyddio’r un troadau: Righty a Niklas. Os nad wyt ti wedi’u gweld o’r blaen, cei di weld sut i’w gwneud.|Son las esquinas de un 3×3, así que usa los mismos giros: Righty y Niklas. Si aún no los conoces, te los enseñaremos.|它相当于 3×3 的角块，所以使用相同的转法：Righty 和 Niklas。如果你还没学过，我们会教你。|3×3のコーナーだけなので、同じ回し方を使うよ：RightyとNiklas。初めてならやり方を教えるね。
Quicker 2×2|2×2 cyflymach|2×2 más rápido|更快的 2×2 方法|2×2をもっと速く
Twelve short sequences, and the whole cube’s done in three steps|Deuddeg dilyniant byr, a’r ciwb cyfan wedi’i ddatrys mewn tri cham|Doce secuencias cortas y el cubo entero se resuelve en tres pasos|十二套短公式，三步还原整个魔方|12個の短い手順で、キューブ全体を3ステップで完成
See what I’ve learned about how you solve|Gweld beth rydw i wedi’i ddysgu am dy ffordd di o ddatrys|Mira qué he aprendido de tu forma de resolver|看看我对你的还原方法了解了什么|きみの解き方について分かったことを見る
Put my cube in|Rhoi fy nghiwb i mewn|Introducir mi cubo|输入我的魔方|自分のキューブを入力
With the camera, or tap in the colours|Gyda’r camera, neu drwy dapio’r lliwiau|Con la cámara o tocando los colores|用相机，或点按输入颜色|カメラで、または色をタップして入力
Or use one you’ve saved:|Neu defnyddia un rwyt ti wedi’i gadw:|O usa uno que hayas guardado:|或使用已保存的魔方：|または保存したものを使おう：
Rate me|Graddia fi|Evalúame|给我评级|レベルチェック
No clock. Just a few cubes.|Dim cloc. Dim ond ychydig o giwbiau.|Sin reloj. Solo unos pocos cubos.|不计时，只需几个魔方。|時間は計らないよ。いくつか解くだけ。
What can you do on a real cube?|Beth alli di ei wneud ar giwb go iawn?|¿Qué sabes hacer con un cubo real?|你在实物魔方上能做到哪一步？|本物のキューブではどこまでできる？
A rough guess is fine.|Mae dyfalu’n iawn.|Vale una idea aproximada.|大概猜一下就好。|だいたいでいいよ。
I can solve the whole cube|Galla i ddatrys y ciwb cyfan|Sé resolver el cubo entero|我能还原整个魔方|全部解ける
I can solve two layers|Galla i ddatrys dwy haen|Sé resolver dos capas|我能还原两层|2層まで解ける
I can do one side|Galla i wneud un ochr|Sé hacer una cara|我能还原一面|1面そろえられる
I’ve never solved one|Dydw i erioed wedi datrys un|Nunca he resuelto uno|我从没还原过|解いたことがない
Carry on where I was|Cario ymlaen o ble roeddwn i|Continuar donde estaba|从上次的地方继续|続きから
Where you’re aiming|Beth rwyt ti’n anelu ato|Tu objetivo|你的目标|目指す形
Four white petals round the yellow centre. There’s nothing to remember: we’ll do it one petal at a time.|Pedair petal wen o amgylch y canol melyn. Does dim byd i’w gofio: fe wnawn ni un petal ar y tro.|Cuatro pétalos blancos alrededor del centro amarillo. No hay nada que memorizar: haremos un pétalo cada vez.|黄色中心块周围有四片白花瓣。不用记口诀，我们一片一片来。|黄色のセンターの周りに白い花びらを4枚。覚えることはないよ。1枚ずつそろえよう。
The cube now|Y ciwb nawr|El cubo ahora|当前魔方|今のキューブ
What we’re aiming for|Beth rydyn ni’n anelu ato|Lo que queremos conseguir|我们的目标|目指す形
Let’s go|Bant â ni|¡Vamos!|开始吧|やってみよう
Last petal|Y betal olaf|Último pétalo|最后一片花瓣|最後の花びら
Bring its white up to the top, next to yellow. That makes the star whole.|Tyrd â’i ran wen i’r brig, wrth ymyl y melyn. Bydd y seren yn gyflawn.|Lleva el blanco arriba, junto al amarillo. Así completas la estrella.|把它的白色转到顶部，挨着黄色。这样星形就完整了。|白を上に持ってきて、黄色の隣に置こう。これで星の形が完成。
Turns|Troadau|Giros|转法|回し方
Warm up|Cynhesu|Calentamiento|热身|ウォームアップ
Turn it over|Troi e drosodd|Dale la vuelta|把魔方翻过来|上下をひっくり返す
Skip|Hepgor|Omitir|跳过|スキップ
Solve settings|Gosodiadau datrys|Ajustes de resolución|还原设置|解くときの設定
What I’ve learned about you.|Beth rydw i wedi’i ddysgu amdanat ti.|Lo que he aprendido sobre ti.|我对你的了解。|きみについて分かったこと。
I don’t know you yet|Dydw i ddim yn dy adnabod eto|Aún no te conozco|我还不了解你|まだきみのことをよく知らないよ
Do one of these, and I’ll learn from it.|Gwna un o’r rhain, a byddaf yn dysgu ohono.|Haz uno de estos y aprenderé de él.|完成其中一项，我就能从中学习。|どれか1つやってみてね。そこから学ぶよ。
Do a Full Solve the way I teach it, and I’ll learn from it.|Gwna Ddatrysiad Llawn yn y ffordd rydw i’n ei dysgu, a byddaf yn dysgu ohono.|Haz una solución completa como te enseño y aprenderé de ella.|按我教的方法完整还原一次，我就能从中学习。|教えたやり方でフルソルブをしてみて。そこから学ぶよ。
Help me learn more|Helpa fi i ddysgu mwy|Ayúdame a aprender más|帮我了解更多|もっと教えてね
Full Solve|Datrysiad Llawn|Solución completa|完整还原|フルソルブ
Turn it on screen, your usual way. I watch how you do it|Troa fe ar y sgrin, yn dy ffordd arferol. Byddaf yn gwylio sut rwyt ti’n gwneud|Gíralo en pantalla como sueles hacerlo. Observaré cómo lo haces|在屏幕上按平时的方法还原，我会观察你的转法|いつものやり方で画面上で解いてね。解き方を見るよ
Solved a real one before? Find out how far you can get|Wedi datrys un go iawn o’r blaen? Gweld pa mor bell alli di fynd|¿Ya has resuelto uno real? Descubre hasta dónde puedes llegar|以前还原过实物魔方吗？看看你能做到哪一步|本物を解いたことがある？どこまでできるか試そう
Make a white cross underneath|Gwna groes wen oddi tano|Haz una cruz blanca debajo|在底部拼出白色十字|下に白クロスを作ろう
Any way you like. On every side, the cross should match its centre.|Unrhyw ffordd rwyt ti eisiau. Ar bob ochr, dylai’r groes gyfateb i’w chanol.|Como prefieras. En cada cara, la cruz debe coincidir con su centro.|用你喜欢的方法。每一侧的十字都应与中心块颜色一致。|好きな方法で。各側面のクロスがセンターと合うようにしよう。
You can make a white cross|Galli di wneud croes wen|Sabes hacer la cruz blanca|你会拼白色十字了|白クロスが作れるね
Put a white corner in|Rho gornel wen yn ei lle|Coloca una esquina blanca|将一个白色角块放入正确位置|白いコーナーを入れよう
Any way you like. Keep the cross, and any corners already in, where they are.|Unrhyw ffordd rwyt ti eisiau. Cadwa’r groes a’r corneli sydd eisoes yn eu lle.|Como prefieras. Mantén la cruz y las esquinas que ya estén colocadas.|用你喜欢的方法。保持十字和已经归位的角块不动。|好きな方法で。クロスと入っているコーナーを崩さないように。
You can finish the white layer|Galli di orffen yr haen wen|Sabes completar la capa blanca|你会完成白色层了|白い層を完成できるね
White layer|Haen wen|Capa blanca|白色层|白い層
Finish the middle layer|Gorffen yr haen ganol|Completa la capa central|完成中层|中層を完成させよう
Keep the white layer whole underneath.|Cadwa’r haen wen oddi tano’n gyflawn.|Mantén intacta la capa blanca de abajo.|保持底部白色层完整。|下の白い層を崩さないように。
You can solve two layers|Galli di ddatrys dwy haen|Sabes resolver dos capas|你会还原两层了|2層まで解けるね
Two layers|Dwy haen|Dos capas|两层|2層
Make a yellow cross on top|Gwna groes felen ar y brig|Haz una cruz amarilla arriba|在顶部拼出黄色十字|上に黄クロスを作ろう
Keep the two layers below whole. The yellow corners don’t matter.|Cadwa’r ddwy haen isaf yn gyflawn. Does dim ots am y corneli melyn.|Mantén intactas las dos capas inferiores. Las esquinas amarillas aún no importan.|保持下面两层完整。暂时不用管黄色角块。|下の2層を崩さないように。黄色いコーナーはまだ気にしなくていいよ。
You can make the yellow cross|Galli di wneud y groes felen|Sabes hacer la cruz amarilla|你会拼黄色十字了|黄クロスが作れるね
Match the sides of the yellow cross|Cyfateba ochrau’r groes felen|Alinea los lados de la cruz amarilla|对齐黄色十字的侧面|黄クロスの側面を合わせよう
Make every side of the cross match its centre.|Gwna i bob ochr o’r groes gyfateb i’w chanol.|Haz coincidir cada lado de la cruz con su centro.|让十字每一侧的颜色与中心块一致。|クロスの各側面をセンターの色に合わせよう。
You can match the yellow edges|Galli di gyfateb yr ymylon melyn|Sabes alinear las aristas amarillas|你会对齐黄色棱块了|黄色いエッジを合わせられるね
Edges|Ymylon|Aristas|棱块|エッジ
Move the yellow corners home|Symuda’r corneli melyn i’w lle|Lleva las esquinas amarillas a su sitio|将黄色角块归位|黄色いコーナーを正しい位置へ
Put each one between its own colours. Twisted is fine.|Rho bob un rhwng ei liwiau ei hun. Mae’n iawn os yw wedi troi.|Coloca cada una entre sus colores. No importa si está girada.|把每个角块放在对应颜色之间。方向不对也没关系。|それぞれ正しい色の間に入れよう。向きが違っていても大丈夫。
You can put every corner in its place|Galli di roi pob cornel yn ei lle|Sabes colocar cada esquina en su sitio|你会让所有角块归位了|全部のコーナーを正しい位置に置けるね
Solve the cube|Datrysa’r ciwb|Resuelve el cubo|还原魔方|キューブを完成させよう
Only the yellow corners are left. Twist them until it’s done.|Dim ond y corneli melyn sydd ar ôl. Troa nhw nes ei fod wedi’i ddatrys.|Solo quedan las esquinas amarillas. Gíralas hasta terminar.|只剩黄色角块了。调整它们的方向，直到还原。|あとは黄色いコーナーだけ。向きをそろえて完成させよう。
You can solve a cube!|Galli di ddatrys ciwb!|¡Sabes resolver un cubo!|你会还原魔方了！|キューブが解けるね！
Keep the two layers below whole. Do it the way you always do.|Cadwa’r ddwy haen isaf yn gyflawn. Gwna fe yn dy ffordd arferol.|Mantén intactas las dos capas inferiores. Hazlo como siempre.|保持下面两层完整。用你平时的方法来做。|下の2層を崩さず、いつものやり方でやってみよう。
Keep the cross, and any corners already in. Do it the way you always do.|Cadwa’r groes a’r corneli sydd eisoes yn eu lle. Gwna fe yn dy ffordd arferol.|Mantén la cruz y las esquinas ya colocadas. Hazlo como siempre.|保持十字和已经归位的角块。用你平时的方法来做。|クロスと入っているコーナーを崩さず、いつものやり方で。
Let’s start at the beginning|Dechreuwn ni o’r dechrau|Empecemos por el principio|我们从头开始吧|最初から始めよう
You know every step of the beginner’s way. If you’d like to see how it’s taught here, all the lessons are open.|Rwyt ti’n gwybod pob cam o ffordd y dechreuwr. Os hoffet ti weld sut mae’n cael ei dysgu yma, mae’r gwersi i gyd ar agor.|Conoces todos los pasos del método para principiantes. Si quieres ver cómo se enseña aquí, todas las lecciones están abiertas.|你已经掌握了入门方法的每一步。如果想看看这里的教学方式，所有课程都已开放。|初心者向けの方法は全部できるね。ここでの教え方を見たければ、すべてのレッスンを開けるよ。
You’ll meet the name Righty. That’s R U R′ U′.|Byddi di’n dod ar draws yr enw Righty. Dyna R U R′ U′.|Conocerás el nombre Righty. Es R U R′ U′.|你会遇到 Righty 这个名称。它就是 R U R′ U′。|Rightyという名前が出てくるよ。R U R′ U′ のことだよ。
I’ve taken your word for what you can do on a real cube.|Rydw i wedi derbyn dy air am yr hyn alli di ei wneud ar giwb go iawn.|Me fío de lo que dices que sabes hacer con un cubo real.|实物魔方上会做的部分，我相信你说的。|本物でできる部分は、きみの言葉を信じたよ。
Is there a quicker way?|Oes ffordd gyflymach?|¿Hay una forma más rápida?|有更快的方法吗？|もっと速い方法はある？
There’s a quicker way|Mae ffordd gyflymach|Hay una forma más rápida|有更快的方法|もっと速い方法があるよ
Nothing to add|Dim byd i’w ychwanegu|Nada que añadir|没有补充建议|付け足すことはないよ
You did both of them the quick way already.|Rwyt ti eisoes wedi gwneud y ddau yn y ffordd gyflym.|Ya hiciste ambos de la forma rápida.|你已经用快速方法完成了两项。|どちらももう速いやり方でできているね。
Try Par Five Solve|Rho gynnig ar Par Five Datrys|Prueba Par Five Resolver|试试 Par Five 还原|Par Five 解くに挑戦
See the lessons|Gweld y gwersi|Ver las lecciones|查看课程|レッスンを見る
Choose a different lesson|Dewis gwers wahanol|Elige otra lección|选择另一课|別のレッスンを選ぶ
Start from the beginning instead|Dechrau o’r dechrau yn lle hynny|Empezar desde el principio|改为从头开始|最初から始める
Back to Learn|Yn ôl i Ddysgu|Volver a Aprender|返回学习|学ぶに戻る
I can’t look at your solves right now|Alla i ddim edrych ar dy ddatrysiadau ar hyn o bryd|Ahora no puedo revisar tus resoluciones|我现在无法查看你的还原记录|今はきみのソルブを見られないよ
Nothing has been lost.|Does dim byd wedi’i golli.|No se ha perdido nada.|没有丢失任何数据。|何も失われていないよ。
Things you’ve mastered|Pethau rwyt ti wedi’u meistroli|Lo que ya dominas|你已掌握的内容|マスターしたこと
What I’ve noticed|Beth rydw i wedi sylwi arno|Lo que he observado|我观察到的情况|気づいたこと
every time|bob tro|cada vez|每一次|毎回
from memory|o’r cof|de memoria|凭记忆|覚えてできた
Next steps|Camau nesaf|Próximos pasos|下一步|次のステップ
I don’t know enough yet|Dydw i ddim yn gwybod digon eto|Aún no sé lo suficiente|我还不够了解你|まだ十分には分からないよ
Nothing to suggest yet|Dim byd i’w awgrymu eto|Aún no tengo sugerencias|暂无建议|まだ提案はないよ
Rate me says you can solve the whole cube|Mae Graddia fi yn dweud y galli di ddatrys y ciwb cyfan|Evalúame indica que puedes resolver el cubo entero|评级表明你能还原整个魔方|レベルチェックでは、全部解けると分かったよ
Carry on where you were|Cario ymlaen o ble roeddet ti|Continúa donde estabas|从上次的地方继续|続きから
The next one for you|Y wers nesaf i ti|Tu siguiente lección|适合你的下一课|きみの次のレッスン
Not for me|Ddim i mi|No es para mí|不适合我|今はいい
Lessons you turned down|Gwersi rwyt ti wedi’u gwrthod|Lecciones que rechazaste|你拒绝过的课程|見送ったレッスン
Tap to hear about it again|Tapia i glywed amdani eto|Toca para volver a oír hablar de ella|点按重新了解这课|タップしてもう一度見る
Tap to hear about them again|Tapia i glywed amdanynt eto|Toca para volver a oír hablar de ellas|点按重新了解这些课程|タップしてもう一度見る
See if you can get further now|Gweld a alli di fynd ymhellach nawr|Mira si ahora puedes llegar más lejos|看看现在能否更进一步|今はもっと先までできるか試そう
You often do five Rightys. There’s a one-go way|Rwyt ti’n aml yn gwneud Righty bum gwaith. Mae ffordd o wneud mewn un tro|Sueles hacer Righty cinco veces. Se puede hacer de una vez|你经常做五次 Righty。其实一次就可以完成|Rightyを5回することが多いね。1回でできる方法があるよ
You often take two goes at the yellow L|Rwyt ti’n aml yn cymryd dau gynnig gyda’r L felen|Sueles necesitar dos intentos con la L amarilla|你经常需要两次来处理黄色 L 形|黄色いLを2回で処理することが多いね
You could move the last corners without any twisting|Gallet ti symud y corneli olaf heb eu troi|Podrías mover las últimas esquinas sin cambiar su orientación|你可以移动最后的角块而不用改变方向|最後のコーナーを向きを変えずに動かせるよ
You often make a daisy first. You could go straight to the cross|Rwyt ti’n aml yn gwneud llygad y dydd yn gyntaf. Gallet ti fynd yn syth at y groes|Sueles hacer primero una margarita. Podrías ir directamente a la cruz|你经常先拼小花。其实可以直接拼白色十字|最初にデイジーを作ることが多いね。直接クロスを作れるよ
You often put the corners in, then the edges. You could do both at once|Rwyt ti’n aml yn rhoi’r corneli i mewn, yna’r ymylon. Gallet ti wneud y ddau gyda’i gilydd|Sueles colocar las esquinas y luego las aristas. Podrías hacerlo a la vez|你经常先放角块再放棱块。可以两块一起放入|コーナーを入れてからエッジを入れることが多いね。同時に入れられるよ
You often twist the last corners one by one. Sune can turn the whole top yellow|Rwyt ti’n aml yn troi’r corneli olaf fesul un. Gall Sune droi’r brig cyfan yn felyn|Sueles orientar las últimas esquinas una a una. Sune puede poner toda la cara superior amarilla|你经常逐个调整最后角块的方向。Sune 能让整个顶面变黄|最後のコーナーを1つずつ回すことが多いね。Suneで上面全部を黄色にできるよ
You can turn the top yellow. This is how to finish from there|Galli di droi’r brig yn felyn. Dyma sut i orffen o’r fan honno|Sabes poner la cara superior amarilla. Así se termina desde ahí|你会让顶面变黄。接下来这样完成还原|上面を黄色にできるね。そこからの仕上げ方だよ
You make a daisy before the white cross|Rwyt ti’n gwneud llygad y dydd cyn y groes wen|Haces una margarita antes de la cruz blanca|你先拼小花，再拼白色十字|白クロスの前にデイジーを作るね
You go straight to the white cross|Rwyt ti’n mynd yn syth at y groes wen|Haces directamente la cruz blanca|你直接拼白色十字|直接白クロスを作るね
You use five Rightys when a white corner faces the front|Rwyt ti’n defnyddio Righty bum gwaith pan fo cornel wen yn wynebu’r blaen|Haces Righty cinco veces cuando una esquina blanca mira al frente|白色角块朝前时，你会做五次 Righty|白いコーナーが手前を向くとRightyを5回するね
You put in a white corner that faces the front in one go|Rwyt ti’n rhoi cornel wen sy’n wynebu’r blaen i mewn mewn un cynnig|Colocas una esquina blanca que mira al frente de una vez|你能一次放入朝前的白色角块|手前を向いた白いコーナーを1回で入れるね
You put the white corners in, then the edges|Rwyt ti’n rhoi’r corneli gwyn i mewn, yna’r ymylon|Colocas las esquinas blancas y luego las aristas|你先放白色角块，再放棱块|白いコーナーを入れてからエッジを入れるね
You put white corners and their edges in together|Rwyt ti’n rhoi’r corneli gwyn a’u hymylon i mewn gyda’i gilydd|Colocas juntas las esquinas blancas y sus aristas|你把白色角块和对应棱块一起放入|白いコーナーと対応するエッジを一緒に入れるね
You take two goes at the yellow L|Rwyt ti’n cymryd dau gynnig gyda’r L felen|Necesitas dos intentos con la L amarilla|你用两次处理黄色 L 形|黄色いLに2回かけるね
You turn the yellow L into a cross in one go|Rwyt ti’n troi’r L felen yn groes mewn un cynnig|Conviertes la L amarilla en cruz de una vez|你一次就把黄色 L 形变成十字|黄色いLを1回でクロスにするね
You move the last corners, then twist them|Rwyt ti’n symud y corneli olaf, yna’n eu troi|Mueves las últimas esquinas y luego las orientas|你先移动最后的角块，再调整方向|最後のコーナーを動かしてから向きを変えるね
You move the last corners without twisting any|Rwyt ti’n symud y corneli olaf heb droi’r un|Mueves las últimas esquinas sin cambiar su orientación|你移动最后的角块而不改变方向|最後のコーナーを向きを変えずに動かすね
You twist the last corners one by one|Rwyt ti’n troi’r corneli olaf fesul un|Orientas las últimas esquinas una a una|你逐个调整最后角块的方向|最後のコーナーを1つずつ回すね
You often set an edge up before you put it in|Rwyt ti’n aml yn paratoi ymyl cyn ei roi i mewn|Sueles preparar una arista antes de colocarla|你经常先调整棱块，再把它放入|エッジを入れる前に準備することが多いね
You put the bottom edges straight in|Rwyt ti’n rhoi’r ymylon gwaelod yn syth i mewn|Colocas directamente las aristas inferiores|你直接放入底层棱块|下のエッジを直接入れるね
The bottom edges|Yr ymylon gwaelod|Las aristas inferiores|底层棱块|下のエッジ
Look for the ones that go straight in|Chwilia am y rhai sy’n mynd yn syth i mewn|Busca las que se colocan directamente|寻找能直接放入的棱块|そのまま入れられるものを探そう
Make one side, then two short steps finish it|Gwna un ochr, yna bydd dau gam byr yn ei orffen|Completa una cara y dos pasos cortos lo terminan|先完成一面，然后两个短步骤就能还原|1面をそろえて、短い2ステップで完成
Quicker last edges|Ymylon olaf cyflymach|Últimas aristas más rápidas|更快的最后棱块方法|最後のエッジをもっと速く
One set of turns finishes the last three edges|Mae un gyfres o droadau’n gorffen y tair ymyl olaf|Una secuencia de giros termina las tres últimas aristas|一套转法完成最后三个棱块|1つの手順で最後の3つのエッジが完成
Two steps finish the whole last layer|Mae dau gam yn gorffen yr haen olaf gyfan|Dos pasos completan toda la última capa|两步完成整个最后一层|2ステップで最後の層全体が完成
Put four white edges round the yellow centre. It’s the easy way into a white cross.|Rho bedair ymyl wen o amgylch y canol melyn. Dyma’r ffordd hawdd o greu croes wen.|Coloca cuatro aristas blancas alrededor del centro amarillo. Es la forma fácil de empezar la cruz blanca.|将四个白色棱块放在黄色中心块周围。这是拼出白色十字的简单方法。|黄色のセンターの周りに白いエッジを4つ集めよう。白クロスを作る簡単な方法だよ。
Turn the daisy’s petals down, one at a time, to make a white cross underneath.|Troa betalau’r llygad y dydd i lawr, un ar y tro, i greu croes wen oddi tano.|Baja los pétalos de la margarita, uno a uno, para hacer una cruz blanca debajo.|将花瓣逐个转到底部，拼成白色十字。|デイジーの花びらを1つずつ下に回して、底に白クロスを作ろう。
Four turns that do a lot of work: R U R′ U′. Learn them here, and you’ll use them all the way to a solved cube.|Pedwar tro sy’n gwneud llawer o waith: R U R′ U′. Dysga nhw yma, a byddi di’n eu defnyddio hyd nes bydd y ciwb wedi’i ddatrys.|Cuatro giros que sirven para mucho: R U R′ U′. Apréndelos aquí y los usarás hasta resolver todo el cubo.|四个很有用的转法：R U R′ U′。在这里学会它们，就能一路用到魔方还原。|大活躍する4手：R U R′ U′。ここで覚えると、キューブを完成させるまで使えるよ。
Use Righty to put the white corners in under the cross.|Defnyddia Righty i roi’r corneli gwyn yn eu lle o dan y groes.|Usa Righty para colocar las esquinas blancas debajo de la cruz.|用 Righty 将白色角块放到十字下方的正确位置。|Rightyを使い、クロスの下に白いコーナーを入れよう。
White faces the front? That’s five Rightys, or Righty backwards once: U R U′ R′.|Gwyn yn wynebu’r blaen? Mae angen pum Righty, neu un Righty am yn ôl: U R U′ R′.|¿El blanco mira hacia delante? Son cinco Righty, o un Righty inverso: U R U′ R′.|白色朝前？需要做五次 Righty，或者一次逆向 Righty：U R U′ R′。|白が手前を向いている？Rightyを5回、または逆のRightyを1回：U R U′ R′。
An L doesn’t need two goes. Put Righty backwards between the F and the F′, and it’s a cross in six turns.|Does dim angen dau gynnig ar yr L. Gwna Righty am yn ôl rhwng F a F′, a bydd gen ti groes mewn chwe thro.|La L no necesita dos intentos. Haz Righty inverso entre F y F′, y tendrás una cruz en seis giros.|L 形不需要做两遍。在 F 和 F′ 之间做逆向 Righty，六步即可拼出十字。|L字は2回も必要ないよ。FとF′の間に逆のRightyを入れると、6手でクロスになる。
All yellow on top, but some corners in each other’s places? Nine turns move them and keep them yellow, so there’s nothing left to twist.|Melyn dros y brig i gyd, ond rhai corneli yn lle ei gilydd? Mae naw tro’n eu symud gan gadw’r melyn ar y brig, felly does dim angen eu troelli wedyn.|¿Toda la cara superior amarilla, pero algunas esquinas están intercambiadas? Nueve giros las mueven sin cambiar su orientación, así que no tendrás que girarlas después.|顶面全黄，但有些角块位置互换了？九步可以移动它们并保持黄色朝上，之后无需再翻转角块。|上は全部黄色なのにコーナーの位置が違う？9手で黄色を上に保ったまま位置を変えるので、あとで向きを直す必要がないよ。
Once the yellow cross is made, one or two Sunes turn the whole top yellow, so there’s no twisting to do at the end. Corners, then edges finishes the cube from there.|Ar ôl creu’r groes felen, mae un neu ddau Sune yn gwneud y brig cyfan yn felyn, felly does dim angen troelli’r corneli ar y diwedd. Yna mae Corneli, yna ymylon yn gorffen y ciwb.|Una vez hecha la cruz amarilla, uno o dos Sune dejan toda la cara superior amarilla, sin tener que girar esquinas al final. Desde ahí, Esquinas, luego aristas completa el cubo.|拼好黄色十字后，做一到两次 Sune 就能让顶面全黄，不必最后再翻转角块。随后用“先角块，再棱块”还原魔方。|黄クロスができたらSuneを1〜2回で上面を全部黄色にでき、最後の向き直しが不要になる。あとは「コーナー、次にエッジ」で完成。
The top is all yellow. The quick finish puts the corners in place, then Sune and Left Sune together move just the edges. There’s nothing else to learn.|Mae’r brig i gyd yn felyn. Mae’r gorffeniad cyflym yn rhoi’r corneli yn eu lle, yna mae Sune a Sune Chwith gyda’i gilydd yn symud yr ymylon yn unig. Does dim byd arall i’w ddysgu.|La cara superior es toda amarilla. El final rápido coloca las esquinas, y después Sune y Sune izquierdo juntos mueven solo las aristas. No necesitas aprender nada más.|顶面全黄了。用快速收尾将角块归位，然后结合 Sune 和 左手 Sune 只移动棱块。不用再学新公式。|上面が全部黄色。素早い仕上げでコーナーをそろえ、Suneと左Suneを組み合わせてエッジだけを移動するよ。もう新しく覚えることはない。
Put a white corner in together with the edge that goes above it. That’s the white layer and the middle layer done at the same time.|Rho gornel wen yn ei lle ynghyd â’r ymyl sy’n mynd uwch ei phen. Felly mae’r haen wen a’r haen ganol yn cael eu cwblhau ar yr un pryd.|Coloca una esquina blanca junto con la arista que va encima. Así completas la capa blanca y la capa central a la vez.|将白色角块和位于其上方的棱块一起归位。这样就能同时完成白色层和中层。|白いコーナーと、その上に来るエッジを一緒に入れよう。白い層と中層が同時に完成するよ。
Skip the daisy. Put each white edge straight underneath, in the same order as the colours round the sides, then line them all up at the end.|Hepgora’r llygad y dydd. Rho bob ymyl wen yn syth i’r gwaelod, yn yr un drefn â’r lliwiau o amgylch yr ochrau, yna alinia nhw i gyd ar y diwedd.|Omite la margarita. Pon cada arista blanca directamente abajo, en el mismo orden que los colores de los lados, y alínealas todas al final.|跳过小花。按侧面颜色的排列顺序，将各白色棱块直接放到底部，最后统一对齐。|デイジーのステップは省略。側面の色の順番と同じ順番で白いエッジを直接底に入れ、最後に全部そろえよう。
Righty in a mirror, for your left hand: L′ U′ L U. You’ll need both for the middle layer.|Righty yn y drych, ar gyfer dy law chwith: L′ U′ L U. Bydd angen y ddau arnat ti ar gyfer yr haen ganol.|Righty en espejo, para la mano izquierda: L′ U′ L U. Necesitarás los dos para la capa central.|Righty 的镜像，用左手完成：L′ U′ L U。还原中层需要两种转法。|左手で行うRightyの鏡写し：L′ U′ L U。中層では両方が必要だよ。
Righty and Lefty together drop an edge into the middle layer. There’s nothing new to memorise.|Mae Righty a Lefty gyda’i gilydd yn rhoi ymyl yn ei lle yn yr haen ganol. Does dim byd newydd i’w gofio.|Righty y Lefty juntos colocan una arista en la capa central. No hay nada nuevo que memorizar.|结合 Righty 和 Lefty 将棱块放入中层。不用记新公式。|RightyとLeftyを組み合わせて中層にエッジを入れるよ。新しく覚えることはない。
Make a yellow cross on top with one extra turn round Righty: F, Righty, F′.|Gwna groes felen ar y brig drwy ychwanegu tro o bobtu i Righty: F, Righty, F′.|Haz una cruz amarilla arriba con un giro extra a cada lado de Righty: F, Righty, F′.|在 Righty 前后各加一步，拼出顶部黄色十字：F、Righty、F′。|Rightyの前後に1手ずつ加えて上に黄クロスを作ろう：F、Righty、F′。
A new pattern: R U R′ U R U2 R′. It moves the yellow edges round without spoiling anything below.|Patrwm newydd: R U R′ U R U2 R′. Mae’n symud yr ymylon melyn o gwmpas heb ddifetha dim oddi tano.|Un patrón nuevo: R U R′ U R U2 R′. Mueve las aristas amarillas sin estropear nada de abajo.|新公式：R U R′ U R U2 R′。它能移动黄色棱块而不破坏下方已完成部分。|新しい手順：R U R′ U R U2 R′。下を崩さずに黄色いエッジを動かせるよ。
The yellow cross is on top. Now make its sides match the centres, using Sune.|Mae’r groes felen ar y brig. Nawr defnyddia Sune i wneud i’w hochrau gyd-fynd â’r canolfannau.|La cruz amarilla está arriba. Ahora haz que sus lados coincidan con los centros, usando Sune.|黄色十字在顶部。现在用 Sune 使各侧与中心块颜色相符。|上に黄クロスができたね。次はSuneを使って側面をセンターの色に合わせよう。
A new pattern: U R U′ L′ U R′ U′ L. It moves three yellow corners round and leaves everything else alone.|Patrwm newydd: U R U′ L′ U R′ U′ L. Mae’n symud tair cornel felen o gwmpas ac yn gadael popeth arall fel y mae.|Un patrón nuevo: U R U′ L′ U R′ U′ L. Mueve tres esquinas amarillas y deja todo lo demás en su sitio.|新公式：U R U′ L′ U R′ U′ L。它循环移动三个黄色角块，其他部分保持不变。|新しい手順：U R U′ L′ U R′ U′ L。黄色いコーナー3つを入れ替え、ほかはそのままにするよ。
Use Niklas to move the yellow corners to their own places. It doesn’t matter yet if they’re twisted.|Defnyddia Niklas i symud y corneli melyn i’w lleoedd cywir. Does dim ots eto os ydyn nhw wedi’u troelli.|Usa Niklas para mover las esquinas amarillas a sus lugares correctos. Por ahora no importa si están giradas.|用 Niklas 将黄色角块移到正确位置。暂时不用考虑朝向。|Niklasを使って黄色いコーナーを正しい位置へ移そう。まだ向きは気にしなくていいよ。
The last step. Righty twists the yellow corners, two at a time, until the whole cube is solved.|Y cam olaf. Mae Righty yn troelli’r corneli melyn, dau ar y tro, nes bod y ciwb cyfan wedi’i ddatrys.|El último paso. Righty gira las esquinas amarillas, de dos en dos, hasta resolver todo el cubo.|最后一步。用 Righty 调整黄色角块的朝向，每次两个，直到整个魔方还原。|最後のステップ。Rightyで黄色いコーナーの向きを2つずつ直して、キューブ全体を完成させよう。
Put four white petals round the yellow centre. Any way you like.|Rho bedwar petal gwyn o amgylch y canol melyn. Unrhyw ffordd rwyt ti eisiau.|Coloca cuatro pétalos blancos alrededor del centro amarillo. Como prefieras.|把四片白花瓣放在黄色中心块周围。用你喜欢的方法。|黄色のセンターの周りに白い花びらを4枚。好きな方法で。
The daisy is ready. Turn it into a white cross underneath, with every side matching.|Mae’r llygad y dydd yn barod. Troa ef yn groes wen oddi tano, gyda phob ochr yn cyd-fynd.|La margarita está lista. Conviértela en una cruz blanca abajo, con todos los lados alineados.|小花完成了。将它转成底部白色十字，每一侧颜色都要对齐。|デイジーができたね。側面の色をそれぞれ合わせて下に白クロスを作ろう。
This cube is all mixed up. Make a daisy, then turn it into the white cross.|Mae’r ciwb yma wedi’i gymysgu’n llwyr. Gwna lygad y dydd, yna troa ef yn groes wen.|Este cubo está mezclado. Haz una margarita y luego conviértela en la cruz blanca.|这个魔方已被打乱。先拼出小花，再拼成白色十字。|このキューブはバラバラ。デイジーを作ってから白クロスにしよう。
Four turns, from memory.|Pedwar tro, o’r cof.|Cuatro giros, de memoria.|凭记忆完成四步。|覚えた4手をやってみよう。
Three in a row, without stopping if you can.|Tri yn olynol, heb stopio os galli di.|Tres seguidos, sin parar si puedes.|连续做三遍，尽量不要停。|3回連続で、できれば止まらずに。
Look which way white faces, then choose.|Edrycha i ba gyfeiriad mae’r gwyn yn wynebu, yna dewisa.|Mira hacia dónde apunta el blanco y luego elige.|看清白色朝向，再选择。|白が向いている方を見てから選ぼう。
Look for an L or a line, then choose.|Chwilia am L neu linell, yna dewisa.|Busca una L o una línea y luego elige.|看是 L 形还是直线，再选择。|L字か直線かを見てから選ぼう。
Look at the top first, then choose.|Edrycha ar y brig yn gyntaf, yna dewisa.|Mira primero la cara superior y luego elige.|先看顶面，再选择。|まず上を見て、それから選ぼう。
The yellow cross is made. Count the yellow corners, then choose.|Mae’r groes felen wedi’i gwneud. Cyfrifa’r corneli melyn, yna dewisa.|La cruz amarilla está hecha. Cuenta las esquinas amarillas y luego elige.|黄色十字已完成。数一数黄色朝上的角块，再选择。|黄クロスができた。黄色が上を向いたコーナーを数えてから選ぼう。
The top is all yellow. Look at the corners first, then the edges.|Mae’r brig i gyd yn felyn. Edrycha ar y corneli yn gyntaf, yna’r ymylon.|La cara superior es toda amarilla. Mira primero las esquinas, luego las aristas.|顶面全黄。先看角块，再看棱块。|上面が全部黄色。まずコーナー、次にエッジを見よう。
The white cross is made. Put each corner in together with its edge.|Mae’r groes wen wedi’i gwneud. Rho bob cornel yn ei lle gyda’i hymyl.|La cruz blanca está hecha. Coloca cada esquina junto con su arista.|白色十字已完成。将每个角块和对应棱块一起归位。|白クロスができた。各コーナーと対応するエッジを一緒に入れよう。
No daisy this time. Put each white edge straight underneath, then line them up.|Dim llygad y dydd y tro hwn. Rho bob ymyl wen yn syth i’r gwaelod, yna alinia nhw.|Esta vez, sin margarita. Pon cada arista blanca directamente abajo y luego alínéalas.|这次跳过小花。将白色棱块直接放到底部，再统一对齐。|今回はデイジーを作らずに。白いエッジを直接底に入れ、最後にそろえよう。
One edge is missing. Keep the white layer whole underneath.|Mae un ymyl ar goll. Cadwa’r haen wen oddi tano’n gyflawn.|Falta una arista. Mantén intacta la capa blanca de abajo.|还缺一个棱块。保持底部白色层完整。|エッジが1つ足りないよ。下の白い層を崩さないように。
Two edges are missing this time. Keep the white layer whole underneath.|Mae dwy ymyl ar goll y tro hwn. Cadwa’r haen wen oddi tano’n gyflawn.|Esta vez faltan dos aristas. Mantén intacta la capa blanca de abajo.|这次还缺两个棱块。保持底部白色层完整。|今回はエッジが2つ足りない。下の白い層を崩さないように。
Keep the two lower layers whole. The yellow corners don’t matter yet.|Cadwa’r ddwy haen isaf yn gyflawn. Does dim ots am y corneli melyn eto.|Mantén intactas las dos capas inferiores. Por ahora no importan las esquinas amarillas.|保持下面两层完整。暂时不用管黄色角块。|下の2層を崩さないように。黄色いコーナーはまだ気にしなくていいよ。
Seven moves, from memory.|Saith tro, o’r cof.|Siete giros, de memoria.|凭记忆完成七步。|覚えた7手をやってみよう。
Two in a row, without stopping if you can.|Dau yn olynol, heb stopio os galli di.|Dos seguidos, sin parar si puedes.|连续做两遍，尽量不要停。|2回連続で、できれば止まらずに。
Make every side of the yellow cross match its centre.|Gwna i bob ochr o’r groes felen gyd-fynd â’i chanol.|Haz que cada lado de la cruz amarilla coincida con su centro.|让黄色十字的每个侧面与中心块颜色一致。|黄クロスの全側面をセンターの色に合わせよう。
Eight turns, from memory.|Wyth tro, o’r cof.|Ocho giros, de memoria.|凭记忆完成八步。|覚えた8手をやってみよう。
Put every yellow corner between its own colours. Twisted is fine.|Rho bob cornel felen rhwng ei lliwiau ei hun. Does dim ots os yw wedi’i throelli.|Coloca cada esquina amarilla entre sus propios colores. No pasa nada si está girada.|将每个黄色角块放到对应颜色之间。朝向不对也没关系。|黄色いコーナーをそれぞれの色の間に置こう。向きが違っていても大丈夫。
Turn it over, then twist the yellow corners until it’s all solved.|Troa’r ciwb drosodd, yna troella’r corneli melyn nes bod popeth wedi’i ddatrys.|Dale la vuelta y gira las esquinas amarillas hasta resolverlo todo.|将魔方翻过来，再调整黄色角块朝向，直到全部还原。|上下をひっくり返し、黄色いコーナーの向きを直して完成させよう。
See if you still have it.|Gweld a wyt ti’n dal i’w gofio.|Comprueba si todavía lo recuerdas.|看看你是否还记得。|まだ覚えているか試してみよう。
You’ve remembered this three times. Solving will keep it fresh.|Rwyt ti wedi cofio hyn dair gwaith. Bydd datrys ciwbiau’n dy helpu i’w gofio.|Lo has recordado tres veces. Resolver cubos te ayudará a mantenerlo fresco.|你已成功回忆三次。多还原魔方就能巩固记忆。|3回思い出せたね。解き続けると忘れにくくなるよ。
Practise again|Ymarfer eto|Practicar otra vez|再练一次|もう一度練習
Two quick cubes|Dau giwb cyflym|Dos cubos rápidos|快速练两个魔方|短い練習を2つ
On screen|Ar y sgrin|En pantalla|屏幕上|画面上で
Followed|Wedi dilyn|Seguido|已跟练|手順を実践済み
Started|Wedi dechrau|Iniciado|已开始|開始済み
On my own cube|Ar fy nghiwb fy hun|En mi propio cubo|用我的魔方|自分のキューブで
Done|Wedi gorffen|Hecho|已完成|完了
Keep trying|Dal ati|Sigue intentándolo|继续尝试|続けてみよう
Not tried yet|Heb roi cynnig eto|Aún no probado|尚未尝试|まだ試していない
Start the lesson again|Ailddechrau’r wers|Reiniciar la lección|重新开始课程|レッスンを最初から
Carry on with my cube|Cario ymlaen gyda fy nghiwb|Continuar con mi cubo|继续还原我的魔方|自分のキューブの続き
Carry on with my 2×2|Cario ymlaen gyda fy 2×2|Continuar con mi 2×2|继续还原我的 2×2|自分の2×2の続き
See what I’ve learned about you|Gweld beth rydw i wedi’i ddysgu amdanat ti|Mira lo que he aprendido sobre ti|看看我对你的了解|きみについて分かったことを見る
A quicker way to do something you know|Ffordd gyflymach o wneud rhywbeth rwyt ti’n ei wybod|Una forma más rápida de hacer algo que ya sabes|用更快的方法完成你已会的步骤|知っている手順をもっと速く
Skipped|Wedi hepgor|Omitido|已跳过|スキップ済み
Find my place|Canfod ble rydw i|Encontrar mi nivel|找到我的起点|自分に合うところを探す
Something went wrong. Please put it in again.|Aeth rhywbeth o’i le. Rho fe i mewn eto, os gweli di’n dda.|Algo salió mal. Vuelve a introducirlo, por favor.|出了点问题，请重新输入。|うまくいかなかったよ。もう一度入力してね。
The solver hasn’t loaded. Carry on, and you can try it again at the end.|Dydy’r datryswr ddim wedi llwytho. Cario ymlaen, a chei di roi cynnig arall arno ar y diwedd.|El solucionador no se ha cargado. Continúa y podrás volver a intentarlo al final.|求解器尚未加载。继续，最后可以再试一次。|ソルバーが読み込まれていないよ。続けて、最後にもう一度試してね。
Getting the solver…|Llwytho’r datryswr…|Cargando el solucionador…|正在加载求解器…|ソルバー読み込み中…
Working out the turns…|Cyfrifo’r troadau…|Calculando los giros…|正在计算转法…|手順を計算中…
Getting the race ready…|Paratoi’r ras…|Preparando la carrera…|正在准备比赛…|レース準備中…
Couldn’t save the turns to set it up. Your device may be out of space. Free some up, then try again.|Methu cadw’r troadau i’w osod. Efallai bod dy ddyfais heb le. Gwna ychydig o le, yna rho gynnig arall.|No se pudieron guardar los giros para prepararlo. Puede que no quede espacio en el dispositivo. Libera espacio y vuelve a intentarlo.|无法保存用于设置的转法。设备空间可能不足。请释放一些空间，然后重试。|準備用の手順を保存できなかったよ。端末の空き容量が足りないかも。空きを作ってもう一度試してね。
Couldn’t work out the turns to set it up. Please try again.|Methu cyfrifo’r troeon i’w osod. Rho gynnig arall arni.|No se pudieron calcular los giros para prepararlo. Inténtalo otra vez.|无法算出打乱步骤，请再试一次。|準備の手順を計算できなかったよ。もう一度試してね。
The race needs a connection the first time.|Mae angen cysylltiad ar y ras y tro cyntaf.|La carrera requiere conexión la primera vez.|首次使用比赛功能需要联网。|レースを初めて使うときは接続が必要だよ。
Getting the 2×2 ready…|Paratoi’r 2×2…|Preparando el 2×2…|正在准备 2×2…|2×2準備中…
The 2×2 needs a connection the first time.|Mae angen cysylltiad ar y 2×2 y tro cyntaf.|El 2×2 requiere conexión la primera vez.|首次使用 2×2 需要联网。|2×2を初めて使うときは接続が必要だよ。
The solver couldn’t load. Check your connection. Your cube is still here.|Doedd dim modd llwytho’r datryswr. Gwna’n siŵr fod gen ti gysylltiad. Mae dy giwb yma o hyd.|No se pudo cargar el solucionador. Comprueba la conexión. Tu cubo sigue aquí.|无法加载求解器，请检查网络。你的魔方仍然保留着。|ソルバーを読み込めなかったよ。接続を確認してね。キューブはまだここにある。
Finding the best solution…|Chwilio am yr ateb gorau…|Buscando la mejor solución…|正在寻找最佳解法…|最適な解法を探しています…
Nearly there. The solver is still downloading.|Bron â chyrraedd. Mae’r datryswr yn dal i lawrlwytho.|Ya casi está. El solucionador todavía se está descargando.|就快好了。求解器仍在下载。|もう少し。ソルバーはまだダウンロード中だよ。
It’s already solved!|Mae e wedi’i ddatrys yn barod!|¡Ya está resuelto!|已经还原了！|もう完成しているよ！
Just as short as the first answer.|Yr un mor fyr â’r ateb cyntaf.|Igual de corta que la primera solución.|与第一个解法一样短。|最初の解法と同じ手数。
This is the shortest possible.|Dyma’r ateb byrraf posibl.|Esta es la solución más corta posible.|这是最短的解法。|これが最短の解法だよ。
The full solver didn’t finish downloading, so there may be a shorter one.|Ni orffennodd y datryswr llawn lawrlwytho, felly efallai bod ateb byrrach.|El solucionador completo no terminó de descargarse, así que puede haber una solución más corta.|完整求解器未下载完，因此可能还有更短的解法。|完全版のソルバーのダウンロードが終わらなかったので、もっと短い解法があるかも。
There may be a shorter one.|Efallai bod ateb byrrach.|Puede haber una solución más corta.|可能有更短的解法。|もっと短い解法があるかも。
No back turns|Dim troadau ar yr wyneb cefn|Sin giros de la cara trasera|不转动后面|背面の回転なし
That’s the fewest I could find.|Dyna’r lleiaf y llwyddais i’w ganfod.|Es el mínimo que he encontrado.|这是我能找到的最少次数。|見つけられた中ではこれが最少だよ。
Hold your cube with white on top and green facing you.|Dalia dy giwb gyda’r gwyn ar y brig a’r gwyrdd yn dy wynebu.|Sujeta el cubo con el blanco arriba y el verde hacia ti.|握住魔方，白色朝上，绿色朝向你。|白を上、緑を手前にしてキューブを持とう。
Show me the turns|Dangosa’r troadau i fi|Muéstrame los giros|给我看转法|手順を見せて
Teach me to solve it|Dysga fi sut i’w ddatrys|Enséñame a resolverlo|教我还原|解き方を教えて
Look for a shorter one|Chwilia am ateb byrrach|Buscar una más corta|寻找更短解法|もっと短い解法を探す
Back to the first answer|Yn ôl i’r ateb cyntaf|Volver a la primera solución|返回第一个解法|最初の解法に戻る
Avoid back turns|Osgoi troadau ar yr wyneb cefn|Evitar giros de la cara trasera|避免转动后面|背面を回さない
Save this cube|Cadw’r ciwb hwn|Guardar este cubo|保存这个魔方|このキューブを保存
Back to My Scrambles|Yn ôl i Fy mhosau|Volver a Mis mezclas|返回“我的打乱”|スクランブルに戻る
Solve another cube|Datrys ciwb arall|Resolver otro cubo|再还原一个魔方|別のキューブを解く
Leave this answer?|Gadael yr ateb hwn?|¿Salir de esta solución?|离开这个解法吗？|この解法を閉じる？
You’ll need to put the cube in again to see it.|Bydd rhaid i ti roi’r ciwb i mewn eto i’w weld.|Tendrás que volver a introducir el cubo para verla.|需要重新输入魔方才能查看。|もう一度見るにはキューブを入力し直す必要があるよ。
Leave it|Ei adael|Salir|离开|閉じる
Your cube couldn’t be saved. This device may be out of space.|Doedd dim modd cadw dy giwb. Efallai nad oes lle ar y ddyfais hon.|No se pudo guardar tu cubo. Puede que no haya espacio en este dispositivo.|无法保存魔方。此设备空间可能不足。|キューブを保存できなかったよ。端末の空き容量が足りないかも。
Finding the shortest way…|Chwilio am y ffordd fyrraf…|Buscando la forma más corta…|正在寻找最短解法…|最短の手順を探しています…
That didn’t work this time. Your cube is still here.|Wnaeth hynny ddim gweithio y tro hwn. Mae dy giwb yma o hyd.|Esta vez no funcionó. Tu cubo sigue aquí.|这次未能成功。你的魔方仍然保留着。|今回はうまくいかなかったよ。キューブはまだここにある。
That one is already solved. Mix it up first, or choose another.|Mae hwnna wedi’i ddatrys yn barod. Cymysga fe’n gyntaf, neu dewisa un arall.|Ese ya está resuelto. Mézclalo primero o elige otro.|这个已经还原了。先打乱它，或选择另一个。|それはもう完成しているよ。先に崩すか別のものを選ぼう。
Righty puts the white corners in underneath, one at a time.|Mae Righty yn rhoi’r corneli gwyn yn eu lle oddi tano, un ar y tro.|Righty coloca las esquinas blancas abajo, una a una.|用 Righty 将白色角块逐个归位到底层。|Rightyで白いコーナーを1つずつ下に入れよう。
One turn of the top, so the last corners can go home.|Un tro i’r brig, fel bod y corneli olaf yn gallu mynd i’w lleoedd cywir.|Un giro de la cara superior para que las últimas esquinas puedan colocarse en su sitio.|转动顶层一次，让最后的角块能够归位。|上を1回回して、残りのコーナーが正しい位置に行けるようにしよう。
Niklas moves the yellow corners to their own places. It doesn’t matter yet if they’re twisted.|Mae Niklas yn symud y corneli melyn i’w lleoedd cywir. Does dim ots eto os ydyn nhw wedi’u troelli.|Niklas mueve las esquinas amarillas a sus sitios correctos. Por ahora no importa si están giradas.|Niklas 将黄色角块移到正确位置。暂时不用考虑朝向。|Niklasで黄色いコーナーを正しい位置へ。まだ向きは気にしなくていいよ。
The last step. Righty twists the yellow corners, two at a time, until it’s solved.|Y cam olaf. Mae Righty yn troelli’r corneli melyn, dau ar y tro, nes bod y ciwb wedi’i ddatrys.|El último paso. Righty gira las esquinas amarillas, de dos en dos, hasta resolver el cubo.|最后一步。用 Righty 每次调整两个黄色角块的朝向，直到魔方还原。|最後のステップ。Rightyで黄色いコーナーを2つずつ向き直して完成させよう。
See the lesson first|Gweld y wers yn gyntaf|Ver primero la lección|先查看课程|先にレッスンを見る
My cube looks different|Mae fy nghiwb i’n edrych yn wahanol|Mi cubo se ve distinto|我的魔方看起来不一样|自分のキューブとちがう
Use a different cube|Defnyddio ciwb gwahanol|Usar otro cubo|使用另一个魔方|別のキューブを使う
That happens to everyone.|Mae hynny’n digwydd i bawb.|Eso le pasa a todo el mundo.|每个人都会遇到这种情况。|誰にでもあることだよ。
Just made a wrong turn? Turn it back on your cube, and carry on.|Newydd wneud tro anghywir? Troa dy giwb yn ôl, a chario ymlaen.|¿Acabas de hacer un giro equivocado? Deshazlo en tu cubo y continúa.|刚才转错了吗？在你的魔方上转回去，然后继续。|いま違う手を回した？自分のキューブで元に戻して続けよう。
Not sure what happened? Put your cube in again and I’ll start from how it is now. Nothing is lost: I’ll skip whatever is already done.|Ddim yn siŵr beth ddigwyddodd? Rho dy giwb i mewn eto a byddaf yn dechrau o’i gyflwr presennol. Does dim byd ar goll: byddaf yn hepgor beth sydd wedi’i wneud yn barod.|¿No sabes qué pasó? Vuelve a introducir tu cubo y empezaré desde su estado actual. No se pierde nada: omitiré todo lo que ya esté hecho.|不确定发生了什么？重新输入魔方，我会从当前状态开始。不会丢失进度：已经完成的部分会跳过。|何が起きたか分からない？もう一度キューブを入力してね。今の形から始めるよ。何も失われないよ。できているところは飛ばすからね。
I’ve turned it back|Rwyf wedi’i droi’n ôl|Ya lo he deshecho|我已转回去了|元に戻した
Put my cube in again|Rhoi fy nghiwb i mewn eto|Volver a introducir mi cubo|重新输入我的魔方|自分のキューブをもう一度入力
That’s a daisy: four white petals round yellow.|Dyna lygad y dydd: pedwar petal gwyn o amgylch y melyn.|Es una margarita: cuatro pétalos blancos alrededor del amarillo.|小花完成了：四片白花瓣围着黄色中心。|デイジーができたね。黄色の周りに白い花びらが4枚。
Make room first, then bring the white up.|Gwna le yn gyntaf, yna tyrd â’r gwyn i’r brig.|Haz sitio primero y luego sube el blanco.|先腾出位置，再将白色转到顶部。|先に場所を空けてから白を上に持ってこよう。
White underneath takes two turns.|Mae gwyn oddi tano’n cymryd dau dro.|El blanco debajo necesita dos giros.|白色朝下时需要转两次。|白が下を向いているときは2手必要だよ。
Turn it to the side first, then bring it up.|Troa fe i’r ochr yn gyntaf, yna tyrd ag ef i’r brig.|Gíralo primero hacia el lado y luego súbelo.|先将它转到侧面，再转到顶部。|まず横に回して、それから上に持ってこよう。
A whole daisy, from a mixed-up cube.|Llygad y dydd cyfan, o giwb wedi’i gymysgu.|Una margarita completa, partiendo de un cubo mezclado.|从打乱的魔方拼出了完整的小花。|バラバラのキューブからデイジーが完成したね。
Make a daisy|Gwna lygad y dydd|Haz una margarita|拼出小花|デイジーを作ろう
It’s a daisy.|Llygad y dydd ydy e.|Es una margarita.|小花完成了。|デイジーができたよ。
You made a daisy with no help. Next, it turns into a white cross.|Rwyt ti wedi gwneud llygad y dydd heb gymorth. Nesaf, byddi di’n ei droi’n groes wen.|Has hecho una margarita sin ayuda. Ahora la convertirás en una cruz blanca.|你独立完成了小花。接下来将它变成白色十字。|助けなしでデイジーを作ったね。次は白クロスにしよう。
Turn it into a daisy.|Troa fe’n llygad y dydd.|Conviértelo en una margarita.|将它拼成小花。|デイジーを作ろう。
Mix up your cube. Hold it with the yellow centre on top.|Cymysga dy giwb. Dalia fe gyda’r canol melyn ar y brig.|Mezcla el cubo. Sujétalo con el centro amarillo arriba.|打乱魔方，握住它，让黄色中心块朝上。|キューブを崩そう。黄色のセンターを上にして持ってね。
Find an edge with white on it. Bring it up so white is on top, next to yellow.|Chwilia am ymyl gyda gwyn arni. Tyrd â hi i’r brig fel bod y gwyn ar y brig, wrth ymyl y melyn.|Busca una arista que tenga blanco. Súbela para que el blanco quede arriba, junto al amarillo.|找一个带白色的棱块，将它转到顶部，让白色朝上并挨着黄色。|白があるエッジを探そう。黄色の隣で白が上を向くように回そう。
If its white faces outwards on the top or bottom layer, turn that side once. Now the side next to it can lift it up.|Os yw’r gwyn yn wynebu allan ar yr haen uchaf neu waelod, troa’r ochr honno unwaith. Nawr gall yr ochr wrth ei hymyl ddod â hi i’r brig.|Si su blanco mira hacia fuera en la capa superior o inferior, gira esa cara una vez. Ahora la cara contigua puede subirla.|如果它在顶层或底层且白色朝外，就将所在侧面转一次。然后相邻侧面便可将它转到顶部。|上の層か下の層で白が横を向いていたら、その面を1回回そう。隣の面を回せば上に持っていけるよ。
If a petal is in the way, turn the top first to make room.|Os oes petal yn y ffordd, troa’r brig yn gyntaf i wneud lle.|Si hay un pétalo en medio, gira primero la capa superior para hacer sitio.|如果已有花瓣挡住位置，先转顶层腾出空间。|花びらが邪魔なら、先に上を回して場所を空けよう。
Do that for all four.|Gwna hynny ar gyfer y pedwar.|Haz lo mismo con los cuatro.|对四个棱块都这样做。|4つとも同じようにしよう。
You should see four white petals round a yellow centre.|Dylai fod pedwar petal gwyn o amgylch canol melyn.|Deberías ver cuatro pétalos blancos alrededor de un centro amarillo.|你应该看到黄色中心块周围有四片白花瓣。|黄色のセンターの周りに白い花びらが4枚見えるはずだよ。
✓ I made a daisy|✓ Rydw i wedi gwneud llygad y dydd|✓ He hecho una margarita|✓ 我拼出了小花|✓ デイジーができた
One white petal round the yellow centre.|Un petal gwyn o amgylch y canol melyn.|Un pétalo blanco alrededor del centro amarillo.|黄色中心块周围有一片白花瓣。|黄色のセンターの周りに白い花びらが1枚。
The other white edge is already in place underneath, so it stays there.|Mae’r ymyl wen arall eisoes yn ei lle oddi tano, felly mae hi’n aros yno.|La otra arista blanca ya está en su sitio abajo, así que se queda ahí.|另一块白色棱块已经在底部归位，因此保持不动。|残りの白いエッジはすでに下の正しい位置にあるので、そのままにしよう。
There’s nothing to remember: we’ll do it one petal at a time.|Does dim byd i’w gofio: fe wnawn ni un petal ar y tro.|No hay nada que memorizar: haremos un pétalo cada vez.|不用记口诀，我们一片花瓣一片花瓣地做。|覚えることはないよ。花びらを1枚ずつそろえよう。
One petal is missing|Mae un petal ar goll|Falta un pétalo|还缺一片花瓣|花びらが1枚足りない
This white edge is ready to go up, next to yellow.|Mae’r ymyl wen hon yn barod i fynd i’r brig, wrth ymyl y melyn.|Esta arista blanca está lista para subir junto al amarillo.|这个白色棱块已经可以转到顶部，挨着黄色。|この白いエッジは黄色の隣に持っていけるよ。
Turn the whole cube|Troa’r ciwb cyfan|Gira todo el cubo|转动整个魔方|キューブ全体を回そう
The next white edge is on another side. Watch where it is, then bring it round to the front.|Mae’r ymyl wen nesaf ar ochr arall. Edrycha ble mae hi, yna tyrd â hi i’r blaen.|La siguiente arista blanca está en otro lado. Fíjate dónde está y tráela al frente.|下一个白色棱块在另一侧。看清它的位置，再将它转到前面。|次の白いエッジは別の面にあるよ。場所を見てから手前に持ってこよう。
Make room first|Gwna le yn gyntaf|Haz sitio primero|先腾出位置|先に場所を空けよう
There’s a petal in the way. Turn the top to move it.|Mae petal yn y ffordd. Troa’r brig i’w symud.|Hay un pétalo en medio. Gira la capa superior para apartarlo.|有花瓣挡住位置，转动顶层将它移开。|花びらが邪魔だよ。上を回してどかそう。
There’s a petal in the way. Turn the top one turn to the left to move it.|Mae petal yn y ffordd. Troa’r brig unwaith i’r chwith i’w symud.|Hay un pétalo en medio. Gira la capa superior una vez a la izquierda para apartarlo.|有花瓣挡住位置，将顶层向左转一次移开它。|花びらが邪魔だよ。上を左に1回回してどかそう。
There’s a petal in the way. Turn the top one turn to the right to move it.|Mae petal yn y ffordd. Troa’r brig unwaith i’r dde i’w symud.|Hay un pétalo en medio. Gira la capa superior una vez a la derecha para apartarlo.|有花瓣挡住位置，将顶层向右转一次移开它。|花びらが邪魔だよ。上を右に1回回してどかそう。
There’s a petal in the way. Turn the top halfway round to move it.|Mae petal yn y ffordd. Troa’r brig hanner tro i’w symud.|Hay un pétalo en medio. Gira la capa superior media vuelta para apartarlo.|有花瓣挡住位置，将顶层转半圈移开它。|花びらが邪魔だよ。上を半回転してどかそう。
Bring the white up|Tyrd â’r gwyn i’r brig|Sube el blanco|将白色转到顶部|白を上に持ってこよう
It’s on the left side, facing away from you. It lands on top, next to yellow.|Mae ar yr ochr chwith, yn wynebu i ffwrdd oddi wrthyt. Bydd yn glanio ar y brig, wrth ymyl y melyn.|Está en la cara izquierda, mirando hacia fuera. Quedará arriba, junto al amarillo.|它在左侧，白色朝外。转动后会在顶部，挨着黄色。|左の面を向いているよ。回すと上に来て、黄色の隣になる。
White lands on top, next to yellow.|Bydd y gwyn yn glanio ar y brig, wrth ymyl y melyn.|El blanco quedará arriba, junto al amarillo.|白色会转到顶部，挨着黄色。|白が上に来て、黄色の隣になるよ。
White is underneath|Mae’r gwyn oddi tano|El blanco está debajo|白色在底部|白は下にあるよ
It’s under the front edge, facing down. Turn the front twice to bring it all the way up to the top.|Mae o dan yr ymyl flaen, yn wynebu i lawr. Troa’r blaen ddwywaith i ddod ag ef yr holl ffordd i’r brig.|Está debajo de la arista frontal, mirando hacia abajo. Gira la cara frontal dos veces para subirlo hasta arriba.|它在前方棱块的底面，朝下。将前面转两次，使它到达顶部。|手前のエッジで下を向いているよ。手前の面を2回回して上まで持ってこよう。
It’s under the front edge, facing down. Bring it all the way up to the top.|Mae o dan yr ymyl flaen, yn wynebu i lawr. Tyrd ag ef yr holl ffordd i’r brig.|Está debajo de la arista frontal, mirando hacia abajo. Súbelo hasta arriba.|它在前方棱块的底面，朝下。将它转到顶部。|手前のエッジで下を向いているよ。上まで持ってこよう。
And once more|Ac unwaith eto|Y una vez más|再转一次|もう1回
Turn the front again to bring the white to the top.|Troa’r blaen eto i ddod â’r gwyn i’r brig.|Gira otra vez la cara frontal para subir el blanco.|再转一次前面，将白色转到顶部。|手前の面をもう1回回して白を上に持ってこよう。
White is low down|Mae’r gwyn yn isel i lawr|El blanco está abajo|白色在下方|白は低い位置にあるよ
It would land the wrong way round. Move it to the side first.|Byddai’n glanio’r ffordd anghywir. Symuda fe i’r ochr yn gyntaf.|Quedaría orientado al revés. Muévelo primero hacia un lado.|如果直接转上去，朝向会不对。先移到侧面。|そのままだと向きが違ってしまうよ。先に横へ回そう。
White is facing you, not up|Mae’r gwyn yn dy wynebu, nid ar y brig|El blanco mira hacia ti, no hacia arriba|白色朝向你，而非朝上|白は上ではなく手前を向いているよ
It’s on the top layer but the wrong way round. Move it to the side first.|Mae ar yr haen uchaf, ond y ffordd anghywir. Symuda fe i’r ochr yn gyntaf.|Está en la capa superior, pero mal orientado. Muévelo primero hacia un lado.|它在顶层，但朝向不对。先移到侧面。|上の層にあるけれど向きが違うよ。先に横へ回そう。
That’s it|Dyna ni|Eso es|就是这样|できたね
Its white is underneath. Turn the front twice to bring it up, next to yellow.|Mae’r gwyn oddi tano. Troa’r blaen ddwywaith i ddod ag ef i’r brig, wrth ymyl y melyn.|Su blanco está debajo. Gira la cara frontal dos veces para subirlo junto al amarillo.|它的白色在底部。将前面转两次，使白色朝上并挨着黄色。|白が下を向いているよ。手前を2回回して黄色の隣に持ってこよう。
Bring its white up to the top, next to yellow.|Tyrd â’i ran wen i’r brig, wrth ymyl y melyn.|Sube su blanco junto al amarillo.|将它的白色转到顶部，挨着黄色。|白を上に持ってきて、黄色の隣に置こう。
White can’t go straight up.|All y gwyn ddim mynd yn syth i’r brig.|El blanco no puede subir directamente.|白色不能直接转到顶部。|白をそのまま上には持っていけないよ。
There’s a petal in the way.|Mae petal yn y ffordd.|Hay un pétalo en medio.|有花瓣挡住位置。|花びらが邪魔だよ。
That makes the star whole.|Bydd y seren yn gyflawn.|Así completas la estrella.|这样星形就完整了。|これで星の形が完成するよ。
That’s one petal|Dyna un petal|Ya tienes un pétalo|已完成一片花瓣|花びらが1枚できた
The star is whole: white is next to yellow.|Mae’r seren yn gyflawn: mae’r gwyn wrth ymyl y melyn.|La estrella está completa: el blanco está junto al amarillo.|星形完整了：白色挨着黄色。|星が完成。白が黄色の隣にあるよ。
White is next to yellow. Now find another.|Mae’r gwyn wrth ymyl y melyn. Nawr chwilia am un arall.|El blanco está junto al amarillo. Ahora busca otro.|白色已经挨着黄色。现在找下一块。|白が黄色の隣に来たね。次を探そう。
That’s the daisy. Now turn it into the cross.|Dyna lygad y dydd. Nawr troa fe’n groes.|Ya tienes la margarita. Ahora conviértela en la cruz.|小花完成了。现在将它变成十字。|デイジーができたね。次はクロスにしよう。
Just like that.|Yn union fel ’na.|Así de fácil.|就是这样。|こんな感じだよ。
That’s the one.|Dyna fe.|Eso es.|对，就是这样。|その調子。
But that was the long way. Try another, and look before you start.|Ond dyna’r ffordd hir. Rho gynnig ar un arall, ac edrycha cyn dechrau.|Pero ese era el camino largo. Prueba otro y fíjate antes de empezar.|但那是较长的方法。再试一个，开始前先观察。|でも長い手順だったね。もう1つ、始める前によく見よう。
We did some of that together, so this one doesn’t count. Try another.|Fe wnaethon ni rywfaint ohono gyda’n gilydd, felly dydy hwn ddim yn cyfrif. Rho gynnig ar un arall.|Hicimos parte juntos, así que este no cuenta. Prueba otro.|我们一起完成了一部分，所以这次不计。再试一个。|少し一緒にやったから、今回は数えないよ。もう1つ試そう。
You used a hint, so this one doesn’t count. Try another.|Fe ddefnyddiaist gliw, felly dydy hwn ddim yn cyfrif. Rho gynnig ar un arall.|Usaste una pista, así que este no cuenta. Prueba otro.|你使用了提示，所以这次不计。再试一个。|ヒントを使ったので、今回は数えないよ。もう1つ試そう。
No help at all. One more like that.|Dim cymorth o gwbl. Un arall fel ’na.|Sin ninguna ayuda. Uno más así.|完全没有帮助。再独立完成一个。|助けなしでできたね。もう1つ同じように。
No help at all.|Dim cymorth o gwbl.|Sin ninguna ayuda.|完全独立完成。|助けなしでできたね。
Carry on from here, any way you like.|Cario ymlaen o’r fan hon, unrhyw ffordd rwyt ti eisiau.|Continúa desde aquí como quieras.|从这里继续，用你喜欢的方法。|ここからは好きな方法で続けよう。
This one’s got mixed up|Mae hwn wedi mynd ar chwâl|Este se ha desordenado|这个魔方被打乱了|バラバラになっちゃったね
That happens. Press Reset to put it back how it was, and try again.|Mae hynny’n digwydd. Pwysa Ailosod i’w gael yn ôl fel yr oedd, a rho gynnig arall.|A veces pasa. Pulsa Reiniciar para dejarlo como estaba y vuelve a intentarlo.|这种情况会发生。按“重置”恢复原样，再试一次。|そんなこともあるよ。「リセット」で元の形に戻して、もう一度試そう。
Your turn|Dy dro di|Tu turno|轮到你了|きみの番
Line it up, then do the same sequence. Press Show me the turns if you want them.|Alinia fe, yna gwna’r un dilyniant. Pwysa “Dangosa’r troadau i fi” os wyt ti eisiau eu gweld.|Alinéalo y haz la misma secuencia. Pulsa «Muéstrame los giros» si los necesitas.|对齐后执行相同的公式。如果需要，按“给我看转法”。|そろえてから同じ手順をやってみよう。必要なら「手順を見せて」を押してね。
You know this one. Press Show me the turns if you want them.|Rwyt ti’n gwybod hwn. Pwysa “Dangosa’r troadau i fi” os wyt ti eisiau eu gweld.|Ya conoces esta. Pulsa «Muéstrame los giros» si los necesitas.|你已经会这个了。如果需要，按“给我看转法”。|これはもう知っているね。必要なら「手順を見せて」を押してね。
Does your cube look the same? Then on to the next step.|Ydy dy giwb yn edrych yr un fath? Ymlaen i’r cam nesaf, felly.|¿Tu cubo se ve igual? Entonces pasa al siguiente paso.|你的魔方看起来一样吗？那就进入下一步。|自分のキューブも同じ形かな？それなら次のステップへ。
Drag beside the cube to see the back.|Llusga wrth ymyl y ciwb i weld y cefn.|Arrastra junto al cubo para ver la parte trasera.|在魔方旁边拖动，查看背面。|キューブの横をドラッグして裏側を見よう。
That last turn isn’t part of it. Undo, or press Hint.|Dydy’r tro olaf ddim yn rhan ohono. Dadwna fe, neu pwysa Cliw.|Ese último giro no forma parte de la secuencia. Deshazlo o pulsa Pista.|最后一步不属于该公式。撤销，或按“提示”。|最後の手は手順に入っていないよ。元に戻すか「ヒント」を押そう。
Your go again.|Dy dro di eto.|Te toca otra vez.|又轮到你了。|またきみの番だよ。
Let’s do the next one together.|Gad i ni wneud yr un nesaf gyda’n gilydd.|Hagamos el siguiente juntos.|我们一起完成下一个吧。|次は一緒にやってみよう。
The other way. It’s gone back.|Y ffordd arall. Mae wedi mynd yn ôl.|En el otro sentido. Ya ha vuelto atrás.|要向另一个方向转。已恢复原样。|逆向きだよ。元に戻したよ。
Not that one. It’s gone back.|Nid yr un yna. Mae wedi mynd yn ôl.|Ese no. Ya ha vuelto atrás.|不是这一步。已恢复原样。|その手じゃないよ。元に戻したよ。
From memory!|O’r cof!|¡De memoria!|凭记忆完成！|覚えた手順でできた！
Remembered!|Wedi cofio!|¡Lo recordaste!|记住了！|覚えていたね！
Still got it!|Dal i’w gofio!|¡Todavía lo sabes!|还记得！|まだできるね！
It’s sticking.|Mae’n aros yn y cof.|Se te está quedando.|已经记牢了。|身についてきたね。
Two cubes, no help.|Dau giwb, dim cymorth.|Dos cubos, sin ayuda.|两个魔方，独立完成。|2つとも助けなし。
Nearly|Bron|Casi|快成功了|あと少し
You needed a hint this time, so we’ll come back to it soon. You haven’t lost anything.|Roedd angen cliw y tro hwn, felly deuwn yn ôl ato cyn bo hir. Dwyt ti ddim wedi colli dim.|Esta vez necesitaste una pista, así que volveremos pronto. No has perdido nada.|这次需要提示，我们很快会再练。你没有丢失任何进度。|今回はヒントが必要だったね。また近いうちにやろう。何も失っていないよ。
Try it on my own cube|Rhoi cynnig arni ar fy nghiwb fy hun|Probarlo en mi propio cubo|用自己的魔方试试|自分のキューブで試す
Not yet|Ddim eto|Todavía no|还没|まだ
Your cube now|Dy giwb nawr|Tu cubo ahora|你当前的魔方|今の自分のキューブ
seen from underneath|o’r gwaelod|visto desde abajo|从底部看|下から見た形
Go back one|Mynd yn ôl un cam|Retroceder un paso|返回上一步|1手戻る
Let’s do it|Awn ati|Hagámoslo|开始吧|やってみよう
I’ll try it myself|Bydda i’n rhoi cynnig arni fy hun|Lo intentaré yo|我自己试试|自分でやってみる
✓ It’s in|✓ Mae yn ei le|✓ Está en su sitio|✓ 已归位|✓ 入った
✓ I’ve done it|✓ Rydw i wedi’i wneud|✓ Lo he hecho|✓ 我完成了|✓ できた
✓ I’ve turned it|✓ Rydw i wedi’i droi|✓ Lo he girado|✓ 我转好了|✓ 回した
You did|Fe wnest ti|Hiciste|你完成了|やったね
The mirror|Y drych|El reflejo|镜像|鏡写し
Sequence|Dilyniant|Secuencia|公式|手順
Line it up|Alinia fe|Alinéalo|对齐|そろえよう
✓ They match|✓ Maen nhw’n cyd-fynd|✓ Coinciden|✓ 颜色一致|✓ 色が合っている
It’s stuck here|Mae’n sownd yma|Está atascado aquí|它卡在这里|ここに引っかかっているよ
It’s here now|Mae yma nawr|Ahora está aquí|它现在在这里|今はここにあるよ
Match these two|Cydwedda’r ddau hyn|Haz coincidir estos dos|将这两个对齐|この2つを合わせよう
It goes here|Mae’n mynd yma|Va aquí|它要放在这里|ここに入るよ
This side isn’t done|Dydy’r ochr hon ddim wedi gorffen|Este lado no está terminado|这一侧还没完成|この面はまだできていないよ
All cube words|Holl eiriau’r ciwb|Todo el vocabulario del cubo|全部魔方词汇|キューブの全用語
right side up|ochr dde i fyny|lado derecho hacia arriba|右面向上|右面を上へ
right side down|ochr dde i lawr|lado derecho hacia abajo|右面向下|右面を下へ
top to the left|brig i’r chwith|cara superior a la izquierda|顶面向左|上面を左へ
top to the right|brig i’r dde|cara superior a la derecha|顶面向右|上面を右へ
front to the right|blaen i’r dde|cara frontal a la derecha|前面向右|手前の面を右へ
front to the left|blaen i’r chwith|cara frontal a la izquierda|前面向左|手前の面を左へ
left side down|ochr chwith i lawr|lado izquierdo hacia abajo|左面向下|左面を下へ
left side up|ochr chwith i fyny|lado izquierdo hacia arriba|左面向上|左面を上へ
bottom to the right|gwaelod i’r dde|cara inferior a la derecha|底面向右|底面を右へ
bottom to the left|gwaelod i’r chwith|cara inferior a la izquierda|底面向左|底面を左へ
back to the left|cefn i’r chwith|cara trasera a la izquierda|后面向左|奥の面を左へ
back to the right|cefn i’r dde|cara trasera a la derecha|后面向右|奥の面を右へ
turn the cube left|troa’r ciwb i’r chwith|gira el cubo a la izquierda|整个魔方向左转|キューブ全体を左へ
turn the cube right|troa’r ciwb i’r dde|gira el cubo a la derecha|整个魔方向右转|キューブ全体を右へ
turn it over|troa fe drosodd|dale la vuelta|将魔方翻面|上下をひっくり返す
One petal is down. White is underneath now, and its side matches the centre.|Mae un petal wedi mynd i lawr. Mae’r gwyn oddi tano nawr, ac mae ei ochr yn cyfateb i’r canol.|Un pétalo ya está abajo. El blanco está debajo y su lado coincide con el centro.|一片花瓣已转到底部。白色朝下，侧面颜色与中心块匹配。|花びらが1枚下に来たね。白が下を向き、側面の色がセンターと合っているよ。
Match the colour first, then turn it down twice.|Cyfateba’r lliw yn gyntaf, yna troa fe i lawr ddwywaith.|Haz coincidir el color primero y luego bájalo con dos giros.|先对齐颜色，再转两次到底部。|先に色を合わせてから、2回回して下に移そう。
Finish one side, then turn the cube to the next.|Gorffenna un ochr, yna troa’r ciwb i’r ochr nesaf.|Termina un lado y gira el cubo hacia el siguiente.|完成一面，再转动整个魔方到下一面。|1面できたら、キューブ全体を回して次の面へ。
That’s the white cross, with every side matching.|Dyna’r groes wen, gyda phob ochr yn cyfateb.|Esa es la cruz blanca, con todos los lados coincidiendo.|白色十字完成了，每个侧面颜色都匹配。|白クロス完成。すべての側面の色が合っているね。
The white cross is done.|Mae’r groes wen wedi’i gorffen.|La cruz blanca está terminada.|白色十字完成了。|白クロスができたね。
You made the white cross from a mixed-up cube, with no help.|Gwnaethost y groes wen o giwb cymysg, heb unrhyw gymorth.|Hiciste la cruz blanca desde un cubo mezclado, sin ayuda.|你从打乱的魔方独立拼出了白色十字。|バラバラのキューブから助けなしで白クロスを作れたね。
Daisy first, then the cross.|Y llygad y dydd yn gyntaf, yna’r groes.|Primero la margarita, luego la cruz.|先拼小花，再拼十字。|先にデイジー、それからクロス。
Make a daisy on your cube.|Gwna lygad y dydd ar dy giwb.|Haz una margarita en tu cubo.|在魔方上拼出小花。|キューブにデイジーを作ろう。
Look at the side of the front petal. Turn the top until that colour matches the centre below it.|Edrycha ar ochr y petal blaen. Troa’r brig nes bod y lliw hwnnw’n cyfateb i’r canol oddi tano.|Mira el lado del pétalo delantero. Gira la capa superior hasta que ese color coincida con el centro de debajo.|看前方花瓣的侧面。转动顶层，直到该颜色与下方中心块匹配。|手前の花びらの側面を見よう。その色が下のセンターと合うまで上面を回そう。
Turn the front twice. The petal goes underneath.|Troa’r blaen ddwywaith. Mae’r petal yn mynd oddi tano.|Gira la cara frontal dos veces. El pétalo pasa abajo.|将前面转两次。花瓣就移到底部。|手前の面を2回回そう。花びらが下に移るよ。
Do that for all four, turning the whole cube to reach each side.|Gwna hynny i’r pedwar, gan droi’r ciwb cyfan i gyrraedd pob ochr.|Hazlo con los cuatro, girando todo el cubo para alcanzar cada lado.|对四片花瓣都这样做，转动整个魔方以处理每一面。|キューブ全体を持ち替えながら4枚とも同じようにしよう。
Look underneath: there should be a white cross. On every side, the bottom middle colour should match its centre.|Edrycha oddi tano: dylai croes wen fod yno. Ar bob ochr, dylai lliw canol y rhes waelod gyfateb i’r canol.|Mira debajo: debe haber una cruz blanca. En cada lado, el color del centro de la fila inferior debe coincidir con el centro.|看底部：应该有一个白色十字。每个侧面底行中间的颜色都应与中心块匹配。|下を見よう。白クロスができているはず。各側面の下段中央の色がセンターと合っているか確認しよう。
✓ I made the cross|✓ Gwnaethum y groes|✓ Hice la cruz|✓ 我拼出了十字|✓ クロスを作れた
A white cross underneath, and every side matches its centre.|Croes wen oddi tano, a phob ochr yn cyfateb i’w chanol.|Una cruz blanca debajo, con cada lado coincidiendo con su centro.|底部是白色十字，每个侧面与中心块匹配。|下に白クロスがあり、すべての側面の色がセンターと合っている。
We’ll turn down one petal at a time.|Byddwn ni’n troi un petal i lawr ar y tro.|Bajaremos un pétalo a la vez.|我们将逐片花瓣转到底部。|花びらを1枚ずつ下に回そう。
Turn this petal down|Troa’r petal hwn i lawr|Baja este pétalo|将这片花瓣转到底部|この花びらを下に回そう
Turn the front again. The petal goes right underneath.|Troa’r blaen eto. Mae’r petal yn mynd yn syth oddi tano.|Gira la cara frontal otra vez. El pétalo va justo debajo.|再转一次前面。花瓣正好移到底部。|手前をもう1回回そう。花びらは真下に来るよ。
Match the colour|Cyfateba’r lliw|Haz coincidir el color|对齐颜色|色を合わせよう
Now turn it down|Nawr troa fe i lawr|Ahora bájalo|现在转到底部|今度は下に回そう
The petal’s side matches the centre. Send the white underneath.|Mae ochr y petal yn cyfateb i’r canol. Tyrd â’r gwyn oddi tano.|El lado del pétalo coincide con el centro. Lleva el blanco abajo.|花瓣侧面与中心块匹配。将白色转到底部。|花びらの側面がセンターと合ったね。白を下に移そう。
On to the next side|Ymlaen i’r ochr nesaf|Pasemos al siguiente lado|接着处理下一面|次の面へ
This side is done. Turn the whole cube to the side that isn’t.|Mae’r ochr hon wedi’i gorffen. Troa’r ciwb cyfan at ochr sydd heb ei gorffen.|Este lado ya está hecho. Gira todo el cubo hacia un lado que falte.|这一面已完成。转动整个魔方到未完成的一面。|この面はできたね。キューブ全体を回して、まだの面を手前にしよう。
Same again: turn the top until the star is whole, then turn the front twice.|Yr un peth eto: troa’r brig nes bod y seren yn gyflawn, yna troa’r blaen ddwywaith.|Otra vez: gira la capa superior hasta completar la estrella y luego gira la cara frontal dos veces.|同样：转动顶层直到星形完整，然后将前面转两次。|同じように、星が完成するまで上面を回し、手前を2回回そう。
Same again: it matches already, so turn the front twice.|Yr un peth eto: mae’n cyfateb yn barod, felly troa’r blaen ddwywaith.|Otra vez: ya coincide, así que gira la cara frontal dos veces.|同样：已经匹配，所以将前面转两次。|同じように。もう色が合っているから、手前を2回回そう。
Turn the top until the star is whole and the colours match. Then turn the front twice.|Troa’r brig nes bod y seren yn gyflawn a’r lliwiau’n cyfateb. Yna troa’r blaen ddwywaith.|Gira la capa superior hasta completar la estrella y que coincidan los colores. Luego gira la cara frontal dos veces.|转动顶层，直到星形完整、颜色匹配。然后将前面转两次。|星が完成して色が合うまで上面を回そう。それから手前を2回回そう。
Its colour matches the centre already. Turn the front twice.|Mae ei liw eisoes yn cyfateb i’r canol. Troa’r blaen ddwywaith.|Su color ya coincide con el centro. Gira la cara frontal dos veces.|它的颜色已经与中心块匹配。将前面转两次。|もうセンターと色が合っているよ。手前を2回回そう。
They match. Turn the front twice, and white goes underneath.|Maen nhw’n cyfateb. Troa’r blaen ddwywaith, ac mae’r gwyn yn mynd oddi tano.|Coinciden. Gira la cara frontal dos veces y el blanco quedará debajo.|已匹配。将前面转两次，白色就朝下。|色が合ったね。手前を2回回すと白が下に移るよ。
That’s one petal down|Dyna un petal wedi mynd i lawr|Un pétalo abajo|一片花瓣已到底部|花びらが1枚下に来たね
White is underneath, and its side matches its centre.|Mae’r gwyn oddi tano, ac mae ei ochr yn cyfateb i’w chanol.|El blanco está debajo y su lado coincide con su centro.|白色朝下，侧面颜色与中心块匹配。|白が下を向き、側面の色がセンターと合っているよ。
That’s Righty: side up, top left, side down, top right.|Dyna Righty: yr ochr i fyny, y brig i’r chwith, yr ochr i lawr, y brig i’r dde.|Eso es Righty: lado arriba, capa superior a la izquierda, lado abajo, capa superior a la derecha.|这就是 Righty：右面向上、顶层向左、右面向下、顶层向右。|これがRighty。右面を上、上面を左、右面を下、上面を右。
The same four turns. Your fingers will soon do them without you.|Yr un pedwar tro. Cyn bo hir bydd dy fysedd yn eu gwneud heb i ti feddwl.|Los mismos cuatro giros. Pronto tus dedos los harán sin pensarlo.|同样的四个转法。很快你的手指就会自动完成它们。|同じ4手。もうすぐ考えなくても指が動くようになるよ。
Six Rightys, and the cube is solved again. That’s a good way to practise.|Chwe Righty, ac mae’r ciwb wedi’i ddatrys eto. Dyna ffordd dda o ymarfer.|Seis Righty y el cubo vuelve a estar resuelto. Es una buena forma de practicar.|做六次 Righty，魔方就恢复原状。这是很好的练习方法。|Rightyを6回繰り返すと元の完成状態に戻るよ。いい練習方法だね。
Do a Righty|Gwna Righty|Haz un Righty|做一次 Righty|Rightyを1回
Do three Rightys|Gwna dri Righty|Haz tres Righty|做三次 Righty|Rightyを3回
That’s Righty.|Dyna Righty.|Eso es Righty.|这就是 Righty。|これがRightyだよ。
You know Righty by heart. Next, it puts the white corners in.|Rwyt ti’n gwybod Righty ar dy gof. Nesaf, byddi di’n ei ddefnyddio i roi’r corneli gwyn yn eu lle.|Ya sabes Righty de memoria. A continuación lo usarás para colocar las esquinas blancas.|你已经记住 Righty 了。接下来用它放入白色角块。|Rightyを覚えたね。次はこれで白コーナーを入れよう。
Your cube will tell you if you got it right.|Bydd dy giwb yn dweud wrthyt a wnest ti’n gywir.|Tu cubo te dirá si lo hiciste bien.|魔方会告诉你是否做对了。|うまくできたかはキューブが教えてくれるよ。
Start with a solved cube.|Dechreua gyda chiwb wedi’i ddatrys.|Empieza con un cubo resuelto.|从已还原的魔方开始。|完成状態のキューブから始めよう。
Do Righty: R U R′ U′. Right side up, top to the left, right side down, top to the right.|Gwna Righty: R U R′ U′. Yr ochr dde i fyny, y brig i’r chwith, yr ochr dde i lawr, y brig i’r dde.|Haz Righty: R U R′ U′. Lado derecho arriba, capa superior a la izquierda, lado derecho abajo, capa superior a la derecha.|做 Righty：R U R′ U′。右面向上、顶层向左、右面向下、顶层向右。|Rightyをやろう：R U R′ U′。右面を上、上面を左、右面を下、上面を右。
Do it six times altogether.|Gwna hynny chwe gwaith i gyd.|Hazlo seis veces en total.|一共做六次。|全部で6回やろう。
If the cube is solved again, you did every turn right.|Os yw’r ciwb wedi’i ddatrys eto, gwnaethost bob tro’n gywir.|Si el cubo vuelve a estar resuelto, hiciste bien todos los giros.|如果魔方恢复原状，你就做对了每一步。|元の完成状態に戻れば、全部の手が正しかったよ。
✓ It’s solved again|✓ Mae wedi’i ddatrys eto|✓ Está resuelto otra vez|✓ 魔方已恢复原状|✓ また完成した
Righty drops a white corner into its gap. Learn its four turns here first, on a solved cube.|Mae Righty yn rhoi cornel wen yn ei bwlch. Dysga ei bedwar tro yma yn gyntaf, ar giwb wedi’i ddatrys.|Righty coloca una esquina blanca en su hueco. Aprende primero sus cuatro giros en un cubo resuelto.|Righty 将白色角块放入空位。先在已还原的魔方上学习这四步。|Rightyで白コーナーが入るよ。まずは完成状態のキューブで4手を覚えよう。
Not quite|Ddim cweit|No del todo|还不太对|ちょっと違うよ
And again|Ac eto|Y otra vez|再做一次|もう一度
Four turns with your right hand.|Pedwar tro gyda dy law dde.|Cuatro giros con la mano derecha.|用右手做四个转法。|右手で4手。
Righty in a mirror, with your left hand.|Righty mewn drych, gyda dy law chwith.|Righty en espejo, con la mano izquierda.|Righty 的镜像，用左手完成。|Rightyを鏡に映したような手順。左手で。
It starts like Righty, then goes its own way.|Mae’n dechrau fel Righty, yna’n mynd ei ffordd ei hun.|Empieza como Righty y luego sigue su propio camino.|开始像 Righty，之后是不同的转法。|最初はRightyと同じ、そのあと別の手順になるよ。
Your hands take it in turns for this one.|Mae dy ddwy law yn cymryd eu tro yn yr un hwn.|En este, tus manos se turnan.|这个手法两只手交替完成。|この手順は左右の手を交互に使うよ。
First the right side goes up|Yn gyntaf mae’r ochr dde’n mynd i fyny|Primero sube el lado derecho|先将右面向上转|まず右面を上に
Then the top goes to the left|Yna mae’r brig yn mynd i’r chwith|Luego mueve la capa superior a la izquierda|然后将顶层向左转|次に上面を左へ
The right side comes back down|Mae’r ochr dde’n dod yn ôl i lawr|El lado derecho vuelve abajo|将右面转回下方|右面を下に戻そう
And the top goes back to the right|Ac mae’r brig yn mynd yn ôl i’r dde|Y la capa superior vuelve a la derecha|顶层向右转回|そして上面を右に戻そう
First the left side goes up|Yn gyntaf mae’r ochr chwith yn mynd i fyny|Primero sube el lado izquierdo|先将左面向上转|まず左面を上に
Then the top goes to the right|Yna mae’r brig yn mynd i’r dde|Luego mueve la capa superior a la derecha|然后将顶层向右转|次に上面を右へ
The left side comes back down|Mae’r ochr chwith yn dod yn ôl i lawr|El lado izquierdo vuelve abajo|将左面转回下方|左面を下に戻そう
And the top goes back to the left|Ac mae’r brig yn mynd yn ôl i’r chwith|Y la capa superior vuelve a la izquierda|顶层向左转回|そして上面を左に戻そう
The top goes to the left again|Mae’r brig yn mynd i’r chwith eto|La capa superior vuelve a la izquierda|顶层再次向左转|上面をもう一度左へ
The right side goes up again|Mae’r ochr dde’n mynd i fyny eto|El lado derecho sube otra vez|右面再次向上转|右面をもう一度上に
Now the top goes round twice. That’s U2. The first one|Nawr troa’r brig ddwywaith. Dyna U2. Y tro cyntaf|Ahora la capa superior gira dos veces. Eso es U2. El primer giro|现在顶层转两次。这是 U2。第一次|今度は上面を2回。U2だよ。1回目
And the second half of U2|Ac ail hanner U2|Y la segunda mitad de U2|接着完成 U2 的第二次转动|U2の残り半分
Last, the right side comes back down|Yn olaf mae’r ochr dde’n dod yn ôl i lawr|Por último, baja el lado derecho|最后将右面转回下方|最後に右面を下に戻そう
First the top goes to the left|Yn gyntaf mae’r brig yn mynd i’r chwith|Primero la capa superior va a la izquierda|先将顶层向左转|まず上面を左へ
The right side goes up|Mae’r ochr dde’n mynd i fyny|El lado derecho sube|右面向上转|右面を上に
The top comes back to the right|Mae’r brig yn dod yn ôl i’r dde|La capa superior vuelve a la derecha|顶层向右转回|上面を右に戻そう
Now the left side goes up|Nawr mae’r ochr chwith yn mynd i fyny|Ahora sube el lado izquierdo|现在将左面向上转|今度は左面を上に
The right side comes down|Mae’r ochr dde’n dod i lawr|El lado derecho baja|右面向下转|右面を下に
Last, the left side comes down|Yn olaf mae’r ochr chwith yn dod i lawr|Por último, baja el lado izquierdo|最后将左面向下转|最後に左面を下に
Do three in a row and see what happens.|Gwna dri yn olynol a gweld beth sy’n digwydd.|Haz tres seguidos y mira qué pasa.|连做三次，看看会发生什么。|3回続けて、どうなるか見てみよう。
Do six in a row and see what happens.|Gwna chwech yn olynol a gweld beth sy’n digwydd.|Haz seis seguidos y mira qué pasa.|连做六次，看看会发生什么。|6回続けて、どうなるか見てみよう。
Twisted|Wedi troelli|Girada|扭转|ねじれ
Righty|Righty|Righty|Righty|Righty
Lefty|Lefty|Lefty|Lefty|Lefty
Sune|Sune|Sune|Sune|Sune
Niklas|Niklas|Niklas|Niklas|Niklas
Daisy|Llygad y dydd|Margarita|小花|デイジー
Petal|Petal|Pétalo|花瓣|花びら1枚
whiteCross: White cross|Croes wen|Cruz blanca|白色十字|白クロス
yellowCross: Yellow cross|Croes felen|Cruz amarilla|黄色十字|黄クロス
Layer|Haen|Capa|层|段
Edge|Ymyl|Arista|棱块|エッジ
Corner|Cornel|Esquina|角块|コーナー
Centre|Canol|Centro|中心块|センター
Letters|Llythrennau|Letras|转动记号|回転記号
A corner is home when it’s in its own place: its three colours are the same as the three sides it sits between. It can be home and still be twisted.|Mae cornel yn ei lle pan fydd hi yn y safle cywir: mae ei thri lliw yr un fath â lliwiau’r tair ochr rhyngddynt. Gall fod yn ei lle ond wedi troelli o hyd.|Una esquina está en su sitio cuando ocupa su posición: sus tres colores son los mismos que los de las tres caras entre las que está. Puede estar en su sitio y seguir girada.|角块在自己的正确位置时叫作归位：它的三种颜色与相邻三个面的颜色相同。它可能已归位，但方向仍然扭转。|コーナーが自分の正しい位置にあるとき、3色がその場所を囲む3面の色と同じなんだ。正しい位置にあっても向きがねじれていることがあるよ。
A corner that’s in its own place but facing the wrong way, so its colours are on the wrong sides.|Cornel sydd yn ei lle ond yn wynebu’r ffordd anghywir, felly mae ei lliwiau ar yr ochrau anghywir.|Una esquina que está en su sitio, pero mal orientada, así que sus colores quedan en las caras equivocadas.|角块处在正确位置但方向错误，因此颜色朝向了错误的面。|位置は正しくても向きが違い、色が別の面を向いているコーナー。
Four turns: right side up, top to the left, right side down, top to the right. You’ll use it all the time.|Pedwar tro: yr ochr dde i fyny, y brig i’r chwith, yr ochr dde i lawr, y brig i’r dde. Byddi di’n ei ddefnyddio drwy’r amser.|Cuatro giros: lado derecho arriba, capa superior a la izquierda, lado derecho abajo, capa superior a la derecha. Lo usarás muy a menudo.|四个转法：右面向上、顶层向左、右面向下、顶层向右。你会经常用到。|4手：右面を上、上面を左、右面を下、上面を右。何度も使う手順だよ。
Righty in a mirror. Left side up, top to the right, left side down, top to the left.|Righty mewn drych. Yr ochr chwith i fyny, y brig i’r dde, yr ochr chwith i lawr, y brig i’r chwith.|Righty en espejo. Lado izquierdo arriba, capa superior a la derecha, lado izquierdo abajo, capa superior a la izquierda.|Righty 的镜像。左面向上、顶层向右、左面向下、顶层向左。|Rightyを鏡に映した手順。左面を上、上面を右、左面を下、上面を左。
Seven moves that take the yellow edges round and leave the two layers below alone. Cubers everywhere call it this.|Saith symudiad sy’n symud yr ymylon melyn o gwmpas heb newid y ddwy haen oddi tano. Dyma’r enw mae ciwbwyr ym mhobman yn ei ddefnyddio.|Siete movimientos que desplazan las aristas amarillas sin alterar las dos capas inferiores. Los cuberos de todo el mundo lo llaman así.|七步公式，使黄色棱块换位而不破坏下面两层。世界各地的魔方玩家都这样称呼它。|黄色のエッジを移動させ、下の2段を崩さない7手。世界中のキューバーがこう呼んでいるよ。
Eight turns that swap three corners of the top layer round and leave the fourth where it is. Cubers everywhere call it this.|Wyth tro sy’n symud tair cornel yr haen uchaf o gwmpas ac yn gadael y bedwaredd yn ei lle. Dyma’r enw mae ciwbwyr ym mhobman yn ei ddefnyddio.|Ocho giros que permutan tres esquinas de la capa superior y dejan la cuarta en su sitio. Los cuberos de todo el mundo lo llaman así.|八步公式，使顶层三个角块循环换位，第四个留在原位。世界各地的魔方玩家都这样称呼它。|上段の3つのコーナーを入れ替え、4つ目はそのままにする8手。世界中のキューバーがこう呼んでいるよ。
Four white edges round the yellow centre, like a flower. It’s an easy halfway step to the white cross.|Pedair ymyl wen o amgylch y canol melyn, fel blodyn. Mae’n gam hawdd ar y ffordd i’r groes wen.|Cuatro aristas blancas alrededor del centro amarillo, como una flor. Es un paso intermedio fácil para hacer la cruz blanca.|四个白色棱块围着黄色中心块，像一朵花。这是拼白色十字的简单过渡步骤。|黄色のセンターを囲む4つの白エッジ。花のような形で、白クロスを作るための簡単な途中段階だよ。
One white edge next to the yellow centre. Four petals make a daisy.|Un ymyl wen wrth ymyl y canol melyn. Mae pedwar petal yn ffurfio llygad y dydd.|Una arista blanca junto al centro amarillo. Cuatro pétalos forman una margarita.|黄色中心块旁的一个白色棱块。四片花瓣组成一朵小花。|黄色のセンターの隣にある白エッジ1つ。花びら4枚でデイジーになるよ。
The white centre with four white edges round it. The other colour on each edge matches the centre next to it.|Y canol gwyn gyda phedair ymyl wen o’i amgylch. Mae lliw arall pob ymyl yn cyfateb i’r canol wrth ei ymyl.|El centro blanco rodeado de cuatro aristas blancas. El otro color de cada arista coincide con el centro de al lado.|白色中心块周围有四个白色棱块，每个棱块的另一种颜色都与相邻的中心块匹配。|白センターを囲む4つの白エッジ。各エッジのもう1色が隣のセンターと合っている。
The yellow centre with four yellow edges round it. The corners don’t matter yet.|Y canol melyn gyda phedair ymyl felen o’i amgylch. Does dim ots am y corneli eto.|El centro amarillo rodeado de cuatro aristas amarillas. Las esquinas aún no importan.|黄色中心块周围有四个黄色棱块。暂时不用管角块。|黄色のセンターを囲む4つの黄エッジ。コーナーはまだ気にしなくていいよ。
A few turns that you always do in the same order. Cubers also call it an algorithm, or an alg. This one is Righty.|Ychydig o droeon rwyt ti bob amser yn eu gwneud yn yr un drefn. Mae ciwbwyr hefyd yn ei alw’n algorithm, neu alg. Dyma Righty.|Unos giros que siempre haces en el mismo orden. Los cuberos también lo llaman algoritmo. Esta secuencia es Righty.|总是按同一顺序完成的几个转法。魔方玩家也称它为公式。这一套是 Righty。|いつも同じ順番で行う何手かの回転。キューバーはアルゴリズムとも呼ぶよ。これはRighty。
One flat slice of the cube.|Un haen wastad o’r ciwb.|Una sección plana del cubo.|魔方的一个平坦层面。|キューブを平らに切り分けた1段。
A piece with two colours. There are 12 of them, and each one sits between two corners.|Darn â dau liw. Mae 12 ohonynt, ac mae pob un rhwng dwy gornel.|Una pieza con dos colores. Hay 12, y cada una está entre dos esquinas.|有两种颜色的块。共有12个，每个都位于两个角块之间。|2色あるピース。12個あり、それぞれ2つのコーナーの間にあるよ。
A piece with three colours. There are eight of them, on a big cube or a small one.|Darn â thri lliw. Mae wyth ohonynt, ar y ciwb mawr a’r un bach.|Una pieza con tres colores. Hay ocho, tanto en el cubo grande como en el pequeño.|有三种颜色的块。无论是三阶还是二阶魔方，都有八个。|3色あるピース。大きいキューブにも小さいキューブにも8個あるよ。
The square in the middle of a side. It stays put when the sides turn, so it tells you what colour that side will be.|Y sgwâr yng nghanol ochr. Mae’n aros yn ei le wrth droi’r ochrau, felly mae’n dweud wrthyt beth fydd lliw’r ochr honno.|El cuadrado del centro de una cara. No cambia de posición al girar las caras, así que indica el color que tendrá esa cara.|面中央的方块。转动各面时它们的相对位置不变，所以它决定该面的颜色。|面の真ん中のマス。面を回しても位置関係は変わらないので、その面の完成色が分かるよ。
Each letter is a side: R right, L left, U up on top, D down underneath, F front, B back. Turn that side clockwise, as if you were looking straight at it. ′ means turn it the other way, and 2 means turn it twice.|Mae pob llythyren yn cynrychioli ochr: R de, L chwith, U brig, D gwaelod, F blaen, B cefn. Troa’r ochr honno’n glocwedd, fel petaset ti’n edrych yn syth arni. Mae ′ yn golygu troi’r ffordd arall, a 2 yn golygu troi ddwywaith.|Cada letra corresponde a una cara: R derecha, L izquierda, U superior, D inferior, F frontal, B trasera. Gira esa cara en el sentido de las agujas del reloj, como si la miraras de frente. ′ indica el sentido contrario y 2 indica dos giros.|每个字母代表一个面：R 右、L 左、U 上、D 下、F 前、B 后。正对该面时顺时针转动。′ 表示反向转动，2 表示转两次。|各文字は面を表すよ。Rは右、Lは左、Uは上、Dは下、Fは手前、Bは奥。その面を正面から見て時計回りに回そう。′は逆方向、2は2回回すという意味。
Home (correct corner position)|Yn ei le|En su sitio|已归位|正しい位置
Home, but twisted|Yn ei le, ond wedi troelli|En su sitio, pero girada|已归位，但扭转|正しい位置だがねじれている
Not home|Ddim yn ei le|Fuera de su sitio|未归位|位置が違う
The right way round|Y ffordd gywir|Bien orientada|方向正确|正しい向き
A daisy|Llygad y dydd|Una margarita|一朵小花|デイジー
One petal|Un petal|Un pétalo|一片花瓣|花びら1枚
Four petals|Pedwar petal|Cuatro pétalos|四片花瓣|花びら4枚
Turned over|Wedi’i droi wyneb i waered|Dada la vuelta|翻转过来|裏返したところ
A yellow cross|Croes felen|Una cruz amarilla|黄色十字|黄クロス
Bottom layer|Haen waelod|Capa inferior|底层|下段
Middle layer|Haen ganol|Capa central|中层|中段
Top layer|Haen uchaf|Capa superior|顶层|上段
The edges|Yr ymylon|Las aristas|棱块|エッジ
The corners|Y corneli|Las esquinas|角块|コーナー
The centres|Y canolau|Los centros|中心块|センター
Right, up and front|De, brig a blaen|Derecha, arriba y frente|右、上、前|右、上、手前
That was one Righty: R U R′ U′.|Dyna un Righty: R U R′ U′.|Ese fue un Righty: R U R′ U′.|这就是一次 Righty：R U R′ U′。|Rightyを1回できたね：R U R′ U′。
Same four turns, three times over.|Yr un pedwar tro, deirgwaith.|Los mismos cuatro giros, tres veces.|同样的四个转法，重复三次。|同じ4手を3回繰り返したね。
Always line it up first.|Alinia fe’n gyntaf bob amser.|Alinéala siempre primero.|总是先对齐。|いつも最初に位置を合わせよう。
Turning the whole cube changes nothing. It just brings the gap to you.|Dydy troi’r ciwb cyfan ddim yn newid dim. Mae ond yn dod â’r bwlch atat ti.|Girar todo el cubo no cambia nada. Solo acerca el hueco hacia ti.|转动整个魔方不会改变块的相对位置，只是把空位带到你面前。|キューブ全体を持ち替えてもピースの位置関係は変わらないよ。空いている場所が手前に来るだけ。
Now you can rescue any white corner.|Nawr gelli di achub unrhyw gornel wen.|Ahora puedes rescatar cualquier esquina blanca.|现在你可以处理任何白色角块了。|これでどんな白コーナーも取り出して直せるね。
Keep the cross, and any corners already in, where they are.|Cadwa’r groes ac unrhyw gorneli sydd yn eu lle fel ag y maen nhw.|Mantén la cruz y las esquinas ya colocadas en sus sitios.|保持十字和已经归位的角块不变。|クロスと、すでに入っているコーナーはそのままにしよう。
The corner is in.|Mae’r gornel yn ei lle.|La esquina está colocada.|角块已归位。|コーナーが入ったね。
You put white corners in with no help. Next time you’re here, see if you still can.|Rhoist y corneli gwyn yn eu lle heb gymorth. Y tro nesaf, gwêl a fedri di wneud hynny o hyd.|Colocaste esquinas blancas sin ayuda. La próxima vez, comprueba si aún sabes hacerlo.|你独立放入了白色角块。下次来试试看还记不记得。|助けなしで白コーナーを入れられたね。次に来たときもできるか確かめよう。
Righty, until each one drops in.|Righty, nes i bob un fynd i’w le.|Righty hasta que encaje cada una.|重复 Righty，直到每个角块归位。|それぞれ入るまでRighty。
Make the white cross first, and hold it underneath.|Gwna’r groes wen yn gyntaf, a dal hi oddi tano.|Haz primero la cruz blanca y mantenla debajo.|先拼白色十字，让它朝下。|まず白クロスを作って、下にしよう。
Find a corner on top with white on it. Its other two colours show which two sides it goes between.|Chwilia am gornel ar y brig sydd â gwyn arni. Mae’r ddau liw arall yn dangos rhwng pa ddwy ochr mae hi’n perthyn.|Busca una esquina blanca arriba. Sus otros dos colores indican entre qué dos caras va.|找到顶层带白色的角块，另外两种颜色告诉你它应位于哪两个面之间。|上段に白の入ったコーナーを探そう。残りの2色でどの2面の間に入るか分かるよ。
Turn the whole cube so that place is at the front right. Turn the top until the corner is above it.|Troa’r ciwb cyfan fel bod y lle hwnnw ar y dde o’r blaen. Troa’r brig nes bod y gornel uwch ei ben.|Gira todo el cubo para que ese lugar quede delante a la derecha. Gira la capa superior hasta que la esquina esté encima.|转动整个魔方，让该位置位于正面右侧。转动顶层，使角块在它上方。|入る場所が手前右になるようにキューブ全体を持ち替えよう。コーナーがその真上に来るまで上面を回そう。
Do Righty until it drops in with white underneath. That’s one, three or five times.|Gwna Righty nes bod hi yn ei lle gyda’r gwyn oddi tano. Unwaith, deirgwaith neu bum gwaith.|Haz Righty hasta que encaje con el blanco debajo. Será una, tres o cinco veces.|重复 Righty，直到角块归位且白色朝下。需要一次、三次或五次。|白が下を向いて入るまでRightyを繰り返そう。1回、3回、または5回だよ。
If no white corner is on top but one is still wrong, it’s stuck. Hold it at the front right and do Righty once. It comes out on top, ready to go in its own place.|Os nad oes cornel wen ar y brig ond mae un yn anghywir o hyd, mae hi’n sownd. Dalia hi ar y dde o’r blaen a gwna Righty unwaith. Daw hi allan ar y brig, yn barod i fynd i’w lle.|Si no queda ninguna esquina blanca arriba pero hay una mal colocada, está atascada. Ponla delante a la derecha y haz Righty una vez. Saldrá arriba, lista para ir a su sitio.|如果顶层没有白色角块但仍有一个不正确，它就卡在下面了。把它放在前右方，做一次 Righty。它会回到顶层，准备归位。|上段に白コーナーがないのに間違ったコーナーが残っていたら、下で引っかかっているよ。手前右にしてRightyを1回。上段に出てくるので正しい場所に入れられるよ。
The whole white layer should be done, and the bottom row should match the centres on every side.|Dylai’r haen wen gyfan fod wedi’i gorffen, a’r rhes waelod yn cyfateb i’r canolau ar bob ochr.|Toda la capa blanca debe estar terminada y la fila inferior debe coincidir con el centro en cada lado.|整个白色层应该已完成，每个侧面底行应与中心块颜色匹配。|白の段全体が完成していて、各側面の下段がセンターと合っているはずだよ。
✓ The white layer is done|✓ Mae’r haen wen wedi’i gorffen|✓ La capa blanca está terminada|✓ 白色层已完成|✓ 白の段が完成した
White is finished underneath, and the bottom row matches all the way round.|Mae’r gwyn wedi’i orffen oddi tano, ac mae’r rhes waelod yn cyfateb o gwmpas.|El blanco está completo debajo y la fila inferior coincide por todos lados.|底部白色面完成，底行四周颜色匹配。|下の白が完成して、側面の下段も一周合っている。
We’ll put in one corner at a time.|Byddwn ni’n rhoi un gornel i mewn ar y tro.|Colocaremos una esquina a la vez.|我们将逐个放入角块。|コーナーを1つずつ入れよう。
This corner is stuck|Mae’r gornel hon yn sownd|Esta esquina está atascada|这个角块卡住了|このコーナーは引っかかっているよ
Keep going|Dal ati|Sigue|继续|続けよう
You know this one now. Carry on until the corner drops in.|Rwyt ti’n gwybod hwn nawr. Dal ati nes bod y gornel yn ei lle.|Ya sabes este. Sigue hasta que la esquina encaje.|你现在会这个了。继续直到角块归位。|もうこの手順は分かるね。コーナーが入るまで続けよう。
Sometimes it takes three|Weithiau mae’n cymryd tri|A veces hacen falta tres|有时需要三次|3回必要なこともある
This time white is on top, so one Righty isn’t enough. Keep going until the corner drops in.|Y tro hwn mae’r gwyn ar y brig, felly dydy un Righty ddim yn ddigon. Dal ati nes bod y gornel yn ei lle.|Esta vez el blanco está arriba, así que un Righty no basta. Sigue hasta que la esquina encaje.|这次白色朝上，一次 Righty 不够。继续直到角块归位。|今度は白が上なのでRighty1回では足りないよ。コーナーが入るまで続けよう。
Put it in the gap below|Rho hi yn y bwlch oddi tani|Colócala en el hueco de abajo|放入下方空位|下の場所に入れよう
One Righty does it. The first turn is R: right side up.|Mae un Righty yn gwneud y tro. R yw’r tro cyntaf: yr ochr dde i fyny.|Basta un Righty. El primer giro es R: lado derecho arriba.|一次 Righty 就够了。第一步是 R：右面向上。|Righty1回で入るよ。最初はR、右面を上に。
Righty complete|Righty wedi’i gwblhau|Righty completo|Righty 已完成|Righty完了
Finish that Righty|Gorffenna’r Righty hwnnw|Termina ese Righty|完成这次 Righty|このRightyを最後まで
Follow the four turns below.|Dilyna’r pedwar tro isod.|Sigue los cuatro giros de abajo.|按照下方四步操作。|下の4手を順にやってみよう。
Find its gap|Chwilia am ei bwlch|Busca su hueco|找到它的空位|入る場所を探そう
Bring the gap round|Tyrd â’r bwlch o gwmpas|Acerca el hueco|将空位转到前方|入る場所を手前に
Bring the gap to the front right|Tyrd â’r bwlch i’r dde o’r blaen|Lleva el hueco delante a la derecha|将空位转到前右方|入る場所を手前右に
One is stuck at the bottom|Mae un yn sownd ar y gwaelod|Una está atascada abajo|有个角块卡在底层|下段に1つ引っかかっている
A white corner is in the bottom layer, but in the wrong place or twisted. Turn the whole cube until it’s at the front right.|Mae cornel wen yn yr haen waelod, ond yn y lle anghywir neu wedi troelli. Troa’r ciwb cyfan nes ei bod ar y dde o’r blaen.|Una esquina blanca está en la capa inferior, pero mal colocada o girada. Gira todo el cubo hasta llevarla delante a la derecha.|白色角块在底层，但位置或方向错误。转动整个魔方，使它在前右方。|白コーナーが下段にあるけど、位置か向きが違うよ。手前右に来るようにキューブ全体を持ち替えよう。
Lift it out|Coda hi allan|Sácala|将它取出|上に取り出そう
It’s in the bottom layer, but in the wrong place or twisted. One Righty brings it up.|Mae hi yn yr haen waelod, ond yn y lle anghywir neu wedi troelli. Mae un Righty yn ei chodi i fyny.|Está en la capa inferior, pero mal colocada o girada. Un Righty la sube.|它在底层，但位置或方向错误。做一次 Righty 将它取到顶层。|下段にあるけど位置か向きが違うよ。Righty1回で上に出るよ。
Now do Righty|Nawr gwna Righty|Ahora haz Righty|现在做 Righty|今度はRighty
White faces right, so one Righty drops it in.|Mae’r gwyn yn wynebu’r dde, felly mae un Righty yn ei rhoi yn ei lle.|El blanco mira a la derecha, así que un Righty la coloca.|白色朝右，一次 Righty 即可归位。|白が右を向いているのでRighty1回で入るよ。
White is on top, so it takes three Rightys. Keep going until it drops in.|Mae’r gwyn ar y brig, felly mae angen tri Righty. Dal ati nes iddi fynd i’w lle.|El blanco está arriba, así que hacen falta tres Righty. Sigue hasta que encaje.|白色朝上，需要三次 Righty。继续直到归位。|白が上なのでRighty3回。入るまで続けよう。
White faces the front, so it takes five Rightys. Keep going until it drops in.|Mae’r gwyn yn wynebu’r blaen, felly mae angen pum Righty. Dal ati nes iddi fynd i’w lle.|El blanco mira al frente, así que hacen falta cinco Righty. Sigue hasta que encaje.|白色朝前，需要五次 Righty。继续直到归位。|白が手前なのでRighty5回。入るまで続けよう。
The cross is out of place|Mae’r groes allan o’i lle|La cruz está fuera de su sitio|十字被破坏了|クロスが崩れている
Undo until the white cross is back, then try again.|Dadwna nes bod y groes wen yn ôl, yna rho gynnig arall arni.|Deshaz hasta recuperar la cruz blanca y vuelve a intentarlo.|撤销直到白色十字恢复，然后重试。|白クロスが戻るまで手を戻して再挑戦しよう。
That’s one corner in|Dyna un gornel yn ei lle|Una esquina colocada|一个角块已归位|コーナーが1つ入ったね
It matches the corner beside it.|Mae hi’n cyfateb i’r gornel wrth ei hymyl.|Coincide con la esquina de al lado.|与旁边的角块匹配。|隣のコーナーと色が合っている。
It matches the edge beside it.|Mae hi’n cyfateb i’r ymyl wrth ei hymyl.|Coincide con la arista de al lado.|与旁边的棱块匹配。|隣のエッジと色が合っている。
White is finished underneath, and the sides match all the way round. There are no middles to go by, so match the white corner that’s in already.|Mae’r gwyn wedi’i orffen oddi tano, ac mae’r ochrau’n cyfateb o gwmpas. Does dim canolau i’w defnyddio, felly cyfateba i’r gornel wen sydd yn ei lle yn barod.|El blanco está completo debajo y los lados coinciden por todo el cubo. No hay centros de referencia, así que haz coincidir la esquina blanca que ya está colocada.|底部白色面完成，四周侧面匹配。二阶没有中心块作为参考，所以匹配已归位的白色角块。|下の白が完成して、側面も一周合っている。センターがないので、すでに入っている白コーナーの色に合わせよう。
That’s Lefty: side up, top right, side down, top left.|Dyna Lefty: yr ochr i fyny, y brig i’r dde, yr ochr i lawr, y brig i’r chwith.|Eso es Lefty: lado arriba, capa superior a la derecha, lado abajo, capa superior a la izquierda.|这就是 Lefty：左面向上、顶层向右、左面向下、顶层向左。|これがLefty。左面を上、上面を右、左面を下、上面を左。
Everything Righty does, the other way round.|Popeth mae Righty yn ei wneud, ond y ffordd arall.|Todo lo que hace Righty, pero al revés.|完成与 Righty 相同的操作，但方向相反。|Rightyと同じことを反対側でやるよ。
Six Leftys, and the cube is solved again, just like Righty.|Chwe Lefty, ac mae’r ciwb wedi’i ddatrys eto, yn union fel Righty.|Seis Lefty y el cubo vuelve a estar resuelto, igual que con Righty.|六次 Lefty 后魔方恢复原状，就像 Righty 一样。|Rightyと同じく、Leftyを6回でまた完成状態に戻るよ。
Do a Lefty|Gwna Lefty|Haz un Lefty|做一次 Lefty|Leftyを1回
Do three Leftys|Gwna dri Lefty|Haz tres Lefty|做三次 Lefty|Leftyを3回
That’s Lefty.|Dyna Lefty.|Eso es Lefty.|这就是 Lefty。|これがLeftyだよ。
You know Lefty by heart. Next, Righty and Lefty work together in the middle layer.|Rwyt ti’n gwybod Lefty ar dy gof. Nesaf, bydd Righty a Lefty yn gweithio gyda’i gilydd yn yr haen ganol.|Ya sabes Lefty de memoria. A continuación, Righty y Lefty trabajan juntos en la capa central.|你已经记住 Lefty 了。接下来用 Righty 和 Lefty 一起拼中层。|Leftyを覚えたね。次はRightyとLeftyを組み合わせて中段を完成させよう。
Do Lefty: L′ U′ L U. Left side up, top to the right, left side down, top to the left.|Gwna Lefty: L′ U′ L U. Yr ochr chwith i fyny, y brig i’r dde, yr ochr chwith i lawr, y brig i’r chwith.|Haz Lefty: L′ U′ L U. Lado izquierdo arriba, capa superior a la derecha, lado izquierdo abajo, capa superior a la izquierda.|做 Lefty：L′ U′ L U。左面向上、顶层向右、左面向下、顶层向左。|Leftyをやろう：L′ U′ L U。左面を上、上面を右、左面を下、上面を左。
Lefty is Righty in a mirror. Together they put an edge into the middle layer.|Lefty yw Righty mewn drych. Gyda’i gilydd mae’n rhoi ymyl yn yr haen ganol.|Lefty es Righty en espejo. Juntos colocan una arista en la capa central.|Lefty 是 Righty 的镜像。两者结合可以将棱块放入中层。|LeftyはRightyの鏡写し。組み合わせると中段にエッジを入れられるよ。
Opposite way, Righty, turn the cube, Lefty.|I’r cyfeiriad arall, Righty, troi’r ciwb, Lefty.|En sentido contrario, Righty, gira el cubo, Lefty.|反向转顶层，做 Righty，转动整个魔方，再做 Lefty。|逆方向に上面を回し、Righty、持ち替え、Leftyの順だよ。
To the left, it’s the mirror: opposite way, Lefty, turn the cube, Righty.|I’r chwith, gwna’r gwrthwyneb fel mewn drych. I’r cyfeiriad arall, Lefty, troi’r ciwb, Righty.|Para ir a la izquierda, hazlo en espejo. Gira la cara superior en sentido contrario, haz Lefty, gira el cubo y haz Righty.|向左插入时用镜像做法。反向转顶层，做 Lefty，转动整个魔方，再做 Righty。|左に入れるときは左右を逆にするよ。上面を逆方向に回し、Lefty、持ち替え、Rightyの順だよ。
Always match the front first. Then see which side its top colour belongs to.|Paria liw’r blaen yn gyntaf bob tro. Wedyn gwêl i ba ochr mae’r lliw ar y brig yn perthyn.|Alinea siempre primero el frente. Luego mira a qué lado corresponde el color de arriba.|先对齐正面，再看顶部的颜色属于哪一侧。|まず手前の色をそろえよう。次に上の色が左右どちらの面と合うか見よう。
Turn the cube so its colour is at the front, then do the same as before.|Tro’r ciwb fel bod ei liw yn y blaen, yna gwna fel o’r blaen.|Gira el cubo para poner su color delante y haz lo mismo que antes.|把对应颜色转到正面，再照刚才的方法做。|その色が手前に来るように持ち替えて、さっきと同じようにやろう。
Now you can rescue a stuck edge too.|Nawr gelli di ryddhau ymyl sy’n sownd hefyd.|Ahora también sabes sacar una arista atascada.|现在你也能取出卡住的棱块了。|これで、はまったエッジも取り出せるね。
The middle layer is done.|Mae’r haen ganol yn barod.|La capa central está completa.|中层完成了。|中段がそろったね。
You finished the middle layer with no help. Two layers done, one to go.|Gorffennaist yr haen ganol heb gymorth. Dwy haen yn barod, un ar ôl.|Has completado la capa central sin ayuda. Ya tienes dos capas, queda una.|你独立完成了中层。已完成两层，还剩一层。|自分の力で中段がそろったね。これで2段完成。あと1段だよ。
Two layers finished, one to go.|Dwy haen yn barod, un ar ôl.|Dos capas listas, queda una.|已完成两层，还剩一层。|2段完成。あと1段だよ。
Finish the white layer first, and hold it underneath.|Gorffenna’r haen wen yn gyntaf a’i chadw oddi tano.|Completa primero la capa blanca y mantenla abajo.|先完成白色层，保持白色朝下。|まず白の段を完成させて、白を下に持とう。
Find an edge on top with no yellow. Turn the top until its side matches the centre below it.|Chwilia ar y brig am ymyl heb felyn. Tro’r brig nes bod ei hochr yn cyfateb i’r canol oddi tani.|Busca arriba una arista sin amarillo. Gira la capa superior hasta que su color lateral coincida con el centro de debajo.|在顶层找一个不带黄色的棱块。转动顶层，让它的侧面颜色与下方中心块相同。|上段で黄色のないエッジを探そう。横の色が真下のセンターと合うまで上面を回そう。
If it belongs on the right: turn the top the opposite way, to the left, do Righty, turn the whole cube to the left, then do Lefty.|Os yw’n perthyn ar y dde, tro’r brig i’r cyfeiriad arall, sef i’r chwith. Gwna Righty, tro’r ciwb cyfan i’r chwith, yna gwna Lefty.|Si va a la derecha, gira la capa superior al lado contrario, a la izquierda. Haz Righty, gira todo el cubo a la izquierda y haz Lefty.|如果要插入右边，先把顶层往反方向转，也就是向左转。做 Righty，把整个魔方向左转，再做 Lefty。|右に入れるなら上面は逆の左へ。Rightyをして、キューブ全体を左に回してからLeftyをしよう。
If it belongs on the left, do the mirror: top the opposite way, to the right, Lefty, turn the cube to the right, Righty.|Os yw’n perthyn ar y chwith, gwna’r gwrthwyneb. Tro’r brig i’r dde, gwna Lefty, tro’r ciwb i’r dde, yna gwna Righty.|Si va a la izquierda, invierte los lados. Gira la capa superior a la derecha, haz Lefty, gira el cubo a la derecha y haz Righty.|如果要插入左边，就反过来。顶层向右转，做 Lefty，整个魔方向右转，再做 Righty。|左に入れるなら左右を逆にしよう。上面を右に回し、Lefty、全体を右に回してRightyだよ。
If every edge on top has yellow but the middle isn’t finished, one is stuck. Hold it at the front right and do step 3 once. It comes out on top, ready to go in its own place.|Os oes melyn ar bob ymyl ar y brig ond bod yr haen ganol yn dal yn anghyflawn, mae un yn sownd. Cadwa hi yn y blaen ar y dde a gwna gam 3 unwaith. Daw i’r brig, yn barod i fynd i’w lle.|Si todas las aristas de arriba tienen amarillo y la capa central sigue incompleta, hay una atascada. Ponla delante a la derecha y haz el paso 3 una vez. Saldrá arriba, lista para colocarla en su sitio.|如果顶层每个棱块都带黄色，中层却没完成，就有棱块卡住了。把它放在右前方，做一次第3步。它就会回到顶层，可以重新插入正确位置。|上のエッジが全部黄色を含むのに中段がそろわないときは、どれかがはまっているよ。それを右手前に持って手順3を1回。上に出たら正しい場所に入れられるよ。
The bottom two layers should match all the way round.|Dylai lliwiau’r ddwy haen isaf gyfateb ar bob ochr.|Las dos capas inferiores deben coincidir en las cuatro caras laterales.|下面两层的四周都应该对齐。|下の2段は、どの側面も色がそろっているはずだよ。
✓ Two layers done|✓ Dwy haen yn barod|✓ Dos capas completas|✓ 已完成两层|✓ 2段完成
Middle edge|Ymyl ganol|Arista central|中层棱块|中段のエッジ
First edge|Yr ymyl gyntaf|Primera arista|第一个棱块|最初のエッジ
Next edge|Yr ymyl nesaf|Siguiente arista|下一个棱块|次のエッジ
This edge|Yr ymyl hon|Esta arista|这个棱块|このエッジ
One edge, one sequence|Un ymyl, un dilyniant|Una arista, una secuencia|一个棱块，一组公式|エッジ1つに手順1つ
It goes in the gap on the right. One sequence: opposite way, Righty, turn the cube, Lefty.|Mae’n mynd i’r bwlch ar y dde. Un dilyniant yw hi. I’r cyfeiriad arall, Righty, troi’r ciwb, Lefty.|Va en el hueco de la derecha. Una secuencia: sentido contrario, Righty, gira el cubo, Lefty.|它要插到右边的空位。用一组公式：反向转顶层，Righty，转整个魔方，Lefty。|右のすき間に入るよ。上面を逆方向に回し、Righty、持ち替え、Leftyの順だよ。
Now the mirror|Nawr fel mewn drych|Ahora en espejo|现在反过来|今度は左右逆
It goes in the gap on the left, so swap over: opposite way, Lefty, turn the cube, Righty.|Mae’n mynd i’r bwlch ar y chwith, felly cyfnewidia’r ochrau. I’r cyfeiriad arall, Lefty, troi’r ciwb, Righty.|Va en el hueco izquierdo, así que invierte los lados: sentido contrario, Lefty, gira el cubo, Righty.|它要插到左边的空位，所以左右互换：反向转顶层，Lefty，转整个魔方，Righty。|左のすき間に入るから左右逆だよ。上面を逆方向に回し、Lefty、持ち替え、Rightyの順だよ。
This edge is stuck|Mae’r ymyl hon yn sownd|Esta arista está atascada|这个棱块卡住了|このエッジがはまっているよ
It’s in the wrong place, or the wrong way round. The same sequence brings it out.|Mae yn y lle anghywir neu’r ffordd anghywir o gwmpas. Mae’r un dilyniant yn ei rhyddhau.|Está mal colocada o invertida. La misma secuencia la saca.|位置或方向不对。用同一组公式就能取出它。|位置か向きが違うよ。同じ手順で取り出せるよ。
It’s in the wrong place, or the wrong way round. The mirror brings it out.|Mae yn y lle anghywir neu’r ffordd anghywir o gwmpas. Gwna’r dilyniant fel mewn drych i’w rhyddhau.|Está mal colocada o invertida. La secuencia en espejo la saca.|位置或方向不对。用镜像公式就能取出它。|位置か向きが違うよ。左右逆の手順で取り出せるよ。
It’s in the wrong place, or the wrong way round. The sequence brings it out.|Mae yn y lle anghywir neu’r ffordd anghywir o gwmpas. Mae’r dilyniant yn ei rhyddhau.|Está mal colocada o invertida. La secuencia la saca.|位置或方向不对。用这组公式就能取出它。|位置か向きが違うよ。この手順で取り出せるよ。
No yellow, so it goes in the middle.|Dim melyn, felly mae’n mynd yn y canol.|No tiene amarillo, así que va en la capa central.|没有黄色，所以它属于中层。|黄色がないから中段に入るよ。
Same sequence again, from a different side.|Yr un dilyniant eto, o ochr wahanol.|Repite la secuencia desde otra cara.|换一面再做同一组公式。|別の面から同じ手順をもう一度。
The top has already gone the opposite way.|Mae’r brig eisoes wedi troi i’r cyfeiriad arall.|La capa superior ya ha girado en sentido contrario.|顶层已经反向转过了。|上面はもう逆方向に回っているよ。
Line it up, then it’s the sequence you know.|Alinia hi, yna gwna’r dilyniant rwyt ti’n ei wybod.|Alinéala y haz la secuencia que ya conoces.|先对齐，再做熟悉的公式。|そろえたら、知っている手順を使おう。
It’s the sequence you know.|Dyma’r dilyniant rwyt ti’n ei wybod.|Es la secuencia que ya conoces.|就是你学过的公式。|知っている手順だよ。
After a Righty, turn left|Ar ôl Righty, tro i’r chwith|Tras Righty, gira a la izquierda|做完 Righty 后向左转|Rightyのあと左へ
After a Lefty, turn right|Ar ôl Lefty, tro i’r dde|Tras Lefty, gira a la derecha|做完 Lefty 后向右转|Leftyのあと右へ
Find its side|Chwilia am ei hochr|Busca su cara|找到对应的面|合う面を探そう
Match the front|Paria liw’r blaen|Alinea el frente|对齐正面|手前をそろえよう
No yellow on it, so it goes in the middle.|Does dim melyn arni, felly mae’n mynd yn y canol.|No tiene amarillo, así que va en el medio.|它不带黄色，所以属于中层。|黄色がないから中段に入るよ。
It belongs on the right|Ar y dde mae ei lle|Va a la derecha|它属于右边|右に入るよ
It belongs on the left|Ar y chwith mae ei lle|Va a la izquierda|它属于左边|左に入るよ
Its top matches the right. So first turn the top the opposite way: left, clear of the gap.|Mae’r brig yn cyfateb i’r dde. Tro’r brig i’r chwith yn gyntaf, i ffwrdd o’r bwlch.|El color de arriba coincide con la derecha. Gira primero la capa superior a la izquierda, alejándola del hueco.|顶部颜色与右面相同。先把顶层向左转，远离空位。|上の色は右面と同じ。まず上面を逆の左に回して、すき間から離そう。
Its top matches the left. So first turn the top the opposite way: right, clear of the gap.|Mae’r brig yn cyfateb i’r chwith. Tro’r brig i’r dde yn gyntaf, i ffwrdd o’r bwlch.|El color de arriba coincide con la izquierda. Gira primero la capa superior a la derecha, alejándola del hueco.|顶部颜色与左面相同。先把顶层向右转，远离空位。|上の色は左面と同じ。まず上面を逆の右に回して、すき間から離そう。
Its top matches the left|Mae’r brig yn cyfateb i’r chwith|El color de arriba coincide con la izquierda|顶部颜色与左面相同|上の色は左面と同じ
First turn the top away from there.|Tro’r brig oddi yno yn gyntaf.|Primero gira la capa superior en sentido contrario.|先把顶层往反方向转。|まず上面を反対方向に回そう。
The four turns you know.|Y pedwar tro rwyt ti’n eu gwybod.|Los cuatro giros que conoces.|你熟悉的四步。|覚えた4手だよ。
The mirror of the last one, and the edge drops in.|Gwna’r un olaf fel mewn drych ac mae’r ymyl yn mynd i’w lle.|Repite la anterior en espejo y la arista entrará en su sitio.|把上一组动作左右对调，棱块就会归位。|さっきと左右逆にすれば、エッジが入るよ。
The mirror of the last one.|Yr un olaf fel mewn drych.|La anterior en espejo.|上一组动作左右对调。|さっきと左右逆だよ。
One is stuck|Mae un yn sownd|Hay una atascada|有一个卡住了|1つはまっているよ
An edge in the middle layer is in the wrong place or the wrong way round.|Mae ymyl yn yr haen ganol yn y lle anghywir neu’r ffordd anghywir o gwmpas.|Una arista de la capa central está mal colocada o invertida.|中层有个棱块的位置或方向不对。|中段のエッジの位置か向きが違うよ。
Turn the whole cube until it’s at the front right.|Troa’r ciwb cyfan nes bod y darn yn y blaen ar y dde.|Gira todo el cubo hasta que quede delante a la derecha.|转动整个魔方，把它放在右前方。|右手前に来るように持ち替えよう。
This edge is in the wrong place or the wrong way round.|Mae’r ymyl hon yn y lle anghywir neu’r ffordd anghywir o gwmpas.|Esta arista está mal colocada o invertida.|这个棱块的位置或方向不对。|このエッジの位置か向きが違うよ。
The same turns bring it out.|Mae’r un troadau yn ei rhyddhau.|Los mismos giros la sacan.|用同样的转法就能取出它。|同じ回し方で取り出せるよ。
The white layer is out of place|Mae’r haen wen wedi symud|Se ha deshecho la capa blanca|白色层被打乱了|白の段が崩れたよ
Undo until the white layer is whole again, then try from there.|Dad-wna’r troadau nes bod yr haen wen yn gyflawn eto, yna rho gynnig arall arni.|Deshaz giros hasta recuperar la capa blanca y vuelve a intentarlo desde ahí.|撤销到白色层恢复完整，再从那里重试。|白の段がそろうまで戻して、そこからやり直そう。
Two layers finished. Only the top is left.|Dwy haen yn barod. Dim ond y brig sydd ar ôl.|Dos capas completas. Solo falta la de arriba.|两层已完成，只剩顶层。|2段そろったね。あとは上段だけ。
We’ll put in one edge at a time.|Byddwn ni’n rhoi un ymyl yn ei lle ar y tro.|Colocaremos una arista cada vez.|我们一次放入一个棱块。|エッジを1つずつ入れよう。
That’s one edge in|Dyna un ymyl yn ei lle|Ya hay una arista colocada|已放入一个棱块|エッジが1つ入ったよ
That’s two edges in|Dyna ddwy ymyl yn eu lle|Ya hay dos aristas colocadas|已放入两个棱块|エッジが2つ入ったよ
That’s three edges in|Dyna dair ymyl yn eu lle|Ya hay tres aristas colocadas|已放入三个棱块|エッジが3つ入ったよ
That’s four edges in|Dyna bedair ymyl yn eu lle|Ya hay cuatro aristas colocadas|已放入四个棱块|エッジが4つ入ったよ
It matches the centres on both sides.|Mae’n cyfateb i’r canol ar y ddwy ochr.|Coincide con los centros de ambos lados.|它与两边的中心块都对齐了。|両側のセンターと色が合ったね。
A line turns into the cross: F, Righty, F′.|Mae llinell yn troi’n groes gyda F, Righty, F′.|La línea se convierte en cruz con F, Righty, F′.|直线变十字：F，Righty，F′。|横線からクロスへ。F、Righty、F′。
Point the line from left to right first, then it works every time.|Gosoda’r llinell o’r chwith i’r dde yn gyntaf ac fe weithia bob tro.|Coloca primero la línea de izquierda a derecha y funcionará siempre.|先把直线摆成横线，每次都能成功。|まず線を横向きにすれば、毎回うまくいくよ。
An L takes two goes. It turns into a line, and the line turns into the cross.|Mae angen dau gynnig ar L. Mae’n troi’n llinell ac mae’r llinell yn troi’n groes.|Con una L hacen falta dos veces. La L se convierte en línea y la línea en cruz.|L 形要做两次。先变成直线，再变成十字。|L字なら2回。まず線になり、次にクロスになるよ。
From nothing to a cross: dot, L, line, cross. The same six turns each time.|O ddim i groes. Dot, L, llinell, croes. Yr un chwe thro bob tro.|De cero a la cruz. Punto, L, línea y cruz. Siempre los mismos seis giros.|从零开始：点、L 形、直线、十字。每次都是相同的六步。|点、L字、線、クロスの順に進むよ。毎回同じ6手だよ。
Make the yellow cross|Gwna’r groes felen|Haz la cruz amarilla|拼出黄色十字|黄クロスを作ろう
The yellow cross is done.|Mae’r groes felen yn barod.|La cruz amarilla está hecha.|黄色十字完成了。|黄クロスができたね。
You made the yellow cross with no help, whatever it started as. Next, a new pattern called Sune.|Gwnaethost y groes felen heb gymorth, beth bynnag oedd y siâp ar y dechrau. Nesaf, patrwm newydd o’r enw Sune.|Has hecho la cruz amarilla sin ayuda desde cualquier forma inicial. Ahora aprenderás una secuencia llamada Sune.|无论从哪种图形开始，你都独立拼出了黄色十字。接下来学新公式 Sune。|どの形からでも自力で黄クロスが作れたね。次はSuneという新しい手順だよ。
One pattern, up to three goes.|Un patrwm, hyd at dair gwaith.|Una secuencia, hasta tres veces.|一个公式，最多做三次。|同じ手順を最大3回。
Finish the two lower layers first, with yellow on top.|Gorffenna’r ddwy haen isaf yn gyntaf, gyda melyn ar y brig.|Completa primero las dos capas inferiores con el amarillo arriba.|先完成下面两层，黄色朝上。|黄色を上にして、まず下の2段をそろえよう。
Look only at the yellow edges on top. They make a dot, an L, a line or a cross.|Edrycha ar yr ymylon melyn ar y brig yn unig. Fe weli di ddot, L, llinell neu groes.|Fíjate solo en las aristas amarillas de arriba. Verás un punto, una L, una línea o una cruz.|只看顶面的黄色棱块。你会看到点、L 形、直线或十字。|上面の黄色いエッジだけを見よう。点、L字、線、クロスのどれかだよ。
Turn the top so a line goes from left to right, or an L points to the back and the left.|Tro’r brig nes bod y llinell o’r chwith i’r dde neu fod pennau’r L yn y cefn ac ar y chwith.|Gira la capa superior para que la línea quede horizontal o los brazos de la L apunten hacia atrás y a la izquierda.|转动顶层，让直线横放，或让 L 形的两端分别指向后方和左边。|上面を回して線を横向きにするか、L字の先を奥と左に向けよう。
Do F, Righty, F′. Look again, and repeat until you have a cross.|Gwna F, Righty, F′. Edrycha eto ac ailadrodda nes bod gen ti groes.|Haz F, Righty, F′. Vuelve a mirar y repite hasta tener una cruz.|做 F、Righty、F′。再看一次，重复到出现十字为止。|F、Righty、F′。形をもう一度見て、クロスになるまで繰り返そう。
You should see a yellow cross on top, with the two layers below still whole. If you only ever see one or three yellow edges, an edge has been put in the wrong way round, and no turns can fix that.|Dylet ti weld croes felen ar y brig a’r ddwy haen isaf yn gyflawn o hyd. Os mai dim ond un neu dair ymyl felen a weli di bob tro, mae un wedi’i gosod y ffordd anghywir o gwmpas. All troadau ddim cywiro hynny.|Deberías ver una cruz amarilla arriba y las dos capas inferiores intactas. Si siempre ves solo una o tres aristas amarillas, hay una arista montada al revés. No se arregla con giros.|顶面应该出现黄色十字，下面两层仍然完整。如果始终只看到一个或三个黄色棱块，说明有棱块装反了，光靠转动无法修复。|上面に黄クロスができ、下の2段もそろったままのはずだよ。黄色いエッジがいつも1つか3つなら、エッジが裏返しに取り付けられているよ。回すだけでは直せないよ。
✓ I made the yellow cross|✓ Gwnes i’r groes felen|✓ He hecho la cruz amarilla|✓ 我拼出了黄色十字|✓ 黄クロスができた
✓ Closer. Once more|✓ Bron yno. Unwaith eto|✓ Ya casi. Una vez más|✓ 快好了，再来一次|✓ あと少し。もう一度
Same sequence again. Each go moves it on: a dot, an L, a line, then the cross.|Yr un dilyniant eto. Bob tro, mae’r siâp yn newid o ddot i L, i linell ac yna i groes.|Repite la secuencia. Cada vez avanzas un paso: punto, L, línea y cruz.|重复同一组公式。每次前进一步：点、L 形、直线、十字。|同じ手順をもう一度。点、L字、線、クロスと進むよ。
Don’t worry about the yellow corners.|Paid â phoeni am y corneli melyn.|No te preocupes por las esquinas amarillas.|不用管黄色角块。|黄色のコーナーは気にしなくていいよ。
Just a dot|Dim ond dot|Solo un punto|只有一个点|点だけ
An L, at the back and left|L yn y cefn ac ar y chwith|Una L hacia atrás y a la izquierda|L 形朝后和朝左|奥と左に向いたL字
A line, left to right|Llinell o’r chwith i’r dde|Una línea horizontal|一条横线|横向きの線
No yellow edges on top yet. F, Righty, F′ makes an L.|Dim ymylon melyn ar y brig eto. Mae F, Righty, F′ yn gwneud L.|Aún no hay aristas amarillas arriba. F, Righty, F′ forma una L.|顶面还没有黄色棱块。做 F、Righty、F′ 就会出现 L 形。|上面に黄色のエッジはまだないね。F、Righty、F′でL字になるよ。
F, Righty, F′ turns an L into a line.|Mae F, Righty, F′ yn troi L yn llinell.|F, Righty, F′ convierte la L en línea.|F、Righty、F′ 把 L 形变成直线。|F、Righty、F′でL字が線になるよ。
F, Righty, F′ turns a line into the cross.|Mae F, Righty, F′ yn troi llinell yn groes.|F, Righty, F′ convierte la línea en cruz.|F、Righty、F′ 把直线变成十字。|F、Righty、F′で線がクロスになるよ。
Put the front back|Rho’r blaen yn ôl|Devuelve la cara frontal a su sitio|把正面转回去|手前の面を戻そう
That was Righty.|Dyna Righty.|Eso fue Righty.|刚才做了 Righty。|今のがRightyだよ。
One turn to finish.|Un tro i orffen.|Un giro para terminar.|再转一步就完成了。|あと1手で完成。
Now Righty|Nawr Righty|Ahora Righty|现在做 Righty|次はRighty
The front stays turned while you do it.|Gad y blaen fel y mae wrth wneud hyn.|Mantén la cara frontal girada mientras lo haces.|做的时候先别把正面转回去。|その間、手前の面は回したままだよ。
Keep going.|Dal ati.|Sigue así.|继续。|その調子。
You have a line|Mae gen ti linell|Tienes una línea|现在是直线|線があるね
Turn the top until the line goes from left to right.|Tro’r brig nes bod y llinell o’r chwith i’r dde.|Gira la capa superior hasta que la línea quede horizontal.|转动顶层，让直线横放。|線が横向きになるまで上面を回そう。
You have an L|Mae gen ti L|Tienes una L|现在是 L 形|L字があるね
Turn the top until its two ends are at the back and the left.|Tro’r brig nes bod y ddau ben yn y cefn ac ar y chwith.|Gira la capa superior hasta que los extremos apunten hacia atrás y a la izquierda.|转动顶层，让两端分别朝后和朝左。|両端が奥と左を向くまで上面を回そう。
The lower layers are out of place|Mae’r haenau isaf wedi symud|Se han deshecho las capas inferiores|下面两层被打乱了|下の段が崩れたよ
Undo until they’re whole again, then try from there.|Dad-wna’r troadau nes eu bod yn gyflawn eto, yna rho gynnig arall arni.|Deshaz giros hasta recuperarlas y vuelve a intentarlo desde ahí.|撤销到它们恢复完整，再从那里重试。|そろうまで戻して、そこからやり直そう。
A yellow cross on top. Don’t worry about the corners.|Croes felen ar y brig. Paid â phoeni am y corneli.|Una cruz amarilla arriba. No te preocupes por las esquinas.|顶面拼出黄色十字，不用管角块。|上面に黄クロス。コーナーは気にしなくていいよ。
We’ll do one sequence.|Gwnawn ni un dilyniant.|Haremos una secuencia.|我们做一组公式。|手順を1つやろう。
We’ll do one sequence, twice.|Gwnawn ni’r un dilyniant ddwywaith.|Haremos la misma secuencia dos veces.|同一组公式做两次。|同じ手順を2回やろう。
We’ll do one sequence, three times.|Gwnawn ni’r un dilyniant dair gwaith.|Haremos la misma secuencia tres veces.|同一组公式做三次。|同じ手順を3回やろう。
We’ll do one sequence at a time.|Gwnawn ni un dilyniant ar y tro.|Haremos una secuencia cada vez.|我们一次做一组公式。|手順を1つずつやろう。
It only needs lining up.|Dim ond ei alinio sydd angen ei wneud.|Solo hay que alinearlo.|只需要对齐。|あとはそろえるだけ。
That’s Sune: seven moves, starting and ending with the right side.|Dyna Sune. Saith symudiad sy’n dechrau ac yn gorffen ar yr ochr dde.|Eso es Sune. Siete movimientos que empiezan y terminan en la cara derecha.|这就是 Sune。共七步，第一步和最后一步都转右面。|これがSune。右面で始まり、右面で終わる7手だよ。
The same seven moves. U2 just means U twice.|Yr un saith symudiad. Dim ond U ddwywaith yw U2.|Los mismos siete movimientos. U2 significa hacer U dos veces.|还是这七步。U2 就是做两次 U。|同じ7手だよ。U2はUを2回という意味だよ。
Six Sunes, and the cube is solved again, just like Righty.|Chwe Sune ac mae’r ciwb wedi’i ddatrys eto, yn union fel gyda Righty.|Con seis Sune el cubo vuelve a estar resuelto, igual que con Righty.|和 Righty 一样，做六次 Sune 就会回到还原状态。|Rightyと同じく、Suneを6回でまた完成状態に戻るよ。
Do a Sune|Gwna Sune|Haz un Sune|做一次 Sune|Suneを1回
Do two Sunes|Gwna ddau Sune|Haz dos Sune|做两次 Sune|Suneを2回
That’s Sune.|Dyna Sune.|Eso es Sune.|这就是 Sune。|これがSuneだよ。
You know Sune by heart. Next, it matches the yellow edges to their sides.|Rwyt ti’n gwybod Sune ar dy gof. Nesaf, byddi di’n ei ddefnyddio i baru’r ymylon melyn â’u hochrau.|Ya sabes Sune de memoria. Ahora lo usarás para alinear las aristas amarillas con sus caras.|你已经记住 Sune 了。接下来用它把黄色棱块和对应的侧面对齐。|Suneを覚えたね。次はSuneで黄色いエッジをそれぞれの側面に合わせるよ。
Do Sune: R U R′ U R U2 R′. U2 means the top goes round twice.|Gwna Sune: R U R′ U R U2 R′. Mae U2 yn golygu troi’r brig ddwywaith.|Haz Sune: R U R′ U R U2 R′. U2 significa girar la capa superior dos veces.|做 Sune：R U R′ U R U2 R′。U2 表示顶层转两次。|Suneをやろう。R U R′ U R U2 R′。U2は上面を2回回すことだよ。
Sune moves the yellow edges round until they match the sides.|Mae Sune yn symud yr ymylon melyn o gwmpas nes eu bod yn cyfateb i’r ochrau.|Sune mueve las aristas amarillas hasta que coinciden con las caras laterales.|Sune 会移动黄色棱块，让它们和侧面对齐。|Suneで黄色のエッジを移動させ、側面の色に合わせるよ。
Now Lefty|Nawr Lefty|Ahora Lefty|现在做 Lefty|次はLefty
Yellow cross|Croes felen|Cruz amarilla|黄色十字|黄クロス
Closer. Once more|Bron yno. Unwaith eto|Ya casi. Una vez más|快好了，再来一次|あと少し。もう一度
That was Righty. One turn to finish.|Dyna Righty. Un tro i orffen.|Eso fue Righty. Un giro para terminar.|刚才做了 Righty。再转一步就完成了。|今のがRighty。あと1手で完成。
Now the top goes round twice. That’s U2. The first one: U.|Nawr troa’r brig ddwywaith. Dyna U2. Y tro cyntaf: U.|Ahora gira la capa superior dos veces. Eso es U2. Primer giro: U.|现在顶层转两次，也就是 U2。第一次：U。|今度は上面を2回。これがU2。1回目はU。
Now the top goes round twice. That’s U2. The first one.|Nawr troa’r brig ddwywaith. Dyna U2. Dyma’r tro cyntaf.|Ahora gira la capa superior dos veces. Eso es U2. Este es el primer giro.|现在顶层转两次，也就是 U2。这是第一次。|今度は上面を2回。これがU2。これが1回目だよ。
It’s solved again|Mae wedi’i ddatrys eto|Está resuelto otra vez|魔方已恢复原状|また完成した
They’re in the right order already. Turn the top until each one matches its side.|Maen nhw yn y drefn gywir yn barod. Troa’r brig nes bod pob un yn cyfateb i’w hochr.|Ya están en el orden correcto. Gira la capa superior hasta que cada arista coincida con su cara.|顺序已经正确。转动顶层，让每个棱块都与对应的侧面对齐。|並び順はもう合っているよ。各エッジが側面の色と合うまで上面を回そう。
They’ll all match|Bydd pob un yn cyfateb|Van a coincidir los cuatro|四面都能对齐|全部合うよ
Turn the top one turn to the left and all four sides match their centres.|Troa’r brig un tro i’r chwith a bydd y pedair ochr yn cyfateb i’w canolau.|Gira la capa superior una vez a la izquierda y los cuatro lados coincidirán con sus centros.|顶层向左转一次，四个侧面就会和各自的中心块对齐。|上面を左に1回回すと、4面ともセンターの色と合うよ。
Turn the top one turn to the right and all four sides match their centres.|Troa’r brig un tro i’r dde a bydd y pedair ochr yn cyfateb i’w canolau.|Gira la capa superior una vez a la derecha y los cuatro lados coincidirán con sus centros.|顶层向右转一次，四个侧面就会和各自的中心块对齐。|上面を右に1回回すと、4面ともセンターの色と合うよ。
Turn the top halfway round and all four sides match their centres.|Troa’r brig hanner tro a bydd y pedair ochr yn cyfateb i’w canolau.|Da media vuelta a la capa superior y los cuatro lados coincidirán con sus centros.|顶层转半圈，四个侧面就会和各自的中心块对齐。|上面を半回転させると、4面ともセンターの色と合うよ。
Two match, side by side|Mae dwy’n cyfateb, ochr yn ochr|Coinciden dos lados contiguos|相邻两面已对齐|となり合う2面が合っているよ
The yellow cross is out of place|Mae’r groes felen wedi symud|Se ha deshecho la cruz amarilla|黄色十字被打乱了|黄クロスが崩れたよ
Undo until the cross and both lower layers are whole again, then try from there.|Dad-wna’r troadau nes bod y groes a’r ddwy haen isaf yn gyflawn eto, yna rho gynnig arall arni.|Deshaz giros hasta recuperar la cruz y las dos capas inferiores. Vuelve a intentarlo desde ahí.|撤销到十字和下面两层都恢复完整，再从那里重试。|クロスと下の2段がそろうまで戻して、そこからやり直そう。
Now Sune|Nawr Sune|Ahora Sune|现在做 Sune|次はSune
They’re opposite each other|Maen nhw gyferbyn â’i gilydd|Están en lados opuestos|它们在相对的两面|向かい合っているよ
Turn the top until all four sides match their centres.|Troa’r brig nes bod y pedair ochr yn cyfateb i’w canolau.|Gira la capa superior hasta que los cuatro lados coincidan con sus centros.|转动顶层，让四个侧面都和各自的中心块对齐。|4面ともセンターの色と合うまで上面を回そう。
Turn the whole cube until one is at the back and the other is on the right.|Troa’r ciwb cyfan nes bod un yn y cefn a’r llall ar y dde.|Gira todo el cubo hasta que un lado quede atrás y el otro a la derecha.|转动整个魔方，让一面朝后，另一面朝右。|合っている面が奥と右に来るように、キューブ全体を持ち替えよう。
That was Sune. One turn and all four sides match.|Dyna Sune. Un tro arall a bydd y pedair ochr yn cyfateb.|Eso fue Sune. Un giro más y coincidirán los cuatro lados.|刚才做了 Sune。再转一次，四面就都对齐了。|今のがSune。あと1回回すと4面とも合うよ。
Opposite each other takes two goes. After the first Sune, the two that match are side by side.|Os ydyn nhw gyferbyn â’i gilydd, mae angen dau gynnig. Ar ôl y Sune cyntaf, mae’r ddwy ochr sy’n cyfateb ochr yn ochr.|Si están en lados opuestos, hacen falta dos intentos. Tras el primer Sune, los dos lados que coinciden quedan juntos.|如果它们相对，需要做两次。第一次 Sune 后，对齐的两面会相邻。|向かい合っているときは2回必要だよ。1回目のSuneで、合っている2面がとなり合うよ。
You know Niklas by heart. Next, it takes the yellow corners home.|Rwyt ti’n gwybod Niklas ar dy gof. Nesaf, byddi di’n ei ddefnyddio i roi’r corneli melyn yn eu lle.|Ya sabes Niklas de memoria. Ahora llevará las esquinas amarillas a su sitio.|你已经记住 Niklas 了。接下来用它让黄色角块归位。|Niklasを覚えたね。次はこれで黄色いコーナーを正しい位置へ。
The same eight turns. Right side, then left side, with the top moving in between.|Yr un wyth tro. Yr ochr dde, yna’r ochr chwith, gyda’r brig yn symud rhyngddyn nhw.|Los mismos ocho giros. Primero el lado derecho y luego el izquierdo, girando la capa superior entre los dos.|同样的八步。先右面再左面，中间转动顶层。|同じ8手。右、次に左、その間に上面を回すよ。
The top has slipped round|Mae’r brig wedi troi o’i le|La capa superior se ha desalineado|顶层转偏了|上段がずれたよ
Turn it to the left so the yellow edges match their sides again.|Troa’r brig i’r chwith fel bod yr ymylon melyn yn cyfateb i’w hochrau eto.|Gírala a la izquierda para que las aristas amarillas vuelvan a coincidir con sus caras.|顶层向左转，让黄色棱块重新与侧面对齐。|上面を左に回して、黄色いエッジをもう一度側面の色に合わせよう。
Turn it to the right so the yellow edges match their sides again.|Troa’r brig i’r dde fel bod yr ymylon melyn yn cyfateb i’w hochrau eto.|Gírala a la derecha para que las aristas amarillas vuelvan a coincidir con sus caras.|顶层向右转，让黄色棱块重新与侧面对齐。|上面を右に回して、黄色いエッジをもう一度側面の色に合わせよう。
Turn it halfway round so the yellow edges match their sides again.|Troa’r brig hanner tro fel bod yr ymylon melyn yn cyfateb i’w hochrau eto.|Dale media vuelta para que las aristas amarillas vuelvan a coincidir con sus caras.|顶层转半圈，让黄色棱块重新与侧面对齐。|上面を半回転させて、黄色いエッジをもう一度側面の色に合わせよう。
Turn it until the yellow edges match their sides again.|Troa’r brig nes bod yr ymylon melyn yn cyfateb i’w hochrau eto.|Gírala hasta que las aristas amarillas vuelvan a coincidir con sus caras.|转动顶层，直到黄色棱块重新与侧面对齐。|黄色いエッジがまた側面の色と合うまで上面を回そう。
The yellow edges are out of place|Mae’r ymylon melyn allan o’u lle|Las aristas amarillas están fuera de sitio|黄色棱块错位了|黄色いエッジの位置がずれたよ
Undo until the edges and both lower layers are whole again, then try from there.|Dad-wna’r troadau nes bod yr ymylon a’r ddwy haen isaf yn ôl yn eu lle, yna rho gynnig arall arni.|Deshaz giros hasta recuperar las aristas y las dos capas inferiores. Vuelve a intentarlo desde ahí.|撤销到棱块和下面两层都恢复原状，再从那里重试。|エッジと下の2段がそろうまで戻して、そこからやり直そう。
None are home yet|Does dim un yn ei lle eto|Ninguna está en su sitio todavía|还没有角块归位|正しい位置にあるものはまだないよ
Bring it to the front right, then do Righty, twice. The rest looks wrong until the end.|Troa’r haen isaf i ddod â hi i’r blaen ar y dde, yna gwna Righty ddwywaith. Bydd y gweddill yn edrych yn anghywir tan y diwedd.|Gira la capa inferior para llevarla delante a la derecha y haz Righty dos veces. El resto parecerá desordenado hasta el final.|转动底层，把它移到右前方，再做两次 Righty。其余部分到最后才会恢复。|下面を回して右手前に持ってきたら、Rightyを2回。ほかが崩れて見えても、最後に戻るよ。
Bring it to the front right, then do Righty, four times. The rest looks wrong until the end.|Troa’r haen isaf i ddod â hi i’r blaen ar y dde, yna gwna Righty bedair gwaith. Bydd y gweddill yn edrych yn anghywir tan y diwedd.|Gira la capa inferior para llevarla delante a la derecha y haz Righty cuatro veces. El resto parecerá desordenado hasta el final.|转动底层，把它移到右前方，再做四次 Righty。其余部分到最后才会恢复。|下面を回して右手前に持ってきたら、Rightyを4回。ほかが崩れて見えても、最後に戻るよ。
The whole cube has turned|Mae’r ciwb cyfan wedi troi|Has girado todo el cubo|整个魔方都转动了|キューブ全体が回ったよ
All the twisting happens from one side, so turn the cube back to the left.|Rhaid troelli pob cornel o’r un ochr, felly troa’r ciwb cyfan yn ôl i’r chwith.|Todas las esquinas se orientan desde el mismo lado. Gira todo el cubo a la izquierda para volver a la posición anterior.|扭转角块时要始终保持同一面朝前。把整个魔方向左转回去。|コーナーの向きは同じ面を手前にして直すよ。キューブ全体を左に回して戻そう。
All the twisting happens from one side, so turn the cube back to the right.|Rhaid troelli pob cornel o’r un ochr, felly troa’r ciwb cyfan yn ôl i’r dde.|Todas las esquinas se orientan desde el mismo lado. Gira todo el cubo a la derecha para volver a la posición anterior.|扭转角块时要始终保持同一面朝前。把整个魔方向右转回去。|コーナーの向きは同じ面を手前にして直すよ。キューブ全体を右に回して戻そう。
All the twisting happens from one side, so turn the cube back halfway round.|Rhaid troelli pob cornel o’r un ochr, felly troa’r ciwb cyfan hanner tro yn ôl.|Todas las esquinas se orientan desde el mismo lado. Da media vuelta al cubo entero para recuperar la posición anterior.|扭转角块时要始终保持同一面朝前。把整个魔方转半圈转回去。|コーナーの向きは同じ面を手前にして直すよ。キューブ全体を半回転させて戻そう。
All the twisting happens from one side, so turn the cube back the way it was.|Rhaid troelli pob cornel o’r un ochr, felly dalia’r ciwb fel yr oedd o’r blaen.|Todas las esquinas se orientan desde el mismo lado. Vuelve a sujetar el cubo como antes.|扭转角块时要始终保持同一面朝前。把整个魔方转回原来的方向。|コーナーの向きは同じ面を手前にして直すよ。元の持ち方に戻そう。
Something’s out of place|Mae rhywbeth allan o’i le|Hay algo fuera de sitio|有块错位了|どこかがずれたよ
Undo one turn at a time until this message goes, then carry on.|Dad-wna un tro ar y tro nes bod y neges hon yn diflannu, yna dal ati.|Deshaz los giros de uno en uno hasta que desaparezca este mensaje y sigue.|逐步撤销，直到这条提示消失，再继续。|この表示が消えるまで1手ずつ戻してから続けよう。
Twist this corner|Troella’r gornel hon|Orienta esta esquina|调整这个角块的朝向|このコーナーの向きを直そう
Turn the bottom until you’ve lined everything up.|Troa’r gwaelod nes bod popeth wedi’i alinio.|Gira la capa inferior hasta que todo quede alineado.|转动底层，直到全部对齐。|全部そろうまで下面を回そう。
cube|ciwb|cubo|魔方|キューブ
You solved your cube!|Rwyt ti wedi datrys dy giwb!|¡Has resuelto tu cubo!|你还原了自己的魔方！|自分のキューブをそろえたね！
Every turn was yours. Mix it up and try again, and see how much you remember.|Gwnest ti bob tro dy hun. Cymysga’r ciwb a rho gynnig arall arni i weld faint rwyt ti’n ei gofio.|Has hecho tú cada giro. Mézclalo e inténtalo de nuevo para ver cuánto recuerdas.|每一步都是你亲手完成的。打乱后再试一次，看看你记住了多少。|どの手も自分で回せたね。崩してもう一度挑戦して、どれくらい覚えているか確かめよう。
A real one, in your own hands. Mix it up and do it again. It gets easier every time.|Ciwb go iawn yn dy ddwylo dy hun. Cymysga fe a gwna hynny eto. Mae’n mynd yn haws bob tro.|Un cubo de verdad, en tus manos. Mézclalo y repite. Cada vez te resultará más fácil.|你亲手还原了一个真正的魔方。打乱后再来一次，每次都会更轻松。|本物のキューブを自分の手でそろえたね。崩してもう一度やってみよう。やるたびに楽になるよ。
Daisy, cross, corners, middle, yellow cross, edges, corners home, and now the twist. That’s every step, and you know them all.|Llygad y dydd, y groes, y corneli, yr haen ganol, y groes felen, yr ymylon, rhoi’r corneli yn eu lle ac yn awr eu troelli. Dyna bob cam, ac rwyt ti’n eu gwybod i gyd.|Margarita, cruz, esquinas, capa central, cruz amarilla, aristas, colocar las esquinas y ahora orientarlas. ¡Ya conoces todos los pasos!|小花、白色十字、白色角块、中层、黄色十字、对齐棱块、角块归位，最后调整角块朝向。所有步骤你都学会了！|デイジー、白クロス、白コーナー、中段、黄クロス、エッジの色合わせ、コーナーの位置合わせ、そして最後の向き合わせ。全部の手順を覚えたね！
Now solve a real one|Nawr datrysa giwb go iawn|Ahora resuelve un cubo real|现在试试真实的魔方|次は本物のキューブをそろえよう
From memory|O’r cof|De memoria|凭记忆|おぼえた
Remembered|Wedi’i gofio|Recordado|已记牢|しっかりおぼえた
Turn|Troi|Girar|转动|まわす
Turn the cube|Troi’r ciwb|Girar el cubo|转动魔方|キューブをまわす
Turn the whole cube to the left|Troi’r ciwb cyfan i’r chwith|Girar todo el cubo a la izquierda|把整个魔方向左转|キューブ全体を左へまわす
Turn the whole cube to the right|Troi’r ciwb cyfan i’r dde|Girar todo el cubo a la derecha|把整个魔方向右转|キューブ全体を右へまわす
Another one|Un arall|Otro|再来一个|もう1つ
I don’t know how|Wn i ddim sut|No sé hacerlo|我不会|やり方がわからない
I can on my own cube|Galla i ar fy nghiwb fy hun|Sé hacerlo en mi cubo|我用自己的魔方能做到|自分のキューブならできる
Corners home|Corneli yn eu lle|Esquinas en su sitio|角块归位|コーナーを正しい場所へ
Match the edges|Cyfateb yr ymylon|Emparejar las aristas|对齐棱块|エッジを合わせる
Twist the corners|Troi’r corneli yn eu lle|Orientar las esquinas|翻转角块|コーナーの向きをそろえる
Solved|Wedi’i ddatrys|Resuelto|已还原|完成
Solved!|Wedi’i ddatrys!|¡Resuelto!|已还原！|完成！
Home|Yn ei lle|En su sitio|归位|正しい場所
I agree|Rwy’n cytuno|Estoy de acuerdo|我同意|賛成
You agree|Rwyt ti’n cytuno|Estás de acuerdo|你已同意|賛成した
Puzzle|Pos|Puzle|魔方类型|パズル
tomorrow|yfory|mañana|明天|明日
white|gwyn|blanco|白色|白
yellow|melyn|amarillo|黄色|黄
green|gwyrdd|verde|绿色|緑
blue|glas|azul|蓝色|青
red|coch|rojo|红色|赤
orange|oren|naranja|橙色|オレンジ
No back turns.|Dim troadau ar yr wyneb cefn.|Sin giros de la cara trasera.|不转动后面。|背面の回転なし。
Your cube|Dy giwb|Tu cubo|你的魔方|きみのキューブ
Try again|Rho gynnig arall arni|Intentarlo de nuevo|重试|もう一度
Back|Yn ôl|Atrás|返回|戻る
Line up the top|Troi’r brig i’w le|Alinear la cara superior|对齐顶层|上の段をそろえる
Turn the right side up.|Troa’r ochr dde i fyny.|Gira la cara derecha hacia arriba.|把右面向上转。|右の面を上へ回そう。
Turn the right side down.|Troa’r ochr dde i lawr.|Gira la cara derecha hacia abajo.|把右面向下转。|右の面を下へ回そう。
Turn the left side up.|Troa’r ochr chwith i fyny.|Gira la cara izquierda hacia arriba.|把左面向上转。|左の面を上へ回そう。
Turn the left side down.|Troa’r ochr chwith i lawr.|Gira la cara izquierda hacia abajo.|把左面向下转。|左の面を下へ回そう。
Turn the top to the left.|Troa’r brig i’r chwith.|Gira la cara superior a la izquierda.|把顶面向左转。|上の面を左へ回そう。
Turn the top to the right.|Troa’r brig i’r dde.|Gira la cara superior a la derecha.|把顶面向右转。|上の面を右へ回そう。
Turn the front to the right.|Troa’r blaen i’r dde.|Gira la cara frontal a la derecha.|把前面向右转。|手前の面を右へ回そう。
Turn the front to the left.|Troa’r blaen i’r chwith.|Gira la cara frontal a la izquierda.|把前面向左转。|手前の面を左へ回そう。
Turn the bottom to the right.|Troa’r gwaelod i’r dde.|Gira la cara inferior a la derecha.|把底面向右转。|下の面を右へ回そう。
Turn the bottom to the left.|Troa’r gwaelod i’r chwith.|Gira la cara inferior a la izquierda.|把底面向左转。|下の面を左へ回そう。
Turn the back to the left.|Troa’r cefn i’r chwith.|Gira la cara trasera a la izquierda.|把后面向左转。|奥の面を左へ回そう。
Turn the back to the right.|Troa’r cefn i’r dde.|Gira la cara trasera a la derecha.|把后面向右转。|奥の面を右へ回そう。
That’s two petals|Dyna ddau betal|Ya tienes dos pétalos|已完成两片花瓣|花びらが2枚できた
That’s three petals|Dyna dri phetal|Ya tienes tres pétalos|已完成三片花瓣|花びらが3枚できた
No prompts.|Dim awgrymiadau.|Sin indicaciones.|没有提示。|案内なし。
No prompts this time.|Dim awgrymiadau y tro hwn.|Esta vez sin indicaciones.|这次没有提示。|今回は案内なし。
Make room, then bring the white up.|Gwna le, yna tyrd â’r gwyn i’r brig.|Haz sitio y luego sube el blanco.|先腾出位置，再将白色转到顶部。|場所を空けてから、白を上に持ってこよう。
Make room, then turn the front twice to bring the white up.|Gwna le, yna troa’r blaen ddwywaith i ddod â’r gwyn i’r brig.|Haz sitio y luego gira la cara frontal dos veces para subir el blanco.|先腾出位置，再将前面转两次，把白色转到顶部。|場所を空けてから、手前の面を2回回して白を上に持ってこよう。
Move it to the side, then bring the white up.|Symuda fe i’r ochr, yna tyrd â’r gwyn i’r brig.|Muévelo hacia un lado y luego sube el blanco.|先移到侧面，再将白色转到顶部。|横に回してから、白を上に持ってこよう。
Move it to the side, make room, then bring the white up.|Symuda fe i’r ochr, gwna le, yna tyrd â’r gwyn i’r brig.|Muévelo hacia un lado, haz sitio y luego sube el blanco.|先移到侧面，腾出位置，再将白色转到顶部。|横に回し、場所を空けてから、白を上に持ってこよう。
Make room, move it to the side, then bring the white up.|Gwna le, symuda fe i’r ochr, yna tyrd â’r gwyn i’r brig.|Haz sitio, muévelo hacia un lado y luego sube el blanco.|先腾出位置，移到侧面，再将白色转到顶部。|場所を空け、横に回してから、白を上に持ってこよう。
Make room, move it to the side, make room, then bring the white up.|Gwna le, symuda fe i’r ochr, gwna le eto, yna tyrd â’r gwyn i’r brig.|Haz sitio, muévelo hacia un lado, haz sitio otra vez y luego sube el blanco.|先腾出位置，移到侧面，再腾出位置，然后将白色转到顶部。|場所を空け、横に回し、もう一度場所を空けてから、白を上に持ってこよう。
once|unwaith|una vez|一次|1回
twice|ddwywaith|dos veces|两次|2回
three times|dair gwaith|tres veces|三次|3回
four times|bedair gwaith|cuatro veces|四次|4回
five times|bum gwaith|cinco veces|五次|5回
six times|chwe gwaith|seis veces|六次|6回
this corner|y gornel hon|esta esquina|这个角块|このコーナー
this edge|yr ymyl hon|esta arista|这个棱块|このエッジ
What Righty is for|I beth mae Righty|Para qué sirve Righty|Righty 的用途|Rightyは何に使う？
What Lefty is for|I beth mae Lefty|Para qué sirve Lefty|Lefty 的用途|Leftyは何に使う？
Make the white cross|Gwna’r groes wen|Haz la cruz blanca|拼出白色十字|白クロスを作ろう
to the left|i’r chwith|a la izquierda|向左转|左へ
to the right|i’r dde|a la derecha|向右转|右へ
The corner is here|Mae’r gornel yma|La esquina está aquí|角块在这里|コーナーはここ
The edge is here|Mae’r ymyl yma|La arista está aquí|棱块在这里|エッジはここ
Its gap is here|Mae ei bwlch yma|Su hueco está aquí|它的空位在这里|入る場所はここ
They’re both here|Mae’r ddau yma|Los dos están aquí|两个都在这里|どちらもここにあるよ
This is the left side|Dyma’r ochr chwith|Este es el lado izquierdo|这是左面|これが左の面
This is the back|Dyma’r cefn|Esta es la parte trasera|这是后面|これが奥の面
Hint|Awgrym|Pista|提示|ヒント
Next|Nesaf|Siguiente|下一步|次へ
Finish|Gorffen|Terminar|完成|おしまい
Try another|Rho gynnig ar un arall|Prueba con otro|再试一个|別のに挑戦
They match|Maen nhw’n cyfateb|Coinciden|颜色一致|色が合ったよ
opposite way: left|y ffordd arall: i’r chwith|al lado contrario: izquierda|反方向：左|反対向き：左
opposite way: right|y ffordd arall: i’r dde|al lado contrario: derecha|反方向：右|反対向き：右
I made the cross|Fe wnes i’r groes|He hecho la cruz|我拼出了十字|クロスができた
I made a daisy|Fe wnes i lygad y dydd|He hecho una margarita|我拼出了小花|デイジーができた
The white layer is done|Mae’r haen wen wedi’i gorffen|La capa blanca está terminada|白色层完成了|白い段ができた
Two layers done|Dwy haen wedi’u gwneud|Dos capas hechas|两层完成|2段できた
I made the yellow cross|Fe wnes i’r groes felen|He hecho la cruz amarilla|我拼出了黄色十字|黄クロスができた
Sune, then one turn of the top. All four sides match.|Sune, yna un tro o’r brig. Mae’r pedair ochr yn cyfateb.|Sune y después un giro de la capa superior. Los cuatro lados coinciden.|做 Sune，再转一次顶层。四个侧面都一致了。|Suneをして、上面を1回。4つの面が全部合ったね。
Turn the top until two sides match, then look where they are.|Troa’r brig nes bod dwy ochr yn cyfateb, yna edrycha ble maen nhw.|Gira la capa superior hasta que coincidan dos lados y mira dónde están.|转动顶层，直到两个侧面一致，再看它们在哪里。|2つの面が合うまで上面を回して、どこにあるか見よう。
One at the back and one on the right. Then Sune.|Un yn y cefn ac un ar y dde. Yna Sune.|Uno atrás y otro a la derecha. Luego Sune.|一个在后面，一个在右边。然后做 Sune。|1つは奥、1つは右に。それからSune。
Match all four sides|Cyfateb y pedair ochr|Haz coincidir los cuatro lados|让四个侧面都一致|4つの面を全部合わせよう
All four sides match.|Mae’r pedair ochr yn cyfateb.|Los cuatro lados coinciden.|四个侧面都一致了。|4つの面が全部合ったよ。
You matched the yellow edges with no help. Only the yellow corners are left. Next, a pattern called Niklas that moves them.|Fe wnest ti gyfateb yr ymylon melyn heb gymorth. Dim ond y corneli melyn sydd ar ôl. Nesaf, patrwm o’r enw Niklas sy’n eu symud.|Hiciste coincidir las aristas amarillas sin ayuda. Solo quedan las esquinas amarillas. Ahora, una secuencia llamada Niklas que las mueve.|你独立对齐了黄色棱块。只剩黄色角块了。接下来是移动它们的公式 Niklas。|助けなしで黄色いエッジを合わせたね。残りは黄色いコーナーだけ。次はそれを動かす手順、Niklas。
Sune, once or twice.|Sune, unwaith neu ddwywaith.|Sune, una o dos veces.|Sune，一次或两次。|Suneを1回か2回。
Make the yellow cross first, with the two lower layers finished.|Gwna’r groes felen yn gyntaf, gyda’r ddwy haen isaf wedi’u gorffen.|Haz primero la cruz amarilla, con las dos capas inferiores terminadas.|先完成下面两层，再拼出黄色十字。|下の2段を完成させて、先に黄クロスを作ろう。
Turn the top until two sides of the cross match their centres. If all four match, you’re done.|Troa’r brig nes bod dwy ochr o’r groes yn cyfateb i’w canolau. Os yw’r pedair yn cyfateb, rwyt ti wedi gorffen.|Gira la capa superior hasta que dos lados de la cruz coincidan con sus centros. Si coinciden los cuatro, ya está.|转动顶层，直到十字的两个侧面与中心块一致。如果四个都一致，就完成了。|クロスの2つの面がセンターと合うまで上面を回そう。4つとも合えば終わりだよ。
If the two are next to each other, hold the cube with one at the back and one on the right. Do Sune, then turn the top once to the left.|Os yw’r ddwy wrth ymyl ei gilydd, dalia’r ciwb gydag un yn y cefn ac un ar y dde. Gwna Sune, yna troa’r brig unwaith i’r chwith.|Si los dos están juntos, sujeta el cubo con uno atrás y otro a la derecha. Haz Sune y gira la capa superior una vez a la izquierda.|如果两个相邻，握住魔方，让一个在后面，一个在右边。做 Sune，再将顶层向左转一次。|2つがとなり合っていたら、1つを奥、1つを右にして持とう。Suneをして、上面を左に1回回そう。
If they’re opposite each other, do Sune from any side, then start again from step 2.|Os ydyn nhw gyferbyn â’i gilydd, gwna Sune o unrhyw ochr, yna dechreua eto o gam 2.|Si están enfrentados, haz Sune desde cualquier lado y vuelve a empezar en el paso 2.|如果它们相对，从任意一侧做 Sune，再从第 2 步重新开始。|向かい合っていたら、どの面からでもSuneをして、ステップ2からやり直そう。
Every side of the yellow cross should match the centre below it.|Dylai pob ochr o’r groes felen gyfateb i’r canol oddi tani.|Cada lado de la cruz amarilla debe coincidir con el centro de debajo.|黄色十字的每个侧面都应与下方的中心块一致。|黄クロスの横の色が、全部その下のセンターと合っているはずだよ。
All four match|Mae’r pedair yn cyfateb|Coinciden los cuatro|四个都一致|4つとも合った
That’s Niklas: eight turns, with your hands taking it in turns.|Dyna Niklas: wyth tro, gyda dy ddwylo’n cymryd eu tro.|Eso es Niklas: ocho giros en los que tus manos se turnan.|这就是 Niklas：八步，两只手交替完成。|これがNiklas：両手を交互に使う8手だよ。
Three Niklases, and the cube is solved again.|Tri Niklas, ac mae’r ciwb wedi’i ddatrys eto.|Tres Niklas y el cubo vuelve a estar resuelto.|做三次 Niklas，魔方就恢复原状。|Niklasを3回でキューブは元の完成状態に。
Do a Niklas|Gwna Niklas|Haz un Niklas|做一次 Niklas|Niklasを1回
Do two Niklases|Gwna ddau Niklas|Haz dos Niklas|做两次 Niklas|Niklasを2回
That’s Niklas.|Dyna Niklas.|Eso es Niklas.|这就是 Niklas。|これがNiklasだよ。
Do Niklas: U R U′ L′ U R′ U′ L.|Gwna Niklas: U R U′ L′ U R′ U′ L.|Haz Niklas: U R U′ L′ U R′ U′ L.|做 Niklas：U R U′ L′ U R′ U′ L。|Niklasをしよう：U R U′ L′ U R′ U′ L。
Do it three times altogether.|Gwna hynny dair gwaith i gyd.|Hazlo tres veces en total.|一共做三次。|全部で3回やろう。
One Niklas, and all four corners are home.|Un Niklas, ac mae’r pedair cornel yn eu lle.|Un Niklas y las cuatro esquinas están en su sitio.|一次 Niklas，四个角块都归位了。|Niklas1回で、4つのコーナーが全部正しい位置に。
Find the one that’s home, bring it to the front right, then do Niklas.|Chwilia am yr un sydd yn ei lle, tyrd â hi i’r blaen ar y dde, yna gwna Niklas.|Busca la que está en su sitio, ponla delante a la derecha y haz Niklas.|找到已归位的那个，把它转到前右方，然后做 Niklas。|正しい位置にあるものを探して手前右に持ってきて、Niklasをしよう。
Sometimes it takes two. Keep the same corner at the front right for both.|Weithiau mae angen dau. Cadwa’r un gornel ar y blaen ar y dde ar gyfer y ddau.|A veces hacen falta dos. Mantén la misma esquina delante a la derecha en ambos.|有时需要两次。两次都让同一个角块留在前右方。|2回必要なこともあるよ。2回とも同じコーナーを手前右にしておこう。
With none home, one Niklas from any side brings one home. Then look again.|Os nad oes un yn ei lle, mae un Niklas o unrhyw ochr yn dod ag un i’w lle. Yna edrycha eto.|Si no hay ninguna en su sitio, un Niklas desde cualquier lado coloca una. Luego mira otra vez.|如果没有一个归位，从任意一侧做一次 Niklas 就会有一个归位。然后再看。|どれも合っていなければ、どの面からでもNiklasを1回すると1つ合うよ。それからもう一度見よう。
Move the corners home|Symud y corneli adref|Lleva las esquinas a su sitio|让角块归位|コーナーを正しい位置へ
All four corners are home.|Mae’r pedair cornel yn eu lle.|Las cuatro esquinas están en su sitio.|四个角块都归位了。|4つのコーナーが全部正しい位置に来たよ。
You put all four corners home with no help. One more lesson and you can solve the whole cube.|Fe roddaist ti’r pedair cornel yn eu lle heb gymorth. Un wers arall a byddi di’n gallu datrys y ciwb cyfan.|Pusiste las cuatro esquinas en su sitio sin ayuda. Una lección más y sabrás resolver todo el cubo.|你独立让四个角块归位了。再学一课，你就能还原整个魔方。|助けなしで4つのコーナーを正しい位置に入れたね。あと1レッスンでキューブ全部を解けるよ。
Niklas, up to three times.|Niklas, hyd at dair gwaith.|Niklas, hasta tres veces.|Niklas，最多三次。|Niklasを、多くて3回。
Match the yellow edges first.|Cyfateb yr ymylon melyn yn gyntaf.|Haz coincidir primero las aristas amarillas.|先对齐黄色棱块。|先に黄色いエッジを合わせよう。
Look for a yellow corner that’s home: its three colours match the sides around it, even if it’s twisted.|Chwilia am gornel felen sydd yn ei lle: mae ei thri lliw’n cyfateb i’r ochrau o’i chwmpas, hyd yn oed os yw wedi troelli.|Busca una esquina amarilla que esté en su sitio: sus tres colores coinciden con las caras de alrededor, aunque esté girada.|找一个已归位的黄色角块：它的三种颜色与周围的面一致，即使扭转了也算。|正しい位置にある黄色いコーナーを探そう。ねじれていても、3つの色がまわりの面と同じなら大丈夫。
Hold that one at the front right and do Niklas, once or twice.|Dalia honno ar y blaen ar y dde a gwna Niklas, unwaith neu ddwywaith.|Sujétala delante a la derecha y haz Niklas una o dos veces.|把它放在前右方，做一次或两次 Niklas。|それを手前右にして、Niklasを1回か2回しよう。
If none are home, do Niklas from any side first. Then one will be.|Os nad oes un yn ei lle, gwna Niklas o unrhyw ochr yn gyntaf. Yna bydd un yn ei lle.|Si no hay ninguna en su sitio, haz primero Niklas desde cualquier lado. Entonces habrá una.|如果没有一个归位，先从任意一侧做 Niklas。之后就会有一个。|どれも合っていなければ、先にどの面からでもNiklasをしよう。1つ合うようになるよ。
Every yellow corner should sit between its own colours. Twisted is fine.|Dylai pob cornel felen fod rhwng ei lliwiau ei hun. Mae’n iawn os ydyn nhw wedi troelli.|Cada esquina amarilla debe quedar entre sus propios colores. Da igual si está girada.|每个黄色角块都应位于自己的颜色之间。扭转了也没关系。|黄色いコーナーが、それぞれの色の間に入っているはずだよ。ねじれていても大丈夫。
All four are home|Mae’r pedair yn eu lle|Las cuatro están en su sitio|四个都归位了|4つとも正しい位置に来た
Two Rightys, and yellow is underneath.|Dau Righty, ac mae’r melyn oddi tano.|Dos Rightys y el amarillo queda debajo.|两次 Righty，黄色就朝下了。|Rightyを2回で、黄色が下に来たよ。
Four Rightys when yellow faces the front.|Pedwar Righty pan fydd y melyn yn wynebu’r blaen.|Cuatro Rightys cuando el amarillo mira al frente.|黄色朝前时，做四次 Righty。|黄色が手前を向いていたら、Rightyを4回。
You solved it! The mess always sorts itself out on the last corner.|Fe wnest ti ei ddatrys! Mae’r llanast bob amser yn datrys ei hun ar y gornel olaf.|¡Lo resolviste! El lío siempre se arregla solo en la última esquina.|你还原了它！混乱总会在最后一个角块时自动恢复。|解けたね！ぐちゃぐちゃに見えても、最後のコーナーで必ず元に戻るよ。
The cube is solved!|Mae’r ciwb wedi’i ddatrys!|¡El cubo está resuelto!|魔方还原了！|キューブが完成！
The last step, then it’s solved.|Y cam olaf, yna mae wedi’i ddatrys.|El último paso y estará resuelto.|最后一步，然后就还原了。|最後のステップ。これで完成だよ。
With all four yellow corners home, turn the cube over so yellow is underneath.|Gyda’r pedair cornel felen yn eu lle, troa’r ciwb drosodd fel bod melyn oddi tano.|Con las cuatro esquinas amarillas en su sitio, dale la vuelta al cubo para que el amarillo quede debajo.|四个黄色角块都归位后，把魔方翻过来，让黄色朝下。|黄色いコーナーが4つとも正しい位置に来たら、ひっくり返して黄色を下にしよう。
Hold a twisted corner at the bottom front right and do Righty twice. If yellow isn’t underneath yet, do it twice more.|Dalia gornel sydd wedi troelli ar y gwaelod, ar y blaen ar y dde, a gwna Righty ddwywaith. Os nad yw’r melyn oddi tano eto, gwna hynny ddwywaith eto.|Sujeta una esquina girada abajo, delante a la derecha, y haz Righty dos veces. Si el amarillo aún no está debajo, hazlo dos veces más.|把一个扭转的角块放在底部前右方，做两次 Righty。如果黄色还没朝下，再做两次。|ねじれたコーナーを手前右の下にして、Rightyを2回しよう。まだ黄色が下に来なければ、もう2回。
Turn only the bottom layer to bring the next twisted corner there, and do the same. The rest will look wrecked. Keep going, and don’t turn the whole cube.|Troa’r haen isaf yn unig i ddod â’r gornel nesaf sydd wedi troelli yno, a gwna’r un peth. Bydd y gweddill yn edrych yn llanast. Dal ati, a phaid â throi’r ciwb cyfan.|Gira solo la capa inferior para traer ahí la siguiente esquina girada y haz lo mismo. El resto parecerá un desastre. Sigue, y no gires todo el cubo.|只转动底层，把下一个扭转的角块转到那里，照样做。其余部分看起来会很乱。继续做，不要转动整个魔方。|下の段だけを回して次のねじれたコーナーをそこへ持ってきて、同じようにしよう。ほかはくずれて見えるけれど、そのまま続けて。キューブ全体は回さないでね。
After the last corner, turn the bottom layer until everything lines up.|Ar ôl y gornel olaf, troa’r haen isaf nes bod popeth yn ei le.|Tras la última esquina, gira la capa inferior hasta que todo encaje.|完成最后一个角块后，转动底层，直到全部对齐。|最後のコーナーが終わったら、全部そろうまで下の段を回そう。
If one corner is twisted and everything else is solved, first check that yellow really is underneath the other three. If it is, your cube has been knocked or put together wrongly, and no turns can fix that. Don’t force it. Some cubes can be taken apart and put back properly, so see what the maker says.|Os yw un gornel wedi troelli a phopeth arall wedi’i ddatrys, gwiria’n gyntaf fod y melyn wir oddi tano ar y tair arall. Os ydyw, mae dy giwb wedi cael ergyd neu wedi’i roi at ei gilydd yn anghywir, ac all dim troadau drwsio hynny. Paid â’i orfodi. Gellir tynnu rhai ciwbiau’n ddarnau a’u rhoi’n ôl yn iawn, felly gwela beth mae’r gwneuthurwr yn ei ddweud.|Si una esquina está girada y todo lo demás está resuelto, comprueba primero que el amarillo esté de verdad debajo en las otras tres. Si es así, tu cubo se ha golpeado o se montó mal, y ningún giro puede arreglarlo. No lo fuerces. Algunos cubos se pueden desmontar y volver a montar bien, así que mira lo que dice el fabricante.|如果只有一个角块扭转而其他都已还原，先确认另外三个的黄色确实朝下。如果是，说明魔方被撞过或装错了，任何转动都无法修复。不要硬掰。有些魔方可以拆开重新装好，请查看制造商的说明。|コーナーが1つだけねじれて、ほかが全部そろっているなら、まず残り3つの黄色が本当に下を向いているか確かめよう。そうなら、ぶつけたか組み立てまちがいで、回しても直せないよ。無理に回さないでね。分解して正しく組み直せるキューブもあるので、メーカーの説明を見てね。
I solved my cube!|Dw i wedi datrys fy nghiwb!|¡He resuelto mi cubo!|我还原了我的魔方！|自分のキューブを完成させた！
Each yellow corner in its own place, even if it’s twisted.|Pob cornel felen yn ei lle ei hun, hyd yn oed os yw wedi troelli.|Cada esquina amarilla en su sitio, aunque esté girada.|每个黄色角块都在自己的位置，即使扭转了。|ねじれていても、黄色いコーナーがそれぞれ正しい位置に。
The yellow cross matches the sides, all the way round.|Mae’r groes felen yn cyfateb i’r ochrau, yr holl ffordd o gwmpas.|La cruz amarilla coincide con los lados, todo alrededor.|黄色十字与四周的侧面都一致。|黄クロスが、ぐるっと全部横の色と合っている形。
A solved cube.|Ciwb wedi’i ddatrys.|Un cubo resuelto.|还原的魔方。|完成したキューブ。
We’ll twist one corner at a time.|Byddwn ni’n troelli un gornel ar y tro.|Giraremos una esquina cada vez.|我们每次扭转一个角块。|コーナーを1つずつひねっていこう。
Bring the corners home|Tyrd â’r corneli adref|Lleva las esquinas a su sitio|让角块归位|コーナーを正しい位置へ
Bring the next one round|Tyrd â’r un nesaf yma|Trae la siguiente|把下一个转过来|次のものを持ってこよう
Do Niklas from any side, and one will be.|Gwna Niklas o unrhyw ochr, a bydd un yn ei lle.|Haz Niklas desde cualquier lado y habrá una.|从任意一侧做 Niklas，就会有一个归位。|どの面からでもNiklasをすると、1つ合うよ。
Do Sune from here. After that, two that are side by side will match.|Gwna Sune o’r fan hon. Wedyn bydd dwy ochr yn ochr yn cyfateb.|Haz Sune desde aquí. Después coincidirán dos que están juntos.|从这里做 Sune。之后会有相邻的两个一致。|ここからSuneをしよう。そのあと、となり合う2つが合うよ。
Find the one that’s home|Chwilia am yr un sydd yn ei lle|Busca la que está en su sitio|找到已归位的那个|正しい位置にあるものを探そう
Find two that match|Chwilia am ddwy sy’n cyfateb|Busca dos que coincidan|找到一致的两个|合っている2つを探そう
It belongs on the left, and the top is out of the way.|Mae’n perthyn ar y chwith, ac mae’r brig o’r ffordd.|Va a la izquierda y la capa superior ya no estorba.|它属于左边，顶层已经让开了。|左に入るよ。上面はもうよけてあるね。
It belongs on the right, and the top is out of the way.|Mae’n perthyn ar y dde, ac mae’r brig o’r ffordd.|Va a la derecha y la capa superior ya no estorba.|它属于右边，顶层已经让开了。|右に入るよ。上面はもうよけてあるね。
It looks a mess: that’s normal. Turn just the bottom, halfway round.|Mae’n edrych yn llanast: mae hynny’n normal. Troa’r gwaelod yn unig, hanner tro.|Parece un lío: es normal. Gira solo la capa inferior, media vuelta.|看起来很乱：这很正常。只转底层，转半圈。|くずれて見えるけれど、それで普通だよ。下の段だけを半回転しよう。
It looks a mess: that’s normal. Turn just the bottom, to the left.|Mae’n edrych yn llanast: mae hynny’n normal. Troa’r gwaelod yn unig, i’r chwith.|Parece un lío: es normal. Gira solo la capa inferior, a la izquierda.|看起来很乱：这很正常。只转底层，向左转。|くずれて見えるけれど、それで普通だよ。下の段だけを左へ回そう。
It looks a mess: that’s normal. Turn just the bottom, to the right.|Mae’n edrych yn llanast: mae hynny’n normal. Troa’r gwaelod yn unig, i’r dde.|Parece un lío: es normal. Gira solo la capa inferior, a la derecha.|看起来很乱：这很正常。只转底层，向右转。|くずれて見えるけれど、それで普通だよ。下の段だけを右へ回そう。
It looks a mess: that’s normal. Turn just the bottom, until the next twisted corner is at the front right.|Mae’n edrych yn llanast: mae hynny’n normal. Troa’r gwaelod yn unig, nes bod y gornel nesaf sydd wedi troelli ar y blaen ar y dde.|Parece un lío: es normal. Gira solo la capa inferior hasta que la siguiente esquina girada quede delante a la derecha.|看起来很乱：这很正常。只转底层，直到下一个扭转的角块在前右方。|くずれて見えるけれど、それで普通だよ。次のねじれたコーナーが手前右に来るまで、下の段だけを回そう。
Its three colours match the sides around it, even if it’s twisted.|Mae ei thri lliw’n cyfateb i’r ochrau o’i chwmpas, hyd yn oed os yw wedi troelli.|Sus tres colores coinciden con las caras de alrededor, aunque esté girada.|它的三种颜色与周围的面一致，即使扭转了。|ねじれていても、3つの色がまわりの面と同じだよ。
Turn the whole cube halfway round so it’s at the front right.|Troa’r ciwb cyfan hanner tro fel ei bod ar y blaen ar y dde.|Gira todo el cubo media vuelta para que quede delante a la derecha.|把整个魔方转半圈，让它在前右方。|キューブ全体を半回転して、手前右に持ってこよう。
Turn the whole cube to the left so it’s at the front right.|Troa’r ciwb cyfan i’r chwith fel ei bod ar y blaen ar y dde.|Gira todo el cubo a la izquierda para que quede delante a la derecha.|把整个魔方向左转，让它在前右方。|キューブ全体を左へ回して、手前右に持ってこよう。
Turn the whole cube to the right so it’s at the front right.|Troa’r ciwb cyfan i’r dde fel ei bod ar y blaen ar y dde.|Gira todo el cubo a la derecha para que quede delante a la derecha.|把整个魔方向右转，让它在前右方。|キューブ全体を右へ回して、手前右に持ってこよう。
Its top matches the left.|Mae ei brig yn cyfateb i’r chwith.|Su parte superior coincide con la izquierda.|它的顶部与左边一致。|上の色が左と合っているよ。
Its top matches the right.|Mae ei brig yn cyfateb i’r dde.|Su parte superior coincide con la derecha.|它的顶部与右边一致。|上の色が右と合っているよ。
So first turn the top the opposite way: right, clear of the gap.|Felly yn gyntaf troa’r brig y ffordd arall: i’r dde, yn glir o’r bwlch.|Así que primero gira la capa superior al lado contrario: a la derecha, lejos del hueco.|所以先把顶层向相反方向转：向右，离开空位。|だから先に上面を反対の右へ回して、すき間からよけよう。
So first turn the top the opposite way: left, clear of the gap.|Felly yn gyntaf troa’r brig y ffordd arall: i’r chwith, yn glir o’r bwlch.|Así que primero gira la capa superior al lado contrario: a la izquierda, lejos del hueco.|所以先把顶层向相反方向转：向左，离开空位。|だから先に上面を反対の左へ回して、すき間からよけよう。
It’s at the front right. Niklas moves the other three.|Mae hi ar y blaen ar y dde. Mae Niklas yn symud y tair arall.|Está delante a la derecha. Niklas mueve las otras tres.|它在前右方。Niklas 会移动另外三个。|手前右にあるよ。Niklasで残りの3つを動かそう。
It’s one sequence: F, Righty, F′. Don’t worry about the yellow corners.|Un dilyniant ydy e: F, Righty, F′. Paid â phoeni am y corneli melyn.|Es una secuencia: F, Righty, F′. No te preocupes por las esquinas amarillas.|这是一个公式：F、Righty、F′。不用管黄色角块。|手順は1つ：F、Righty、F′。黄色いコーナーは気にしなくていいよ。
Line it up, then it’s one sequence: F, Righty, F′. Don’t worry about the yellow corners.|Alinia fe, yna un dilyniant ydy e: F, Righty, F′. Paid â phoeni am y corneli melyn.|Alinéalo y luego es una secuencia: F, Righty, F′. No te preocupes por las esquinas amarillas.|对齐后，做一个公式：F、Righty、F′。不用管黄色角块。|そろえたら手順は1つ：F、Righty、F′。黄色いコーナーは気にしなくていいよ。
Keep it at the front right. This one takes two Niklases.|Cadwa hi ar y blaen ar y dde. Mae angen dau Niklas ar hon.|Mantenla delante a la derecha. Esta necesita dos Niklas.|让它留在前右方。这次需要两次 Niklas。|手前右のままにしよう。これはNiklasが2回必要だよ。
Line them up, then one sequence: Sune. It moves the yellow edges round and leaves everything below alone.|Alinia nhw, yna un dilyniant: Sune. Mae’n symud yr ymylon melyn o gwmpas ac yn gadael popeth oddi tano.|Alinéalas y luego una secuencia: Sune. Mueve las aristas amarillas y deja igual todo lo de debajo.|对齐后做一个公式：Sune。它移动黄色棱块，下面都不变。|そろえたら手順は1つ：Sune。黄色いエッジだけを動かして、下はそのままだよ。
One sequence: Sune. It moves the yellow edges round and leaves everything below alone.|Un dilyniant: Sune. Mae’n symud yr ymylon melyn o gwmpas ac yn gadael popeth oddi tano.|Una secuencia: Sune. Mueve las aristas amarillas y deja igual todo lo de debajo.|一个公式：Sune。它移动黄色棱块，下面都不变。|手順は1つ：Sune。黄色いエッジだけを動かして、下はそのままだよ。
Match the yellow edges|Cyfateb yr ymylon melyn|Haz coincidir las aristas amarillas|对齐黄色棱块|黄色いエッジを合わせよう
Niklas moves three yellow corners round, to get each one to its own place.|Mae Niklas yn symud tair cornel felen o gwmpas, i gael pob un i’w lle ei hun.|Niklas mueve tres esquinas amarillas para llevar cada una a su sitio.|Niklas 轮换三个黄色角块，让每个都归位。|Niklasは黄色いコーナー3つを入れかえて、それぞれ正しい位置へ動かすよ。
None of them is home yet. Do one sequence, Niklas, from any side. Then one will be.|Does dim un ohonyn nhw yn ei lle eto. Gwna un dilyniant, Niklas, o unrhyw ochr. Yna bydd un yn ei lle.|Ninguna está aún en su sitio. Haz una secuencia, Niklas, desde cualquier lado. Entonces habrá una.|还没有一个归位。从任意一侧做一次公式 Niklas。之后就会有一个。|まだどれも正しい位置にないよ。どの面からでもNiklasを1回しよう。1つ合うようになるよ。
Now for its other colour, on top.|Nawr ei lliw arall, ar y brig.|Ahora su otro color, el de arriba.|现在看它顶部的另一种颜色。|次は、上にあるもう1つの色。
One corner is home|Mae un gornel yn ei lle|Una esquina está en su sitio|一个角块已归位|コーナーが1つ正しい位置にあるよ
One last thing|Un peth olaf|Una última cosa|最后一件事|最後にひとつ
One more turn of the top|Un tro arall o’r brig|Un giro más de la capa superior|再转一次顶层|上面をもう1回
Righty twists the corner at the bottom, so yellow has to go underneath. Press Turn it over.|Mae Righty yn troelli’r gornel ar y gwaelod, felly mae’n rhaid i felyn fynd oddi tano. Pwysa Troa fe drosodd.|Righty gira la esquina de abajo, así que el amarillo tiene que ir debajo. Pulsa Darle la vuelta.|Righty 会扭转底部的角块，所以黄色要朝下。按“翻过来”。|Rightyは下のコーナーをひねるので、黄色を下にしよう。「ひっくり返す」を押してね。
The rest still looks wrong until the last one.|Mae’r gweddill yn dal i edrych yn anghywir tan yr un olaf.|El resto seguirá pareciendo mal hasta la última.|其余部分在最后一个之前看起来仍不对。|ほかは、最後の1つまで間違って見えるよ。
Same sequence again. This time the corner at the front right is home, so keep that one there.|Yr un dilyniant eto. Y tro hwn mae’r gornel ar y blaen ar y dde yn ei lle, felly cadwa honno yno.|La misma secuencia otra vez. Esta vez la esquina de delante a la derecha está en su sitio, así que déjala ahí.|同样的公式再来一次。这次前右方的角块已归位，所以让它留在那里。|同じ手順をもう一度。今回は手前右のコーナーが正しい位置にあるので、そこに置いたままにしよう。
The corner at the front right is home already, so keep it there. Do one sequence: Niklas.|Mae’r gornel ar y blaen ar y dde yn ei lle’n barod, felly cadwa hi yno. Gwna un dilyniant: Niklas.|La esquina de delante a la derecha ya está en su sitio, así que déjala ahí. Haz una secuencia: Niklas.|前右方的角块已经归位，所以让它留在那里。做一个公式：Niklas。|手前右のコーナーはもう正しい位置にあるので、そのままにしよう。手順は1つ：Niklas。
The corner at the front right is home already, so keep it there. Do one sequence: Niklas, twice.|Mae’r gornel ar y blaen ar y dde yn ei lle’n barod, felly cadwa hi yno. Gwna un dilyniant: Niklas, ddwywaith.|La esquina de delante a la derecha ya está en su sitio, así que déjala ahí. Haz una secuencia: Niklas, dos veces.|前右方的角块已经归位，所以让它留在那里。做一个公式：Niklas，两次。|手前右のコーナーはもう正しい位置にあるので、そのままにしよう。手順は1つ：Niklasを2回。
The two that match are at the back and on the right.|Mae’r ddwy sy’n cyfateb yn y cefn ac ar y dde.|Los dos que coinciden están atrás y a la derecha.|一致的两个在后面和右边。|合っている2つは奥と右にあるよ。
They always come in twos.|Maen nhw bob amser yn dod fesul dau.|Siempre van de dos en dos.|总是两次一组。|いつも2回ずつだよ。
Turn the bottom halfway round to line everything up.|Troa’r gwaelod hanner tro i alinio popeth.|Gira la capa inferior media vuelta para alinearlo todo.|把底层转半圈，让全部对齐。|下の段を半回転して、全部そろえよう。
Turn the bottom to the left to line everything up.|Troa’r gwaelod i’r chwith i alinio popeth.|Gira la capa inferior a la izquierda para alinearlo todo.|把底层向左转，让全部对齐。|下の段を左へ回して、全部そろえよう。
Turn the bottom to the right to line everything up.|Troa’r gwaelod i’r dde i alinio popeth.|Gira la capa inferior a la derecha para alinearlo todo.|把底层向右转，让全部对齐。|下の段を右へ回して、全部そろえよう。
Turn the bottom the same way again.|Troa’r gwaelod yr un ffordd eto.|Gira la capa inferior otra vez en el mismo sentido.|把底层朝同一方向再转一次。|下の段をもう一度同じ向きに回そう。
Turn the cube over|Troa’r ciwb drosodd|Dale la vuelta al cubo|把魔方翻过来|キューブをひっくり返そう
Never mind how the rest looks. It comes back at the end.|Paid â phoeni sut mae’r gweddill yn edrych. Mae’n dod yn ôl ar y diwedd.|No importa cómo se vea el resto. Al final vuelve a su sitio.|别管其余部分看起来怎样。最后会恢复。|ほかの見た目は気にしなくていいよ。最後に元に戻るよ。
Turn the top to the left again.|Troa’r brig i’r chwith eto.|Gira la capa superior a la izquierda otra vez.|再把顶层向左转。|上面をもう一度左へ回そう。
Turn the top to the left twice|Troa’r brig i’r chwith ddwywaith|Gira la capa superior a la izquierda dos veces|把顶层向左转两次|上面を左へ2回回そう
Yellow faces right, so it takes two Rightys to put it underneath.|Mae’r melyn yn wynebu’r dde, felly mae angen dau Righty i’w roi oddi tano.|El amarillo mira a la derecha, así que hacen falta dos Rightys para ponerlo debajo.|黄色朝右，所以需要两次 Righty 让它朝下。|黄色が右を向いているので、下にするにはRightyが2回必要だよ。
Yellow faces the front, so it takes four Rightys to put it underneath.|Mae’r melyn yn wynebu’r blaen, felly mae angen pedwar Righty i’w roi oddi tano.|El amarillo mira al frente, así que hacen falta cuatro Rightys para ponerlo debajo.|黄色朝前，所以需要四次 Righty 让它朝下。|黄色が手前を向いているので、下にするにはRightyが4回必要だよ。
and once more|ac unwaith eto|y una vez más|再来一次|もう1回
top left, twice|brig i’r chwith, ddwywaith|arriba a la izquierda, dos veces|顶层向左，两次|上面を左へ、2回
The front matches|Mae’r blaen yn cyfateb|La parte delantera coincide|前面一致了|手前が合った
What Niklas is for|I beth mae Niklas|Para qué sirve Niklas|Niklas 的用途|Niklasは何に使う？
What Sune is for|I beth mae Sune|Para qué sirve Sune|Sune 的用途|Suneは何に使う？
It’s in its gap, but the wrong way round.|Mae hi yn ei bwlch, ond y ffordd anghywir.|Está en su hueco, pero mal orientada.|它在空位里，但方向不对。|すき間に入っているけれど、向きがちがうよ。
The same sequence takes it out and puts it back: once.|Mae’r un dilyniant yn ei thynnu allan a’i rhoi’n ôl: unwaith.|La misma secuencia la saca y la vuelve a meter: una vez.|同样的公式把它取出再放回：一次。|同じ手順で取り出して、また入れよう：1回。
The same sequence takes it out and puts it back: twice.|Mae’r un dilyniant yn ei thynnu allan a’i rhoi’n ôl: ddwywaith.|La misma secuencia la saca y la vuelve a meter: dos veces.|同样的公式把它取出再放回：两次。|同じ手順で取り出して、また入れよう：2回。
It’s underneath already, but in the wrong place.|Mae hi oddi tano yn barod, ond yn y lle anghywir.|Ya está abajo, pero en el lugar equivocado.|它已经在底部，但位置不对。|もう下にあるけれど、場所がちがうよ。
The same sequence lifts it out. Then it can go where it belongs.|Mae’r un dilyniant yn ei chodi allan. Yna gall fynd i’w lle.|La misma secuencia la saca. Después puede ir a su sitio.|同样的公式把它取出来，然后就能放到正确的位置。|同じ手順で取り出そう。そうすれば正しい場所に入れられるよ。
The same sequence lifts it out.|Mae’r un dilyniant yn ei chodi allan.|La misma secuencia la saca.|同样的公式把它取出来。|同じ手順で取り出そう。
Then it can go where it belongs.|Yna gall fynd i’w lle.|Después puede ir a su sitio.|然后就能放到正确的位置。|そうすれば正しい場所に入れられるよ。
It’s there on your cube already, so there’s nothing to do this time.|Mae yno ar dy giwb yn barod, felly does dim byd i’w wneud y tro hwn.|Ya está en tu cubo, así que esta vez no hay nada que hacer.|你的魔方上已经有了，所以这次什么也不用做。|もうできているので、今回は何もしなくていいよ。
Your cube has got this far already, so that’s where we start.|Mae dy giwb wedi cyrraedd cyn belled â hyn yn barod, felly dyna ble byddwn ni’n dechrau.|Tu cubo ya ha llegado hasta aquí, así que empezamos desde este punto.|你的魔方已经完成到这里，所以我们从这里开始。|キューブはもうここまでできているので、ここから始めよう。
That’s luck: it happens about one time in eight.|Lwc ydy hynny: mae’n digwydd tua unwaith bob wyth tro.|Es suerte: pasa más o menos una de cada ocho veces.|这是运气：大约八次里有一次。|ラッキー！これは8回に1回くらいだよ。
That’s luck: it happens about one time in four.|Lwc ydy hynny: mae’n digwydd tua unwaith bob pedwar tro.|Es suerte: pasa más o menos una de cada cuatro veces.|这是运气：大约四次里有一次。|ラッキー！これは4回に1回くらいだよ。
Three white petals round the yellow centre.|Tri phetal gwyn o amgylch y canol melyn.|Tres pétalos blancos alrededor del centro amarillo.|黄色中心块周围有三片白色花瓣。|黄色いセンターの周りに白い花びらが3枚。
Two white petals round the yellow centre.|Dau betal gwyn o amgylch y canol melyn.|Dos pétalos blancos alrededor del centro amarillo.|黄色中心块周围有两片白色花瓣。|黄色いセンターの周りに白い花びらが2枚。
No white petals round the yellow centre.|Dim petalau gwyn o amgylch y canol melyn.|Ningún pétalo blanco alrededor del centro amarillo.|黄色中心块周围没有白色花瓣。|黄色いセンターの周りに白い花びらはないよ。
This cube needs one.|Mae angen un ar y ciwb hwn.|Este cubo necesita uno.|这个魔方需要一片。|このキューブでは1枚だよ。
This cube needs two.|Mae angen dau ar y ciwb hwn.|Este cubo necesita dos.|这个魔方需要两片。|このキューブでは2枚だよ。
This cube needs three.|Mae angen tri ar y ciwb hwn.|Este cubo necesita tres.|这个魔方需要三片。|このキューブでは3枚だよ。
A solved 2×2.|2×2 wedi’i ddatrys.|Un 2×2 resuelto.|还原好的 2×2。|完成した2×2。
All four yellow corners home, even if they’re twisted.|Pob un o’r pedair cornel felen yn ei lle, hyd yn oed os ydyn nhw wedi troelli.|Las cuatro esquinas amarillas en su sitio, aunque estén giradas.|四个黄色角块都归位，即使扭转了也没关系。|黄色いコーナーが4つとも正しい位置に。ひねれていても大丈夫。
Just one yellow corner home, the one that’s marked.|Dim ond un gornel felen yn ei lle, yr un sydd wedi’i marcio.|Solo una esquina amarilla en su sitio, la que está marcada.|只有一个黄色角块归位，就是标出的那个。|正しい位置にある黄色いコーナーは、印のついた1つだけ。
That’s one Niklas can finish.|Gall Niklas orffen hwnnw.|Niklas puede terminarlo.|这种情况 Niklas 可以完成。|これならNiklasで仕上げられるよ。
No yellow corners home yet.|Dim corneli melyn yn eu lle eto.|Aún no hay esquinas amarillas en su sitio.|还没有黄色角块归位。|正しい位置にある黄色いコーナーはまだないよ。
That sounds worse, but it’s one that Niklas can finish.|Mae hynny’n swnio’n waeth, ond gall Niklas ei orffen.|Parece peor, pero Niklas puede terminarlo.|听起来更糟，但 Niklas 可以完成。|大変そうだけど、これもNiklasで仕上げられるよ。
Niklas moves three corners and leaves one alone.|Mae Niklas yn symud tair cornel ac yn gadael un yn llonydd.|Niklas mueve tres esquinas y deja una quieta.|Niklas 移动三个角块，留下一个不动。|Niklasはコーナーを3つ動かして、1つはそのままにするよ。
Two are home now, so it can’t finish them.|Mae dwy yn eu lle nawr, felly all e ddim eu gorffen.|Ahora hay dos en su sitio, así que no puede terminarlas.|现在有两个归位，所以它无法完成。|今は2つが正しい位置にあるので、このままでは仕上げられないよ。
Turn the top until all four are home: their colours match the sides underneath.|Troa’r brig nes bod y pedair yn eu lle: mae eu lliwiau’n cyfateb i’r ochrau oddi tano.|Gira la capa superior hasta que las cuatro estén en su sitio: sus colores coinciden con los lados de debajo.|转动顶层，直到四个都归位：颜色与下面的侧面一致。|4つとも正しい位置に来るまで上面を回そう。色が下の横の面と合うよ。
Turn the top until just one is home: its two side colours match the sides underneath, even if it’s twisted.|Troa’r brig nes bod dim ond un yn ei lle: mae ei dau liw ochr yn cyfateb i’r ochrau oddi tano, hyd yn oed os yw wedi troelli.|Gira la capa superior hasta que solo una esté en su sitio: sus dos colores laterales coinciden con los lados de debajo, aunque esté girada.|转动顶层，直到只有一个归位：它的两种侧面颜色与下面的侧面一致，即使扭转了也没关系。|1つだけ正しい位置に来るまで上面を回そう。ひねれていても、横の2色が下の横の面と合うよ。
Turn the top until none is home: their colours don’t match the sides underneath.|Troa’r brig nes bod dim un yn ei lle: dydy eu lliwiau ddim yn cyfateb i’r ochrau oddi tano.|Gira la capa superior hasta que ninguna esté en su sitio: sus colores no coinciden con los lados de debajo.|转动顶层，直到一个都没有归位：颜色与下面的侧面不一致。|正しい位置のものが1つもなくなるまで上面を回そう。色が下の横の面と合わないよ。
Turn your whole cube halfway round, as the picture shows.|Troa dy giwb cyfan hanner tro, fel mae’r llun yn ei ddangos.|Gira todo el cubo media vuelta, como muestra la imagen.|把整个魔方转半圈，如图所示。|絵のとおりに、キューブ全体を半回転しよう。
Turn your whole cube to the left, as the picture shows.|Troa dy giwb cyfan i’r chwith, fel mae’r llun yn ei ddangos.|Gira todo el cubo a la izquierda, como muestra la imagen.|把整个魔方向左转，如图所示。|絵のとおりに、キューブ全体を左へ回そう。
Turn your whole cube to the right, as the picture shows.|Troa dy giwb cyfan i’r dde, fel mae’r llun yn ei ddangos.|Gira todo el cubo a la derecha, como muestra la imagen.|把整个魔方向右转，如图所示。|絵のとおりに、キューブ全体を右へ回そう。
I’ve turned it|Rydw i wedi’i droi|Ya lo he girado|我转好了|回したよ
The top is lined up.|Mae’r brig wedi’i alinio.|La capa superior está alineada.|顶层对齐了。|上の段がそろったよ。
Same again: get it above, then Righty, once this time.|Yr un peth eto: ei chael uwch ei ben, yna Righty, unwaith y tro hwn.|Lo mismo otra vez: ponla encima y luego Righty, una vez esta vez.|同样再来：转到它上方，然后做 Righty，这次一次。|同じようにもう一度：上に持ってきて、Rightyを今回は1回。
Same again: get it above, then Righty, twice this time.|Yr un peth eto: ei chael uwch ei ben, yna Righty, ddwywaith y tro hwn.|Lo mismo otra vez: ponla encima y luego Righty, dos veces esta vez.|同样再来：转到它上方，然后做 Righty，这次两次。|同じようにもう一度：上に持ってきて、Rightyを今回は2回。
Same again: it’s above it, so Righty, once this time.|Yr un peth eto: mae hi uwch ei ben, felly Righty, unwaith y tro hwn.|Lo mismo otra vez: ya está encima, así que Righty, una vez esta vez.|同样再来：已经在上方，所以做 Righty，这次一次。|同じようにもう一度：もう上にあるので、Rightyを今回は1回。
Same again: it’s above it, so Righty, twice this time.|Yr un peth eto: mae hi uwch ei ben, felly Righty, ddwywaith y tro hwn.|Lo mismo otra vez: ya está encima, así que Righty, dos veces esta vez.|同样再来：已经在上方，所以做 Righty，这次两次。|同じようにもう一度：もう上にあるので、Rightyを今回は2回。
Turn the top halfway round, so no corner is home.|Troa’r brig hanner tro, fel nad oes cornel yn ei lle.|Gira la capa superior media vuelta, para que ninguna esquina quede en su sitio.|把顶层转半圈，让没有角块归位。|上の面を半回転して、正しい位置のコーナーがないようにしよう。
Turn the top halfway round, so just one corner is home.|Troa’r brig hanner tro, fel mai dim ond un gornel sydd yn ei lle.|Gira la capa superior media vuelta, para que solo una esquina quede en su sitio.|把顶层转半圈，让只有一个角块归位。|上の面を半回転して、1つだけ正しい位置に来るようにしよう。
Turn the top halfway round, so all four corners are home.|Troa’r brig hanner tro, fel bod pob un o’r pedair cornel yn ei lle.|Gira la capa superior media vuelta, para que las cuatro esquinas queden en su sitio.|把顶层转半圈，让四个角块都归位。|上の面を半回転して、4つとも正しい位置に来るようにしよう。
Turn the top one turn to the left, so no corner is home.|Troa’r brig un tro i’r chwith, fel nad oes cornel yn ei lle.|Gira la capa superior una vez a la izquierda, para que ninguna esquina quede en su sitio.|把顶层向左转一次，让没有角块归位。|上の面を左へ1回まわして、正しい位置のコーナーがないようにしよう。
Turn the top one turn to the left, so just one corner is home.|Troa’r brig un tro i’r chwith, fel mai dim ond un gornel sydd yn ei lle.|Gira la capa superior una vez a la izquierda, para que solo una esquina quede en su sitio.|把顶层向左转一次，让只有一个角块归位。|上の面を左へ1回まわして、1つだけ正しい位置に来るようにしよう。
Turn the top one turn to the left, so all four corners are home.|Troa’r brig un tro i’r chwith, fel bod pob un o’r pedair cornel yn ei lle.|Gira la capa superior una vez a la izquierda, para que las cuatro esquinas queden en su sitio.|把顶层向左转一次，让四个角块都归位。|上の面を左へ1回まわして、4つとも正しい位置に来るようにしよう。
Turn the top one turn to the right, so no corner is home.|Troa’r brig un tro i’r dde, fel nad oes cornel yn ei lle.|Gira la capa superior una vez a la derecha, para que ninguna esquina quede en su sitio.|把顶层向右转一次，让没有角块归位。|上の面を右へ1回まわして、正しい位置のコーナーがないようにしよう。
Turn the top one turn to the right, so just one corner is home.|Troa’r brig un tro i’r dde, fel mai dim ond un gornel sydd yn ei lle.|Gira la capa superior una vez a la derecha, para que solo una esquina quede en su sitio.|把顶层向右转一次，让只有一个角块归位。|上の面を右へ1回まわして、1つだけ正しい位置に来るようにしよう。
Turn the top one turn to the right, so all four corners are home.|Troa’r brig un tro i’r dde, fel bod pob un o’r pedair cornel yn ei lle.|Gira la capa superior una vez a la derecha, para que las cuatro esquinas queden en su sitio.|把顶层向右转一次，让四个角块都归位。|上の面を右へ1回まわして、4つとも正しい位置に来るようにしよう。
It goes in the marked gap.|Mae’n mynd i’r bwlch sydd wedi’i farcio.|Va en el hueco marcado.|它要放进标出的空位。|印のついたすき間に入れるよ。
A line still wants the ordinary Righty. The quick one would only make an L.|Mae llinell yn dal i fod angen y Righty arferol. Byddai’r un cyflym yn gwneud L yn unig.|Una línea sigue necesitando el Righty normal. El rápido solo haría una L.|一字仍然要用普通的 Righty。快速的只会变成 L 形。|直線にはいつものRightyが必要。素早いほうだとL字になるだけだよ。
A line, not an L|Llinell, nid L|Una línea, no una L|是一字，不是 L 形|L字ではなく直線
A whole cross in about nine turns. Through the daisy it’s about nineteen.|Croes gyfan mewn tua naw tro. Trwy lygad y dydd mae’n cymryd tua 19.|Una cruz entera en unos nueve giros. Con la margarita son unos diecinueve.|大约九步拼出整个十字。先拼小花大约要十九步。|約9手でクロスが完成。デイジーを使うと約19手だよ。
All four are in|Mae’r pedair i mewn|Las cuatro están dentro|四个都放好了|4つとも入った
All yellow on top|Popeth yn felyn ar y brig|Todo amarillo arriba|顶面全是黄色|上が全部黄色
Both in, with one go.|Y ddau i mewn ar un cynnig.|Las dos dentro, de una vez.|一次放入两个。|1回で2つとも入った。
Bring a white corner above its gap at the front right.|Tyrd â chornel wen uwchben ei bwlch ar y blaen ar y dde.|Pon una esquina blanca encima de su hueco, delante a la derecha.|把一个白色角块转到前右方它的空位上方。|白いコーナーを、手前右のすき間の上に持ってこよう。
Bring its gap round|Tyrd â’i fwlch yma|Trae su hueco|把它的空位转过来|すき間を持ってこよう
Bring the front up, and the gap comes with it.|Tyrd â’r blaen i fyny, ac mae’r bwlch yn dod gydag ef.|Sube la cara frontal y el hueco sube con ella.|把前面转上来，空位也会一起上来。|手前の面を上げると、すき間も一緒に上がるよ。
Bring the next two round|Tyrd â’r ddau nesaf yma|Trae los dos siguientes|把下两个转过来|次の2つを持ってこよう
Bring the right side up, and the gap comes with it.|Tyrd â’r ochr dde i fyny, ac mae’r bwlch yn dod gyda hi.|Sube el lado derecho y el hueco sube con él.|把右面转上来，空位也会一起上来。|右の面を上げると、すき間も一緒に上がるよ。
Close it|Cau|Ciérralo|合上|閉じよう
Corners, edges, done.|Corneli, ymylon, gorffen.|Esquinas, aristas y listo.|角块、棱块，完成。|コーナー、エッジ、完成。
Count the yellow corners.|Cyfra’r corneli melyn.|Cuenta las esquinas amarillas.|数一数黄色角块。|黄色いコーナーを数えよう。
Do F, then Righty backwards, U R U′ R′, then F′.|Gwna F, yna Righty tuag yn ôl, U R U′ R′, yna F′.|Haz F, luego Righty al revés, U R U′ R′, y luego F′.|做 F，再做反向 Righty：U R U′ R′，最后 F′。|F、次にRightyの逆、U R U′ R′、最後にF′。
Do R′ F R′, B2, R F′ R′, B2, R2. If the cube isn’t solved, keep hold of it the same way and do it once more.|Gwna R′ F R′, B2, R F′ R′, B2, R2. Os nad yw’r ciwb wedi’i ddatrys, dalia fe yr un ffordd a gwna hynny unwaith eto.|Haz R′ F R′, B2, R F′ R′, B2, R2. Si el cubo no está resuelto, sujétalo igual y hazlo una vez más.|做 R′ F R′、B2、R F′ R′、B2、R2。如果魔方还没还原，保持同样的握法再做一次。|R′ F R′、B2、R F′ R′、B2、R2をしよう。まだ完成していなければ、持ち方を変えずにもう1回。
Do that again until they’re side by side and match, or until one slide will bring them together.|Gwna hynny eto nes eu bod ochr yn ochr ac yn cyfateb, neu nes y bydd un llithriad yn dod â nhw at ei gilydd.|Repítelo hasta que estén juntas y coincidan, o hasta que un deslizamiento las junte.|重复，直到它们相邻且颜色一致，或者滑动一次就能碰到一起。|となり合って色が合うか、1回すべらせれば合わさる形になるまで繰り返そう。
Do the quick finish from any side. Then one side will match.|Gwna’r gorffeniad cyflym o unrhyw ochr. Yna bydd un ochr yn cyfateb.|Haz el final rápido desde cualquier lado. Luego coincidirá un lado.|从任意一侧做快速收尾。之后会有一侧一致。|どの面からでも素早い仕上げをしよう。そのあと1つの面が合うよ。
Does the front middle match the corners on the left? Do Sune, U, Left Sune. If it’s the right, do Left Sune, U′, Sune.|Ydy canol y blaen yn cyfateb i’r corneli ar y chwith? Gwna Sune, U, Sune Chwith. Os y dde, gwna Sune Chwith, U′, Sune.|¿La pieza central delantera coincide con las esquinas de la izquierda? Haz Sune, U, Sune izquierdo. Si es con las de la derecha, haz Sune izquierdo, U′, Sune.|前面中间的颜色与左边的角块一致吗？做 Sune、U、左手 Sune。如果与右边一致，做左手 Sune、U′、Sune。|手前の真ん中が左のコーナーと同じ色なら、Sune、U、左Sune。右と同じなら、左Sune、U′、Sune。
Each corner should drop in with white underneath, and the cross should still be whole.|Dylai pob cornel fynd i’w lle gyda gwyn oddi tani, a dylai’r groes fod yn gyfan o hyd.|Cada esquina debe entrar con el blanco debajo, y la cruz debe seguir entera.|每个角块都应白色朝下放入，十字也应保持完整。|どのコーナーも白を下にして入り、クロスもそのまま残っているはずだよ。
Everything’s in the right order, so turning the top solves it.|Mae popeth yn y drefn gywir, felly mae troi’r brig yn ei ddatrys.|Todo está en el orden correcto, así que girar la capa superior lo resuelve.|顺序都对了，转动顶层就能还原。|順番は全部合っているので、上面を回せば完成だよ。
Find a white corner and the edge with its other two colours. Hold the cube so their gap is at the front right.|Chwilia am gornel wen a’r ymyl gyda’i dau liw arall. Dalia’r ciwb fel bod eu bwlch ar y blaen ar y dde.|Busca una esquina blanca y la arista con sus otros dos colores. Sujeta el cubo para que su hueco quede delante a la derecha.|找一个白色角块，以及带有它另外两种颜色的棱块。握住魔方，让它们的空位在前右方。|白いコーナーと、残り2色を持つエッジを探そう。そのすき間が手前右に来るように持とう。
Find the one that’s home and bring it to the front left. For Niklas it’s the front right.|Chwilia am yr un sydd yn ei lle a thyrd â hi i’r blaen ar y chwith. Ar gyfer Niklas, y blaen ar y dde ydy e.|Busca la que está en su sitio y ponla delante a la izquierda. Para Niklas es delante a la derecha.|找到已归位的那个，把它转到前左方。做 Niklas 时则是前右方。|正しい位置にあるものを探して手前左へ。Niklasのときは手前右だよ。
Finish the cube|Gorffen y ciwb|Termina el cubo|完成魔方|キューブを完成させよう
Finish the first two layers|Gorffen y ddwy haen gyntaf|Termina las dos primeras capas|完成前两层|最初の2段を完成させよう
Finish the two lower layers and the yellow cross. Don’t match the edges yet.|Gorffen y ddwy haen isaf a’r groes felen. Paid â chyfateb yr ymylon eto.|Termina las dos capas inferiores y la cruz amarilla. No hagas coincidir aún las aristas.|完成下面两层和黄色十字。先不要对齐棱块。|下の2段と黄クロスを完成させよう。エッジはまだ合わせなくていいよ。
For the next, look at its other colour. The colours go round the bottom in the same order as the centres go round the sides.|Ar gyfer y nesaf, edrycha ar ei liw arall. Mae’r lliwiau’n mynd o gwmpas y gwaelod yn yr un drefn ag y mae’r canolau’n mynd o gwmpas yr ochrau.|Para la siguiente, mira su otro color. Los colores van alrededor de la base en el mismo orden que los centros alrededor de los lados.|放下一个时，看它的另一种颜色。底部颜色的顺序与四周中心块的顺序相同。|次はもう1つの色を見よう。下の色の順番は、横のセンターの順番と同じだよ。
Free it first|Ei ryddhau yn gyntaf|Libérala primero|先把它取出来|まず外に出そう
Get both of them on top. If one is stuck in a gap, open that gap, slide the top and close it.|Cael y ddau ar y brig. Os yw un yn sownd mewn bwlch, agor y bwlch hwnnw, llithro’r brig a’i gau.|Pon las dos arriba. Si una está atascada en un hueco, abre ese hueco, desliza la capa superior y ciérralo.|让两个都到顶层。如果有一个卡在空位里，打开那个空位，滑动顶层，再合上。|2つとも上に出そう。すき間にはまっていたら、そこを開けて、上面をすべらせて、閉じよう。
Get the whole top yellow first.|Cael y brig cyfan yn felyn yn gyntaf.|Pon primero toda la cara superior amarilla.|先让整个顶面变成黄色。|先に上面を全部黄色にしよう。
Get them ready|Eu cael yn barod|Prepáralas|先准备好|準備しよう
If it hasn’t, turn the top until the yellow one is at the front right and do Left Sune: L′ U′ L U′ L′ U′ U′ L.|Os nad oes, troa’r brig nes bod yr un felyn ar y blaen ar y dde a gwna Sune Chwith: L′ U′ L U′ L′ U′ U′ L.|Si no, gira la capa superior hasta que la amarilla quede delante a la derecha y haz Sune izquierdo: L′ U′ L U′ L′ U′ U′ L.|如果不是，转动顶层，让黄色的那个在前右方，做左手 Sune：L′ U′ L U′ L′ U′ U′ L。|そうでなければ、黄色いものが手前右に来るまで上面を回して、左Sune：L′ U′ L U′ L′ U′ U′ L。
If no side has two, do it from anywhere, then look again.|Os nad oes dwy ar unrhyw ochr, gwna hynny o unrhyw le, yna edrycha eto.|Si ningún lado tiene dos, hazlo desde cualquier sitio y mira otra vez.|如果没有哪一侧有两个，从任意位置做一次，再看。|2つそろった面がなければ、どこからでも1回して、もう一度見よう。
If one is stuck in the gap, open it and slide the top. It comes out with a job half done.|Os yw un yn sownd yn y bwlch, agor e a llithro’r brig. Mae’n dod allan gyda hanner y gwaith wedi’i wneud.|Si una está atascada en el hueco, ábrelo y desliza la capa superior. Sale con medio trabajo hecho.|如果有一个卡在空位里，打开它并滑动顶层。取出来时，工作已经完成一半。|すき間にはまっていたら、開けて上面をすべらせよう。出てきたときには半分終わっているよ。
If the whole top was yellow, the cube should be solved now.|Os oedd y brig cyfan yn felyn, dylai’r ciwb fod wedi’i ddatrys nawr.|Si toda la cara superior era amarilla, el cubo debería estar ya resuelto.|如果顶面原来全是黄色，魔方现在应该已经还原。|上面が全部黄色だったなら、もうキューブは完成しているはずだよ。
If the yellow edges make an L, turn the top until it points to the back and the left.|Os yw’r ymylon melyn yn gwneud L, troa’r brig nes ei bod yn pwyntio i’r cefn a’r chwith.|Si las aristas amarillas forman una L, gira la capa superior hasta que apunte atrás y a la izquierda.|如果黄色棱块组成 L 形，转动顶层，让它指向后面和左边。|黄色いエッジがL字なら、奥と左を指すまで上面を回そう。
If they make a line, do the usual F, Righty, F′.|Os ydyn nhw’n gwneud llinell, gwna’r F, Righty, F′ arferol.|Si forman una línea, haz el F, Righty, F′ de siempre.|如果组成一字，就做平常的 F、Righty、F′。|直線なら、いつものF、Righty、F′をしよう。
Is the whole top yellow, corners as well? If not, use Niklas and then twist the corners, as usual.|Ydy’r brig cyfan yn felyn, a’r corneli hefyd? Os nad yw, defnyddia Niklas ac yna troella’r corneli, fel arfer.|¿Toda la cara superior es amarilla, también las esquinas? Si no, usa Niklas y luego gira las esquinas, como siempre.|整个顶面（包括角块）都是黄色吗？如果不是，照常用 Niklas，再扭转角块。|コーナーも含めて上が全部黄色かな？ちがうなら、いつもどおりNiklasのあとコーナーをひねろう。
It’s at the front left, and the one beside it has yellow facing you. That’s Sune.|Mae hi ar y blaen ar y chwith, ac mae melyn yr un wrth ei hochr yn dy wynebu. Sune ydy honno.|Está delante a la izquierda, y la de al lado tiene el amarillo hacia ti. Es Sune.|它在前左方，旁边那个的黄色朝向你。这就用 Sune。|手前左にあって、となりの黄色が自分を向いているね。これはSune。
It’s at the front right. That’s Left Sune.|Mae hi ar y blaen ar y dde. Sune Chwith ydy honno.|Está delante a la derecha. Es Sune izquierdo.|它在前右方。这就用左手 Sune。|手前右にあるね。これは左Sune。
It’s the same with none. Put yellow on the left, and Sune leaves you with one.|Mae’r un peth gyda dim un. Rho felyn ar y chwith, ac mae Sune yn gadael un i ti.|Con ninguna es igual. Pon el amarillo a la izquierda y Sune te deja una.|一个都没有时也一样。让黄色朝左，做 Sune 后会剩下一个。|1つもないときも同じ。黄色を左に向けてSuneをすると、1つになるよ。
Keep the one that’s home at the front left. This takes two goes.|Cadwa’r un sydd yn ei lle ar y blaen ar y chwith. Mae angen dau gynnig.|Mantén la que está en su sitio delante a la izquierda. Hacen falta dos veces.|让已归位的那个留在前左方。这次需要做两次。|正しい位置にあるものを手前左のままに。これは2回必要だよ。
Left Sune|Sune Chwith|Sune izquierdo|左手 Sune|左Sune
Left Sune is the same thing with your other hand.|Yr un peth gyda dy law arall ydy Sune Chwith.|El Sune izquierdo es lo mismo con la otra mano.|左手 Sune 就是用另一只手做同样的动作。|左Suneは、反対の手で同じことをするだけ。
Left Sune, then Sune sends the edges the other way.|Mae Sune Chwith, yna Sune yn anfon yr ymylon y ffordd arall.|Sune izquierdo y luego Sune manda las aristas en el otro sentido.|先左手 Sune 再 Sune，棱块会朝另一个方向移动。|左SuneのあとSuneをすると、エッジは反対向きに動くよ。
Line it up, check which way white faces, then Righty backwards.|Alinia hi, gwiria pa ffordd mae’r gwyn yn wynebu, yna Righty tuag yn ôl.|Alinéala, mira hacia dónde apunta el blanco y haz Righty al revés.|对齐，看白色朝哪边，然后做反向 Righty。|そろえて、白の向きを確かめて、Rightyの逆。
Look for a corner that’s home. If none are, do R′ F R′, B2, R F′ R′, B2, R2 once from any side. Then one will be.|Chwilia am gornel sydd yn ei lle. Os nad oes un, gwna R′ F R′, B2, R F′ R′, B2, R2 unwaith o unrhyw ochr. Yna bydd un yn ei lle.|Busca una esquina que esté en su sitio. Si no hay ninguna, haz R′ F R′, B2, R F′ R′, B2, R2 una vez desde cualquier lado. Entonces habrá una.|找一个已归位的角块。如果没有，从任意一侧做一次 R′ F R′、B2、R F′ R′、B2、R2。之后就会有一个。|正しい位置にあるコーナーを探そう。なければ、どの面からでもR′ F R′、B2、R F′ R′、B2、R2を1回。1つ合うようになるよ。
Look round the sides for two corners the same colour on one side. Turn the top until they’re at the back, and do the quick finish: R′ F R′ B2 R F′ R′ B2 R2.|Chwilia o gwmpas yr ochrau am ddwy gornel o’r un lliw ar un ochr. Troa’r brig nes eu bod yn y cefn, a gwna’r gorffeniad cyflym: R′ F R′ B2 R F′ R′ B2 R2.|Busca en los lados dos esquinas del mismo color en un lado. Gira la capa superior hasta que queden atrás y haz el final rápido: R′ F R′ B2 R F′ R′ B2 R2.|看四周哪一侧有两个颜色相同的角块。转动顶层，让它们在后面，然后做快速收尾：R′ F R′ B2 R F′ R′ B2 R2。|横を見て、同じ色のコーナーが2つある面を探そう。それが奥に来るまで上面を回して、素早い仕上げ：R′ F R′ B2 R F′ R′ B2 R2。
Look underneath: there should be a white cross, with every side matching its centre, and you never made a daisy.|Edrycha oddi tano: dylai fod croes wen, gyda phob ochr yn cyfateb i’w chanol, a wnest ti ddim llygad y dydd.|Mira debajo: debería haber una cruz blanca, con cada lado igual a su centro, y sin haber hecho la margarita.|看底部：应该有一个白色十字，每个侧面都与中心块一致，而且你没有拼小花。|下を見よう。デイジーを作らずに、横の色が全部センターと合った白クロスができているはずだよ。
Make the white cross and hold it underneath.|Gwna’r groes wen a dalia hi oddi tano.|Haz la cruz blanca y sujétala abajo.|拼出白色十字，并让它朝下。|白クロスを作って、下にして持とう。
Mix up your cube. Hold it with the yellow centre on top, so white is underneath.|Cymysga dy giwb. Dalia fe gyda’r canol melyn ar y brig, fel bod gwyn oddi tano.|Mezcla tu cubo. Sujétalo con el centro amarillo arriba, para que el blanco quede debajo.|打乱你的魔方。让黄色中心块朝上，白色朝下。|キューブをくずそう。黄色いセンターを上、白を下にして持とう。
Nearly there|Bron yno|Casi está|快好了|あと少し
Nine turns, up to three times.|Naw tro, hyd at dair gwaith.|Nueve giros, hasta tres veces.|九步，最多三次。|9手を、多くて3回。
No two corners match|Does dim dwy gornel yn cyfateb|No hay dos esquinas que coincidan|没有两个角块一致|合うコーナーがない
No yellow corners|Dim corneli melyn|Ninguna esquina amarilla|没有黄色角块|黄色いコーナーがない
None: turn the top until the front left corner has yellow facing left. Do Sune, then look again.|Dim un: troa’r brig nes bod melyn y gornel flaen chwith yn wynebu’r chwith. Gwna Sune, yna edrycha eto.|Ninguna: gira la capa superior hasta que la esquina delantera izquierda tenga el amarillo hacia la izquierda. Haz Sune y mira otra vez.|没有：转动顶层，直到前左角块的黄色朝左。做 Sune，再看一次。|0個：手前左のコーナーの黄色が左を向くまで上面を回そう。Suneをして、もう一度見よう。
Now Righty backwards|Nawr Righty tuag yn ôl|Ahora Righty al revés|现在做反向 Righty|次はRightyの逆
Now find a side that’s all one colour and turn the top until it’s at the back. If there isn’t one, use any side.|Nawr chwilia am ochr sydd i gyd yn un lliw a throa’r brig nes ei bod yn y cefn. Os nad oes un, defnyddia unrhyw ochr.|Ahora busca un lado de un solo color y gira la capa superior hasta que quede atrás. Si no hay ninguno, usa cualquier lado.|现在找一个颜色全部相同的侧面，转动顶层，让它在后面。如果没有，用任意一侧。|次に、1色にそろった面を探して、奥に来るまで上面を回そう。なければどの面でもいいよ。
Now find the corner that’s home: its colours match the sides. Turn the whole cube halfway round so it’s at the front left.|Nawr chwilia am y gornel sydd yn ei lle: mae ei lliwiau’n cyfateb i’r ochrau. Troa’r ciwb cyfan hanner tro fel ei bod ar y blaen ar y chwith.|Ahora busca la esquina que está en su sitio: sus colores coinciden con los lados. Gira todo el cubo media vuelta para que quede delante a la izquierda.|现在找到已归位的角块：它的颜色与侧面一致。把整个魔方转半圈，让它在前左方。|次は正しい位置にあるコーナーを探そう。色が横の面と同じだよ。キューブ全体を半回転して、手前左に持ってこよう。
Now find the corner that’s home: its colours match the sides. Turn the whole cube to the left so it’s at the front left.|Nawr chwilia am y gornel sydd yn ei lle: mae ei lliwiau’n cyfateb i’r ochrau. Troa’r ciwb cyfan i’r chwith fel ei bod ar y blaen ar y chwith.|Ahora busca la esquina que está en su sitio: sus colores coinciden con los lados. Gira todo el cubo a la izquierda para que quede delante a la izquierda.|现在找到已归位的角块：它的颜色与侧面一致。把整个魔方向左转，让它在前左方。|次は正しい位置にあるコーナーを探そう。色が横の面と同じだよ。キューブ全体を左へ回して、手前左に持ってこよう。
Now find the corner that’s home: its colours match the sides. Turn the whole cube to the right so it’s at the front left.|Nawr chwilia am y gornel sydd yn ei lle: mae ei lliwiau’n cyfateb i’r ochrau. Troa’r ciwb cyfan i’r dde fel ei bod ar y blaen ar y chwith.|Ahora busca la esquina que está en su sitio: sus colores coinciden con los lados. Gira todo el cubo a la derecha para que quede delante a la izquierda.|现在找到已归位的角块：它的颜色与侧面一致。把整个魔方向右转，让它在前左方。|次は正しい位置にあるコーナーを探そう。色が横の面と同じだよ。キューブ全体を右へ回して、手前左に持ってこよう。
Now the other hand|Nawr y llaw arall|Ahora la otra mano|现在换另一只手|今度は反対の手
One Righty backwards, and it’s in. That would have been five Rightys.|Un Righty tuag yn ôl, ac mae i mewn. Byddai hynny wedi bod yn bum Righty.|Un Righty al revés y está dentro. Habrían sido cinco Rightys.|一次反向 Righty 就放入了。否则要做五次 Righty。|Rightyの逆1回で入ったね。普通ならRighty5回だったよ。
One Sune, and the top is yellow.|Un Sune, ac mae’r brig yn felyn.|Un Sune y la cara superior es amarilla.|一次 Sune，顶面就全黄了。|Sune1回で、上が黄色に。
One is home, at the front left. One go moves the other three.|Mae un yn ei lle, ar y blaen ar y chwith. Mae un cynnig yn symud y tair arall.|Una está en su sitio, delante a la izquierda. Una vez mueve las otras tres.|有一个已归位，在前左方。做一次就移动另外三个。|1つは手前左で正しい位置にあるよ。1回で残りの3つが動くよ。
One more turn, and it can go in.|Un tro arall, a gall fynd i mewn.|Un giro más y puede entrar.|再转一次就能放入。|あと1回で入れられるよ。
One side has two corners the same colour. Turn the top until that side is at the back.|Mae gan un ochr ddwy gornel o’r un lliw. Troa’r brig nes bod yr ochr honno yn y cefn.|Un lado tiene dos esquinas del mismo color. Gira la capa superior hasta que ese lado quede atrás.|有一侧的两个角块颜色相同。转动顶层，让那一侧在后面。|コーナーが2つ同じ色の面があるよ。その面が奥に来るまで上面を回そう。
One side is finished|Mae un ochr wedi’i gorffen|Un lado está terminado|一侧已完成|1つの面が完成
One turn of the top, then Left Sune.|Un tro o’r brig, yna Sune Chwith.|Un giro de la capa superior y luego Sune izquierdo.|转一次顶层，再做左手 Sune。|上面を1回まわして、左Sune。
One turn of the top, then Sune.|Un tro o’r brig, yna Sune.|Un giro de la capa superior y luego Sune.|转一次顶层，再做 Sune。|上面を1回まわして、Sune。
One yellow corner|Un gornel felen|Una esquina amarilla|一个黄色角块|黄色いコーナーが1つ
One yellow corner: turn the top until it’s at the front left. If the corner beside it has yellow facing you, do Sune.|Un gornel felen: troa’r brig nes ei bod ar y blaen ar y chwith. Os yw melyn y gornel wrth ei hochr yn dy wynebu, gwna Sune.|Una esquina amarilla: gira la capa superior hasta que quede delante a la izquierda. Si la esquina de al lado tiene el amarillo hacia ti, haz Sune.|一个黄色角块：转动顶层，让它在前左方。如果旁边角块的黄色朝向你，做 Sune。|黄色いコーナーが1つ：手前左に来るまで上面を回そう。となりのコーナーの黄色が自分を向いていたらSune。
Only the order matters until the end. One turn of the bottom puts them all right.|Dim ond y drefn sy’n bwysig tan y diwedd. Mae un tro o’r gwaelod yn eu cywiro i gyd.|Hasta el final solo importa el orden. Un giro de la capa inferior las coloca todas bien.|到最后之前，只有顺序重要。转一次底层就全部对好了。|最後までは順番だけが大事。下の段を1回まわせば全部合うよ。
Open the gap|Agor y bwlch|Abre el hueco|打开空位|すき間を開けよう
Open the gap.|Agor y bwlch.|Abre el hueco.|打开空位。|すき間を開けよう。
Open their gap, slide them over it and close it. Then find the next two.|Agor eu bwlch, llithro nhw drosto a’i gau. Yna chwilia am y ddau nesaf.|Abre su hueco, deslízalas encima y ciérralo. Luego busca las dos siguientes.|打开它们的空位，滑到上方，再合上。然后找下两个。|すき間を開けて、上にすべらせて、閉じよう。それから次の2つを探そう。
Open, slide, close.|Agor, llithro, cau.|Abrir, deslizar, cerrar.|打开、滑动、合上。|開ける、すべらせる、閉じる。
Opening the gap once can turn two awkward ones into two that are ready.|Gall agor y bwlch unwaith droi dau ddarn lletchwith yn ddau sy’n barod.|Abrir el hueco una vez puede convertir dos piezas difíciles en dos listas.|打开一次空位，就能把两个难办的变成准备好的。|すき間を1回開けるだけで、やりにくい2つが準備のできた2つになることもあるよ。
Point the L to the back and the left first, just as you do now.|Pwyntia’r L i’r cefn a’r chwith yn gyntaf, yn union fel rwyt ti’n ei wneud nawr.|Primero apunta la L atrás y a la izquierda, igual que ahora.|先让 L 形指向后面和左边，和现在的做法一样。|今までと同じように、先にL字を奥と左に向けよう。
Put any white edge into the bottom, with white facing down. The first can go anywhere.|Rho unrhyw ymyl wen yn y gwaelod, gyda gwyn yn wynebu i lawr. Gall y cyntaf fynd i unrhyw le.|Pon cualquier arista blanca en la base, con el blanco hacia abajo. La primera puede ir donde quieras.|把任意一个白色棱块放到底部，白色朝下。第一个可以放在任何位置。|どれでもいいので、白いエッジを白を下にして底に入れよう。1つ目はどこでもいいよ。
Put the white corner in|Rho’r gornel wen i mewn|Coloca la esquina blanca|放入白色角块|白いコーナーを入れよう
Quick finish|Gorffeniad cyflym|Final rápido|快速收尾|素早い仕上げ
Righty backwards|Righty tuag yn ôl|Righty al revés|反向 Righty|Rightyの逆
Righty backwards drops it straight in: U R U′ R′.|Mae Righty tuag yn ôl yn ei rhoi yn syth i mewn: U R U′ R′.|Righty al revés la mete directamente: U R U′ R′.|反向 Righty 直接把它放入：U R U′ R′。|Rightyの逆でそのまま入るよ：U R U′ R′。
Righty backwards, between F and F′.|Righty tuag yn ôl, rhwng F ac F′.|Righty al revés, entre F y F′.|在 F 和 F′ 之间做反向 Righty。|FとF′の間に、Rightyの逆。
Righty, or Righty backwards.|Righty, neu Righty tuag yn ôl.|Righty, o Righty al revés.|Righty，或者反向 Righty。|Rightyか、Rightyの逆。
Same shape, any side. Look at the top, not the front.|Yr un siâp, unrhyw ochr. Edrycha ar y brig, nid y blaen.|La misma forma, cualquier lado. Mira arriba, no delante.|形状相同，任意一侧。看顶面，不看前面。|同じ形なら、どの面からでも。手前ではなく上を見よう。
Slide it again|Ei lithro eto|Deslízala otra vez|再滑动一次|もう一度すべらせよう
Slide the top|Llithro’r brig|Desliza la capa superior|滑动顶层|上面をすべらせよう
Slide them across|Eu llithro ar draws|Deslízalas|把它们滑过去|すべらせて運ぼう
So this is one for Niklas.|Felly mae hon yn un i Niklas.|Así que esta es para Niklas.|所以这个要用 Niklas。|だから、これはNiklasの出番。
Solved, with no twisting at all.|Wedi’i ddatrys, heb droelli o gwbl.|Resuelto, sin girar ninguna esquina.|还原了，完全不用扭转角块。|ひねらずに完成。
Some take two. Keep the same corner at the front left for both.|Mae rhai angen dau. Cadwa’r un gornel ar y blaen ar y chwith ar gyfer y ddau.|Algunos necesitan dos. Mantén la misma esquina delante a la izquierda en ambos.|有时需要两次。两次都让同一个角块留在前左方。|2回必要なこともあるよ。2回とも同じコーナーを手前左にしておこう。
Straight from an L to the cross. The usual way takes twelve turns.|Yn syth o L i’r groes. Mae’r ffordd arferol yn cymryd deuddeg tro.|Directo de una L a la cruz. De la forma habitual son doce giros.|从 L 形直接到十字。平常的方法要十二步。|L字から直接クロスへ。いつもの方法だと12手だよ。
Straight in, with no daisy.|Yn syth i mewn, heb lygad y dydd.|Directa, sin margarita.|直接放入，不用小花。|デイジーなしで、そのまま入れよう。
Straight underneath, no daisy.|Yn syth oddi tano, dim llygad y dydd.|Directo abajo, sin margarita.|直接到底部，不用小花。|デイジーなしで、そのまま下へ。
Sune, then Left Sune. The corners come back, and three edges have moved.|Sune, yna Sune Chwith. Mae’r corneli’n dod yn ôl, ac mae tair ymyl wedi symud.|Sune y luego Sune izquierdo. Las esquinas vuelven y se han movido tres aristas.|先 Sune，再左手 Sune。角块回到原位，三个棱块移动了。|Suneのあと左Sune。コーナーは元に戻り、エッジが3つ動いたよ。
Take it out|Ei dynnu allan|Sácala|把它取出来|取り出そう
That side is at the back, so it’s time for the quick finish.|Mae’r ochr honno yn y cefn, felly mae’n bryd gwneud y gorffeniad cyflym.|Ese lado está atrás, así que toca el final rápido.|那一侧在后面，所以可以做快速收尾了。|その面が奥に来たので、素早い仕上げをしよう。
That’s all there is to it: take out, get ready, put in.|Dyna’r cyfan: tynnu allan, paratoi, rhoi i mewn.|Eso es todo: sacar, preparar, meter.|就是这样：取出、准备、放入。|これだけだよ：出す、準備する、入れる。
That’s one ordinary Righty. Righty backwards is for when white faces you.|Un Righty arferol ydy hwnnw. Mae Righty tuag yn ôl ar gyfer pan fydd gwyn yn dy wynebu.|Es un Righty normal. Righty al revés es para cuando el blanco mira hacia ti.|这是一次普通的 Righty。白色朝向你时才用反向 Righty。|これは普通のRighty1回。Rightyの逆は、白が自分を向いているときだよ。
The bottom can turn whenever you like. Bring the gap to the piece, then turn it in.|Gall y gwaelod droi pryd bynnag y mynni di. Tyrd â’r bwlch at y darn, yna troa fe i mewn.|La base puede girar cuando quieras. Lleva el hueco hasta la pieza y métela girando.|底层随时可以转。把空位转到块的下方，再把它转进去。|下の段はいつ回してもいいよ。すき間をピースのところへ持ってきて、回して入れよう。
The corners are right. They may need the top turning, but that can wait.|Mae’r corneli’n iawn. Efallai y bydd angen troi’r brig, ond gall hynny aros.|Las esquinas están bien. Quizá haya que girar la capa superior, pero puede esperar.|角块对了。可能还需要转顶层，但可以先等等。|コーナーは合ったよ。上面を回す必要があるかもしれないけれど、あとでいいよ。
The front left corner has yellow facing left. That’s Sune, then look again.|Mae melyn y gornel flaen chwith yn wynebu’r chwith. Sune ydy honno, yna edrycha eto.|La esquina delantera izquierda tiene el amarillo hacia la izquierda. Es Sune y luego mira otra vez.|前左角块的黄色朝左。做 Sune，再看一次。|手前左のコーナーの黄色が左を向いているね。Suneをして、もう一度見よう。
The front left corner has yellow facing you. That’s Sune, then look again.|Mae melyn y gornel flaen chwith yn dy wynebu. Sune ydy honno, yna edrycha eto.|La esquina delantera izquierda tiene el amarillo hacia ti. Es Sune y luego mira otra vez.|前左角块的黄色朝向你。做 Sune，再看一次。|手前左のコーナーの黄色が自分を向いているね。Suneをして、もう一度見よう。
The front middle matches the corners on the left, so it’s Sune, then Left Sune.|Mae canol y blaen yn cyfateb i’r corneli ar y chwith, felly Sune, yna Sune Chwith.|La pieza central delantera coincide con las esquinas de la izquierda, así que Sune y luego Sune izquierdo.|前面中间的颜色与左边角块一致，所以先 Sune，再左手 Sune。|手前の真ん中が左のコーナーと同じ色なので、Suneのあと左Sune。
The front middle matches the corners on the right, so it’s Left Sune, then Sune.|Mae canol y blaen yn cyfateb i’r corneli ar y dde, felly Sune Chwith, yna Sune.|La pieza central delantera coincide con las esquinas de la derecha, así que Sune izquierdo y luego Sune.|前面中间的颜色与右边角块一致，所以先左手 Sune，再 Sune。|手前の真ん中が右のコーナーと同じ色なので、左SuneのあとSune。
The pair goes over the open gap.|Mae’r pâr yn mynd dros y bwlch agored.|La pareja va encima del hueco abierto.|这一对移到打开的空位上方。|ペアを、開いたすき間の上へ。
The quick way is no use here: it would only make an L. A line still wants F, Righty, F′.|Dydy’r ffordd gyflym ddim o werth yma: byddai’n gwneud L yn unig. Mae llinell yn dal i fod angen F, Righty, F′.|La forma rápida no sirve aquí: solo haría una L. Una línea sigue necesitando F, Righty, F′.|快速方法在这里没用：只会变成 L 形。一字仍然要用 F、Righty、F′。|ここでは素早い方法は使えないよ。L字になるだけ。直線にはF、Righty、F′が必要。
The same turn again.|Yr un tro eto.|El mismo giro otra vez.|再做一次同样的转动。|同じ回転をもう一度。
The top is nearly back.|Mae’r brig bron yn ôl.|La parte superior casi ha vuelto.|顶层快恢复了。|上面はもうすぐ元に戻るよ。
The top isn’t all yellow|Dydy’r brig ddim i gyd yn felyn|La cara superior no es toda amarilla|顶面不全是黄色|上が全部黄色ではない
The top wasn’t all yellow, so that one was Niklas, and the twisting comes after.|Doedd y brig ddim i gyd yn felyn, felly Niklas oedd hwnnw, ac mae’r troelli’n dod wedyn.|La cara superior no era toda amarilla, así que esa era para Niklas, y después viene girar las esquinas.|顶面不全是黄色，所以要用 Niklas，之后再扭转角块。|上が全部黄色ではなかったので、これはNiklas。ひねるのはそのあとだよ。
The whole top should be yellow, with the two layers below still whole.|Dylai’r brig cyfan fod yn felyn, a’r ddwy haen oddi tano’n dal yn gyfan.|Toda la cara superior debería ser amarilla, con las dos capas de debajo todavía enteras.|整个顶面应该是黄色，下面两层仍然完整。|上面が全部黄色で、下の2段もそのままのはずだよ。
The yellow is here|Mae’r melyn yma|El amarillo está aquí|黄色在这里|黄色はここ
Then look at them again.|Yna edrycha arnyn nhw eto.|Luego míralas otra vez.|然后再看看它们。|それからもう一度見よう。
These two match|Mae’r ddau hyn yn cyfateb|Estas dos coinciden|这两个一致|この2つが合う
They come out ready to meet.|Maen nhw’n dod allan yn barod i gwrdd.|Salen listas para juntarse.|它们出来时就准备好会合了。|出てくると、合わさる準備ができているよ。
They don’t have to touch first. Look for two that will meet when the top slides.|Does dim rhaid iddyn nhw gyffwrdd yn gyntaf. Chwilia am ddau fydd yn cwrdd pan fydd y brig yn llithro.|No hace falta que se toquen antes. Busca dos que se junten al deslizar la capa superior.|它们不必先碰在一起。找两个在顶层滑动时会相遇的。|先にくっついていなくても大丈夫。上面をすべらせると合わさる2つを探そう。
They go in together.|Maen nhw’n mynd i mewn gyda’i gilydd.|Entran juntas.|它们一起放入。|2つ一緒に入るよ。
They meet over the open gap.|Maen nhw’n cwrdd dros y bwlch agored.|Se juntan encima del hueco abierto.|它们在打开的空位上方会合。|開いたすき間の上で合わさるよ。
They’ll meet on the way in|Byddan nhw’n cwrdd ar y ffordd i mewn|Se juntarán al entrar|它们会在放入时会合|入るときに合わさるよ
They’re a pair|Pâr ydyn nhw|Son una pareja|它们是一对|ペアになっているよ
They’re in the right order, so turning the bottom lines them all up at once.|Maen nhw yn y drefn gywir, felly mae troi’r gwaelod yn eu halinio i gyd ar unwaith.|Están en el orden correcto, así que al girar la base se alinean todas a la vez.|顺序是对的，所以转动底层就能一次全部对齐。|順番は合っているので、下の段を回せば一度に全部そろうよ。
This changes how they sit.|Mae hyn yn newid sut maen nhw’n eistedd.|Esto cambia cómo están colocadas.|这会改变它们的摆放方式。|これで並び方が変わるよ。
This side is finished|Mae’r ochr hon wedi’i gorffen|Este lado está terminado|这一侧已完成|この面は完成
This takes it out of the way.|Mae hyn yn ei symud o’r ffordd.|Esto la aparta.|这会让它让开。|これでよけられるよ。
Turn it in|Ei droi i mewn|Métela girando|把它转进去|回して入れよう
Turn the bottom until the right gap is under the piece, then turn it in.|Troa’r gwaelod nes bod y bwlch cywir o dan y darn, yna troa fe i mewn.|Gira la base hasta que el hueco correcto quede bajo la pieza y métela girando.|转动底层，让正确的空位在块的下方，再把它转进去。|正しいすき間がピースの下に来るまで下の段を回して、回し入れよう。
Turn the top if it needs it, and the cube is solved.|Troa’r brig os oes angen, ac mae’r ciwb wedi’i ddatrys.|Gira la capa superior si hace falta y el cubo estará resuelto.|如有需要，转动顶层，魔方就还原了。|必要なら上面を回せば、キューブは完成。
Turn the top until it’s at the front left.|Troa’r brig nes ei bod ar y blaen ar y chwith.|Gira la capa superior hasta que quede delante a la izquierda.|转动顶层，直到它在前左方。|手前左に来るまで上面を回そう。
Turn the top until it’s at the front right.|Troa’r brig nes ei bod ar y blaen ar y dde.|Gira la capa superior hasta que quede delante a la derecha.|转动顶层，直到它在前右方。|手前右に来るまで上面を回そう。
Turn the top until that side is at the back.|Troa’r brig nes bod yr ochr honno yn y cefn.|Gira la capa superior hasta que ese lado quede atrás.|转动顶层，让那一侧在后面。|その面が奥に来るまで上面を回そう。
Turn the top until the front left corner has yellow facing you.|Troa’r brig nes bod melyn y gornel flaen chwith yn dy wynebu.|Gira la capa superior hasta que la esquina delantera izquierda tenga el amarillo hacia ti.|转动顶层，直到前左角块的黄色朝向你。|手前左のコーナーの黄色が自分を向くまで上面を回そう。
Turn the top until the front left corner has yellow facing left.|Troa’r brig nes bod melyn y gornel flaen chwith yn wynebu’r chwith.|Gira la capa superior hasta que la esquina delantera izquierda tenga el amarillo hacia la izquierda.|转动顶层，直到前左角块的黄色朝左。|手前左のコーナーの黄色が左を向くまで上面を回そう。
Turn the top yellow|Troi’r brig yn felyn|Pon la cara superior amarilla|让顶面变黄|上を黄色にしよう
Turn the whole cube so the corner that’s home is at the front left.|Troa’r ciwb cyfan fel bod y gornel sydd yn ei lle ar y blaen ar y chwith.|Gira todo el cubo para que la esquina que está en su sitio quede delante a la izquierda.|转动整个魔方，让已归位的角块在前左方。|正しい位置にあるコーナーが手前左に来るようにキューブ全体を回そう。
Two corners match|Mae dwy gornel yn cyfateb|Dos esquinas coinciden|两个角块一致|コーナーが2つ合っている
Two yellow corners|Dwy gornel felen|Dos esquinas amarillas|两个黄色角块|黄色いコーナーが2つ
Two yellow corners take two goes. The first Sune leaves you with one.|Mae angen dau gynnig ar ddwy gornel felen. Mae’r Sune cyntaf yn gadael un i ti.|Dos esquinas amarillas necesitan dos veces. El primer Sune te deja una.|两个黄色角块需要做两次。第一次 Sune 后剩下一个。|黄色いコーナーが2つなら2回。1回目のSuneで1つになるよ。
Two: turn the top until the front left corner has yellow facing you. Do Sune, then look again.|Dwy: troa’r brig nes bod melyn y gornel flaen chwith yn dy wynebu. Gwna Sune, yna edrycha eto.|Dos: gira la capa superior hasta que la esquina delantera izquierda tenga el amarillo hacia ti. Haz Sune y mira otra vez.|两个：转动顶层，直到前左角块的黄色朝向你。做 Sune，再看一次。|2個：手前左のコーナーの黄色が自分を向くまで上面を回そう。Suneをして、もう一度見よう。
When all four are in, turn the bottom until every side matches its centre.|Pan fydd y pedair i mewn, troa’r gwaelod nes bod pob ochr yn cyfateb i’w chanol.|Cuando estén las cuatro dentro, gira la base hasta que cada lado coincida con su centro.|四个都放好后，转动底层，直到每个侧面都与中心块一致。|4つとも入ったら、横の色が全部センターと合うまで下の段を回そう。
When no two match, the first go gives you a side that does.|Pan nad oes dwy’n cyfateb, mae’r cynnig cyntaf yn rhoi ochr i ti sy’n cyfateb.|Cuando no hay dos que coincidan, la primera vez te da un lado que sí.|没有两个一致时，第一次之后会得到一致的一侧。|合う2つがないときは、1回目で合う面ができるよ。
Wherever the gap is, bring it to the front right and look for white.|Ble bynnag mae’r bwlch, tyrd ag ef i’r blaen ar y dde a chwilia am wyn.|Esté donde esté el hueco, ponlo delante a la derecha y busca el blanco.|无论空位在哪里，都把它转到前右方，再找白色。|すき間がどこにあっても、手前右に持ってきて白を探そう。
Which way do the edges go?|Pa ffordd mae’r ymylon yn mynd?|¿Hacia dónde van las aristas?|棱块往哪边走？|エッジはどっちへ動く？
White faces right|Mae’r gwyn yn wynebu’r dde|El blanco mira a la derecha|白色朝右|白が右を向いている
White faces right: do one ordinary Righty.|Gwyn yn wynebu’r dde: gwna un Righty arferol.|El blanco mira a la derecha: haz un Righty normal.|白色朝右：做一次普通的 Righty。|白が右向き：普通のRightyを1回。
White faces the front|Mae’r gwyn yn wynebu’r blaen|El blanco mira al frente|白色朝前|白が手前を向いている
White faces you: do Righty backwards, U R U′ R′.|Gwyn yn dy wynebu: gwna Righty tuag yn ôl, U R U′ R′.|El blanco mira hacia ti: haz Righty al revés, U R U′ R′.|白色朝向你：做反向 Righty，U R U′ R′。|白が自分向き：Rightyの逆、U R U′ R′。
White on the right is still one ordinary Righty. Always look first.|Mae gwyn ar y dde yn dal i fod yn un Righty arferol. Edrycha yn gyntaf bob tro.|El blanco a la derecha sigue siendo un Righty normal. Mira siempre primero.|白色朝右仍是一次普通的 Righty。总要先看清楚。|白が右なら、やはり普通のRighty1回。いつも先に見よう。
White on top: that one still takes three Rightys.|Gwyn ar y brig: mae honno’n dal i fod angen tri Righty.|Blanco arriba: esa sigue necesitando tres Rightys.|白色朝上：仍然需要三次 Righty。|白が上：これはやはりRightyが3回必要。
You can finish from a yellow top. With Yellow with Sune, the last layer takes about 55 turns. The usual way takes about 69.|Gelli di orffen o frig melyn. Gyda Melyn gyda Sune, mae’r haen olaf yn cymryd tua 55 tro. Mae’r ffordd arferol yn cymryd tua 69.|Sabes terminar desde una cara superior amarilla. Con Amarillo con Sune, la última capa lleva unos 55 giros. De la forma habitual son unos 69.|你能从黄色顶面完成还原。配合“用 Sune 完成黄色面”，最后一层大约 55 步。平常的方法大约 69 步。|黄色い上面から仕上げられるね。「Suneで黄色をそろえる」と合わせると最後の段は約55手。いつもの方法だと約69手だよ。
You can make the white cross without the daisy. It’s how nearly everyone fast starts a cube.|Gelli di wneud y groes wen heb lygad y dydd. Dyna sut mae bron pawb cyflym yn dechrau ciwb.|Sabes hacer la cruz blanca sin la margarita. Así empieza casi todo el que resuelve rápido.|你不用小花就能拼白色十字。几乎所有速拧玩家都是这样开始的。|デイジーなしで白クロスを作れるね。速い人のほとんどがこう始めるよ。
You can put a corner and its edge in together. All four take about 30 turns. One layer at a time takes about 90.|Gelli di roi cornel a’i hymyl i mewn gyda’i gilydd. Mae’r pedair yn cymryd tua 30 tro. Mae un haen ar y tro yn cymryd tua 90.|Sabes meter una esquina y su arista juntas. Las cuatro parejas llevan unos 30 giros. Capa a capa son unos 90.|你能把角块和它的棱块一起放入。四组大约 30 步。逐层做大约 90 步。|コーナーとエッジを一緒に入れられるね。4組で約30手。1段ずつだと約90手だよ。
You can spot an all-yellow top and finish the cube from there. It comes up about once in 40 cubes, and saves the whole of the last lesson when it does.|Gelli di sylwi ar frig cwbl felyn a gorffen y ciwb o’r fan honno. Mae’n digwydd tua unwaith mewn 40 ciwb, ac yn arbed y wers olaf gyfan pan fydd yn digwydd.|Sabes reconocer una cara superior toda amarilla y terminar el cubo desde ahí. Sale más o menos una vez cada 40 cubos y ahorra toda la última lección.|你能认出全黄的顶面，并从那里完成魔方。大约每 40 次出现一次，出现时能省去最后一课的全部步骤。|上が全部黄色の形を見つけて、そこから完成できるね。約40回に1回出てきて、最後のレッスンをまるごと省けるよ。
You can tell an L from a line and pick the right turns. That saves a whole go whenever you see an L.|Gelli di wahaniaethu rhwng L a llinell a dewis y troadau cywir. Mae hynny’n arbed cynnig cyfan bob tro y gweli di L.|Sabes distinguir una L de una línea y elegir los giros correctos. Eso ahorra una vuelta entera cada vez que ves una L.|你能分清 L 形和一字，并选对步骤。每次看到 L 形都能少做一整次。|L字と直線を見分けて、正しい手順を選べるね。L字のたびに1回分省けるよ。
You can tell which way to go just by looking. That saves 16 turns every time white faces the front.|Gelli di ddweud pa ffordd i fynd dim ond drwy edrych. Mae hynny’n arbed 16 tro bob tro mae gwyn yn wynebu’r blaen.|Sabes qué camino tomar con solo mirar. Eso ahorra 16 giros cada vez que el blanco mira al frente.|你一看就知道该怎么做。每次白色朝前都能省 16 步。|見るだけでどちらか分かるね。白が手前を向くたびに16手省けるよ。
You can turn the whole top yellow in two goes at most. Now learn Corners, then edges to finish from there.|Gelli di droi’r brig cyfan yn felyn mewn dau gynnig ar y mwyaf. Nawr dysga Corneli, yna ymylon i orffen o’r fan honno.|Sabes poner amarilla toda la cara superior en dos veces como mucho. Ahora aprende Esquinas, luego aristas para terminar desde ahí.|你最多做两次就能让整个顶面变黄。现在学习“先角块，再棱块”，从那里完成还原。|多くて2回で上を全部黄色にできるね。次は「コーナー、次にエッジ」で仕上げを覚えよう。
You should have the white layer and the middle layer finished together, without putting the corners in first.|Dylet ti fod wedi gorffen yr haen wen a’r haen ganol gyda’i gilydd, heb roi’r corneli i mewn yn gyntaf.|Deberías tener terminadas juntas la capa blanca y la central, sin haber metido antes las esquinas.|白色层和中层应该一起完成了，不必先放角块。|先にコーナーを入れなくても、白い段と中段が一緒に完成しているはずだよ。
You should see a yellow cross in one go, with the two layers below still whole.|Dylet ti weld croes felen ar un cynnig, a’r ddwy haen oddi tani’n dal yn gyfan.|Deberías ver una cruz amarilla de una vez, con las dos capas de debajo todavía enteras.|你应该一次就看到黄色十字，下面两层仍然完整。|1回で黄クロスができて、下の2段もそのままのはずだよ。
I did it with Sune|Fe wnes i hynny gyda Sune|Lo hice con Sune|我用 Sune 做到了|Suneでできた
I finished it this way|Fe wnes i ei orffen fel hyn|Lo terminé así|我这样完成了|この方法で完成させた
I put them in together|Fe roddais i nhw i mewn gyda’i gilydd|Las metí juntas|我把它们一起放入了|一緒に入れられた
I used the quick L|Fe ddefnyddiais i’r L gyflym|Usé la L rápida|我用了快速 L 形|素早いL字を使えた
I used the quick corner|Fe ddefnyddiais i’r gornel gyflym|Usé la esquina rápida|我用了快速角块|素早いコーナーを使えた
I used the quick cross|Fe ddefnyddiais i’r groes gyflym|Usé la cruz rápida|我用了快速十字|素早いクロスを使えた
I used the quick finish|Fe ddefnyddiais i’r gorffeniad cyflym|Usé el final rápido|我用了快速收尾|素早い仕上げを使えた
It’s solved!|Mae wedi’i ddatrys!|¡Está resuelto!|还原了！|完成！
The first two layers are done.|Mae’r ddwy haen gyntaf wedi’u gorffen.|Las dos primeras capas están terminadas.|前两层完成了。|最初の2段が完成。
The top is all yellow.|Mae’r brig i gyd yn felyn.|La cara superior es toda amarilla.|顶面全黄了。|上が全部黄色になった。
Turn the back to the left: B.|Troa’r cefn i’r chwith: B.|Gira la cara trasera a la izquierda: B.|把后面向左转：B。|奥の面を左へ回そう：B。
First, line things up.|Yn gyntaf, alinia bethau.|Primero, alinéalas.|先对齐。|まず、そろえよう。
They’re side by side and they match.|Maen nhw ochr yn ochr ac yn cyfateb.|Están juntas y coinciden.|它们相邻且颜色一致。|となり合って、色も合っているよ。
They aren’t touching, but one slide will bring them together.|Dydyn nhw ddim yn cyffwrdd, ond bydd un llithriad yn dod â nhw at ei gilydd.|No se tocan, pero un deslizamiento las juntará.|它们没有碰到，但滑动一次就会合在一起。|離れているけれど、1回すべらせれば合わさるよ。
They’re both on top, but they can’t go in like this.|Mae’r ddau ar y brig, ond allan nhw ddim mynd i mewn fel hyn.|Las dos están arriba, pero así no pueden entrar.|它们都在顶层，但这样不能放入。|2つとも上にあるけれど、このままでは入らないよ。
The corner is in the gap without its edge.|Mae’r gornel yn y bwlch heb ei hymyl.|La esquina está en el hueco sin su arista.|角块在空位里，但没有它的棱块。|コーナーだけがすき間に入っていて、エッジがないよ。
The edge is in the gap without its corner.|Mae’r ymyl yn y bwlch heb ei chornel.|La arista está en el hueco sin su esquina.|棱块在空位里，但没有它的角块。|エッジだけがすき間に入っていて、コーナーがないよ。
Its gap is ready, so it goes straight in, white underneath.|Mae ei bwlch yn barod, felly mae’n mynd yn syth i mewn, gwyn oddi tano.|Su hueco está listo, así que entra directa, con el blanco debajo.|它的空位准备好了，所以直接放入，白色朝下。|すき間の準備ができているので、白を下にしてそのまま入るよ。
The first one can go anywhere.|Gall y cyntaf fynd i unrhyw le.|La primera puede ir donde quieras.|第一个可以放在任何位置。|1つ目はどこでもいいよ。
The whole top is yellow. Use the quick finish for the corners, then put Sune and Left Sune together to move only the edges. There’s nothing new left to remember.|Mae’r brig cyfan yn felyn. Defnyddia’r gorffeniad cyflym ar gyfer y corneli, yna rho Sune a Sune Chwith at ei gilydd i symud yr ymylon yn unig. Does dim byd newydd ar ôl i’w gofio.|Toda la cara superior es amarilla. Usa el final rápido para las esquinas y luego junta Sune y Sune izquierdo para mover solo las aristas. Ya no queda nada nuevo que recordar.|整个顶面是黄色。用快速收尾对好角块，再把 Sune 和左手 Sune 连起来，只移动棱块。没有新的要记了。|上面が全部黄色。素早い仕上げでコーナーをそろえ、Suneと左Suneを続けてエッジだけを動かそう。もう新しく覚えることはないよ。
It can’t go straight in from here, so turn it out first.|All e ddim mynd yn syth i mewn o’r fan hon, felly troa fe allan yn gyntaf.|Desde aquí no puede entrar directa, así que sácala primero.|从这里不能直接放入，所以先把它转出来。|ここからはそのまま入らないので、先に外へ出そう。
Turn the bottom until its gap, marked underneath, is at the front.|Troa’r gwaelod nes bod ei fwlch, sydd wedi’i farcio oddi tano, ar y blaen.|Gira la base hasta que su hueco, marcado debajo, quede delante.|转动底层，直到底部标出的空位在前面。|下に印のあるすき間が手前に来るまで、下の段を回そう。
Turn the cube left.|Troa’r ciwb cyfan i’r chwith.|Gira todo el cubo a la izquierda.|把整个魔方向左转。|キューブ全体を左へ回そう。
Turn the cube right.|Troa’r ciwb cyfan i’r dde.|Gira todo el cubo a la derecha.|把整个魔方向右转。|キューブ全体を右へ回そう。
Turn the cube left, twice.|Troa’r ciwb cyfan i’r chwith, ddwywaith.|Gira todo el cubo a la izquierda, dos veces.|把整个魔方向左转两次。|キューブ全体を左へ2回まわそう。
They come out side by side, and they match.|Maen nhw’n dod allan ochr yn ochr ac yn cyfateb.|Salen juntas y coinciden.|它们出来时相邻，颜色也一致。|となり合って出てきて、色も合っているよ。
At the front left, the one beside it wouldn’t have yellow facing you. So bring it to the front right, for your left hand.|Ar y blaen ar y chwith, fyddai melyn yr un wrth ei hochr ddim yn dy wynebu. Felly tyrd â hi i’r blaen ar y dde, ar gyfer dy law chwith.|Delante a la izquierda, la de al lado no tendría el amarillo hacia ti. Así que ponla delante a la derecha, para tu mano izquierda.|放在前左方时，旁边那个的黄色不会朝向你。所以把它转到前右方，用左手来做。|手前左だと、となりの黄色が自分を向かないよ。だから手前右に持ってきて、左手でやろう。
Turn the whole cube so the gap it’s in is at the front right.|Troa’r ciwb cyfan fel bod y bwlch mae ynddo ar y blaen ar y dde.|Gira todo el cubo para que el hueco donde está quede delante a la derecha.|转动整个魔方，让它所在的空位在前右方。|はまっているすき間が手前右に来るようにキューブ全体を回そう。
Turn the bottom again. Every side should match.|Troa’r gwaelod eto. Dylai pob ochr gyfateb.|Gira la base otra vez. Todos los lados deberían coincidir.|再转一次底层。每个侧面都应该一致。|下の段をもう1回まわそう。全部の面が合うはずだよ。
Make room for it|Gwneud lle iddo|Hazle sitio|给它腾出位置|場所を空けよう
One that’s already in moves out of the way for a moment. It goes back when this one goes in.|Mae un sydd i mewn yn barod yn symud o’r ffordd am eiliad. Mae’n mynd yn ôl pan fydd hwn yn mynd i mewn.|Una que ya está colocada se aparta un momento. Vuelve cuando entra esta.|已经放好的一个会暂时让开。这个放入时，它会回到原位。|もう入っている1つが少しだけよけるよ。これが入ると元に戻るよ。
Go back|Mynd yn ôl|Vuelve atrás|退回去|戻ろう
That turn moved something that was already done.|Symudodd y tro hwnnw rywbeth oedd wedi’i orffen yn barod.|Ese giro ha movido algo que ya estaba hecho.|那一步动了已经完成的部分。|今の回転で、もうできていた部分が動いたよ。
One of the pieces you need is stuck in this gap.|Mae un o’r darnau sydd eu hangen arnat yn sownd yn y bwlch hwn.|Una de las piezas que necesitas está atascada en este hueco.|你需要的其中一个卡在这个空位里。|必要なピースの1つが、このすき間にはまっているよ。
They’re both in the gap, but the wrong way round.|Mae’r ddau yn y bwlch, ond y ffordd anghywir.|Las dos están en el hueco, pero mal orientadas.|它们都在空位里，但方向不对。|2つともすき間に入っているけれど、向きがちがうよ。
That turn isn’t part of it.|Dydy’r tro hwnnw ddim yn rhan ohono.|Ese giro no forma parte de la secuencia.|这一步不在其中。|その回転は手順に入っていないよ。
No side is finished|Does dim ochr wedi’i gorffen|Ningún lado está terminado|没有一侧完成|そろった面がない
Do Sune, then Left Sune from any side. Then one will be.|Gwna Sune, yna Sune Chwith o unrhyw ochr. Yna bydd un wedi’i gorffen.|Haz Sune y luego Sune izquierdo desde cualquier lado. Entonces habrá uno.|从任意一侧先做 Sune，再做左手 Sune。之后就会有一侧完成。|どの面からでも、Suneのあと左Suneをしよう。1つそろうよ。
All yellow, but none are home|Popeth yn felyn, ond does dim un yn ei lle|Todo amarillo, pero ninguna está en su sitio|全是黄色，但没有一个归位|全部黄色だけど、正しい位置のものがない
Do it from any side, and one will be.|Gwna hynny o unrhyw ochr, a bydd un yn ei lle.|Hazlo desde cualquier lado y una lo estará.|从任意一侧做一次，就会有一个归位。|どの面からでも1回すれば、1つ合うよ。
That was Righty backwards. One turn to finish.|Dyna Righty tuag yn ôl. Un tro i orffen.|Eso fue Righty al revés. Un giro para terminar.|这就是反向 Righty。再转一次就完成。|今のがRightyの逆。あと1回で終わり。
White is on top|Mae’r gwyn ar y brig|El blanco está arriba|白色朝上|白が上を向いている
That one still takes three Rightys.|Mae honno’n dal i fod angen tri Righty.|Esa sigue necesitando tres Rightys.|这个仍然需要三次 Righty。|これはやはりRightyが3回必要。
Now find the corner that’s home: its colours match the sides. Turn the whole cube until it’s at the front left.|Nawr chwilia am y gornel sydd yn ei lle: mae ei lliwiau’n cyfateb i’r ochrau. Troa’r ciwb cyfan nes ei bod ar y blaen ar y chwith.|Ahora busca la esquina que está en su sitio: sus colores coinciden con los lados. Gira todo el cubo hasta que quede delante a la izquierda.|现在找到已归位的角块：它的颜色与侧面一致。转动整个魔方，直到它在前左方。|次は正しい位置にあるコーナーを探そう。色が横の面と同じだよ。手前左に来るまでキューブ全体を回そう。
F, Righty backwards, F′ goes straight to the cross.|Mae F, Righty tuag yn ôl, F′ yn mynd yn syth i’r groes.|F, Righty al revés, F′ va directo a la cruz.|F、反向 Righty、F′ 直接变成十字。|F、Rightyの逆、F′でそのままクロスに。
Front bar. On the left, the middle colour is opposite the corners.|Bar ar y blaen. Ar y chwith, mae lliw’r canol gyferbyn â lliw’r corneli.|Barra delante. A la izquierda, el color del centro es el opuesto al de las esquinas.|前面是一条。左面中间的颜色是两角的对面色。|手前がバー。左は、真ん中の色が角の色の反対色。
Front bar. On the right, the middle colour is opposite the corners.|Bar ar y blaen. Ar y dde, mae lliw’r canol gyferbyn â lliw’r corneli.|Barra delante. A la derecha, el color del centro es el opuesto al de las esquinas.|前面是一条。右面中间的颜色是两角的对面色。|手前がバー。右は、真ん中の色が角の色の反対色。
Headlights on all four sides. Each middle colour is opposite its corners.|Goleuadau blaen ar bob un o’r pedair ochr. Mae pob lliw canol gyferbyn â lliw ei gorneli.|Faros en los cuatro lados. El color de cada centro es el opuesto al de sus esquinas.|四面都有车灯。每面中间的颜色都是两角的对面色。|4面ともヘッドライト。どの面も真ん中の色が角の色の反対色。
Headlights all round. The front and left rows swap middle colours.|Goleuadau blaen yr holl ffordd o gwmpas. Mae’r rhesi blaen a chwith yn cyfnewid lliwiau canol.|Faros en todos los lados. Las filas delantera e izquierda intercambian los colores del centro.|四周都有车灯。前面和左面中间的颜色互换。|全部の面がヘッドライト。手前と左で真ん中の色が入れかわっている。
Back headlights. The front and left pairs meet at their shared corner.|Goleuadau blaen yn y cefn. Mae’r parau blaen a chwith yn cwrdd yn y gornel maen nhw’n ei rhannu.|Faros detrás. Las parejas delantera e izquierda se juntan en la esquina que comparten.|后面有车灯。前面和左面的对子在共用的角相接。|奥がヘッドライト。手前と左のペアが共通の角で出会う。
Back headlights. The front and right pairs meet at their shared corner.|Goleuadau blaen yn y cefn. Mae’r parau blaen a dde’n cwrdd yn y gornel maen nhw’n ei rhannu.|Faros detrás. Las parejas delantera y derecha se juntan en la esquina que comparten.|后面有车灯。前面和右面的对子在共用的角相接。|奥がヘッドライト。手前と右のペアが共通の角で出会う。
Opposite corners on every side, with no matching pairs.|Lliwiau cyferbyn yng nghorneli pob ochr, heb barau sy’n cyfateb.|Esquinas de colores opuestos en todos los lados, sin parejas iguales.|每面两角都是对面色，没有对子。|どの面も両はしが反対色で、ペアなし。
Left headlights. A pair on the left of the front row and the right of the back row.|Goleuadau blaen ar y chwith. Parau ar ochr chwith y rhes flaen ac ochr dde y rhes gefn.|Faros a la izquierda. Parejas a la izquierda de la fila delantera y a la derecha de la fila trasera.|左面有车灯。前面的左边和后面的右边各有一个对子。|左がヘッドライト。手前の面の左と奥の面の右にペア。
Front bar. Each of the other three rows has a pair on its left.|Bar ar y blaen. Mae gan bob un o’r tair rhes arall bâr ar ei chwith.|Barra delante. Cada una de las otras tres filas tiene una pareja a su izquierda.|前面是一条。另外三面的左边各有一个对子。|手前がバー。残りの3面はどれも左にペア。
Left bar. Each of the other three rows has a pair on its right.|Bar ar y chwith. Mae gan bob un o’r tair rhes arall bâr ar ei dde.|Barra a la izquierda. Cada una de las otras tres filas tiene una pareja a su derecha.|左面是一条。另外三面的右边各有一个对子。|左がバー。残りの3面はどれも右にペア。
Left headlights. The only pair is on the left of the front row.|Goleuadau blaen ar y chwith. Mae’r unig bâr ar ochr chwith y rhes flaen.|Faros a la izquierda. La única pareja está a la izquierda de la fila delantera.|左面有车灯。唯一的对子在前面的左边。|左がヘッドライト。ペアは手前の面の左だけ。
Left headlights. The only pair is on the right of the back row.|Goleuadau blaen ar y chwith. Mae’r unig bâr ar ochr dde y rhes gefn.|Faros a la izquierda. La única pareja está a la derecha de la fila trasera.|左面有车灯。唯一的对子在后面的右边。|左がヘッドライト。ペアは奥の面の右だけ。
Left bar. No two stickers match on any of the other three rows.|Bar ar y chwith. Does dim dau sticer yn cyfateb ar yr un o’r tair rhes arall.|Barra a la izquierda. En las otras tres filas no hay dos pegatinas iguales.|左面是一条。另外三面都没有相同的贴纸。|左がバー。残りの3面には同じ色が2つない。
No headlights. Pairs on the left of the front row and the right of the right row.|Dim goleuadau blaen. Parau ar ochr chwith y rhes flaen ac ochr dde y rhes dde.|Sin faros. Parejas a la izquierda de la fila delantera y a la derecha de la fila derecha.|没有车灯。前面的左边和右面的右边各有一个对子。|ヘッドライトなし。手前の面の左と右の面の右にペア。
No headlights. Pairs on the right of the back row and the left of the left row.|Dim goleuadau blaen. Parau ar ochr dde y rhes gefn ac ochr chwith y rhes chwith.|Sin faros. Parejas a la derecha de la fila trasera y a la izquierda de la fila izquierda.|没有车灯。后面的右边和左面的左边各有一个对子。|ヘッドライトなし。奥の面の右と左の面の左にペア。
Each row has a pair on its right and the opposite colour on its left.|Mae gan bob rhes bâr ar ei dde a’r lliw cyferbyn ar ei chwith.|Cada fila tiene una pareja a su derecha y el color opuesto a su izquierda.|每面右边是对子，左边是它的对面色。|どの面も右にペア、左にその反対色。
Each row has a pair on its left and the opposite colour on its right.|Mae gan bob rhes bâr ar ei chwith a’r lliw cyferbyn ar ei dde.|Cada fila tiene una pareja a su izquierda y el color opuesto a su derecha.|每面左边是对子，右边是它的对面色。|どの面も左にペア、右にその反対色。
Left headlights. The only pair is on the right of the front row.|Goleuadau blaen ar y chwith. Mae’r unig bâr ar ochr dde y rhes flaen.|Faros a la izquierda. La única pareja está a la derecha de la fila delantera.|左面有车灯。唯一的对子在前面的右边。|左がヘッドライト。ペアは手前の面の右だけ。
Left headlights. The only pair is on the right of the right row.|Goleuadau blaen ar y chwith. Mae’r unig bâr ar ochr dde y rhes dde.|Faros a la izquierda. La única pareja está a la derecha de la fila derecha.|左面有车灯。唯一的对子在右面的右边。|左がヘッドライト。ペアは右の面の右だけ。
Left headlights. The only pair is on the left of the back row.|Goleuadau blaen ar y chwith. Mae’r unig bâr ar ochr chwith y rhes gefn.|Faros a la izquierda. La única pareja está a la izquierda de la fila trasera.|左面有车灯。唯一的对子在后面的左边。|左がヘッドライト。ペアは奥の面の左だけ。
Left headlights. The only pair is on the left of the right row.|Goleuadau blaen ar y chwith. Mae’r unig bâr ar ochr chwith y rhes dde.|Faros a la izquierda. La única pareja está a la izquierda de la fila derecha.|左面有车灯。唯一的对子在右面的左边。|左がヘッドライト。ペアは右の面の左だけ。
One yellow corner on top at back right. Look for yellow on the left of the front face.|Un gornel felen ar y brig yn y cefn ar y dde. Chwilia am felyn ar ochr chwith yr wyneb blaen.|Una esquina amarilla arriba, detrás a la derecha. Busca el amarillo a la izquierda de la cara delantera.|顶面后右方有一个黄色角块。看前面的左边是否有黄色。|上面の奥右に黄色いコーナーが1つ。手前の面の左に黄色があるか見よう。
One yellow corner on top at front left. Look for yellow on the right of the front face.|Un gornel felen ar y brig ar y blaen ar y chwith. Chwilia am felyn ar ochr dde’r wyneb blaen.|Una esquina amarilla arriba, delante a la izquierda. Busca el amarillo a la derecha de la cara delantera.|顶面前左方有一个黄色角块。看前面的右边是否有黄色。|上面の手前左に黄色いコーナーが1つ。手前の面の右に黄色があるか見よう。
Both right corners are yellow on top. One yellow sticker each on the front and back.|Mae’r ddwy gornel uchaf ar y dde yn felyn. Un sticer melyn yr un ar y blaen a’r cefn.|Las dos esquinas de arriba a la derecha son amarillas. Una pegatina amarilla delante y otra detrás.|顶面右边两个角是黄色。前面和后面各有一个黄色贴纸。|上面の右の角2つが黄色。手前と奥に黄色が1つずつ。
Yellow on top at front right and back left. Look for yellow on the left face.|Melyn ar y brig ar y blaen ar y dde ac yn y cefn ar y chwith. Chwilia am felyn ar yr wyneb chwith.|Amarillo arriba, delante a la derecha y detrás a la izquierda. Busca el amarillo en la cara izquierda.|顶面前右方和后左方是黄色。看左面是否有黄色。|上面の手前右と奥左が黄色。左の面に黄色があるか見よう。
No yellow corners on top. Two face left, one faces forwards and one faces backwards.|Dim corneli melyn ar y brig. Mae dau felyn yn wynebu’r chwith, un yn wynebu’r blaen ac un yn wynebu’r cefn.|Ninguna esquina amarilla arriba. Dos miran a la izquierda, una hacia delante y una hacia atrás.|顶面没有黄色角块。两个黄色朝左，一个朝前，一个朝后。|上面に黄色いコーナーなし。黄色は2つが左、1つが手前、1つが奥を向いている。
Both front corners are yellow on top. Two yellow stickers on the back face.|Mae’r ddwy gornel uchaf ar y blaen yn felyn. Dau sticer melyn ar yr wyneb cefn.|Las dos esquinas de arriba delante son amarillas. Dos pegatinas amarillas en la cara trasera.|顶面前边两个角是黄色。后面有两个黄色贴纸。|上面の手前の角2つが黄色。奥の面に黄色が2つ。
No yellow corners on top. Two yellow stickers face forwards and two face backwards.|Dim corneli melyn ar y brig. Mae dau sticer melyn yn wynebu’r blaen a dau’n wynebu’r cefn.|Ninguna esquina amarilla arriba. Dos pegatinas amarillas miran hacia delante y dos hacia atrás.|顶面没有黄色角块。两个黄色贴纸朝前，两个朝后。|上面に黄色いコーナーなし。黄色は2つが手前、2つが奥を向いている。
No yellow edges on top. Right and left have yellow bars.|Dim ymylon melyn ar y brig. Mae gan y dde a’r chwith far melyn yr un.|Ninguna arista amarilla arriba. Los lados derecho e izquierdo tienen una barra amarilla cada uno.|顶面没有黄色棱块。右面和左面都是一整条黄色。|上面に黄色いエッジなし。右と左は黄色のバー。
Right row has a yellow bar. Front and back rows each have two yellow stickers.|Mae gan y dde far melyn. Mae gan y blaen a’r cefn ddau sticer melyn yr un.|El lado derecho tiene una barra amarilla. Los lados delantero y trasero tienen dos pegatinas amarillas cada uno.|右面是一整条黄色。前面和后面各有两个黄色贴纸。|右は黄色のバー。手前と奥は黄色が2つずつ。
Right has just its left two yellow. Front and left have just their middle yellow.|Mae gan y dde felyn yn y ddau safle ar y chwith yn unig. Mae gan y blaen a’r chwith felyn yn y canol yn unig.|El lado derecho tiene amarillo solo en las dos pegatinas de la izquierda. Los lados delantero e izquierdo tienen amarillo solo en el centro.|右面只有左边两个是黄色。前面和左面都只有中间是黄色。|右は左の2つだけ黄色。手前と左は真ん中だけ黄色。
No yellow edges on top. Both back top corners are yellow, and front has just its middle yellow.|Dim ymylon melyn ar y brig. Mae’r ddwy gornel uchaf yn y cefn yn felyn, ac mae gan y blaen felyn yn y canol yn unig.|Ninguna arista amarilla arriba. Las dos esquinas de arriba detrás son amarillas, y el lado delantero tiene amarillo solo en el centro.|顶面没有黄色棱块。顶面后边两个角是黄色，前面只有中间是黄色。|上面に黄色いエッジなし。上面の奥の角2つが黄色、手前は真ん中だけ黄色。
No yellow edges on top. Front, right and left have just their right two yellow.|Dim ymylon melyn ar y brig. Mae gan y blaen, y dde a’r chwith felyn yn y ddau safle ar y dde yn unig.|Ninguna arista amarilla arriba. Los lados delantero, derecho e izquierdo tienen amarillo solo en las dos pegatinas de la derecha.|顶面没有黄色棱块。前面、右面和左面都只有右边两个是黄色。|上面に黄色いエッジなし。手前と右と左は右の2つだけ黄色。
No yellow edges on top. Front, right and left have just their left two yellow.|Dim ymylon melyn ar y brig. Mae gan y blaen, y dde a’r chwith felyn yn y ddau safle ar y chwith yn unig.|Ninguna arista amarilla arriba. Los lados delantero, derecho e izquierdo tienen amarillo solo en las dos pegatinas de la izquierda.|顶面没有黄色棱块。前面、右面和左面都只有左边两个是黄色。|上面に黄色いエッジなし。手前と右と左は左の2つだけ黄色。
Back has a yellow bar. Front and left have just their middle yellow.|Mae gan y cefn far melyn. Mae gan y blaen a’r chwith felyn yn y canol yn unig.|El lado trasero tiene una barra amarilla. Los lados delantero e izquierdo tienen amarillo solo en el centro.|后面是一整条黄色。前面和左面都只有中间是黄色。|奥は黄色のバー。手前と左は真ん中だけ黄色。
No yellow edges on top. All four top corners are yellow.|Dim ymylon melyn ar y brig. Mae’r pedair cornel uchaf yn felyn.|Ninguna arista amarilla arriba. Las cuatro esquinas de arriba son amarillas.|顶面没有黄色棱块。顶面四个角都是黄色。|上面に黄色いエッジなし。上面の角は4つとも黄色。
Yellow line left to right on top. Two yellow corners on top, and left has just its corners yellow.|Llinell felen o’r chwith i’r dde ar y brig. Dwy gornel felen ar y brig, ac mae gan y chwith felyn yn y ddwy gornel yn unig.|Línea amarilla de izquierda a derecha arriba. Dos esquinas amarillas arriba, y el lado izquierdo tiene amarillo solo en las dos esquinas.|顶面有一条从左到右的黄线。顶面有两个黄色角块，左面只有两个角是黄色。|上面に左から右への黄色い線。上面に黄色いコーナーが2つ、左は両はしだけ黄色。
Front has just its left two yellow. Right and left have no yellow.|Mae gan y blaen felyn yn y ddau safle ar y chwith yn unig. Does gan y dde a’r chwith ddim melyn.|El lado delantero tiene amarillo solo en las dos pegatinas de la izquierda. Los lados derecho e izquierdo no tienen amarillo.|前面只有左边两个是黄色。右面和左面都没有黄色。|手前は左の2つだけ黄色。右と左は黄色なし。
Yellow line front to back on top. Both left top corners are yellow, and back has no yellow.|Llinell felen o’r blaen i’r cefn ar y brig. Mae’r ddwy gornel uchaf ar y chwith yn felyn, a does gan y cefn ddim melyn.|Línea amarilla de delante a atrás arriba. Las dos esquinas de arriba a la izquierda son amarillas, y el lado trasero no tiene amarillo.|顶面有一条从前到后的黄线。顶面左边两个角是黄色，后面没有黄色。|上面に手前から奥への黄色い線。上面の左の角2つが黄色、奥は黄色なし。
Front has no yellow. Right has just its middle yellow, and left has just its right two yellow.|Does gan y blaen ddim melyn. Mae gan y dde felyn yn y canol yn unig, ac mae gan y chwith felyn yn y ddau safle ar y dde yn unig.|El lado delantero no tiene amarillo. El lado derecho tiene amarillo solo en el centro, y el lado izquierdo tiene amarillo solo en las dos pegatinas de la derecha.|前面没有黄色。右面只有中间是黄色，左面只有右边两个是黄色。|手前は黄色なし。右は真ん中だけ黄色、左は右の2つだけ黄色。
Right has no yellow. Back has just its left two yellow, and front has just its middle yellow.|Does gan y dde ddim melyn. Mae gan y cefn felyn yn y ddau safle ar y chwith yn unig, ac mae gan y blaen felyn yn y canol yn unig.|El lado derecho no tiene amarillo. El lado trasero tiene amarillo solo en las dos pegatinas de la izquierda, y el lado delantero tiene amarillo solo en el centro.|右面没有黄色。后面只有左边两个是黄色，前面只有中间是黄色。|右は黄色なし。奥は左の2つだけ黄色、手前は真ん中だけ黄色。
Right has no yellow. Front and back have just their left two yellow.|Does gan y dde ddim melyn. Mae gan y blaen a’r cefn felyn yn y ddau safle ar y chwith yn unig.|El lado derecho no tiene amarillo. Los lados delantero y trasero tienen amarillo solo en las dos pegatinas de la izquierda.|右面没有黄色。前面和后面都只有左边两个是黄色。|右は黄色なし。手前と奥は左の2つだけ黄色。
Yellow line left to right on top. Right and back rows each have two yellow stickers.|Llinell felen o’r chwith i’r dde ar y brig. Mae gan y dde a’r cefn ddau sticer melyn yr un.|Línea amarilla de izquierda a derecha arriba. Los lados derecho y trasero tienen dos pegatinas amarillas cada uno.|顶面有一条从左到右的黄线。右面和后面各有两个黄色贴纸。|上面に左から右への黄色い線。右と奥は黄色が2つずつ。
Yellow line front to back on top. Back row has one yellow sticker, and left has a yellow bar.|Llinell felen o’r blaen i’r cefn ar y brig. Mae gan y cefn un sticer melyn, ac mae gan y chwith far melyn.|Línea amarilla de delante a atrás arriba. El lado trasero tiene una pegatina amarilla, y el lado izquierdo tiene una barra amarilla.|顶面有一条从前到后的黄线。后面有一个黄色贴纸，左面是一整条黄色。|上面に手前から奥への黄色い線。奥は黄色が1つ、左は黄色のバー。
Right has no yellow. Front and back have just their right two yellow.|Does gan y dde ddim melyn. Mae gan y blaen a’r cefn felyn yn y ddau safle ar y dde yn unig.|El lado derecho no tiene amarillo. Los lados delantero y trasero tienen amarillo solo en las dos pegatinas de la derecha.|右面没有黄色。前面和后面都只有右边两个是黄色。|右は黄色なし。手前と奥は右の2つだけ黄色。
Left has just its left corner yellow. Front and back have just their middle yellow.|Mae gan y chwith felyn yn y gornel ar y chwith yn unig. Mae gan y blaen a’r cefn felyn yn y canol yn unig.|El lado izquierdo tiene amarillo solo en la esquina de la izquierda. Los lados delantero y trasero tienen amarillo solo en el centro.|左面只有左角是黄色。前面和后面都只有中间是黄色。|左は左はしだけ黄色。手前と奥は真ん中だけ黄色。
Yellow line front to back on top. Right and left have yellow bars.|Llinell felen o’r blaen i’r cefn ar y brig. Mae gan y dde a’r chwith far melyn yr un.|Línea amarilla de delante a atrás arriba. Los lados derecho e izquierdo tienen una barra amarilla cada uno.|顶面有一条从前到后的黄线。右面和左面都是一整条黄色。|上面に手前から奥への黄色い線。右と左は黄色のバー。
Front has just its middle yellow. Right and left have just their right corner yellow.|Mae gan y blaen felyn yn y canol yn unig. Mae gan y dde a’r chwith felyn yn y gornel ar y dde yn unig.|El lado delantero tiene amarillo solo en el centro. Los lados derecho e izquierdo tienen amarillo solo en la esquina de la derecha.|前面只有中间是黄色。右面和左面都只有右角是黄色。|手前は真ん中だけ黄色。右と左は右はしだけ黄色。
Right has just its middle yellow. Front and back have just their left corner yellow.|Mae gan y dde felyn yn y canol yn unig. Mae gan y blaen a’r cefn felyn yn y gornel ar y chwith yn unig.|El lado derecho tiene amarillo solo en el centro. Los lados delantero y trasero tienen amarillo solo en la esquina de la izquierda.|右面只有中间是黄色。前面和后面都只有左角是黄色。|右は真ん中だけ黄色。手前と奥は左はしだけ黄色。
Yellow line left to right on top. All four top corners are yellow.|Llinell felen o’r chwith i’r dde ar y brig. Mae’r pedair cornel uchaf yn felyn.|Línea amarilla de izquierda a derecha arriba. Las cuatro esquinas de arriba son amarillas.|顶面有一条从左到右的黄线。顶面四个角都是黄色。|上面に左から右への黄色い線。上面の角は4つとも黄色。
Yellow line front to back on top. Front and back have just their corners yellow.|Llinell felen o’r blaen i’r cefn ar y brig. Mae gan y blaen a’r cefn felyn yn y ddwy gornel yn unig.|Línea amarilla de delante a atrás arriba. Los lados delantero y trasero tienen amarillo solo en las dos esquinas.|顶面有一条从前到后的黄线。前面和后面都只有两个角是黄色。|上面に手前から奥への黄色い線。手前と奥は両はしだけ黄色。
Front has a yellow bar. Back and left have no yellow.|Mae gan y blaen far melyn. Does gan y cefn a’r chwith ddim melyn.|El lado delantero tiene una barra amarilla. Los lados trasero e izquierdo no tienen amarillo.|前面是一整条黄色。后面和左面都没有黄色。|手前は黄色のバー。奥と左は黄色なし。
Right has a yellow bar. Back and left have no yellow.|Mae gan y dde far melyn. Does gan y cefn a’r chwith ddim melyn.|El lado derecho tiene una barra amarilla. Los lados trasero e izquierdo no tienen amarillo.|右面是一整条黄色。后面和左面都没有黄色。|右は黄色のバー。奥と左は黄色なし。
Front has just its left two yellow. Back and left have no yellow.|Mae gan y blaen felyn yn y ddau safle ar y chwith yn unig. Does gan y cefn a’r chwith ddim melyn.|El lado delantero tiene amarillo solo en las dos pegatinas de la izquierda. Los lados trasero e izquierdo no tienen amarillo.|前面只有左边两个是黄色。后面和左面都没有黄色。|手前は左の2つだけ黄色。奥と左は黄色なし。
Right has no yellow. Front and left have just their right two yellow.|Does gan y dde ddim melyn. Mae gan y blaen a’r chwith felyn yn y ddau safle ar y dde yn unig.|El lado derecho no tiene amarillo. Los lados delantero e izquierdo tienen amarillo solo en las dos pegatinas de la derecha.|右面没有黄色。前面和左面都只有右边两个是黄色。|右は黄色なし。手前と左は右の2つだけ黄色。
Front has no yellow. Right and back have just their left two yellow.|Does gan y blaen ddim melyn. Mae gan y dde a’r cefn felyn yn y ddau safle ar y chwith yn unig.|El lado delantero no tiene amarillo. Los lados derecho y trasero tienen amarillo solo en las dos pegatinas de la izquierda.|前面没有黄色。右面和后面都只有左边两个是黄色。|手前は黄色なし。右と奥は左の2つだけ黄色。
Left has no yellow. Front and right have just their right two yellow.|Does gan y chwith ddim melyn. Mae gan y blaen a’r dde felyn yn y ddau safle ar y dde yn unig.|El lado izquierdo no tiene amarillo. Los lados delantero y derecho tienen amarillo solo en las dos pegatinas de la derecha.|左面没有黄色。前面和右面都只有右边两个是黄色。|左は黄色なし。手前と右は右の2つだけ黄色。
Right has no yellow. Front and left have just their left two yellow.|Does gan y dde ddim melyn. Mae gan y blaen a’r chwith felyn yn y ddau safle ar y chwith yn unig.|El lado derecho no tiene amarillo. Los lados delantero e izquierdo tienen amarillo solo en las dos pegatinas de la izquierda.|右面没有黄色。前面和左面都只有左边两个是黄色。|右は黄色なし。手前と左は左の2つだけ黄色。
Front has just its left two yellow. Right has no yellow, and left has just its middle yellow.|Mae gan y blaen felyn yn y ddau safle ar y chwith yn unig. Does gan y dde ddim melyn, ac mae gan y chwith felyn yn y canol yn unig.|El lado delantero tiene amarillo solo en las dos pegatinas de la izquierda. El lado derecho no tiene amarillo, y el lado izquierdo tiene amarillo solo en el centro.|前面只有左边两个是黄色。右面没有黄色，左面只有中间是黄色。|手前は左の2つだけ黄色。右は黄色なし、左は真ん中だけ黄色。
Right has just its right two yellow. Front has no yellow, and back has just its middle yellow.|Mae gan y dde felyn yn y ddau safle ar y dde yn unig. Does gan y blaen ddim melyn, ac mae gan y cefn felyn yn y canol yn unig.|El lado derecho tiene amarillo solo en las dos pegatinas de la derecha. El lado delantero no tiene amarillo, y el lado trasero tiene amarillo solo en el centro.|右面只有右边两个是黄色。前面没有黄色，后面只有中间是黄色。|右は右の2つだけ黄色。手前は黄色なし、奥は真ん中だけ黄色。
Front has just its left corner yellow. Back and left have just their middle yellow.|Mae gan y blaen felyn yn y gornel ar y chwith yn unig. Mae gan y cefn a’r chwith felyn yn y canol yn unig.|El lado delantero tiene amarillo solo en la esquina de la izquierda. Los lados trasero e izquierdo tienen amarillo solo en el centro.|前面只有左角是黄色。后面和左面都只有中间是黄色。|手前は左はしだけ黄色。奥と左は真ん中だけ黄色。
Front has a yellow bar. Right has just its right two yellow, and back has no yellow.|Mae gan y blaen far melyn. Mae gan y dde felyn yn y ddau safle ar y dde yn unig, a does gan y cefn ddim melyn.|El lado delantero tiene una barra amarilla. El lado derecho tiene amarillo solo en las dos pegatinas de la derecha, y el lado trasero no tiene amarillo.|前面是一整条黄色。右面只有右边两个是黄色，后面没有黄色。|手前は黄色のバー。右は右の2つだけ黄色、奥は黄色なし。
Front has a yellow bar. Back has no yellow, and left has just its left two yellow.|Mae gan y blaen far melyn. Does gan y cefn ddim melyn, ac mae gan y chwith felyn yn y ddau safle ar y chwith yn unig.|El lado delantero tiene una barra amarilla. El lado trasero no tiene amarillo, y el lado izquierdo tiene amarillo solo en las dos pegatinas de la izquierda.|前面是一整条黄色。后面没有黄色，左面只有左边两个是黄色。|手前は黄色のバー。奥は黄色なし、左は左の2つだけ黄色。
Right has just its middle yellow. Back and left have just their left corner yellow.|Mae gan y dde felyn yn y canol yn unig. Mae gan y cefn a’r chwith felyn yn y gornel ar y chwith yn unig.|El lado derecho tiene amarillo solo en el centro. Los lados trasero e izquierdo tienen amarillo solo en la esquina de la izquierda.|右面只有中间是黄色。后面和左面都只有左角是黄色。|右は真ん中だけ黄色。奥と左は左はしだけ黄色。
Front has just its middle yellow. Back and left have just their right corner yellow.|Mae gan y blaen felyn yn y canol yn unig. Mae gan y cefn a’r chwith felyn yn y gornel ar y dde yn unig.|El lado delantero tiene amarillo solo en el centro. Los lados trasero e izquierdo tienen amarillo solo en la esquina de la derecha.|前面只有中间是黄色。后面和左面都只有右角是黄色。|手前は真ん中だけ黄色。奥と左は右はしだけ黄色。
Yellow top edges at back and left. Right and back rows each have two yellow stickers.|Ymylon melyn ar y brig yn y cefn ac ar y chwith. Mae gan y dde a’r cefn ddau sticer melyn yr un.|Aristas amarillas arriba detrás y a la izquierda. Los lados derecho y trasero tienen dos pegatinas amarillas cada uno.|顶面后边和左边的棱块是黄色。右面和后面各有两个黄色贴纸。|上面の奥と左のエッジが黄色。右と奥は黄色が2つずつ。
Yellow top edges at back and left. Front and left rows each have two yellow stickers.|Ymylon melyn ar y brig yn y cefn ac ar y chwith. Mae gan y blaen a’r chwith ddau sticer melyn yr un.|Aristas amarillas arriba detrás y a la izquierda. Los lados delantero e izquierdo tienen dos pegatinas amarillas cada uno.|顶面后边和左边的棱块是黄色。前面和左面各有两个黄色贴纸。|上面の奥と左のエッジが黄色。手前と左は黄色が2つずつ。
Right has no yellow. Back has just its left corner yellow, and left has just its right two yellow.|Does gan y dde ddim melyn. Mae gan y cefn felyn yn y gornel ar y chwith yn unig, ac mae gan y chwith felyn yn y ddau safle ar y dde yn unig.|El lado derecho no tiene amarillo. El lado trasero tiene amarillo solo en la esquina de la izquierda, y el lado izquierdo tiene amarillo solo en las dos pegatinas de la derecha.|右面没有黄色。后面只有左角是黄色，左面只有右边两个是黄色。|右は黄色なし。奥は左はしだけ黄色、左は右の2つだけ黄色。
Front has no yellow. Left has just its right corner yellow, and back has just its left two yellow.|Does gan y blaen ddim melyn. Mae gan y chwith felyn yn y gornel ar y dde yn unig, ac mae gan y cefn felyn yn y ddau safle ar y chwith yn unig.|El lado delantero no tiene amarillo. El lado izquierdo tiene amarillo solo en la esquina de la derecha, y el lado trasero tiene amarillo solo en las dos pegatinas de la izquierda.|前面没有黄色。左面只有右角是黄色，后面只有左边两个是黄色。|手前は黄色なし。左は右はしだけ黄色、奥は左の2つだけ黄色。
Yellow top edges at back and right. Both front top corners are yellow, and back has no yellow.|Ymylon melyn ar y brig yn y cefn ac ar y dde. Mae’r ddwy gornel uchaf ar y blaen yn felyn, a does gan y cefn ddim melyn.|Aristas amarillas arriba detrás y a la derecha. Las dos esquinas de arriba delante son amarillas, y el lado trasero no tiene amarillo.|顶面后边和右边的棱块是黄色。顶面前边两个角是黄色，后面没有黄色。|上面の奥と右のエッジが黄色。上面の手前の角2つが黄色、奥は黄色なし。
Yellow top edges at front and left. Both right top corners are yellow, and left has no yellow.|Ymylon melyn ar y brig ar y blaen ac ar y chwith. Mae’r ddwy gornel uchaf ar y dde yn felyn, a does gan y chwith ddim melyn.|Aristas amarillas arriba delante y a la izquierda. Las dos esquinas de arriba a la derecha son amarillas, y el lado izquierdo no tiene amarillo.|顶面前边和左边的棱块是黄色。顶面右边两个角是黄色，左面没有黄色。|上面の手前と左のエッジが黄色。上面の右の角2つが黄色、左は黄色なし。
Left has just its corners yellow. Right and back have just their middle yellow.|Mae gan y chwith felyn yn y ddwy gornel yn unig. Mae gan y dde a’r cefn felyn yn y canol yn unig.|El lado izquierdo tiene amarillo solo en las dos esquinas. Los lados derecho y trasero tienen amarillo solo en el centro.|左面只有两个角是黄色。右面和后面都只有中间是黄色。|左は両はしだけ黄色。右と奥は真ん中だけ黄色。
Back has just its corners yellow. Front and left have just their middle yellow.|Mae gan y cefn felyn yn y ddwy gornel yn unig. Mae gan y blaen a’r chwith felyn yn y canol yn unig.|El lado trasero tiene amarillo solo en las dos esquinas. Los lados delantero e izquierdo tienen amarillo solo en el centro.|后面只有两个角是黄色。前面和左面都只有中间是黄色。|奥は両はしだけ黄色。手前と左は真ん中だけ黄色。
Front has a yellow bar. Right has no yellow, and back has just its corners yellow.|Mae gan y blaen far melyn. Does gan y dde ddim melyn, ac mae gan y cefn felyn yn y ddwy gornel yn unig.|El lado delantero tiene una barra amarilla. El lado derecho no tiene amarillo, y el lado trasero tiene amarillo solo en las dos esquinas.|前面是一整条黄色。右面没有黄色，后面只有两个角是黄色。|手前は黄色のバー。右は黄色なし、奥は両はしだけ黄色。
Front has no yellow. Right has a yellow bar, and left has just its corners yellow.|Does gan y blaen ddim melyn. Mae gan y dde far melyn, ac mae gan y chwith felyn yn y ddwy gornel yn unig.|El lado delantero no tiene amarillo. El lado derecho tiene una barra amarilla, y el lado izquierdo tiene amarillo solo en las dos esquinas.|前面没有黄色。右面是一整条黄色，左面只有两个角是黄色。|手前は黄色なし。右は黄色のバー、左は両はしだけ黄色。
Front has just its middle yellow. Right and back have just their right corner yellow.|Mae gan y blaen felyn yn y canol yn unig. Mae gan y dde a’r cefn felyn yn y gornel ar y dde yn unig.|El lado delantero tiene amarillo solo en el centro. Los lados derecho y trasero tienen amarillo solo en la esquina de la derecha.|前面只有中间是黄色。右面和后面都只有右角是黄色。|手前は真ん中だけ黄色。右と奥は右はしだけ黄色。
Right has just its middle yellow. Front and left have just their left corner yellow.|Mae gan y dde felyn yn y canol yn unig. Mae gan y blaen a’r chwith felyn yn y gornel ar y chwith yn unig.|El lado derecho tiene amarillo solo en el centro. Los lados delantero e izquierdo tienen amarillo solo en la esquina de la izquierda.|右面只有中间是黄色。前面和左面都只有左角是黄色。|右は真ん中だけ黄色。手前と左は左はしだけ黄色。
Yellow top edges at back and left. All four top corners are yellow.|Ymylon melyn ar y brig yn y cefn ac ar y chwith. Mae’r pedair cornel uchaf yn felyn.|Aristas amarillas arriba detrás y a la izquierda. Las cuatro esquinas de arriba son amarillas.|顶面后边和左边的棱块是黄色。顶面四个角都是黄色。|上面の奥と左のエッジが黄色。上面の角は4つとも黄色。
Face each side to read it.|Wyneba bob ochr i’w darllen.|Mira cada lado de frente para leerlo.|正对每一面来看。|それぞれの面を正面から見よう。
A bar is three the same, a pair is two the same side by side, and headlights are two corners the same.|Bar ydy tri’r un fath, pâr ydy dau’r un fath ochr yn ochr, a goleuadau blaen ydy dwy gornel yr un fath.|Una barra son tres iguales, una pareja son dos iguales juntas y los faros son dos esquinas iguales.|“一条”是三个相同，“对子”是相邻两个相同，“车灯”是两个角相同。|バーは3つとも同じ色、ペアはとなり合う2つが同じ色、ヘッドライトは両はしの2つが同じ色。
Left and right are how you see them when that side faces you.|Chwith a dde ydy’r ffordd rwyt ti’n eu gweld pan fydd yr ochr honno’n dy wynebu.|Izquierda y derecha son como las ves cuando ese lado está frente a ti.|左和右是指正对那一面时看到的左右。|左と右は、その面を正面から見たときの向きだよ。
word home|Yn ei le|En su sitio|归位|正しい位置
word twisted|Wedi troelli|Girada|扭转|ねじれ
word righty|Righty|Righty|Righty|Righty
word lefty|Lefty|Lefty|Lefty|Lefty
word sune|Sune|Sune|Sune|Sune
word niklas|Niklas|Niklas|Niklas|Niklas
word daisy|Llygad y dydd|Margarita|小花|デイジー
word petal|Petal|Pétalo|花瓣|花びら1枚
word whiteCross|Croes wen|Cruz blanca|白色十字|白クロス
word yellowCross|Croes felen|Cruz amarilla|黄色十字|黄クロス
word sequence|Dilyniant|Secuencia|公式|手順
word layer|Haen|Capa|层|段
word edge|Ymyl|Arista|棱块|エッジ
word corner|Cornel|Esquina|角块|コーナー
word centre|Canol|Centro|中心块|センター
word letters|Llythrennau|Letras|转动记号|回転記号
Turn the daisy’s petals down, one at a time, to make a white cross underneath|Troa betalau’r llygad y dydd i lawr, un ar y tro, i greu croes wen oddi tano|Baja los pétalos de la margarita, uno a uno, para hacer una cruz blanca debajo|将花瓣逐个转到底部，拼成白色十字|デイジーの花びらを1つずつ下に回して、底に白クロスを作ろう
Turn the front again to bring the white to the top|Troa’r blaen eto i ddod â’r gwyn i’r brig|Gira otra vez la cara frontal para subir el blanco|再转一次前面，将白色转到顶部|手前の面をもう1回回して白を上に持ってこよう
Turn the cube so its colour is at the front, then do the same as before|Tro’r ciwb fel bod ei liw yn y blaen, yna gwna fel o’r blaen|Gira el cubo para poner su color delante y haz lo mismo que antes|把对应颜色转到正面，再照刚才的方法做|その色が手前に来るように持ち替えて、さっきと同じようにやろう
Turn the whole cube until it’s at the front right|Troa’r ciwb cyfan nes bod y darn yn y blaen ar y dde|Gira todo el cubo hasta que quede delante a la derecha|转动整个魔方，把它放在右前方|右手前に来るように持ち替えよう
Turn the top so a line goes from left to right, or an L points to the back and the left|Tro’r brig nes bod y llinell o’r chwith i’r dde neu fod pennau’r L yn y cefn ac ar y chwith|Gira la capa superior para que la línea quede horizontal o los brazos de la L apunten hacia atrás y a la izquierda|转动顶层，让直线横放，或让 L 形的两端分别指向后方和左边|上面を回して線を横向きにするか、L字の先を奥と左に向けよう
Turn the top until the line goes from left to right|Tro’r brig nes bod y llinell o’r chwith i’r dde|Gira la capa superior hasta que la línea quede horizontal|转动顶层，让直线横放|線が横向きになるまで上面を回そう
Turn the top until its two ends are at the back and the left|Tro’r brig nes bod y ddau ben yn y cefn ac ar y chwith|Gira la capa superior hasta que los extremos apunten hacia atrás y a la izquierda|转动顶层，让两端分别朝后和朝左|両端が奥と左を向くまで上面を回そう
Turn the top one turn to the left and all four sides match their centres|Troa’r brig un tro i’r chwith a bydd y pedair ochr yn cyfateb i’w canolau|Gira la capa superior una vez a la izquierda y los cuatro lados coincidirán con sus centros|顶层向左转一次，四个侧面就会和各自的中心块对齐|上面を左に1回回すと、4面ともセンターの色と合うよ
Turn the top one turn to the right and all four sides match their centres|Troa’r brig un tro i’r dde a bydd y pedair ochr yn cyfateb i’w canolau|Gira la capa superior una vez a la derecha y los cuatro lados coincidirán con sus centros|顶层向右转一次，四个侧面就会和各自的中心块对齐|上面を右に1回回すと、4面ともセンターの色と合うよ
Turn the top halfway round and all four sides match their centres|Troa’r brig hanner tro a bydd y pedair ochr yn cyfateb i’w canolau|Da media vuelta a la capa superior y los cuatro lados coincidirán con sus centros|顶层转半圈，四个侧面就会和各自的中心块对齐|上面を半回転させると、4面ともセンターの色と合うよ
Turn the top until all four sides match their centres|Troa’r brig nes bod y pedair ochr yn cyfateb i’w canolau|Gira la capa superior hasta que los cuatro lados coincidan con sus centros|转动顶层，让四个侧面都和各自的中心块对齐|4面ともセンターの色と合うまで上面を回そう
Turn the whole cube until one is at the back and the other is on the right|Troa’r ciwb cyfan nes bod un yn y cefn a’r llall ar y dde|Gira todo el cubo hasta que un lado quede atrás y el otro a la derecha|转动整个魔方，让一面朝后，另一面朝右|合っている面が奥と右に来るように、キューブ全体を持ち替えよう
Turn the bottom until you’ve lined everything up|Troa’r gwaelod nes bod popeth wedi’i alinio|Gira la capa inferior hasta que todo quede alineado|转动底层，直到全部对齐|全部そろうまで下面を回そう
Turn the right side up|Troa’r ochr dde i fyny|Gira la cara derecha hacia arriba|把右面向上转|右の面を上へ回そう
Turn the right side down|Troa’r ochr dde i lawr|Gira la cara derecha hacia abajo|把右面向下转|右の面を下へ回そう
Turn the left side up|Troa’r ochr chwith i fyny|Gira la cara izquierda hacia arriba|把左面向上转|左の面を上へ回そう
Turn the left side down|Troa’r ochr chwith i lawr|Gira la cara izquierda hacia abajo|把左面向下转|左の面を下へ回そう
Turn the top to the left|Troa’r brig i’r chwith|Gira la cara superior a la izquierda|把顶面向左转|上の面を左へ回そう
Turn the top to the right|Troa’r brig i’r dde|Gira la cara superior a la derecha|把顶面向右转|上の面を右へ回そう
Turn the front to the right|Troa’r blaen i’r dde|Gira la cara frontal a la derecha|把前面向右转|手前の面を右へ回そう
Turn the front to the left|Troa’r blaen i’r chwith|Gira la cara frontal a la izquierda|把前面向左转|手前の面を左へ回そう
Turn the bottom to the right|Troa’r gwaelod i’r dde|Gira la cara inferior a la derecha|把底面向右转|下の面を右へ回そう
Turn the bottom to the left|Troa’r gwaelod i’r chwith|Gira la cara inferior a la izquierda|把底面向左转|下の面を左へ回そう
Turn the back to the left|Troa’r cefn i’r chwith|Gira la cara trasera a la izquierda|把后面向左转|奥の面を左へ回そう
Turn the back to the right|Troa’r cefn i’r dde|Gira la cara trasera a la derecha|把后面向右转|奥の面を右へ回そう
Turn the top until two sides match, then look where they are|Troa’r brig nes bod dwy ochr yn cyfateb, yna edrycha ble maen nhw|Gira la capa superior hasta que coincidan dos lados y mira dónde están|转动顶层，直到两个侧面一致，再看它们在哪里|2つの面が合うまで上面を回して、どこにあるか見よう
Turn the whole cube halfway round so it’s at the front right|Troa’r ciwb cyfan hanner tro fel ei bod ar y blaen ar y dde|Gira todo el cubo media vuelta para que quede delante a la derecha|把整个魔方转半圈，让它在前右方|キューブ全体を半回転して、手前右に持ってこよう
Turn the whole cube to the left so it’s at the front right|Troa’r ciwb cyfan i’r chwith fel ei bod ar y blaen ar y dde|Gira todo el cubo a la izquierda para que quede delante a la derecha|把整个魔方向左转，让它在前右方|キューブ全体を左へ回して、手前右に持ってこよう
Turn the whole cube to the right so it’s at the front right|Troa’r ciwb cyfan i’r dde fel ei bod ar y blaen ar y dde|Gira todo el cubo a la derecha para que quede delante a la derecha|把整个魔方向右转，让它在前右方|キューブ全体を右へ回して、手前右に持ってこよう
Turn the bottom halfway round to line everything up|Troa’r gwaelod hanner tro i alinio popeth|Gira la capa inferior media vuelta para alinearlo todo|把底层转半圈，让全部对齐|下の段を半回転して、全部そろえよう
Turn the bottom to the left to line everything up|Troa’r gwaelod i’r chwith i alinio popeth|Gira la capa inferior a la izquierda para alinearlo todo|把底层向左转，让全部对齐|下の段を左へ回して、全部そろえよう
Turn the bottom to the right to line everything up|Troa’r gwaelod i’r dde i alinio popeth|Gira la capa inferior a la derecha para alinearlo todo|把底层向右转，让全部对齐|下の段を右へ回して、全部そろえよう
Turn the bottom the same way again|Troa’r gwaelod yr un ffordd eto|Gira la capa inferior otra vez en el mismo sentido|把底层朝同一方向再转一次|下の段をもう一度同じ向きに回そう
Turn the top to the left again|Troa’r brig i’r chwith eto|Gira la capa superior a la izquierda otra vez|再把顶层向左转|上面をもう一度左へ回そう
Turn the top until all four are home: their colours match the sides underneath|Troa’r brig nes bod y pedair yn eu lle: mae eu lliwiau’n cyfateb i’r ochrau oddi tano|Gira la capa superior hasta que las cuatro estén en su sitio: sus colores coinciden con los lados de debajo|转动顶层，直到四个都归位：颜色与下面的侧面一致|4つとも正しい位置に来るまで上面を回そう。色が下の横の面と合うよ
Turn the top until just one is home: its two side colours match the sides underneath, even if it’s twisted|Troa’r brig nes bod dim ond un yn ei lle: mae ei dau liw ochr yn cyfateb i’r ochrau oddi tano, hyd yn oed os yw wedi troelli|Gira la capa superior hasta que solo una esté en su sitio: sus dos colores laterales coinciden con los lados de debajo, aunque esté girada|转动顶层，直到只有一个归位：它的两种侧面颜色与下面的侧面一致，即使扭转了也没关系|1つだけ正しい位置に来るまで上面を回そう。ひねれていても、横の2色が下の横の面と合うよ
Turn the top until none is home: their colours don’t match the sides underneath|Troa’r brig nes bod dim un yn ei lle: dydy eu lliwiau ddim yn cyfateb i’r ochrau oddi tano|Gira la capa superior hasta que ninguna esté en su sitio: sus colores no coinciden con los lados de debajo|转动顶层，直到一个都没有归位：颜色与下面的侧面不一致|正しい位置のものが1つもなくなるまで上面を回そう。色が下の横の面と合わないよ
Turn the top halfway round, so no corner is home|Troa’r brig hanner tro, fel nad oes cornel yn ei lle|Gira la capa superior media vuelta, para que ninguna esquina quede en su sitio|把顶层转半圈，让没有角块归位|上の面を半回転して、正しい位置のコーナーがないようにしよう
Turn the top halfway round, so just one corner is home|Troa’r brig hanner tro, fel mai dim ond un gornel sydd yn ei lle|Gira la capa superior media vuelta, para que solo una esquina quede en su sitio|把顶层转半圈，让只有一个角块归位|上の面を半回転して、1つだけ正しい位置に来るようにしよう
Turn the top halfway round, so all four corners are home|Troa’r brig hanner tro, fel bod pob un o’r pedair cornel yn ei lle|Gira la capa superior media vuelta, para que las cuatro esquinas queden en su sitio|把顶层转半圈，让四个角块都归位|上の面を半回転して、4つとも正しい位置に来るようにしよう
Turn the top one turn to the left, so no corner is home|Troa’r brig un tro i’r chwith, fel nad oes cornel yn ei lle|Gira la capa superior una vez a la izquierda, para que ninguna esquina quede en su sitio|把顶层向左转一次，让没有角块归位|上の面を左へ1回まわして、正しい位置のコーナーがないようにしよう
Turn the top one turn to the left, so just one corner is home|Troa’r brig un tro i’r chwith, fel mai dim ond un gornel sydd yn ei lle|Gira la capa superior una vez a la izquierda, para que solo una esquina quede en su sitio|把顶层向左转一次，让只有一个角块归位|上の面を左へ1回まわして、1つだけ正しい位置に来るようにしよう
Turn the top one turn to the left, so all four corners are home|Troa’r brig un tro i’r chwith, fel bod pob un o’r pedair cornel yn ei lle|Gira la capa superior una vez a la izquierda, para que las cuatro esquinas queden en su sitio|把顶层向左转一次，让四个角块都归位|上の面を左へ1回まわして、4つとも正しい位置に来るようにしよう
Turn the top one turn to the right, so no corner is home|Troa’r brig un tro i’r dde, fel nad oes cornel yn ei lle|Gira la capa superior una vez a la derecha, para que ninguna esquina quede en su sitio|把顶层向右转一次，让没有角块归位|上の面を右へ1回まわして、正しい位置のコーナーがないようにしよう
Turn the top one turn to the right, so just one corner is home|Troa’r brig un tro i’r dde, fel mai dim ond un gornel sydd yn ei lle|Gira la capa superior una vez a la derecha, para que solo una esquina quede en su sitio|把顶层向右转一次，让只有一个角块归位|上の面を右へ1回まわして、1つだけ正しい位置に来るようにしよう
Turn the top one turn to the right, so all four corners are home|Troa’r brig un tro i’r dde, fel bod pob un o’r pedair cornel yn ei lle|Gira la capa superior una vez a la derecha, para que las cuatro esquinas queden en su sitio|把顶层向右转一次，让四个角块都归位|上の面を右へ1回まわして、4つとも正しい位置に来るようにしよう
Turn the bottom until the right gap is under the piece, then turn it in|Troa’r gwaelod nes bod y bwlch cywir o dan y darn, yna troa fe i mewn|Gira la base hasta que el hueco correcto quede bajo la pieza y métela girando|转动底层，让正确的空位在块的下方，再把它转进去|正しいすき間がピースの下に来るまで下の段を回して、回し入れよう
Turn the top if it needs it, and the cube is solved|Troa’r brig os oes angen, ac mae’r ciwb wedi’i ddatrys|Gira la capa superior si hace falta y el cubo estará resuelto|如有需要，转动顶层，魔方就还原了|必要なら上面を回せば、キューブは完成
Turn the top until it’s at the front left|Troa’r brig nes ei bod ar y blaen ar y chwith|Gira la capa superior hasta que quede delante a la izquierda|转动顶层，直到它在前左方|手前左に来るまで上面を回そう
Turn the top until it’s at the front right|Troa’r brig nes ei bod ar y blaen ar y dde|Gira la capa superior hasta que quede delante a la derecha|转动顶层，直到它在前右方|手前右に来るまで上面を回そう
Turn the top until that side is at the back|Troa’r brig nes bod yr ochr honno yn y cefn|Gira la capa superior hasta que ese lado quede atrás|转动顶层，让那一侧在后面|その面が奥に来るまで上面を回そう
Turn the top until the front left corner has yellow facing you|Troa’r brig nes bod melyn y gornel flaen chwith yn dy wynebu|Gira la capa superior hasta que la esquina delantera izquierda tenga el amarillo hacia ti|转动顶层，直到前左角块的黄色朝向你|手前左のコーナーの黄色が自分を向くまで上面を回そう
Turn the top until the front left corner has yellow facing left|Troa’r brig nes bod melyn y gornel flaen chwith yn wynebu’r chwith|Gira la capa superior hasta que la esquina delantera izquierda tenga el amarillo hacia la izquierda|转动顶层，直到前左角块的黄色朝左|手前左のコーナーの黄色が左を向くまで上面を回そう
Turn the whole cube so the corner that’s home is at the front left|Troa’r ciwb cyfan fel bod y gornel sydd yn ei lle ar y blaen ar y chwith|Gira todo el cubo para que la esquina que está en su sitio quede delante a la izquierda|转动整个魔方，让已归位的角块在前左方|正しい位置にあるコーナーが手前左に来るようにキューブ全体を回そう
Turn the back to the left: B|Troa’r cefn i’r chwith: B|Gira la cara trasera a la izquierda: B|把后面向左转：B|奥の面を左へ回そう：B
Turn the bottom until its gap, marked underneath, is at the front|Troa’r gwaelod nes bod ei fwlch, sydd wedi’i farcio oddi tano, ar y blaen|Gira la base hasta que su hueco, marcado debajo, quede delante|转动底层，直到底部标出的空位在前面|下に印のあるすき間が手前に来るまで、下の段を回そう
Turn the cube left|Troa’r ciwb cyfan i’r chwith|Gira todo el cubo a la izquierda|把整个魔方向左转|キューブ全体を左へ回そう
Turn the cube right|Troa’r ciwb cyfan i’r dde|Gira todo el cubo a la derecha|把整个魔方向右转|キューブ全体を右へ回そう
Turn the cube left, twice|Troa’r ciwb cyfan i’r chwith, ddwywaith|Gira todo el cubo a la izquierda, dos veces|把整个魔方向左转两次|キューブ全体を左へ2回まわそう
Turn the whole cube so the gap it’s in is at the front right|Troa’r ciwb cyfan fel bod y bwlch mae ynddo ar y blaen ar y dde|Gira todo el cubo para que el hueco donde está quede delante a la derecha|转动整个魔方，让它所在的空位在前右方|はまっているすき間が手前右に来るようにキューブ全体を回そう
the white corner|y gornel wen|la esquina blanca|白色角块|白いコーナー
the yellow L|yr L felen|la L amarilla|黄色 L 形|黄色いL
✓ You agree|✓ Rwyt ti’n cytuno|✓ Estás de acuerdo|✓ 你已同意|✓ 賛成した
First petal|Y petal cyntaf|Primer pétalo|第一片花瓣|最初の花びら
Next petal|Y petal nesaf|Siguiente pétalo|下一片花瓣|次の花びら
Same again|Yr un peth eto|Lo mismo otra vez|重复一次|繰り返そう
one turn to the left|un tro i’r chwith|un giro a la izquierda|向左转一次|左に1回
one turn to the right|un tro i’r dde|un giro a la derecha|向右转一次|右に1回
halfway round|hanner tro|media vuelta|转半圈|半回転
on the right|ar y dde|a la derecha|在右边|右
on the left|ar y chwith|a la izquierda|在左边|左
on top|ar y brig|arriba|在顶部|上
underneath|oddi tano|debajo|在底部|下
at the front|ar y blaen|delante|在前面|手前
at the back|yn y cefn|detrás|在后面|奥
First corner|Y gornel gyntaf|Primera esquina|第一个角块|最初のコーナー
Next corner|Y gornel nesaf|Siguiente esquina|下一个角块|次のコーナー
This corner|Y gornel hon|Esta esquina|这个角块|このコーナー`.split('\n')){const [key,...to]=line.split('|');plain.set(key,to)}
// Whole sentences with something in the middle, since the order of words isn't the same everywhere. <n> is a number, <turns> is moves, and anything else is a name that's translated too.
for(const line of `What we’re aiming for: One white petal round the yellow centre. The other <n> white edges are already in place underneath, so they stay there.|Beth rydyn ni’n anelu ato: Un petal gwyn o amgylch y canol melyn. Mae’r <n> ymyl wen arall yn eu lle oddi tano yn barod, felly maen nhw’n aros yno.|Nuestro objetivo: Un pétalo blanco junto al centro amarillo. Las otras <n> aristas blancas ya están en su sitio abajo, así que se quedan ahí.|我们的目标：黄色中心块旁边有一片白色花瓣。另外 <n> 个白色棱块已经在底部的正确位置，所以留在那里。|目標：黄色いセンターの横に白い花びらが1枚。残りの<n>個の白いエッジはもう下の正しい場所にあるので、そのままにしよう。
After <lesson>|Ar ôl <lesson>|Después de <lesson>|学完<lesson>后|<lesson>のあと
Two turns from solved: <turns1>, then <turns2>. Tap the keys or swipe the cube.|Dau dro o fod wedi’i ddatrys: <turns1>, yna <turns2>. Tapia’r bysellau neu sweipia’r ciwb.|A dos giros de resolverlo: <turns1>, luego <turns2>. Toca las teclas o desliza el cubo.|只差两步还原：<turns1>，再 <turns2>。点按按键或滑动魔方。|あと2手で完成：<turns1>、次に<turns2>。キーをタップするかキューブをスワイプしてね。
Stage <n1> of <n2>|Cam <n1> o <n2>|Etapa <n1> de <n2>|第 <n1> 阶段，共 <n2> 阶段|<n2>段階中<n1>段階目
Your next lesson is <lesson>.|Dy wers nesaf yw <lesson>.|Tu próxima lección es <lesson>.|你的下一课是<lesson>。|次のレッスンは<lesson>だよ。
You did the white corner in <n1> turns. It can be done in <n2>.|Gwnaethost ti’r gornel wen mewn <n1> tro. Gellir ei gwneud mewn <n2>.|Hiciste la esquina blanca en <n1> giros. Se puede hacer en <n2>.|你用了 <n1> 步完成白色角块。其实 <n2> 步就可以完成。|白いコーナーを<n1>手でできたね。<n2>手でもできるよ。
You did the yellow L in <n1> turns. It can be done in <n2>.|Gwnaethost ti’r L felen mewn <n1> tro. Gellir ei gwneud mewn <n2>.|Hiciste la L amarilla en <n1> giros. Se puede hacer en <n2>.|你用了 <n1> 步完成黄色 L 形。其实 <n2> 步就可以完成。|黄色いLを<n1>手でできたね。<n2>手でもできるよ。
You left the white corner. It can be done in <n>.|Gadewaist ti’r gornel wen. Gellir ei gwneud mewn <n>.|Dejaste la esquina blanca. Se puede hacer en <n>.|你跳过了白色角块。<n> 步就能完成。|白いコーナーは飛ばしたね。<n>手でできるよ。
You left the yellow L. It can be done in <n>.|Gadewaist ti’r L felen. Gellir ei gwneud mewn <n>.|Dejaste la L amarilla. Se puede hacer en <n>.|你跳过了黄色 L 形。<n> 步就能完成。|黄色いLは飛ばしたね。<n>手でできるよ。
<n1> of 1 solve|<n1> o 1 datrysiad|<n1> de 1 resolución|1 次还原中的 <n1> 次|1回中<n1>回
<n1> of <n2> solves|<n1> o <n2> datrysiad|<n1> de <n2> resoluciones|<n2> 次还原中的 <n1> 次|<n2>回中<n1>回
I’ve seen 1 solve. <n> more, and I can pick lessons from how you solve.|Rydw i wedi gweld 1 datrysiad. <n> arall, a gallaf ddewis gwersi ar sail dy ffordd di o ddatrys.|He visto 1 resolución. Con <n> más podré elegir lecciones según cómo resuelves.|我已观察了 1 次还原。再完成 <n> 次，我就能根据你的方法选择课程。|1回のソルブを見たよ。あと<n>回で、解き方に合ったレッスンを選べるよ。
I’ve seen <n> solves. One more, and I can pick lessons from how you solve.|Rydw i wedi gweld <n> ddatrysiad. Un arall, a gallaf ddewis gwersi ar sail dy ffordd di o ddatrys.|He visto <n> resoluciones. Con una más podré elegir lecciones según cómo resuelves.|我已观察了 <n> 次还原。再完成 1 次，我就能根据你的方法选择课程。|<n>回のソルブを見たよ。あと1回で、解き方に合ったレッスンを選べるよ。
I’ve seen 1 solve done the way I teach. <n> more, and I can pick lessons from how you solve.|Rydw i wedi gweld 1 datrysiad wedi’i wneud yn y ffordd rydw i’n ei dysgu. <n> arall, a gallaf ddewis gwersi ar sail dy ffordd di o ddatrys.|He visto 1 resolución hecha como te enseño. Con <n> más podré elegir lecciones según cómo resuelves.|我已观察了 1 次按我的方法进行的还原。再完成 <n> 次，就能为你选择课程。|教えた方法でのソルブを1回見たよ。あと<n>回で、解き方に合ったレッスンを選べるよ。
I’ve seen <n> solves done the way I teach. One more, and I can pick lessons from how you solve.|Rydw i wedi gweld <n> ddatrysiad wedi’u gwneud yn y ffordd rydw i’n ei dysgu. Un arall, a gallaf ddewis gwersi ar sail dy ffordd di o ddatrys.|He visto <n> resoluciones hechas como te enseño. Con una más podré elegir lecciones según cómo resuelves.|我已观察了 <n> 次按我的方法进行的还原。再完成 1 次，就能为你选择课程。|教えた方法でのソルブを<n>回見たよ。あと1回で、解き方に合ったレッスンを選べるよ。
I’ve watched your last <n> solves. Keep going, and I’ll tell you if I spot something.|Rydw i wedi gwylio dy <n> datrysiad diwethaf. Dal ati, a byddaf yn dweud wrthyt os sylwaf ar rywbeth.|He visto tus últimas <n> resoluciones. Sigue y te avisaré si detecto algo.|我看过你最近的 <n> 次还原。继续加油，有新发现我会告诉你。|最近の<n>回のソルブを見たよ。続けてね。何か気づいたら教えるよ。
Rate me says to start with <lesson>|Mae Graddia fi yn awgrymu dechrau gyda <lesson>|Evalúame recomienda empezar por <lesson>|评级建议从<lesson>开始|レベルチェックでは<lesson>から始めるとよさそうだよ
Cubers call it: <method>|Mae ciwbwyr yn ei alw’n: <method>|Los cuberos lo llaman: <method>|玩家称它为：<method>|キューバーはこう呼ぶよ：<method>
It would have saved you 1 turn on your last solve|Byddai wedi arbed 1 tro i ti ar dy ddatrysiad diwethaf|Te habría ahorrado 1 giro en tu última resolución|上次还原可以少转 1 步|前回のソルブで1手節約できたはずだよ
It would have saved you <n> turns on your last solve|Byddai wedi arbed <n> tro i ti ar dy ddatrysiad diwethaf|Te habría ahorrado <n> giros en tu última resolución|上次还原可以少转 <n> 步|前回のソルブで<n>手節約できたはずだよ
Step <n1> of <n2>|Cam <n1> o <n2>|Paso <n1> de <n2>|第 <n1> 步，共 <n2> 步|<n2>ステップ中<n1>
Cube <n1> of <n2>|Ciwb <n1> o <n2>|Cubo <n1> de <n2>|第 <n1> 个魔方，共 <n2> 个|<n2>個中<n1>個目
<n> short steps|<n> cam byr|<n> pasos cortos|<n> 个小步骤|短い<n>ステップ
Picked for you: <lesson>|Wedi’i dewis i ti: <lesson>|Elegida para ti: <lesson>|为你挑选：<lesson>|きみへのおすすめ：<lesson>
Start <lesson>|Dechrau <lesson>|Empezar <lesson>|开始<lesson>|<lesson>を始める
Carry on with <lesson>|Dal ati gyda <lesson>|Seguir con <lesson>|继续<lesson>|<lesson>の続きから
<lesson> · step <n1> of <n2>|<lesson> · cam <n1> o <n2>|<lesson> · paso <n1> de <n2>|<lesson> · 第 <n1> 步，共 <n2> 步|<lesson> · <n2>ステップ中<n1>
<lesson> · two quick cubes|<lesson> · dau giwb cyflym|<lesson> · dos cubos rápidos|<lesson> · 两个快速练习|<lesson> · さっと2回
What we’re aiming for: Four white petals round the yellow centre.|Beth rydyn ni’n anelu ato: pedair petal wen o amgylch y canol melyn.|Nuestro objetivo: cuatro pétalos blancos alrededor del centro amarillo.|我们的目标：黄色中心周围有四片白色花瓣。|めざす形：黄色いセンターのまわりに白い花びらが4枚。
in <n> days|ymhen <n> diwrnod|dentro de <n> días|<n> 天后|<n>日後
You’ve got it for now. Come back <when> to see if it’s stuck.|Rwyt ti’n ei gofio am y tro. Tyrd yn ôl <when> i weld a wyt ti’n dal i’w gofio.|Por ahora lo tienes. Vuelve <when> para ver si lo recuerdas.|你暂时掌握了。<when>回来看看是否记牢了。|今は覚えられているね。<when>もう一度確認しよう。
This is a quicker way to do part of <lesson>. Learn that one first.|Dyma ffordd gyflymach o wneud rhan o <lesson>. Dysga’r wers honno yn gyntaf.|Esta es una forma más rápida de hacer parte de <lesson>. Aprende primero esa lección.|这是完成<lesson>部分步骤的更快方法。请先学那一课。|<lesson>の一部をもっと速く行う方法だよ。先にそちらを覚えよう。
Getting the solver: <n>%|Llwytho’r datryswr: <n>%|Cargando el solucionador: <n>%|正在加载求解器：<n>%|ソルバー読み込み中：<n>%
Nothing of <n> moves or fewer.|Dim ateb mewn <n> symudiad neu lai.|No hay solución en <n> giros o menos.|没有 <n> 步或更少的解法。|<n>手以下の解法なし。
1 move|1 symudiad|1 giro|1 步|1手
<n> moves|<n> symudiad|<n> giros|<n> 步|<n>手
1 move longer than the first answer.|1 symudiad yn hirach na’r ateb cyntaf.|1 giro más que la primera solución.|比第一个解法多 1 步。|最初の解法より1手長いよ。
<n> moves longer than the first answer.|<n> symudiad yn hirach na’r ateb cyntaf.|<n> giros más que la primera solución.|比第一个解法多 <n> 步。|最初の解法より<n>手長いよ。
There’s no solution of <n> moves or fewer.|Does dim ateb mewn <n> symudiad neu lai.|No hay solución de <n> giros o menos.|不存在 <n> 步或更少的解法。|<n>手以下の解法はないよ。
1 back turn.|1 tro ar yr wyneb cefn.|1 giro de la cara trasera.|后面转动 1 步。|背面の回転は1手。
<n> back turns.|<n> tro ar yr wyneb cefn.|<n> giros de la cara trasera.|后面转动 <n> 步。|背面の回転は<n>手。
1 back turn. That’s the fewest I could find.|1 tro ar yr wyneb cefn. Dyna’r lleiaf y llwyddais i’w ganfod.|1 giro de la cara trasera. Es el mínimo que he encontrado.|后面转动 1 步。这是我能找到的最少次数。|背面の回転は1手。見つけられた中ではこれが最少だよ。
<n> back turns. That’s the fewest I could find.|<n> tro ar yr wyneb cefn. Dyna’r lleiaf y llwyddais i’w ganfod.|<n> giros de la cara trasera. Es el mínimo que he encontrado.|后面转动 <n> 步。这是我能找到的最少次数。|背面の回転は<n>手。見つけられた中ではこれが最少だよ。
Hold your cube like this. Find the <u>, <f> and <r> corner. Hold it nearest you, with <u2> on top and <f2> in front.|Dalia dy giwb fel hyn. Chwilia am y gornel <u>, <f> a <r>. Dalia hi agosaf atat ti, gyda <u2> ar y brig a <f2> ar y blaen.|Sujeta el cubo así. Busca la esquina de color <u>, <f> y <r>. Colócala lo más cerca de ti, con <u2> arriba y <f2> delante.|像这样握住魔方。找到<u>、<f>、<r>角块。将它靠近你，<u2>朝上，<f2>朝前。|このように持とう。<u>、<f>、<r>のコーナーを探し、<u2>が上、<f2>が手前になるように、そのコーナーを一番近くに持ってきてね。
Find the <u>, <f> and <r> corner. Hold your cube with it nearest you: <u2> on top, <f2> in front. It should look like the picture.|Chwilia am y gornel <u>, <f> a <r>. Dalia’r ciwb gyda hi agosaf atat ti: <u2> ar y brig, <f2> ar y blaen. Dylai edrych fel y llun.|Busca la esquina de color <u>, <f> y <r>. Sujeta el cubo con ella lo más cerca de ti: <u2> arriba, <f2> delante. Debe verse como la imagen.|找到<u>、<f>、<r>角块。握住魔方，使它靠近你：<u2>朝上，<f2>朝前。应与图片一致。|<u>、<f>、<r>のコーナーを探そう。そのコーナーが手前に来るように、<u2>を上、<f2>を手前にして持ってね。絵と同じにしよう。
Hold your cube with <top> on top and <front> facing you. It should look like the picture.|Dalia’r ciwb gyda <top> ar y brig a <front> yn dy wynebu. Dylai edrych fel y llun.|Sujeta el cubo con <top> arriba y <front> hacia ti. Debe verse como la imagen.|握住魔方，<top>朝上，<front>朝向你。应与图片一致。|<top>を上、<front>を手前にしてキューブを持とう。絵と同じにしてね。
<isOne>, <isTwo> edge|Ymyl <isOne> a <isTwo>|Arista de color <isOne> y <isTwo>|<isOne>和<isTwo>棱块|<isOne>と<isTwo>のエッジ
<isOne>, <isTwo>, <isThree> corner|Cornel <isOne>, <isTwo> a <isThree>|Esquina de color <isOne>, <isTwo> y <isThree>|<isOne>、<isTwo>、<isThree>角块|<isOne>、<isTwo>、<isThree>のコーナー
<isSay>: <turns>.|<isSay>: <turns>.|<isSay>: <turns>.|<isSay>：<turns>。|<isSay>：<turns>。
<isSay>.|<isSay>.|<isSay>.|<isSay>。|<isSay>。
Turn the top <isHow> so this corner sits above the marked gap.|Troa’r brig <isHow> fel bod y gornel hon uwchben y bwlch wedi’i farcio.|Gira la capa superior <isHow> para que esta esquina quede encima del hueco marcado.|将顶层<isHow>，使这个角块位于标记的空位上方。|上面を<isHow>、このコーナーを印の場所の真上に持ってこよう。
White edge <n> of <n2>|Ymyl wen <n> o <n2>|Arista blanca <n> de <n2>|第 <n> 个白色棱块，共 <n2> 个|白いエッジ <n2>個中<n>個目
White corner <n> of <n2>|Cornel wen <n> o <n2>|Esquina blanca <n> de <n2>|第 <n> 个白色角块，共 <n2> 个|白いコーナー <n2>個中<n>個目
What we’re aiming for: <isAim>|Beth rydyn ni’n anelu ato: <isAim>|Nuestro objetivo: <isAim>|我们的目标：<isAim>|目標：<isAim>
Turn the top <isHow>, once more, to make the star whole.|Troa’r brig <isHow>, unwaith eto, i wneud y seren yn gyflawn.|Gira la capa superior <isHow>, una vez más, para completar la estrella.|再将顶层<isHow>，拼成完整星形。|上面をもう一度<isHow>、星を完成させよう。
F, Righty, F′ turns a line into the cross. First, front to the right: <turns>.|Mae F, Righty, F′ yn troi llinell yn groes. Yn gyntaf, y blaen i’r dde: <turns>.|F, Righty, F′ convierte una línea en la cruz. Primero, la cara frontal a la derecha: <turns>.|F、Righty、F′ 把一字变成十字。先将前面向右转：<turns>。|F、Righty、F′で直線がクロスになるよ。まず手前を右へ：<turns>。
F, Righty, F′ turns an L into a line. First, front to the right: <turns>.|Mae F, Righty, F′ yn troi L yn llinell. Yn gyntaf, y blaen i’r dde: <turns>.|F, Righty, F′ convierte una L en una línea. Primero, la cara frontal a la derecha: <turns>.|F、Righty、F′ 把 L 形变成一字。先将前面向右转：<turns>。|F、Righty、F′でL字が直線になるよ。まず手前を右へ：<turns>。
No yellow edges on top yet. F, Righty, F′ makes an L. First, front to the right: <turns>.|Dim ymylon melyn ar y brig eto. Mae F, Righty, F′ yn gwneud L. Yn gyntaf, y blaen i’r dde: <turns>.|Aún no hay aristas amarillas arriba. F, Righty, F′ hace una L. Primero, la cara frontal a la derecha: <turns>.|顶部还没有黄色棱块。F、Righty、F′ 会形成 L 形。先将前面向右转：<turns>。|上に黄色いエッジがまだないよ。F、Righty、F′でL字になるよ。まず手前を右へ：<turns>。
And once more, to finish the U2.|Ac unwaith eto, i orffen yr U2.|Y una vez más, para terminar el U2.|再来一次，完成 U2。|もう1回で、U2が終わるよ。
Do Righty, <isTimes>, until its yellow is underneath. The rest looks wrong until the end.|Gwna Righty, <isTimes>, nes bod ei melyn oddi tano. Mae’r gweddill yn edrych yn anghywir tan y diwedd.|Haz Righty, <isTimes>, hasta que su amarillo quede debajo. El resto parecerá mal hasta el final.|做 Righty，<isTimes>，直到它的黄色朝下。其余部分到最后才会正常。|黄色が下に来るまでRightyを<isTimes>。ほかは最後まで間違って見えるよ。
Same again: bring it round, then Righty, <isTimes>.|Yr un peth eto: tyrd â hi yma, yna Righty, <isTimes>.|Otra vez: tráela y luego Righty, <isTimes>.|再来一次：把它转过来，然后做 Righty，<isTimes>。|同じように。持ってきて、Rightyを<isTimes>。
Turn the whole cube until <isColour> is at the front.|Troa’r ciwb cyfan nes bod <isColour> ar y blaen.|Gira todo el cubo hasta que el <isColour> quede delante.|转动整个魔方，直到<isColour>在前面。|<isColour>が手前に来るまでキューブ全体を回そう。
That was Righty. Turn the front to the left: <turns>.|Dyna Righty. Troa’r blaen i’r chwith: <turns>.|Eso fue Righty. Gira la cara frontal a la izquierda: <turns>.|这就是 Righty。把前面向左转：<turns>。|今のがRighty。手前の面を左へ回そう：<turns>。
That was Sune.|Dyna Sune.|Eso fue Sune.|这就是 Sune。|今のがSune。
Turn the top <isHow> so its two ends are at the back and the left.|Troa’r brig <isHow> fel bod ei ddau ben yn y cefn ac ar y chwith.|Gira la capa superior <isHow> para que sus dos extremos queden atrás y a la izquierda.|将顶层<isHow>，让它的两端在后面和左边。|上面を<isHow>、両端が奥と左に来るようにしよう。
Turn the top <isHow> so the line goes from left to right.|Troa’r brig <isHow> fel bod y llinell yn mynd o’r chwith i’r dde.|Gira la capa superior <isHow> para que la línea vaya de izquierda a derecha.|将顶层<isHow>，让一字从左到右。|上面を<isHow>、直線を左右の向きにしよう。
Turn the top <isHow>. Then the <isColour1> and <isColour2> sides match their centres.|Troa’r brig <isHow>. Yna mae’r ochrau <isColour1> a <isColour2> yn cyfateb i’w canolau.|Gira la capa superior <isHow>. Así los lados <isColour1> y <isColour2> coinciden con sus centros.|将顶层<isHow>。这样<isColour1>和<isColour2>侧面就与中心块一致。|上面を<isHow>。これで<isColour1>と<isColour2>の面がセンターと合うよ。
Turn the whole cube <isHow> so one is at the back and the other is on the right.|Troa’r ciwb cyfan <isHow> fel bod un yn y cefn a’r llall ar y dde.|Gira todo el cubo <isHow> para que uno quede atrás y el otro a la derecha.|将整个魔方<isHow>，让一个在后面，另一个在右边。|キューブ全体を<isHow>、1つが奥、もう1つが右に来るようにしよう。
Turn the whole cube <isHow>, so <isColour> is at the front.|Troa’r ciwb cyfan <isHow>, fel bod <isColour> ar y blaen.|Gira todo el cubo <isHow>, para que el <isColour> quede delante.|将整个魔方<isHow>，让<isColour>在前面。|キューブ全体を<isHow>、<isColour>を手前にしよう。
After a <isName>, turn left|Ar ôl <isName>, troa i’r chwith|Después de <isName>, gira a la izquierda|做完 <isName> 后，向左转|<isName>のあとは左へ
After a <isName>, turn right|Ar ôl <isName>, troa i’r dde|Después de <isName>, gira a la derecha|做完 <isName> 后，向右转|<isName>のあとは右へ
Then do a <isName>.|Yna gwna <isName>.|Luego haz <isName>.|然后做 <isName>。|それから<isName>をしよう。
Turns: <isAim>|Troadau: <isAim>|Giros: <isAim>|转法：<isAim>|回し方：<isAim>
Next: <isTitle>|Nesaf: <isTitle>|Siguiente: <isTitle>|下一课：<isTitle>|次：<isTitle>
F, Righty backwards, F′ goes straight to the cross. First, front to the right: <turns>.|Mae F, Righty tuag yn ôl, F′ yn mynd yn syth i’r groes. Yn gyntaf, y blaen i’r dde: <turns>.|F, Righty al revés, F′ va directo a la cruz. Primero, la cara frontal a la derecha: <turns>.|F、反向 Righty、F′ 直接变成十字。先将前面向右转：<turns>。|F、Rightyの逆、F′でそのままクロスに。まず手前を右へ：<turns>。
That was Righty backwards. Turn the front to the left: <turns>.|Dyna Righty tuag yn ôl. Troa’r blaen i’r chwith: <turns>.|Eso fue Righty al revés. Gira la cara frontal a la izquierda: <turns>.|这就是反向 Righty。把前面向左转：<turns>。|今のがRightyの逆。手前の面を左へ回そう：<turns>。
It’s the white and <isColour> piece. Turn the whole cube so it can go in at the front.|Y darn gwyn a <isColour> ydy e. Troa’r ciwb cyfan fel y gall fynd i mewn ar y blaen.|Es la pieza blanca y de color <isColour>. Gira todo el cubo para que pueda entrar por delante.|这是白色和<isColour>的块。转动整个魔方，让它能从前面放入。|白と<isColour>のピースだよ。手前から入れられるようにキューブ全体を回そう。
Look for the white, <isColour1> and <isColour2> corner, and its edge.|Chwilia am y gornel wen, <isColour1> a <isColour2>, a’i hymyl.|Busca la esquina blanca, <isColour1> y <isColour2>, y su arista.|找到白色、<isColour1>和<isColour2>的角块，以及它的棱块。|白、<isColour1>、<isColour2>のコーナーと、そのエッジを探そう。
Righty works at the front right. Turn the whole cube until the white, <isColour1> and <isColour2> corner and its gap are there.|Mae Righty yn gweithio ar y blaen ar y dde. Troa’r ciwb cyfan nes bod y gornel wen, <isColour1> a <isColour2> a’i bwlch yno.|Righty funciona delante a la derecha. Gira todo el cubo hasta que la esquina blanca, <isColour1> y <isColour2> y su hueco estén ahí.|Righty 在前右方使用。转动整个魔方，让白色、<isColour1>和<isColour2>的角块及其空位在那里。|Rightyは手前右で使うよ。白、<isColour1>、<isColour2>のコーナーとそのすき間が来るまで、キューブ全体を回そう。
They’re the <isColour1> and <isColour2> ones. Turn the whole cube so their gap is at the front right.|Y rhai <isColour1> a <isColour2> ydyn nhw. Troa’r ciwb cyfan fel bod eu bwlch ar y blaen ar y dde.|Son las de color <isColour1> y <isColour2>. Gira todo el cubo para que su hueco quede delante a la derecha.|它们是<isColour1>和<isColour2>的那两个。转动整个魔方，让它们的空位在前右方。|<isColour1>と<isColour2>の2つだよ。そのすき間が手前右に来るようにキューブ全体を回そう。
This is the white and <isColour> piece.|Dyma’r darn gwyn a <isColour>.|Esta es la pieza blanca y de color <isColour>.|这是白色和<isColour>的块。|これは白と<isColour>のピース。
This is the white and <isColour> piece, and its gap is already in the right place.|Dyma’r darn gwyn a <isColour>, ac mae ei fwlch yn y lle cywir yn barod.|Esta es la pieza blanca y de color <isColour>, y su hueco ya está en el lugar correcto.|这是白色和<isColour>的块，它的空位已经在正确的位置。|これは白と<isColour>のピースで、すき間はもう正しい場所にあるよ。
Same again: get it above, then Righty, <n> times this time.|Yr un peth eto: ei chael uwch ei ben, yna Righty, <n> gwaith y tro hwn.|Lo mismo otra vez: ponla encima y luego Righty, <n> veces esta vez.|同样再来：转到它上方，然后做 Righty，这次 <n> 次。|同じようにもう一度：上に持ってきて、Rightyを今回は<n>回。
Same again: it’s above it, so Righty, <n> times this time.|Yr un peth eto: mae hi uwch ei ben, felly Righty, <n> gwaith y tro hwn.|Lo mismo otra vez: ya está encima, así que Righty, <n> veces esta vez.|同样再来：已经在上方，所以做 Righty，这次 <n> 次。|同じようにもう一度：もう上にあるので、Rightyを今回は<n>回。
The same sequence takes it out and puts it back: <n> times.|Mae’r un dilyniant yn ei thynnu allan a’i rhoi’n ôl: <n> gwaith.|La misma secuencia la saca y la vuelve a meter: <n> veces.|同样的公式把它取出再放回：<n> 次。|同じ手順で取り出して、また入れよう：<n>回。
The other <n> white edges are already in place underneath, so they stay there.|Mae’r <n> ymyl wen arall yn eu lle oddi tano yn barod, felly maen nhw’n aros yno.|Las otras <n> aristas blancas ya están en su sitio abajo, así que se quedan ahí.|另外 <n> 个白色棱块已经在底部的正确位置，所以留在那里。|残りの<n>個の白いエッジはもう下の正しい場所にあるので、そのままにしよう。
White corner <n> of <n2>: get it out|Cornel wen <n> o <n2>: ei rhyddhau|Esquina blanca <n> de <n2>: sácala|白色角块，第 <n> 个，共 <n2> 个：先取出|白いコーナー <n2>個中<n>個目を取り出そう
I’ve done <isName>|Rydw i wedi gwneud <isName>|He hecho <isName>|我做完了 <isName>|<isName>をしたよ
Turn your cube right over, so <isColour> is on top.|Troa dy giwb drosodd, fel bod <isColour> ar y brig.|Dale la vuelta al cubo para que el color <isColour> quede arriba.|把魔方翻过来，让<isColour>朝上。|<isColour>が上に来るように、キューブをひっくり返そう。
Already done: <isA>|Wedi’i wneud yn barod: <isA>|Ya está hecho: <isA>|已经完成：<isA>|もうできている：<isA>
Already done: <isA> and <isB>|Wedi’i wneud yn barod: <isA>, <isB>|Ya está hecho: <isA>, <isB>|已经完成：<isA>、<isB>|もうできている：<isA>、<isB>
Already done: <isA>, <isB> and <isC>|Wedi’i wneud yn barod: <isA>, <isB>, <isC>|Ya está hecho: <isA>, <isB>, <isC>|已经完成：<isA>、<isB>、<isC>|もうできている：<isA>、<isB>、<isC>
Already done: <isA>, <isB>, <isC> and <isD>|Wedi’i wneud yn barod: <isA>, <isB>, <isC>, <isD>|Ya está hecho: <isA>, <isB>, <isC>, <isD>|已经完成：<isA>、<isB>、<isC>、<isD>|もうできている：<isA>、<isB>、<isC>、<isD>
Already done: <isA>, <isB>, <isC>, <isD> and <isE>|Wedi’i wneud yn barod: <isA>, <isB>, <isC>, <isD>, <isE>|Ya está hecho: <isA>, <isB>, <isC>, <isD>, <isE>|已经完成：<isA>、<isB>、<isC>、<isD>、<isE>|もうできている：<isA>、<isB>、<isC>、<isD>、<isE>
Already done: <isA>, <isB>, <isC>, <isD>, <isE> and <isF>|Wedi’i wneud yn barod: <isA>, <isB>, <isC>, <isD>, <isE>, <isF>|Ya está hecho: <isA>, <isB>, <isC>, <isD>, <isE>, <isF>|已经完成：<isA>、<isB>、<isC>、<isD>、<isE>、<isF>|もうできている：<isA>、<isB>、<isC>、<isD>、<isE>、<isF>
Already done: <isA>, <isB>, <isC>, <isD>, <isE>, <isF> and <isG>|Wedi’i wneud yn barod: <isA>, <isB>, <isC>, <isD>, <isE>, <isF>, <isG>|Ya está hecho: <isA>, <isB>, <isC>, <isD>, <isE>, <isF>, <isG>|已经完成：<isA>、<isB>、<isC>、<isD>、<isE>、<isF>、<isG>|もうできている：<isA>、<isB>、<isC>、<isD>、<isE>、<isF>、<isG>
We’ll do one sequence, <n> times.|Byddwn ni’n gwneud un dilyniant, <n> gwaith.|Haremos una secuencia, <n> veces.|我们做一组公式，共 <n> 次。|手順1つを<n>回しよう。
I’ve done <turns>|Rydw i wedi gwneud <turns>|He hecho <turns>|我做完了 <turns>|<turns>をしたよ
You did <isPart> in <n> turns. It can be done in <isBest>.|Gwnaethost ti <isPart> mewn <n> tro. Gellir ei wneud mewn <isBest>.|Hiciste <isPart> en <n> giros. Se puede hacer en <isBest>.|你用了 <n> 步完成<isPart>。其实 <isBest> 步就可以完成。|<isPart>を<n>手でできたね。<isBest>手でもできるよ。
You left <isPart>. It can be done in <isBest>.|Gadewaist ti <isPart>. Gellir ei wneud mewn <isBest>.|Dejaste <isPart>. Se puede hacer en <isBest>.|你跳过了<isPart>。<isBest> 步就能完成。|<isPart>は飛ばしたね。<isBest>手でできるよ。
<n> white petals round the yellow centre.|<n> petal gwyn o amgylch y canol melyn.|<n> pétalos blancos alrededor del centro amarillo.|黄色中心块周围有 <n> 片白花瓣。|黄色のセンターの周りに白い花びらが<n>枚。
This cube needs <n>.|Mae angen <n> ar y ciwb hwn.|Este cubo necesita <n>.|这个魔方还需要 <n> 片。|このキューブには<n>枚必要だよ。
That’s <n> petals|Dyna <n> petal|Ya tienes <n> pétalos|已完成 <n> 片花瓣|花びらが<n>枚できた
<isTitle>: <n> of 4|<isTitle>: <n> o 4|<isTitle>: <n> de 4|<isTitle>：<n>/4|<isTitle>：4つ中<n>
<isSequence> again|<isSequence> eto|Otra vez <isSequence>|再做一次 <isSequence>|もう一度<isSequence>
That’s <n> of <n2>. Keep going, even if it looks wrong for now.|Dyna <n> o <n2>. Dal ati, hyd yn oed os yw’n edrych yn anghywir am y tro.|Llevas <n> de <n2>. Sigue, aunque por ahora parezca mal.|已完成 <n2> 次中的 <n> 次。即使暂时看起来不对，也要继续。|<n2>回中<n>回できたよ。今は崩れて見えても続けよう。
That’s <n> of <n2>. This is the last one.|Dyna <n> o <n2>. Dyma’r un olaf.|Llevas <n> de <n2>. Esta es la última.|已完成 <n2> 次中的 <n> 次。这是最后一次。|<n2>回中<n>回。これが最後だよ。
<isColour> is on top|<isColour> ar y brig|<isColour> está arriba|<isColour> 朝上|<isColour>が上
<isColour> is at the front|<isColour> ar y blaen|<isColour> está delante|<isColour> 朝前|<isColour>が手前
I’ve done <turns> twice|Rydw i wedi gwneud <turns> ddwywaith|He hecho <turns> dos veces|我完成了两次 <turns>|<turns>を2回やった
You did <turns>|Fe wnest ti <turns>|Hiciste <turns>|你完成了 <turns>|<turns>をやったね
Petal <n> of <n2>|Petal <n> o <n2>|Pétalo <n> de <n2>|第 <n> 片花瓣，共 <n2> 片|<n2>枚中<n>枚目
<isPiece> <n> of <n2>: get it out|<isPiece> <n> o <n2>: ei dynnu allan|<isPiece> <n> de <n2>: sacarla|第 <n>/<n2> 个<isPiece>：取出|<n2>個中<n>個目の<isPiece>：取り出す
Turn the <isDirection>: <turns>.|Troa’r <isDirection>: <turns>.|Gira <isDirection>: <turns>.|转动<isDirection>：<turns>。|<isDirection>回そう：<turns>。
<isDirection>, twice|<isDirection>, ddwywaith|<isDirection>, dos veces|<isDirection>两次|<isDirection>2回
The white is <isPosition>|Mae’r gwyn <isPosition>|El blanco está <isPosition>|白色<isPosition>|白は<isPosition>にあるよ
<isColour> is <isPosition>|Mae’r <isColour> <isPosition>|El <isColour> está <isPosition>|<isColour><isPosition>|<isColour>は<isPosition>にあるよ
Turn your whole cube so <isFront> is at the front.|Troa dy giwb cyfan fel bod <isFront> ar y blaen.|Gira todo el cubo para que <isFront> quede delante.|转动整个魔方，使 <isFront> 朝前。|<isFront>が手前になるようにキューブ全体を回そう。
Turn your cube right over, so <isTop> is on top and <isFront> is at the front.|Troa dy giwb drosodd fel bod <isTop> ar y brig a <isFront> ar y blaen.|Dale la vuelta al cubo para que <isTop> quede arriba y <isFront> delante.|将魔方翻过来，使 <isTop> 朝上、<isFront> 朝前。|<isTop>が上、<isFront>が手前になるようにキューブをひっくり返そう。
Its side is <isColour>, the same as the centre below it. So turn the front twice: F, then F again.|Mae ei ochr yn <isColour>, yr un lliw â’r canol oddi tani. Felly troa’r blaen ddwywaith: F, ac yna F eto.|Su lado es de color <isColour>, igual que el centro de debajo. Gira la cara frontal dos veces: F y otra vez F.|它的侧面是<isColour>，与下方中心块相同。所以将前面转两次：F，再 F。|側面は<isColour>で、下のセンターと同じ色だよ。手前を2回、F、それからもう一度F。
Find the petal with <isColour> on its side. Turn the top <isTurnTop> so it’s above the <isColour> centre.|Chwilia am y petal sydd â <isColour> ar ei ochr. Troa’r brig <isTurnTop> fel ei fod uwchben y canol o’r un lliw.|Busca el pétalo de color <isColour> en el lado. Gira la capa superior <isTurnTop> para que quede encima del centro de ese color.|找到侧面为<isColour>的花瓣。将顶层<isTurnTop>，使它位于该颜色中心块上方。|側面が<isColour>の花びらを探そう。上面を<isTurnTop>、同じ色のセンターの上に持ってこよう。
Find the petal with <isColour> on its side. Turn the top until it’s above the <isColour> centre.|Chwilia am y petal sydd â <isColour> ar ei ochr. Troa’r brig nes ei fod uwchben y canol o’r un lliw.|Busca el pétalo de color <isColour> en el lado. Gira la capa superior hasta que quede encima del centro de ese color.|找到侧面为<isColour>的花瓣。转动顶层，直到它位于该颜色中心块上方。|側面が<isColour>の花びらを探そう。同じ色のセンターの上に来るまで上面を回そう。
The petal’s side matches the <isColour> centre. Turn the front twice, and white goes underneath.|Mae ochr y petal yn cyfateb i’r canol <isColour>. Troa’r blaen ddwywaith, ac mae’r gwyn yn mynd oddi tano.|El lado del pétalo coincide con el centro de color <isColour>. Gira la cara frontal dos veces y el blanco quedará debajo.|花瓣的侧面与<isColour>中心块匹配。前面转两次，白色就朝下。|花びらの側面が<isColour>のセンターと合ったね。手前を2回回すと白が下に移るよ。
Turn the top <isDirection> to make the star whole.|Troa’r brig <isDirection> i wneud y seren yn gyflawn.|Gira la capa superior <isDirection> para completar la estrella.|将顶层<isDirection>，拼成完整星形。|上面を<isDirection>、星を完成させよう。
That’s <n> petals down|Dyna <n> o betalau wedi mynd i lawr|<n> pétalos abajo|<n> 片花瓣已到底部|花びらが<n>枚下に来たね
That isn’t part of <isSequence>. Undo until you’re back on track.|Dydy hynny ddim yn rhan o <isSequence>. Dadwna nes dy fod yn ôl ar y trywydd iawn.|Eso no forma parte de <isSequence>. Deshaz hasta volver al camino correcto.|这不是 <isSequence> 的一部分。撤销直到回到正确步骤。|それは<isSequence>の手順にないよ。正しいところまで戻ろう。
<isSequence> <n> of <n2>|<isSequence> <n> o <n2>|<isSequence> <n> de <n2>|<isSequence> 第 <n> 次，共 <n2> 次|<isSequence> <n2>回中<n>回目
This is <isSequence>|Dyma <isSequence>|Esto es <isSequence>|这就是 <isSequence>|これが<isSequence>
It’s underneath already, but in the wrong place. <isSequence> lifts it out. Then it can go where it belongs.|Mae hi oddi tano’n barod, ond yn y lle anghywir. Mae <isSequence> yn ei chodi allan. Yna gall fynd i’w lle.|Ya está debajo, pero en un lugar equivocado. <isSequence> la saca. Después podrá ir a su sitio.|它已在底部，但位置错误。用 <isSequence> 将它取出，再放到正确位置。|もう下にあるけど場所が違うよ。<isSequence>で上に出してから正しい場所に入れよう。
It’s in its gap, but the wrong way round. <isSequence> takes it out and puts it back: <isTimes>.|Mae hi yn ei bwlch, ond y ffordd anghywir. Mae <isSequence> yn ei thynnu allan a’i rhoi’n ôl: <isTimes>.|Está en su hueco, pero mal orientada. <isSequence> la saca y la vuelve a colocar: <isTimes>.|它在自己的位置，但方向错误。用 <isSequence> 将它取出并放回：<isTimes>。|正しい場所だけど向きが違うよ。<isSequence>で出して入れ直そう：<isTimes>。
It goes in the marked gap. Get it above, then one <isSequence> drops it in.|Mae hi’n perthyn i’r bwlch wedi’i farcio. Tyrd â hi uwch ei ben, yna mae un <isSequence> yn ei rhoi yn ei lle.|Va en el hueco marcado. Ponla encima y un <isSequence> la colocará.|它应放入标记的空位。先移到上方，再做一次 <isSequence> 即可归位。|印の場所に入るよ。真上に持ってきて、<isSequence>を1回やると入るよ。
It goes in the marked gap. Get it above, then do <isSequence> until it drops in: <isTimes>.|Mae hi’n perthyn i’r bwlch wedi’i farcio. Tyrd â hi uwch ei ben, yna gwna <isSequence> nes iddi fynd i’w lle: <isTimes>.|Va en el hueco marcado. Ponla encima y haz <isSequence> hasta que encaje: <isTimes>.|它应放入标记的空位。先移到上方，再重复 <isSequence> 直到归位：<isTimes>。|印の場所に入るよ。真上に持ってきて、入るまで<isSequence>を繰り返そう：<isTimes>。
It goes in the marked gap, and it’s above it already. One <isSequence> drops it in.|Mae hi’n perthyn i’r bwlch wedi’i farcio ac mae hi uwch ei ben yn barod. Mae un <isSequence> yn ei rhoi yn ei lle.|Va en el hueco marcado y ya está encima. Un <isSequence> la colocará.|它应放入标记的空位，且已在上方。做一次 <isSequence> 即可。|印の場所に入るよ。もう真上にあるから<isSequence>を1回やると入るよ。
It goes in the marked gap, and it’s above it already. Do <isSequence> until it drops in: <isTimes>.|Mae hi’n perthyn i’r bwlch wedi’i farcio ac mae hi uwch ei ben yn barod. Gwna <isSequence> nes iddi fynd i’w lle: <isTimes>.|Va en el hueco marcado y ya está encima. Haz <isSequence> hasta que encaje: <isTimes>.|它应放入标记的空位，且已在上方。重复 <isSequence> 直到归位：<isTimes>。|印の場所に入るよ。もう真上にあるから入るまで<isSequence>を繰り返そう：<isTimes>。
Same again: get it above, then <isSequence>, <isTimes> this time.|Yr un peth eto: tyrd â hi uwch ei ben, yna <isSequence>, <isTimes> y tro hwn.|Otra vez: ponla encima, luego <isSequence>, <isTimes> esta vez.|再来一次：移到上方，然后做 <isSequence>，这次<isTimes>。|同じように。真上に持ってきてから<isSequence>、今度は<isTimes>。
Same again: it’s above it, so <isSequence>, <isTimes> this time.|Yr un peth eto: mae hi uwch ei ben, felly <isSequence>, <isTimes> y tro hwn.|Otra vez: ya está encima, así que <isSequence>, <isTimes> esta vez.|再来一次：它已在上方，所以做 <isSequence>，这次<isTimes>。|同じように。真上にあるから<isSequence>、今度は<isTimes>。
Next is <turns>: <isDirection>.|Nesaf mae <turns>: <isDirection>.|Sigue <turns>: <isDirection>.|下一步是 <turns>：<isDirection>。|次は<turns>：<isDirection>。
Look at the white, <isColour1> and <isColour2> corner. It belongs between the <isColour1> and <isColour2> sides. Turn the top <isDirection> so it sits above that gap.|Edrycha ar y gornel wen, <isColour1> a <isColour2>. Mae hi’n perthyn rhwng ochrau’r ddau liw hynny. Troa’r brig <isDirection> fel ei bod uwchben y bwlch.|Mira la esquina blanca, <isColour1> y <isColour2>. Va entre las caras de esos dos colores. Gira la capa superior <isDirection> para ponerla encima del hueco.|看白色、<isColour1>、<isColour2>的角块。它属于这两种颜色的面之间。将顶层<isDirection>，使它在空位上方。|白、<isColour1>、<isColour2>のコーナーを見よう。その2色の面の間に入るよ。上面を<isDirection>、その場所の真上に合わせよう。
Righty works at the front right. Turn the whole cube until <isPiece> and its gap are there.|Mae Righty yn gweithio ar y dde o’r blaen. Troa’r ciwb cyfan nes bod <isPiece> a’i bwlch yn y fan honno.|Righty funciona delante a la derecha. Gira todo el cubo hasta que <isPiece> y su hueco estén allí.|Righty 在前右方操作。转动整个魔方，使<isPiece>及其空位在那里。|Rightyは手前右で使うよ。<isPiece>と入る場所がそこに来るまでキューブ全体を持ち替えよう。
That’s <n> corners in|Dyna <n> o gorneli yn eu lle|<n> esquinas colocadas|<n> 个角块已归位|コーナーが<n>個入ったね
It’s the other side this time, so the mirror: <isFirst>, then <isSecond>.|Yr ochr arall y tro hwn, felly fel mewn drych. Gwna <isFirst>, yna <isSecond>.|Esta vez va al otro lado, así que hazlo en espejo: <isFirst> y luego <isSecond>.|这次在另一边，用镜像做法：先做 <isFirst>，再做 <isSecond>。|今度は反対側だから左右逆だよ。<isFirst>のあとに<isSecond>。
Line it up, then one sequence drops it in: opposite way, <isFirst>, turn the cube, <isSecond>.|Alinia hi, yna gwna un dilyniant i’w rhoi yn ei lle. I’r cyfeiriad arall, <isFirst>, troi’r ciwb, <isSecond>.|Alinéala y colócala con una secuencia: sentido contrario, <isFirst>, gira el cubo, <isSecond>.|先对齐，再用一组公式插入：反向转顶层，<isFirst>，转整个魔方，<isSecond>。|そろえたら手順1つで入るよ。上面を逆方向に回し、<isFirst>、持ち替え、<isSecond>。
One sequence drops it in: opposite way, <isFirst>, turn the cube, <isSecond>.|Un dilyniant sy’n ei rhoi yn ei lle. I’r cyfeiriad arall, <isFirst>, troi’r ciwb, <isSecond>.|Una secuencia la coloca: sentido contrario, <isFirst>, gira el cubo, <isSecond>.|用一组公式插入：反向转顶层，<isFirst>，转整个魔方，<isSecond>。|手順1つで入るよ。上面を逆方向に回し、<isFirst>、持ち替え、<isSecond>。
One sequence drops it in: <isFirst>, turn the cube, <isSecond>.|Un dilyniant sy’n ei rhoi yn ei lle. <isFirst>, troi’r ciwb, <isSecond>.|Una secuencia la coloca: <isFirst>, gira el cubo, <isSecond>.|用一组公式插入：<isFirst>，转整个魔方，<isSecond>。|手順1つで入るよ。<isFirst>、持ち替え、<isSecond>。
Turn the whole cube left, so <isColour> is at the front. Then do a Lefty.|Tro’r ciwb cyfan i’r chwith fel bod <isColour> yn y blaen. Yna gwna Lefty.|Gira todo el cubo a la izquierda hasta tener el color <isColour> delante. Luego haz Lefty.|整个魔方向左转，让<isColour>朝前。然后做 Lefty。|全体を左に回し、<isColour>を手前にしてからLeftyをしよう。
Turn the whole cube right, so <isColour> is at the front. Then do a Righty.|Tro’r ciwb cyfan i’r dde fel bod <isColour> yn y blaen. Yna gwna Righty.|Gira todo el cubo a la derecha hasta tener el color <isColour> delante. Luego haz Righty.|整个魔方向右转，让<isColour>朝前。然后做 Righty。|全体を右に回し、<isColour>を手前にしてからRightyをしよう。
Turn the top until its <isSide> side meets <isSide>.|Tro’r brig nes bod ei hochr <isSide> yn cwrdd â <isSide>.|Gira la capa superior hasta juntar su lado de color <isSide> con el centro de color <isSide>.|转动顶层，让<isSide>贴纸对准<isSide>中心块。|上面を回して、<isSide>のシールを<isSide>のセンターに合わせよう。
Turn the top <isTurn> so its <isSide> side meets <isSide>.|Tro’r brig <isTurn> fel bod ei hochr <isSide> yn cwrdd â <isSide>.|Gira la capa superior <isTurn> para juntar su lado de color <isSide> con el centro de color <isSide>.|顶层<isTurn>，让<isSide>贴纸对准<isSide>中心块。|上面を<isTurn>回して、<isSide>のシールを<isSide>のセンターに合わせよう。
Its top is <isTop>, like the centre on the <isSide>.|Y lliw ar y brig yw <isTop>, fel y canol ar y <isSide>.|Arriba tiene el color <isTop>, como el centro de la <isSide>.|顶部是<isTop>，和<isSide>的中心块相同。|上の色は<isTop>で、<isSide>のセンターと同じだよ。
First turn the top away from there, to the <isOpposite>: <turns>.|Tro’r brig i’r cyfeiriad arall yn gyntaf, i’r <isOpposite> (<turns>).|Primero gira la capa superior en sentido contrario, a la <isOpposite>: <turns>.|先把顶层往反方向转，向<isOpposite>转（<turns>）。|まず上面を反対側の<isOpposite>へ回そう（<turns>）。
That was <isFirst>. Now bring the gap round to the <isSide>, ready for <isSecond>.|Dyna <isFirst>. Nawr tro’r bwlch i’r <isSide>, yn barod am <isSecond>.|Eso fue <isFirst>. Ahora lleva el hueco a la <isSide> para hacer <isSecond>.|刚才做了 <isFirst>。现在把空位转到<isSide>，准备做 <isSecond>。|今のが<isFirst>。すき間を<isSide>に持ってきて、<isSecond>の準備をしよう。
Now <isSequence>|Nawr <isSequence>|Ahora <isSequence>|现在做 <isSequence>|次は<isSequence>
It belongs on the <isSide>, and the top is out of the way.|Ar y <isSide> mae ei lle, ac mae’r brig o’r ffordd.|Va a la <isSide> y la capa superior ya no estorba.|它属于<isSide>，顶层已经让开了。|<isSide>に入るよ。上面はもうよけてあるね。
Line it up, then it’s one sequence: <isSequence>.|Alinia’r siâp, yna gwna un dilyniant, sef <isSequence>.|Alinea la figura y haz una secuencia: <isSequence>.|先摆好方向，再做一组公式：<isSequence>。|向きを合わせてから、手順は1つ。<isSequence>。
It’s one sequence: <isSequence>.|Un dilyniant yw hi, sef <isSequence>.|Es una secuencia: <isSequence>.|只用一组公式：<isSequence>。|手順は1つ。<isSequence>。
First, <isDirection>: <turns>.|Yn gyntaf, <isDirection> (<turns>).|Primero, <isDirection>: <turns>.|先<isDirection>（<turns>）。|まず<isDirection>（<turns>）。
Line it up, then one sequence drops it in: <isFirst>, turn the cube, <isSecond>.|Alinia hi, yna gwna un dilyniant i’w rhoi yn ei lle. <isFirst>, troi’r ciwb, <isSecond>.|Alinéala y colócala con una secuencia: <isFirst>, gira el cubo, <isSecond>.|先对齐，再用一组公式插入：<isFirst>，转整个魔方，<isSecond>。|そろえたら手順1つで入るよ。<isFirst>、持ち替え、<isSecond>。
Turn the top until the <isColour1> and <isColour2> sides match their centres.|Troa’r brig nes bod yr ochrau <isColour1> a <isColour2> yn cyfateb i’w canolau.|Gira la capa superior hasta que los lados de color <isColour1> y <isColour2> coincidan con sus centros.|转动顶层，让<isColour1>和<isColour2>两个侧面与各自的中心块对齐。|<isColour1>と<isColour2>の面がそれぞれのセンターと合うまで上面を回そう。
Middle edge <n> of <isN2>|Ymyl ganol <n> o <isN2>|Arista central <n> de <isN2>|中层棱块，第 <n> 个，共 <isN2> 个|中段のエッジ <isN2>個中<n>個目
Middle edge <n> of <isN2>: get it out|Ymyl ganol <n> o <isN2> – ei rhyddhau|Arista central <n> de <isN2>: sácala|中层棱块，第 <n> 个，共 <isN2> 个，先取出|中段のエッジ <isN2>個中<n>個目を取り出そう`.split('\n')){
 const [key,...to]=line.split('|'),names=[];
 const find=key.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/<(\w+)>/g,(_,k)=>{names.push(k);return /^n\d?$/.test(k)?'(\\d+|'+counts.join('|')+')':k.startsWith('turns')?"([RLUDFB][2'′]?)":k.startsWith('isAim')?'(.+)':'([^.]+?)'});
 shapes.push({find:RegExp('^'+find+'$'),names,to})
}
// Every word of it's been changed, apart from numbers and letters for turns.
const changed=(was,now)=>now!==was&&!(was.match(/[a-z]{3,}/gi)||[]).some(w=>now.split(/[^a-z]+/i).includes(w));
function around(text,go){const [,before,words,after]=/^((?:[^\p{L}\p{N}]+ )?)([^]*?)((?: ⟳)?)$/u.exec(text),out=go(words);return out===undefined?undefined:before+out+after}
// `again` translates a name inside a sentence. Nothing comes back for words that aren't here, so they stay as they were.
function find(text,language,again=t=>find(t,language)??t,whole){
 const at=order.indexOf(language);if(at<0)return;
 // A tick, an arrow or a picture at either end stays where it is.
 const marked=/^[^\p{L}\p{N}]+ | ⟳$/u.test(text);if(marked)return around(text,words=>find(words,language,again));
 if(plain.has(text))return plain.get(text)[at];
 for(const {find,names,to} of shapes){const hit=find.exec(text);if(!hit)continue;
  // The ones marked `is` have to be words that are known here, or a name that's the same everywhere. If not, it's some other sentence.
  if(names.some((k,i)=>k.startsWith('is')&&!changed(hit[i+1],again(hit[i+1]))&&!/^(Righty|Lefty|Sune|Niklas|Pyraminx)$/.test(hit[i+1])))continue;
  return to[at].replace(/<(\w+)>/g,(_,k,i)=>{const v=hit[1+names.indexOf(k)];return k.startsWith('n')&&counts.includes(v)?counts.indexOf(v)+1:/^(n\d?|turns\d?)$/.test(k)?v:k.startsWith('isColour')&&i?again(v).toLowerCase():again(v)})}
 // Several sentences together, if every one of them is here. The longest beginning that's known as it stands is tried first.
 if(whole)return;
 const parts=text.split(/(?<=[.!?]) (?=\S)/);
 for(let j=parts.length-1;j>0;j--){
  const first=find(parts.slice(0,j).join(' '),language,again,true),rest=first&&find(parts.slice(j).join(' '),language,again);
  if(rest)return first+(at>1?'':' ')+rest
 }
}
window.LearnWords=Object.freeze({find,around,words:[...plain.keys()],shapes:shapes.map(s=>s.find)});
})();

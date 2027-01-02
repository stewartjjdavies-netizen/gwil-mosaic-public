// Full Solve, which was Solve a Cube (#68) and keeps its old name in saves and file names: a fully mixed cube to solve from start to finish, picked to be as kind as the level says.
// Competition (#131) is a cup, fifteen seconds to look, and a clock that starts by itself. Practice is as long as they like, with a clock only if they want one.
// Load cube-check.js and the banks first. It only touches its own save. Its colours are the solver's: U white, F green, R red.
(root=>{
'use strict';
const C=root.CubeCheck,bank=root.SolveACubeBank,faces='URFDLB',levels=['easy','medium','hard','any'];
const split=from=>Object.fromEntries(levels.slice(0,3).map(l=>[l,from[l].split('|')])),lists=split(bank);
// What changes from one puzzle to the next. `turn` is a turn it can make. `rules` are only needed to play: a backup can be joined without them.
const cubeTurn=/^[URFDLB][2']?$/,cubic={solved:C.solved,done:cube=>cube===C.solved,replay:(cube,turns)=>C.replay(cube,turns)};
const puzzles={'3x3':{levels,lists,turn:cubeTurn,key:/^[URFDLB]{54}$/,rules:cubic,mix},'2x2':{levels,lists:split(bank['2x2']),turn:cubeTurn,key:/^[URFDLB]{24}$/,mix:random=>fair('2x2',()=>wander(random,'URF',["","'",'2'],11))},
 // Eleven turns of the layers, then each point by itself.
 pyraminx:{...root.SolveAPyraminxBank?{levels,lists:split(root.SolveAPyraminxBank)}:{levels:['any'],lists:{}},turn:/^[ULRBulrb]'?$/,key:/^[GYRB]{36}$/,mix:(random=Math.random)=>[...fair('pyraminx',()=>wander(random,'ULRB',['',"'"],11)),...[...'ulrb'].flatMap(p=>[[],[p],[p+"'"]][Math.floor(random()*3)])]}};
// Turned at random, one of the small puzzles can come out nearly solved: about one 2×2 in a thousand within three turns, and one Pyraminx in fifty within
// five. So another's made until it needs at least four turns, or six without the points, as it would in a competition.
const close={},small={'2x2':{faces:'URF',ends:["","'",'2'],from:1,then:2,get rules(){return root.CubeGameTwo}},pyraminx:{faces:'ULRB',ends:['',"'"],from:2,then:3,get rules(){return root.PyraminxSaved}}};
// Looked for from both ends: everything a turn or two from solved is listed once, and each new one is tried a few turns further on.
function easy(z,path){
 const {faces,ends,from,then,rules:{solved,replay}}=small[z],turns=[...faces].flatMap(f=>ends.map(e=>f+e)),key=z==='2x2'?c=>c:c=>points.reduce((s,i)=>s.slice(0,i)+'.'+s.slice(i+1),c),points=z==='2x2'?[]:close.points||=[...'ulrb'].flatMap(m=>{const c=replay(solved,[m]);return [...c].flatMap((v,i)=>v===solved[i]?[]:[i])});
 const reach=(start,n,see)=>{let edge=[[start,'']];if(see(start))return true;for(let k=0;k<n;k++){const next=[];for(const [c,last] of edge)for(const m of turns)if(m[0]!==last){const d=replay(c,[m]);if(see(d))return true;next.push([d,m[0]])}edge=next}return false};
 const list=close[z]||=(()=>{const l=new Set;reach(solved,from,c=>{l.add(key(c));return false});return l})();return reach(replay(solved,path),then,c=>list.has(key(c)))
}
function fair(z,make){let path=make();while(small[z].rules&&easy(z,path))path=make();return path}
function wander(random=Math.random,faces,ends,n){const out=[];while(out.length<n){const f=faces[Math.floor(random()*faces.length)];if(f!==out.at(-1)?.[0])out.push(f+ends[Math.floor(random()*ends.length)])}return out}
const languages=['en','cy','es','zh','ja'];
// Welsh, Spanish, Simplified Chinese and Japanese haven't been checked by a speaker.
const words={
 tally:'Count it in My Stats|Ei gyfrif yn Fy ystadegau|Contarlo en Mis datos|计入“我的统计”|マイ記録に入れる',
 unfinished:'Unfinished|Heb eu gorffen|Sin terminar|未完成|途中',
 unfinishedNow:'{0} unfinished|{0} heb eu gorffen|{0} sin terminar|{0} 个未完成|途中 {0}',
 begin:'Start|Dechrau|Empezar|开始|スタート',possible:'Fewest possible|Lleiaf posibl|Mínimo posible|最少步数|最少手数',
 title:'Full Solve|Datrysiad Llawn|Solución completa|完整还原|フルソルブ',
 intro:'Every cube is fully mixed up. The level is how kind it is to solve.|Mae pob ciwb wedi’i gymysgu’n llwyr. Mae’r lefel yn dangos pa mor garedig yw’r ciwb.|Todos los cubos están bien mezclados. El nivel indica lo fácil que es resolverlo.|每个魔方都已完全打乱。级别表示还原的难易程度。|どのキューブも完全に混ざっています。レベルは解きやすさです。',
 easy:'Easy|Hawdd|Fácil|简单|かんたん',medium:'Medium|Canolig|Medio|中等|ふつう',hard:'Hard|Anodd|Difícil|困难|むずかしい',any:'Any cube|Unrhyw giwb|Cualquier cubo|任意魔方|どれでも',
 easySays:'A quick white cross and a gentle finish|Croes wen gyflym a diwedd tyner|Cruz blanca rápida y final sencillo|白色十字快，收尾轻松|白クロスが早く、最後もやさしい',
 mediumSays:'Righties and lefties in the middle|Symudiadau de a chwith yn y canol|Movimientos a derecha e izquierda en el medio|中层左右手都要用|中段は右手も左手も使う',
 hardSays:'Plenty to sort out at the end|Digon i’w ddatrys ar y diwedd|Mucho que ordenar al final|收尾步骤较多|最後にやることがたくさん',
 anySays:'Completely random|Hollol ar hap|Totalmente al azar|完全随机|完全にランダム',
 solved:'Solved|Wedi’u datrys|Resueltos|已还原|完成',best:'Best|Gorau|Mejor|最佳|ベスト',
 carryOn:'Carry on|Parhau|Continuar|继续|続きから',moves:'Moves|Symudiadau|Movimientos|步数|手数',time:'Time|Amser|Tiempo|用时|時間',
 undoFree:'Undo is free.|Mae dadwneud am ddim.|Deshacer es gratis.|撤销不计步数。|元に戻すのは無料。',hinted:'You had a hint, so this time isn’t one of your bests.|Cefaist awgrym, felly dyw’r amser hwn ddim yn un o dy oreuon.|Usaste una pista, así que este tiempo no cuenta entre tus mejores.|你用了提示，所以这次用时不计入最佳成绩。|ヒントを使ったので、このタイムはベストには入りません。',
 competition:'Competition|Cystadleuaeth|Competición|比赛|大会',practice:'Practice|Ymarfer|Práctica|练习|練習',modes:'How to play|Sut i chwarae|Cómo jugar|玩法|遊び方',
 competitionSays:'15 seconds to look, then the clock starts.|15 eiliad i edrych, yna mae’r cloc yn dechrau.|15 segundos para mirar y empieza el reloj.|观察 15 秒，然后开始计时。|15秒見たら、計時が始まります。',
 practiceSays:'Take your time. Use the clock if you like.|Cymer dy amser. Defnyddia’r cloc os wyt ti eisiau.|Sin prisa. Usa el reloj si quieres.|慢慢来，想计时也可以。|ゆっくりどうぞ。時計は使いたいときだけ。',
 five:'Average of Five|Cyfartaledd Pump|Media de cinco|五次平均|5回の平均',
 fiveSays:'Five different scrambles, one go at each. Your quickest and slowest are left out, and the other three make your average.|Pum cymysgiad gwahanol, un cynnig ar bob un. Mae’r cyflymaf a’r arafaf yn cael eu gadael allan, a’r tri arall yn gwneud dy gyfartaledd.|Cinco mezclas distintas, un intento con cada una. Se quitan el más rápido y el más lento, y los otros tres hacen tu media.|五个不同的打乱，每个只有一次机会。去掉最快和最慢的成绩，其余三次算平均。|違うスクランブルを5つ、挑戦は1回ずつ。最速と最遅を除いた3つの平均が記録です。',
 fiveRest:'You can stop between solves and come back later.|Gelli di stopio rhwng datrysiadau a dod yn ôl wedyn.|Puedes parar entre uno y otro y volver más tarde.|两次还原之间可以停下，稍后再继续。|合間にやめて、あとで続きからできます。',
 fiveGo:'Solve {0} of 5|Datrysiad {0} o 5|Resolución {0} de 5|第 {0} 次（共 5 次）|5回中 {0} 回目',fiveNew:'Start another five|Dechrau pump arall|Empezar otros cinco|再来五次|もう5回やる',
 fiveStop:'Stop for now|Stopio am y tro|Parar por ahora|暂时停下|いったんやめる',fiveEnd:'End this five|Gorffen y pump hyn|Terminar estos cinco|结束这五次|この5回を終わる',
 fiveEndAsk:'End this five without an average? The solves you’ve done are kept.|Gorffen y pump hyn heb gyfartaledd? Mae’r datrysiadau rwyt ti wedi’u gwneud yn cael eu cadw.|¿Terminar estos cinco sin media? Lo que ya has resuelto se guarda.|不算平均就结束这五次吗？已完成的还原会保留。|平均なしで終わりますか？これまでの記録は残ります。',
 average:'Average|Cyfartaledd|Media|平均|平均',noAverage:'Two or more weren’t finished, so there’s no average this time.|Chafodd dau neu fwy mo’u gorffen, felly does dim cyfartaledd y tro hwn.|Dos o más quedaron sin terminar, así que esta vez no hay media.|有两次或以上未完成，这次没有平均成绩。|2回以上完成しなかったので、今回は平均がありません。',
 result:'How did it finish?|Sut orffennodd e?|¿Cómo acabó?|结果如何？|結果は？',fine:'Solved|Wedi’i ddatrys|Resuelto|已还原|完成',
 dnfSays:'DNF means did not finish.|Ystyr DNF yw na chafodd ei orffen.|DNF significa que no se terminó.|DNF 表示未完成。|DNFは「完成せず」という意味です。',
 dnfAsk:'This one’s a DNF. Finish it anyway?|DNF yw hwn. Ei orffen beth bynnag?|Este es un DNF. ¿Terminarlo de todos modos?|这次算 DNF。仍要还原完吗？|これはDNFです。それでも最後までやりますか？',
 leave:'Leave it there|Ei adael fel y mae|Dejarlo así|就到这里|ここでやめる',finish:'Finish it anyway|Ei orffen beth bynnag|Terminarlo igualmente|继续还原|最後までやる',dnfDone:'You finished it in {0}. It’s still a DNF.|Gorffennaist ti mewn {0}. DNF yw e o hyd.|Lo terminaste en {0}. Sigue siendo un DNF.|你用 {0} 还原完了，但仍算 DNF。|{0} で完成しました。記録はDNFのままです。',
 fiveEndOne:'End this attempt? It’ll be a DNF, and the clock is still going.|Gorffen yr ymgais hon? DNF fydd hi, ac mae’r cloc yn dal i fynd.|¿Terminar este intento? Será un DNF, y el reloj sigue en marcha.|结束本次挑战吗？将记为 DNF，计时仍在继续。|この挑戦をやめますか？DNFになります。時計は動いています。',
 startClock:'Start timer|Dechrau’r cloc|Iniciar el cronómetro|开始计时|タイマーをスタート',
 mine:'My Scrambles|Fy mhosau|Mis mezclas|我的打乱|マイスクランブル',mineLost:'Couldn’t open that one.|Methu agor hwnnw.|No se pudo abrir.|无法打开。|開けませんでした。',
 used:'Competition go used. This is practice now.|Ymgais y gystadleuaeth wedi’i defnyddio. Ymarfer yw hwn nawr.|Ya usaste tu intento de competición. Ahora es práctica.|比赛机会已用，现在为练习。|大会の挑戦は終了。今は練習です。',
 late:'This time wasn’t kept, as this go was deleted or started again somewhere else.|Chadwyd mo’r amser hwn, gan fod y cynnig wedi’i ddileu neu ei ailddechrau yn rhywle arall.|Este tiempo no se ha guardado, porque el intento se borró o se empezó de nuevo en otro sitio.|此成绩未保存，因为这次机会已在别处被删除或重新开始。|この挑戦は別の場所で削除されたか、やり直されたため、記録は保存されませんでした。',
 oneGo:'You get one Competition go at a saved puzzle, because after that you’ve seen it.|Un cynnig mewn cystadleuaeth sydd ar bos sydd wedi’i gadw, gan dy fod wedi’i weld wedyn.|Solo hay un intento de competición por cada puzle guardado, porque después ya lo has visto.|每个已保存的谜题只有一次比赛机会，因为之后你已经见过它了。|保存したパズルの大会挑戦は1回だけです。そのあとは見たことがある問題になるからです。',
 practise:'Practise this one|Ymarfer hwn|Practicar este|练习这个|これを練習する',ended:'Attempt ended|Yr ymgais ar ben|Intento terminado|挑战已结束|挑戦終了',
 scramble:'Scramble|Cymysgu|Mezcla|打乱|スクランブル',
 tryAgain:'Try again|Rho gynnig arall|Intentar de nuevo|重试|もう一度',
 mixFirst:'Mix it up first|Cymysga fe gyntaf|Mézclalo primero|先打乱|まずスクランブル',mixed:'It’s mixed up|Mae wedi’i gymysgu|Ya está mezclado|已打乱|スクランブルした',
 attemptOver:'That attempt doesn’t count.|Dyw’r ymgais honno ddim yn cyfrif.|Ese intento no cuenta.|这次挑战不计入成绩。|この挑戦は記録されません。',
 endAsk:'End this attempt? It won’t count, and the clock is still going.|Gorffen yr ymgais hon? Fydd hi ddim yn cyfrif, ac mae’r cloc yn dal i fynd.|¿Terminar este intento? No contará, y el reloj sigue en marcha.|结束本次挑战吗？成绩不计入，计时仍在继续。|この挑戦をやめますか？記録されません。時計は動いています。',
 end:'End attempt|Gorffen yr ymgais|Terminar el intento|结束本次挑战|この挑戦をやめる',stay:'Keep going|Dal ati|Seguir|继续|続ける',solveIt:'Solve!|Datrysa!|¡Resuélvelo!|开始还原！|スタート！',
 wayScreen:'On screen|Ar y sgrin|En pantalla|屏幕上|画面で',wayReal:'Real cube|Ciwb go iawn|Cubo real|真实魔方|本物のキューブ',ways:'How to solve it|Sut i’w ddatrys|Cómo resolverlo|还原方式|解き方',newBest:'Your best time yet!|Dy amser gorau eto!|¡Tu mejor tiempo hasta ahora!|新的最佳成绩！|自己ベスト更新！',
 own:'Do it on my own cube|Gwneud hyn ar fy nghiwb fy hun|Hacerlo con mi cubo|用我自己的魔方|自分のキューブでやる',
 again:'Start again|Dechrau eto|Empezar de nuevo|重新开始|最初から',
 holdShort:'White on top, green at the front|Gwyn ar ben, gwyrdd yn y blaen|Blanco arriba, verde delante|白色朝上，绿色朝前|白が上、緑が手前',
 hold:'Start with a solved cube, white on top and green facing you. Then make these turns.|Dechreua gyda chiwb wedi’i ddatrys, gwyn ar ben a gwyrdd yn dy wynebu. Yna gwna’r troeon hyn.|Empieza con un cubo resuelto, blanco arriba y verde hacia ti. Luego haz estos giros.|从已还原的魔方开始，白色朝上，绿色朝向自己。然后按顺序转动。|完成したキューブを、白を上、緑を手前に持ちます。次の順に回します。',
 done:'Cube solved!|Ciwb wedi’i ddatrys!|¡Cubo resuelto!|魔方已还原！|キューブ完成！',onOwn:'On your own cube|Ar dy giwb dy hun|Con tu propio cubo|用自己的魔方|自分のキューブで',
 another:'Another cube|Ciwb arall|Otro cubo|再来一个|もう一つ',tryNext:'Try {0}|Rho gynnig ar {0}|Prueba {0}|试试{0}|{0}に挑戦',levels:'Choose level|Dewis lefel|Elegir nivel|选择级别|レベル選択',
 saved:'Back to My Scrambles|Yn ôl i Fy mhosau|Volver a Mis mezclas|返回“我的打乱”|スクランブルに戻る',
 savedAs:'Saved as|Wedi’i gadw fel|Guardado como|已保存为|この名前で保存',remove:'Remove|Tynnu|Quitar|移除|取り消す',save:'Save|Cadw|Guardar|保存|保存',
 notSaved:'Not saved|Heb ei gadw|No se ha guardado|未保存|保存していません',
 least:'Fewest possible|Lleiaf posibl|Mínimo posible|最少步数|最少手数',
 keep:'Save my solution|Cadw fy ateb|Guardar mi solución|保存我的解法|自分の解法を保存',kept:'✓ Saved in My Scrambles|✓ Wedi’i gadw yn Fy mhosau|✓ Guardado en Mis mezclas|✓ 已保存到“我的打乱”|✓ スクランブルに保存しました',replaces:'This replaces the {0}-move solution you saved before.|Bydd hyn yn disodli’r ateb {0} tro a gadwaist o’r blaen.|Reemplaza la solución de {0} movimientos que guardaste antes.|这会替换你之前保存的 {0} 步解法。|前に保存した {0} 手の解法と置き換わります。',notKept:'Couldn’t save. This device may be out of space.|Methu cadw. Efallai nad oes lle ar y ddyfais.|No se pudo guardar. Puede que no quede espacio.|无法保存。设备空间可能不足。|保存できませんでした。空き容量が足りないかもしれません。',
 missed:'There was a quicker start: a {0} cross in {1}. Did you spot it?|Roedd dechrau cyflymach: croes {0} mewn {1}. Welaist ti hi?|Había un inicio más rápido: una cruz {0} en {1}. ¿La viste?|有更快的开局：{1} 步完成{0}十字。你发现了吗？|もっと早い始め方がありました：{0}クロスが {1} 手。気づきましたか？',
 lesson:'Learn has a quicker way for you to try|Mae gan Dysgu ffordd gyflymach i ti roi cynnig arni|Aprender tiene un método más rápido para ti|“学习”里为你准备了更快的方法|「学ぶ」にもっと早いやり方があります',
 spotted:'You spotted the quick {0} cross!|Gwelaist ti’r groes {0} gyflym!|¡Viste la cruz {0} rápida!|你发现了更快的{0}十字！|早い{0}クロスに気づきましたね！',
 U:'white|wen|blanca|白色|白',R:'red|goch|roja|红色|赤',F:'green|werdd|verde|绿色|緑',D:'yellow|felen|amarilla|黄色|黄',L:'orange|oren|naranja|橙色|オレンジ',B:'blue|las|azul|蓝色|青',
 // For the puzzles these words don't suit.
 '2x2_title':'Full Solve 2×2|Datrysiad Llawn 2×2|Solución completa 2×2|二阶完整还原|フルソルブ 2×2',
 '2x2_hold':'Start with a solved 2×2, white on top and green facing you. Then make these turns.|Dechreua gyda 2×2 wedi’i ddatrys, gwyn ar ben a gwyrdd yn dy wynebu. Yna gwna’r troeon hyn.|Empieza con un 2×2 resuelto, blanco arriba y verde hacia ti. Luego haz estos giros.|从已还原的二阶魔方开始，白色朝上，绿色朝向自己。然后按顺序转动。|完成した2×2を、白を上、緑を手前に持ちます。次のように回してください。',
 '2x2_easySays':'A quick white layer and a short finish|Haen wen gyflym a diwedd byr|Capa blanca rápida y final corto|白色层快，收尾短|白の段が早く、最後も短い',
 '2x2_mediumSays':'A bit of everything|Tipyn o bopeth|Un poco de todo|各步都有一点|いろいろ少しずつ',
 pyraminx_title:'Full Solve Pyraminx|Datrysiad Llawn Pyraminx|Solución completa Pyraminx|金字塔完整还原|フルソルブ ピラミンクス',pyraminx_any:'Any Pyraminx|Unrhyw Byraminx|Cualquier Pyraminx|任意金字塔魔方|どれでも',
 pyraminx_easySays:'Only a few steps to the end|Dim ond ychydig o gamau i’r diwedd|Pocos pasos hasta el final|几步就能完成|少ない手順で完成',pyraminx_mediumSays:'A bit of everything|Tipyn o bopeth|Un poco de todo|各步都有一点|いろいろ少しずつ',
 pyraminx_intro:'Every one is fully mixed up, points and all.|Mae pob un wedi’i gymysgu’n llwyr, gan gynnwys y pwyntiau.|Todos están bien mezclados, puntas incluidas.|每个都已完全打乱，包括尖角。|どれも角まで完全に混ざっています。',
 pyraminx_wayReal:'Real Pyraminx|Pyraminx go iawn|Pyraminx real|真实金字塔魔方|本物のピラミンクス',pyraminx_own:'Do it on my own Pyraminx|Gwneud hyn ar fy Mhyraminx fy hun|Hacerlo con mi Pyraminx|用我自己的金字塔魔方|自分のピラミンクスでやる',
 pyraminx_holdShort:'Green at the front, yellow underneath|Gwyrdd yn y blaen, melyn oddi tano|Verde delante, amarillo abajo|绿色朝前，黄色在下|緑が手前、黄が下',pyraminx_hold:'Start with a solved Pyraminx, green facing you and yellow underneath. U is the top, L is left, R is right and B is the back. A small letter turns just the point. ′ goes anticlockwise, looking straight at that point.|Dechreua gyda Pyraminx wedi’i ddatrys, gwyrdd yn dy wynebu a melyn oddi tano. U yw’r brig, L y chwith, R y dde a B y cefn. Mae llythyren fach yn troi’r pwynt yn unig. Mae ′ yn mynd yn wrthglocwedd, gan edrych yn syth ar y pwynt.|Empieza con un Pyraminx resuelto, verde hacia ti y amarillo abajo. U es arriba, L izquierda, R derecha y B atrás. Una letra minúscula gira solo la punta. ′ va en sentido antihorario, mirando esa punta de frente.|从已还原的金字塔魔方开始，绿色朝向自己，黄色在下。U 是上，L 是左，R 是右，B 是后。小写字母只转动尖角。正对该尖角看，′ 表示逆时针。|完成したピラミンクスを、緑を手前、黄を下に持ちます。Uは上、Lは左、Rは右、Bは後ろです。小文字は角だけを回します。′はその角を正面から見て反時計回りです。',
 pyraminx_done:'Pyraminx solved!|Pyraminx wedi’i ddatrys!|¡Pyraminx resuelto!|金字塔魔方已还原！|ピラミンクス完成！',pyraminx_onOwn:'On your own Pyraminx|Ar dy Byraminx dy hun|Con tu propio Pyraminx|用自己的金字塔魔方|自分のピラミンクスで',pyraminx_another:'Another one|Un arall|Otro|再来一个|もう1つ',
 storage:'Progress could not be saved on this device.|Nid oedd modd cadw cynnydd ar y ddyfais hon.|No se pudo guardar el progreso en este dispositivo.|无法在此设备上保存进度。|この端末に進行状況を保存できませんでした。'
};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const button=(act,label,first)=>'<button type="button" class="'+(first?'pill':'button')+'" data-act="'+act+'">'+esc(label)+'</button>',panel=html=>'<div class="panel">'+html+'</div>';
const big=(label,n)=>'<div><small>'+esc(label)+'</small><b>'+esc(n)+'</b></div>',clock=ms=>{const s=Math.floor(ms/1000),h=Math.floor(s/3600),m=Math.floor(s/60)%60;return (h?h+':'+String(m).padStart(2,'0'):m)+':'+String(s%60).padStart(2,'0')};
// Only one without the clock says so, so a solve saved before there was a choice is still a timed one.
const timed=r=>r.timed!==false;
// An average of five, as at a real competition: {set,way,goes}. Each go is {path}, then `at` once it's been seen, and `ms` and `penalty` when it's over. One that's been seen and has no
// time is a DNF, which is worse than any time. `file` is on one that came in a backup, until it's been compared with this device's history. A +2 is kept beside the time, not in it. The best and the worst are left out, and times count to a hundredth.
const score=g=>!g.at?null:!g.ms||g.penalty==='dnf'?Infinity:Math.floor(g.ms/10)*10+(g.penalty==='plus2'?2000:0),averageOf=goes=>{
 const all=goes.map(score);if(all.length!==5||all.includes(null))return null;const order=[0,1,2,3,4].sort((a,b)=>all[a]-all[b]||a-b),mid=order.slice(1,4).map(i=>all[i]);return {ms:Math.round(mid.reduce((a,b)=>a+b)/30)*10,out:[order[0],order[4]]}};
const whole=n=>Number.isSafeInteger(n)&&n>=0,back=ms=>ms.slice().reverse().map(m=>m[1]==='2'?m:m[1]?m[0]:m+"'");
// Where each sticker goes in a turn, found by watching cubes, so there's only one set of rules for how a cube moves.
const names=[...faces].flatMap(f=>[f,f+'2',f+"'"]),pairs=[[7,19],[5,10],[1,46],[3,37],[28,25],[32,16],[34,52],[30,43],[23,12],[21,41],[50,39],[48,14]];
let moved;
const goes=()=>moved||=names.map(m=>{
 // Each edge is told apart by its two colours, and solved each pair of colours is in one place only.
 const s=C.replay(C.solved,[m]);return new Map(pairs.flatMap(([a,b])=>[[a,b],[b,a]]).map(([a,b])=>{const [x]=pairs.flatMap(([a,b])=>[[a,b],[b,a]]).find(([x,y])=>s[x]===C.solved[a]&&s[y]===C.solved[b]);return [a,x]}))
});
const sticker=pairs.flatMap(([a,b])=>[[a,b],[b,a]]),homes=f=>sticker.filter(([a])=>C.solved[a]===f);
const near=(from,depth)=>{const seen=new Map([[from.join(),0]]);let edge=[from];for(let n=1;n<=depth;n++){const next=[];for(const p of edge)for(const g of goes()){const q=p.map(i=>g.get(i)),k=q.join();if(!seen.has(k)){seen.set(k,n);next.push(q)}}edge=next}return seen};
// How many turns a colour's cross is away, up to six, or 7 for more than that. A half turn is one.
const crossIn=(cube,f)=>{const at=homes(f).map(([a,b])=>sticker.find(([x,y])=>cube[x]===f&&cube[y]===C.solved[b])[0]),one=near(at,3),two=near(homes(f).map(([a])=>a),3);let best=7;for(const [k,n] of one)if(two.has(k))best=Math.min(best,n+two.get(k));return best};
const crossed=(cube,f)=>homes(f).every(([a,b])=>cube[a]===f&&cube[b]===C.solved[b]);
// The colour whose cross was four turns or fewer, and at least two quicker than white. `spotted` is whether they did it first.
function quickStart(path,turns,colours){
 const cube=C.replay(C.solved,path),white=crossIn(cube,'U'),[best]=colours.map(f=>({f,n:crossIn(cube,f)})).sort((a,b)=>a.n-b.n);
 if(!best||best.n<1||best.n>4||best.n>white-2)return null;
 let s=cube,first;for(const t of turns){s=C.replay(s,t);if(first=[...faces].find(f=>crossed(s,f)))break}
 return {...best,spotted:first===best.f}
}
function mix(random=Math.random){const out=[];while(out.length<20){const f=faces[Math.floor(random()*6)],a=out.at(-1)?.[0],b=out.at(-2)?.[0],across={U:'D',D:'U',R:'L',L:'R',F:'B',B:'F'};if(f===a||f===b&&across[f]===a)continue;out.push(f+['',"'",'2'][Math.floor(random()*3)])}return out}
// `done` is on screen and `real` is on a cube in their hands, as the times are nothing alike. `way` is the one they last chose.
// `run` is the last level they began, and `left` the others they've begun and not finished, newest first, with the saved ones among them. There are never more
// than ten in all, so the oldest goes as another comes. The first page shows the newest five.
// `comp` is their competition results, kept apart from all of those. `own` has the ones for saved puzzles, by the puzzle itself.
const blank=()=>({version:1,run:null,left:[],done:{},used:{},real:{},way:'screen',mode:'practice',comp:{screen:{},real:{},own:{}},five:null}),ways=['screen','real'];
const most=10,onPage=5,nameOfRun=r=>r.own?r.own.key:r.path.join(),sameRun=(a,b)=>!!a&&!!b&&!a.own===!b.own&&nameOfRun(a)===nameOfRun(b);
// What's kept, as {run,left}: the newest ten with a turn made, `run` among them in its turn. Where there are two of the same one, `run` is kept, or the first.
// One with no turns made is only ready to begin. It can be `run`, and it takes nobody's place.
const keep=(run,list,room=most)=>{const all=run?[run]:[];for(const r of list)if(r?.turns.length&&!all.some(v=>sameRun(v,r)))all.push(r);
 const in5=all.filter(r=>r.turns.length).sort((a,b)=>(b.at||0)-(a.at||0)).slice(0,room);return {run:run&&(!run.turns.length||in5.includes(run))?run:null,left:in5.filter(r=>r!==run)}};
// The one just turned is always the newest, even if the clock on this phone has been put back since the others.
const latest=list=>Math.max(Date.now(),...list.map(r=>(r?.at||0)+1));
const result=d=>d&&whole(d.n)&&d.n?{n:d.n,...whole(d.ms)&&d.ms?{ms:d.ms}:{},...whole(d.at)&&d.at?{at:d.at}:{}}:null;
const better=(a,b)=>{const d=[a,b].filter(Boolean),ms=d.map(v=>v.ms).filter(Boolean);return d.length?{n:Math.max(...d.map(v=>v.n)),...ms.length?{ms:Math.min(...ms)}:{}}:null};
// The one go at a saved puzzle, from two copies of it: {screen} or {real}. It's the latest one, whole, so a time never ends up with another go. Where it's
// the same go in both, the copy that was finished. A tie goes the same way whichever copy is this device's.
const oneGo=(a,b)=>{const all=[a,b].flatMap(v=>ways.filter(k=>v?.[k]).map(k=>[k,v[k]])).sort(([j,c],[k,d])=>(d.at||0)-(c.at||0)||!!d.ms-!!c.ms||(c.ms||0)-(d.ms||0)||ways.indexOf(j)-ways.indexOf(k));return all.length?{[all[0][0]]:all[0][1]}:null};
function read(raw,puzzle='3x3',rules=puzzles[puzzle].rules){
 const {levels,lists,turn,key}=puzzles[puzzle],isTurn=m=>typeof m==='string'&&turn.test(m),s=blank();if(!raw||raw.version!==1)return s;
 if(raw.way==='real')s.way='real';
 if(['competition','five'].includes(raw.mode))s.mode=raw.mode;
 {const f=raw.five,go=g=>!!g&&Array.isArray(g.path)&&g.path.length>0&&g.path.length<41&&g.path.every(isTurn)&&(g.at===undefined||whole(g.at)&&g.at>0)&&(g.ms===undefined||whole(g.ms)&&g.ms>0&&!!g.at)&&(g.penalty===undefined||g.at&&(g.penalty==='dnf'||g.penalty==='plus2'&&f.way==='real'&&!!g.ms));
  if(f&&typeof f.set==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(f.set)&&ways.includes(f.way)&&Array.isArray(f.goes)&&f.goes.length===5&&f.goes.every(go))
   s.five={set:f.set,way:f.way,goes:f.goes.map(({path,at,ms,penalty,file})=>({path,...at?{at}:{},...ms?{ms}:{},...penalty?{penalty}:{},...at&&file===true?{file}:{}}))}}
 for(const l of levels){
  for(const k of ['done','real']){const d=result(raw[k]?.[l]);if(d)s[k][l]=d}
  for(const k of ways){const d=result(raw.comp?.[k]?.[l]);if(d)s.comp[k][l]=d}
  if(lists[l]&&Array.isArray(raw.used?.[l]))s.used[l]=[...new Set(raw.used[l].filter(i=>whole(i)&&i<lists[l].length))]
 }
 for(const [cube,v] of Object.entries(raw.comp?.own||{})){const out={};for(const k of ways){const d=result(v?.[k]);if(d)out[k]=d}if(key.test(cube)&&Object.keys(out).length)s.comp.own[cube]=out}
 // One that's been begun: {level,path,ms,turns}. A saved one also says which it is, in `own`, and how it's made can be as long as somebody typed.
 const begun=(r,own)=>{
  if(!(r&&levels.includes(r.level)&&Array.isArray(r.path)&&r.path.length&&r.path.length<(own?1001:41)&&r.path.every(isTurn)&&whole(r.ms)&&Array.isArray(r.turns)&&r.turns.length<20001&&r.turns.every(t=>Array.isArray(t?.turns)&&t.turns.length&&t.turns.length<3&&t.turns.every(isTurn)&&[0,1,2].includes(t.cost))))return null;
  if(rules&&rules.done(rules.replay(rules.solved,[...r.path,...r.turns.flatMap(t=>t.turns)])))return null;
  const out={level:r.level,path:r.path,ms:r.ms,turns:r.turns.map(({turns,cost,ms})=>({turns,cost,...whole(ms)?{ms}:{}})),...typeof r.timed==='boolean'?{timed:r.timed}:!r.ms&&!r.turns.length?{timed:false}:{},...whole(r.at)&&r.at?{at:r.at}:{}};
  // The turns shown for making it. They're only believed if they do.
  if(!own&&Array.isArray(r.show)&&r.show.length&&r.show.length<100&&r.show.every(isTurn)&&(!rules||rules.replay(rules.solved,r.show)===rules.replay(rules.solved,r.path)))out.show=r.show;
  return out
 };
 const ownOf=v=>v&&typeof v.key==='string'&&key.test(v.key)&&typeof v.name==='string'&&v.name.length<201&&typeof v.id==='string'&&v.id.length<81?{key:v.key,name:v.name,id:v.id,...v.official===true?{official:true}:{}}:null;
 s.run=begun(raw.run);if(s.run&&raw.run.helped===true)s.run.helped=true;
 Object.assign(s,keep(s.run,(Array.isArray(raw.left)?raw.left.slice(0,50):[]).map(r=>{const own=r?.own?ownOf(r.own):null,got=r&&(own||!r.own)&&begun(r,own);return got?{...got,...own?{own}:{},...own&&r.random===true?{random:true}:{},...r.helped===true?{helped:true}:{}}:null})));
 return s
}
// A saved puzzle's Competition result, {screen,real}, or null, and being rid of it. Only the one they've asked about is touched, and the rest is left exactly as it's written.
const stored=(storage,key)=>{try{const raw=JSON.parse(storage.getItem(key));return raw?.version===1?raw:null}catch{return null}};
const resultOf=(storage,key,cube)=>{const v=stored(storage,key)?.comp?.own?.[cube],out={};for(const k of ways){const d=result(v?.[k]);if(d)out[k]=d}return Object.keys(out).length?out:null};
// What My Scrambles has for one of a five, from `row`, which is what the history says of it. They're the same go if they ended together. Says if it was changed.
const settleOne=(own,puzzle,row)=>{
 const n=score(row),ms=n<Infinity?n:0,c=Object.entries(own).map(([cube,v])=>[cube,v[row.surface]]).find(([cube,c])=>c&&Math.abs(c.at-row.at)<10000&&root.ScrambleNames.id(puzzle,cube)===row.positionId)?.[1];
 if(!c||(c.ms||0)===ms||!row.penalty&&c.ms===row.ms)return false;if(ms)c.ms=ms;else delete c.ms;return true
};
// After a backup's been put back, as it may have been made before one was put right here.
const settle=(storage,key,puzzle,rows)=>{const raw=stored(storage,key),own=raw?.comp?.own;if(!own)return true;let any=false;for(const row of rows)if(row.puzzle===puzzle)any=settleOne(own,puzzle,row)||any;if(!any)return true;try{storage.setItem(key,JSON.stringify(raw));return true}catch{return false}};
const forget=(storage,key,cube)=>{const raw=stored(storage,key);if(!raw?.comp?.own?.[cube])return true;delete raw.comp.own[cube];try{storage.setItem(key,JSON.stringify(raw));return true}catch{return false}};
// What tells the puzzle of one that's been begun from any other, as My Scrambles has it. Each puzzle's turns are in a file that's always there.
const turner={'3x3':()=>C,'2x2':()=>root.CubeGameTwo,pyraminx:()=>root.PyraminxSaved},idOf=(r,puzzle)=>{const N=root.ScrambleNames,P=turner[puzzle]();return N.id(puzzle,r.own?r.own.key:N.shelved(puzzle,P.replay(P.solved,r.path)))};
// All of those with a turn made, and being rid of the one that's been deleted from My Scrambles.
const left=(raw,puzzle='3x3')=>{const s=read(raw,puzzle);return new Set([s.run,...s.left].filter(r=>r?.turns.length).map(r=>idOf(r,puzzle)))};
const drop=(storage,key,puzzle,cube)=>{const raw=stored(storage,key);if(!raw)return true;const s=read(raw,puzzle),id=root.ScrambleNames.id(puzzle,cube),stays=r=>!r||idOf(r,puzzle)!==id;if(stays(s.run)&&s.left.every(stays))return true;
 try{storage.setItem(key,JSON.stringify({...raw,run:stays(s.run)?s.run:null,left:s.left.filter(stays)}));return true}catch{return false}};
// How many they've begun and not finished, in words, or nothing. `there` is whether a saved one is still saved.
const note=(raw,puzzle,lang,there=()=>true)=>{const s=read(raw,puzzle),n=keep(null,[s.run,...s.left.filter(r=>!r.own||r.own.official||there(r.own))]).left.length;return n?words.unfinishedNow.split('|')[Math.max(0,languages.indexOf(lang))].replace('{0}',n):''};
// Two copies as one, for a backup: this device's and the file's. Either can be missing. Counts can't be added up, as the same
// solves may be in both, so the bigger one is kept. A cube that's been started here stays.
function join(mine,theirs,puzzle='3x3'){
 const raw=v=>v?.version===1,a=read(mine,puzzle),b=read(theirs,puzzle),out=blank();
 for(const l of levels){
  for(const k of ['done','real']){const d=better(a[k][l],b[k][l]);if(d)out[k][l]=d}
  for(const k of ways){const d=better(a.comp[k][l],b.comp[k][l]);if(d)out.comp[k][l]=d}
  const used=[...new Set([...a.used[l]||[],...b.used[l]||[]])];
  if(used.length)out.used[l]=used
 }
 for(const cube of new Set([...Object.keys(a.comp.own),...Object.keys(b.comp.own)]))out.comp.own[cube]=oneGo(a.comp.own[cube],b.comp.own[cube]);
 const from=raw(mine)?a:b,any=v=>Object.keys(v).length>0;
 // All of this device's stay, and the file's newest have whatever places are left.
 const here=[a.run,...a.left].filter(Boolean),free=most-here.filter(r=>r.turns.length).length,spare=[b.run,...b.left].filter(r=>r&&!here.some(v=>sameRun(v,r)));
 const more=keep(null,spare,free).left;out.run=a.run||(b.run&&(!b.run.turns.length||more.includes(b.run))?b.run:null);out.left=[...a.left,...more.filter(r=>r!==out.run)].sort((c,d)=>(d.at||0)-(c.at||0));out.way=from.way;out.mode=from.mode;
 // This device's five stays once it's been begun, unless it's finished and the other one isn't. The history has the finished one anyway. The same five from both has whatever's been done in either.
 const seen=f=>f?.goes.some(g=>g.at),left=f=>seen(f)&&f.goes.some(g=>!g.at),f=a.five,g=b.five&&{...b.five,goes:b.five.goes.map(v=>v.at?{...v,file:true}:v)};out.five=f&&g&&f.set===g.set?{...f,goes:f.goes.map((v,i)=>v.ms||v.penalty?v:g.goes[i].at?g.goes[i]:v)}:seen(f)?!left(f)&&left(g)?g:f:seen(g)?g:f;
 return !!seen(out.five)||out.run||out.left.length||any(out.done)||any(out.real)||Object.values(out.comp).some(any)?out:null
}
// Whether the file has one that there was no place for. It can be restored again once there is.
const short=(now,theirs,puzzle='3x3')=>{const a=read(now,puzzle),b=read(theirs,puzzle),has=[a.run,...a.left];return [b.run,...b.left].some(r=>r?.turns.length&&!has.some(v=>sameRun(v,r)))};
function open(stage){
 const puzzle=stage.puzzle||'3x3',big3=puzzle==='3x3',{levels,lists,mix}=puzzles[puzzle],rules=stage.rules||cubic,read1=()=>read(stage.load(),puzzle,rules),{replay}=rules,solved=stage.own?.base||rules.solved;
 const t=(k,...a)=>(words[puzzle+'_'+k]||words[k]).split('|')[Math.max(0,languages.indexOf(stage.lang))].replace(/\{(\d)\}/g,(_,i)=>a[i]);
 // A cube from My Scrambles is by itself: it isn't one of the levels, it doesn't count with them, and it goes back there.
 const own=stage.own||null,named=l=>own?own.name:t(l),all=read1(),begins=own&&replay(solved,own.path),isMine=r=>!!r?.turns.length&&(r.own?r.own.key===own.key:replay(rules.solved,r.path)===begins);if(own&&all.mode==='five')all.mode='competition';let run=own?ownRun():all.run,board=null,timer=null,going=false,full=false;
 // A saved one goes on from where it was left. `own.part` is one left on the page My Scrambles used to have for this, which is kept here from now on.
 // It may have been begun as one of the levels, and then it still counts as that one: `random` says so.
 function ownRun(){const was=[all.run,...all.left].filter(isMine).sort((a,b)=>(b.at||0)-(a.at||0))[0]||own.part,random=!!was&&was!==own.part&&(!was.own||!!was.random);return {level:random?was.level:'any',path:own.path,...random?{random}:{},...was&&!rules.done(replay(solved,[...own.path,...was.turns.flatMap(v=>v.turns)]))?{ms:was.ms,turns:was.turns,timed:timed(was),...was.at?{at:was.at}:{},...was.helped?{helped:true}:{}}:{ms:0,turns:[],timed:false}}}
 // The competition attempt being made, if there is one. It's never saved, so leaving is the end of it.
 let race=null,say='';const halt=()=>{race?.stop?.();race?.clock?.close();race=null;stage.bare(false)};
 // The game may be open twice, so what's saved is read again before anything is added to it. `changed` is that this one has done something to the cube
 // since it last saved, and `chosen` that they've picked a way here. With neither, there's nothing to write but the clock.
 let changed=false,chosen=false;const moves=r=>JSON.stringify([r.path,r.turns.map(v=>[v.turns,v.cost])]),same=r=>!!r&&!!run&&moves(r)===moves(run);
 const sync=()=>{if(full)return null;const now=read1();Object.assign(all,{done:now.done,real:now.real,used:now.used,comp:now.comp,left:now.left,five:now.five});if(!chosen){all.way=now.way;all.mode=now.mode}return now};
 const save=(now=own?null:sync())=>{
  if(run&&going)run.ms=stage.time.ms;
  if(own)return saveOwn();
  if(now&&!changed&&!chosen&&!(going&&same(now.run)))return;
  // With nothing but the clock to add, every move saved has to be the same as here, and the time never goes back.
  if(changed&&run)run.at=latest([now?.run,...all.left].filter(v=>!sameRun(v,run)));
  // One begun here takes the place of the last, here or in another tab, and that goes with the others.
  if(changed)all.left=keep(run,[...now?.run?[now.run]:[],...all.left]).left;
  all.run=!now||changed?run:same(now.run)?{...run,ms:Math.max(run.ms,now.run.ms)}:now.run;full=stage.save(all)===false;if(!full)changed=chosen=false
 },saveOwn=()=>{
  const now=read1(),was=[now.run,...now.left].find(isMine);if(!changed&&!(going&&was&&same(was)))return;
  if(changed)run.at=latest([now.run,...now.left].filter(r=>r&&!isMine(r)));
  const {level,path,turns,at,helped,random}=run,mine={level,path,turns,at,...random?{random}:{},ms:changed?run.ms:Math.max(run.ms,was.ms),timed:timed(run),...helped?{helped}:{},own:{key:own.key,name:own.name,id:own.entry,...own.official?{official:true}:{}}};
  Object.assign(now,keep(isMine(now.run)?null:now.run,[...turns.length?[mine]:[],...now.left.filter(r=>!isMine(r))]));full=stage.save(now)===false;if(full)return;
  // Only once it's safe here is it let go from where it was.
  changed=false;if(own.part){own.part=null;stage.dropPart?.()}
 },stop=()=>{if(going){run.ms=stage.time.ms;stage.time.stop();going=false}},warn=()=>full?panel(esc(t('storage'))):'';
 const leave=()=>{save();stop();halt();timer?.close();timer=null},cubeNow=()=>replay(solved,[...run.path,...run.turns.flatMap(v=>v.turns)]),count=()=>run.turns.reduce((n,v)=>n+v.cost,0);
 // `shown` is how the page they pressed said it would be done. Another tab may have chosen differently since, and that mustn't
 // start a practice one, over one that's been begun, for somebody who was shown a competition.
 function pick(level,shown){
  if(shown){Object.assign(all,shown);chosen=true}save();stop();const now=sync();let path;
  if(level==='any')path=mix();
  else{
   // Not one that's still unfinished, as starting it again would lose what's been done.
   const busy=new Set([run,...all.left].filter(r=>r?.turns.length&&!r.own).map(r=>r.path.join(' '))),free=lists[level].map((_,i)=>i).filter(i=>!busy.has(lists[level][i]));
   let left=free.filter(i=>!all.used[level]?.includes(i));if(!left.length){all.used[level]=[];left=free}
   // The kindest cubes are first in the list, so a new player gets those before the rest.
   const i=left[Math.floor(Math.random()*Math.min(10,left.length))];(all.used[level]||=[]).push(i);path=lists[level][i].split(' ')
  }
  // A practice one already begun is still there after a competition.
  if(all.mode==='competition'){chosen=true;save(now);return enterRace({level,path})}
  run={level,path,ms:0,turns:[],timed:false};changed=true;save(now);all.way==='real'?ownCube(choose):play()
 }
 // The turns to show for mixing it, or null. They're never as short as a solution that's known. A saved one's own set-up stays as it is, whatever is shown.
 // What was shown before is checked again the first time, as it may come from an older save or a backup.
 const sure=new WeakSet(),mixing=async r=>{if(!sure.has(r)){const list=await stage.longer(r.path,r.show);if(!list)return null;const fresh=r.show?.join()!==list.join();r.show=list;sure.add(r);if(own)own.show=list;if(fresh&&r===run&&!own){changed=true;save()}}return r.show};
 const pair=(label,at,list)=>'<div class="gameWays'+(list.length>2?' three':'')+'" role="group" aria-label="'+esc(t(label))+'">'+list.map(([k,w])=>'<button type="button" data-act="'+k+'" aria-pressed="'+(at===k)+'">'+esc(words[w]?t(w):w)+'</button>').join('')+'</div>';
 const modes=()=>pair('modes',all.mode,[['competition','competition'],...own?[]:[['five','five']],['practice','practice']]),wayPair=()=>pair('ways',all.way,[['screen','wayScreen'],['real','wayReal']]),choices=()=>modes()+'<p class="gameNote">'+esc(t(all.mode==='competition'?'competitionSays':'practiceSays'))+'</p>'+wayPair();
 // Away from a saved one, back to wherever it was opened.
 const home=()=>own?stage.leave():choose();
 // The same page once one's been chosen: that's at the top, and a button to start takes the place of the levels and the saved ones.
 function startPage({name,says,best,cube,fewest,note,label,set,back,begin}){
  // Both bests are there whichever way is chosen, as a time on screen and one on a real one aren't alike.
  const time=(way,ms)=>'<dt>'+esc(t(way==='real'?'wayReal':'wayScreen'))+'</dt><dd>'+esc(!ms?'–':(way==='real'||all.mode==='competition'?root.CubeTimer.clock:clock)(ms))+'</dd>';
  stage.page({title:t('title'),html:'<div class="panel ownPick"><canvas width="504" height="560" aria-hidden="true"></canvas><div><h2>'+esc(name)+'</h2>'+(says?'<p>'+esc(says)+'</p>':'')+'<h3>'+esc(t('best'))+'</h3><dl>'+ways.map(way=>time(way,best(way))).join('')+'</dl></div></div>'+warn()+choices()+(note?'<p class="gameNote">'+esc(note)+'</p>':'')+button('begin',t(label||'begin'),true),
   on:{back,begin,screen:()=>set('way','screen'),real:()=>set('way','real'),competition:()=>set('mode','competition'),five:()=>set('mode','five'),practice:()=>set('mode','practice')}});
  const pick=root.document.querySelector('.ownPick');if(!pick)return;stage.portrait(pick.querySelector('canvas'),cube);if(fewest)stage.rosette(pick.querySelector('div'),fewest)
 }
 // A level has only a grey one, as which it'll be isn't settled until they start.
 function levelPage(level){
  save();const comp=all.mode==='competition',shown={way:all.way,mode:all.mode};
  startPage({name:t(level),says:t(level+'Says'),best:way=>(comp?all.comp[way]:all[way==='real'?'real':'done'])[level]?.ms,back:choose,begin:()=>pick(level,shown),set(k,v){Object.assign(all,shown,{[k]:v});chosen=true;v==='five'?choose():levelPage(level)}})
 }
 // A saved one as it is now, as another tab may have gone on with it. What couldn't be written down is only here, so that stays.
 const fresh=now=>{if(full)return;all.left=now.left;all.run=now.run;if(run.turns.length||[now.run,...now.left].some(isMine))run=ownRun()};
 function ownPage(){
  save();stop();halt();board=null;const now=read1();all.comp=now.comp;fresh(now);
  const real=all.way==='real',comp=all.mode==='competition',had=comp?all.comp.own[own.key]:null;
  const going=!comp&&!real&&run.turns.length>0;
  startPage({name:own.name,says:own.fewest&&t('possible'),fewest:own.fewest,cube:own.key,best:way=>comp?had?.[way]?.ms:way==='real'?own.best:own.screen,note:had&&t('used'),label:going?'carryOn':'begin',back:()=>stage.leave(),
   // Which way they like is remembered, and nothing else is touched.
   set(k,v){all[k]=v;const kept=read1();kept[k]=v;stage.save(kept);ownPage()},
   begin(){if(comp&&!had)return enterRace({level:'any',path:own.path});fresh(read1());real?ownCube(choose):play()}})
 }
 function choose(){
  if(own)return own.way==='ask'?ownPage():stage.leave();
  save();stop();halt();board=null;const now=sync();if(now)run=now.run;if(all.mode==='five')return fivePage();
  const real=all.way==='real',comp=all.mode==='competition',set=(k,v)=>()=>{all[k]=v;chosen=true;choose()},on={back:()=>stage.leave(),screen:set('way','screen'),real:set('way','real'),competition:set('mode','competition'),five:set('mode','five'),practice:set('mode','practice')};
  const time=ms=>(real||comp?root.CubeTimer.clock:clock)(ms),row=(act,name,note,d,cls='')=>'<button type="button" class="gameRow'+cls+'" data-act="'+act+'"><b>'+esc(name)+(note?'<small>'+esc(note)+'</small>':'')+'</b>'+(d?'<span>'+(d.n?esc(t('solved')+' '+d.n):'')+(d.ms?'<small>'+esc(t('best')+' '+time(d.ms))+'</small>':'')+'</span>':'')+'</button>';
  const mine=stage.saved?.()||[],note=say;say='';
  // Those they've begun, as each was left. They're all practice, whichever is chosen above.
  const left=[...run?.turns.length?[run]:[],...all.left.filter(r=>!r.own||stage.canOpen?.(r.own))].sort((a,b)=>(b.at||0)-(a.at||0)).slice(0,onPage);
  const act=(r,i)=>r===run?'carryOn':'left'+i;left.forEach((r,i)=>{on[act(r,i)]=()=>carryOn(r)});
  stage.page({title:t('title'),html:panel('<p>'+esc(t('intro'))+'</p>')+warn()+(note?'<p class="gameNote" role="status">'+esc(note)+'</p>':'')+
   choices()+
   (left.length?'<section class="gameLeft"><h3>'+esc(t('unfinished'))+'</h3><div>'+left.map((r,i)=>'<button type="button" data-act="'+act(r,i)+'"><canvas width="252" height="280" aria-hidden="true"></canvas><span><b>'+esc(stage.naming(looks({...r,turns:[]})).name)+'</b><small>'+esc((r.own&&!r.random?'':t(r.level)+' · ')+t('moves')+' '+r.turns.reduce((n,v)=>n+v.cost,0)+(r.ms?' · '+clock(r.ms):''))+'</small></span></button>').join('')+'</div></section>':'')+
   levels.map(l=>{on[l]=()=>levelPage(l);return row(l,t(l),t(l+'Says'),comp?all.comp[all.way][l]:all[real?'real':'done'][l])}).join('')+
   (mine.length?'<div class="gameShelf"></div>':''),on});
  const pictures=root.document.querySelectorAll('.gameLeft canvas');left.forEach((r,i)=>stage.portrait(pictures[i],looks(r),true));
  const times=Object.fromEntries(mine.map(e=>[e.id,e[all.way]]));
  if(mine.length)stage.showSaved({says:comp?t('oneGo'):'',
   note(e){
    const had=comp&&all.comp.own[e.cube],goes=had?Object.values(had).map(v=>v.ms).filter(Boolean):[],ms=comp?goes.length&&Math.min(...goes):times[e.id];
    return [had&&t('used'),ms&&t('best')+' '+time(ms)].filter(Boolean).join(' · ')
   },
   async open(e,b){if(await stage.openSaved(e.id,'ask',e.fewest)===false&&b.isConnected){say=t('mineLost');choose()}}})
 }
 // A saved one that isn't a 3×3 may be held another way, so it starts from how it was saved.
 const looks=r=>{const turns=r.turns.flatMap(v=>v.turns);return r.own&&!big3?replay(r.own.key,turns):replay(rules.solved,[...r.path,...turns])};
 async function carryOn(r){
  // It may have been carried on, finished or started again in another tab since this page was drawn, so it's looked for again and that one is used.
  const now=sync();
  if(now){const was=r;r=[now.run,...now.left].find(v=>sameRun(v,was));if(!r){run=now.run;say=t('mineLost');return choose()}if(sameRun(now.run,r))run=r}
  if(r.own){const b=root.document.activeElement;if(await stage.carryOn(r)===false&&b?.isConnected){say=t('mineLost');choose()}return}
  if(r!==run){run=r;changed=true;save()}
  all.way==='real'&&!run.turns.length?ownCube(choose):play()
 }
 const head=()=>'<div class="panel gameUsed"><span><b>'+esc(named(run.level))+'</b></span><span role="status">'+esc(t('moves'))+' <b>'+count()+'</b></span></div>';
 const foot=()=>'<p class="gameNote">'+esc(t('undoFree'))+'</p>'+warn()+(!timed(run)&&!run.turns.length?button('clock',t('startClock')):'')+root.CubeTimer.turnsPanel(stage,own?.hold||t('hold'))+button('own',t('own'))+button('again',t('again'));
 function play(){
  stop();stage.time.reset(run.ms);if(timed(run)){stage.time.start();going=true}beat=performance.now();
  board=stage.board({title:t('title'),cube:cubeNow(),undoHistory:run.turns.map(v=>({turns:v.turns.slice(),cost:v.cost})),head:head(),foot:foot(),turned,...big3?{hint(){if(!run.helped){run.helped=changed=true;if(run.turns.length)save()}}}:{},
   on:{back:choose,own:()=>ownCube(play),again(){stop();run.ms=0;run.turns=[];run.timed=false;changed=true;save();play()},
    // Only before the first turn, so a time is always for the whole of it.
    clock(){if(timed(run)||run.turns.length)return;run.timed=true;run.ms=0;stage.time.reset(0);stage.time.start();going=true;changed=true;save();board.foot(foot())},
    reveal(b){const r=run;root.CubeTimer.showTurns(stage,b.closest('.gameFoot'),b,{turns:()=>mixing(r)})}}})
 }
 function turned({turns,cost,undo}){
  if(!turns.length)return;
  // With no clock on, it's the time since the last turn that's added, and time away from it isn't counted.
  const now=performance.now(),last=run.turns.at(-1)?.ms,at=going?stage.time.ms:(last||0)+now-beat;beat=now;
  if(undo)run.turns.pop();else run.turns.push({turns,cost,...last===undefined&&run.turns.length?{}:{ms:Math.max(last||0,Math.round(at))}});
  changed=true;
  if(rules.done(cubeNow()))return won();
  const was=full;save();file(run);board.head(head());if(run.turns.length<2||full!==was)board.foot(foot())
 }
 // It's in My Scrambles as soon as it has a turn, so they can find it there. A Pyraminx goes in with the turns that are shown for mixing it, which can take a moment.
 function file(r){
  if(r.filed||own&&!own.official)return;r.filed=true;
  const put=()=>{if(!r.over)stage.file({path:r.path,show:r.show})};if(puzzle==='pyraminx'&&!r.show&&!own)mixing(r).then(put);else put()
 }
 // On one in their hands, with a clock if they want it. `from` is where Back goes.
 function ownCube(from){
  save();stop();board=null;const r=run,cube=replay(solved,r.path);
  timer=root.CubeTimer.open(stage,{title:own?own.name:t('title')+' · '+t(r.level),turns:()=>mixing(r),hold:own?.hold||t('hold'),picture:c=>stage.picture(c,cube),best:own?own.best:all.real[r.level]?.ms,
   back:()=>{timer=null;from()},onScreen:()=>{timer=null;play()},done:ms=>{timer=null;won(ms)}})
 }
 // Each solve is also written down by itself, whatever My Scrambles makes of it. A saved one only has a level if it was begun as one.
 // Every turn on screen goes with when it was made, for the coach. One that was begun before they were kept has none.
 const tapsOf=r=>r.turns.every(v=>v.ms>=0)?r.turns.flatMap(v=>v.turns.map(m=>[m,Math.round(v.ms)])):undefined;let beat=0;
 const log=(r,more)=>stage.log?.({path:r.path,show:r.show,level:own&&!r.random?undefined:levels.indexOf(r.level),helped:r.helped,...more})||Promise.resolve(null);
 // A competition attempt is written down the moment it's known how it went, and again in its place if there's more to say. Another tab may have written this one of a five first.
 const note=(r,more)=>{
  const facts={comp:true,real:r.real,taps:tapsOf(r),...r.five,...more},was=r.noted,instead=async v=>v?await stage.relog?.(v,facts)||v:null,there=async()=>r.five?(await stage.five?.(r.five.set)||[]).find(v=>v.place===r.five.place):null;
  return r.noted=was?was.then(async v=>await instead(v||await there())||log(r,facts)):log(r,facts).then(async v=>v||instead(await there()))
 };
 const raceName=r=>own?own.name:r.five?t('five')+' · '+r.five.place+'/5':t('title')+' · '+t(r.level);
 // A competition attempt at `r`, {level,path}, and `five`, {set,place}, if it's one of an average of five. On a real one they mix it first, and after that nothing about it is shown until the cup is off.
 function enterRace(r){
  save();stop();halt();board=null;const real=all.way==='real',mine=race={...r,real,turns:[]},title=raceName(r);
  const unseen=()=>{halt();choose()};
  const cover=()=>root.CubeTimer.cover(stage,{title,back:unseen,lift});
  if(!real)return cover();
  const ready=(list,tried=true)=>{if(race===mine)stage.page({title,html:panel('<h2>'+esc(t('mixFirst'))+'</h2><p>'+esc(own?.hold||t('hold'))+'</p><ol class="gameTurns">'+(list?list.map(m=>'<li>'+esc(m)+'</li>').join(''):tried?esc(root.CubeTimer.words.noTurns.split('|')[Math.max(0,languages.indexOf(stage.lang))]):'…')+'</ol>')+(list?button('mixed',t('mixed'),true):tried?button('work',t('tryAgain'),true)+(own?'':button('levels',t('levels'))):''),on:{back:unseen,levels:unseen,mixed:cover,work}})};
  // Without turns to mix it with there's no attempt: they can have another go at it, or choose another.
  const work=()=>{ready(null,false);mixing(mine).then(ready)};work();
 }
 function lift(){
  const r=race,title=raceName(r),{tenths,watch,look}=root.CubeTimer,here=()=>race===r;
  const cube=()=>replay(solved,[...r.path,...r.turns.flatMap(v=>v.turns)]),line=text=>'<div class="rtCount" role="status">'+esc(text)+'</div>';
  const over=()=>{
   const logged=r.noted&&r.notedAt===r.turns.length?r.noted:note(r,{outcome:'ended',penalty:'dnf'});halt();timer=null;board=null;if(r.five)return fiveOver(r,0,logged);raceOver(r)};
  // Giving one up on screen makes it a DNF there and then, and it can still be finished for its own sake.
  const end=()=>{
   if(r.real||!r.going||r.dnf||!r.turns.length)return over();r.dnf=true;if(r.five)fiveSet(r,{penalty:'dnf'});r.notedAt=r.turns.length;note(r,{outcome:'ended',penalty:'dnf'});
   board.foot(panel('<p role="status">'+esc(t('dnfAsk'))+'</p><p><small>'+esc(t('dnfSays'))+'</small></p>')+button('finish',t('finish'),true)+button('over',t('leave')));document.querySelector('#solo [data-act=finish]')?.scrollIntoView({block:'nearest'})};
  // Asking doesn't stop the clock, whichever clock it is.
  const ask=()=>{if(here()&&!r.asking){r.asking=true;board.foot(panel('<p>'+esc(t(r.dnf?'dnfAsk':r.five?'fiveEndOne':'endAsk'))+'</p>')+button(r.dnf?'over':'end',t('end'))+button('stay',t('stay'),true));document.querySelector('#solo [data-act=stay]')?.scrollIntoView({block:'nearest'})}};
  const turned=({turns,cost,undo})=>{
   if(!here()||!turns.length)return;const ms=r.clock.ms;
   if(undo)r.turns.pop();else r.turns.push({turns,cost,ms});
   if(rules.done(cube())){board.lock(true);raceWon(ms)}
  };
  // Once it's seen, a saved one has had its go, however this ends. So that's written down first. If it's been used since the page opened, perhaps
  // where the game's open twice, or it can't be written, nothing is shown.
  if(own){
   const now=read1(),used=now.comp.own[own.key];r.at=Date.now();while(used&&Object.values(used).some(v=>v.at===r.at))r.at++;
   if(!used)now.comp.own[own.key]={[r.real?'real':'screen']:{n:1,at:r.at}};
   if(used||stage.save(now)===false||read1().comp.own[own.key]?.[r.real?'real':'screen']?.at!==r.at){halt();all.comp=read1().comp;return raceOver(r,used?'used':'storage')}
   all.comp=now.comp
  }
  if(r.five){
   const now=read1(),g=now.five?.set===r.five.set&&now.five.goes[r.five.place-1];if(g&&!g.at){g.at=r.at=Date.now();if(stage.save(now)===false)full=true}
   if(!r.at||full){halt();return choose()}all.five=now.five
  }
  r.clock=watch();
  board=stage.board({title,cube:cube(),locked:true,head:line(''),foot:'',turned,on:{back:ask,end,over,finish(){r.asking=false;board.foot('')},stay(){r.asking=false;board.foot('')}}});
  stage.bare(true);board.look(true);
  r.stop=look(r.clock,{here,say(n){board.head(line(n||''));if(n)stage.moveSound?.()},go(){
   stage.bare(false);
   if(r.real){const clock=r.clock;r.clock=null;r.stop=null;board=null;timer=root.CubeTimer.open(stage,{title,race:clock,turns:()=>[],hold:'',picture:c=>stage.picture(c,cube()),back:over,done:ms=>{timer=null;raceWon(ms)}});return}
   r.going=true;board.lock(false);board.head('<div class="panel gameUsed"><span><b>'+esc(t('solveIt'))+'</b></span><span class="rtSmall" role="timer"></span></div>');stage.moveSound?.();
   const tick=()=>{if(!here())return;const el=document.querySelector('#solo .rtSmall');if(el)el.textContent=tenths(r.clock.ms);r.tick=setTimeout(tick,100)};
   r.stop=()=>clearTimeout(r.tick);tick()
  }})
 }
 // Competition results are kept here and nowhere else, so none of them turns up as a time from practice. My Scrambles has the puzzle and the solution, without the time.
 function raceWon(ms){
  const r=race,turns=r.turns.flatMap(v=>v.turns),moves=r.turns.reduce((n,v)=>n+v.cost,0);halt();board=null;const logged=note(r,{outcome:'solved',ms,moves,penalty:r.dnf?'dnf':undefined});
  if(r.five)return fiveOver(r,ms,logged,moves);if(r.dnf)return raceOver(r,'',ms);
  const now=read1(),way=r.real?'real':'screen',mine=own&&now.comp.own[own.key]?.[way],d=own?mine||{}:now.comp[way][r.level]||={n:0},was=d.ms,late=own&&!(mine?.at===r.at&&!mine.ms);
  // A saved one has the one go, and it was counted when the cup came off. If that's been deleted since, or another begun, this isn't its time.
  if(own)d.ms=ms;else{d.n++;if(!(d.ms<=ms))d.ms=ms}
  if(!late&&stage.save(now)===false)full=true;if(own)all.comp=now.comp;else sync();
  results({name:own?own.name:t('competition')+' · '+t(r.level),path:r.path,show:r.show,level:r.level,real:r.real,ms,late,best:own?0:d.ms,beat:!own&&!!was&&ms<was,turns,moves,comp:true,logged})
 }
 // One they gave up. It's been seen, so it's only for practice now, and it can still be kept for that.
 function raceOver({path,level,real},why,ms){
  const again=()=>{real?ownCube(choose):play()},box=why||own&&!own.official?null:shelfBox(path,()=>filed({path,real}));
  stage.page({title:own?own.name:t('title'),html:panel((why?'':'<h2>'+esc(t('ended'))+'</h2>')+'<p role="status">'+esc(ms?t('dnfDone',root.CubeTimer.clock(ms)):t(why||'attemptOver'))+'</p>')+(own?button('practise',t('practise'),true):button('another',t('another'),true))+(box?box.html:'')+button('levels',t(own&&!own.here?'saved':'levels')),
   on:{back:choose,levels:home,practise:again,another:()=>pick(level,{way:real?'real':'screen',mode:'competition'}),...box?.on}});box?.draw()
 }
 // An average of five. Each is done as a competition is, and what's been done is written down as it goes, so they can stop after any of them.
 const fiveSet=(r,facts)=>{const now=read1(),g=now.five?.set===r.five.set&&now.five.goes[r.five.place-1];if(!g||g.at!==r.at)return null;for(const k in facts)if(facts[k])g[k]=facts[k];else delete g[k];if(stage.save(now)===false)full=true;all.five=now.five;return g};
 const shownScore=g=>{const n=score(g);return n===null?'–':!g.ms?'DNF':g.penalty==='dnf'?'DNF ('+root.CubeTimer.clock(g.ms)+')':root.CubeTimer.clock(n)+(g.penalty==='plus2'?' (+2)':'')};
 const fiveRows=f=>{const avg=averageOf(f.goes);return '<ol class="panel fiveRows">'+f.goes.map((g,i)=>'<li'+(avg?.out.includes(i)?' class="leftOut"':'')+'><span>'+(i+1)+'</span><b>'+esc(g.at?stage.naming(replay(solved,g.path)).name:'')+'</b><strong>'+esc(shownScore(g))+'</strong></li>').join('')+'</ol>'+(avg?panel('<h2>'+esc(t('average'))+'</h2><p class="fiveAverage">'+(avg.ms<Infinity?esc(root.CubeTimer.clock(avg.ms)):'DNF')+'</p>'+(avg.ms<Infinity?'':'<p>'+esc(t('noAverage'))+'</p>')):'')};
 const putFive=f=>{const now=read1();now.five=f;now.way=all.way;now.mode='five';full=stage.save(now)===false;if(!full){all.five=now.five;chosen=false}return !full},looksSame=(a,b)=>JSON.stringify(a||null)===JSON.stringify(b||null);
 // The five and the history should say the same, and once each visit they're compared. One that was never written down is, and one that's only in the history,
 // as after an old backup's been restored, is filled in here. Where they differ, what was said on this device stays: that's the history's if this one came in a
 // backup, and if not it's this one's, as the history's couldn't be changed at the time. What My Scrambles has for it goes with that.
 const mended=new Set;
 async function mend(f,just){
  if(!f||mended.has(f.set)&&!f.goes.some(g=>g.file)||!stage.five)return;mended.add(f.set);let rows;try{rows=await stage.five(f.set)}catch(e){console.error(e);return}
  if(!Array.isArray(rows))return;const now=read1();if(now.five?.set!==f.set)return;let filled=false;
  now.five.goes.forEach((g,i)=>{const row=rows.find(v=>v.place===i+1),real=now.five.way==='real',over=g.ms||g.penalty,take=()=>{for(const k of ['ms','penalty'])if(row[k])g[k]=row[k];else delete g[k];if(!row.ms)g.penalty='dnf';filled=true};
   if(row&&over&&((row.ms||0)!==(g.ms||0)||(row.penalty||'')!==(g.penalty||''))){if(g.file)take();else stage.relog?.(row,{ms:g.ms,penalty:g.penalty,outcome:g.ms?'solved':'ended'})}
   if(g.file){delete g.file;filled=true}
   if(row&&over&&settleOne(now.comp.own,puzzle,{...row,ms:g.ms,penalty:g.penalty}))filled=true;
   if(row&&!g.at){g.at=row.at;take()}
   else if(!row&&(g.ms||g.penalty)&&!just.has(i))log({path:g.path,level:'any'},{comp:true,real,at:g.at,...g.ms?{ms:g.ms}:{},...g.penalty?{penalty:g.penalty}:{},outcome:g.ms?'solved':'ended',set:f.set,place:i+1})});
  if(filled&&stage.save(now)!==false){all.five=now.five;all.comp=now.comp;if(all.mode==='five'&&!race&&!board&&root.document.querySelector('#solo [data-act=five]'))fivePage()}
 }
 function fivePage(sure){
  let f=all.five;const just=new Set;
  // One that was being done when the game was closed is over. Its turns went with it.
  f?.goes.forEach((g,i)=>{if(g.at&&!g.ms&&!g.penalty){const r={path:g.path,level:'any',real:f.way==='real',at:g.at,five:{set:f.set,place:i+1}};if(fiveSet(r,{penalty:'dnf'})&&just.add(i))log(r,{comp:true,real:r.real,outcome:'ended',penalty:'dnf',at:g.at,...r.five})}});f=all.five;mend(f,just);
  const n=f?f.goes.findIndex(g=>!g.at):0,begun=f?.goes.some(g=>g.at),on={back:()=>stage.leave(),competition:()=>{all.mode='competition';chosen=true;choose()},practice:()=>{all.mode='practice';chosen=true;choose()},five(){},screen(){all.way='screen';chosen=true;fivePage()},real(){all.way='real';chosen=true;fivePage()},
   // Begin and End are about the five that was showing. If it's been changed since, in another tab, they see that instead.
   begin(){if(!looksSame(read1().five,f)){sync();return fivePage()}const paths=[],have=new Set;while(paths.length<5){const path=mix(),c=replay(solved,path);if(!have.has(c)&&!rules.done(c)){have.add(c);paths.push(path)}}const set=root.crypto.randomUUID();mended.add(set);if(!putFive({set,way:all.way,goes:paths.map(path=>({path}))}))return fivePage();fiveGo(1)},
   go:()=>fiveGo(n+1),ask:()=>fivePage(true),stay:()=>fivePage(),drop(){if(looksSame(read1().five,f))putFive(null);else sync();fivePage()}};
  const open=begun&&n>=0;
  stage.page({title:t('title'),html:panel('<h2>'+esc(t('five'))+'</h2><p>'+esc(t('fiveSays'))+'</p>')+warn()+modes()+(open?'<p class="gameNote">'+esc(t(f.way==='real'?'wayReal':'wayScreen'))+'</p>':'<p class="gameNote">'+esc(t('competitionSays'))+'</p>'+wayPair())+(begun?fiveRows(f):'')+
   (sure?panel('<p>'+esc(t('fiveEndAsk'))+'</p>')+button('drop',t('fiveEnd'))+button('stay',t('stay'),true):open?button('go',t('fiveGo',n+1),true)+button('ask',t('fiveEnd')):button('begin',t(begun?'fiveNew':'begin'),true)+'<p class="gameNote">'+esc(t('fiveRest'))+'</p>'),on})
 }
 function fiveGo(place){const f=all.five;all.way=f.way;enterRace({level:'any',path:f.goes[place-1].path,five:{set:f.set,place}})}
 // One of them is over, with its time, or 0 if it was given up. On a real one they say how it finished, as only they can see it.
 function fiveOver(r,ms,logged,moves){
  const g=fiveSet(r,{ms,penalty:ms&&!r.dnf?undefined:'dnf'}),{place}=r.five,turns=r.turns.flatMap(v=>v.turns),kept=
  filed({path:r.path,show:r.show,real:r.real,...ms?{ms:r.dnf?0:ms,turns}:{}});
  const draw=()=>{const f=all.five,mine=f?.goes[place-1],done=f?.goes.every(g=>g.at),on={back:choose,stop:choose,go:()=>fiveGo(f.goes.findIndex(g=>!g.at)+1),begin:choose};
   for(const [k,p] of [['fine',''],['plus2','plus2'],['dnf','dnf']])on[k]=()=>{if((mine.penalty||'')===p||!fiveSet(r,{penalty:p}))return;
    // The time My Scrambles has for it goes with what they've said.
    const now=read1(),c=now.comp.own[kept?.cube]?.real,n=score(all.five.goes[place-1]);if(c&&kept.at===c.at){if(n<Infinity)c.ms=n;else delete c.ms;stage.save(now);all.comp=now.comp}
    logged=logged.then(was=>was&&stage.relog?.(was,{penalty:p||undefined,outcome:'solved'})||was);draw()};
   stage.page({title:raceName(r),html:panel('<h2>'+esc(stage.naming(replay(solved,r.path)).name)+'</h2>')+'<div class="panel gameNumbers">'+big(t('time'),mine?shownScore(mine):'DNF')+(moves&&!r.real?big(t('moves'),moves):'')+'</div>'+warn()+(mine?'':panel('<p role="status">'+esc(t('late'))+'</p>'))+(mine&&r.real&&ms?pair('result',mine.penalty||'fine',[['fine','fine'],['plus2','+2'],['dnf','DNF']]):mine?.penalty==='dnf'?'<p class="gameNote">'+esc(t('dnfSays'))+'</p>':'')+(f?fiveRows(f):'')+
    (f&&!done?button('go',t('fiveGo',f.goes.findIndex(g=>!g.at)+1),true)+button('stop',t('fiveStop')):button('begin',t('fiveNew'),true)),on})};draw()
 }
 // Puts one from a competition in My Scrambles, where its go is used, with the time if there is one.
 function filed({path,real,ms,turns,show}){
  const got=stage.solved({path,show,turns:real?null:turns,quiet:true});if(!got||own)return got;
  // The same puzzle can come round again. Its first go stays, and only what was put there just now is ever taken away, unless it's been changed since.
  const go={[real?'real':'screen']:{n:1,at:Date.now(),...ms?{ms}:{}}},now=read1(),first=!now.comp.own[got.cube],mine=s=>{const v=s.comp.own[got.cube];return !!v&&first&&ways.every(k=>['n','at','ms'].every(x=>v[k]?.[x]===go[k]?.[x]))};
  if(first){now.comp.own[got.cube]=go;if(stage.save(now)===false){got.undo();return false}sync()}
  return {...got,at:first?go[real?'real':'screen'].at:0,undo(){
   const now=read1(),had=mine(now);if(had){delete now.comp.own[got.cube];if(stage.save(now)===false)return false}
   const ok=got.undo();if(!ok&&had){const now=read1();if(!now.comp.own[got.cube]){now.comp.own[got.cube]=go;stage.save(now)}}
   sync();return ok}}
 }
 // Every solve is saved by itself. This says what it's called, with a button to take it away again, and then one to put it back.
 function shelfBox(path,save){
  const {name,tile}=stage.naming(replay(solved,path));let got=save(),tried=true;
  const text=()=>t(got?'savedAs':tried?'notKept':'notSaved'),act=()=>t(got?'remove':'save');
  return {html:'<div class="panel gameKept"><canvas aria-hidden="true"></canvas><p role="status"><small>'+esc(text())+'</small><b>'+esc(name)+'</b></p><button type="button" class="button" data-act="shelf">'+esc(act())+'</button></div>',
   draw(){const c=root.document.querySelector('.gameKept canvas');if(c){c.width=tile.width;c.height=tile.height;c.getContext('2d').drawImage(tile,0,0)}},
   on:{shelf(b){if(got){tried=false;if(got.undo())got=null}else{tried=true;got=save()}b.parentElement.querySelector('small').textContent=text();b.textContent=act()}}}
 }
 // `real` is the time on a real one, or 0 for one solved on screen.
 function won(real=0){
  if(own)return savedWon(real);
  stop();if(board)board.lock(true);board=null;
  const now=sync(),r=run,ms=real||(timed(r)?r.ms:0),moves=count(),d=all[real?'real':'done'][r.level]||={n:0},was=d.ms,turns=r.turns.map(v=>v.turns);
  d.n++;if(ms&&!r.helped&&!(d.ms<=ms))d.ms=ms;
  // A cube begun somewhere else since then is still theirs to carry on with.
  const other=now?.run&&now.run.path.join()!==r.path.join()?now.run:null;run=other;if(now)now.run=other;all.left=all.left.filter(v=>!sameRun(v,r));changed=true;save(now);
  r.over=true;const at=Date.now(),logged=log(r,{real:!!real,ms,moves:real?0:moves,taps:real?undefined:tapsOf(r),at}),start=real||!big3?null:quickStart(r.path,turns,r.level==='any'?['R','F','D','L','B']:r.level==='hard'?['D']:[]);
  results({name:t(r.level)+(real?' · '+t('onOwn'):''),path:r.path,show:r.show,level:r.level,real:!!real,ms,best:real&&d.ms||0,beat:!!real&&!r.helped&&!!was&&ms<was,turns:turns.flat(),moves,start,logged,at,helped:r.helped})
 }
 // A picture of the puzzle as it was mixed up, with how it went and the turns that make the same one, for somebody else to try. It never has the solution.
 // Both are made while the page is being read, as a phone only lets a picture be sent straight after the tap.
 const sharing=({name,path,real,ms,moves,comp})=>{
  const picture=root.document.createElement('canvas');picture.width=1300;picture.height=820;const art=root.document.createElement('canvas');art.width=700;art.height=780;
  const {name:called,tile}=stage.naming(replay(solved,path)),drawn=stage.portrait(art,looks({path,turns:[],own}),true).then(()=>picture.getContext('2d').drawImage(art,300,20));
  const turns=mixing({path});
  return async b=>{const save=b.parentElement.querySelector('.gameCard'),list=await turns,time=ms?root.CubeTimer.clock(ms):'';await drawn.catch(console.error);
   const what=name.replace(t('title')+' · ','');
   stage.card({title:called,tile,caption:t('title')+' · '+what+' · '+t(comp?'competition':'practice'),name:'full-solve-'+puzzle,picture,label:t(ms?'time':'moves'),big:ms?time:String(moves),moves:real||!ms?null:moves,real,scramble:list||[],hold:list?own?.hold||t('holdShort'):'',
    words:[called,name,[time,real?t('wayReal'):t('moves')+' '+moves].filter(Boolean).join(' · '),...list?[({'3x3':'3×3','2x2':'2×2'}[puzzle]||'Pyraminx')+': '+list.join(' ')]:[]].join('\n'),mix:list&&{puzzle,turns:list}},save)}
 };
 // The fewest moves there are, which a 2×2 or a Pyraminx can be told at once. A 3×3 has Move Master for that.
 const leastBox=real=>real||!stage.shelf?'':'<div data-least hidden><small>'+esc(t('least'))+'</small><b></b></div>';
 const leastOf=path=>{const box=document.querySelector('.gamePage [data-least]');if(box)stage.shelf.answer(replay(solved,path)).then(a=>{if(box.isConnected&&a?.length){box.querySelector('b').textContent=a.length;box.hidden=false}},()=>{})};
 // Practice is theirs to leave out of My Stats. It's asked here, and My Times can change it later.
 const tally=(logged,wanted)=>{if(!wanted||!stage.tally)return {html:'',on:{},draw(){}};let on=true,now=null;const at=()=>document.querySelector('#solo [data-act=tally]');return {html:'<button type="button" class="tally" role="switch" aria-checked="true" data-act="tally" disabled><span>'+esc(t('tally'))+'</span><i aria-hidden="true"></i></button>',
  draw(){const mine=at();logged.then(r=>{now=r;if(mine?.isConnected){if(r)mine.disabled=false;else mine.remove()}})},on:{async tally(b){if(!now||b.disabled)return;b.disabled=true;if(await stage.tally(now,!on)){on=!on;b.setAttribute('aria-checked',String(on))}b.disabled=false}}}};
 function results({name,path,show,level,real,ms,best,beat,turns,moves,start,comp,late,logged,at,helped}){
  const inStats=tally(logged,!comp&&ms>0&&!helped);
  // Only their own tap, with the warning in front of them, replaces a solution they'd already saved for this cube.
  let old=!real&&stage.kept?.({path,turns})||null;const next=!own&&levels[levels.indexOf(level)+1],time=real||comp?root.CubeTimer.clock:clock,called=own?own.name:t('title')+' · '+t(level),shown={way:comp?real?'real':'screen':all.way,mode:comp?'competition':'practice'};
  const tip=!real&&!!stage.watched?.({path,turns}),box=comp&&own&&!own.official?null:shelfBox(path,()=>comp?filed({path,show,real,ms,turns}):stage.solved({path,show,turns:real?null:turns,real:real?ms:0,ms,moves,at,...helped?{helped:true}:{}}));
  stage.page({title:own?own.name:t('title'),html:panel('<h2>'+esc(t('done'))+'</h2><p>'+esc(name)+'</p>')+
   '<div class="panel gameNumbers">'+(real?'':big(t('moves'),moves))+(ms?big(t('time'),time(ms)):'')+(best?big(t('best'),time(best)):'')+leastBox(real)+'</div>'+(beat?panel('<p>'+esc(t('newBest'))+'</p>'):'')+(helped&&ms?panel('<p>'+esc(t('hinted'))+'</p>'):'')+inStats.html+(start?panel('<p>'+esc(start.spotted?t('spotted',t(start.f)):t('missed',t(start.f),start.n))+'</p>'):'')+(box?box.html:'')+warn()+(late?panel('<p role="status">'+esc(t('late'))+'</p>'):'')+
   button('another',t(own?'practise':'another'),true)+(next?button('next',t('tryNext',t(next))):'')+(tip?button('lesson',t('lesson')+' ›'):'')+(old&&stage.keep?button('keep',t('keep'))+'<p class="gameNote" data-old>'+esc(t('replaces',old.moves))+'</p>':'')+stage.shareButton+button('levels',t(own&&!own.here?'saved':'levels')),
   on:{back:choose,levels:home,share:sharing({name:called,path,real,ms,moves,comp}),another:()=>own?real?ownCube(choose):play():pick(level,shown),next:()=>pick(next,shown),lesson:()=>stage.lesson(),keep(b){
    const got=stage.keep({path,turns,ms,moves,replacing:old,quiet:true}),ok=got===true,note=b.parentElement.querySelector('[data-old]');
    if(got&&!ok)old=got;note.textContent=got&&!ok?t('replaces',got.moves):'';b.textContent=t(ok?'kept':got?'keep':'notKept');b.disabled=ok},...box?.on,...inStats.on}});box?.draw();inStats.draw();
  leastOf(path)
 }
 // One from My Scrambles again. Its time goes with the others it has there.
 function savedWon(real){
  const moves=count(),r=run,ms=real||(timed(r)?stage.time.ms:0),turns=r.turns.flatMap(v=>v.turns),was={best:own.best,screen:own.screen};stop();if(board)board.lock(true);board=null;r.over=true;const at=Date.now(),logged=log(r,{real:!!real,ms,moves:real?0:moves,taps:real?undefined:tapsOf(r),at});
  // It's finished, so the next is from the beginning. One they've done on a real one leaves the one on screen as it was.
  if(!real){
   run={level:'any',path:own.path,ms:0,turns:[],timed:false};changed=true;save();
   // One that was begun as a level counts there as well.
   if(r.random&&!full){const now=read1(),d=now.done[r.level]||={n:0};d.n++;if(ms&&!r.helped&&!(d.ms<=ms))d.ms=ms;stage.save(now)}
  }
  let old=!real&&stage.kept?.({path:r.path,turns})||null;const best=!real?0:r.helped?was.best||0:Math.min(ms,was.best||Infinity),beat=!r.helped&&!!was.best&&ms<was.best;
  const box=shelfBox(r.path,()=>{
   const got=stage.solved({path:r.path,turns:real?null:turns,real,ms,moves,at,...r.helped?{helped:true}:{}});if(!got)return false;
   if(real)own.best=best;else if(ms&&!r.helped)own.screen=Math.min(ms,was.screen||Infinity);
   return {...got,undo(){const ok=got.undo();if(ok)Object.assign(own,was);return ok}}
  }),retry=()=>{real?ownCube(choose):play()},inStats=tally(logged,ms>0&&!r.helped);
  stage.page({title:own.name,html:panel('<h2>'+esc(t('done'))+'</h2>'+(real?'<p>'+esc(t('onOwn'))+'</p>':''))+'<div class="panel gameNumbers">'+(real?big(t('time'),root.CubeTimer.clock(ms))+(best?big(t('best'),root.CubeTimer.clock(best)):''):big(t('moves'),moves)+(ms?big(t('time'),clock(ms)):''))+leastBox(real)+(!real&&big3&&own.fewest?big(t('least'),own.fewest):'')+'</div>'+
    (beat?panel('<p>'+esc(t('newBest'))+'</p>'):'')+(r.helped&&ms?panel('<p>'+esc(t('hinted'))+'</p>'):'')+inStats.html+box.html+button('again',t('again'),true)+(old&&stage.keep?button('keep',t('keep'))+'<p class="gameNote" data-old>'+esc(t('replaces',old.moves))+'</p>':'')+stage.shareButton+button('levels',t(own.here?'levels':'saved')),
   on:{back:choose,levels:home,share:sharing({name:own.name,path:r.path,real:!!real,ms,moves,comp:false}),again:retry,...box.on,...inStats.on,keep(b){
    const got=stage.keep({path:r.path,turns,ms,moves,replacing:old,quiet:true}),ok=got===true,note=b.parentElement.querySelector('[data-old]');if(got&&!ok)old=got;
    note.textContent=got&&!ok?t('replaces',got.moves):'';b.textContent=t(ok?'kept':got?'keep':'notKept');b.disabled=ok}}});box.draw();inStats.draw();
  leastOf(r.path)
 }
 if(!own||own.way==='ask')choose();else if(own.compete&&!all.comp.own[own.key]){all.way=own.way;enterRace({level:'any',path:own.path})}else own.way==='real'?ownCube(choose):play();
 return {leave,save}
}
root.CubeGames?.add({id:'solveACube',puzzles:Object.keys(puzzles),tint:{page:'#fff0e0',tile:'#ffbb77',strong:'#ff962f'},open,join,short});
root.SolveACube=Object.freeze({score,averageOf,result:resultOf,forget,settle,note,left,drop,read,join,quickStart,crossIn,mix,words,lists,puzzles})
})(globalThis);

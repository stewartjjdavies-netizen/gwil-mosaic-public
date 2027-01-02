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
["RRRGGGOOO",["D","U"]],
["WGBWGBWGB",["L","R2"]],
["WGGWGGRRR",["L","D'"]],
["GGGGGGYRR",["F'","D'"]],
["BGGBGGOOO",["L2","D"]],
["GGGGGBBBB",["D2","R2"]],
["RRYGGYGGY",["U","R"]],
["GGBGGBGBB",["R2","D2"]],
["OOOGGGBBB",["D2","U'"]],
["RROGGGGGG",["B2","U"]],
["WGGWGGOGG",["F","L"]],
["RRRBGGBGG",["L2","U"]],
["BBYGGYGGY",["U2","R"]],
["GGWGGWYBB",["R'","D2"]],
["YGGWGGWGG",["B2","L"]],
["WBBGGYGGY",["R","U2"]],
["BOOBGGRGG",["U'","L2"]],
["BBBGGGBBB",["D2","U2"]],
["BBBGGBGGG",["U2","R2"]],
["OOYGGGGGG",["F","U'"]],
["GGYGGYWBB",["R","D2"]],
["WGGWGGWRR",["D'","L"]],
["OOOYGGOGG",["B","L'","U'"]],
["BGGBGGOOY",["B'","L2","D"]],
["YGWYGWRGW",["R'","B'","L'"]],
["WGRWGBWOB",["D","L","R2"]],
["GGWGGBGGB",["R","B'","R2"]],
["BBGGGGGGG",["R2","F'","R2"]],
["OGYBGYBRR",["R","D'","L2"]],
["OOOGGYBBY",["D2","R","U'"]],
["RYYGGGGGG",["F","R","z'"]],
["GGGGGGRYY",["F","L'","z'"]],
["BBGBGGRRR",["L2","D'","U2"]],
["YOOYGBYGB",["R2","U'","L'"]],
["BBBGGGWWW",["L","R2","z'"]],
["GGRGGWOOW",["R","D","R2"]],
["YOYGGGGGG",["B'","F","U'"]],
["YGYYGYYGO",["L'","B","R"]],
["OGGWGGYGG",["B'","F2","L"]],
["YGOYGBRRB",["L'","D'","R2"]],
["GGWGGOGGO",["F'","D","z'"]],
["RRWGGWOOW",["D","U","R'"]],
["YBBGGGWWW",["R'","F","U2"]],
["OGGOGGOOW",["U'","F'","D"]],
["WBBWGGGGY",["D2","U2","L","D2"]],
["BBRYGBOOY",["L'","D","U2","R2"]],
["GRRWGBYGB",["L'","R2","U","L"]],
["GOWGGGRGG",["L2","F","U'","L2"]],
["WOWWGRWGR",["D'","F'","U'","L"]],
["GGOGGWGOO",["B'","R'","B'","D"]],
["RGGOGGBBY",["B2","D","F","D"]],
["BWWBGGWGG",["B2","R'","U2","z'"]],
["GGRGGBWOY",["R'","B","D","R2"]],
["GOOGGYOOY",["D","R","B","U'"]],
["WBBBGGGRR",["F'","D'","U2","L2"]],
["WBWBGWGBB",["U2","R'","D2","L2"]],
["BBWGGWWOO",["B","U2","R'","D"]],
["ORWBGWORR",["U","R'","D'","L2"]],
["OWWYGGYBW",["R'","F'","L'","D2"]],
["BGYBGYGGW",["R","D2","L'","D2"]],
["RROGGGWBG",["R","D2","R'","U"]],
["WGBWGYWRY",["R","D'","L","R"]],
["BBBBGGWWW",["L2","D2","R","z"]],
["GOOOGGOGG",["B'","U'","B","L"]],
["WGBWGYRRG",["L","R","D'","R"]],
["GGWGGYRBB",["B","F2","R","D2"]],
["BBBYGBOOB",["R","D2","U'","L'","z2"]],
["GGOGGBYGG",["L'","D'","F'","R2","D"]],
["YROBGOBGY",["D2","F","L2","U'","R'"]],
["GGOGGYGBB",["B","L'","U2","R'","z2"]],
["GGYGGRBBO",["F2","D2","F","D","z'"]],
["WGGYGGRBR",["B2","F","L","D2","L'"]],
["YYBOGGRRW",["B'","U'","L","D'","U'"]],
["WBGRGGRGG",["F","U2","R2","U","z'"]],
["YOGGGBYYR",["R'","B'","D2","U'","R2"]],
["GRRYGGBBY",["F2","U","L'","D2","U'"]],
["YROGGGBRO",["B2","L'","F'","D'","U"]],
["RGYOGBOYY",["L","D2","L'","U'","z'"]],
["ROOGGBWOY",["B","U2","F","D","U"]],
["BRGBGOBGO",["B'","U","B'","L2","R'"]],
["RWORGGGGG",["B'","L","B","D'","z"]],
["RRYGGBGOO",["R'","B'","U","R2","D"]],
["BRRGGWWWW",["R'","U","F","R'","U"]],
["RGGRGRYOO",["U","B2","D'","F'","D'"]],
["WBWYGYGRR",["D","L'","R","D'","U2"]],
["OOOGGBOBR",["D'","U'","R2","B","D2"]],
["RRGGGGOOY",["L'","D'","L","U'","z2"]],
["YWWYGGRRO",["L","B","D2","F","D"]],
["OOOWWWWWW",["U'"]],
["BWWBWWBWW",["L"]],
["ORRORRORR",["L2"]],
["BBWBBWBBW",["R'"]],
["OOOOOOBBB",["D"]],
["OOWOOWOOW",["R'"]],
["RRRBBBBBB",["U'"]],
["YRRYRRYRR",["L'"]],
["BYYBYYBYY",["L'"]],
["GWWGWWGWW",["L'"]],
["OOYOOYOOY",["R"]],
["GGGRRRRRR",["U'"]],
["OOOBBBBBB",["U"]],
["OOOYYYYYY",["U'"]],
["WWWWWWYYY",["D2"]],
["RRROOOOOO",["U2"]],
["GYYGYYGYY",["L"]],
["WWWWWWRRR",["D'"]],
["GYGGYGGYG",["R'","L"]],
["RRRWWWRRR",["U","D'"]],
["ROYROYROY",["R","L2"]],
["WWWWWWOOR",["F2","D"]],
["GGGOOORRR",["U","D2"]],
["RRRRRRGGY",["F","D"]],
["BBGOOOOOO",["F2","U'"]],
["BWGBWGBWG",["R","L"]],
["WWGYYGYYG",["U2","R'"]],
["GGWRRWRRW",["U'","R'"]],
["WOOWOOGOO",["F'","L"]],
["GGGRRYRRY",["R","U'"]],
["OOYWWYWWR",["U'","R2"]],
["YGGBBWBBW",["R'","U2"]],
["RRWYYWYYO",["U","R2"]],
["OBBORRGRR",["U","L2"]],
["OOWOOWWWW",["F","R'","D'"]],
["BWWYYGBWW",["R'","U2","D2"]],
["GWWYYBGWW",["R","U2","D2"]],
["RBRRORGOG",["U'","R2","L2"]],
["OORWWYOOR",["U'","D","R2"]],
["WYGWYBOOB",["L2","D","R"]],
["OOWBBWYGG",["U","R'","D2"]],
["GGGRRWYOO",["R'","U'","D2"]],
["OORBBWGGW",["D2","R'","U"]],
["RRRBBYWGG",["R","U'","D2"]],
["OORYBBWBB",["B2","L'","U"]],
["BGYRRYRRW",["B2","U'","R"]],
["BOWROWRGG",["R'","D'","L2"]],
["YOORRWBBB",["R'","U2","D'"]],
["GGYWBBRBB",["F","L","U2"]],
["YYBWWBORR",["U2","R'","D'"]],
["YBBWBBWOR",["B2","D'","L"]],
["RBBROYGOY",["R","U'","L2"]],
["BRWBYWBYO",["U","R2","L'"]],
["BBWBBYRRO",["F2","R","D"]],
["OWWGWWYYB",["F'","L'","D2"]],
["YRGYBGYBO",["U'","R2","L'"]],
["OGGORWBRW",["R'","U'","L2"]],
["GBGRORGBG",["U'","D","R2","L2"]],
["YGGWRRWBO",["U'","B2","D'","L"]],
["OBRYBRGGW",["U'","F","L'","D2"]],
["YGRYORWBB",["U","R2","D","L'"]],
["OYRGWBGWB",["F'","U2","R'","L'"]],
["GRYWROWBO",["B'","D'","R2","L"]],
["ROWBYWBYG",["F","U'","R2","L'"]],
["GGBRRYOOW",["L'","F2","U'","D2"]],
["YYGBWWGOR",["F2","D","L","U2"]],
["WBYROYROG",["L2","B'","U'","R"]],
["ROOBWGBYG",["D2","R","L","U'"]],
["BOOGYWRRR",["R2","U'","L","D'"]],
["YRGWROBBO",["B2","L","D'","R2"]],
["ORYORWGGB",["B2","R'","L2","D"]],
["YOOBRWBRG",["D'","F","R'","U2"]],
["BBBROYGGW",["L2","D'","R","U'"]],
["BBWWBWBBW",["R'","B2","D","L","D'"]],
["YGYBBBYGY",["R'","L","F","U2","D2"]],
["GOOWYWGOO",["R2","L2","B'","U'","D"]],
["GORGYRGOR",["F","U'","D","R","L"]],
["ORYGBGORY",["F'","U'","D","R2","L2"]],
["WRGYWBYOB",["U","B2","D","R'","L2"]],
["RGGORYBBW",["R","L2","B","U'","D'"]],
["GROBYWRRO",["F2","R2","U","L'","D'"]],
["RRBROYGGW",["F'","U2","R","L2","D'"]],
["YYORRWBGY",["L'","F","B2","R'","D"]],
["WOOBWYRRG",["R2","L","B'","U'","D'"]],
["BBOGWGRYB",["F'","L'","U'","R","D2"]],
["RRRWYGBOG",["L2","U","B","D","R'"]],
["YGWYORBBB",["R2","D","B","U","L'"]],
["RRWGBOYBO",["B","D'","F'","U'","L2"]],
["YGGROWWBW",["F'","R'","U","D","L2"]],
["OOWYBGRRR",["R2","L'","D","B","U"]],
["RWOGYBRWO",["F'","U2","R","L","D2"]],
["WGWYBRYOR",["B","D'","R","L'","U2"]],
["BBRGWROYB",["F'","L'","U'","R'","D2"]],
["BRYYROWBG",["F","L'","B'","D'","R2"]],
["OYWWWGBRB",["L2","F","D'","R","U2"]],
["OWRGYBOWR",["F","U2","R","L","D2"]],
["YGYRORWBW",["F'","R2","U","D","L2"]],
["GRYWWOGGB",["D","B2","L'","F'","U"]],
["GWRBYWBYO",["R","D'","L2","F2","U2"]],
["YOGYBBWRY",["F","D","B2","U","L'"]]];
const sides='RLUDFB', colours='ROWYGB', paint=['#ed4147','#ff912c','#fff','#ffe03e','#11ba78','#1888ed'],plainPaint=[...colours].map(k=>col[k]);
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
 const rotation='xyz'.indexOf(move[0]);
 if(rotation>=0)return {axis:rotation,sign:1,whole:true};
 const middle=slices.indexOf(move[0]),f=middle<0?sides.indexOf(move[0]):[1,3,4][middle];
 return {axis:f>>1,sign:f%2?-1:1,slice:middle>=0,wide:move.includes('w')}
}
// The same for a mark on a sticker: `n` is the sticker, `d` the edge it's on and `a` the way its point faces. `way` is -1 to undo the turn.
function starTurn(v,move,way=1){
 const {axis,sign,slice,whole,wide}=layerInfo(move),p=points[v.n];if(!(whole||(slice?!p[axis]:p[axis]*sign>=(wide?0:1))))return v;
 const x=(axis+1)%3,y=(axis+2)%3,round=q=>{const o=[...q];o[x]=sign*way*q[y]||0;o[y]=-sign*way*q[x]||0;return o};let {n,d,a}=v,q=p;
 for(let k=move.endsWith('2')?2:move.endsWith("'")?3:1;k;k--){q=round(q);d=round(d);a=round(a)}
 n=points.findIndex(w=>w.join()===q.join());return {n,d,a}
}
function turn(state,move){
 const {axis,sign,slice,whole,wide}=layerInfo(move);
 for(let k=move.endsWith('2')?2:move.endsWith("'")?3:1;k;k--){
  const next=state.slice();
  points.forEach((p,i)=>{
   if(!whole&&(slice?p[axis]!==0:p[axis]*sign<(wide?0:1)))return;
   const q=p.slice(),a=(axis+1)%3,b=(axis+2)%3;
   q[a]=sign*p[b];q[b]=-sign*p[a];
   next[points.findIndex(r=>r.every((v,j)=>v===q[j]))]=state[i]
  });
  state=next
 }
 return state
}
// Whole rotations cost zero. Enumerate the 24 proper orientations once;
// a reflection is never a match. Each entry maps the final front to source stickers.
const orientations=(()=>{
 const out=[],seen=new Set(),queue=[{perm:points.map((_,i)=>i),path:[]}];
 for(const {perm,path} of queue){
  const indices=front.map(i=>perm[i]),key=indices.join();
  if(seen.has(key))continue;
  seen.add(key);out.push({indices,path});
  for(const axis of 'xyz')for(const suffix of ['',"'",'2']){
   const m=axis+suffix;queue.push({perm:turn(perm,m),path:path.concat(m)})
  }
 }
 return out
})();
function matchingRotation(state,target){
 return orientations.find(({indices})=>state[indices[4]]===target[4]&&indices.every((k,i)=>state[k]===target[i]))?.path
}
function official(seq){
 // A wide turn followed by the inverse outer turn leaves just the slice.
 return seq.flatMap(m=>{
  const i=slices.indexOf(m[0]);if(i<0)return [m];
  const f='LDF'[i],d=m.slice(1);
  return [f+'w'+d,f+(d==='2'?'2':d?'':"'")]
 })
}
function moveScore(seq){
 return seq.reduce((n,m)=>n+('xyz'.includes(m[0])?0:slices.includes(m[0])?2:1),0)
}
const strings=`
Gold crown|Coron aur|金冠|金の王冠|Corona de oro
Easy crown|Coron Hawdd|简单皇冠|「かんたん」の王冠|Corona de nivel fácil
Medium crown|Coron Canolig|中等皇冠|「ふつう」の王冠|Corona de nivel medio
Hard crown|Coron Anodd|困难皇冠|「むずかしい」の王冠|Corona de nivel difícil
Expert crown|Coron Arbenigwr|专家皇冠|「達人」の王冠|Corona de nivel experto
Perfect so far!|Perffaith hyd yma!|目前全部最少步数！|ここまで全問最少手数！|¡Perfecto hasta ahora!
Minimum moves on every level you solved|Y nifer lleiaf o symudiadau ar bob lefel a ddatryswyd gen ti|你完成的每一关都用了最少步数|解いた全問を最少手数でクリア|Mínimo de movimientos en todos los niveles que resolviste
Go back|Dos yn ôl|返回|戻る|Volver
Open the scramble you were sent?|Agor y cymysgiad a anfonwyd atat ti?|打开别人发给你的打乱？|送られてきたスクランブルを開きますか？|¿Abrir la mezcla que te han enviado?
You’ll leave this page.|Byddi di’n gadael y dudalen hon.|你将离开此页面。|このページを離れます。|Saldrás de esta página.
Open it|Agor|打开|開く|Abrir
Some saved progress couldn’t be read. Everything that could be read has been kept.|Doedd dim modd darllen rhywfaint o’r cynnydd a gadwyd. Cadwyd popeth y gellid ei ddarllen.|部分已保存的进度无法读取。能读取的内容均已保留。|保存データの一部を読み込めませんでした。読み込めた分はすべて残っています。|No se pudo leer parte del progreso guardado. Se ha conservado todo lo que se pudo leer.
If you go back, this level won’t count and today’s challenge ends.|Os ei di yn ôl, ni fydd y lefel hon yn cyfrif a bydd her heddiw’n gorffen.|如果返回，本关将不计入成绩，今天的挑战也会结束。|戻ると、この問題は記録されず、今日の挑戦も終了します。|Si vuelves, este nivel no contará y terminará el reto de hoy.
Finish this attempt?|Gorffen yr ymgais hon?|结束本次尝试？|この挑戦を終了しますか？|¿Terminar este intento?
Confirm finish|Cadarnhau’r canlyniad|确认完成|終了を確定|Confirmar resultado
If you go back, the time spent here counts.|Os ei di yn ôl, bydd yr amser yma’n cyfrif.|如果返回，这段时间也会计入用时。|戻ると、この画面での時間も加算されます。|Si vuelves, el tiempo que pases aquí también cuenta.
If you discard this attempt, you’ll lose its moves and time. Completed cubes are safe.|Os wyt ti’n rhoi’r gorau iddi, byddi di’n colli symudiadau ac amser yr ymgais hon. Bydd y ciwbiau gorffenedig yn ddiogel.|放弃后，本次尝试的步数和用时将丢失。已完成的魔方会保留。|中止すると今回の手数とタイムは失われます。完成したキューブは残ります。|Si abandonas, perderás los movimientos y el tiempo de este intento. Se conservarán los cubos completados.
Discard attempt|Rhoi’r gorau i’r ymgais|放弃本次尝试|今回の挑戦を中止|Abandonar intento
Not finished? Go back|Heb orffen? Dos yn ôl|还没完成？返回|まだ途中？戻る|¿No has terminado? Vuelve
If time runs out, today’s challenge ends.|Os daw’r amser i ben, bydd her heddiw’n gorffen.|时间用完，今天的挑战即结束。|時間切れになると、今日の挑戦は終了します。|Si se acaba el tiempo, termina el reto de hoy.
All five in the minimum moves!|Y pump yn y nifer lleiaf o symudiadau!|五关均以最少步数完成！|全5問を最少手数でクリア！|¡Los cinco con el mínimo de movimientos!
Finish on screen, with every level you solved in the fewest possible moves, to earn a crown. It’s named after the highest level you reach. Solve all five to earn gold. Solves on a real cube count towards your time and streak, but not a crown, because the game can’t count the turns.|Gorffen ar y sgrin, gyda phob lefel wedi’i datrys yn y nifer lleiaf o symudiadau, i ennill coron. Mae’n cael ei henwi ar ôl y lefel uchaf i ti ei chyrraedd. Datrysa bob un o’r pump i ennill aur. Mae datrys ar giwb go iawn yn cyfrif tuag at dy amser a dy gyfres, ond nid at goron, gan na all y gêm gyfrif y troadau.|在屏幕上以最少步数解出你完成的每一关，即可获得皇冠。皇冠以你达到的最高关卡命名，五关全部完成可获得金冠。使用实体魔方可计入用时和连续天数，但不能获得皇冠，因为游戏无法统计转动次数。|解いた問題をすべて画面上で最少手数でクリアすると、王冠がもらえます。王冠の名前は到達した最高レベルで決まり、全5問なら金の王冠です。実物のキューブでもタイムと連続日数は記録されますが、回転数を数えられないため王冠の対象外です。|Resuelve en pantalla, con el mínimo de movimientos, todos los niveles que completes y gana una corona. Lleva el nombre del nivel más alto que alcances. Con los cinco, es de oro. Con un cubo físico cuentan el tiempo y la racha, pero no la corona, porque el juego no puede contar los giros.
Tap any ? to solve a cube.|Tapia unrhyw ? i ddatrys ciwb.|点任意 ? 还原一个魔方。|「?」をタップしてキューブをそろえよう。|Toca cualquier ? para resolver un cubo.
Guess the picture|Dyfala’r llun|猜图片|絵を当てる|Adivina el dibujo
What’s the picture?|Beth yw’r llun?|这是什么图？|この絵は何？|¿Qué dibujo es?
Solve a cube first, then guess.|Datrysa giwb yn gyntaf, yna dyfala.|先还原一个魔方，再来猜。|まずキューブを1つそろえてから当てよう。|Primero resuelve un cubo y luego adivina.
A wrong guess adds 4. Go over the total and the picture is revealed with no score.|Mae dyfaliad anghywir yn ychwanegu 4. Os ei di dros y cyfanswm, caiff y llun ei ddatgelu heb sgôr.|猜错一次加4个。超过总数就会揭晓图片，没有成绩。|間違えると4個分増えるよ。合計を超えると絵が公開されて、記録は残らないよ。|Cada fallo suma 4. Si pasas del total, se revela el dibujo y no hay puntuación.
Cubes used|Ciwbiau a ddefnyddiwyd|已用魔方|使ったキューブの数|Cubos usados
Too many cubes!|Gormod o giwbiau!|用的魔方太多了！|キューブを使いすぎ！|¡Demasiados cubos!
No score this time.|Dim sgôr y tro hwn.|这次没有成绩。|今回は記録なし。|Esta vez no hay puntuación.
Not that one. 4 cubes added. Try again.|Nid hwnnw. Ychwanegwyd 4 ciwb. Rho gynnig arall.|不是这个，加4个魔方。再试试。|ちがうよ。4個分追加。もう一度！|Ese no es. Se suman 4 cubos. Inténtalo otra vez.
You got it!|Cywir!|猜对了！|正解！|¡Has acertado!
Mystery solved!|Dirgelwch wedi’i ddatrys!|谜题解开了！|謎が解けた！|¡Misterio resuelto!
The picture was|Y llun oedd|图片是|絵の正体は|El dibujo era
Cubes needed|Ciwbiau oedd eu hangen|所用魔方|使ったキューブ|Cubos necesarios
Keep building|Dal ati i adeiladu|继续拼|続けて作る|Seguir construyendo
Sound effects|Effeithiau sain|音效|効果音|Efectos de sonido
Vibration|Dirgryniad|振动|振動|Vibración
Cube controls|Rheolyddion y ciwb|魔方操作|キューブの操作|Controles del cubo
Controls|Rheolyddion|操作方式|操作方法|Controles
Buttons + swipe|Botymau + llithro|按钮和滑动|ボタン＋スワイプ|Botones + deslizar
Swipe|Llithro|滑动|スワイプ|Deslizar
Swipe or drag with the mouse in either mode.|Llithra dy fys neu lusga gyda’r llygoden yn y ddau fodd.|两种模式下均可滑动或用鼠标拖动。|どちらでも指でスワイプ、またはマウスでドラッグできます。|En ambos modos puedes deslizar con el dedo o arrastrar con el ratón.
Keyboard|Bysellfwrdd|键盘|キーボード|Teclado
Press a letter to turn. Hold Shift to reverse.|Pwysa lythyren i droi. Dal Shift i droi’r ffordd arall.|按字母键转动，按住 Shift 反向转动。|文字キーで回転。Shift を押しながら逆回転。|Pulsa una letra para girar. Mantén Mayús para invertir el giro.
Cube view|Golwg y ciwb|魔方视图|キューブ表示|Vista del cubo
Done|Wedi gorffen|完成|完了|Listo
Reset|Ailosod|重置|リセット|Reiniciar
Rotate the cube|Troi’r ciwb|旋转整个魔方|キューブ全体を回す|Girar el cubo
Middle layer|Haen ganol|中层|中層|Capa central
Middle layers count as two moves. M = Lw L′, E = Dw D′, S = Fw F′. A w means turn two layers together.|Mae tro haen ganol yn cyfrif fel dau dro. M = Lw L′, E = Dw D′, S = Fw F′. Mae w yn golygu troi dwy haen gyda’i gilydd.|中层算两步。M = Lw L′，E = Dw D′，S = Fw F′。w 表示同时转动两层。|中層は2手。M = Lw L′、E = Dw D′、S = Fw F′。w は2層を一緒に回す印です。|La capa central cuenta como dos giros. M = Lw L′, E = Dw D′, S = Fw F′. La w indica dos capas juntas.
Home view|Golwg wreiddiol|初始视角|視点を戻す|Vista inicial
Hidden faces|Wynebau cudd|隐藏面|裏側の面|Caras ocultas
Match any face at any angle. Drag the background to look around.|Cyfateba unrhyw wyneb ar unrhyw ongl. Llusga’r cefndir i edrych o gwmpas.|任一面匹配即可，方向不限。拖动背景旋转视角。|どの面でも向きは自由。背景をドラッグして見回そう。|Usa cualquier cara en cualquier orientación. Arrastra el fondo para mirar alrededor.
Match the target on any face. Rotating the whole cube is free. The clock stops as soon as all nine squares match.|Cyfateba’r patrwm ar unrhyw wyneb. Nid yw troi’r ciwb cyfan yn cyfrif. Mae’r cloc yn stopio pan fydd y naw sgwâr yn cyfateb.|在任意一面拼出目标。旋转整个魔方不计步。九格全部匹配时计时停止。|どの面でも見本と同じ模様にしよう。全体の回転は0手。9マスが合うと時計が止まります。|Copia el modelo en cualquier cara. Girar el cubo entero no cuenta. El reloj se para cuando coinciden las nueve casillas.
Using a real cube? Tap the tick when you finish. Only on-screen moves are counted.|Yn defnyddio ciwb go iawn? Tapia’r tic ar ôl gorffen. Dim ond troadau ar y sgrin sy’n cyfrif.|用实体魔方时，完成后点勾。只统计屏幕上的转动步数。|実物のキューブを使うときは完成したらチェックをタップ。画面上の操作だけを数えます。|¿Usas un cubo real? Pulsa la marca al terminar. Solo se cuentan los giros en pantalla.
Choose a face in Others, then tap the stopwatch below the canvas. The timer starts after three seconds. Reset restarts the timer.|Dewisa wyneb yn Eraill, yna tapia’r stopwats o dan y cynfas. Mae’r amserydd yn dechrau ar ôl tair eiliad. Mae Ailosod yn ailgychwyn yr amserydd.|在“其他”中选择图案，再点画布下方的秒表。三秒后开始计时。重置会重新计时。|「ほかの絵」で面を選び、キャンバスの下のストップウォッチをタップしよう。3秒後に計測が始まります。リセットすると計測もやり直しになります。|Elige una cara en Otros y toca el cronómetro debajo del lienzo. La cuenta empieza tras tres segundos. Al reiniciar, el cronómetro vuelve a cero.
Choose a level to start the clock straight away. Reset clears the cube but the clock keeps running. Pause hides both faces.|Dewisa lefel i ddechrau’r cloc ar unwaith. Mae ailosod yn clirio’r ciwb ond mae’r cloc yn dal i redeg. Mae oedi’n cuddio’r ddau wyneb.|选好难度后立即开始计时。重置魔方时计时继续。暂停时两个图案都会隐藏。|レベルを選ぶとすぐに計測が始まります。キューブをリセットしても時計は進みます。一時停止すると両方の面が隠れます。|Elige un nivel y el reloj empezará al instante. Al reiniciar el cubo, el reloj sigue en marcha. La pausa oculta ambas caras.
Draw a face. Tap the selected colour again, then tap the face to solve it.|Llunia batrwm. Tapia’r lliw eto, yna tapia’r wyneb i ddatrys.|画好后再次点选中的颜色，再点魔方面开始挑战。|色をもう一度押し、面をタップして挑戦しよう。|Dibuja, toca de nuevo el color seleccionado y pulsa la cara para resolverla.
Only your first time at each level counts towards the daily total. You can practise as often as you like.|Dim ond dy amser cyntaf ar bob lefel sy’n cyfrif tuag at gyfanswm y dydd. Gelli di ymarfer faint fynni di.|每天每关只有第一次的用时计入总成绩。之后可无限练习。|各レベルの初回タイムだけがその日の合計に入ります。その後は何度でも練習できます。|Solo el primer tiempo de cada nivel cuenta para el total del día. Puedes practicar todas las veces que quieras.
Animated solution|Datrysiad wedi’i animeiddio|动画解法|解き方のアニメーション|Solución animada
Watch the solution|Gwylia’r ateb|观看解法|解き方を見る|Ver la solución
Start solved. Follow the arrows. Whole cube rotations x, y and z cost zero moves.|Dechreua gyda chiwb wedi’i ddatrys. Dilyna’r saethau. Nid yw troi’r ciwb cyfan (x, y, z) yn cyfrif.|从还原状态开始，跟随箭头。整体旋转 x、y、z 不计步。|完成状態から矢印に従おう。全体の回転 x、y、z は0手です。|Empieza con el cubo resuelto y sigue las flechas. Las rotaciones x, y, z del cubo entero no cuentan.
No moves needed. Hold the solved cube as shown.|Dim angen troi. Dalia’r ciwb wedi’i ddatrys fel y dangosir.|无需转动。按图示拿好已还原的魔方。|回す必要はありません。図のように持とう。|No hace falta girar. Sujeta el cubo resuelto como se muestra.
Previous turn|Tro blaenorol|上一步|前の手|Giro anterior
Next turn|Tro nesaf|下一步|次の手|Siguiente giro
Play|Chwarae|播放|再生|Reproducir
Replay|Chwarae eto|重播|もう一度|Repetir
Restart|Ailddechrau|从头开始|最初から|Reiniciar
Slow|Araf|慢速|ゆっくり|Lento
Normal|Arferol|正常|ふつう|Normal
Step by step|Cam wrth gam|逐步|1手ずつ|Paso a paso
Speed|Cyflymder|速度|速さ|Velocidad
Again|Eto|再看一次|もう一度見る|Otra vez
Hold your cube like this, then tap Next turn.|Dal dy giwb fel hyn, yna tapia Tro nesaf.|像这样拿好魔方，然后点“下一步”。|このように持って「次の手」をタップ。|Sujeta el cubo así y toca Siguiente giro.
Do the same on your cube, then tap Next turn.|Gwna yr un peth ar dy giwb, yna tapia Tro nesaf.|在你的魔方上照做，然后点“下一步”。|自分のキューブでも同じように回して「次の手」をタップ。|Haz lo mismo en tu cubo y toca Siguiente giro.
Solved!|Wedi’i ddatrys!|复原了！|完成！|¡Resuelto!
Solve a real cube|Datrys ciwb go iawn|复原真实魔方|本物のキューブを解く|Resolver un cubo real
Home|Hafan|首页|ホーム|Inicio
Scramble|Cymysgu|打乱|くずす|Mezclar
Solve|Datrys|复原|そろえる|Resolver
Turn a solved cube into a pattern.|Tro giwb wedi’i ddatrys yn batrwm.|把复原的魔方转成图案。|そろったキューブで模様を作ろう。|Convierte un cubo resuelto en un dibujo.
Put a mixed-up cube right.|Rho drefn ar giwb cymysg.|把打乱的魔方复原。|くずれたキューブをそろえよう。|Arregla un cubo mezclado.
Pictures|Lluniau|拼图画|絵|Imágenes
Daily|Dyddiol|每日|毎日|Diario
One Face|Un Wyneb|单面|1面|Una cara
Mosaic|Mosaig|马赛克|モザイク|Mosaico
Learn|Dysgu|学习|学ぶ|Aprender
Daisy|Llygad y dydd|小花|デイジー|Margarita
White cross|Croes wen|白色十字|白クロス|Cruz blanca
Match the edges|Cyfateb yr ymylon|对齐棱块|エッジを合わせる|Empareja las aristas
Corners home|Corneli adref|角块归位|コーナーを戻す|Esquinas a casa
Twist the corners|Troi’r corneli|翻转角块|コーナーをひねる|Gira las esquinas
Yellow cross|Croes felen|黄色十字|黄クロス|Cruz amarilla
My Cube|Fy Nghiwb|我的魔方|自分のキューブ|Mi cubo
Scan, solve or race|Sganio, datrys neu rasio|扫描、复原或比赛|スキャン・解く・対戦|Escanea, resuelve, compite
Pictures to build|Lluniau i’w creu|拼出图片|絵を作ろう|Imágenes para crear
Turn a cube to match the pattern.|Tro giwb i gyfateb i’r patrwm.|转动魔方拼出图案。|模様に合わせてキューブを回そう。|Gira un cubo hasta copiar el patrón.
Build a picture, one cube at a time.|Creu llun, un ciwb ar y tro.|一个一个魔方拼出图片。|キューブ1個ずつで絵を作ろう。|Crea una imagen, cubo a cubo.
Play next|Chwarae’r nesaf|玩下一个|次をプレイ|Jugar el siguiente
Make your own face|Creu dy wyneb dy hun|设计自己的一面|自分の面を作る|Crea tu propia cara
Carry on|Dal ati|继续拼|続きから|Seguir
Next lesson|Gwers nesaf|下一课|次のレッスン|Siguiente lección
Choose a picture|Dewis llun|选择图片|絵を選ぶ|Elige una imagen
Save your picture|Cadw dy lun|保存你的图片|絵を保存|Guarda tu imagen
You’ll find it in My Designs.|Bydd yn Fy Nyluniadau.|你可以在“我的设计”中找到它。|「マイデザイン」で見つかるよ。|La encontrarás en Mis diseños.
Saved|Wedi’i gadw|已保存|保存済み|Guardado
Your picture|Dy lun di|你的图片|きみの絵|Tu imagen
Draw your own|Llunia un dy hun|自己画|自分で描く|Dibuja el tuyo
My real cube|Fy nghiwb go iawn|我的真实魔方|本物のキューブ|Mi cubo real
Par Five Solve|Par Five Datrys|Par Five 还原|Par Five 解く|Par Five Resolver
Watch both cubes again|Gwylia’r ddau giwb eto|再看一次两个魔方|もう一度2つのキューブを見る|Ver otra vez los dos cubos
Play Par Five Scramble or Par Five Solve each day to keep your streak.|Chwaraea Par Five Cymysgu neu Par Five Datrys bob dydd i gadw dy gyfres.|每天玩“Par Five 打乱”或“Par Five 还原”，就能保持连续记录。|「Par Five 混ぜる」か「Par Five 解く」を毎日遊ぶと、連続記録が続くよ。|Juega cada día a Par Five Mezcla o a Par Five Resolver para mantener tu racha.
Step by step help|Help gam wrth gam|一步步教你|1手ずつ案内|Ayuda paso a paso
Solve it in {n}|Datrysa fe mewn {n}|{n}步复原|{n}手でそろえよう|Resuelve en {n}
Give me a clue|Rho gliw i mi|给点提示|ヒント|Dame una pista
{n} to go|{n} i fynd|还差{n}步|あと{n}手|Faltan {n}
More than 6 to go. Try Undo or Reset.|Mwy na 6 i fynd. Rho gynnig ar Ddadwneud neu Ailosod.|还差6步以上，试试撤销或重置。|あと7手以上。元に戻すかリセットしよう。|Faltan más de 6. Prueba Deshacer o Reiniciar.
Fewest possible: {n}|Lleiaf posibl: {n}|最少：{n}步|最少：{n}手|Mínimo posible: {n}
Fewest moves wins a crown|Y nifer lleiaf o droadau sy’n ennill coron|步数最少可得皇冠|最少手数で王冠|Con el mínimo de giros ganas una corona
Fewest moves!|Lleiaf o droadau!|最少步数！|最少手数！|¡Mínimo de giros!
You used a clue|Defnyddiaist ti gliw|用过提示|ヒントを使ったよ|Usaste una pista
All five solved!|Y pump wedi’u datrys!|五个全部复原！|5個すべて完成！|¡Los cinco resueltos!
Back to Par Five Solve|Yn ôl i Par Five Datrys|返回Par Five 还原|Par Five 解くに戻る|Volver a Par Five Resolver
Each cube is 1 to 5 moves from solved. Use as many as you like, but the fewest earns a crown. A half turn counts as one. There’s no clock, and Undo counts as a move.|Mae pob ciwb rhwng 1 a 5 tro o gael ei ddatrys. Defnyddia faint bynnag a fynni, ond y nifer lleiaf sy’n ennill coron. Mae hanner tro yn cyfrif fel un. Does dim cloc, ac mae Dadwneud yn cyfrif fel tro.|每个魔方离复原只差1到5步。转多少步都行，但用最少步数才能得皇冠。转180°算一步。不计时，撤销也算一步。|どのキューブも1〜5手でそろうよ。何手かけてもいいけれど、最少手数なら王冠がもらえる。180°回しても1手。時間制限はなく、元に戻すのも1手。|Cada cubo está a entre 1 y 5 giros de resolverse. Usa los que quieras, pero con el mínimo ganas una corona. Medio giro cuenta como uno. No hay reloj y deshacer cuenta como movimiento.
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
New|Newydd|新|NEW|Nuevo
See what else you can play|Gweld beth arall gei di chwarae|看看还能玩什么|ほかのゲームも見てみよう|Mira a qué más puedes jugar
Build it bigger|Adeilada fo’n fwy|拼个更大的|もっと大きく作る|Hazlo más grande
Improve a cube|Gwella dy sgôr ar giwb|挑战单个魔方|キューブに再挑戦|Mejorar un cubo
Tap a cube in the picture to retry it.|Tapia giwb yn y llun i roi cynnig arall arno.|点图中的魔方重试。|絵の中のキューブをタップして再挑戦。|Toca un cubo de la imagen para volver a intentarlo.
New score!|Sgôr newydd!|新成绩！|記録更新！|¡Nueva puntuación!
Previous score kept|Cadwyd y sgôr flaenorol|已保留原成绩|前の記録を保持しました|Se mantiene la puntuación anterior
Previous score|Sgôr flaenorol|原成绩|前の記録|Puntuación anterior
Which score should count?|Pa sgôr ddylai gyfrif?|保留哪个成绩？|どちらの記録を使う？|¿Qué puntuación quieres conservar?
Keep previous|Cadw’r sgôr flaenorol|保留原成绩|前の記録を残す|Conservar la anterior
Use this solve|Defnyddio’r cynnig hwn|使用本次成绩|今回の記録を使う|Usar este intento
Retry this cube|Rhoi cynnig arall ar y ciwb hwn|重试此魔方|このキューブに再挑戦|Reintentar este cubo
This cube needs no moves.|Does dim angen troi’r ciwb hwn.|此魔方无需转动。|このキューブは回す必要がありません。|Este cubo no necesita giros.
Congratulations!|Llongyfarchiadau!|恭喜你！|おめでとう！|¡Enhorabuena!
Solve method not recorded|Dull datrys heb ei gofnodi|未记录解题方式|解き方の記録なし|Método sin registrar
Solution use not recorded|Defnydd o’r ateb heb ei gofnodi|未记录是否查看解法|手順を見たか不明|Consulta de solución sin registrar
Solved on screen|Wedi datrys ar y sgrin|全部在屏幕上完成|すべて画面で完成|Resuelto en pantalla
Solved with a physical cube|Wedi datrys gyda chiwb go iawn|全部用实体魔方完成|すべて実物のキューブで完成|Resuelto con cubo físico
Screen and physical cube|Ar y sgrin a gyda chiwb go iawn|屏幕和实体魔方|画面と実物のキューブ|Pantalla y cubo físico
No moves needed|Dim angen troi|无需转动|回転は不要です|Sin giros
No solution viewed|Heb weld yr ateb|未查看解法|手順を見ずに完成|Sin consultar la solución
Moves not recorded|Troadau heb eu cofnodi|未记录步数|手数の記録なし|Giros sin registrar
Picture complete!|Llun wedi’i gwblhau!|拼图完成！|絵が完成！|¡Imagen completada!
On-screen turns only|Troadau ar y sgrin yn unig|仅统计屏幕上的步数|画面上の手数のみ|Solo giros en pantalla
Solution viewed|Wedi gweld yr ateb|已查看解法|手順を確認済み|Solución consultada
Back to picture|Yn ôl i’r llun|返回拼图|絵に戻る|Volver a la imagen
Time includes watching the solution. Only completed cubes count.|Mae’r amser yn cynnwys gwylio’r ateb. Dim ond ciwbiau wedi’u cwblhau sy’n cyfrif.|时间包括观看解法的时间。只统计已完成的魔方。|手順を見る時間も含みます。完成したキューブだけを合計します。|El tiempo incluye ver la solución. Solo cuentan los cubos completados.
1 Cube|1 Ciwb|1 个魔方|1個|1 cubo
Reset cube and timer|Ailosod y ciwb a’r amserydd|重置魔方和计时器|キューブとタイマーをリセット|Reiniciar cubo y cronómetro
Reset cube|Ailosod y ciwb|重置魔方|キューブをリセット|Reiniciar cubo
Matched on my cube|Wedi llwyddo ar fy nghiwb|我用实体魔方拼好了|実物のキューブで完成|Lo hice con mi cubo
Try my design|Rhoi cynnig ar fy nyluniad|挑战我的设计|自分のデザインに挑戦|Probar mi diseño
Edit design|Golygu’r dyluniad|编辑设计|デザインを編集|Editar diseño
Start practice timer|Dechrau amserydd ymarfer|开始练习计时|練習タイマーを開始|Iniciar cronómetro de práctica
Hide targets and start the timer after 3 seconds.|Cuddio’r patrymau a dechrau amseru ar ôl 3 eiliad.|隐藏目标，倒计时3秒后开始计时。|見本を隠し、3秒後に計測開始。|Oculta los objetivos e inicia el cronómetro tras 3 segundos.
Match the face|Copïa’r wyneb|拼出图案|見本に合わせる|Copia la cara
All faces|Pob wyneb|全部图案|すべての面|Todas las caras
2 colours|2 liw|2 色|2色|2 colores
3 colours|3 lliw|3 色|3色|3 colores
4 colours|4 lliw|4 色|4色|4 colores
5 colours|5 lliw|5 色|5色|5 colores
6 colours|6 lliw|6 色|6色|6 colores
Choose random|Dewis ar hap|随机选择|ランダムに選ぶ|Elegir al azar
Fewest moves|Lleiaf o symudiadau|最少步数|最少手数|Menos giros
Daily challenge|Her ddyddiol|每日挑战|今日のチャレンジ|Reto diario
Free play|Chwarae rhydd|自由创作|自由に遊ぶ|Juego libre
Start solved. Green in front, white on top, red on the right. Match any face in any orientation.|Dechreua gyda chiwb wedi’i ddatrys. Gwyrdd yn y blaen, gwyn ar y top a choch ar y dde. Gall y patrwm fod ar unrhyw wyneb ac ar unrhyw ongl.|从还原状态开始。绿前、白上、红右。任一面匹配即可，方向不限。|緑が前、白が上、赤が右の完成状態から始めよう。どの面でも向きは自由。|Empieza con el cubo resuelto. Verde delante, blanco arriba y rojo a la derecha. Vale cualquier cara y orientación.
Minimum turns|Lleiafswm troadau|最少转动次数|最少手数|Giros mínimos
Swipe any row or column.|Llithra unrhyw res neu golofn.|滑动任意一行或一列。|どの行や列でもスワイプできます。|Desliza cualquier fila o columna.
Target face|Nod|目标|見本|Objetivo
Your cube|Dy giwb|你的魔方|自分のキューブ|Tu cubo
This also controls sharing cube results and moves.|Mae hyn hefyd yn rheoli rhannu canlyniadau a symudiadau’r ciwb.|此设置也控制成绩和转动步骤的分享。|結果と手順の共有もここで管理します。|También controla el uso compartido de resultados y giros.
Par Five Scramble|Par Five Cymysgu|Par Five 打乱|Par Five 混ぜる|Par Five Mezcla
Tap a level to start the clock.|Tapia lefel i ddechrau’r cloc.|点选难度开始计时。|レベルを選ぶと計測が始まります。|Toca un nivel para iniciar el reloj.
Official total|Cyfanswm swyddogol|正式总用时|公式合計タイム|Tiempo total oficial
Official time|Amser swyddogol|正式用时|公式タイム|Tiempo oficial
Official attempt|Cynnig swyddogol|正式挑战|公式チャレンジ|Intento oficial
Practise|Ymarfer|练习|練習|Practicar
One official attempt per level. Tap a tick to see your result or practise.|Un cynnig swyddogol ar bob lefel. Tapia dic i weld dy ganlyniad neu i ymarfer.|每关一次正式挑战。点对勾查看成绩或练习。|各レベルで公式挑戦は1回。チェックをタップして結果を見るか練習しよう。|Un intento oficial por nivel. Toca la marca para ver tu resultado o practicar.
Back to Par Five Scramble|Yn ôl i Par Five Cymysgu|返回Par Five 打乱|Par Five 混ぜるに戻る|Volver a Par Five Mezcla
Your progress is saved. Resume later today.|Mae dy gynnydd wedi’i gadw. Gelli di barhau yn nes ymlaen heddiw.|进度已保存，今天稍后可以继续。|進行状況を保存しました。今日中に再開できます。|Tu progreso se ha guardado. Puedes continuar hoy más tarde.
Paused|Wedi oedi|已暂停|一時停止中|En pausa
Start with a solved cube. Match the front centre to the target centre.|Dechreua gyda chiwb wedi’i ddatrys. Rho liw canol y targed yn y canol ar y blaen.|从复原的魔方开始，让正面的中心色与目标中心色一致。|完成したキューブの正面の中心色をお手本の中心色に合わせます。|Empieza con el cubo resuelto. Coloca delante el centro del mismo color que el del objetivo.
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
Opposite turns cancel. R R counts as R2, R R R counts as three moves and four identical turns cancel. Undo reverses your last tap or swipe.|Mae troadau croes yn canslo. Mae R R yn cyfrif fel R2, mae R R R yn cyfrif fel tri thro ac mae pedwar tro unfath yn canslo. Mae Dadwneud yn gwrthdroi’r tap neu’r llithriad olaf.|反向转动相互抵消。R R 算 R2，R R R 算三步，连续四次相同转动抵消。撤销会退回最后一次点击或滑动。|逆向きの回転は相殺されます。R R は R2、R R R は3手、同じ回転4回は0手です。元に戻すと最後のタップかスワイプを取り消します。|Los giros opuestos se anulan. R R cuenta como R2, R R R son tres giros y cuatro giros iguales se anulan. Deshacer revierte el último toque o deslizamiento.
Your solution|Dy ateb di|你的解法|あなたの手順|Tu solución
Your time|Dy amser di|你的用时|あなたのタイム|Tu tiempo
Share your result with your time and on-screen moves. Daily practice results stay private.|Rhanna dy ganlyniad gyda dy amser a dy symudiadau ar y sgrin. Mae canlyniadau ymarfer Par Five Cymysgu yn aros yn breifat.|分享成绩时会包含用时和屏幕上的转动步骤。每日练习成绩不分享。|タイムと画面上の手順を含む結果を共有できます。毎日の練習結果は共有できません。|Comparte tu resultado con el tiempo y los giros en pantalla. Los resultados de práctica del reto diario son privados.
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
Save my solution|Cadw fy ateb|保存我的解法|自分の解法を保存|Guardar mi solución
Save my moves so far|Cadw fy nhroadau hyd yma|保存目前的步骤|ここまでの手順を保存|Guardar mis giros hasta ahora
Saved in My Scrambles|Wedi’i gadw yn Fy mhosau|已保存到“我的打乱”|スクランブルに保存しました|Guardado en Mis mezclas
This replaces the {n}-move solution you saved before.|Bydd hyn yn disodli’r ateb {n} tro a gadwaist o’r blaen.|这会替换你之前保存的 {n} 步解法。|前に保存した {n} 手の解法と置き換わります。|Reemplaza la solución de {n} movimientos que guardaste antes.
Couldn’t save. This device may be out of space.|Methu cadw. Efallai nad oes lle ar y ddyfais hon.|无法保存。设备空间可能不足。|保存できません。容量が足りないかもしれません。|No se pudo guardar. Puede que no quede espacio.
Try again|Rho gynnig arall|再试一次|もう一度|Reintentar
My Scrambles|Fy mhosau|我的打乱|スクランブル|Mis mezclas
Choose a colour, then tap a square.|Dewisa liw, yna tapia sgwâr.|选择颜色，再点方格。|色を選んでマスをタップ。|Elige un color y toca una casilla.
Practice only|Ymarfer yn unig|仅练习|練習のみ|Solo práctica
Matched!|Llwyddiant!|成功！|できた！|¡Conseguido!
Clear records|Clirio cofnodion|清除记录|記録を消す|Borrar marcas
Clear records?|Clirio cofnodion?|清除记录吗？|記録を消しますか？|¿Borrar marcas?
End attempt?|Gorffen yr ymgais?|结束挑战？|終了しますか？|¿Terminar el intento?
Timed attempts|Cynigion wedi’u hamseru|计时次数|計測回数|Intentos cronometrados
Today|Heddiw|今天|今日|Hoy
Challenges completed|Wedi cwblhau|已完成|クリア済み|Completado
Paint|Peintio|涂色|ぬる|Pintar
Supreme|Penigamp|巅峰|最上級|Supremo
day|diwrnod|天|日|día
days|diwrnod|天|日|días
Start a streak|Dechrau cyfres|开始连续挑战|連続記録に挑戦|Inicia una racha
Play to solve cubes. Paint to change the picture.|Chwarae i ddatrys ciwbiau. Peintio i newid y llun.|选择“游玩”解魔方，选择“涂色”修改图案。|プレイでキューブを解こう。ぬるで絵を変えよう。|Elige Jugar para resolver cubos o Pintar para cambiar el dibujo.
Level|Lefel|等级|レベル|Nivel
Streaks|Cyfresi|连续记录|連続記録|Rachas
Each level has its own streak. Solve it daily to keep it going.|Mae gan bob lefel ei chyfres ei hun. Datrysa hi bob dydd i gadw’r gyfres.|每关单独记录连续天数，每天完成才能保持。|各レベルに連続記録があります。毎日クリアして続けよう。|Cada nivel tiene su propia racha. Resuélvelo cada día para mantenerla.
Yesterday|Ddoe|昨天|昨日|Ayer
Streak|Cyfres|连续天数|連続日数|Racha
Best|Gorau|最佳|ベスト|Récord
Play today’s challenge|Chwarae her heddiw|开始今日挑战|今日のチャレンジに挑戦|Jugar al reto de hoy
How far can you get today?|Pa mor bell ei di heddiw?|今天能闯到第几关？|今日はどこまで進めるかな？|¿Hasta dónde llegarás hoy?
5 min per level · 10 min total|5 munud y lefel · 10 munud i gyd|每关5分钟 · 共10分钟|各問5分・合計10分|5 min por nivel · 10 min en total
Choose a colour, then tap or drag to paint.|Dewisa liw, yna tapia neu lusga i beintio.|选一种颜色，点按或拖动涂色。|色を選び、タップかドラッグでぬろう。|Elige un color y toca o arrastra para pintar.
Tap any cube to start solving.|Tapia unrhyw giwb i ddechrau datrys.|点按任意魔方开始解题。|キューブをタップして始めよう。|Toca un cubo para empezar a resolverlo.
Tap the face to start solving.|Tapia’r wyneb i ddechrau datrys.|点按这个面开始解题。|面をタップして始めよう。|Toca la cara para empezar a resolverla.
Resume|Parhau|继续|再開|Continuar
Finish for today|Gorffen am heddiw|结束今天的挑战|今日はここまで|Terminar por hoy
Finish for today?|Gorffen am heddiw?|结束今天的挑战吗？|今日はここまでにしますか？|¿Terminar por hoy?
Continue|Parhau|继续|続ける|Continuar
Total left|Ar ôl i gyd|总剩余时间|合計残り時間|Total restante
Time left|Amser ar ôl|剩余时间|残り時間|Tiempo restante
Time to practise!|Amser ymarfer!|可以练习啦！|練習しよう！|¡A practicar!
Time’s up!|Mae’r amser ar ben!|时间到！|時間切れ！|¡Se acabó el tiempo!
Your score will be saved. You can still practise all five levels.|Bydd dy sgôr yn cael ei chadw. Cei ymarfer pob un o’r pum lefel o hyd.|成绩将保存，你仍然可以练习全部五关。|記録は保存され、全5問を練習できます。|Se guardará tu puntuación. Podrás practicar los cinco niveles.
Solve in order. You have 5 minutes per level and 10 minutes in total. Reset keeps the clock running. Breaks between levels are free.|Datrysa bob lefel yn ei thro. Mae gen ti 5 munud i bob lefel a 10 munud i gyd. Mae’r cloc yn dal i fynd wrth ailosod. Nid yw seibiannau rhwng lefelau’n cyfrif.|按顺序挑战。每关最多5分钟，总共10分钟。重置不停表，关卡之间不计时。|順番に挑戦します。各問5分、合計10分まで。リセットしても時計は進み、次の問題に進むまでは止まります。|Resuelve en orden. Tienes 5 minutos por nivel y 10 en total. Reiniciar no para el reloj. Las pausas entre niveles no cuentan.
Only solved levels count. Finish for today to unlock all solutions and unlimited untimed practice. Practice results stay private.|Dim ond lefelau wedi’u datrys sy’n cyfrif. Gorffen am heddiw i weld yr atebion ac ymarfer heb derfyn amser. Mae canlyniadau ymarfer yn breifat.|只计算已完成的关卡。结束当天挑战后可查看所有解法并无限次自由练习。练习不计时，成绩不可分享。|クリアした問題だけが記録に残ります。今日の挑戦を終えると全解法が見られ、時間制限なしで何度でも練習できます。練習結果は共有できません。|Solo cuentan los niveles resueltos. Al terminar por hoy podrás ver todas las soluciones y practicar sin límite de tiempo. Los resultados de práctica son privados.
`.trim().split('\n').map(s=>s.split('|'));
for(const [key,...values] of strings)[welsh,dictionaries['zh-Hans'],dictionaries.ja,dictionaries.es].forEach((d,i)=>d[key]??=values[i]);
translateNode($('soloLaunch'));
const refreshTip=()=>{
 if(!inkEnabled){
  const tip=tr('Tap any cube to start solving.');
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
const starterFace=bank[1][0]; // Red top row on green, one U turn.
const key='studio3.single.v1',empty=()=>({records:{},drawing:starterFace});
// Par Five Solve results by day, one per cube: null, or {m: moves, h: help}. Help is 0 for none, 1 for a clue and 2 if the solution was shown.
function cleanSolves(raw){
 const out={};
 if(!raw||typeof raw!=='object'||Array.isArray(raw))return out;
 // Keeps 366 days that hold a result, nearest to today first, so neither empty days nor a wrong clock can push out real ones.
 const now=Date.now()/86400000;let kept=0;
 for(const day of Object.keys(raw).filter(d=>/^[1-9]\d{3,6}$/.test(d)&&Array.isArray(raw[d])).sort((a,b)=>Math.abs(a-now)-Math.abs(b-now))){
  if(kept===366)break;
  const row=Array.from({length:5},(_,i)=>{const v=raw[day][i];return v&&[0,1,2].includes(v.h)&&Number.isSafeInteger(v.m)&&(v.h===2?v.m===0:v.m>i&&v.m<=4096)?{m:v.m,h:v.h}:null});
  if(row.some(Boolean)){out[day]=row;kept++}
 }
 return out
}
// The better of two results stands, so tabs and backups can be combined in any order.
function mergeSolves(from){
 const all=data.solves??={};
 for(const [day,row] of Object.entries(cleanSolves(from))){
  const mine=all[day]??=Array(5).fill(null);
  row.forEach((v,i)=>{const old=mine[i];if(v&&(!old||v.h<old.h||v.h===old.h&&v.m<old.m))mine[i]=v})
 }
 data.solves=cleanSolves(all)
}
// The most help ever used on each cube, whatever its result: 0, 1 or 2 as above. It only goes up, so a crown can't follow a clue
// in another tab, after a reload or from a backup. A result earned before the help was used still stands.
function cleanHelp(raw){
 const out={};
 if(!raw||typeof raw!=='object'||Array.isArray(raw))return out;
 const now=Date.now()/86400000;
 for(const day of Object.keys(raw).filter(d=>/^[1-9]\d{3,6}$/.test(d)&&Array.isArray(raw[d])&&raw[d].some(v=>v===1||v===2)).sort((a,b)=>Math.abs(a-now)-Math.abs(b-now)).slice(0,366))
  out[day]=Array.from({length:5},(_,i)=>[1,2].includes(raw[day][i])?raw[day][i]:0);
 return out
}
function mergeHelp(from){
 const all=data.solveHelp??={};
 for(const [day,row] of Object.entries(cleanHelp(from)))all[day]=row.map((v,i)=>Math.max(v,all[day]?.[i]||0));
 data.solveHelp=cleanHelp(all)
}
function syncSolves(){try{const saved=JSON.parse(localStorage.getItem(key));mergeSolves(saved.solves);mergeHelp(saved.solveHelp);if(saved.learn||data.learn)data.learn=CubeLearn.merge(data.learn,saved.learn)}catch{}}
function validate(data){
 if(data?.centreDays!=null&&(typeof data.centreDays!=='object'||Array.isArray(data.centreDays)||Object.entries(data.centreDays).some(([day,v])=>!/^\d{4,7}$/.test(day)||v!==true)))throw Error();
 if(!data||!data.records||Array.isArray(data.records)||typeof data.records!=='object'||!/^[ROWYGB]{9}$/.test(data.drawing)||typeof data.drawing!=='string')throw Error();
 if(data.dailyEnd&&(!Number.isSafeInteger(data.dailyEnd.day)||!['finish','timeout'].includes(data.dailyEnd.reason)))throw Error();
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
 if(data.dailyLog!==undefined){
  const safe={};
  for(const d of Object.keys(data.official||{})){
   const day=data.dailyLog?.[d];if(!Array.isArray(day))continue;
   safe[d]=data.official[d].map((ms,i)=>{
    const entry=day[i];
    if(!ms||typeof ms!=='number'||entry?.ms!==ms)return null;
    const moves=entry.physical===true?null:savedMoves(entry);
    if(moves&&!moves.length)return null;
    return {ms,moves,physical:entry.physical===true,help:entry.help===true,...(typeof entry.id==='string'&&entry.id.length<=80?{id:entry.id}:{})}
   })
  }
  data.dailyLog=safe
 }
 if(data.solves!==undefined)data.solves=cleanSolves(data.solves);
 if(data.solveHelp!==undefined)data.solveHelp=cleanHelp(data.solveHelp);
 if(data.learn!==undefined)data.learn=CubeLearn.clean(data.learn);
 if(data.daily!==undefined){
  if(!data.daily||typeof data.daily!=='object'||Array.isArray(data.daily)||Object.keys(data.daily).length>366)throw Error();
  for(const [day,times] of Object.entries(data.daily)){
   if(!/^[1-9]\d{3,6}$/.test(day)||!Array.isArray(times)||times.length!==5||times.some(t=>!Number.isSafeInteger(t)||t<0||t%10!==0||t>864000000))throw Error()
  }
 }
 for(const [i,r] of Object.entries(data.records)){
  if(!/^(0|[1-9]\d{0,2})$/.test(i)||+i>=bank.length||!r||typeof r!=='object'||Array.isArray(r))throw Error();
  for(const [k,v] of Object.entries(r))if(!['ms','moves'].includes(k)||!Number.isSafeInteger(v)||v<(k==='moves'?moveScore(bank[i][1]):1))throw Error()
 }
 return data
}
// Rebuild a damaged save one value at a time, so a bad value loses only itself.
function salvage(raw){
 const out=empty(),plain=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};
 const add=(name,value)=>{try{validate({...out,[name]:value});out[name]=value}catch{}};
 raw=plain(raw);add('drawing',raw.drawing);
 for(const [i,r] of Object.entries(plain(raw.records))){
  if(!r||typeof r!=='object'||Array.isArray(r))continue;
  // An empty record is a real completion. One with nothing valid in it isn't.
  if(!Object.keys(r).length)add('records',{...out.records,[i]:{}});
  for(const [k,v] of Object.entries(r))add('records',{...out.records,[i]:{...out.records[i],[k]:v}})
 }
 const slot=v=>{try{validate({...empty(),official:{1000:[v,0,0,0,0]}});return v}catch{return 0}};
 const newest=v=>Object.entries(plain(v)).sort((a,b)=>b[0]-a[0]);
 for(const [day,row] of newest(raw.official))if(Array.isArray(row)&&row.length===5)add('official',{...out.official,[day]:row.map(slot)});
 for(const name of ['daily','centreDays'])for(const [day,v] of newest(raw[name]))add(name,{...out[name],[day]:v});
 add('dailyEnd',raw.dailyEnd);
 if(Number.isSafeInteger(raw.oldDailyDay))out.oldDailyDay=raw.oldDailyDay;
 out.rotatingDaily=raw.rotatingDaily===true;
 // validate() keeps only the solutions that belong to a surviving result.
 out.dailyLog=plain(raw.dailyLog);out.solves=raw.solves;if(raw.solveHelp)out.solveHelp=raw.solveHelp;if(raw.learn)out.learn=raw.learn;
 return validate(out)
}
let faceStored=false,data=empty();
const storedSave=getItemRaw(key);
try{data=validate(JSON.parse(storedSave));faceStored=true}catch{
 if(storedSave!==null){
  data=salvage(getItem(key,{}));
  // Set the original aside before anything can write over it.
  try{localStorage.setItem(key+'.unreadable',storedSave);localStorage.setItem(key,JSON.stringify(data));faceStored=true}catch{}
  setTimeout(()=>tellPlayer(tr('Some saved progress couldn’t be read. Everything that could be read has been kept.')),500)
 }
}
function save(officialChange=false,clearing=false){
 if(!officialChange)syncOfficial();
 if(!clearing)syncRecords();
 syncSolves();
 const drawing=latestDrawing();
 try{localStorage.setItem(key,JSON.stringify({...data,drawing}));faceStored=true;newRecords={};if(data.drawing===drawing)drawingBase=drawing}catch{faceStored=false;tellPlayer(tr('Time not saved. Check storage.'))}}
// Another tab may have saved since this one loaded. Storage holds the shared
// records. This tab adds only its own results that haven't been written yet.
let newRecords={},drawingBase=data.drawing;
function keepBest(all,i,values){
 const old=all[i]??={};
 for(const k of ['ms','moves'])if(values[k])old[k]=Math.min(old[k]||Infinity,values[k])
}
function record(i,values){for(const all of [data.records,newRecords])keepBest(all,i,values)}
function clearRecords(){
 const before=[data.records,newRecords];
 data.records={};newRecords={};save(false,true);
 // Nothing was cleared, so a later save must not finish the job unasked.
 if(!faceStored)[data.records,newRecords]=before
}
// If the drawing wasn't changed here, another tab's newer one stands.
function latestDrawing(){
 if(data.drawing===drawingBase)try{return validate({...empty(),drawing:JSON.parse(localStorage.getItem(key)).drawing}).drawing}catch{}
 return data.drawing
}
function syncRecords(){
 try{
  const {records}=validate({...empty(),records:JSON.parse(localStorage.getItem(key)).records});
  for(const [i,r] of Object.entries(newRecords))keepBest(records,i,r);
  data.records=records
 }catch{}
}
window.single={backup:()=>{syncOfficial();syncRecords();syncSolves();return {...data,drawing:latestDrawing()}},validate,restore(b){
 for(const [i,r] of Object.entries(validate(b).records))record(i,r);
 for(const [day,times] of Object.entries(b.daily||{}))mergeDay(day,times);
 restoreOfficial(b);mergeSolves(b.solves);mergeHelp(b.solveHelp);if(b.learn)data.learn=CubeLearn.merge(data.learn,b.learn);
 if(['GGGGGGGGG',starterFace].includes(latestDrawing()))data.drawing=b.drawing;
 save(true);parKnown();return faceStored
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
#solo:has(.faceWin){padding:0 14px 12px;background:#f6fbff;overflow:hidden}
#solo .faceWin .face{width:min(100%,max(130px,calc(93dvh - 470px)),340px);gap:2px;padding:2px;border-radius:0;margin:10px auto}
#solo .faceWin .pictureStats{display:grid;grid-template-columns:1fr 1fr;gap:7px}
#solo .faceWin .pictureStats div{background:#e4efff;padding:6px 2px;border-radius:12px;font-size:13px}
#solo .faceWin .pictureStats div+div{background:#d6f6ee}
#solo .faceWin .pictureStats b{display:block}
#solo .faceWin p,#solo .faceWin h3{margin:5px 0;font-size:15px}
#solo .faceWin .played{margin:4px 0;min-height:34px;padding:4px;gap:4px}
#solo .faceWin .again{display:grid;grid-template-columns:1fr 1fr;gap:7px}
#solo .faceWin .again button{width:100%;margin:0;font-size:14px;min-width:0;padding:4px}
#solo .saveNote{margin-top:10px;text-align:center;color:#425672;font-size:13px}
#solo .faceWin .action{margin:5px 0 10px;min-height:46px}
#solo .podium strong{display:block;font-size:22px;color:#ffdf47;margin-bottom:3px}
#solo .podium .cup{font-size:29px;display:block}
#solo .resultFacts{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:6px;margin:9px 0}
#solo .resultFacts span{padding:6px 10px;border-radius:12px;background:#ddf6ef;font-weight:bold;font-size:14px;color:#115343}
#solo .resultFacts span+span{background:#e5efff;color:#173154}
#solo .dailyMethod{font-weight:normal;display:block;font-size:13px;text-align:left;margin-top:4px}
#pictureSave a,.gameCard a{display:block;padding:12px}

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

#tileChallenge #solo .solveBottom .solveActions{margin-top:9px}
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

body[data-one] main:not(:has(#solo[data-phase=free]))>section{display:flex;flex-direction:column;align-items:stretch;gap:10px}
body[data-one] main:not(:has(#solo[data-phase=free])){width:min(96%,540px);max-width:none}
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



#scoreHub .trophyIcon{display:grid;place-items:center;width:38px;height:38px;background:#ffdf47;border-radius:12px}
#scoreHub .trophyIcon svg{width:25px;height:25px}
#scoreHub .recordMenu{display:grid;gap:14px;padding:11px 0}
#scoreHub .recordCard{display:grid;grid-template-columns:clamp(52px,16vw,76px) minmax(0,1fr) 15px;align-items:center;text-align:left;padding:14px 10px;gap:12px;min-height:112px;border-radius:19px;border:2px solid #172947;box-shadow:0 4px #172947;background:var(--bg);width:100%}
#scoreHub .recordCard:active{transform:translateY(2px);box-shadow:0 2px #172947}
#scoreHub .recordCard[data-do=single]{--bg:#e1efff}
#scoreHub .recordCard[data-do=daily]{--bg:#fff3bb}
#scoreHub .recordCard[data-do=pics]{--bg:#d8f7ed}
#scoreHub .recordCard .face,#scoreHub .recordCard canvas{width:100%;height:auto;aspect-ratio:1;border-radius:9px;grid-row:auto}
#scoreHub .recordCard canvas{border:2px solid #172947}
#scoreHub .recordCard .calendar{display:grid;place-items:center}
#scoreHub .calendar svg{width:90%;height:auto;aspect-ratio:1}
#scoreHub .recText{display:grid;gap:6px;font-size:clamp(16px,4.5vw,21px);line-height:1.15;overflow-wrap:anywhere}
#scoreHub .recText small{font-weight:600;font-size:13px;line-height:1.25}
#scoreHub .recArrow{font-size:28px}
#scoreHub .pips{display:flex;gap:4px}
#scoreHub .pips i{flex:1;height:9px;border-radius:5px;background:#fff9;overflow:hidden;border:1px solid #17294744}
#scoreHub .pips b{display:block;height:100%;background:var(--ink)}
#scoreHub .recordRow{padding:10px;gap:4px 12px;background:white;border-radius:14px;border:1px solid #ccdcee;border-left:5px solid var(--ink);margin:9px 0}
#scoreHub .recordRow strong{display:flex;align-items:center;justify-content:space-between}
#scoreHub .recordRow time{font-size:15px;font-variant-numeric:tabular-nums}
#scoreHub .recordRow span{line-height:1.45}
#scoreHub .recordRow .face{grid-row:1/3}
#scoreHub .dailyHistory{border:1px solid #b6cbdf;background:#f4f9ff;border-radius:16px;padding:4px 8px;margin:12px 0}
#scoreHub .dailyHistory>summary{padding:10px 2px;color:#193457;font-variant-numeric:tabular-nums}
#scoreHub .dailyHistory>summary span{float:right;background:#d6f6ee;border-radius:10px;padding:2px 7px}
#scoreHub .dailyHistory .dayTotal{text-align:center;background:#ffdf47;border-radius:12px;padding:8px;font-weight:bold}
#scoreHub .dailyRow{padding:9px;border-radius:12px;border-left:4px solid var(--ink);background:white;margin:7px 0}
#scoreHub .dailyRow .face{grid-row:1/3;width:48px}
#scoreHub .dailyHead{display:grid;align-items:center;grid-template-columns:48px 1fr auto;gap:4px 8px;font-size:15px}
#scoreHub .dailyHead strong{color:#172947;overflow-wrap:anywhere}
#scoreHub .dailyHead time{font-weight:bold;font-variant-numeric:tabular-nums}
#scoreHub .dailyHead small{grid-column:2/4;font-size:13px}
#scoreHub .dailyRow details{border:none;margin:4px 0 0}
#scoreHub .dailyRow summary{font-size:13px;padding:10px 2px;min-height:42px}
#scoreHub .dailyRow p{font-size:13px;margin:4px 0}
#scoreHub .daySequence{background:var(--tint);padding:8px;border-radius:8px;font-weight:bold;word-spacing:5px}
#scoreHub .recordTier{display:grid;grid-template-columns:1fr auto auto;text-align:left;width:100%;margin:12px 0;gap:8px}
#scoreHub .recordTier span{white-space:nowrap}
#scoreHub .recordTier,#solo .tier{border-color:var(--ink);box-shadow:0 3px var(--ink);background:var(--tint);justify-content:space-between;min-height:57px;padding:8px 12px}
#scoreHub .recordTier b,#solo .tier b{color:var(--ink)}
#solo .face{background:#172947;border-radius:9%;display:grid;grid-template-columns:repeat(3,1fr);gap:3%;padding:3%;width:min(100%,245px,32vh);aspect-ratio:1;margin:6px auto}
#solo .face>i{display:grid;place-items:center;font:bold 0/1 sans-serif}
#solo .solveGoal .face>i{font-size:20px}
#solo .touchSolve .solveGoal .face>i{font-size:14px}
#solo .swipeFace>i{font-size:34px}
#solo .face>*{display:block;background:var(--tile);border-radius:12%;border:0;box-shadow:none;min-height:0}
#solo .facePick{display:flex;flex-direction:column;gap:5px;min-width:0}
#solo .facePick .mini{flex:1;width:100%}
#solo .facePick .heart{min-height:44px;padding:2px;font-size:24px;color:#ab143b;box-shadow:none;border:0}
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
#solo canvas.resetReplay{position:absolute;inset:0;pointer-events:none;z-index:1;background:#edf5ff}
#solo .swipeFace canvas.resetReplay{width:100%;height:100%;border-radius:0;background:#142746}
#solo .viewport canvas:active{cursor:grabbing}
#solo .viewport b:not(:empty){position:absolute;top:6px;left:6px;color:white;background:#172947;border-radius:8px;padding:4px 9px;pointer-events:none}
#solo .rear{display:flex;justify-content:space-evenly;font-weight:bold;font-size:14px}
#solo .rear .face{width:min(64px,14vw);margin:2px auto;padding:3px;gap:2px}
#solo #dragTip{font-size:14px}
#solo .duel{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.92fr);gap:15px;max-width:535px;align-items:center;margin:14px auto;font-weight:bold;font-size:15px;overflow-wrap:anywhere}
#solo .duel .face{width:100%;margin:9px auto}
#solo .duel .goal{max-width:135px;justify-self:center;width:100%}
#solo .duel button{width:100%;background:#d7f6ee;font-size:14px;min-height:50px}
#gallery #randomPicture{display:flex;align-items:center;justify-content:center;width:100%;margin:10px 0;min-height:50px;gap:9px;background:#ffdf47;color:#172947;font-weight:bold}
#gallery #randomPicture{width:calc(100% - 24px);margin:12px auto 3px}
#gallery #randomPicture svg{width:25px;height:25px;flex:none}
#solo .timerOption{width:100%;margin:10px auto;min-height:50px}

@media(max-width:410px){#solo .slots{gap:7px}#solo .mini{font-size:12px;padding:4px}#solo .swatch{min-height:42px}}
/* In play the back button replaces the top-level navigation. */
body[data-one] main:has(#solo[data-phase=play]:not([hidden]))>header,
body[data-one] main:has(#solo[data-phase=play]:not([hidden])) #sizeBox{display:none}
body[data-one] main:has(#solo[data-phase=play]:not([hidden])){padding-top:4px;width:min(98vw,540px)}
#solo[data-phase=play]{padding:clamp(7px,2.3vw,13px);container-type:inline-size}
#solo[data-phase=play] .bar{margin:0 0 7px}
#solo[data-phase=play] .bar h2{font-size:clamp(15px,4.4vw,20px)}
#solo[data-phase=play] .bar button{border:0;background:#edf5ff;box-shadow:none;height:44px}
#solo .solveArena{display:grid;grid-template-columns:minmax(0,29fr) minmax(0,71fr);gap:6px;align-items:center;background:#edf5ff;border-radius:15px;padding:6px}
#solo .solveGoal{font-size:14px;font-weight:750;overflow-wrap:anywhere}
#solo #dailyTimeLeft{display:block;font-size:16px;font-variant-numeric:tabular-nums;color:#194f92;white-space:nowrap;margin-top:3px}
#solo .levelClock small{display:block;text-align:center;font-size:11px;font-weight:700}
#solo .solveGoal small{display:block;font-size:13px;line-height:1.15}
#solo .solveGoal .face{width:min(100%,112px);padding:3px;gap:2px;margin:5px auto}
#solo .viewport{touch-action:none;cursor:grab;position:relative;min-width:0}
#solo .viewport canvas{display:block;width:min(100%,clamp(150px,calc(100dvh - 392px),310px));height:auto;touch-action:none;cursor:grab;margin:auto;user-select:none}
#solo .solveArena .swipeFace{width:min(91%,clamp(140px,calc(100dvh - 405px),270px));margin:7px auto}
#solo .touchSolve .solveArena{grid-template-columns:100%}
#solo .controlsTip{display:flex;align-items:center;margin-top:6px;border-radius:12px;background:#fff4bd}
#solo .controlsTip button{background:none;border:0;box-shadow:none;font-size:14px;min-height:44px;padding:5px 8px;color:#172947}
#solo .controlsTip button:first-child{display:block;flex:1;line-height:1.35;text-wrap:balance}
#solo .controlsTip button:last-child{width:44px;font-size:22px}
#solo .controlsTip svg{width:18px;height:18px;vertical-align:middle;fill:none;stroke:currentColor;stroke-width:2}
#solo .touchSolve .solveGoal{display:flex;align-items:center;justify-content:center;gap:12px}
#solo .touchSolve .solveGoal .face{width:75px;flex:none;margin:0}
#solo .touchSolve .viewport canvas{width:min(100%,clamp(205px,calc(100dvh - 430px),410px))}
#solo .touchSolve .swipeFace{width:min(92%,clamp(195px,calc(100dvh - 440px),360px))}
#solo .turnKeys{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px 5px;margin:10px 0 3px}
#solo .turnKeys .side{min-height:44px;position:relative;font:800 clamp(17px,5.3cqw,22px) system-ui;padding:3px;white-space:nowrap;border-radius:10px;box-shadow:0 2px #172947}
#solo .turnKeys .side:nth-child(even){background:#e6effc}
#solo .turnKeys .side .dot{position:absolute;top:3px;left:3px;width:9px;height:9px;border:1px solid #172947}
#solo .rear{margin:4px 0;font-size:12px}
#solo .rear .face{width:min(15cqw,58px)}
#solo .solveTrack{display:flex;align-items:center;gap:6px;border-radius:12px;background:#e9f1fd;padding:4px 5px 4px 8px;white-space:nowrap;min-width:0;margin:10px 0;font-size:14px;font-variant-numeric:tabular-nums}
#solo .solveTrack .played{width:auto;flex:1;margin:0;padding:2px 5px;font-size:16px;min-height:36px;gap:6px;border-radius:0;border-left:1px solid #b1c6df;scrollbar-width:none}
#solo .solveTrack .played>:first-child{margin-left:0}
#solo .solveTrack .played small{font-size:12px}
#solo .solveTrack time{font-weight:800;font-size:16px}
#solo .solveTrack button,#solo .solveTools .iconKey{width:44px;min-height:44px;flex:none}
#solo .solveTrack button{background:#ffdf47;box-shadow:none;border:none}
#solo .solveTools{display:flex;gap:7px}
#solo .solveTools button{flex:1;min-height:44px;padding:4px;font-size:14px}
#solo .solveTools button[aria-pressed=true]{background:#ffdf47}
#solo .solveTools svg{width:18px;height:18px;flex:none}
#solo .solveBottom>button{width:100%;margin:10px 0 0;min-height:44px}
#solo .solveActions{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:8px;margin:10px 0 7px}
#solo .solveBottom .solveActions button{width:100%;margin:0;min-height:46px;line-height:1.16;padding:5px;font-size:clamp(13px,3.7cqw,15px);text-wrap:balance}
#solo .solveBottom .solveActions .watch{background:#d5f7ec}
#solo .solveBottom .solveActions .onCube{background:#ffdf47}
#solo .solveActions span:first-child{font-size:17px;flex:none}
#solo .solveActions span:last-child{min-width:0}
@media (max-height:720px) and (orientation:portrait){
 #solo .padSolve .viewport canvas{width:min(100%,clamp(144px,calc(100dvh - 427px),290px))}
 #solo .padSolve .swipeFace{width:min(91%,clamp(138px,calc(100dvh - 438px),265px))}
 #solo .padSolve .turnKeys{gap:6px 4px;margin-top:8px}
 #solo .padSolve .solveTrack{margin:8px 0}
}
#solo .solveBottom{font-size:14px}
#solo .solveBottom details{margin:12px 0 2px}
#solo .solveBottom summary{cursor:pointer;font-weight:bold;padding:10px}
#solvePrefs{width:min(94vw,390px);color:#172947;background:white}
#solvePrefs .slots{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0 16px}
#solvePrefs button{min-width:0;padding:5px;overflow-wrap:anywhere}
#solvePrefs button[aria-pressed=true],#solvePrefs .apply{background:#ffdf47}
#solvePrefs .apply{width:100%}
#solvePrefs button.switchRow{width:100%;padding:8px 12px;background:#f6faff;border:1px solid #bacde2;box-shadow:none;margin:4px 0;font-size:15px}
#solvePrefs h2{font-size:20px;margin:0 0 12px}
#solvePrefs p{font-size:14px;margin:0 0 12px}
@container(max-width:330px){
 #solo .turnKeys{column-gap:4px}
 #solo .turnKeys .side .dot{width:7px;height:7px;left:2px}
 #solo .solveTrack{gap:4px;font-size:12px}
 #solo .solveTrack time{font-size:14px}
 #solo .solveTools button{font-size:13px;gap:3px}
}
@media(max-height:600px) and (orientation:landscape) and (min-width:610px){
 body[data-one] main:has(#solo[data-phase=play]:not([hidden])),#tileChallenge:has(#solo[data-phase=play]){width:min(98vw,880px)}
 #solo .solveMain{display:grid;grid-template-columns:1fr 1.12fr;align-items:center;gap:10px}
 #solo .turnKeys{margin:0 0 6px}
 #solo .solveArena .viewport canvas,#solo .solveArena .swipeFace{width:min(96%,calc(100dvh - 105px))}
 #solo .touchSolve .solveArena{grid-template-columns:minmax(0,29fr) minmax(0,71fr)}
 #solo .touchSolve .solveGoal{display:block}
 #solo .touchSolve .solveGoal .face{margin:5px auto;width:min(100%,95px)}
}
#solo .solveMain>div{min-width:0}
#solo .solveTrack .played small{white-space:nowrap}
#solo .solveTrack .iconKey{padding:4px}
@media(max-height:520px) and (orientation:portrait){
 #solo .turnKeys{row-gap:5px;margin-top:6px}
 #solo .solveTrack{margin:6px 0}
 #solo .solveArena{padding:3px}
}
`;
style.textContent+=`
/* Shared studio geometry. Keep the canvas footprint independent of progress. */
@media screen{
 #sizeBox{display:grid;grid-template-columns:1.36fr repeat(4,minmax(0,1fr));gap:3px}
 #sizeBox button{width:100%;height:44px;min-width:0;gap:4px;padding:0;font-size:15px;line-height:1}
 #sizeBox button .uicon{width:16px;height:16px;flex-shrink:0}
 #sizeBox #dailyLaunch{background:#fff;color:#174778;font-size:14px}
 #sizeBox #dailyLaunch[aria-pressed=true]{background:#ffdf47;color:#172947}
 @container(max-width:340px){
  #sizeBox button{font-size:14px;gap:2px}
  #sizeBox #dailyLaunch{font-size:12px;flex-direction:column}
  #sizeBox button .uicon{width:14px;height:14px}
 }
 #solo[data-phase=free]:not([hidden]){display:contents}
 #solo[data-phase=free] .faceControls{grid-column:2;grid-row:2;min-width:0}
 #solo[data-phase=free] .faceCanvas,main .board.panel{
  border:2px solid #172947;padding:6px 6px 0;border-radius:18px;box-shadow:0 3px #172947;
  align-self:start;width:100%;justify-self:center;flex:none;min-width:0;background:white
 }
 #solo[data-phase=free] .face.edit{
  width:100%;max-width:none;aspect-ratio:1;box-sizing:border-box;
  grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(3,minmax(0,1fr));
  background:#9dafc5;border:2px solid #172947;gap:1px;border-radius:0;margin:0;padding:0
 }
 #solo[data-phase=free] .face.edit button{border-radius:12%;border:0;padding:0;min-height:0;box-shadow:none}
 #solo[data-phase=free] .face.edit button:active{transform:none}
 #solo[data-phase=free] .face.edit button:focus-visible{outline-offset:-4px}
 #solo[data-phase=free] .faceReadout,#readout{display:flex;justify-content:space-between;align-items:center;gap:5px;margin:0;height:48px;min-height:48px;padding:0 1px;line-height:1.1}
 #solo[data-phase=free] .turnTotal,#readout .score{font-size:14px;gap:6px;display:flex;align-items:center;font-weight:700;min-width:0}
 #solo #freeCount,#readout #moveTotal{font:700 20px/1.2 system-ui;text-align:center;min-width:48px;padding:4px 6px;margin:0 auto;color:#ffdf47;background:#172947;border-radius:9px}
 #solo .penState,#readout #colour{min-width:0;font-size:13px;gap:4px;overflow-wrap:anywhere}
 #solo .penState:has(svg){padding:5px 7px}
 :is(#readout,#solo .faceReadout).tracking{gap:4px;container-type:inline-size}
 :is(#readout,#solo .faceReadout).tracking :is(.score,.turnTotal){flex-direction:column;gap:1px;font-size:11px}
 :is(#readout,#solo .faceReadout).tracking :is(#moveTotal,#freeCount){min-width:40px;padding:2px 4px;font-size:16px}
 :is(#pictureRun,#faceRun){display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.85fr) minmax(0,1.32fr);flex:1;min-width:0;padding:0;gap:4px}
 :is(#pictureRun,#faceRun) button[data-view]{display:flex;flex-direction:column;justify-content:center;align-items:center;min-height:44px;min-width:0;white-space:nowrap;gap:1px;padding:0 1px;box-shadow:none;border:1px solid #92c9bc;border-radius:9px;background:#e4f8f3;color:#104c46;font:700 clamp(11px,3.6cqw,14px)/1.1 system-ui;font-variant-numeric:tabular-nums}
 :is(#pictureRun,#faceRun) button[data-view=result]{background:#fff3c1;border-color:#ddaf2a}
 :is(#pictureRun,#faceRun) button span{display:grid;place-items:center;height:16px;font-size:16px}
 :is(#pictureRun,#faceRun) .uicon{width:16px;height:16px}
 :is(#readout,#solo .faceReadout).tracking :is(#colour,.penState){flex-direction:column;gap:1px;max-width:21%;text-align:center;font-size:11px;padding:2px 3px;background:transparent}
 :is(#readout,#solo .faceReadout).tracking :is(#colour,.penState) .uicon{width:16px;height:16px}
 #pictureResults .restartPicture{margin:16px auto 0;width:100%;border:1px solid #dfb1b9;background:#fff4f5;box-shadow:none;color:#892534}
 #solo[data-phase=free] .faceTools button{height:44px;min-height:44px;min-width:44px}
 #solo[data-phase=free] .faceTools{gap:6px}
 #solo[data-phase=free] .faceTools button{flex:0 0 44px;padding:0;border-radius:13px}
 #solo[data-phase=free] .faceTools [data-do=faceKit]{flex:1;min-width:0;background:var(--mist);font-size:14px}
 #solo[data-phase=free] .faceTools [data-do=faceTimer]{background:#e5f7ff}
 @media screen and (max-width:720px),screen and (max-aspect-ratio:9/10){
 #solo[data-phase=free] .faceTools button{flex:1 0 44px}
 #solo[data-phase=free] .faceTools [data-do=faceKit]{flex:3 1 60px}
 }
 @media(max-width:350px){#solo[data-phase=free] .faceTools{gap:4px}}
 #solo[data-phase=free] .faceChoices .faceLibrary{background:#d7f6ed}
 #solo[data-phase=free] .faceChoices{margin:9px 0 0;gap:7px;grid-template-columns:repeat(4,minmax(0,1fr))}
 #solo[data-phase=free] .faceChoices button{background:#f4f8fc;min-height:60px;line-height:1.1}
 #solo[data-phase=free] .faceChoices .findFace{background:#ffdf47}
 #solo[data-phase=free] .faceChoices.playing{grid-template-columns:1fr 1fr}
 #solo[data-phase=free] .faceChoices .watch{background:#dcf7ee}
 #solo[data-phase=free] .slots{margin:0 auto 9px;gap:7px}
 #solo[data-phase=free] .slots .swatch,#palette button{min-height:44px;height:clamp(44px,11vw,52px)}
}
@media screen and (max-width:720px),screen and (max-aspect-ratio:9/10){
 body:not([data-one]) main,body[data-one] main:has(#solo[data-phase=free]){width:min(96vw,620px);max-width:96vw;padding-top:4px}
 main>header{margin-bottom:5px}
 main>section{gap:7px}
 main .board.panel,#solo[data-phase=free] .faceCanvas{align-self:center;width:min(100%,max(266px,calc(100svh - 352px)));position:static}
 main aside .panel:not(.board){padding:0 2px}
 main aside{gap:9px}
 #solo[data-phase=free] .faceControls{padding:0 2px}
 #palette{margin:0 0 9px;gap:7px}
 #quick button,#solo[data-phase=free] .faceTools button{height:44px}
 #choices button,#solo[data-phase=free] .faceChoices button{font-size:clamp(11px,3.2vw,13px);padding:5px 2px;min-height:60px}
 #solo[data-phase=free] .faceChoices .watch{margin:0}
 #solo[data-phase=free] .faceHint,#brushHint{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}
}
@media screen and (orientation:landscape) and (max-height:540px){
 main .board.panel,#solo[data-phase=free] .faceCanvas{width:min(100%,max(220px,calc(100svh - 110px)));margin:0 auto}
}
`;
style.textContent+=`#workModes[hidden],#palette[hidden],.playPanel[hidden],#quick[hidden],#choices[hidden],#putBack[hidden],#quick #timerButton{display:none!important}
.playPanel #nextPicture:not(:has(+#putBack:not([hidden]))){grid-column:1/-1}
.playPanel #nextPicture.ready{background:#ffdf47}
.playPanel #putBack svg{width:22px;height:22px}
#workModes{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;gap:3px;background:white;border-radius:13px;padding:2px;border:2px solid #172947;margin:4px -3px -3px}
#sizeBox #workModes button{background:white;box-shadow:none;font-size:17px;border:2px solid transparent;gap:8px}
#sizeBox #workModes button[aria-pressed=true]{background:#ffdf47;border-color:#172947}
#workModes .uicon{width:21px;height:21px}
.playPanel{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 auto 9px}
.playPanel button,#solo .playPanel button{min-width:0;height:clamp(44px,11vw,52px);padding:3px;font-size:14px;gap:6px;box-shadow:0 2px #172947}
.playPanel button:first-child{background:#d7f6ed}
.playPanel svg{flex:none}
#solo[data-phase=free] .faceControls .playPanel{margin:0 auto 9px}
#solo[data-phase=free] .modeHint,main aside .modeHint{font-size:13px;line-height:1.2;text-align:center;font-weight:bold;margin:2px 0 8px;color:#25466b}
#solo[data-phase=free] .faceHint,#brushHint{display:none}
#solo[data-phase=free] .faceReadout>.penState,#readout #colour{display:none}
#readout.startPlay #moveTotal,#solo[data-phase=free] .startPlay #freeCount{display:none}
#readout .score:not(:only-child),#solo .faceReadout .turnTotal{flex-shrink:0}
@media screen and (max-width:720px),screen and (max-aspect-ratio:9/10){
 main .board.panel,#solo[data-phase=free] .faceCanvas{width:min(100%,max(248px,calc(100svh - 414px)))}
}
@media screen and (max-height:760px){
 #solo[data-phase=free] .modeHint,main aside .modeHint{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}
 main .board.panel,#solo[data-phase=free] .faceCanvas{width:min(100%,max(240px,calc(100svh - 390px)))}
}
@media(max-width:350px){#sizeBox #workModes button{font-size:15px;gap:4px;padding-inline:3px}#readout.startPlay .score span{font-size:12.5px}}
#solveHost:empty{min-height:226px}
/* Play has fewer controls, so its picture can be bigger. */
@media screen and (max-width:720px),screen and (max-aspect-ratio:9/10){
 main:has(aside .playPanel:not([hidden])) .board.panel{width:min(100%,max(248px,calc(100svh - 318px)))}
 #solo[data-phase=free]:has(.playPanel) .faceCanvas{width:min(100%,max(248px,calc(100svh - 340px)))}
}
#readout.startPlay .score,#solo .faceReadout.startPlay .turnTotal{flex:1 1 0!important;min-width:0;justify-content:flex-end}
#readout.startPlay .score span,#solo .faceReadout.startPlay .turnTotal>span{white-space:normal;line-height:1.15;text-align:right;overflow-wrap:anywhere}
@media screen and (orientation:landscape) and (max-height:540px){
 main .board.panel,#solo[data-phase=free] .faceCanvas{width:min(100%,max(220px,calc(100svh - 110px)))}
}
#solo .dailyPaused button.pauseBack{width:100%;min-height:46px;background:white;color:#142848;font-weight:800}
#solo .dailyPaused p{color:white;font-size:14px;line-height:1.25;margin:14px 0 0}
#solo .dailyPaused .questPath{max-height:28svh}
#solo:has(>.dailyPaused),#solo[data-phase=daily]{background:none;border:0;box-shadow:none;padding:0 2px 12px;container-type:inline-size}
#solo .questIntro,#solo .questStats{border:2px solid #172947;border-radius:19px;background:white;box-shadow:0 3px #172947}
#solo .questIntro{
 background:radial-gradient(ellipse at 47% 49%,#439bf7 0%,#236add 45%,#134dbe 78%,#0f419f 100%);
 padding:clamp(14px,4.8cqw,24px) 4% 14px;color:white;box-shadow:0 4px #142848,inset 0 3px #ffffff26;
 overflow:hidden;text-align:center;border-radius:20px
}
#solo .questIntro h2{display:flex;align-items:center;justify-content:center;gap:.35em;color:white;line-height:1.12;font-size:clamp(29px,10.4cqw,54px);font-weight:950;letter-spacing:-1.1px;text-shadow:0 3px 0 #103d9c}
#solo .questIntro h2:focus{outline:none}
#solo .questIntro h2:before,#solo .questIntro h2:after{content:'✦';color:#ffe242;font-size:.62em;line-height:1}
#solo .questIntro time{display:block;color:#f4faff;font-weight:700;font-size:clamp(14px,4.2cqw,21px);margin:4px 0 0;text-shadow:0 1px 2px #124396}
#solo .questIntro strong{display:block;color:white;line-height:1.2;font-weight:900;font-size:clamp(17px,5.45cqw,27px);letter-spacing:-.4px;text-shadow:0 2px 1px #1640a1;margin:0 0 2px}
#solo .questPath{display:block;width:100%;height:auto;aspect-ratio:360/224;max-height:34svh;stroke:none;overflow:visible;margin:4px auto 7px}
#solo button.questStart{width:100%;margin:12px 0 14px;min-height:clamp(48px,14cqw,67px);border:2px solid #102347;border-radius:15px;font-size:clamp(16px,5.05cqw,24px);font-weight:900;color:#102344;background:linear-gradient(#ffe957,#ffda29);box-shadow:0 4px #102347,inset 0 3px #fff598;gap:9px}
#solo button.questStart:active{transform:translateY(3px);box-shadow:0 1px #102347}
#solo .questIntro button:focus-visible{outline:3px solid white;outline-offset:4px}
#solo .questIntro .timerOption{color:#172947;background:white}
.questLimit,.questStats>span{display:flex;align-items:center;justify-content:center;gap:7px}
.questLimit{font-weight:700;color:white;font-size:clamp(13px,4.1cqw,19px);line-height:1.25;text-shadow:0 1px 2px #153784}
.questLimit svg{width:1.2em;height:1.2em}
#solo button.questStats{width:100%;display:grid;grid-template-columns:1.35fr 1fr;margin:14px auto 6px;min-height:clamp(54px,15cqw,76px);font-size:clamp(14px,4.2cqw,20px);padding:5px}
.questStats>span+span{border-left:1px solid #adbed5}
.questStats .awardIcon{font-size:clamp(21px,6.8cqw,32px)}
#solo button.dailyGuide{display:flex;align-items:center;justify-content:center;gap:6px;width:fit-content;min-height:44px;margin:6px auto;padding:8px 14px;background:none;border:0;box-shadow:none;color:inherit;font-weight:bold;text-decoration:underline}
@media(max-height:720px){
 #solo .questIntro{padding-top:12px;padding-bottom:11px}
 #solo .questPath{max-height:30svh;margin-block:2px}
 #solo button.questStart{margin:9px 0 12px;min-height:48px}
 #solo button.questStats{min-height:52px;margin-top:11px}
}
@media(prefers-reduced-motion:no-preference){.qAura{animation:softGlow 2.2s ease-in-out 2}}
@keyframes softGlow{50%{opacity:.68}}
#solo .questFinish{background:white;padding:10px;border-radius:16px;margin:12px auto;border:2px solid #172947}
.questStep small{font-size:clamp(10px,3cqw,13px);line-height:1.2;font-weight:700;color:#244469;background:#e6f2ff;border-radius:8px;padding:1px 4px}
.streakList{padding:10px;border:1px solid #b0c4df;background:white;border-radius:14px;margin-bottom:12px}
.streakList>div{display:grid;grid-template-columns:1.6fr 1fr 1fr;align-items:center;gap:4px;padding:7px;font-size:14px;text-align:center;border-bottom:1px solid #dce5f2}
.streakList>div>:first-child{text-align:left}
.streakList i{display:inline-block;width:10px;height:10px;background:var(--ink);border-radius:50%;margin-right:6px}
.streakList small{display:block;margin-top:8px;color:#39516c}
#solo button.questStats{grid-template-columns:1.35fr 1fr}
.questStats .streakText{display:flex;flex-direction:column;gap:2px;align-items:flex-start;font-size:clamp(13px,3.65cqw,17px)}
.streakText small{font-size:12px;color:#405570}
`;
style.textContent+=`#solo:has(>.stageWin){container-type:inline-size;background:transparent;border:0;box-shadow:none;padding:0 2px 8px}
#solo .stageWin{border:2px solid #132849;border-radius:20px;box-shadow:0 4px #142848,inset 0 3px #ffffff22;padding:10px 4% 14px;color:white;background:radial-gradient(ellipse at 43% 35%,#3884ef,#1c60cf 52%,#0b3a99)}
#solo .stageWin h2{font-size:clamp(21px,7.4cqw,36px);font-weight:900;letter-spacing:-.6px;color:#ffea63;text-shadow:0 2px #0a3886;line-height:1.14;margin:7px 0 2px;outline:none}
.stageTop{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;font-size:clamp(15px,4.3cqw,20px)}
#solo .stageTop button{width:44px;height:44px;min-height:44px;box-shadow:none;border:1px solid #ffffff7a;color:white;background:#0b38938a;font-size:22px}
.stagePips{display:flex;justify-content:center;gap:4px;margin:6px auto 0}
.stagePips i{width:min(7cqw,32px);height:5px;border-radius:4px;background:#ffffff50}
.stagePips i.won{background:#ffdf46}
.stageHero{display:grid;align-items:center;grid-template-columns:38% minmax(0,1fr);gap:2%;margin:4px 0 10px}
.stageHero .finishArt{display:block;width:100%;height:auto;max-height:19svh;stroke:none;stroke-linejoin:round;stroke-linecap:round}
#solo .stageHero .realFace .face{width:min(86%,16svh);margin:8px auto;gap:2px;padding:3px;border-radius:9px}
.stageRank{font-size:clamp(15px,4.7cqw,22px)}
.stageTime{font-size:clamp(23px,8.3cqw,43px);font-weight:900;line-height:1.22;font-variant-numeric:tabular-nums;letter-spacing:-.8px}
.stageMoves{display:flex;flex-wrap:wrap;gap:4px 10px;justify-content:center;font-size:clamp(12px,3.4cqw,16px);margin-top:4px}
.stageMoves b{color:#fff27c}
.stagePerfect{display:block;margin-top:5px;color:#ffea63;font-size:clamp(14px,4cqw,18px)}
.stageTotals{display:grid;grid-template-columns:1fr 1fr;align-items:center;font-size:clamp(13px,3.6cqw,16px);background:#06278070;border-radius:14px;padding:8px 0}
.stageTotals span+span{border-left:1px solid #ffffff62}
.stageTotals b{display:block;font-size:clamp(17px,5.3cqw,24px);font-variant-numeric:tabular-nums}
#solo .stageWin button:focus-visible{outline:3px solid white;outline-offset:3px}
#solo .stageEnd,#solo .stagePractice button{background:#103c92;color:white;border:1.5px solid #bcdaff;box-shadow:none;width:100%;min-height:46px;font-size:16px;margin:0}
#solo .stagePractice{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#solo .stageInfo{background:white;border:2px solid #172947;box-shadow:0 3px #172947;border-radius:17px;padding:12px 6px 5px;margin-top:14px}
.stageStreak{font-size:16px}
#solo .goBack{background:none;border:0;box-shadow:none;color:inherit;text-decoration:underline;min-height:44px;font-size:15px;margin:4px auto 0}
#solo .stageInfo .resultFacts{margin:8px 0;gap:4px}
#solo .stageInfo .resultFacts span{font-size:clamp(11px,3.5cqw,14px);padding:5px 7px}
#solo .stageInfo summary{min-height:44px;padding:11px 4px;border-top:1px solid #d8e4f3;cursor:pointer;font-weight:700}
.stageInfo small{display:block;margin:7px}
@media(max-height:730px){
 #solo .stageWin{padding-block:6px 10px}
 #solo .stageWin h2{margin:2px auto}
 .stageHero{margin:0 0 6px}
 .stageHero .finishArt{max-height:16svh}
 .stageTotals{padding:5px 0}
}
@media(orientation:landscape) and (max-height:530px){
 body[data-one] main:has(#solo>.stageWin)>header,body[data-one] main:has(#solo>.stageWin) #sizeBox{display:none}
 #solo .stageWin{display:grid;grid-template-columns:1fr 1fr;gap:6px 12px;align-items:center}
 .stageTop{grid-column:1/-1}
 .stageWin h2,.stageHero,.stageTotals{grid-column:1}
 #solo .stageWin .questStart{grid-column:2;grid-row:2/4;align-self:end;margin:0 0 8px}
 .stageEnd,.stagePractice{grid-column:2;grid-row:4}
 .stageWin .goBack{grid-column:1/-1}
 .stageHero .finishArt{max-height:24svh}
 .stageMoves{font-size:11px}
 #solo .stageWin h2,.stageTime{font-size:20px}
 .stageTotals b{font-size:16px}
}
`;
document.head.append(style);
const box=document.createElement('div');box.hidden=true;box.className='panel';box.setAttribute('role','region');
box.id='solo';box.dataset.user='';box.setAttribute('aria-labelledby','soloHeading');$('sizeBox').after(box);
const modes={1:'Match the face',2:'Match the face',3:'Par Five Scramble',4:'Free play'};
const sideNames=['Right face','Left face','Upper face','Bottom face','Front face','Back face'],dirs=['Clockwise','Counter-clockwise','Half turn'],arrows=['↻','↺','↻'],suffix=['',"'","2"];
const angles=['90°','90°','180°'];
const direction=i=>tr(dirs[i])+' ('+angles[i]+')';
const moveStrip=path=>path.length?`<div class="route" aria-label="${tr('Move sequence')}">${path.map(m=>'<span>'+m+'</span>').join(' ')}</div>`:'';
const hues=['Red','Orange','White','Yellow','Green','Blue'];

let customColours=false;
window.setSoloColours=changed=>{
 customColours=changed;
 [...colours].forEach((k,i)=>{paint[i]=col[k];hues[i]=names[k]})
 if(!box.hidden&&phase==='daily')daily();else if(!box.hidden&&phase==='front')homeScreen(false);else if(!box.hidden&&pages[phase])pages[phase]();else if(!box.hidden&&phase==='free')free()
};
let mode,level,id,phase,history,hint,elapsed,started,tick,brush;
const button=(a,t,c='',attrs='')=>`<button data-do="${a}" class="${c}" ${attrs}>${t}</button>`;
const slots=(n,t)=>`<div class="slots" style="--n:${n}">${t}</div>`;
// Par Five and the solving screen that goes with it, which My Scrambles uses too, look like Home. The cubes that are only pictures have Home's
// colours, unless the player has chosen their own. A cube to solve or copy keeps the standard ones, with white as white and dark lines between.
const homePaint=['#fe7364','#ff962f','#d0d7df','#ffe062','#77e37a','#40b4fd'],likeHome=()=>mode===3||mode===7||mode===10||mode===11||mode===12||mode===5||phase==='mosaics'||mode===4||mode===8||phase==='free';
const softPaint=i=>paint[i]===plainPaint[i]?homePaint[i]:paint[i];
const dot=i=>`<i class="dot" style="--tile:${paint[i]}"></i>`;
const board=(s,edit=false,swipe=false)=>`<div class="face ${edit?'edit':swipe?'swipeFace':''}"${swipe?' aria-describedby="swipeHint"':''}>${[...s].map((v,i)=>{
 if(v==='?'&&mode===12)return '<i role="img" style="--tile:#9ca3af" aria-label="'+(gameRun?.o?.blankLabel||'Hidden colour')+'"></i>';
 const k=colours.indexOf(v),attr=`style="--tile:${paint[k]};color:${stickerInk(paint[k])}" aria-label="${i+1} · ${tr(hues[k])}"`;
 return edit?button('tile'+i,prefs.marks?glyph[v]:'','',attr):`<i role="img" ${attr}>${prefs.marks?glyph[v]:''}</i>`
}).join('')}</div>`;
// Small cubes on a page: <canvas data-cube="letters" data-view="brand|front|back">. `brand` is Home's picture of one, and the other two are in the colours on a
// real one, from the front or from behind and below, so that between them every side is seen. Each is painted once and copied after that, as a game's page is often redrawn.
const cubeShots=new Map();
async function paintCubes(){
 for(const c of box.querySelectorAll('canvas[data-cube]')){
  const {cube,view}=c.dataset,key=cube+view+paint.join()+c.width,put=p=>c.getContext('2d').drawImage(p,0,0);
  if(cubeShots.has(key)){put(cubeShots.get(key));continue}
  const shot=document.createElement('canvas'),back=view==='back';shot.width=c.width;shot.height=c.height;
  try{
   if(view==='brand')(await homeArt()).cube(shot,cube);
   else if(cube.length===36){const {pyraminx}=await import('./cube-art.mjs'),inks={};for(const [i,k] of [...colours].entries())inks[k]=paint[i];pyraminx(shot,cube,inks,back)}
   else renderCube(shot,gameCube(cube),null,0,back?{yaw:.54+Math.PI,pitch:-.42}:{yaw:.54,pitch:.42})
  }catch(e){console.error(e);continue}
  if(cubeShots.size>80)cubeShots.clear();cubeShots.set(key,shot);if(c.isConnected)put(shot)
 }
}
function draw(title,body,back='home'){
 closeHome();
 const focus=box.querySelector(':focus')?.dataset.do;
 box.innerHTML=phase==='daily'||['front','solves','faces','mosaics','learn','learnSkill','learnCube','learnRate','learnMine','learnCoach','learnt','myCube'].includes(phase)||mode===7&&phase==='finished'||body.startsWith('<div class="questIntro dailyPaused">')||body.startsWith('<div class="stageWin">')||body.startsWith('<div class="winner faceWin">')?body:`<div class="bar">${back?button(back,phase==='play'?'×':'←','',`aria-label="${tr(phase==='play'?(timed()?'Pause':'Back'):'Back')}"`):'<span></span>'}<h2 id="soloHeading">${tr(title)}</h2>${phase==='play'?iconKey('solvePrefs','settings','Solve settings'):'<span aria-hidden="true"></span>'}</div>${body}`;
 if(phase==='free')box.querySelector('h2').setAttribute('aria-label',tr('1 cube'));
 if(mode===5&&['finished','turning'].includes(phase)){
  const close=box.querySelector('[data-do=picture]');
  close.textContent='×';close.setAttribute('aria-label',tr('Close'))
 }
 const strip=box.querySelector('.played');
 if(strip)strip.scrollLeft=strip.scrollWidth;
 markWords();paintCubes();
 const same=box.dataset.phase===phase;
 box.dataset.phase=phase;box.toggleAttribute('data-quest',[3,6,7,8,9,10,11,12].includes(mode));box.toggleAttribute('data-solve',mode===7||mode>=10);
 if(likeHome())box.dataset.home=mode===3?'scramble':mode===10?'learn':mode===12?'game':mode===5||phase==='mosaics'?'mosaic':mode===4||mode===8||phase==='free'?'face':'solve';else delete box.dataset.home;labelBack();if(phase!=='myCube')leaveSolver();
 if(mode!==5)markSize();
 const next=same&&focus&&box.querySelector('[data-do="'+focus+'"]');
 if(next)next.focus({preventScroll:true});
 else {box.querySelector('h2').tabIndex=-1;box.querySelector('h2').focus({preventScroll:true})}
 if(!same&&!box.hidden){if(mode===5)tileDialog.scrollTop=0;else window.scrollTo(0,0)}
}
// Help strings have their own IDs. Play here means playing a game, not playing a video.
const guideRows=Object.fromEntries(`
playTab|Play|Chwarae|游玩|プレイ|Jugar
pick|Choose 9, 36 or 100 cubes. Start with Gwil or choose a picture in Others.|Dewisa 9, 36 neu 100 o giwbiau. Dechreua gyda Gwil neu dewisa lun o dan Eraill.|选择 9、36 或 100 个魔方。先试试威廉的图案，或在“其他”里选图。|9、36、100個から選ぼう。まずはギルの絵で試すか、「ほかの絵」から選べるよ。|Elige 9, 36 o 100 cubos. Empieza con el dibujo de Gwil o elige uno en Otros.
tile|In Play, tap any block of nine squares in the picture. That’s one cube. Its timer starts straight away.|Yn Chwarae, tapia unrhyw floc o naw sgwâr yn y llun. Un ciwb yw hwn. Mae’r amserydd yn dechrau ar unwaith.|在“游玩”中，点图中任意一个九宫格。每个九宫格代表一个魔方，点开就开始计时。|「プレイ」で絵の中の3×3の区画をタップしよう。これがキューブ1個分で、すぐに計測が始まるよ。|En Jugar, toca un bloque de nueve casillas del dibujo. Es un cubo y su tiempo empieza a contar al instante.
progress|Match the nine squares, then pick another cube. A single-colour block takes no moves. Tap it to mark it complete.|Copïa’r naw sgwâr, yna dewisa giwb arall. Does dim angen troi ciwb un lliw. Tapia’r bloc i’w nodi fel un sydd wedi’i gwblhau.|拼出这九格，再选下一个魔方。纯色块不用转动，点一下就算完成。|9マスを見本どおりにそろえたら次のキューブを選ぼう。単色の区画は回さずタップするだけで完成だよ。|Copia las nueve casillas y elige otro cubo. Si el bloque es de un solo color, tócalo para marcarlo como terminado sin hacer giros.
total|Only finished cubes add to your total. Tap the time to see your results or tap a finished cube to try again.|Dim ond amser y ciwbiau rwyt ti wedi’u cwblhau sy’n cyfrif. Tapia’r amser i weld dy ganlyniadau neu tapia giwb sydd wedi’i gwblhau i roi cynnig arall arni.|总时间只计算已完成的魔方。点时间查看成绩，点已完成的魔方可以重试。|合計に入るのは完成したキューブの時間だけ。時間をタップすると結果が見られ、完成した区画をタップすると再挑戦できるよ。|Solo se suma el tiempo de los cubos terminados. Toca el tiempo para ver tus resultados o un cubo terminado para repetirlo.
whole|Building the whole picture with real cubes? Before you solve any blocks, tap the timer, then Start. Tap anywhere to finish.|Adeiladu’r llun cyfan gyda chiwbiau go iawn? Cyn datrys unrhyw floc, tapia’r amserydd ac yna Dechrau. Tapia unrhyw le i orffen.|用实体魔方拼整幅图？在完成任何一块之前，点计时器，再点“开始”。拼完后点任意位置停止计时。|実物のキューブで絵全体を作るなら、区画を解く前にタイマーをタップして「始める」を押そう。完成したら画面のどこかをタップしてね。|¿Vas a montar el dibujo entero con cubos físicos? Antes de resolver ningún bloque, toca el cronómetro y luego Empezar. Toca cualquier parte de la pantalla para terminar.
paint|Choose Paint, pick a colour, then tap or drag on the picture. Switch back to Play to solve your design.|Dewisa Peintio, dewisa liw ac yna tapia neu lusga ar y llun. Cer yn ôl i Chwarae i ddatrys dy ddyluniad.|选择“涂色”，选好颜色后在图上点按或拖动。切回“游玩”就能挑战自己的图案。|「ぬる」で色を選び、絵をタップするかドラッグしよう。「プレイ」に戻ると自分の絵に挑戦できるよ。|Elige Pintar, selecciona un color y toca o arrastra sobre el dibujo. Vuelve a Jugar para resolver tu diseño.
save|To keep a copy on this device, open My Designs and tap Save. You can leave the name blank.|I gadw copi ar y ddyfais hon, agora Fy nyluniadau a thapia Cadw. Does dim rhaid rhoi enw iddo.|想在本设备上保留副本，请打开“我的设计”，点“保存”。名称可以留空。|この端末に残すには「マイデザイン」を開いて「保存」をタップ。名前は空欄でもいいよ。|Para guardar una copia en este dispositivo, abre Mis diseños y toca Guardar. El nombre es opcional.
one|In Play, tap the picture to practise without a time limit. The first design takes one turn. For another pattern, choose Others.|Yn Chwarae, tapia’r llun i roi cynnig arni heb derfyn amser. Dim ond un tro sydd ei angen ar y dyluniad cyntaf. Dewisa Eraill am batrwm arall.|在“游玩”中点图案就能不限时练习。初始图案只需转一步。想换图案，请选“其他”。|「プレイ」で絵をタップすると時間制限なしで挑戦できるよ。最初の見本は1手で完成。「ほかの絵」で別の見本を選べるよ。|En Jugar, toca el dibujo para practicar sin límite de tiempo. El diseño inicial se resuelve con un giro. En Otros puedes elegir otro.
speed|For a timed attempt, tap the timer instead. Start after the three-second countdown. Reset starts the cube and timer again.|I rasio yn erbyn y cloc, tapia’r amserydd yn lle’r llun. Dechreua ar ôl y cyfrif i lawr o dair eiliad. Mae Ailosod yn ailgychwyn y ciwb a’r amserydd.|想计时就点计时器。倒数三秒后开始。“重置”会让魔方和计时器一起重新开始。|タイムを計るならタイマーをタップ。3秒のカウントダウンが終わったら始めよう。「リセット」でキューブも時間も最初に戻るよ。|Para cronometrarte, toca el cronómetro en vez del dibujo. Empieza tras la cuenta atrás de tres segundos. Reiniciar restablece el cubo y el cronómetro.
goal|Copy the nine squares on any one face. The other five faces don’t matter. Rotating the whole cube doesn’t count as a move.|Copïa’r naw sgwâr ar unrhyw un wyneb. Does dim ots am y pum wyneb arall. Nid yw troi’r ciwb cyfan yn cyfrif fel tro.|在任意一面拼出这九格即可，其他五面不用管。转动整个魔方不计步数。|どれか1面の9マスを見本どおりにそろえよう。残りの5面は気にしなくて大丈夫。キューブ全体の向きを変えても手数に入らないよ。|Copia las nueve casillas en una sola cara, la que quieras. Las otras cinco no importan. Girar el cubo entero no cuenta como movimiento.
swipe|Swipe a row sideways or a column up or down. With a mouse, click and drag.|Llithra res i’r chwith neu’r dde, neu golofn i fyny neu i lawr. Gyda llygoden, clicia a llusga.|左右滑动一行，或上下滑动一列。用鼠标时，按住并拖动。|行を左右に、列を上下にスワイプしよう。マウスならクリックしたままドラッグしてね。|Desliza una fila hacia los lados o una columna hacia arriba o abajo. Con el ratón, haz clic y arrastra.
real|Using a real cube? Start with a solved cube, with the matching centre facing you. Tap ✓ when you finish. The game can’t count your turns.|Yn defnyddio ciwb go iawn? Dechreua gyda chiwb wedi’i ddatrys, gyda’r lliw canol cywir yn dy wynebu. Tapia ✓ ar y diwedd. Ni all y gêm gyfrif dy droadau.|用实体魔方？从还原好的魔方开始，让与目标中心同色的一面朝向自己。完成后点 ✓。游戏无法统计实体魔方的步数。|実物を使うなら、6面がそろった状態で見本と同じ色の中心を手前にしよう。完成したら ✓ をタップ。実物の手数は記録されないよ。|¿Usas un cubo físico? Empieza con el cubo resuelto y el centro del mismo color que el modelo hacia ti. Pulsa ✓ al terminar. El juego no puede contar tus giros.
resume|Pause to take a break. You can return to Par Five Scramble and resume the same level later today.|Tapia Oedi i gael seibiant. Gelli fynd yn ôl i Par Five Cymysgu a pharhau â’r un lefel yn nes ymlaen heddiw.|想休息就点“暂停”。今天之内回到“Par Five 打乱”，可以从同一关继续。|休むときは「一時停止」。今日中なら「Par Five 混ぜる」に戻って同じ問題を再開できるよ。|Pulsa Pausa para descansar. Puedes volver a Par Five Mezcla y reanudar ese nivel hoy mismo.
end|Finish for today ends your official attempt. Only solved levels count. Once it ends, you can practise all five and watch the solutions.|Mae Gorffen am heddiw yn dod â dy gynnig swyddogol i ben. Dim ond y lefelau rwyt ti wedi’u datrys sy’n cyfrif. Wedyn gelli ymarfer pob un o’r pump a gwylio’r atebion.|“结束今天的挑战”会结束正式挑战，只计算已完成的关卡。结束后可以练习全部五关并观看解法。|「今日はここまで」を押すと公式の挑戦は終了。解けた問題だけが記録されるよ。その後は全5問を練習したり、解き方を見たりできるよ。|Terminar por hoy pone fin a tu intento oficial. Solo cuentan los niveles resueltos. Después podrás practicar los cinco y ver las soluciones.
preferButtons|Prefer buttons? Tap {gear} to change your controls.|Gwell gen ti fotymau? Tapia {gear} i newid y rheolyddion.|想用按钮？点按{gear}更改操作方式。|ボタンを使いたい？{gear}をタップして操作方法を変更できます。|¿Prefieres botones? Toca {gear} para cambiar los controles.
orPress|or press|neu bwyso|或按|または次のキーを押す|o pulsa
replayIntro|Replay mosaic intro|Ailchwarae cyflwyniad y mosaig|重播马赛克介绍|モザイクの紹介をもう一度見る|Volver a ver la introducción al mosaico
backToHelp|Back to Help|Yn ôl i’r cymorth|返回帮助|ヘルプに戻る|Volver a la ayuda
turns|Turns and scoring|Troadau a sgorio|转动与计分|回し方と手数|Giros y puntuación
letters|R right · L left · U top · D bottom · F front · B back|R dde · L chwith · U brig · D gwaelod · F blaen · B cefn|R 右 · L 左 · U 上 · D 下 · F 前 · B 后|R 右 · L 左 · U 上 · D 下 · F 前 · B 後ろ|R derecha · L izquierda · U arriba · D abajo · F delante · B detrás
assist|Watching the solution counts towards this cube’s time. Reset clears your moves but keeps the timer running.|Mae amser gwylio’r ateb yn cyfrif tuag at amser y ciwb hwn. Mae Ailosod yn clirio dy droadau ond mae’r cloc yn dal i fynd.|观看解法也计入该魔方的时间。重置会清除步数，但计时继续。|解き方を見ている時間も含まれるよ。リセットすると手数は消えるけれど、計測は続くよ。|El tiempo que pases viendo la solución cuenta. Reiniciar borra los movimientos, pero el cronómetro sigue en marcha.
dailyStart|Solve five faces in order. You have up to 5 minutes per level and 10 minutes in total. If time runs out, today’s challenge ends. Reset keeps the clock running. Time between levels doesn’t count.|Datrysa bum wyneb yn eu trefn. Mae gen ti hyd at 5 munud i bob lefel a 10 munud i gyd. Os daw’r amser i ben, bydd her heddiw’n gorffen. Mae’r cloc yn dal i fynd wrth ailosod. Nid yw’r amser rhwng lefelau’n cyfrif.|依次完成五个图案。每关最多 5 分钟，合计最多 10 分钟。时间用完，今天的挑战即结束。重置不停表，关卡之间不计时。|5問を順番に解こう。各問は最長5分、合計で10分まで。時間切れになると、今日の挑戦は終わるよ。リセットしても計測は続くよ。問題の合間は時間に含まれないよ。|Resuelve cinco caras en orden. Tienes hasta 5 minutos por nivel y 10 en total. Si se acaba el tiempo, termina el reto de hoy. Reiniciar no detiene el reloj. El tiempo entre niveles no cuenta.
mosaic|9, 36 or 100 cubes|9, 36 neu 100 o giwbiau|9、36 或 100 个魔方|9、36、100個のキューブ|9, 36 o 100 cubos
view|In 3D, drag the space around the cube to see the other faces.|Yn 3D, llusga’r gofod o gwmpas y ciwb i weld yr wynebau eraill.|在 3D 模式中，拖动魔方周围的空白处即可查看其他面。|3Dではキューブの周りの余白をドラッグして、ほかの面を見てみよう。|En 3D, arrastra el fondo alrededor del cubo para ver las demás caras.
score|A quarter turn or half turn counts as one move. A middle slice counts as two.|Mae chwarter tro neu hanner tro yn cyfrif fel un symudiad. Mae troi’r haen ganol yn cyfrif fel dau.|转 90° 或 180° 都算一步，转中层算两步。|90度でも180度でも1手。中央の層は2手と数えるよ。|Un cuarto de vuelta o media vuelta cuenta como un movimiento. Girar la capa central cuenta como dos.
pad|Look straight at the right face. R turns it clockwise, R′ turns it anticlockwise. Two taps on R give R2.|Edrycha’n syth ar yr wyneb dde. Mae R yn ei droi’n glocwedd ac R′ yn ei droi’n wrthglocwedd. Tapia R ddwywaith i gael R2.|正对右面看，R 表示顺时针转，R′ 表示逆时针转。连点两次 R 就是 R2。|右の面を正面から見て、Rは時計回り、R′は反時計回り。Rを2回押すとR2だよ。|Mira la cara derecha de frente. R la gira en sentido horario y R′ en sentido contrario. Pulsa R dos veces para hacer R2.
watch|Stuck? Watch the solution, then try it yourself. A solve with help is for practice.|Yn sownd? Gwylia’r ateb, yna rho gynnig arni dy hun. Ymarfer yn unig yw cynnig gyda chymorth.|卡住了？先看解法，再自己试试。看过解法后仅算练习。|困ったら解き方を見て、自分で試そう。解き方を見た後は練習扱いになるよ。|¿Te has atascado? Mira la solución e inténtalo. Si has visto la solución, el intento es de práctica.
mystery|Tap a ? and solve that cube to uncover its piece of the picture. Once you’ve solved one, guess whenever you like. Using fewer cubes is better, and a wrong guess adds 4. Go over the total and the picture is revealed with no score.|Tapia ? a datrysa’r ciwb i ddatgelu ei ddarn o’r llun. Ar ôl datrys un, dyfala pryd bynnag y mynni di. Gorau po leiaf o giwbiau, ac mae dyfaliad anghywir yn ychwanegu 4. Os ei di dros y cyfanswm, caiff y llun ei ddatgelu heb sgôr.|点一个 ?，还原那个魔方，就能看到图片的一块。还原一个之后，随时可以猜。所用魔方越少越好，猜错一次加4个。超过总数就会揭晓图片，没有成绩。|「?」をタップしてキューブをそろえると、絵の一部が見えるよ。1個そろえたら、いつでも答えてOK。使うキューブは少ないほど良く、間違えると4個分増えるよ。合計を超えると絵が公開されて、記録は残らないよ。|Toca un ? y resuelve ese cubo para descubrir su parte del dibujo. Cuando hayas resuelto uno, adivina cuando quieras. Cuantos menos cubos, mejor, y cada fallo suma 4. Si pasas del total, se revela el dibujo y no hay puntuación.
race|This timer is for the whole picture with real cubes. Start after the countdown. Pause hides the picture and stops the clock. Tap anywhere to finish.|Defnyddia’r amserydd hwn ar gyfer y llun cyfan gyda chiwbiau go iawn. Dechreua ar ôl y cyfrif i lawr. Mae Oedi yn cuddio’r llun ac yn stopio’r cloc. Tapia unrhyw le i orffen.|用实体魔方拼整幅图时使用此计时器。倒计时结束后开始。暂停会隐藏图片并停止计时。完成后点任意位置停止计时。|実物のキューブで絵全体を作るためのタイマーだよ。カウントダウンの後に始めよう。「一時停止」で絵が隠れ、時計が止まるよ。完成したら画面のどこかをタップしてね。|Este cronómetro es para montar el dibujo entero con cubos físicos. Empieza tras la cuenta atrás. Pausa oculta el dibujo y detiene el reloj. Toca cualquier parte de la pantalla para terminar.
`.trim().split('\n').map(line=>{const [id,...v]=line.split('|');return [id,v]}));
const guideText=id=>guideRows[id][['en','cy','zh-Hans','ja','es'].indexOf(locale())]||guideRows[id][0];
const guidePara=(...ids)=>ids.map(id=>'<p>'+guideText(id)+'</p>').join('');
function dailyHelp(){
 return guidePara('dailyStart','goal','swipe','real','resume','end')+
 '<p>👑 '+tr('Finish on screen, with every level you solved in the fewest possible moves, to earn a crown. It’s named after the highest level you reach. Solve all five to earn gold. Solves on a real cube count towards your time and streak, but not a crown, because the game can’t count the turns.')+'</p><p>'+tr('Each level has its own streak. Solve it daily to keep it going.')+'</p>'
}
// In Par Five Solve every turn counts as it's made, so nothing cancels there.
function turnHelp(inGame=false,cancels=true){
 return '<details><summary>'+guideText('turns')+'</summary>'+guidePara('letters','pad','score')+
 (cancels?'<p>'+tr(mergeTip)+'</p>':'')+'<p>'+tr(sliceTip)+'</p>'+keyboardHelp(inGame&&timed())+'</details>'
}
function guideContent(section){
 const fold=(label,body)=>'<details><summary>'+label+'</summary>'+body+'</details>';
 const art=(id,key)=>'<div><canvas aria-hidden="true" id="'+id+'" width="180" height="180"></canvas><p>'+guideText(key)+'</p></div>';
 const mosaic='<div id="tutorial">'+art('firstDemo','pick')+art('faceDemo','tile')+'</div>'+guidePara('progress','total')+
 fold(tr('Mystery build'),guidePara('mystery'))+fold(tr('Timed build'),guidePara('whole'));
 const one=guidePara('one','swipe','speed','watch');
 const play=section==='one'?guidePara('goal','view','real'):guidePara('goal','swipe','view','real');
 const intro='<button type="button" class="primary" id="replayIntro" style="width:100%;margin:10px 0">▶ '+guideText('replayIntro')+'</button>';
 const paint=fold(tr('Paint')+' · '+tr('My Designs'),guidePara('paint','save'));
 const par=id=>[tr(id==='parFiveSolve'?'Par Five Solve':'Par Five Scramble'),CubeParFive.help(id,{'zh-Hans':'zh'}[locale()]||locale()).map(s=>'<p>'+s+'</p>').join('')],parts={daily:par('parFiveScramble'),one:[tr('One Face'),one],mosaic:[tr('Mosaic'),intro+mosaic],solves:par('parFiveSolve')};
 // Each page explains itself. Settings, opened from Home, lists them all.
 if(!parts[section])return Object.values(parts).map(([label,body])=>fold(label,body)).join('')+paint+turnHelp();
 const [title,lead]=parts[section];
 return '<h3>'+title+'</h3>'+lead+(['daily','solves'].includes(section)?'':fold(tr('Match the face'),play)+paint)+turnHelp(false,section!=='solves')
}
function showSoloGuide(){
 const dialog=$('intro'),body=$('guideBody');
 body.innerHTML=guideContent(box.hidden||mode===9?'mosaic':mode===7?'solves':mode===6||mode>=10?'':mode===3?'daily':'one');
 if($('replayIntro'))$('replayIntro').onclick=()=>{
  window.speechSynthesis?.cancel();
  firstMosaic(true)
 };
 const example=design('Gwil');
 if($('firstDemo')){
  window.draw($('firstDemo').getContext('2d'),example,true);
  window.draw($('faceDemo').getContext('2d'),cubeFace(example,0),true)
 }
 $('hear').textContent='🔊 '+tr('Listen');
 dialog.showModal();dialog.scrollTop=0
}
$('helpButton').onclick=$('guideMe').onclick=showSoloGuide;
$('hear').onclick=()=>{
 const spoken=[...$('guideBody').querySelectorAll('h3,p,summary')].filter(el=>el.getClientRects().length).map(el=>el.innerText).join('. ');
 if(!tip(spoken))$('hear').textContent=tr('No offline voice')
};
$('intro').onclose=()=>window.speechSynthesis?.cancel();
function refreshGuidance(){
 $('raceHelp').dataset.user='';$('raceHelp').textContent=guideText('race')
}
refreshGuidance();$('language').addEventListener('click',refreshGuidance);
const hub=document.createElement('dialog');
hub.id='scoreHub';hub.className='pop';hub.dataset.user='';hub.setAttribute('aria-labelledby','scoresTitle');
document.body.append(hub);
$('myScores').onclick=()=>recordHub();
function challengeIds(rank){
 return bank.map((p,j)=>moveScore(p[1])===rank+1?j:-1).filter(j=>j>=0)
}
// Only replayable official solves qualify. Practice never writes to the daily log.
const crowns=['Easy crown','Medium crown','Hard crown','Expert crown','Gold crown'];
function perfectRun(day){
 const times=timesFor(day),count=times.filter(Boolean).length;
 return !!count&&times.slice(0,count).every((ms,i)=>{
  if(!ms)return false;
  const info=officialDetails(i,ms,null,day);
  return info.method===screenMethod&&!info.help&&!!info.sequence&&
   moveScore(info.sequence)===moveScore(dailyEntry(+day,i)[1])
 })
}
// The crown takes its name from the highest level and is settled when the day ends.
function crownFor(day){
 const times=timesFor(day);
 const ended=day<today()||data.dailyEnd?.day===day||times.every(Boolean)||total(times)>=dailyBudget;
 return ended&&perfectRun(day)?crowns[times.filter(Boolean).length-1]:''
}
function dailyHistory(day){
 const times=timesFor(day);
 let known=0,sum=0,html='';
 times.forEach((ms,i)=>{
  if(!ms)return;
  const [pattern,path]=dailyEntry(day,i),info=officialDetails(i,ms,null,day);
  const moves=info.sequence?moveScore(info.sequence):null;
  if(moves!==null){known++;sum+=moves}
  const score=moves===null?tr('Moves not recorded'):tr('Moves')+' '+moves;
  html+='<div class="dailyRow l'+i+'"><div class="dailyHead">'+board(pattern)+'<strong>'+tr(dailyLabels[i])+'</strong><time>'+fmt(ms)+'</time><small>'+score+' · '+tr('Minimum moves')+' '+moveScore(path)+'</small></div>';
  if(moves!==null)html+='<details><summary>'+tr('Your solution')+'</summary><div class="daySequence">'+info.sequence.join(' ')+'</div><p>'+tr(info.method)+' · '+tr(helpStatus(info))+'</p></details>';
  else if(info.method===physicalMethod)html+='<p>'+tr(info.method)+' · '+tr(helpStatus(info))+'</p>';
  html+='</div>'
 });
 const banner=times.some(Boolean)?'<div class="dayTotal">🏆 '+tr('Official total')+' · '+fmt(total(times))+(known===times.filter(Boolean).length?'<br>'+tr('Total moves')+' · '+sum:'')+'</div>':'';
 return (crownFor(day)?'<h3>👑 '+tr(crownFor(day))+'</h3>':'')+banner+html
}
function recordMenu(pics){
 const done=Object.keys(data.records),times=timesFor(today()),count=times.filter(Boolean).length;
 const bars=values=>'<span class="pips" aria-hidden="true">'+values.map((v,i)=>'<i class="l'+i+'"><b style="width:'+Math.round(v*100)+'%"></b></i>').join('')+'</span>';
 const card=(id,icon,label,info,extra='')=>button(id,icon+'<span class="recText">'+tr(label)+'<small>'+info+'</small>'+extra+'</span><span class="recArrow" aria-hidden="true">›</span>','recordCard');
 const ranks=levels.map((_,i)=>{const ids=challengeIds(i);return ids.filter(k=>data.records[k]).length/ids.length});
 return '<div class="recordMenu">'+
 card('single',board(done.length?bank[done.at(-1)][0]:'YYRRGGBGB'),'One Face',tr('Challenges completed')+' · '+done.length+' / '+bank.length,bars(ranks))+
 card('pics','<span id="recordPreview"></span>','Mosaic',tr('Timed attempts')+' · '+pics.length)+
 parEach((id,p)=>{const days=parResults(id,p),row=days[today()]||[];return Object.keys(days).length?card(id+'@'+p,'<span class="calendar">'+uiIcon(id==='parFiveSolve'?'cube':'day')+'</span>',id==='parFiveSolve'?'Par Five Solve':'Par Five Scramble',puzzleNames[p]+' · '+tr('Today')+' · '+CubeParFive.counts(row)+' / 5',bars([0,1,2,3,4].map(i=>row[i]?.m?1:0))):''}).join('')+
 // The one-face Par Five Scramble there was on the 3×3, for anybody who played it.
 (Object.keys(data.official||{}).some(d=>timesFor(d).some(Boolean))?card('daily','<span class="calendar">'+uiIcon('day')+'</span>','Par Five Scramble',puzzleNames['3x3']+' · '+tr('One Face')+(count?' · '+tr('Today')+' · '+count+' / 5':''),bars(times.map(v=>v?1:0))):'')+
 card('learn','<span class="calendar">'+uiIcon('cube')+'</span>','Learn',learnSkills.filter(k=>learnState(k).memory).length+' / '+learnSkills.length+' · '+tr(learnTalk[learnNextUp()||learnSkills.at(-1)].title))+'</div>'
}
function recordHub(tab=''){
 const rank=/^rank[0-4]$/.test(tab)?Number(tab.slice(-1)):-1;
 syncOfficial();syncRecords();syncSolves();
 const headings={single:'One Face',daily:'Par Five Scramble',solves:'Par Five Solve',parFiveScramble:'Par Five Scramble',parFiveSolve:'Par Five Solve'},[other,puzzle]=tab.split('@');
 const title=(tab?'':'<span class="trophyIcon">'+uiIcon('cup')+'</span>')+tr(rank>=0?levels[rank]:headings[other]||'My records')+(puzzle?' · '+puzzleNames[puzzle]:tab==='daily'?' · '+tr('One Face'):'');
 let body='<div class="bar">'+(tab?button('back','←','','aria-label="'+tr(rank>=0?'One Face':'Back to records')+'"'):'')+
 '<h2 id="scoresTitle">'+title+'</h2>'+button('close','×','','aria-label="'+tr('Close')+'"')+'</div>';
 body+='<div class="recordScroll">';
 const rows=[],pics=tab?[]:allTimes().filter(t=>t.key.startsWith('P:'));
 if(tab==='single'){
  const count=Object.keys(data.records).length;
  body+='<p>'+tr('Challenges completed')+' · '+count+' / '+bank.length+'</p>';
  levels.forEach((label,k)=>{
   const ids=challengeIds(k),done=ids.filter(i=>data.records[i]).length;
   body+=button('rank'+k,'<b>● '+tr(label)+'</b><span>'+done+' / '+ids.length+'</span><i aria-hidden="true">›</i>','recordTier l'+k)
  });
  if(count)body+=button('clear',tr('Clear records'),'eraseScores')
 }else if(rank>=0){
  const ids=challengeIds(rank);
  for(const i of ids){
   const r=data.records[i];if(!r)continue;
   rows.push('<div class="recordRow l'+rank+'">'+board(bank[i][0])+'<strong>#'+(i+1)+'</strong><span>'+
    [r.moves?tr('Best moves')+' · '+r.moves:'',r.ms?tr('Best time')+' · '+fmt(r.ms):''].filter(Boolean).join('<br>')+'</span></div>')
  }
  body+='<p>'+tr('Challenges completed')+' · '+rows.length+' / '+ids.length+'</p>'+(rows.join('')||'<p>'+tr('No records yet')+'</p>')
 }else if(tab==='daily'){
  body+=streakRows();
  for(const d of Object.keys(data.official||{}).sort((a,b)=>b-a)){
   const t=timesFor(d),count=t.filter(Boolean).length;
   if(!count)continue;
   rows.push('<details class="dailyHistory" data-day="'+d+'" '+(!rows.length?'open':'')+'><summary><span>'+count+' / 5'+(crownFor(+d)?' 👑':count===5?' ✓':'')+'</span>'+dateOf(d)+'</summary><div>'+(!rows.length?dailyHistory(+d):'')+'</div></details>')
  }
  body+=rows.join('')||'<p>'+tr('No records yet')+'</p>'
 }else if(puzzle){
  const days=parResults(other,puzzle);
  for(const d of Object.keys(days).sort((a,b)=>b-a))rows.push('<div class="solveDay"><b>'+dateOf(d)+'</b><span>'+days[d].map((v,i)=>'<i>'+(v?.m===i+1&&!v.h?'👑':v?.m?'✓':v?'▶':'–')+'<small>'+(v?.m||'')+'</small></i>').join('')+'</span></div>');
  body+='<p>👑 '+tr('Fewest moves!')+' &nbsp; ✓ '+tr('Solved!')+' &nbsp; ▶ '+tr('Solution viewed')+'</p>'+(rows.join('')||'<p>'+tr('No records yet')+'</p>')
 }else if(tab==='solves'){
  for(const d of Object.keys(data.solves||{}).sort((a,b)=>b-a)){
   const row=solvesFor(d);
   rows.push('<div class="solveDay"><b>'+dateOf(d)+'</b><span>'+row.map((v,i)=>'<i>'+(crowned(v,i)?'👑':v?v.h===2?'▶':'✓':'–')+'<small>'+(v?.m||'')+'</small></i>').join('')+'</span></div>')
  }
  body+='<p>👑 '+tr('Fewest moves!')+' &nbsp; ✓ '+tr('Solved!')+' &nbsp; ▶ '+tr('Solution viewed')+'</p>'+(rows.join('')||'<p>'+tr('No records yet')+'</p>')
 }else{
  body+=recordMenu(pics)
 }
 hub.innerHTML=body+'</div>';
 if(!tab){
  const [,size,name]=pics[0]?.key.split(':')||[];
  const art=name?(timingNames.has(name)?artFor(+size)[name]:decode(name)):design('Gwil');
  $('recordPreview').append(thumb(art))
 }
 if(tab==='daily')for(const entry of hub.querySelectorAll('.dailyHistory')){
  entry.ontoggle=()=>{
   if(entry.open&&!entry.lastElementChild.childElementCount)entry.lastElementChild.innerHTML=dailyHistory(+entry.dataset.day)
  }
 }
 hub.onclick=e=>{
  const a=e.target.closest('button')?.dataset.do;
  if(!a)return;
  if(a==='close')return hub.close();
  if(a==='clear')return act('clear');
  if(a==='pics')return openTimes(true);
  if(a==='learn'){if(active===null&&!runClock){hub.close();act('learn')}return}
  recordHub(a==='back'?(rank>=0?'single':''):a)
 };
 if(!hub.open)hub.showModal();
 hub.scrollTop=0;hub.querySelector('button').focus({preventScroll:true})
}
hub.onclose=()=>{if(!box.hidden&&phase==='free')free()};

function home(){
 clearInterval(tick);
 if([3,6,7,8,9,10,11,12].includes(mode))return homeScreen();
 brush=-1;free()
}
// A record belongs to the exact, unedited target, including after Undo or reload.
const challengeIndex=new Map(bank.map(([pattern],i)=>[pattern,i]));
const challengeLabel=i=>'#'+(i+1)+' · '+tr(levels[moveScore(bank[i][1])-1]);
// The shared gallery works with stable face strings, just like My Designs.
const galleryFaces=bank.map(([s])=>s);
const singleGallery={
 faces:galleryFaces,
 rank:s=>moveScore(bank[challengeIndex.get(s)][1])-1,
 label:s=>'#'+(challengeIndex.get(s)+1),
 done:s=>!!data.records[challengeIndex.get(s)],
 best:s=>data.records[challengeIndex.get(s)]?.ms,
 // From the One Face page a pattern starts at once. From the drawing screen it opens to be changed.
 open:s=>phase==='faces'?playFace(challengeIndex.get(s)):openFace(s)
};
// A–U encode R,L,U,D,F,B,z, each in clockwise, half, anticlockwise order.
// The same UTC date picks the same five paths on every device, even offline.
const dailyCodes = ["JU GU FU D IU H B LU C DU L F K I E A G AU CU J","KCU CI RG MJU RDU JFU CGU PAU DK FBU IDU OL NJ MC KE OD FAU DH EB OJU CHU KF QLU MAU LG ML QFU IA GD NFU LA EJ GB AHU JF AG LC PI NA MFU BH JI FK QD MDU KG FGU IB ODU JH MF FLU HFU KB NIU NLU CJ OF QF OCU PC LIU RJU AKU BGU PF JEU IF RGU BK MA QL CJU QCU OG DL QJU KGU DG KI FJ GDU IBU GC RLU HE RA OLU IC RC RD CL PLU NAU PA GE QC RFU NDU CG IE QA BJ EH FCU GF DHU JCU EJU GFU JE PGU DC KC MIU DIU GEU NF DLU NC FKU EI GCU FL PL NCU FG JG LAU DCU LFU BIU RCU LH AGU LBU ALU AK CK JIU KIU KD CIU AI FB PJU HB HA DB JDU CLU KH FI GA DJU EA MJ FH ECU DI LEU FJU DGU MLU PCU OAU KA EC LD RAU AH RIU QDU OC QIU PFU KDU EG MG JA HCU FHU PG LDU ELU OFU EL HAU DKU HD MD FA OIU EAU ND RF PIU OJ DA OA QAU MI KFU DJ BG LGU QGU RL BI QI CKU NJU LHU RJ NGU CH FIU ID PJ QG JHU AIU LCU HDU ICU IEU HF DAU AJU FC BL EIU NL MCU AL IAU PDU PD KAU LI JAU DBU HC EK GBU NI MGU JC OGU LF BLU OI JB NG IFU QJ JD LE RI EGU JBU JGU GAU LB AJ BJU","GANIT AKRG FKIA EBH JRFT FMEMJT NIEAS GOCGBS IFJAJT PFJBGU PMECU FIPAKT LBMGT FLEB EGQL LQOLBU NDI PDKG JHDAJT ARECLT ELOIT CPD JDAGU DMAU PAIBU RJCMCU CKFU KOALET DQCKD DCLHFT QOGDL LOIDIT LFIT FRKEG GRNDT FBHU KICOAU PLMFCU BJQG DGDCKS OENJGU JMGU JRFIT AINAGS FKI JDAIDS RDHU MCLCG BLODU IQA CIC EKDK POKGF HFMBJS CLDT LFPIT AJQG PGFS FHNIDU GAJC PCLT QNCQDU DHRLD NDCU RND FPG JEGEU FGC PND AQOLI AMKCG LHNEU OJFAHU GFJCT DRK DKFS LEOGU AJGNJ FGDCS KBG QGQOL BJE LQNIF KFG IDKHA NIDQLU GCOD OJAGT LNDU FRK AOFB DOCGC KEIAL HCLOEU CLOFKU PEKI MJFJFS OJEB AGC DHRJHT NKDRCU PKCKU QNDKB KECU LDMKIS JOLAG CKHAU RLHDS CKI DLIFT IRA KBJT MJGU DGNDT DOFCIT OJEHU FJCMAU GELT FHCS MDI JHCJU RJBU RMI HQCKU KALAS QKEJT BIFJAT IPJGT GNARGS QGDQF DKB CMFLC RLFT FPKF QGPK NIOB CLMAS AMKBGU MFJ KDRKIU PLD GCMAK NGB ECKU DKA DMGU CPIU CQMLGT LDGCHU RKGFC LFPG PKG ANFKS AGOAK KOIFK FKAKS FIDU KGAMFU KCHCU KPAGU EJBU LFHOI NDB LMGS HMBMAU GFLT OJRID RDCU ICKCK FMJS JBLT RJBLT DRFCGS FAJAS QCKH DGDU GCKFS EAKGB KQIFU FBKRG QOAH DKIFU CIA AJPFH DIREJU JCMCU OHDOCU KIFU NLAQI DNBMH PDLS NDAU GFJU OALDT JDNDC IEHPA DGRL PLOGT FPLS IQEBJ BPJBGS OLBH CKDNDU LFBLHT EGCOKU OFB HDRKG QANA QAI DBK JFCGC GPL RIBL NEGAK OFAU EKAU OGQELU AGDU QFMAU PFMB HDIU MBIFA FIQJC GMFA MCI LROLHU AOIDS PLIME GREJU CHBU DGEU KGEU QGDOCT DQD GCLGET OAJU OKBGU RINJD BLFC JPDA RMDJ JMJHT JMHRLS LQMIS NGEU PJG DKHBU PAG MJAGT NKDGU GCGU QEIU PLDJ CLMKIS AQKCU OAOD NKBJT OEKEGU JOEBJ PNEKG RFQG KGFOGS LOAQFS GCJCH LCQJD CJDLE GRNAS FQAS CRMG HEG EAH PANBU FCI CODQLT FCOK AGA CQFB BLFT DBI HCLCI FGBMIS DHDS GRBKFU DCKU PFIAL FIOCT JDHAS KIDU RMICU AHBU JGE LRGT JDJIT HDCGU DJAHE GBIT IAHCLT LQNFU PDKGF CJHE NLBJDU NHAU MDJALT HFLT JEL KEJET PEKGA FAKMGU FRBLT DMLT OJGD NIA JBGS CPCIU MGRNIS IDA FQLI FGRK AGDC BGFBT IPFU QFRCGS HPLD JNE FLAOFT LRCLDU KDKA QOF OFJT QOI IEIOGT JQIT JMAU AQLDJT JGB AJOFU GFND RLD RAIT RHCH QAHB HFRKH QGAID PLFT RHCOJT AOCQDS FMI CJIFJU LROJU QCLBI OKBGC CJFT HCKAU BMH CJHFBU GMAT DNJIFT CJGEC PJAS PIMDG DNFJBS NJDOEU ERFHS POG RICLT FPLF FPDCKU IFOJG PFG DRFG EJOI LMJC RMCMIU IQDLS EHAU CMKHAT AJNL JNBU IMCU PJDRC ARFS PFPNLU BKAU IEAQLS FMKB JEPNL JHOJHT IQJ FAMEAU EICOK GODCT HMKI GDBL KFHU IEBG FQKDG MBID JEAK AOHAU ROLAU ODPL LQIT BIFMIT LPKCS RAKAU CMGC AMH BMHDB KFKIES BLG FGA FMB MALT PIMJU PCOJ IEKU DOCT DMHCU JQICS JAHFT JGA HRLAT RCGNAS OJGE IQMCU JHBU RGPJ ODIS ODKI CGEJAU AJMGCS IQOCT DGC PLMIB FPCJGT HNAG OBI CMLT NFICGU CMF JPOIF HCMAU FKPIU RMEJFS BJGAGS JIDKE AKI CGDI KGOALU DJFAT REI GMJRIS RJMIEU ROGB FQDAU AIMF MFPL FIBKC LMAS LFBU CLRDKU RFJCHU FIA KCHBU PAJNFU QCLT MFC DHFU ALFT GPK BOJDIS JMIS KHOGU CIDU IMH FQKCS MFB ARLG FJPIAS DLHAS HAGDU DPD EGEBI GRJ OKGCU KGFU GCK DRAT CMIAU OAJDGS GOAS OFLGA RLE NDRLE PDCU JRCHU IQFBU IRLGS GCKD NLMJCT EJCHS QMF CIMDI FPJIT JHE MBI PFI IOJEH DPAL JCOGT JDCJA HAOAU QKAU LPMFBU RFAIDT INIDU QDOGC HRKCU DGA OCLFS JAHCS EALEA BHAJT ELAS IOIPJT GDBQIT LEC JAOF BNAIU MLBI OKCMG MHD ECLFG CNAK LAJU OCODS PIODH KRGFS FLNJB KGRC IQDU RAMFS AOHCU RFJCI LNJ QICK EIQIBU BRDB FAMI BGEH PFCU PIDLHS IRDC KEJDIU KDOID OBLALU OBG NFQAU ECI PEAI IMLT BLDT NLCS RDODGS EMAPEU LEJEAS AJE EHRJBU BIFU QDLS BIDU CQDU OLBU PNCIU DAGDU RKIU DAI KIC DLNGEU COJFAU KPJNJ CMDQCT NJCGF QEPDAT PGCK LMCPL OKI RLHE LMFBU FRLDG NDBKG GCGBU NLNJ FPE ELCS OCIEGT JAI JOE JEMJU FMDS AQDS KAKFHU QJAS OGFU QKIPFU EIDU BOCKS LMJ OJCMIS PJHAS EGOAS KECJT JDG APEHF GDKU KPODL LBIS LCHDS RFOHDT KEG CMLBU RGCKB CPIBKS PBGDU RKD CKEU NIB NLCIU IELT NGAOAU QFCMGU OGD NALT ROIU IAK RKF FLCS PNFCU CIDLBT GEKIT QEBKGU PNFOGT LOHDT KFCU CQDJT DQGMLU BJDG QLFIT ODGS QGFU NCKDU KDG PLBIDS RJQCU KOE DKEG GPMKGT GBPH IQLRDU IOBLG LBNJU RERIA CIOK NJDBU PGCLU PMI DOAU LPGDKS ICHU QKFPCU GDOKG CNHCS NJDT JPNGBU QDAJT IOJS GDPB NLAS JRHFCU LEB RIEU AODS NFKGC MLQIT LPAHS PECH GRB AJPH OJQDL FIBIDT GFKU BIPFU GCMDAS MFBI QCOFA HBJT CRGFS ALNB QHRFCU FMAU IMDU IFLAT OAH HNDAU KPIAT NGEAJU DJBU GFJNE LQAIS KDI NKGU HNB CJRDT IBK FJFT LGDLH JEJC GAG AGB ARJT LPHNJ IQHDBU BNKAU RJEA CGDMJS QJMCL COB QEG AOFIDU PBGU NDK BKCG QGA RLMD RFG NGC FAGB PCKU QMKI LCMGF PIOAU PGD EKDS IMFA KMGQB CODS DPDHBT FAIFJT IOJIS NLPGBU DMCT OJFAU KMJQGS EKIC MKI QGFMD JEIT ARHEJT KGC FHDLBS JPKFBT GRC JGEAJ JOI NEGBG INLBT BGEU DRFGE RGD ALOFBU KDAI LFKBGS PDG LRDOAT MCPG DJECK RLMDB KDRKH AOJEK GERAS GELOB KHFJI RKINDS IOAS GPI FGALB KDBI IOLPAT FGMLU AIFU OJID DHPFS AGNCS EIA RIDAT KEAODS DKG LEA MJCRDT JEA ODMK AIOJS QDK LCIS JGEAGS EGDU IBJT IMJU RGMDU LMIS CPNLG NKDHDS RJQBGT AGOK LHAGS PJPNL GMJFU EKG RMCU RGCKFU PJBU EJAS IPDKU KDPBJT LRBIE FKB MFK HAOBLS HAG AODKT OEIU FKHEKU OAKU JOGE HAJHT HMGU BJBU CHDT FCOAI EIMJU JPODGS RLQD DJHCS AIEOCT MAG BJBMC DQLI MJI LFPECT PCPFU ICPJT JGDA GDOI NKIU RGQMI PDK GEOLIT DNFLBS GPEA BRJET NDKGU NDALFT JFIT OKHD DOFB IMJE IPBL LCNBL HOHAU KIA ANDC HPCKU JCPBI QBI GOIS QJPLH DGAK IPLS EJRFT MCJEIU JIC FAKOGU GAL CNALT RMGB REID JAKODU QAPD PAMIS IARDK MCLG RAIDT AKDKI EHDS CLGQGT RDG KFMKGU OLHCLU CQJEHU FJI IRJC DRNLIU CPEMAU GQMEC CJRIE QHD JGCOJU DRIAT MHEG QFKG JPDKHS FOGU RMAGDT QNIFC KEAGA MIB BKB OHNG GNCODT KCQGEU QJG JAQI KDKB LOIMGU MAOLA MJE BJFKHS QCKU NLDBIU JRAHT AIEJH QLQG LGMCS KAGCL MLDHT PIFS PGEIE GDA BJML RGA PMF AJRIT EJCS POI JCNAT JRHPDU HEARJT HMEIU IDJRCU LRIDAT PLG RID RINFLT DLG KDKI BRDLS AINCS OHD JCKHBU BRDCU RLICS IAMGF RDRDC LQAIAS GMLQEU DGCMDU POFHU AKFU PMLI FGODT DMJDS APFS LRIT NIEKU KHAMF QEHAT PGFCU NBMAU PAJFB EKOGU CGQFJU IQEL DGBPK MKGU QGFCS REIOH JPIT PAOC LFAI EHFJAS AIOK HALS KFBJET IOJDH JQG ANKCS OFHU QBPJCU MHFIB IDRJU GFIU GMDU DBMAU GCQJ KCPIU HOIC RLHEGU EBJEB KEJPIU HOAJEU KPFCU CPDLS KAMHCU RMDIE PKAU EGAJ KGB EQLDHT JPML PGBK AMGU MGAU ECLFT HBG ARIU KPDKA KGMKDU AGEU LDBU JDMCS KCI PEI FRCU RNIDU GAHU BMEGCU AMFPG RAJT KCQAHT GOKC DIDU JREJ JNLB PMEAU FOBGC GMJGS LFMCJS KCNFAU JBI IRKAU IEAMK NAJFT KDCI GAMAU KEAU NIEU ARMGB ALDT IMEBIT QIBGB FBKGFU APLE MGQCL BJQEG ODOAU DOF CHFT PKIU FCG RKAIU JHEOAU HDK NDLHT IFIU RKDAI HAHDT JGOL HCLHT CPHDS LGBL JICLD PAQIU FNGA LNEU QFBHEU AJBU OIECLU JRDT OHMG FPAT DMJS NGFU IEGS OGPB GMFU","DRMELFB JMDMDJA RMIBMG AJMICJ GARKEQA IMDINB PLFGPB LFAGOC HCPFJGA GPCOBJA PBNJMC HPGAJFC FPHALFT RLFBJFAU KNALRDKU CJBIMEA JEPFJHB JFRMKIU QDPBLNA MHFHAOC DQELMAU RDCLMAL FPIEAKB IDCKEJA ERIOIAT QBJMIC AOLDNDA FBOFBI QJCJNAU CRFKIEU JCOLFGS CLNGEC EIPECMFU OKCPEG ECRGCK PIOJDHB INDQGA OLAIDJE FIOBMAU NAMDMBJ PKDGMEC GBRFGA GAKDIC AKMAHRA LPNINIU INBGPFT JOGALE GAJFMJHU QCRMGF JCMLRIB BPCMGFB GOLRAOD FLALAH RNEIBK KFGBKF ODLIAGBU IDRMIA LNLOINB JBGDKH OCJGDA JEMAKOJ LFMGBL KIDJODH MELODIAT IMECMB ERCOLQB DOFIDAU QMFBLB IPFAIND OIFPFJE ODPELI FIQEKC PNJDCID IQAGMFH BKGPDKU IOKHCLA JERFOFG ODAJMFA AIOCLCG JCLHEIU JMFLGA MAJQEAGS MDKHNA RFIBMA MIFMJIFT RBKCNLD RNAMIDS PKCQOJA MANKMJBU PFMCQJFU GDJHPFU ALMKFMA NJPODA IFKALIS HOAGFJA RLDJGC PAJNAKA LDPHNEA DPMLECU JRMGCL FIPAKG KPFPMLB PFRJIEB RAIEMK JDJROIU KBLPOLH PGFOJH GAMDGCT COGNDA DJPEHC OARLDKGU KGDNDHB LARAKH GQCMEGD NFPOGDA EKRJRFC QLIDMAL OLGMFJU DJARFGS GQCPDKS FOARGD PNJCPFU NCHFLBU PKGCLGU QJIODH OLRECIT ANGMDQLU ANHANHA FPIOJH ECRKAGU QECLEL QGCJDB BKIOLHC MIEAMDA AGRNDA DMENEIT EMJPLD OJARFHU CRNALIU GQCLOJU NERJAOD JQMJQEA ROJDAHU KIQAHEA PKIDJA MLGDJB IEAOGND FCJIFOI DLPMCLD HNFAMFB PELNFCU DNICJFT CRINDIT DJHDMJH PNCOKDA KDJRMA MFALFBT GOFCKGU GOLOFNJ LFRKIEA KPGFIDA PJDCID HFJGBODU RIBPNDA QIMJAGS DLEBPB JRBIPDU FHBKOJE JBIMJI RMLDHEU PMBGNHB IEIRKCG PBIPLA LNCODJF OJMGCLB DROEMCU DBQJEA DCMLAMH BPDGAKH JDAOCJD RHEGCLAT DCJIOEA QIDOIAG EIEMKA JQOKHFU OLDIPEC JAIDMJGT RLCODA ELOGFOC MBGRJDBU RIQDMLU PLOFRJG KAHOLOI CKMFGEC GQJMCNG IEMJHDJ QINLRGCU COGRMDA FBLAOFA IOJEHB FAJPIOA DGDRKDB PAINBGT LIDREBH IDJBHOHU JHOLCGU DLQBICS DBLHOGA KIEMEA OIFKCLB OJDMCJF PCLFRAT ELAQFAU HCLMJGU LGEOGBS CINIPMJ RODAQJA OBJFARH BNLIOJU HFMFJA LOHPLG CNLAMKB HRCPGD GAQLGDU QNLALI GMFQJGA NFGPLMA PNCLFJU JANLMK PJDMJHU IRLQHE OKRGFAIU CKPDNLHU DOELAGAU OJAIQKE FNINBG DBHOCGC RKDOAI JDRNEA MFAJNEA HOBGDJ DOAQJGU EIRKAOB OJGCIEA AJHMEA GMFMBNA BODRALU FBLMKB PIDKRJB OEBMJFAU CGREOIB CREJID PANFGQC FPOFBJ EMLCLI MFGCPKG FKQOAIF OIRKIAU IPELIFU HDGCPLB FJFRALS NJCGPDAU CQIRDLA HRFHML PGOLDIA DMLRCLDU JRIRNFA MLGDIME GEROCHU OCLGAG MEHFOIDU EQJIFIBU APDBLQA IOLRLHA CMBIDPB AGRNJG NAPKDI NDCMGBT RMGMFLS OCOBJNA HMJGEK HMGRLB KFCGDOB JDJQFAT PGFQCJF BQMLIA MCJQEIU AGFKOD ANIPOJB OGMJDKH LBRGEOA JHOIQJ CLGQFMJ JDIMJF FKGRHA PGOLFB QJMCNGT GMKFGB OCRFALA CJOIEA FPIMFQJ BLCGFBT BLIPAMG EGQEALA GOLOGF ELPFMLC KPFOGDA IREBGBU OKCKDHS KDANKIA JDOJAGA AOFIRDA RJCOJGF PKNFPCJT MKGFJH EIEGNEU GNCJOF QDAMFKB RIRLMDC BLDGRLA DRBQKI JHODBIU GDPMJGB ODQJCOFU LGPDKML APCQNJG PDQMFB RBNKAICT EGRCJE ECLPEGA HFICQA JMKMLB MHFMKEJT BIFOCJ RIFOCH NJGRBLA OCKEMAU FQJNKEU KFOCIDT JODIOBU APNFJG IMLPHFAU OFJOFB ARHMGD CGEPEOB EPGFBPE PKCGMDA RCRKFB CQKFIEU JPDBIDC KRGDMF JRHECGC OARKMGB KAGELHA DQGCLB NCIPID IBKEPLA NGFPIDA OGDAKA LFGQODC PAOFGCS PAGELH GFPMKIE JPOFHA HMLRHFB KMCKMC BJERLDB HPFBLFB OIFBIEC CQLAGEU FPELHE BPBIAJU HCJDODC EPGNJHU CMANCIU KIARHEA FBRIOHA QAHRGEKT RLQNKFC BIPOKIA QLFHEHT RCIDKOB PNJDINE MIEPDLCU JDJDBG FRECGND ALNELRB CHREJAS JAOKAHD DQCJBMB ODNJDMA DGDKMFL GDCRLHU LPGRFC RIBJFBH AGFOLA HFAKIRA MJQMLDG MICJFGU ECGEMFC JQDRLAL GBMEIBU PBOAKD CKDRIAK DAIOBNA ERDBKGC COFAJC OLQNJD MGCJDKH QLOIFJ IDQMJDC QMIMJGT LNEAMDU CHMFJMB PFHOGEA CQOCGD LAPAMIT MLIRDBJU ODCRJHA MJDHNC KIEHRB LDGBRMC LIAMCPFU KMDRHAS GOLQHFC APMDNEL AREHFK DRMEAOD LGOFOB FMLAINCU MJHECL JBRIOGA CROLIEB FAJRMAU POFRIAU DJQBHC PGMLNLAT JDMJHOG NJPDAIB BNJRAIDT RAOLIB AODOFGC PLFRHDU MGRJPH FJPCMFB IRECLAH HQCOFLB BJDJHAT IOEBOLU IAOHAJS LHPCLMB JOEBODAU JERJENE CPMLEG DNBJHNC KCMAIES GOBKAHU ECHERDK IDQJBIC PKDGCLE PLFAGD LPDPKB IFHOAJU FJRNEJA DGCKRC BRIQNDB BOARFJU DPNEKI NJQOFKU BIFOCL RIMHFL FCPGMHF BJFCGOE RHFIAML DQLAOFA OEPLGBU PNLMCIC PFJICGCU IQNEBKA EIPMKDT MGMHCKF PJHCPGA IALOBKT LOGFLQB JDINHRE DLIRAHS DGCJPMDU LQIEHB RKFBJID DIPBLDT PKGNFJB HPJDALB JDQOJIS PHDIRDA JDMLCKIT FGCLNA FLIDCRB RKPHFAU ICOKRHA KMJMGAL JNIEMDU BLDLGC JRDOCHB RJFMCJ NALRKG NAIMFC MJAQFGT LNLOJGA HBJRHEB JNDOCID OBJIEOC DJRMBKA PCODQKA AKGDPCU EMAMEGT FIAPKDI CKGOBK DLRAOFA RIEALH PCGRIOA OKARNJG EJICIMG FLROKHF RDPLOJI JFOLIAG RJQHNL IFAKMH IPNGNIT IRKMBK AJGOJMA OFRJIMD DBOGDCS IOGARJA OJGAPEC DJAOGDC CKOLQFA RAJFIC EAPNCGU RMFOAHT QNJMIBS JQFJHEB IDLODIA DMJEQJB IDJAMLC FINLGAGU JNHEAL FPNLQOD MAGQJIU PFKRMDA JAIMBI FKIFJA LMHNHA MFGDNHF AOHBGDU LMDPGB JIPNGOA GOCKEC FPCGNG QNFBLEA RLQLDI MJNEPKB KFMJFAT FAROIE QDGCNHCU LAINECU PLCOLH OLPAHOD INGERGC KGFALMA HRBIOA PELPAGU MFBPKB PDKGNCT KDMDCLA CMFPOD IQDGMLDU HMJENJT MFNKEMB QMGRDLB RCQLMIA AOJQCKF PJDARL CGQGEA APJAHEU CKRLMGB AMAGRFC CHNBOFA GFPOAIC LOINHND PIAIPGEU PKPDOID ODCGEKA PGDNLIEU DPBMKIB MIDPCJG QEJCKHT LCNALB EAGOCK ROAJFIE PMLPHFB BQGMDMA JOIPNA AQEAJHT NHRDLHU MFKIND GMCLDIS MJGEAGCT DLFODIS JHFMIPJ IFMKEL IRMBIFK CLDGNECU MGQJNDJ NDGOBG DPIALMB IDQLMJ KMDAJIA ANKMEAU OEICLAT JRLNCID ICMDPICT KIFOAH NJPJDIB CJGAMFGU OJIEPA OBJDJG FCJIOEB OLDJQIA OAKDMBJ AQLQHMI EOGBJNAU MDHOGRB NBOJGOB POCJHAU IBPMEGC QNDLOHF JHAIBPE MFJFAKS BQGOBL HOGNFHE IPCOAJA IFIDMJE RJFCLGD OGFOBG IBMJRH GFMEMJD LDRBKHB FMBLPE APBRFHS DMKQLDA IFMKFIU IDLIDBU GAHFOLIU QOECOFA RGOJRHA CMCRIFB JNKDGCT PNLCHBU KCPLHE CMFIQHC BRAIQLU JHNCGNA BRGEKHT MIRDLFA AMHALDU CMDAIB EALRAKT HOJRFHU BHDJFBU OLAROLG RGEANEA IPFOAG FCRLHFU PGNDCIDT RBGDID CNLFCI LPIFBIT HBLCOLE KODGOHB JRNGFLS KIEHEB DICGOGA DALDOEU JDMJQBI DGAJQFS KCKPMGB INFOLH AKRLFG BJHFAMI GRDBJHU JMKIALB QFRGRB OJPEJF BIDRBJU GOAJAHS CLQLEOA PKDBIA KHAMHFI QIAGEMF QMIOCJGS JAGBOGA OLQHDB BIPJFBU DCGOCNB PAGFJEA GPANBKA DBRJFJI QOJHAGU ALODHRJ RGANKGB LOFHQFA EJQGFA DAOEPLA MIDCKHS PHQIMF FBGRLEU JHBMIPA PALMGB KMCHEBU HMECJGA AOJBLEU DOCOLIA LDKGBMG OGCLEHS FIOGAJS ALHBPIDU HPOGAJF EBODMJ FPMCQJEU AIFJAOF DOCNLB IRERJI ROJGNDB CRLQEG QAMFICU KHAMFA FIBKRHC KDHBOAU DROCGDHU PNJPHC AGQFJD LRGCLF DALMHFAU JODKNJU NGMJNAU CKDGEBT DJRFCH LIDMJPF DROCNAJ NFJBMLT IPNBLIA RDCPKIT QLCMDBU KGFBIOC LREOHFU OICQKGS NFPGBJ GFLCOD CKMFPB LHPLRDA DHRLNBU FLQKHA FRJNDA OFAKRHB GEAKGB AOGRLBS BMKFAIS BLIDLPB NLAROFK ELGFHB LGPFIBH MAQIDJT AJRGNCL HCJDOIT BHOHMD JHEMCJS DQHFMLA RFIAMGE DOCHDIU HDLGMFU PFAJIA DOGALEU FRCJDHA GDMBNAH OEAJIFB HRECGDC NJDCGB RLFHFJS NLBNFKU IQMDHEA MJPLDQA MLRDOGT OJBOLE BGFLAOLU CGPHEJU PDMJQFS KRANDLB FBJDRHB GDOEAIC KNDLCMB BPAGNCGS KEARKG BICPNCU PFJMCOB ICPHDJ NANAKHA FBJFOIA JDCNLAT JCMIMD DJIEAOG GEJPHAJ IOCRHCK FJAIAOL EIDAKB FHBJRJHU INGEGB IANKIEB EPIMJEU CLPDAK HCPDLIS DMKANKC JDKMKC PHDQCIU QKDOHRD HDLNFGA GRMGDL QNDODGU NAPGOJS ARFMAL QBJRID KGDQEC ROGCJC MFKQEG OGNEHEU PINDGC EPGQLE CJIEBLA EJCIDOH GRGDJFT FNFGMDT OAKMFHB DIEMJC KMEAKOK JOIDOCKT HQDBOCT PLFGFJ OCLBOKB ECPHEJAT IQOFPHB IDPJGNE JQAGOKB EJRFBID FPMDLA JRAHENJ LNDRODC EJRAJIU OLPDJHA ODJPMDA FPKIALS HPBQEAU OLGRNDT RCREKGD GNFKCHU PODMJNCU CQMFGB RGDRNHA DKGQMJCU ERAKEIC HALHEBU AMHCOC DBIALDAU OFIAKRD ODRLMCU KRAODLC IRNDRIA BNDAJEA JRNGRLS DCJMKAS DBLOEC JQCGMLG AHPOFKA QOEIFCU GMGPCJFS JQFRLH GERCMID LOGFJI QMIPAJ FCMLQA RAJAOFA MKFAJFG PLBOFJ LDHNFHS PCGNBHU GRJDOJH CHDOKHU DBOAHF ARJQIDB DARHNCG NGPJPFT IEMJDIU JNANGB NGFOBJIU BHAJOJB MLENJGB JNFRFA AGAOLEBU INAPOD PEIMDL QFLHOEA PAIMCHD DRFLFG ROLAGBU ROIRBGD JAPBLHU MFQIBK BPDLFBU FBOHEAHT KDIPKFC QFOLAGU IBIDKH LBNHPA ANJPDBH ELCMLRAU PJGFAJH RCHRANA GPNFCGD RDNCPDU QKAMHB CHOFJAL RDODAHT GQOBGME MJFQGEU RIDMDLU PKAGDCI KHDOIB JPNKCMA CIOJBKB PFMFCKB FQCPBH CJOKNB AOJDMAK KGAQJC ARLNKAU BIMDOE EPBMDC DJGPMFA JPFJBHT GBRMEAU RHQEJCU MJAIOLB MKFIBNC EPBODLA IDODBIT AKRFLIDU LOGNCMA KDIRNDA FLOFIFB JFARGEB PDHDICS DLCMLHU BGROKCT EJAPKEU NEAMFGC GMKDBGS CQKOJDS KOGENIFS DLOBGD JFROKDI QAMCIC ALMEBOA FLNDMDA AROELPB RGFJERB GDALMA HALOFJS MFHPLF QEJAHE FNLMGALU FAJHOJU BJPNDL EIMKGE EAJFQLA FGARKH DCGOLB HDOCQHU CNIQJB LCNJPHB PJGCRGT CPICJFJ DJRNFB CJEAMGB NAPLHNC GFMKHD OLBGQDC JHFPMDC KOHDLI JCMDBH FJQIFOI FRLDOG RJQOKGF OAPHFCU RINHCHA MECICJT OAMEHB PCGBNHA DBOHFB OJPNFC PGFJIBU FKMFANG FKIPEKC DPALGA KPGPNIT IFAMKID LQMALHS IANDRBG DQOGCPE GMANBIU RNDPIC HARGFMF RDCHOLB OIQLDJU DCRCJGCU FIROFCT NAIOCJ NCKIMDH DOCQGD KGFPCKA GFQKOI BJOGFIA CNKMFLA FKPDBLA FJOGEB NAJFAHAU GCJOKFB IALARFU JOHFPJG LMGRKAL LRFODGD DAODHDB ICHRJEB QGCJOE HDMJEJB AQHFMF CJNKAMH FAGCQD AMINDAS JCMBPJGU GNDGBOH IRHAKFJ NDGRMDL PFIMLC KOBIDJ JBJMCGF HOAPGFJ BLFPCNGT RBQJMA IEAGRK RCGNHCT HDMLRFB GNFPCGD JDOJMIAT HEPIMKF LIMIFJS DKBOEAU RMAGFJI AOBJGD QDOJHE FRLIEC PCGNID LRAKNJU ERALEG AJPLMHC OKFGODI AMAQFA QMAJAID PCHMJMA RDROHAJ OCPEBH GRDOAMC JHFCML LFKQEG LRDNJET JMICPEA AJGCKGT PMFGCJ FLOIDME HAMLDIU RBHDLB OECKODS HDCJFBU RBJBPGU IOCJQI KFQKGA HMFMDAS LPFCGEC BLARHDB RIAGNB DIPERKA HCJGAKB KMBGDA","QDJPCOFOI FBJODGEA RECRGFME FALGRMFA HREIRJDB HPNCGFJA FGAJFMDA AQLMJCNA JIPFAJFA FRCPBLHA QLICRMGE GDJCIMDC EJOIRIFA JMCIBMEA IAJRKGEC RCMGFQJA QDANJOFA DBQCJOFA JOFHRMDA DLDAHPNA LIFHMJHA GCQOALDA CLOJPDJB QGPKADILC KIAPKFJA JPJCOLDA FROGOJGA RFIPIALA LFPEBJIF DLCMLQMA RGDLINEA ICKPGNGA OICRKGNB JMAQBLIA ICKOHPLA RFIPOLIA MBJRANLA CPBIFJFA JPFGQEKC JFGRMJDB LDBJEODA GDIPBMDA IQFCIOEC IOAGRKDA GMEJNIEA CRGDKEJA QFIRAMDMJ RALGRKFA LMLNFPJA MGALEGDB AHOECLDA EPJMKOGA ECJODMEA INCGBMGA QMJAMDGB LFAJHOFA DOCGBRDA JHPAIPEB CQODJRKA MCKALDGA LGDPIBJE AODGPJCH QDOFIRDA FPDCGDKHT IRCHDLGA PINDCJHA HNEGAMGD LGALROJG HFMEAJIA NLMHADGJF RLFPJCGB JERCLEAG RCMFQGEB PNAOFQLA GERCOLPA NAIDKOLA HPFHAJEA LRDNCNGA JOFKNALA JRGDCLDA NCNLAMKA FLQOEBHA IFRLAGEA CLPIDJFB BIAPLNEA NDCRMGEB MLMCJOFA HDRGPLEB JFALQMFA NIPCLRFA DLFMFOIA KFAJPOFA NIMKADGJC JDIMJQFA GEMFKCLA BOFOIRDA QDOAMEGC LPBMDPIA OAKPGNGA RJDNKGEA KODAJMFA BPFAMGFC ECIRFMEC QJDBIAOB NJPCPHDC LRIFKALE REBGFLFA EARDLIMF HOBGRJDB LHPBPIDB QJFGBREA RCHFJANA CKIOARKD KECQGOLA BRENLMGA QCLRDMAMG REAHOCLF FGRLRNFA RDMJBPEA QMFMAMID JPBQIPDA MBIRNBGD IAPNEQGA PGANLQGA OGAQGFOCT IDHODRIB DOCQNLEA OIPEJRFA JPIOJMFA NGOHAJEA PCGOAJHA ERAGRLDA PNFAOEJA RMGBLPFA PIOJDQHA RCGFCJEA EAJPFMEA HDBGALMB QJPHADILF MELEPDGC RDGCJNHA PFKGMDJA HFAJROFA RELIAGMG PELRAMGC ALRKODOA OCLHPHEA NFROFIDA OELCNKDA RGCJNKHA JROLFGOA FJCPCKGA CMFCQNLA NJGFMJHA RMLBIDKA RMGAGFJA DAJFPMFAU KQJBRIDA OCRIQJDA NDRAJAMA MIRNHNDB QAGPFOCOL JQCOLPEA GAGPNBHA IARICGDK DMAKCLFA ECGRFMEC FCJBMFPC MGRFALFA JFOGAPEB GPLBRHEA AJMIFRIA DMKFJODA DMFQDCLA DOCNJQFA AGRKECGF OCGFMLDA KIPOLAOF GFAJPOFA HBRFJIDA MLNFJPKA ROJFGMDK NFGRFLDA FMCLMGEC RHMEBJFGA PKAGRJFC PLCOJDJA LFMCQJHA LHPMLDIA RMIEIOGA IDAJFRMA HBREMIDA JRHAMGFA RFAPNJHA KALFRMEA DAGCPODC KHPOICJD MGFCIBOA BIPOJQHA MEGFJPFA JHDCLIMC OEJRNEJA FIPKDBIA FIAREKHA PJNLCLNA OLPEMJGC ICMGNJEB PJBRAELAG JCLOGRLD QMCLQDMA FKGEQOIC DOHFGDHC OIPDPJIC JAMENJEA PNFJERGA PNAPFJHA AIFLRMFA DCICPMDA FOLGDMFA BIFAMHEB NIQOJICG JQDPGNEA JGFQMKFA OHCODQJA FBGOBRDA ENGRLDRA DNJOEJFA IQODMCJF PGOAJFHA NCQODCLA IFOQARJAI DPCKNJDA CKBJAMGA AINJAOFA OCGEBMDA QDIALMEB EIQOCJHA RMIALGDC GRELIPDA FJEBLMFA IFLMGDKH PBGFRJFA OFHQOFGB LFQODGDA PKDLFIPB ERLNCNGB JCPMLGRA MGQHBNGA LIALMGDA DBOCNCLA MHCOLPDA FMKPHNEA EALGBODA ADJRAIDMJ LEOJDIMC JPOEKGDB CIOLEKEA CNLGOJMA RCNHBMFA DLDCKFJA GQMFOAID NIMFJIDA RGOGCJGA DJOEJMDA DBNEJOFA IRNGDIEA IOLFQJHC GCQKAKIA PKHDAJIA APDBLHOA CGRJOJMA CLFIQODA OEPAODLA JQMFRJIB NLPFAOEB PCOFJEQA KODGAMLDI LQFODRGD FJPAPOFA DJQHFAMA ALROJBGA OHOAJMDA DOEGRDLA IQMIDOEA BGAMDLFG JPGAKFJB AOECJIFA DCNJPOFA FNKMAGFC IMFNCJHA PCOFJERA PFOBLGDC NJRGANLA EJMBPLFB RJNFPJIB MFBNHNGC GRBOAJFA OHPKDJIA AQJMIALB PKOEBIDLC GRJHBNKA KRMJRGFA IPGANLHA LEALDOEA QMCLRGEA EARDNIOC IROLFPHA IMEQNJIA FKMAJGEA HPHEAJFA BPGODRIA KIEMDIOC JRCGRFHB RAOAIDLA QMCGRJDB DICNFPEA DGAICHMD OICNHOIA JIODJODA IFOJRAIB KEAJDIOA HMGALGDB OAJRAHEGD RJFPOGDB POFPICLA DHRAJDKA MJDAGBOA BGDRLREA KDGCRJGB DLOEKEJA RIQDALQA NAIOLALA AHBMGBNA KGBPLGEA QOCIDOEB JGBOGPDA AMDJQFGA LBMFJIEA PGNDPBIA KGCNGMDA ARDGCLFA KRCLFGDA PEQJMKDA LPLGQGEA JPFJHNEB MJPLAIJNC JAQDLMEA POGFHCLA FKPJAPHB IAMLPFGB GPCKGQEB JCPMLAIC ELCMIQDC DCMGBIDA MKCODQLA PFARBJHA FKMGRJFB KFJRIQDB AJFIEOFA APMCHFJA CJPFJHQA PHOJQGFA OCIPJNFA RFLODGEA ALDGAOLG PLAROEJA FMLPGFQC OLIBRNEA OFANJOFA CIDPGNFA CPDNJINA EAQFMFLA KRAJGNFA CQDNJOEA QJAIFPEB ARFODOFC MCRDBLFA EMDBPCJG KFLOGNFA RNGCNJHA ERJCGDJA"];
const pools=dailyCodes.map(line=>line.split(' '));
const today=()=>{const now=new Date(Date.now());return Math.floor((now.getTime()-now.getTimezoneOffset()*60000)/86400000)};
const dateOf=day=>new Date(day*86400000).toISOString().slice(0,10);
// A slot is empty (0), a resumable run, or a final time in milliseconds.
// Older "daily" records were best-of-many and cannot establish a first finish.
const slotsFor=day=>data.official?.[day]||[0,0,0,0,0];
const timesFor=day=>slotsFor(day).map(v=>typeof v==='number'?v:0);
function syncOfficial(){
 try{
  const stored=JSON.parse(localStorage.getItem(key));
  if(stored?.official){migrateDaily(stored);data.official=validate(stored).official;data.dailyLog=stored.dailyLog||{};data.dailyEnd=stored.dailyEnd;data.oldDailyDay=stored.oldDailyDay;data.centreDays=stored.centreDays}
 }catch{}
}
function storeSlots(day,slots){
 const days=data.official??={};
 days[day]=slots;
 const keys=Object.keys(days).map(Number).sort((a,b)=>b-a);
 for(const d of keys.slice(366)){delete days[d];if(data.dailyLog)delete data.dailyLog[d];if(data.centreDays)delete data.centreDays[d]}
}
function restoreOfficial(b){
 syncOfficial();
 migrateDaily(b);
 const lockedToday=data.dailyEnd?.day===today();
 if(b.dailyEnd?.day===today()&&!lockedToday&&!slotsFor(today()).some(Boolean))data.dailyEnd=b.dailyEnd;
 if(b.oldDailyDay===today()&&!slotsFor(today()).some(Boolean))data.oldDailyDay=today();
 for(const [day,incoming] of Object.entries(b.official||{})){
  if(Number(day)>today()||(+day===today()&&lockedToday))continue;
  const existing=slotsFor(day);
  if(!existing.some(Boolean)&&b.centreDays?.[day]===true)(data.centreDays??={})[day]=true;
  const log=(data.dailyLog??={})[day]??=Array(5).fill(null);
  storeSlots(day,incoming.map((slot,i)=>{
   const item=b.dailyLog?.[day]?.[i];
   if(item&&(!existing[i]||existing[i]===slot)&&!log[i])log[i]=item;
   if(existing[i]||!slot)return existing[i];
   if(typeof slot==='number')return slot;
   return {elapsed:slot.elapsed,since:0,token:'',moves:savedMoves(slot)}
  }))
 }
}
let practice=false,runToken='',rawMoves=[];
function savedMoves(slot){
 return Array.isArray(slot?.moves)&&slot.moves.length<=4096&&slot.moves.every(m=>typeof m==='string'&&/^(?:[RLUDFB]w?|[MESxyz])[2']?$/.test(m))?slot.moves.slice():[]
}
const dailyBudget=600000;
const remainingDay=()=>Math.max(0,dailyBudget-total(timesFor(dayKey)));
const allowance=()=>Math.min(300000,remainingDay());
const dailyClosed=()=>data.dailyEnd?.day===dayKey||!remainingDay()||timesFor(dayKey).every(Boolean);
const nextDaily=()=>timesFor(dayKey).findIndex(t=>!t);
function endDaily(reason){
 clearInterval(tick);syncOfficial();
 if(dayKey!==today()||dailyClosed())return daily();
 const row=slotsFor(dayKey);
 if(reason==='timeout'&&runToken&&row[level]?.token!==runToken)return daily();
 data.dailyEnd={day:dayKey,reason};
 storeSlots(dayKey,timesFor(dayKey));save(true);daily()
}
function finishDay(){
 const d=dayKey;
 confirmAction(tr('Finish for today?'),tr('Your score will be saved. You can still practise all five levels.'),tr('Finish for today'),()=>{
  if(d===dayKey&&mode===3&&['daily','finished'].includes(phase))endDaily('finish')
 })
}
function selectDaily(i){
 if(dayKey!==today())return daily();
 syncOfficial();
 if(dailyClosed())return start(i);
 if(i!==nextDaily())return;
 if(slotsFor(dayKey)[i])return start(i);
 const d=dayKey;
 return confirmAction(tr('Official attempt')+' · '+tr(dailyLabels[i]),tr('The clock starts when you reveal the face.')+' '+tr('Time left')+' · '+fmt(allowance())+'. '+tr('If time runs out, today’s challenge ends.'),tr('Start'),()=>{
  syncOfficial();
  if(d!==dayKey||dayKey!==today()||dailyClosed()||i!==nextDaily()||slotsFor(dayKey)[i]||phase!=='daily'||box.hidden)return daily();
  start(i)
 })
}
function beginOfficial(){
 const slots=slotsFor(dayKey),prior=slots[level];
 if(!slots.some(Boolean)&&data.oldDailyDay!==dayKey)(data.centreDays??={})[dayKey]=true;
 runToken=Date.now()+'-'+Math.random().toString(36).slice(2);
 elapsed=prior?prior.elapsed+(prior.since?Math.max(0,Date.now()-prior.since):0):0;
 rawMoves=savedMoves(prior);
 history=[];
 for(const move of rawMoves)history.push(turn(history.at(-1)||initialCube(),move));
 slots[level]={elapsed,since:Date.now(),token:runToken,moves:rawMoves.slice()};
 storeSlots(dayKey,slots);save(true)
}
function writeAttempt(ms,moves){
 syncOfficial();
 const slots=slotsFor(dayKey);
 if(!runToken||slots[level]?.token!==runToken)return false;
 if(ms){
  const log=(data.dailyLog??={})[dayKey]??=Array(5).fill(null);
  log[level]={ms,moves,physical:moves===null,help:!!hint,id:runToken}
 }
 slots[level]=ms||{elapsed:Math.ceil(elapsed),since:0,token:runToken,moves:rawMoves.slice()};
 storeSlots(dayKey,slots);save(true);if(ms)streakPuzzle('3x3');return true
}
function shareable(r){
 if(!r||r!==result||box.hidden)return false;
 // A pattern of their own doesn't leave the device, so it has nothing to send.
 if(mode!==3)return phase==='finished'&&r.kind==='match'&&r.pattern===puzzle[0]&&r.level!==null;
 return isOfficial(r)
}
function isOfficial(r){
 if(!r||r!==result||mode!==3||!['finished','daily'].includes(phase)||practice||r.date!==dailyDate)return false;
 syncOfficial();
 const saved=timesFor(dayKey);
 return dayKey===today()&&dailyClosed()&&!!r.times&&saved.some(Boolean)&&saved.every((v,i)=>v===r.times[i])
}

const total=times=>times.reduce((a,b)=>a+b,0);
const decodeRoute=code=>{
 const path=[...code].map(c=>{
  const m=c.charCodeAt(0)-65;
  return 'RLUDFBz'[Math.floor(m/3)]+['','2',"'"][m%3]
 });
 return [face(path.reduce(turn,solved)),path]
};
// Preserve any Par Five Scramble already started on the day this version is installed.
const legacyPools=["E I J D C A G F K L B H","DC FI KB KD EA KH BG DI JH EL DH PC RL NG QA JA ND JC DL PF OD RI KA RG RC NF OI QD KG GE AM HD GB PA MC EJ NI FK MF GF KI AK NC RA DG AL RJ BL HF FL PL LH JI LM JG MA EH GA LI FJ IM CI CM EI IF JE EB IE HA RF DB JD HC LB FC GM FM ML IA LE IC IB MG DM EK BJ OA PD DJ LD PJ OC AG LF PG RD AJ BI OG QL QI BK QG MD CH KF BH AH NL LG JF HB KC QF OJ CG JM NJ GC EG PI QJ KE MJ JB FG DA MI FB OL HE LC CJ ID DK OF LA EC FH CL FA NA GD CK AI QC","KAK QOD JGMI MKIDB GBL DIM FIQDC PLHE CJNF GOBQF FMLPB EGM DHDJO KIMLI IEHM ODH PHBLF HMFH QFBK JOING CLOF FPMLB NARCJ DRGNB PIDID HPGE CIOC IMK JBKI FPLIO LHPAH JDQC IREC KOJ JNLA DMG AMIC MFRA APIAJ RNDIB GAM FCIC LIB JDI HMDI LPA DHA JBJ PGC LGC QAI ANIDA AOL MJEG CHA MJFA GBM MAHA MAG FKDKG AQAI DHROL IPLHE AIMHE MDAJ GDLEB MDK RIML GQC LHRE AMD CKG LAHNI DCLDA KGFCM NLDIF EBG JFL HAIDL AQMLG IDJMA PMGME BIDK DNDHC QIAG JMK FKMC BIEJ PFMLF RKEC GEPAL HCRA ALPCJ DRCOD IOH KIB MIB FLB MARL QCH QDJCO LHOGE PHC DGFJ EME GOFCK AGPEK ALG GBK JOINB AMGRB HFC DND RDB JDIMD BGF NLQDI REJ RGEC EJBIE JCG BPKEA FAMG RDJ ANLHC IFB GEC ODBRA EIAK IPL GMF ODA JRA MBOA GRMEL NAL MFKH MFC RFQC CMJF DLNA EPCJ RCQG GCOK DAM NGRJC PHDMK KAKGM FBJOA MGOD FRLAH LHNDI LGB GDLCH FKCPD GFPLI RCJ LRMKG OCM RAG ECG RLA JNEAL PAGOB AIOD FRCG FKEML KCHE PNG ODHPJ QJQGN OBL KMDI HMLD GPF JQMJG MJNCM LIRL GEPIE EOE LID LPK QDHD HCJDO DRMEA OJC CRHB JFPB QOC QIAM JDA CPMJI JDOKI HAHEM GANL JRDM IFA LFAJI JPLI AHF HARFH MGA IDC JMGA RMI KHFCM JPMCO GOAG LPEH GOCH FJOFN IFNJ APHA DMEJD FHC DQJH IQDG LRH FRJHA ROD KRCJB CPF CMCHA AKGOK KIA EMLGA QFLE JCIA AIOC KIDM PCK QLOLE JCGE CQBKI COEC CGEHB QMAMG NCOD JQBG QBKGM IMH JCJ LDMF IPIA IFBL JFOFA GML JBGF DOG CQA BLHE LNCMH MGDLC BID DJM PLEJ LNIFB RIRK BGNG KID QEI PFL EMKG HPKF QJAH QDROC QNLEH IPF HCJ NHFJB OKDBJ GBPGE EIB IAG PMFLO KCHEM JBHOJ PJG PJEH AKEMI JQICM PIPKD DKDNJ OKD MHDJ PCRJ IAM DNIE CLFM PMDMC IEAL OJPBI QJH HCK DQCJF LAMG DPF EBLG FKPHD JHD IAJM MECM DKHRB OGFM LAM JDBJ JBH NFH KQDB PICL PNI RHA PKGEA KDPCO PKD BJAM HMLPI AHDOB LPC EPLMA GBJDI NJNDK FKIAO PMHEC FGCMD FOEQA FPEOC AGOL LDRLH LDCJ ECIM IBNJ NEKG FKQD JAOGE QEIM EJF QNELD PAGRC JDJHM LGAMC OLC CHFA QDALA MJAGC LHDM RGFG PKA FIRDA OJDA FAPBK LBGDM KMAJ BQCJH NJD LRDG QKI LOF AQNJM FQG HEBHB EBLF KDCLM KAPE ARI NJEH JDJB KMFK BIEC MCMC OGB AHRL PCJGC IOG FLGBM BOJD JGRH AOJ PCL IDQFC IALFK QNJDH PJOEG PLB REAOF LCGOJ NJIPK FMD DJIM BRDB COFLB RJGMB MKID RIM PBJ JGMB NKGM BLD JPMK JEIBH PIC MKEA RCJH CRHMJ CMG RFH QOKA LGM FPDB EJHEB FKIAH QJEGO LGQG QJD IRDC ELMC KGC GEB HFHRC HFL DAIMG GMANA QHFKC NCOK NDMC KFICH JECG JIF MGE ODKD RMDGC GEKDH OAQOL DIE JGDH FLD FRLG LPMGA MGNH KAH RFJ GOCKC KDJQC MJHPE JGD FKE JOK JFJI JQAI QMEC ARH FJDI JQAOE JIE ERGB QLDKA NAJMI LDAMF HAH CKIA RDMA NCRFA RMF MJDOJ CQMF KIE MHA HFBI PKDBJ OID EGEM CNKIB CJG GOCKH DQNL LHNCM DQIF JMBHC KGEB MAM MFIC KIM JDHE EMKAH KDG FIB LOBKH JFHB COB JNDA KOB DLRG FGD PNCQF MIQL ROAQD CGC MJAGD QLOJ FQLC MIM AKA GBRDK FJF INGC KDCH MJEK PJBPA QNFLO EJQGD OKG MGPLB RDC GEJ OJEKB CHC PGCKG KBMKB FPL AOK CPD LOI NAJ KDC DNL BIMIA NDOG ECGA DRAM HRLB RLQEG ALD PNJ QJB BNID PLG GEHB ICGD IEHD RFG NLIE DIMF KIEBG LNJF AOHOB CQKFM RCGD PLDJ GNDBM DBKM OFNDA GAKC MDMB FJRJE JDK PFG RGB NEBI KEG FJPI EJI HBJHE EOGA ANID EAIOA OFB AIQJ LEQNI QEA JRODM CIM DOLH JMBLM PLM NFPLA FPJNF FCGFA JICOJ JDKMI DGA EAK RIDGA FMKI OJD MLFJ QIA MHCL LFRB NJDK QKCK EGB KCHEL MLBH PJFJ IBJMD PGQMF JQHF RHAH MLM FNLCG PJD QGFJE QELH MDKHE JFM GMJG LPINI HFHBL CQG CHDJ BKBK POF CLEGM OJQOF ARLOF PGB CHM OGC FMLE OIAK QMBJH GFB ARF JAOH CGRBK CJF LFGMJ FMDB HCJEC BJCIE PMKI PALF FMGC CHMGE JDM RGFAL LRMHF COKEK MFI FOCGD GQJMC FHE QJEBM ELCM RNLC NGPJE BKB KPJG QHEAM ICJ FKHFM FNIOK MCL IDPLG DKAQC CIC PIE QJCRG DQOD ELQGO RLEBL LEG LBL CML QFB NJFG JRH LCM PGNC LGFKC PJDOI QFMJF IQOJI RGOLI OEJ ODOD DIMJG NLHA EGPLO IMFMA JGDHE OJH PJF PBG LQD OLAM BHD FHOB FKIOE INAGF EPLOF LFIC QGNG FJH FCLH RBNIB DKE RGCG DHF CQFC BODK GFQFC LEM NFAJ LOH KBJO FKI DKEOG IEK BIC LNJG RMEGA EJC ODKH FLHBJ PFJAH DGEME FID GCPFH IMJ NCGB OLICK KFCM CLNJ MIRKF LQBJ GQJO PAJF RLM GNC NIMGE KQLDB IBM JQIF RMLH AMCI DQMDJ PALH FJCH FQML NLC PEC HRGB CRNJB IBHD QLB GFAJ GEA CJECI PEAL FRKRA HEBG CRFA LHD BQJA RFB PNFJ EAH BKA MKIQD JFQG PLDC LQDBM IRAOD AMKMB DBMB DRIC HEOFI EJQFI KAI PNJCH HOB JAJH AKPOL RJNF DBG EAL PFLD CLD FHALO LNJ MGEL QNECK FHFPE PNLI OFM FCMJ DJEB MLD HRGFJ FIQA JNC JCJH AIOAL HFJ PMD JGC GEME QNJEC GOAMH MCGMH JDPB OHC DCJ QOEA QFJB OFH GEOGD RDA LQDI GRDBM OIDC KEMD LNA RAHBL LHFL PDCLF KDOC FPLO JFK APIME ALHF PCG DJB RNC LPKH AOC KRFGB JAOD DOJE RML DALG POL DGC POAHF LOJE RAOE KGARE FPD LPG FNCIF RDRA CJB HEAM AGQFO MDGE PDAKG MLEG MGEH HBMAG POI CMAMH OAL RND RIC KICJ AHC MGNG FHB OKDKH QJI FBG RCMKA REG GRNDO RLNC RAKBG PFM JOD KCH GAG PLD OCK NFK AKFIA FROKG BHA IND PNCI LROLH AMCKI FAMDA ELA CMIOI QOHBG RJMB MDGC EGDC FLG IBNI GRBGB QDAH KFI RNDMK IDBME KHAH PJAI AHAJ NFM LBI IEJ KIMG LPENA QLHPI RJA ODQAM AJH ODK QJARA CHBJ JOBNG DIRJ BLH QNL CPCMF AOFQA NIOJ DPOD FLRGO OLAG JPDIB NJEJ MKG GQG NLDNF GPKCL NFB OLCG MDGD MEL OIME DIDOD RJB JROJ EAIB NLI LMFL NDIO GFHEJ NLHAM JHC ROCQD KEAK OCMHA ARK MAPE DPCK AMH OFGB DBH AKBK ALFG QMJ PCKH PDMA PLFMH LGEG ROL RHMFA CRFOB KDK KGAKB JEC DLGOL QNJ RJNDC BLHF KODI LQAH ELG BRID AGD LDOH RJBRA GELO KFM OIRJ OFOI COC DQL PNDRB RAJDM QNI AJG FQA BKIE GNG CRDOB RKAI OKCHE FJNFA MLA QGF OIEMF NEA JMCLA EKA LOG FIAPK QAIE RNL ODJ KBJFI EAJ PJEG JMA CKF JAPGE KCIMI NHFJ QMG GEM KGM AIM IANC OLNJG HFOF OHFK EIE JNF DJC CJIM QJA MLDOE LGA ERAI JIB PIRLA ERJEG DAJFN NHF ANALA PIB NCK EMKI FJAM ECME AIRJ QDJGB KDB AMJD QGEK PAH PDA QEJD EGBMI EPBJA RMJF IQLD CGOK DMJE LQNDA ECH FLAOJ MKA QBGM HDQCM FRG CPJBG DAKI RNDA IELPG AGE INDI FBHB RDKME RAJ DLM ARLE DCML PFK GCM PJNDK FGPJC HBGB CRB RGD NLAI ALAGM GCPLG GRIA RGNI RAGF DLPGM FMJB FRC HEB BRDK QFC HEHEA CPLG GDALB EGE IDOA NFND","BKIDRD OICLBPFB ALEOCJDA MAKGFI AOJRNCKB LGNAMGDA MFAJGD HERBLIDA LFGBPGEA FPHBNEA AJPDIF MJCOLA DJCROEC MDQOGF MEIPNHD EOJIDMJ HDCJPF NKGDPB DMLDCJH QHDLBMGA QELMCLDA BIBPDOGA LNAQFOEA JBROBL GOJHDRDA CJFROEA AQEMDCLA QGPFIMJ HOKNFLIA ERMAOJD PLMEKE FPNCJMFA LMLARGC EGBMLIB JDMKELEA OFJRAMIA DOJPELB DLANLC QJPGDB IMBOANA AJMCID NGPIQBJ HMEIPJA GFAPALA JHERCLNA PIDLAG RNJPNFB ANDQIA MCRJIM RGMEIMF PLMKGAGA PIOKMELA DLFMAKN RCMEKGB POLODRIA PGEBIB MFHMDB ANIPJRFA PALHFQFA CNKAGD ELAINC DLFOAPGF NAJAOJE REGMJPFC OGBPJB MLHCMI NDQMKD GECMDAIC GOEAHO LRJGNEC DPDJAJ PCNKHC HNIRFIDA MIEJEPEA JGAREIB HQDBME PJMBKD OJIROJD BIPELB MLGDAJIC GOHCLNFA JHMAKE IMKNAHA GPFBMELA FLNJFMFA RFBQGB MLGBMCG GRMDMLA PGQOLMA BHOFJPGA IAJEHE PMJMHC OLAKGA GCLGEM FOGCLN HOLMJG FBOBLEGD MJPEJIDB EOFCKB FLQIMLA HFQGPJEB FMKFQA JAODBJB LBIBOL KIAMEIA DKNGOJDA DOLIAG AQNHFM CLDIEMA GDOGPNLD GMGCPL LECPDBH QMFCJIFA KRLREA IRDBGODB LPIDRJB AQHMGD RMKDCLF ARHAJMB FGOCIC DCLEBK IQJPNEA CQDJEMA RJFOHD CLRBLDIA JNDMDAK GDQJIMJB MFQIALF IEHNDMJA BQMIAJOA FJBPOIF QDQCJO GQMLQFH KEJOFJMA DKFJGDA JEJRDIDA GQOCJBMC JGDBMJA GAMHEOA OFCPBLGA RNBLIREA OJPDIQEA LQEAJDMA MFBIMD JFPOGQEA GFKPFGA IOAPJOG FALPEA LQDAPEA JGMGEKEA IOIDQJC KRFODG QAMJHBMA FLAHMFB IBOJDMJA GPDCODB PCJFRHA NIFJHM FQGDOIB PODKFI ICMGCOL OCPMDRIC RCRDGDK NLQIPNE RLRNJN EOHCJNA GMDJRGEA EMDLAOF OCNELGC HCOJBOFB MLBHALEA OLEPIDB PDLCJH GOBLNJA KFGOALGB LRGELHB PLCGFLE DNEJICMC JQMALOK MLCPODLA GRJQFMJA OJERNFA PEGDKD LMJCML FCPKPGDA IAKPGE BRDOIPEA QGPDCOB DGMEJG FGOBRLH IPHQEC FBKMCQJA PLDCIOHD AQHMAGFA NCRLMIB CQJAHMGB NLPHAHA MHQGAOLC IDARKA QIFIBML HFKAIA APNJMLA KPIFALF MFGDBQK DOBKRI GBRJRKEA FIMDMA PFIMBJE DAROEIA DRALQEA QAODKB QDMEIOGA EGRJFIDB AJQHOFJA QMEMDA POJQFBIA RCKMIF KIEPAGC DAHRJOFA INHFMJ KEQARLMA AKPEIDA PBOJMB PDRGFC CPKGOKA RMFRIQJC FLPBHBGD CIMELDI LAHQMGA FJCGMF EPCOELA LFKNEOIA IFOBHB MKGNDJIA DMCHEMG CPJMDIB DAGPBODA QELIOJ FNEGNF BPLFGOB OFCRKMB LALGBM MDGMKGD LHBOLFB ALEOCJEA COBJRMIA KAKGOJ HRDCLA LPOGFL RCGRLDPA HRLRKF JOEAOB IFHROGB DKOIPKD RFNJIMH RECPGEA QALFIE ALRHEME LFCRAOE AQFIRB CQNIEA GAQLGD GFKPLMB HERIDA NIRFAMG DBNHMDB CLPARMHA FLGMKGDB PIEBKG RMBJMJC MJHNGA QCMFAGEC HPCODCJA JODIOHA CNGNDCMA DBOJIE FRAHQELA JFRBLMEA RCIQEK DGECKM JGFQMKFA JEJGMK RGDJEMJA LGMAKMLA KICPCHE LMJPDOFA RJGFJG PJNFCLOA KFHMJMG DHNAJF DNDLCMB LIDPIOEA IAMENKF FOANBLFA AKREMLC PCKIME CKGQGB EALMIEA LQOGFJEA MLIOEODA JDAIDBMA HPKAGC EIMKMFA JGQAMG FBLIRLA QJFQDB KPJAID KDRLMC QIRDJGF LMANKGD MKDANLFA FKQHMFJA PEBLCMGC MKNDIB LQAPFG OKCMDGC QLIDRMJE QJAHBH LQMIBJOA QLFODGA IEAMDJ AJIAHD PMKIPKEA NLHRMKG EGAODGA BMHREA KOAQFM HDHEMD RDBMJIF RGEOEA PJNEAL QAIBPMG IRDJPIB LPFIPD GOBJGPDA REKDGODA BIFLAO DGALFODA IAKAJEA RIQNLCMA RCJMGEA NGFLHRHB PIBQOCG IPHFGMDA QDGPCK GMAQEJMA NJFLDA KHFOIM OLFGDH PMJGMDI EGPGALFA RBGFJCG JAMFQIDA IPAIOFC HFJBHOD ARAGBRD RKHALAHB FMFKGA FKOEKPA HAMHDA KFICPKNA QOCPOJ BIOCLH BGPDAKMB DPAJOD AGCPMDGA FOAKRGA IQNAIMHB MLBMEA AOLHPH FNIAJEOA DJPMFA CHBGDBOA GNKPJIDB GFAOLRB HDGCJHO GCQMFQA QMFGOD AJPAMCI LCODGA EAHPGEB PAKQAJDA KICRDOHB REGFMLMA CGFJBMFB KIDIOJB GBRALGEA RCKGEGA IROLAG OGDAJIEA HPGDKID IOJODH RDOALE KFRBKEA GOLGRAGC AJCNFBM FJGEAME KRJBIDI DBJGDPKA MIPEJFA JPFHPLA FRMLPNFA DALHFO KOAQJD PAIOJRHA RJDLQKB EAHRJA OGOCJA IRFLAGNA FJPGMDKB KAKFRB BJGFMDA NJGBPDOA DPLCMFJA AOLEPEA GAKMEC EJIOJOEA JCOHDHE APJGAMA DQICJBMA DCHBRALA PKCGFPC PFHOGA MLCHOLD MBQEGFJA KMAJGQDA AIDAKH CJFAJFA HPCOKDJA CGPCOKD NJRGNEC KMDAJF AGEKPIEA ROKDLA EAIBJMDA NDBGDJ KFLAMIC CNAQKD JDBJCPHA APAJNKFA CHMDBNJA FPICMDA RLBMDIA IMLNLC DKRJAMA PLFRGNA GEODJHEA KIRCOCJA MIAKOBNG PDCLINDA AOLQGB BKPGPDC JMIFJPG CLCGDMJA RCRGRKD CJGMHEA LIEPBH PEICMHC IPBQGE LQKRLMA MFGOICH MKAIOJE POEANLGA GDCPFB OLRCOEJA EMDPKDA OARGFB EMFJAJ IPCLQNEA FQNHBHA MJNDPBJA MKNFJREA BJFPOIFA BGPOJRFA DOAJDHMA MIMJDCG APIMCGFB JNDPKIFB CLHMKOLA GOFBJHEA PNFLGB PKOLDJIB LHEMKRC EMFCNH QOIFJA DMEPIOGA AIMBID OLCIQHD EGOENJ MHCRKHF DMIROC CNDQGODA FJIAOJE RKGCOA NKDCMH OEQHALF MFLAINFA QHAINGA PJIDIC QGRHDB ODJPBGDA KBGEGE GFJPJH OJIMBG PMCQLIA REBIMD PCLRGA APBQDA DBMLEB MDHPNKEA HMLARGFA KHFIMJFA JDPIEIB IOCJFMFA RMDJRHA RECRGOA CLIDKA JIDAOH LIRBHE JHPFGC DOLCLDA CJROEL FLGPJB FGNFMEA EAJFCM IOAJPKH MCMJFPMA LHFOKIA MLNFKEA KICJROEA NJQAMB OKRDHA LRLHEMA AREOGBO FPEIBK ECRGOL PHNGDA RNJIPMC EODRJHD DLCHBMA PEBOCLA GRJEAQD JAIDOCLA IAPNLMLA LIAPJFKA KGFBMA NGCLOK IAQLDODA BGCRDKC GPBKGFJA RKCGFJE BLIAPJE HFJHRA JCRNKFA JDNLND PDCGFJF BRDJBKMA LFCKMIDA RIMEMD HQBLOJA LIQFMJHA HDRKHFB KPCJFHB FIEPHEB PJQAGFI JDODCNJ RKEICG AQDMEL RCQLDO JBIOKI CGNJOE RGEAODKA BHAPMGF LNFIBPKE LFMAJB QNFLMKFA GRDGMDLB OGQOEKEA CMHPJDB KRJCGMEA NDHBGB PAOFJERA DKEGOG NDPKNLDA KPLGOB MFHAQMDC JOJPING PCKIMEC GOALFHN NDJCPEH DBLIRLEA LAKDMA AMLMAOB OJQHFIB MFCPKHB BQKGMEA CPEOALFA PFAMGFC MCPFHCJA FMEGOCI IBRDOIB OFRKELHA OCKAGB DCKIDOFC GCRBOJGB FRMLND IAPKGFJA CMIFCM EPLAMLGC CKIMCGA FAPMLE EMJBPE DOARHE ALDKMJAG LHRIAMA MHDJQB KMARFLFA OBPFML DAPHQALA HDJPFAG QDKMEJA JDCMHAJB RFJQAIB GFLMJGA OEBLMGA KPAOLDRA OHDIRDLA PIOIQJ POCGEMF JQCJNB FREHALEA ARCGPDC IMKFKOEA RFBRNDA CGFMCPNA NFROHDA PFBJRHFA MEJICN IDQKMLPA IAHOAN CLFHRODA DJPLDI GMFQKIEC IOALGDB ODHDAOA RLOGRDOA IERJFC CMIQFOC PAQFLFH CGROLGA QJRKOEA LCOELHF FQLIMDB RLROFC FNJIRMHA RHOANA LIQDOHB RIFJGRA BHMFJGD BICOBL HMFJPIA REQAJODA QLIPFB OLAGCO FRFBRG NBPJPG MFOJFMLA GMFJFODA CJOKGRDA ECJDPHEA JDNJMJH BIFBMA DRKDPJB KRAQLHEA ANAQKAH RLQHCLB DLQJAOEA KRCNGDLA PHAHRD KDGCMFPB BOCPJD QAQEJOFA OGQMDIC MFKAGQDA PFMLGM KDGMBKD AOBIFOKA IFMJIENA JHRDKA DPOBINEA OGBJAPGE GRHCNC GMDBJHD KBNGOI KRARHE AOLAHB KRJNFJE ERKCMD LDCLMFA AKOBMH KCJMBIC PJNDIC LQIQOD EBMFBLFA OAQAKH BJOEJH HOCIMBHA GCLQMEG PCREJHF JQJCPJE LAOBLD KQMDRJB KIPNBID NECGMD FBOEAGB GMBLFB OEJGOE FJHRNHF CHOFPJDA PICOAJHA PLNANB HFKIBOGA GECMEA DGBPEGA FJQMALFA BRIMID BOAKFI MGDBHROA IAMLHD BPIOBJGA OIQNGAO HPJCKOJ RCOLIRA HBLDHE IMIFBK HNDAGB LHAMGE KFOGQKEA EMFJAMG QJAPDHB LRFBKQMA AOFPKA FMIQDOC KOGQMI OECQOLDA PBGFCG OGNKDAGA GOBOCOK MAQENC GFKNJMHA FPLDHB LRDMBK JDIPOIDA RHDQMD LCHCOJEA MGRFQJA FMDLAM LGOFOB HALOIMHD KRMIBJ ANJPGBOA LNEHEB DPDALFMA EHMFKF HEAKMG JOGDLIF KICLEH QLFRHEA CLBHPD HQGRAOLA AOBIDJ FAOAJPNA OCIOBNHA RBIDLPIA LQOIQDJA BLDBJM QMELGOKA AOFPJRFA RGBHNA NFJREAH KAHMKD HOLRCIDC QNJIMCGA LCOLFRH OBJOHFB INIEGA LHEOJA EQKGOB ANKGPB RODLQAIA HPCGDKC RANLPHA JGPBOJ BLFJIF PIQMKDIA NFCIMDC ALPFJH MICKIE DMCRCNGA JFBKPMLB MHAJEGC NKOKIF IBKFHMF ANBPJH GAOECLDA MJFQGDB QJOFQKA ODMIPLEA AOCLBH CQGFHOB JCJICMH HPEIPLDA OKPGCL KFJCMFLA RDAMLFA CJPMJAIA PLDNDA DRMLCMG PBINFG ERFJFA MELCLH RBGEHE RNECJFA MJEKOF RHCMDH BGDLCGOC PFCJAMFA PMLRDO FLFBHC JAPMLIPA LDIBLA RMHDINHA MLRGMLH ERLECM JQJFBRB IOALAGA LIMBGE CLFRLOEB NAKINAMA MEIOCJMA BLMEHEA LPCJMI LDCKOL JHEOKMA HMJROIDA IDNKGOB RLHECM GRGMELFA EJFCPODB LRMJNLD DIMJQHNA LNDHAMDC OGMHOLC NLFBIM IDNIEOE LDIDCGMD OLODJMEA HMFAJMEA LMIFAOHB GPLOGMDC GNDRMJ FGNECMGA OCJODOEA KODIRBK GPKDAM DMKBGEA OLDMBJ EALDLMEA RECRKE RMCHFM PJOJEGD ECQFIDA CPKQDALA DJHFBI IAHFMF RIAOBHA PDOJPGFA KCMIEC JFIAJOA BLMDQFGA IPFNDLA GAQDOIB QLPLEHB GCQOBJDA PIDJAI RLRAOLE DRKALPGB OLPLHQEA BRJDOHD KCJPOD JPDAQMIA QFKRCG AJNGOHEA APMELGB FKQKFB MKPGFMDA NEJODB GAKFJC NCMGCM JGNEMD DNJOJNFA RGDBHM PCPAHF JAJODLFA GPENIDI IMERJFA DQKIBMD ODNLFL CMGBOGOA JFOGAPEB LQIMFPIA JPICMH OFBQGODA PEKDRIA CIEOELFA FRDLHDA DKIQFMA LRICLGA MFLPNF PDOAOK OKHCLNA DOJINEA LCHELB RKEJEA IOCMHND JDRMCLB PCGPEC OAJEIMC MAIDME RDAMJFGA GPMDCG LCNFCH ROHDLGA AOARNFGA ALMHCRIA LPBNFA NFPOGA FRDIQKD PGAKMEIB RAOLHBMA NJGMEJ CQMAJGA PLIFAL MCQDLGFB OLHCMGDC CIDPBKD DLEGMKFB HMJAKEGB OJDQGMDA EJPIOI KPGPDOB MFKGCLA RMFCLOEA AJEKQFMA BJMJCHB MDIPOLGA IMGQFLIA MHRCJMB GALEMC RICNFJGA FJQBICM LFAJEMDA DKIOBIA JERLEID JRIOCG IFOJIRHA GDPHEALA DLRHBLA OCKGDA RFOAJMGC QAGCMF RIAKEOIA BMJDOJE BKCQMC JCKRGB ECIOIC DLPGMJ ENDMCLDA FRJCOL GMFJHE LFGBOLD FLRMKPFA CLFPGBNA RLHPCMG CJPDBID EODLCMC FJHAKB MJGMDCGB BMFPME ECNLOID NJNGOGB KRINDAH FPAOLE RCKECLGA JMALAH NDPGDAKA LQHOLIB RAMDLPA ARFLOHEA OFRDNIDA MDJCGOK EOJDQBMA HPKQDA LNAJFJ KIROJOFA RJERMKDA QAGCMIF NAJFGD GAPEKGA PCQMGE JOEBJA MLCGDC KMJRHD CMHAQGF OJRAGDA KFBMFJA RHEGMKDA IPDLPLA LBOKCMA JDCMIPCJ LNIFLC DLBIMFC ALGRKFB FPEBJIFA PMLANKMA HRFIBHM DAIMCNA FALRMHFA IFLMEJA DICPBLHA IOAJHM PLCOGQK RGMJMHA LFMAOJB ODGMKDA KGPDOHB RJDAIBOA RFBJHPKA ICKPGNGA DLPOEGDC HDRBIM QCGNHQA PMALFQID RDLHNFRA LGCLCMA EOJGQDJA PIDRLB PBGDAIMD BPDAGODA DRALNJA QHAMDGA EOJFGD AKGALF GRHFMDLA QKGDAMDA IRDAPODA FRHFCLFA EIAQDOG GCJEOKA QAINBMDA LCRECKH GQMJDNJA FLGAHOA CGBGNA GEALMIRB FOBPDA FOGANLGA IMJFJG DAJGRK CMJHFIA QNDBGDA REJERLB HQJFBKMA BGFJGODA BRNGDOGA NGPFHMEA NIEOIDJA DOEBHE FLIDRMJA GOBOFC RLNCOLB APHFJIA RCLNAJ ALELOF LIPBHE JEPFIB MJINAOG LHFCIM QOIDAJ DAPIDK DAOBIE PFBOLA DIBQDH JOJHFIE LAHBMGRB","DBGPAMDBO BJIDPOJIO GDREBJIDO RGCOLCGBM OGAQGFOCN QFIRAMDMJ RALOFLAKM RHMEBJFGA HFAJPOFAO RDBKOFICO GAPMFLFGO OAJQAIOLN AHCGODJCO DAJFPMFAO LPJIDJEBO OGAQGFOCO LQCOLDAJO IPLGAGEBO KRMJRFGAO QGPKADILC RJHBOLFIO JBLAOGDLO AHCGODJCN JGDIPMJIO FPDCGDKHO ERDCPKGDO OJDQJCOFO PIDMJDIEM CQIOCJGAO LRMIPKDCN QCLRDMAMG PKHFALMAO OAJQAIOLO JPKGQCLEO GEIDOJAIO JAREBLGAO PJBRAELAG DCGCRMDAO ERMDRIAJO OJDQJCOFN QAGPFOCOL RKGEOICLN FAJFRMDAO PKGPCLOKO BRMARLDGO BRFAPJHAN RDLICGOCO EAJPDMEAN ADJRAIDMJ CPFAJAKHN PEBLGCMGO DAGCPMDCO FJCGDODCO QJPHADILF ELGAPOLGO CPFAJAKHO NIMKADGJC HAGMELHFO LHMKGDOIO KDCGPODCO NCPFAJHAO JIDIRMJGO REAHOCLFO RKGEOICLO GEIDOJAIN JHDPGMJHO PJHPFIOHO DKFJOAGFO IPLGAGEBN JGALPMLGO IFOQARJAI FBMEAGOCO KDJMBKICO DBGPAMDBN FQLOFJGDO REAHOCLFN IRMLPHFAN NCPFAJHAN ODGQDLOIO IRMLPHFAO KRMIPDLCO PCGMDGCHO OAJRAHEGD RGCOLCGBN JBLAOGDLN PCGMDGCHN FPDCGDKHN GAPMFLFGN PDBPICOBO NLMHADGJF LRMIPKDCO EAJPDMEAO RALOFLAKO LPJIDJEBN RGCOLCGBO DCGCPMDAO FAJFPMDAO LGALRMJGO BRFAPJHAO JHDPGMJHN QDJPCOFOI CGFJAOFAO PEAPLFOEO ERDCPKGDN FALARMFCO RALIFJOFO HRMGRCJDO RDBKOFICN IQFOIDAGO OGRDLBQCO RJHBOLFIN KODGAMLDI PCGMDGCHM PIDMJDIEN PIDMJDIEO RALOFLAKN MJPLAIJNC ODGQDLOIN GPJHQFIBO DCIDRMFCO NIPLGEAGO DKFJOAGFN NIPLGEAGN PKOEBIDLC"].map(line=>line.split(' '));
function migrateDaily(d){
 const day=today();
 if(!d.rotatingDaily&&d.official?.[day]?.some(Boolean))d.oldDailyDay=day;
 d.rotatingDaily=true
}
migrateDaily(data);
const dailyEntry=(day,i)=>{
 if(data.oldDailyDay===day){
  const legacy=legacyPools[i],target=decodeRoute(legacy[day%legacy.length])[0];
  return [target,findPath(target)]
 }
 const pool=pools[i];
 const [target,path]=decodeRoute(pool[day%pool.length]);
 // Pre-update attempts and their records used green throughout.
 if(slotsFor(day).some(Boolean)&&!data.centreDays?.[day])return [target,path];
 const centre='BGYROW'[(Number(day)+i)%6];
 return [recolour([...target],frames[centre]).join(''),path]
};
let dailyDate,result,dayKey,puzzle;
let practiceTimer=false,editorHistory=[];
let intro=null;
const timed=()=>intro?false:mode===3?!practice:mode===5||practiceTimer;
const frameForPlay=()=>frames[puzzle[0][4]];
const initialCube=()=>mode===7?daySolve.start:recolour(solved,frameForPlay());
// A whole cube can't be solved from one side, so Par Five Solve is always in 3D.
const in3D=()=>spatial||mode===7||mode===10||mode===12;
const centreDot=i=>dot(colours.indexOf(frameForPlay()[i]));
const previewedDrawings=new Set();
function tryDrawing(timing=false){
 rememberItem(3,data.drawing);
 if(phase==='free'){editorHistory=history;brush=-1}
 selectCanvasTarget();history=[];rawMoves=[];hint=previewedDrawings.has(data.drawing);homeView();elapsed=0;phase='play';practiceTimer=timing;started=performance.now();
 if(!puzzle[1].length)return finish();
 if(timing)clock();
 play()
}
function editDrawing(){practiceTimer=false;history=editorHistory;free()}
// Render examples, never today's hidden targets. Replay the same legal moves as the solver.
const dailyLabels=[...levels.slice(0,4),'Supreme'];
function visiblePlanes(state){
 const plane=f=>Array.from({length:9},(_,k)=>state[points.findIndex(p=>p.every((v,j)=>v===f(k%3-1,Math.floor(k/3)-1)[j]))]).join('');
 return [face(state),plane((x,y)=>[x,2,y]),plane((x,y)=>[2,-y,-x])]
}
const sampleCubes=()=>[1,14,37,57,84].map(i=>{
 const [target,path]=bank[i];
 return visiblePlanes(path.reduce(turn,recolour(solved,frames[target[4]])))
});
function questCube(i,planes=cubeSamples[i]){
 if(likeHome())return softCube(planes);
 const transforms=['.56 .25 0 .56 0 20','.56 .25 -.44 .20 44 0','.44 -.20 0 .56 56 45'];
 return '<g class="questCube" transform="translate(-26 -26) scale(.52)">'+planes.map((s,f)=>
 '<g transform="matrix('+transforms[f]+')"><rect x="-1.4" y="-1.4" width="102.8" height="102.8" rx="4" fill="#071933"/>'+
 [...s].map((k,j)=>'<g transform="translate('+(1.6+j%3*100/3)+' '+(1.6+Math.floor(j/3)*100/3)+')"><rect width="30" height="30" rx="3.4" fill="'+paint[colours.indexOf(k)]+'"/><rect width="30" height="30" rx="3.4" fill="url(#qGloss)"/></g>').join('')+
 (f===2?'<rect width="100" height="100" fill="#031535" opacity=".23"/>':f===1?'<rect width="100" height="100" fill="white" opacity=".12"/>':'')+'</g>').join('')+'</g>'
}
// One of Home's cubes: soft colours, rounded squares and white between them. In the middle, and 50 across.
function softCube(planes){
 const [edge,wide]=planes[0].length===4?[2.4,45.2]:[1.6,30.1];
 const to=['.56 .25 0 .56 0 20','.56 .25 -.44 .20 44 0','.44 -.20 0 .56 56 45'];
 return '<g class="questCube" transform="translate(-26 -26) scale(.52)">'+to.map(m=>'<path transform="matrix('+m+')" d="M0 0H100V100H0Z" fill="#fff" stroke="#fff" stroke-width="7" stroke-linejoin="round"/>').join('')+
 planes.map((s,f)=>'<g transform="matrix('+to[f]+')">'+[...s].map((k,j,{length})=>'<rect x="'+(edge+j%Math.sqrt(length)*100/Math.sqrt(length)).toFixed(1)+'" y="'+(edge+Math.floor(j/Math.sqrt(length))*100/Math.sqrt(length)).toFixed(1)+'" width="'+wide+'" height="'+wide+'" rx="'+(wide*.12).toFixed(1)+'" fill="'+softPaint(colours.indexOf(k))+'"/>').join('')+'</g>').join('')+'</g>'
}
const softCrown=(x,y,k)=>'<g transform="translate('+x+' '+y+') scale('+k+')" stroke-linejoin="round"><path d="M-18 -8L-12.5 11H12.5L18 -8L8 0L0 -13L-8 0Z" fill="#fff" stroke="#fff" stroke-width="9"/><path d="M-18 -8L-12.5 11H12.5L18 -8L8 0L0 -13L-8 0Z" fill="#ffe062" stroke="#ffe062" stroke-width="3"/></g>';
function softPath(times,next,closed,cubes,labels,crowns){
 return '<svg class="questPath" viewBox="0 0 360 200" role="img" aria-label="'+labels.map(t=>tr(t)).join(' · ')+'" xmlns="http://www.w3.org/2000/svg">'+
 '<path d="M40 176L324 60" stroke="var(--path)" stroke-width="5" stroke-dasharray=".1 10" stroke-linecap="round" fill="none"/>'+
 labels.map((name,i)=>{const active=!closed&&i===next;
  return '<g transform="translate('+(42+i*69)+' '+(152-i*25)+')">'+(active?'<circle r="41" fill="var(--path)" opacity=".5"/>':'')+'<g transform="scale('+(active?1.2:1.04)+')">'+softCube(cubes[i])+'</g>'+
  (times[i]?crowns[i]?softCrown(19,23,.72):'<circle cx="19" cy="22" r="12" fill="#191b20" stroke="#fff" stroke-width="3"/><path d="M13.5 22l4 4 7.5-8" stroke="#fff" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>':'')+'</g>'
 }).join('')+softCrown(318,15,.85)+'</svg>'
}
// The same path with any puzzle on it. `cubes` are letters, painted afterwards by paintCubes.
function gamePath({done,next,crowns,names,cubes}){
 const at=i=>[42+i*69,152-i*25],mark=(i)=>'<g transform="translate('+at(i)[0]+' '+at(i)[1]+')">'+(crowns[i]?softCrown(19,23,.72):'<circle cx="19" cy="22" r="12" fill="#191b20" stroke="#fff" stroke-width="3"/><path d="M13.5 22l4 4 7.5-8" stroke="#fff" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>')+'</g>';
 const layer=(inside,extra)=>'<svg viewBox="0 0 360 200" '+extra+' xmlns="http://www.w3.org/2000/svg">'+inside+'</svg>';
 return '<div class="questPath gamePath" role="img" aria-label="'+names.map(n=>n.replace(/["&<>]/g,'')).join(' · ')+'">'+layer('<path d="M40 176L324 60" stroke="var(--path)" stroke-width="5" stroke-dasharray=".1 10" stroke-linecap="round" fill="none"/>'+(next>=0?'<circle cx="'+at(next)[0]+'" cy="'+at(next)[1]+'" r="41" fill="var(--path)" stroke="none" opacity=".5"/>':''),'aria-hidden="true"')+
  cubes.map((c,i)=>{const [x,y]=at(i),w=i===next?66:56;return '<canvas width="132" height="132" data-cube="'+c+'" data-view="brand" style="left:'+(x-w/2)/3.6+'%;top:'+(y-w/2)/2+'%;width:'+w/3.6+'%"></canvas>'}).join('')+layer(done.map((d,i)=>d?mark(i):'').join('')+softCrown(318,15,.85),'aria-hidden="true"')+'</div>'
}
function questPath(times,next,closed,cubes=cubeSamples,labels=dailyLabels,crowns=[]){
 if(likeHome())return softPath(times,next,closed,cubes,labels,crowns);
 const stars=[[14,126,7],[77,183,5],[105,42,8],[228,26,5],[302,140,6],[349,114,4],[250,181,4],[36,54,3],[139,199,3]];
 const path=labels.map((name,i)=>{
  const active=!closed&&i===next;
  const check='<circle cx="21" cy="19" r="10" fill="#ffe246" stroke="#132748" stroke-width="1.7"/><path d="M16 19l3.5 3.5L26 15.5" stroke="#132748" fill="none" stroke-width="2.6"/>';
  return '<g transform="translate('+(43+i*68)+' '+(182-i*30)+')">'+
  (active?'<circle class="qAura" r="58" fill="url(#qLight)"/><path d="M-31 -17l-6 -3m11 -5 -5 -6m14 2 -3 -7M-31 14l-5 2M-25 25l-4 4M28 25l6 6M30 12l5 1" stroke="#ffe675" stroke-width="2"/>':'')+
  '<ellipse cy="26" rx="21" ry="4" fill="#08377e" opacity=".22"/>'+questCube(i,cubes[i])+(times[i]?crowns[i]?'<circle cx="21" cy="19" r="12" fill="#ffe246" stroke="#132748" stroke-width="1.7"/><path transform="translate(21 19) scale(.46)" d="M-17 -8L-12 13H12L17 -8L7 0L0 -13L-7 0Z" fill="#132748"/>':check:'')+'</g>'
 }).join('');
 return '<svg class="questPath" viewBox="0 0 360 224" role="img" aria-label="'+labels.map(t=>tr(t)).join(' · ')+'" xmlns="http://www.w3.org/2000/svg">'+
 '<defs><radialGradient id="qLight"><stop stop-color="#fff"/><stop offset=".48" stop-color="#fff699" stop-opacity=".94"/><stop offset=".72" stop-color="#ffd75c" stop-opacity=".42"/><stop offset="1" stop-color="#f4db9c" stop-opacity="0"/></radialGradient>'+
 '<linearGradient id="qGloss" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".42"/><stop offset=".12" stop-color="#fff" stop-opacity=".09"/><stop offset=".83" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#001639" stop-opacity=".19"/></linearGradient>'+
 '<linearGradient id="qGold" x2="0" y2="1"><stop stop-color="#fff8ad"/><stop offset=".5" stop-color="#ffde2f"/><stop offset="1" stop-color="#ffa016"/></linearGradient></defs>'+
 [[34,19,1.1],[138,76,.8],[213,155,1.1],[316,187,.97],[174,19,.6],[56,92,.58]].map(([x,y,k])=>'<path transform="translate('+x+' '+y+') scale('+k+')" d="M0 -14L13 -7V7L0 14L-13 7V-7Z M-13 -7L0 0L13 -7M0 0V14" fill="none" stroke="#afddff" opacity=".34" stroke-width="1.6"/>').join('')+
 '<path d="M40 202L321 82" stroke="#d9f6ff" stroke-width="3.8" stroke-dasharray=".1 6.3" stroke-linecap="round"/>'+path+
 stars.map(([x,y,k])=>'<path transform="translate('+x+' '+y+') scale('+k+')" d="M0 -1 Q.12 -.12 .86 0Q.12 .12 0 1Q-.12 .12 -.86 0Q-.12 -.12 0 -1" fill="#ffe24b"/>').join('')+
 '<g transform="translate(315 16)"><path d="M-17 -6L-12 9H12L17 -6L7 0L0 -11L-7 0Z M-12 11H12V14H-12Z" fill="url(#qGold)" stroke="#955109" stroke-width=".65"/><g fill="#fff295"><circle cx="-17" cy="-6" r="2.6"/><circle cy="-11" r="2.6"/><circle cx="17" cy="-6" r="2.6"/></g><path stroke="#ffe753" stroke-width="2" d="M-22 -12L-25 -16M22 -12L25 -16"/></g></svg>'
}
// A day only counts for levels actually completed in the official run.
// Yesterday stays live until today's run closes, even between levels.
function streaks(day=today()){
 const row=timesFor(day),closed=data.dailyEnd?.day===day||row.every(Boolean)||total(row)>=dailyBudget;
 return dailyLabels.map((name,i)=>{
  const earned=!!row[i];
  let active=0,best=0,run=0;
  for(const d of Object.keys(data.official||{}).map(Number).filter(d=>d<=day).sort((a,b)=>a-b)){
   if(!timesFor(d)[i])continue;
   run=timesFor(d-1)[i]?run+1:1;best=Math.max(best,run);
   if(d===day||d===day-1&&!closed&&!earned)active=run
  }
  return {name,active,best,earned}
 })
}
function streakRows(){
 const lines=streaks();
 return '<div class="streakList"><div><b>'+tr('Level')+'</b><b>'+tr('Streak')+'</b><b>'+tr('Best')+'</b></div>'+
 lines.map(({name,active,best,earned},i)=>'<div class="l'+i+'"><span><i></i>'+tr(name)+'</span><b>'+active+(earned?' ✓':'')+'</b><span>'+best+'</span></div>').join('')+
 '<small>'+tr('Each level has its own streak. Solve it daily to keep it going.')+'</small></div>'
}
function leadingStreak(day=dayKey){
 // A harder official solve takes priority even when a lower level has a longer run.
 const yesterday=!timesFor(day).some(Boolean);
 const rows=streaks(yesterday?day-1:day);
 const lead=rows[rows.findLastIndex(r=>r.earned)];
 if(!lead)return {label:tr('Streak'),text:tr('Start a streak')};
 const days=lead.active+' '+tr(lead.active===1?'day':'days');
 return {label:tr(yesterday?'Yesterday':'Streak'),text:days+' · '+tr(lead.name)}
}
function dayStats(){
 const {label,text:streak}=leadingStreak();
 const best=Math.max(0,...Object.keys(data.official||{}).map(d=>timesFor(d).filter(Boolean).length));
 return button('dailyStats','<span><span aria-hidden="true" class="awardIcon">🔥</span><span class="streakText"><small>'+label+'</small>'+streak+'</span></span><span><span aria-hidden="true" class="awardIcon">🏆</span>'+tr('Best')+' · '+best+'/5</span>','questStats','title="'+tr('My records')+'"')
}
function questHome(times,count,next,pending,used,done){
 const date=new Date(dayKey*86400000).toLocaleDateString(locale()==='en'?'en-GB':locale(),{timeZone:'UTC',weekday:'long',day:'numeric',month:'long',year:'numeric'});
 const crown=crownFor(dayKey),intro=crown?'👑 '+tr(crown)+' · '+count+' / 5':count?tr('Official total')+' · '+fmt(total(times))+' · '+count+' / 5':tr('How far can you get today?');
 let html='<div class="questIntro"><h2 id="soloHeading">'+tr('Par Five Scramble')+'</h2><time>'+date.replace(/^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday),/,'$1')+'</time>'+questPath(times,next,done)+'<strong>'+intro+'</strong>';
 if(!done){
  const label=pending?tr('Resume'):count?tr('Continue'):tr('Play today’s challenge');
  html+=button('daily'+next,'<span aria-hidden="true">▶</span> '+label+(pending||count?' · '+tr(dailyLabels[next]):''),'action questStart');
  html+='<div class="questLimit">'+uiIcon('clock')+(pending||count?tr('Time left')+' · '+fmt(remainingDay()-used):tr('5 min per level · 10 min total'))+'</div>';
  if(count&&!pending)html+=button('endDay',tr('Finish for today'),'timerOption')
 }
 return html+'</div>'
}

function daily(){
 clearInterval(tick);syncOfficial();practice=false;runToken='';result=null;phase='daily';mode=3;dayKey=today();dailyDate=dateOf(dayKey);
 const times=timesFor(dayKey),count=times.filter(Boolean).length;
 const details=times.map((ms,i)=>officialDetails(i,ms)),done=dailyClosed(),next=nextDaily();
 const pending=slotsFor(dayKey)[next];
 const used=pending?pending.elapsed+(pending.since?Math.max(0,Date.now()-pending.since):0):0;
 if(!done&&used>=allowance())return endDaily('timeout');
 let body=questHome(times,count,next,pending,used,done);
 if(done){
  body+='<div class="questFinish">';
  if(data.dailyEnd?.day===dayKey&&data.dailyEnd.reason==='timeout')body+='<b>'+tr('Time’s up!')+'</b>';
  if(count){
   const solved=details.filter((_,i)=>times[i]),methods=new Set(solved.map(v=>v.method));
   const method=methods.has(unknownMethod)?unknownMethod:methods.size>1?'Screen and physical cube':solved[0].method;
   const help=solved.some(v=>v.help)?true:solved.some(v=>v.help==null)?null:false;
   result={date:dailyDate,times:times.slice(),details,method,help,crown:crownFor(dayKey)};
   body+=(result.crown?'<div class="podium"><span class="cup" aria-hidden="true">👑</span><strong>'+tr(result.crown)+'</strong>'+tr(count===5?'All five in the minimum moves!':'Minimum moves on every level you solved')+'</div>':podium('Official total'))+'<b>'+tr(dailyLabels[times.findLastIndex(Boolean)])+' · '+count+' / 5</b><div class="clock">'+fmt(total(times))+'</div>'+facts(result)+goBack()+shareButton()
  }
  body+='<h3>'+tr('Time to practise!')+'</h3>'
  body+=slots(1,dailyLabels.map((name,i)=>button('daily'+i,'<b>'+(times[i]?'✓ ':'')+tr(name)+'</b><span>'+(times[i]?fmt(times[i])+' · ':'')+tr('Practise')+'</span>','tier l'+i)).join(''))+'</div>'
 }
 body+=dayStats();
 // The same Help as in Settings and More, opened at Par Five Scramble.
 body+=button('soloGuide',uiIcon('help')+tr('How to play'),'dailyGuide');
 draw('Par Five Scramble',body);refreshDaily()
}
function shareButton(){
 return '<p><b>'+shareName()+'</b></p>'+button('result',(permitted()?'↗ ':'🔒 ')+tr('Share result'),'action')+'<div id="resultSave" role="status"></div>'
}
function mergeDay(day,times){
 const days=data.daily??={},old=days[day]||[0,0,0,0,0];
 days[day]=times.map((v,i)=>v&&old[i]?Math.min(v,old[i]):v||old[i]);
 const keys=Object.keys(days).map(Number).sort((a,b)=>b-a);
 for(const day of keys.slice(366))delete days[day]
}
function start(i){
 if(mode!==3)return openFace(bank[i][0]);
 practiceTimer=false;id=level=i;puzzle=dailyEntry(dayKey,i);
 history=[];rawMoves=[];hint=false;homeView();elapsed=0;phase='play';
 syncOfficial();practice=dailyClosed();result=null;
 if(!practice&&i!==nextDaily())return daily();
 if(!practice)beginOfficial();
 if(!practice){if(elapsed>=allowance())return endDaily('timeout');clock()}
 play()
}
function selectCanvasTarget(){
 id=challengeIndex.get(data.drawing)??null;
 puzzle=id===null?[data.drawing,findPath(data.drawing)]:bank[id];
 if(id!==null)level=moveScore(puzzle[1])-1
}
function dailyTimeLeft(){
 return fmt(Math.max(0,remainingDay()-(elapsed+performance.now()-started)))
}
function clockText(){
 const ms=elapsed+performance.now()-started;
 return fmt(mode===3?Math.max(0,allowance()-ms):ms)
}
function clock(){
 started=performance.now();
 clearInterval(tick);
 tick=setInterval(()=>{
  if(mode===3&&dayKey!==today())return daily();
  if(mode===3&&elapsed+performance.now()-started>=allowance())return endDaily('timeout');
  if(mode===3&&!practice){
   const overall=$('dailyTimeLeft');
   if(overall)overall.textContent=dailyTimeLeft()
  }
  const el=$('soloTime');if(el)el.textContent=clockText()
 },50)
}
function pause(){
 endTurn?.();
 if(phase!=='play'||!timed())return;
 elapsed+=performance.now()-started;clearInterval(tick);phase='paused';
 if(mode===3&&!practice&&dayKey!==today())return daily();
 if(mode===3&&!practice&&elapsed>=allowance())return endDaily('timeout');
 if(mode===3&&!practice&&!writeAttempt(0))return daily();
 pausedScreen()
}
function pausedScreen(){
 if(mode===3&&!practice){
  const body='<div class="questIntro dailyPaused"><h2 id="soloHeading">'+tr('Par Five Scramble')+'</h2>'+
   '<time>'+tr('Paused')+' · '+tr(dailyLabels[level])+'</time>'+questPath(timesFor(dayKey),level,false)+
   '<div class="stageTotals"><span>'+tr('Level')+' '+(level+1)+'<b>'+fmt(Math.max(0,allowance()-elapsed))+'</b></span><span>'+tr('Total left')+'<b>'+fmt(Math.max(0,remainingDay()-elapsed))+'</b></span></div>'+
   button('resume','▶ '+tr('Resume'),'action questStart')+
   button('leave','← '+tr('Back to Par Five Scramble'),'pauseBack')+
   '<p>'+tr('Your progress is saved. Resume later today.')+'</p></div>';
  return draw('Pause',body,'')
 }
 if(mode===5)return draw('Pause',`<div class="clock">${fmt(elapsed)}</div>`+button('resume','▶ '+tr('Resume'),'action')+'<p>'+tr('If you discard this attempt, you’ll lose its moves and time. Completed cubes are safe.')+'</p>'+button('discardTile',tr('Discard attempt'),'end'),'');
 draw('Pause',`<div class="clock">${fmt(mode===3?Math.max(0,allowance()-elapsed):elapsed)}</div>`+button('resume','▶ '+tr('Resume'),'action')+button('leave',tr('End attempt?'),'end'),'')
}
const sliceTip='Middle layers count as two moves. M = Lw L′, E = Dw D′, S = Fw F′. A w means turn two layers together.';
const mergeTip='Opposite turns cancel. R R counts as R2, R R R counts as three moves and four identical turns cancel. Undo reverses your last tap or swipe.';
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
 return official(runs.flatMap(({side,count})=>Math.abs(count)===2?[side+'2']:Array(Math.abs(count)).fill(side+(count<0?"'":''))))
}
function playedStrip(moves){
 const label=tr('Move sequence');
 return `<div class="played" role="group" tabindex="0" aria-label="${label}" aria-live="polite">${moves.length?moves.map(m=>'<b>'+m+'</b>').join(' '):'<small>'+label+'</small>'}</div>`
}
// Camera and previews are independent of puzzle state, timing and scoring.
const camera={yaw:.54,pitch:.42};
let spatial=true,showHidden=false;
// How the mosaics, One Face and the 3×3's Par Five games are being held. The other games each keep their own.
const pageHold={hold:[]},heldBy=()=>mode===12?gameRun:intro||mode===10||!in3D()?null:pageHold;
function homeView(){camera.yaw=.54;camera.pitch=.42;pageHold.hold=[]}
const solveKey='cubeQuest.solveView.v1';
// Older players without a preference have always had the turn pad.
const freshControls=typeof firstInstall!=='undefined'&&firstInstall;
const savedView=getItem(solveKey,null);
let withButtons=savedView?savedView.buttons!==false:!freshControls;
spatial=savedView?.spatial!==false;
let offerButtons=savedView?savedView.offerButtons===true:freshControls;
if(freshControls&&!savedView)putItem(solveKey,{buttons:false,spatial,offerButtons:true});
function controlsTip(){
 // Only play() on an interactive solve reaches this point, never the parrot or an automatic turn.
 if(!offerButtons||withButtons)return '';
 offerButtons=false;
 const view=getItem(solveKey,null);
 if(view){
  if(!view.offerButtons||view.buttons)return '';
  delete view.offerButtons;putItem(solveKey,view)
 }
 const tip=guideText('preferButtons');
 return '<div class="controlsTip">'+button('solvePrefs',tip.replace('{gear}',keyIcon('settings')),'',
  'aria-label="'+tip.replace('{gear}',tr('Cube controls'))+'"')+
  button('dismissControls','×','','aria-label="'+tr('Close')+'"')+'</div>'
}
const prefsDialog=document.createElement('dialog');
prefsDialog.id='solvePrefs';prefsDialog.className='pop';prefsDialog.dataset.user='';
prefsDialog.setAttribute('aria-labelledby','solvePrefsTitle');
document.body.append(prefsDialog);
// Short, filtered excerpts of the owner's turns and scramble, plus the soft rewards.
// One embedded mono MP3 keeps the effects in the same offline release as the game.
const feedback=(()=>{
 const clips={"turn0": [0.119, 0.08], "turn1": [0.37102, 0.08], "turn2": [0.60404, 0.08], "mix": [0.83501, 1.28], "match": [2.21501, 0.81995], "land": [3.13497, 0.52998], "finish": [3.76494, 2.35002]};
 const audioData='SUQzBAAAAAAAIlRTU0UAAAAOAAADTGF2ZjYxLjcuMTAzAAAAAAAAAAAAAAD/84DAAAAAAAAAAAAASW5mbwAAAA8AAADtAADCSAAEBgkLDRETFRgaHiAiJScpLS8yNDY6PD5BQ0VJS05QUlZYWl1fYmVnamxucnR3eXt+gYOGiIqNkJOVl5qdn6Kkp6msr7Gztrm8vsDDxcjLzc/S1Nja3N/h5Ofp7O7w9Pb4+/0AAAAATGF2YzYxLjE5AAAAAAAAAAAAAAAAJARNAAAAAAAAwki6TAPhAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//OAxAAAAANIAAAAAExBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zgsQ7AAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//OCxDsAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV/8bZjRYoY/8J4BMDwZv+lh87VA7DDjjMILIYDDAIFf5pkDDLhCeo6blcAYAAYMEwGNgwCgK+ak+X1Gj/84LEOwAAA0gBQAAABgQTAZEEQGiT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';
 const Audio=window.AudioContext||window.webkitAudioContext;
 const key='cubeQuest.feedback.v1',active=new Set();
 const names={sound:'Sound effects',buzz:'Vibration'};
 let prefs=getItem(key,{}),ctx,bank,loading=false,mix,turnIndex=0;
 const enabled=k=>prefs[k]!==false;
 function unlock(){
  if(!enabled('sound')||!Audio||document.hidden)return;
  try{
   ctx??=new Audio();
   if(ctx.state!=='running')ctx.resume().catch(()=>{});
   if(loading||bank)return;
   loading=true;
   ctx.decodeAudioData(Uint8Array.from(atob(audioData),c=>c.charCodeAt(0)).buffer)
    .then(b=>{
     // Soften just the cut edges of the three 80 ms turns, once per decode.
     // The other effects use separate regions of the same mono recording.
     const samples=b.getChannelData(0),rate=b.sampleRate;
     for(const name of ['turn0','turn1','turn2']){
      const [start,duration]=clips[name],first=Math.round(start*rate),n=Math.round(duration*rate);
      for(let i=0;i<n;i++)samples[first+i]*=Math.min(1,i/(rate*.002),(n-1-i)/(rate*.0068))
     }
     bank=b
    }).catch(()=>{})
  }catch{} // Audio restrictions must never interrupt play.
 }
 for(const event of ['pointerdown','pointerup','keydown','click'])document.addEventListener(event,unlock,true);
 function play(name,ms,offset=0){
  if(!enabled('sound')||!bank||ctx.state!=='running'||document.hidden)return;
  try{
   const [start,length]=clips[name],src=ctx.createBufferSource();
   src.buffer=bank;src.connect(ctx.destination);
   if(ms)src.playbackRate.value=Math.min(1.15,length*1000/ms);
   src.onended=()=>{active.delete(src);src.disconnect();if(mix===src)mix=null};
   src.start(0,start+offset,ms?Math.min(length-offset,ms*src.playbackRate.value/1000-offset):length-offset);active.add(src);return src
  }catch{}
 }
 function stopMix(){
  if(mix)try{mix.stop()}catch{}
  mix=null
 }
 function silence(){
  for(const src of active)try{src.stop()}catch{}
  active.clear();mix=null
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)silence()});
 window.addEventListener('pagehide',silence);
 function buzz(ms){
  if(enabled('buzz')&&!document.hidden&&navigator.vibrate)try{navigator.vibrate(ms)}catch{}
 }
 // A click without vibration. The animated solution plays it longer and deeper in slow mode.
 const slowClick=150;
 function click(slow=false){
  play('turn'+turnIndex,slow?slowClick:0);turnIndex=(turnIndex+1)%3
 }
 function hit(name){
  if(name==='turn'){click();buzz(8)}
  else{play(name);if(name==='match')buzz(16);if(name==='finish')buzz([18,55,24])}
 }
 function switches(parent,anchor){
  for(const k of ['sound','buzz']){
   if(k==='buzz'?!navigator.vibrate:!Audio)continue;
   const b=document.createElement('button');
   b.type='button';b.className='switchRow';b.dataset.feedback=k;
   b.textContent=parent===prefsDialog?tr(names[k]):names[k];
   b.setAttribute('aria-pressed',String(enabled(k)));
   b.onclick=()=>{
    const on=!enabled(k);
    prefs={...prefs,[k]:on};putItem(key,prefs);sync();
    if(k==='sound'){if(on)unlock();else silence()}
    else if(on)buzz(12);else try{navigator.vibrate?.(0)}catch{}
   };
   parent.insertBefore(b,anchor)
  }
 }
 function sync(){
  for(const b of document.querySelectorAll('button[data-feedback]'))b.setAttribute('aria-pressed',String(enabled(b.dataset.feedback)));
  if(!enabled('sound'))silence()
 }
 window.addEventListener('storage',e=>{if(e.key===key){prefs=getItem(key,{});sync()}});
 // Two buzzes for a turn that's been put back, so it can't pass for the short one a good turn gives.
 return {hit,click,miss:()=>buzz([60,70,120]),switches,stopMix,wake:unlock,scramble(ms,elapsed){
  stopMix();mix=play('mix',ms,Math.min(1.15,clips.mix[1]*1000/ms)*elapsed/1000)
 }}
})();
feedback.switches($('voice').parentElement,$('voice'));
const prefsLink=document.createElement('button');
prefsLink.type='button';prefsLink.id='solveLink';prefsLink.textContent='Cube controls';
$('voice').after(prefsLink);translateNode(prefsLink);
prefsLink.onclick=()=>openSolvePrefs(false);
function openSolvePrefs(inGame){
 const resume=inGame&&timed();
 if(resume)pause();
 const option=(key,label,on)=>button(key,label,'','aria-pressed="'+on+'"');
 prefsDialog.innerHTML='<div class="bar"><h2 id="solvePrefsTitle">'+tr('Cube controls')+'</h2>'+button('apply','×','','aria-label="'+tr('Close')+'"')+'</div><b>'+tr('Controls')+'</b>'+
 slots(2,option('buttons',tr('Buttons + swipe'),withButtons)+option('touch',tr('Swipe'),!withButtons))+
 '<p>'+tr('Swipe or drag with the mouse in either mode.')+'</p><b>'+tr('Cube view')+'</b>'+
 slots(2,option('flat','2D',!spatial)+option('space','3D',spatial))+keyboardHelp()+button('apply',tr('Done'),'apply');
 feedback.switches(prefsDialog,prefsDialog.querySelector(".apply"));
 showResetFace();prefsDialog.querySelector('.apply').before(resetPrefs);
 prefsDialog.onclick=e=>{
  const key=e.target.closest('button')?.dataset.do;
  if(!key)return;
  if(key==='apply')return prefsDialog.close();
  if(key==='buttons'||key==='touch')withButtons=key==='buttons';
  else spatial=key==='space';
  for(const b of prefsDialog.querySelectorAll('[data-do][aria-pressed]')){
   b.setAttribute('aria-pressed',String([withButtons?'buttons':'touch',spatial?'space':'flat'].includes(b.dataset.do)))
  }
  offerButtons=false;
  putItem(solveKey,{buttons:withButtons,spatial})
 };
 prefsDialog.onclose=()=>{
  if(!inGame||box.hidden||document.hidden)return;
  if(resume&&phase==='paused')act('resume');
  else if(phase==='play')play()
 };
 prefsDialog.showModal();prefsDialog.scrollTop=0
}
function keyIcon(name){
 const paths={
  settings:'M10 2h4l.7 2.5 2 .9 2.3-1 2.5 3.8-2 1.8v4l2 1.8-2.5 3.8-2.3-1-2 .9L14 22h-4l-.7-2.5-2-.9-2.3 1-2.5-3.8 2-1.8v-4l-2-1.8L5 4.4l2.3 1 2-.9ZM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
  timer:'M19.5 14a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M9 2h6m-3 0v4m0 4v4l3 2m2-8 2-2',pause:'M8 5v14M16 5v14',home:'M4 5v5h5M4 10a8 8 0 1 1 1 7M12 8l4 2v5l-4 2-4-2v-5z',
  hidden:'M2 12Q12 -3 22 12Q12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  undo:'M9 4 3 10l6 6M4 10h10q7 0 7 6v3',hint:'M9 18h6M10 21.5h4M12 2.5a6.5 6.5 0 0 0-4 11.6c.8.7 1.2 1.3 1.3 2.4h5.4c.1-1.1.5-1.7 1.3-2.4a6.5 6.5 0 0 0-4-11.6Z',
  reset:'M3 5v6h6M3 11a9 9 0 1 1 2 7'
 };
 return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[name]+'"/></svg>'
}
function iconKey(action,icon,label,attrs=''){
 return button(action,keyIcon(icon),'iconKey','aria-label="'+tr(label)+'" title="'+tr(label)+'" '+attrs)
}
function turnPad(state,keys='RLMUDEFBS',always=false){
 if(!withButtons&&!always)return '';
 let html='<div class="turnKeys">';
 for(const side of keys){
  const i=sides.indexOf(side),j=slices.indexOf(side),middle=j>=0;
  const badge=middle||pocketSize(state)||mode===12&&gameRun?.o?.hideAll?.()?'':dot(colours.indexOf(gameSeen(state)[faceOrder[i][4]]));
  for(const prime of [0,1]){
   const token=side+(prime?'′':'');
   const action=middle?(prime?'inverseSlice':'slice')+j:(prime?'prime':'side')+i;
   const label=token+' · '+tr(middle?'Middle layer':sideNames[i])+' · '+direction(prime);
   const shortcut=(prime?'Shift+':'')+side;
   html+=button(action,badge+token,'side','aria-keyshortcuts="'+shortcut+'" aria-label="'+label+'" title="'+label+'"')
  }
 }
 return html+'</div>'
}
function previewFaces(indices,state){
 return indices.map(f=>'<div title="'+tr(sideNames[f])+'">'+sides[f]+(pocketSize(state)?board([0,2,6,8].map(k=>state[faceOrder[f][k]]).join('')).replace('class="face ','class="face pocketFace '):board(faceOrder[f].map(i=>state[i]).join('')))+'</div>').join('')
}

function keyboardHelp(canPause=false){
 return '<p><b>'+tr('Keyboard')+'</b><br>R L U D F B M E S<br>'+tr('Press a letter to turn. Hold Shift to reverse.')+
 '<br>R → R &nbsp; Shift + R → R′<br>Ctrl / ⌘ + Z · '+tr('Undo')+(canPause?' &nbsp; P · '+tr('Pause'):'')+'</p>'
}
// Each face is read straight on, with U above the sides and B above U.
const faceOrder=[p=>[-p[2],p[1]],p=>[p[2],p[1]],p=>[p[0],-p[2]],p=>[p[0],p[2]],p=>[p[0],p[1]],p=>[-p[0],p[1]]]
 .map((xy,f)=>points.map((p,i)=>({p,i})).filter(({p})=>p[f>>1]===(f%2?-2:2))
 .sort((a,b)=>{const [x,y]=xy(a.p),[u,v]=xy(b.p);return v-y||x-u}).map(o=>o.i));
// Is it a flick, or are they holding on to it? `still(e)` says whether it's being held: that shows within a quarter of a second. One that's
// still moving fast by then is a long flick, and that's only held once it slows down.
const flickOr=down=>{
 const began=down.timeStamp;let path=[[began,down.clientX,down.clientY]];
 return e=>{
  const now=e.timeStamp,x=e.clientX,y=e.clientY;path=path.filter(([t])=>now-t<=90);const [t,a,b]=path[0]||[now-90,x,y];path.push([now,x,y]);
  const age=now-began,speed=Math.hypot(x-a,y-b)/Math.max(16,now-t);return age>=170&&speed<.35||age>=250&&speed<.7
 }
};
// The side facing them can't be swiped round the way the others can, as no straight line on it goes that way. So it can also be turned like a
// dial, with a curve drawn round it, and so can any other side they can see. `dial(e)` says which side and which way, as soon as it's clear
// that it's a curve, and the turn is played from its start: a thumb's swipe is never quite straight. Anything that might still be one isn't taken for holding on.
const dialOr=(centres,down)=>{
 const angle=(x,y)=>Math.atan2(y,x),less=a=>Math.atan2(Math.sin(a),Math.cos(a));let at=[down.clientX,down.clientY],way,bend=0;
 const faces=centres.map(c=>({...c,was:angle(at[0]-c.x,at[1]-c.y),round:0}));let chosen=null;
 return e=>{
  const x=e.clientX,y=e.clientY,far=Math.hypot(x-at[0],y-at[1]);if(far<9)return chosen||{maybe:Math.abs(bend)>.35};
  const now=angle(x-at[0],y-at[1]);if(way!==undefined)bend+=less(now-way);way=now;at=[x,y];
  for(const f of faces){const a=angle(x-f.x,y-f.y);f.round+=less(a-f.was);f.was=a}
  if(!chosen&&Math.abs(bend)>.9){const f=faces.filter(f=>f.round*bend>0).sort((a,b)=>Math.abs(b.round)-Math.abs(a.round))[0];if(f&&Math.abs(f.round)>.7)chosen=f}
  return chosen||{maybe:Math.abs(bend)>.35}
 }
};
function bindSpace(state){
 const canvas=box.querySelector('.viewport canvas'),rear=box.querySelector('.rear'),badge=canvas.nextElementSibling;
 let model,gesture,frame,previous='',look=null,left=false,turning=null;
 function paintView(move='',fraction=0,from=state,meet=mode===12?hintStars():lesson?.meet){
  model=renderCube(canvas,gameSeen(from),move,fraction,mode===10?look||{...camera,ring:lesson?.ring,side:lesson?.side,match:lesson?.match,meet}:mode===12?{...look||{...camera,ring:gameRun?.ring},meet}:heldBy()&&look||camera);
  badge.textContent=move;
  if(!rear)return;
  const hidden=[0,2,4].flatMap(f=>Math.abs(model.eye[f>>1])<.08?[f,f+1]:[f+Number(model.eye[f>>1]>=0)]);
  if(previous===hidden.join(''))return;
  previous=hidden.join('');
  rear.innerHTML=previewFaces(hidden,gameSeen(state))
 }
 function settle(move,start,end,from,meet){
  // A fast next turn replaces this canvas. Give feedback on commit, never on a snap back.
  if(end===1)feedback.hit('turn');
  // In the games it's a little slower, and there's always enough of it to see.
  const begin=performance.now(),games=!!heldBy(),far=Math.abs(end-start),duration=games?Math.max(far?110:0,(move.endsWith('2')?340:210)*far):(move.endsWith('2')?300:165)*far;
  function tick(now){
   turning=null;if(!canvas.isConnected||gesture&&!gesture.flick&&games)return;
   const t=Math.min(1,Math.max(0,(now-begin)/duration));
   if(t<1){paintView(move,start+(end-start)*(1-(1-t)**2),from,meet);turning=tick;frame=requestAnimationFrame(tick)}
   else paintView()
  }
  if(duration>1&&!matchMedia('(prefers-reduced-motion: reduce)').matches)tick(begin);else paintView()
 }
 // The half stars are painted on, so they come round with their stickers.
 canvas.animateTurn=(move,start,end,from)=>settle(move,start,end,from,(mode===12?hintStars():lesson?.meet)?.map(v=>starTurn(v,move,-1)));
 canvas.again=()=>{if(canvas.isConnected&&!gesture&&!turning)paintView()};
 // A turn shown and taken back, for them to make. The stars go with it, and touching the cube ends it.
 canvas.demo=move=>{
  const out=move.endsWith('2')?900:620,hold=520,back=380,mine=gameRun?.hint;let begin;cancelAnimationFrame(frame);
  const step=now=>{
   if(!canvas.isConnected||gesture||turning||gameRun?.hint!==mine)return;
   begin??=now;const t=now-begin,k=t<out?t/out:t<out+hold?1:1-(t-out-hold)/back;if(k<=0&&t>out)return paintView();
   paintView(move,.999*k*k*(3-2*k));frame=requestAnimationFrame(step)
  };
  frame=requestAnimationFrame(step)
 };
 canvas.refuse=(move,progress,from)=>{
  const top=Math.max(.3,Math.min(.6,progress)),out=progress?0:140,hold=260,back=420;let begin;canvas.busy=true;
  if(calm()){canvas.busy=false;return}
  const step=now=>{
   if(!canvas.isConnected||gesture){canvas.busy=false;return}
   begin??=now;const t=now-begin,k=t<out?t/out:t<out+hold?1:1-(t-out-hold)/back;
   if(k<=0&&t>out){canvas.busy=false;return paintView()}
   paintView(move,top*(t<out+hold?k:k*k*(3-2*k)),from);frame=requestAnimationFrame(step)
  };
  frame=requestAnimationFrame(step)
 };
 // Tip the whole cube round to something out of sight, hold it there, and come back. `show` is told when it's on show.
 // Touching the cube ends it, and it won't start again until the next turn.
 canvas.glance=({yaw,pitch,ring,side},show,then,wait=600)=>{
  const swing=Math.min(750,300+260*Math.hypot(yaw-camera.yaw,pitch-camera.pitch)),hold=1150;let begin,on=false;
  const view=k=>{look=k?{yaw:camera.yaw+(yaw-camera.yaw)*k,pitch:camera.pitch+(pitch-camera.pitch)*k,ring,side,match:lesson?.match,meet:lesson?.meet}:null;paintView()},tell=v=>{if(v!==on)show(on=v)};
  const end=()=>{tell(false);view(0);then?.()};
  const step=now=>{
   if(!canvas.isConnected||left)return;
   begin??=now;const t=now-begin,k=t<swing?t/swing:t<swing+hold?1:1-(t-swing-hold)/swing;
   if(k<=0&&t>swing)return end();
   tell(k>.6);view(k*k*(3-2*k));frame=requestAnimationFrame(step)
  };
  canvas.stopGlance=()=>{left=true;look=null;tell(false)};
  setTimeout(()=>{
   if(!canvas.isConnected||left)return;
   if(!calm()){frame=requestAnimationFrame(step);return}
   // With less movement asked for, cut there and back once.
   tell(true);view(1);setTimeout(()=>{if(canvas.isConnected&&!left)end()},1800)
  },wait)
 };
 // Come to rest from where it was let go.
 canvas.arrive=(basis,time=220)=>{
  const begin=performance.now(),long=calm()?0:time,home=homeBasis();
  const step=now=>{if(!canvas.isConnected||gesture)return;const t=long?Math.min(1,Math.max(0,(now-begin)/long)):1;look=t<1?{basis:betweenBases(basis,home,1-(1-t)**3),ring:gameRun?.ring}:null;paintView();if(t<1)frame=requestAnimationFrame(step)};
  step(begin)
 };
 // Tip the cube back and leave it there.
 canvas.tip=pitch=>{
  const from=camera.pitch;let begin;const step=now=>{if(!canvas.isConnected||gesture)return;begin??=now;const t=calm()?1:Math.min(1,Math.max(0,(now-begin-450)/650));camera.pitch=from+(pitch-from)*t*t*(3-2*t);paintView();if(t<1)frame=requestAnimationFrame(step)};
  frame=requestAnimationFrame(step)
 };
 // Rock the next layer a little way and back, so a lesson can point at it without doing it.
 // `beat` is told when each rock starts and stops, so the letter can move with it. `after` takes over again after three.
 canvas.nudge=(move,beat,wait=700,after)=>{
  let begin,was=false;
  const rock=now=>{
   if(!canvas.isConnected||gesture)return;
   begin??=now;if(after&&now-begin>6900)return after();
   const t=((now-begin)%2300)/900,on=t<1;
   if(on!==was)beat?.(was=on);
   paintView(on?move:'',on?Math.sin(Math.PI*t)*.3:0);frame=requestAnimationFrame(rock)
  };
  if(!calm())setTimeout(()=>{if(canvas.isConnected&&!gesture) frame=requestAnimationFrame(rock)},wait)
 };
 // Play a whole pattern as one flowing move, then go back to where the player is and wait before showing it again.
 // `states` holds the cube before each turn. `beat` is told which turn is playing, or -1 at rest.
 canvas.flow=(moves,states,beat,wait=600)=>{
  // A longer pattern goes a little quicker, and a half turn is one sweep.
  const each=moves.length>4?240:290,long=moves.map(m=>each*(m.endsWith('2')?1.6:1)),run=long.reduce((a,b)=>a+b),hold=420,cycle=run+hold+1900,stars=[lesson?.meet];let begin,was=-1;
  for(const m of moves)stars.push(stars.at(-1)?.map(v=>starTurn(v,m)));
  const say=k=>{if(k!==was)beat(was=k)};
  const play=now=>{
   if(!canvas.isConnected||gesture){say(-1);return}
   begin??=now;const t=(now-begin)%cycle;
   if(t<run){let k=0,f=t;while(f>=long[k])f-=long[k++];f/=long[k];say(k);paintView(moves[k],.55*f+.45*f*f*(3-2*f),states[k],stars[k])}
   else if(t<run+hold)paintView(moves.at(-1),1,states.at(-1),stars.at(-2));
   else{if(was>=0)canvas.animate([{opacity:.15},{opacity:1}],260);say(-1);paintView()}
   frame=requestAnimationFrame(play)
  };
  setTimeout(()=>{if(canvas.isConnected&&!gesture)frame=requestAnimationFrame(play)},wait)
 };
 paintView();
 const surface=canvas.parentElement;
 surface.onpointerdown=e=>{
  if(intro?.returning||intro?.busy||mode===12&&!gameReady()&&!(gameRun?.look||gameRun?.locked&&!gameRun.busy)||gesture||e.button!==0||!e.isPrimary||!surface.isConnected)return;
  const before=turning;turning=null;cancelAnimationFrame(frame);canvas.stopGlance?.();paintView();
  const rect=canvas.getBoundingClientRect(),scale=canvas.width/rect.width;
  if(!(rect.width>0))return;
  // A finger that lands on a dark line means the sticker beside it.
  const under=at=>model.hits.find(h=>canvas.getContext('2d').isPointInPath(h.path,(at.clientX-rect.left)*scale,(at.clientY-rect.top)*scale));
  // When the step is to turn the whole cube, dragging anywhere on the picture does it. With no turn to make, it only looks round.
  const hit=mode===10&&(lesson?.whole||lesson?.done||lesson?.beat||learnAiming()||lesson?.mine&&lesson.solo===lesson.turns.length)||mode===12&&(gameRun?.look||gameRun?.locked)?undefined:under(e)||(heldBy()?[6,11].flatMap(r=>[0,1,2,3,4,5,6,7].map(n=>[r*Math.cos(n*Math.PI/4),r*Math.sin(n*Math.PI/4)])).map(([x,y])=>under({clientX:e.clientX+x,clientY:e.clientY+y})).find(Boolean):undefined);
  if(mode===10&&lesson?.whole)homeView();
  gesture={id:e.pointerId,x:e.clientX,y:e.clientY,width:rect.width,...camera,hit};
  if(heldBy()&&hit){
   gesture.flick=flickOr(e);const seen=new Map;for(const {p,k} of model.hits)seen.set(sides[2*k+Number(p[k]<0)],[0,1,2].map(n=>n===k?Math.sign(p[k])*1.5:0));
   const centres=[...seen].map(([side,p])=>{const [x,y]=model.project(p);return {side,x:rect.left+x/scale,y:rect.top+y/scale}});gesture.dial=dialOr(centres,e);
   // A tap in the middle of a side turns it clockwise. On a 2×2 that's where its four stickers meet.
   const middle=pocketSize(state)?centres.find(c=>Math.hypot(e.clientX-c.x,e.clientY-c.y)<rect.width*.045)?.side:hit.p.filter(v=>!v).length===2&&sides[2*hit.k+Number(hit.p[hit.k]<0)];
   if(middle)gesture.tap={side:middle,at:e.timeStamp}
  }
  // The last turn carries on while the next flick is on its way.
  if(gesture.flick&&before){turning=before;frame=requestAnimationFrame(before)}
  surface.setPointerCapture(e.pointerId)
 };
 function drag(e){
  const g=gesture;if(!g||e.pointerId!==g.id||!surface.isConnected)return;
  // In the games a quick flick turns a layer, and a finger that stays down moves the whole puzzle, wherever it is.
  if(g.flick){
   const dial=g.dial(e);if(dial.side){gesture=null;return playTurn(dial.side+(dial.round<0?"'":''),0)}
   if(dial.maybe&&e.type!=='pointerup')return;
   const held=e.type!=='pointerup'&&g.flick(e);if(e.type!=='pointerup'&&!held)return;
   g.flick=null;if(held){g.hit=undefined;g.orbit=true;g.x=e.clientX;g.y=e.clientY}
  }
  const dx=e.clientX-g.x,dy=e.clientY-g.y;
  if(!g.hit){
   // Only a deliberate, held drag can orbit. Ignore tap jitter and release coordinates.
   if(e.buttons===0||(!g.orbit&&Math.hypot(dx,dy)<9))return;
   g.orbit=true;
   // Turning their own cube round. It stays level, so it can only end up on a side.
   if(mode===10&&lesson?.whole){g.spin=Math.abs(dx)*4.5/g.width;paintView(dx>0?"y'":'y',Math.min(2,g.spin/(Math.PI/2)));return}
   // In the games it goes round any way they like, for as long as they like.
   if(heldBy()){g.basis=rollBasis(g.basis||look?.basis||homeBasis(),(dx-(g.dx||0))*4.5/g.width,(dy-(g.dy||0))*4.5/g.width);g.dx=dx;g.dy=dy;look={basis:g.basis,ring:gameRun?.ring};paintView();return}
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
  const g=gesture;
  const flicked=!!g.flick;
  if(flicked&&g.tap&&e.timeStamp-g.tap.at<350&&Math.hypot(e.clientX-g.x,e.clientY-g.y)<7){gesture=null;return playTurn(g.tap.side,0)}
  if(g.hit)drag(e);
  gesture=null;
  if(!surface.isConnected)return;
  // Let go, it comes to rest the nearest way that's straight, and the keys are for that.
  if(g.orbit&&heldBy()){
   const run=heldBy();
   // With nothing on it to say which way up it is, it can only be looked round, and goes back.
   if(run.o?.hideAll?.())return box.querySelector('.viewport canvas').arrive(g.basis);
   const {path,basis}=nearestHold(g.basis);if(path.length){run.hold=joinHold(run.hold||[],path);if(mode===12)run.draw();else play()}
   return box.querySelector('.viewport canvas').arrive(basis)
  }
  if(g.orbit&&mode===10&&lesson?.whole){
   const dx=e.clientX-g.x;if(g.spin>.4)return mineSpin(dx,g.spin);
   return settle(dx>0?"y'":'y',g.spin/(Math.PI/2),0,state)
  }
  // They can look round their own cube, but it always comes back to how they're holding it. Left askew, the next turn would seem to be on the wrong side.
  if(g.orbit&&mode===10&&lesson?.mine&&!lesson.done&&!learnAiming()){
   const view={...camera};homeView();const home={...camera},t0=performance.now(),long=calm()?0:380;
   const back=now=>{if(!canvas.isConnected||gesture)return;const t=long?Math.min(1,(now-t0)/long):1,k=(1-t)**3;look=t<1?{yaw:home.yaw+(view.yaw-home.yaw)*k,pitch:home.pitch+(view.pitch-home.pitch)*k,ring:lesson?.ring,side:lesson?.side,match:lesson?.match,meet:lesson?.meet}:null;paintView();if(t<1)frame=requestAnimationFrame(back)};
   back(t0);return
  }
  if(intro&&g.orbit){
   const view={...camera},t0=performance.now(),session=intro;
   session.returning=true;
   const duration=matchMedia('(prefers-reduced-motion: reduce)').matches?0:380;
   function restore(now){
    if(session!==intro)return;
    const t=duration?Math.min(1,(now-t0)/duration):1;
    camera.yaw=.54+(view.yaw-.54)*(1-t)**3;
    camera.pitch=.42+(view.pitch-.42)*(1-t)**3;
    if(t<1&&canvas.isConnected){paintView();requestAnimationFrame(restore)}
    else{homeView();session.returning=false;if(phase==='play')play()}
   }
   restore(t0);return
  }
  if(!g.move)return
  if(g.distance>=(flicked?12:Math.max(14,g.width*.055)))playTurn(g.move,flicked?0:g.progress);
  else paintView()
 };
 surface.onlostpointercapture=surface.onpointercancel=e=>{
  if(gesture?.id===e.pointerId){if(gesture.orbit&&heldBy()){const g=gesture;gesture=null;return canvas.arrive(g.basis)}if(gesture.orbit&&(intro||mode===10&&lesson?.mine&&!lesson.done&&!learnAiming()))homeView();gesture=null;paintView()}
 }
}

function play(){
 if(mode===7)return solvePlay();
 if(mode===12)return gameRun?.draw?.();
 if(mode===10)return learnPlay();
 const [pattern,path]=puzzle,r=data.records[id],state=history.at(-1)||initialCube();
 const dailyRun=mode===3,custom=dailyRun||mode===4||mode===5;
 const moves=playedMoves(),minimum=tr('Minimum moves')+' · '+moveScore(path);
 const orientation=[4,2,0].map(i=>centreDot(i)+' '+tr(sideNames[i])+' ('+sides[i]+')').join(' · ');
 const cube=spatial?'<div class="viewport"><canvas width="760" height="760" aria-label="'+tr('Your cube')+'" aria-describedby="dragTip"></canvas><b></b></div>':board(face(state),false,true);
 if(intro)return introPlay(cube,state);
 const goal='<div class="solveGoal">'+tr('Target face')+board(pattern)+'<small>'+(dailyRun&&!practice?tr('Total left')+'<b id="dailyTimeLeft">'+dailyTimeLeft()+'</b>':minimum)+'</small></div>';
 const rear=showHidden?'<div class="rear">'+(spatial?'':previewFaces([1,2,5,3,0],state))+'</div>':'';
 const time=timed()?(dailyRun?'<span class="levelClock"><small>'+tr('Level')+' '+(level+1)+'</small>':'')+'<time id="soloTime">'+clockText()+'</time>'+(dailyRun?'</span>':'')+iconKey('pause','pause','Pause'):
  !dailyRun&&path.length&&!history.length?iconKey('startTimer','timer','Start practice timer'):'';
 const track='<div class="solveTrack"><strong aria-live="polite">'+tr('Moves')+' '+moveScore(moves)+'</strong>'+playedStrip(moves)+time+'</div>';
 const reset=dailyRun||mode===5||!timed()?'Reset cube':'Reset cube and timer';
 const tools='<div class="solveTools">'+button('undo',keyIcon('undo')+tr('Undo'),'',history.length?'':'disabled')+
 button('reset',keyIcon('reset')+'<span>'+tr('Reset')+(timed()?'<small>'+tr(dailyRun||mode===5?'Timer continues':'Reset timer too')+'</small>':'')+'</span>','','aria-label="'+tr(reset)+'" title="'+tr(reset)+'"')+
 iconKey('hiddenFaces','hidden','Hidden faces','aria-pressed="'+showHidden+'"')+(spatial?iconKey('orient','home','Reset view'):'')+'</div>';
 let body='<div class="solveMain '+(withButtons?'padSolve':'touchSolve')+'"><div><div class="solveArena">'+goal+cube+'</div>'+controlsTip()+rear+'</div><div>'+turnPad(state)+track+tools+'</div></div>';
 body+='<div class="solveBottom"><div class="solveActions">';
 if(mode===5||!timed())body+=watch();
 body+=button('physical','<span aria-hidden="true">✓</span><span>'+tr('Matched on my cube')+'</span>','onCube')+'</div>';
 if(mode===5){
  if(hint)body+='<b>▶ '+tr('Solution viewed')+'</b>';
  body+='<p>'+guideText('assist')+'</p>';
  if(doneTile(tileRun.previous))body+='<p>'+tr('Previous score')+' · '+tileScore(tileRun.previous)+'</p>'
 }
 if(mode===4&&id!==null)body+='<p>'+tr('Best moves')+' · '+(r?.moves||'—')+' &nbsp; '+tr('Best time')+' · '+(r?.ms?fmt(r.ms):'—')+'</p>';
 if(practiceTimer&&(id===null||hint))body+='<b>'+tr('Practice only')+'</b>';
 
 if(!timed()&&hint)body+='<b>'+tr('Practice only')+'</b>';
 body+='<details><summary>'+tr('Controls')+'</summary><p id="swipeHint">'+guideText('swipe')+'</p>'+
 '<p id="dragTip">'+guideText('goal')+(spatial?' '+guideText('view'):'')+'</p>'+guidePara('real')+
 (dailyRun&&!practice?guidePara('resume'):mode===4&&!timed()?guidePara('watch'):'')+
 '<p>'+orientation+'</p>'+turnHelp(true)+'</details></div>';
 if(mode===5)draw(tileRun.label,body,'picture');
 else draw(dailyRun?modes[3]:id===null?'Solve':challengeLabel(id),body,dailyRun?(practice?'hub':'home'):'edit');
 // The input layer is independent of whether the optional turn pad is visible.
 if(spatial)bindSpace(state);else bindSwipe(box.querySelector('.swipeFace'))
}
const watch=()=>button('watch','<span aria-hidden="true">▶</span><span>'+tr('Watch the solution')+'</span>','watch');
// Teach the actual outer turns. Folding opposite faces into a slice and a
// regrip gave an extra instruction and the labels no longer matched the animation.
// Generated by tests/lessons.mjs. Keep Daily and Single Cube instant even
// before the first custom solve. Each entry starts with a four-digit face ID.
const lessonCodes="gqqsD 04ssG yttsE 7assI zyssH sso0L syytB sstzK smmrA sggqC mrrsF ssp7J 04p7JG gwwtDB gqo0DL ssr0OL ytp7EJ sszzKB 0mmrGA syyzBK 7atzKI 0assQG gqpsMD 05tsEG zmmrHA sgfzCK mqqsQD hymrAH vbosIE zytzKH zyysHB 7mssMI smkzAK gqq0LD 79psPFI ytp9REJ mfcqCRF g2wbJDB sgytARB zsssBOB ann0ALE 7anxKAI 3mssMAU ssolMFU zto0ELH j9xtBIF zyqeDBU s4d8AJB jmssRMI mllpFPA aqrsRND m9u5FLB sgapOJU 0gd8JGC nyqeCMH app8IOJ hwsrKHDK z3v9FJHB o2xtFBGD pgosEMIE de2oLOID sag7RCRJ 4ptxQJMJ whqsNDKS s4w9CPJB paj9JAPI hzs0OLHE hhgzHCKE zge7PHCJ 6hd0GCLE 8frwCOFK ynmqAKFK 0aqyAKCG gwk3ALDA zzqeEKAS p7psMAICU gwi4DALA sgizPNAK zxvbAKIFT saxsFLOBJ ibbrKMEIC samzPFHCT sm5vOGOGT grouQMDKF lvo2RIDLI hoosMHBGU jsxiCRKIB o3txGDLEL iat1QFOLG 4jvlDKFIU 1aw9PHMJG utbpHJCOG 26ssRDPLS 0my7CRGBJ u4eeCGMCG 4o37GQLOL hfm0JFALH 7avuLIBPK 0sp9FLDIT kfo1DPKMJ geeqDC 04o0LG ynnrEA ssp6NJ 04tzKG ssp9MJ 74ssNI gkkrDA zggqHC 7ggqIC gqosOD 7amrAI 7yyoIB nygqCH 0yypGB u5psGE sgeeMCL nyfzCHK hykzAHK vzuoIBE 74v6IJB yhj9EJA 0gfzGCK 7afzCKI 0ahwKCG 7akzAKI 09qsQFG 1mmqQIA ahh0CLE nyc0CHL zkpsMDH zgd0HCL mqq1QLD vbirAIE ixxpGBF sgj6NAJ artwOFK jxxoIBF vbcqCIE 15u6IJBE j8q5IQLD 49bwIMFK ixw7GBJF b3fqOHCF akw5RLBD 1xxqMIBF 74nwFNIK zkr6NJDH dnnoERIA 18kxKDAI j8u0BIDL m8u5QDLB ynd6QCEJ nucpLMCH 7bi2ELAI segqCQJDL nmrxCDMHK dbw7OBEJI d226MIJAD 1nu9OIJBE onh8IBDNH pbi2AEPIL c9u1NBGFL zbi2OHAEL lyc9FMQCJ p8u3OBLDI e9iwOFIAK 05f8EGPJC ifv7BJPGF 7h3oPLOIE i5e8OCGJE 0fv7MBFJG 58ivOHADK hf91PLAFH e31wOFICK 4lw1MFRLB bsk2EMLAH b2juMHADK inw8OBGJE iy9kJQFOG h3xpALENH ixq9MJQGF saapIS 4oosGU ssrlFU appsIU s44oGS ssqeDU lmssAU egssCU egytHDS 7agqCI 0gssRG smapMJU sspeMCS sa9lIAS 2cosCGU lassOFS gqtxDK zyrlFBU apqeIDU sggpMC sttzKE lmrlFAU zkqsDH yzztEB whrsCHU mrrzKF sa4oNGS ssq0ML ssrkNAS 7mmrIA c2qsGD ssqlNFU smi3LA xnqsAHU mrr7JF 04mrAG sgc2LC dassPI sgmrNA tyytBH 7ap7JI mrtwFK ssqdMDU 4oolFGU ssqcODU zyp7JH 4rrsMF s43iAGS ytrlHFU 4ppsNIU s44pNLU sgd7CJ arrsOF mrqsQF e4ssOCU s4gqPC a11oLIU saarMIS lyyqFHS 5uosBGU mrpsPF sa6zIBS j9rsIF goosMLS s4mrMA sso1QL eaapDIS kgssNDS i4ssOG saaoNIS 4uutKGU 02qsDG mrp7FJ 4oqeGDU z1psIBU 0ggqGC sg4oMGS zzssHE smmoRA s44rOLU sagqRC aqqsRD sgc0CL sm4oOGS fmssNAU smmpPA smgqQC ssriMAS ssqfNDU 04gqCG smmqQA syv7BJ zttsEH egrlFCU i3rsGF mtteDHU egapIDS sabvBIS 4orlGFU 4tt7JE moosOLS sghwKC mppsMIU appeDIU 4otvGEU grrsNF s42cCGS sggrNC sgxnAHS 7btsEI ecosGCU mro0FL sso3PL emssNCU 03rsFG lm4oGFS egqeDCU s43lGAS bvpsBIU 8gssMDS zyo0LH 3iosAGU by4oGES l44oFGS a77pJIU avvtKIU gqqzKD 8dpsCIU mxxtFB saaqOIS sa8eICS e44oDGS 79rsFI sa8dCIS zfrsFH egtzECU 78qsDI s41zGBS sa9jAIS 4ooeDGU s44qMLU 2gssODS 9mssOAU smnxKA yhhqEC l4ssMFS aprsMJS ssreNCS sggoOC aposNJS ssrjOAS syweHCS c4ssMG smj9JA ehtsHCU gttlFHU 0mssPG s42eGCS s45uBGS ssplOFU yto0EL lntsHAU smwhCHS hwqsHD mllrFA gppsOIU lmtzEAU gqrsND mrosRF apqsOJS ssp8OJ samrOA lgssNFS syxlHAS gqp7DJ 04ytBG 400oLGU aoosNLS sso2RL 7aytBI 1assQI eyyrDHS s4apNJU y55oLHU ssr7RJ 4opsNGU applFIU d8qsID ssq7PJ ybbpJHU 9jpsAIU eg4oGDS ytqeHDU edpsICU aptuIEU nxrsHF lmqeDAU laapFIS mffqFC syu0BL appzEIU ssp0NL eassMCU smi0AL ljpsIAU ssoeOCS 4qqsPD lmytHFS 7ao0LI lmapIFS yttyEK z6osGBU 4oqsMGU sgd8JC 4orsOGU mrr0LF z44oEGS 7gssOI s4vbJB 64ssNG aprlIFU sso7QJ gqq7JD att0LE jassRI 4oozEGU 5yapIES 466pJGU liosGAU sau5LB smj7AJ zaapEIS 0misGANIT 0gkzAKRG 7xzzFKIA ttztEBH 7smrJRFT 1xqeFMEMJT 5y9kNIEAS 0y4jGOCGBS hxn9IFJAJT bygkPFJBGU 2atzPMECU 23l7FIPAKT by5wLBMGT a8w5FLEB 05o5EGQL 5ayrCMKQCU 78rsNDI 0ktxIDHK 1xfwJHDAJT 04vqARECLT 5uq7ELOIT 4eeqCPD 3iaeJDAGU 3kqsDMAU 21qsOJPDS 5af8RJCMCU eyysCKFU 0xuqFGNIFT mthzDHCNH 0qlyDCLHFT 06r1QOGDL 4chaLOIDIT 0mm7LFIT 0tqzHAOKI 0mgpNFLET hzslFBHU 4wq7KICOAU 2atlPLMFCU 0sv7BJQG kz4hDGDCKS 5i7qOENJGU 4oq7JMGU 7sn7JRFIT 9vbvAINAGS 79twFKI 2p9jJDAIDS 4tteCOCT 0ywhMCLCG 05qcBLODU 7mmqIQA 7ygqCIC mrtrEKDK 6lpzPOKGF 4jlzHFMBJS 0eeqCLDT 0mm8LFPIT 0gj7AJRG 9m4rPGFS 3uyeFILCIS 04paGAJC 02osPCLT kmsfQNCQDU bkq5DHRLD emqfNDCU 0lrsFPG 46atJEGEU 0rfqFGC 4qrsPND 1sr1AQOLI 0yqvAMKCG 4uvyLHNEU 1b6lOJFAHU dqk3GFJCT gqtzLDL lnrsDKFS 0uxpLEOGU 79qwAJGNJ es2gFGDCS 7azzKBG aor4QGQOL 4zz7BJE dxqsLQNIF 03rzKFG 0qtvIDKHA 472dNIDQLU eetsGCOD 77rmOJAGT 4oqfLNDU mrtzLFL 9ffqAOFB 0yehDOCGC 0nj4KEIAL 08pyHCLOEU 0e7jCLOFKU 7htyHEOI 3vtsMJFJFS 4nzbOJEB 0ggsAGC 7mfmFKMEJT 8mwfDJRCJU 2sspODOFT mkzzQNDKB egyzHBDS 6p9sLDMKIS 3mlrJOLAG lnxrCKHAU 8cwtRLHDS 0sj9DLIFT 7mmsIRA 05ssKBJT 4i8pMJGU 0ketDGNDT 2qteDOFCIT ahbzOJEHU 49d8FJCMAU 04u5GELT lyysFHCS 78psMDI ezztGKDGS 5yarMIES kttrHNDHS aornKALAS 1aysHBNJT drn9BIFJAT 7grsIPJGT 4o9kOAPLIS 0arsQGDQF gezzDKB 4xz1CMFLC cmmrRLFT arreNCMF 0atvNLMBS 4vvpNIOB 02riCLMAS 8dzqAMKBGU 4rp7MFJ apzhGDNJGS 4qq3PLD sytzGCMAK 6yypNGB eszxBDHS gqtyDKA 4otsDMGU 8dtsCPIU 6yp2CQMLGT 8d3eAGCDJS 099vBIMFH 0lr0LFPG 0mtzPKG ftqsANFKS 36wzAGOAK 7fyqKOIFK fmszFKAKS apqgFIDU 0mjlKGAMFU ehxtKCHCU 30vtKPAGU 5ybvBIES 0t5lLFHOI gwxtNDB 0g4oLMGS 24ysHMBMAU 04i3GFLT 7dt8OJRID 8gpeMCDS 7yxqICKCK ajlrFMJS 05osJBLT 0hosRJBLT 4yeeDRFCGS 9jtnFAJAS hyfzQCKH 4oteDGDU 4t5eGCKFS 0zevEAKGB avxkINIAS 0rywFBKRG 5ymqIQAI ajxlDKIFU 7sssCIA 2fj7AJPFH apzxJBDHFS 5ad8JCMCU 2mhuOHDOCU avxlKIFU 14j3NLAQI hmtzDNBMH 20rsPDLS fmqfNDAU 469mGFJU 03dqOALDT 1hfsJDNDC 0nitIOEHC 02o5DGRL 4or1PLOGT 3itsFPLS 15zuIQEBJ gvsyBPJBGS 5yx5OLBH ehqxCKDNDU 05kuLFBLHT gqx3EGCOKU axxtOFB 7wszKFIDI gfxtQANA 1amqQAI gwyxDBK 0rf6JFCGC 04o3GPL jyysRIBL 6hkyNEGAK 9mplOFAU egzzEKAU 4o1xOGQELU 3iqgAGDU 3fqsQFMAU 9yytPFMB 4ppeHDIU 1ffpMBIFA 7xgaFIQJC 4xlrGMFA 7mgpMCI 6hzrLROLHU esasAOIDS ah9pPLIME 4ityGREJU ltrsCHBU 4orjDGEU 4uyvKGEU 2f3pQGDOCT mttsDQD 0qu1GCLGET 9gapOAJU bvwtOKBGU apraFIORJ gll3BLFC 4kkbJPDA aqrlRMDJ nybzJMJHT dyztJMHRLS 0yarLQMIS 4otuNGEU 0mq7PJG hhzhDKHBU 04mpPAG 16qgMJAGT 4uvfNKDGU 2ctsGCGU 4ppzBNIU 4qs7PLDJ 677sCLMKIS msytAQKCU fkrsOAOD 0bssHENLT 4oxsHBHMGU 45w7JOEBJ 6ntyPNEKG 0losRFQG ilxzKGFOGS 3armLOARFS 1av7GCJCH 4eesCJPLD afgqCJDLE 4otkGNALS lmslFQAS cgqeCRMG 7bssHEG htnrEAH 2gplODNEU 79fqFCI 6meeCODQLT egrwFCOK 0yytAGA mxztAEND 0nnqBLFT 78wtDBI 04v4HCLCI ant5FGBMIS egyrDHDS 7uwgGRBKFU emwfCDHS 7llmPFIAL 388pFIOCT evxlJDHAS avweKIDU 77rsEIOJS etqsAHBU 05p7JGE 04q0LRGT 7ydbJDJIT 2cpeHDCGU 5lm9DJAHE atssGBIT 0wq2IAHCLT 4oqkNGQFU 6lrxPDKGF 5ze7CJHE bsqfNLBJDU fntsNHAU 0ogqMDJALT 04nxHFLT 4tssJEL 7yspKEJET 0hhuOKCEG 4imwFAKMGU 0tnrFRBLT 0gqeDMLT 00o8OJGD 7gmrOAI aptyJBGS bvtsCPCIU 4iqqMGRNIS dkkrIDA 19o1FQLI 03pzALNL cegsAGDC amm3BGFBT aprnIPFU fskfQFRCGS bwq3HPLD 1btsNEI 3unjFLAOFT 8y4eLRCLDU gwssKDKA arqsQOF 7ampOFJT 1gssQOI 5a79IEIOGT 7apaJQIT 3mp7JMAU 7lftAQLDJT 04v7JGB 79pnAJOFU 4ml3GFND aqq2RLD 4rp9RAIT 4sgpMCMAU hmgsQAHB efszHFRKH aqkqQGAID immrPLFT 7mveMEJMCS 2sisAOCQDS 7yssFMI 8j9lCJIFJU 0gsrLROJU 1ai2QCLBI dghxOJNJC 7qkrCJFT lnzrHCKAU tytzBMH 3t9mCJHFBU mrtsGMAT 1kiaDNJIFT 0hdbCJGEC gprlPJAS 4o7pPIMDG adtvDNFJBS 1mflNJDOEU 2ssrERFHS imssPOG 0qq9RICLT mrt5FPLF 2ycrFPDCKU mptaIFOJG 0lpsPFG 0yosDRFG 7gbvEJOI 4cgpLMJC 47fpRMCMIU 2ibpIQDLS lntzEHAU 5lrxCMKHAT 79prAJNL 5vpsENIU eyssIMCU 4we8IDIDCT 3mrlARFS 9y4pPFPNLU lmysBKAU 5u7lIAERLS lszzFMKB 7yzqJEPNL hvysJHOJHT 7as7IQJ 5xkeFAMEAU ejryEICOK 4weqGODCT 0mzzBHMI cwzzGDBL gzzlKFHU 05uoIEBG 0aszNGLNL 1kwtMBID 4nk4JEAK bzqsAOHAU 044rBGMLU gqr4ODPL 04pbLQIT bvtbBIFMIT atqhLPKCS 3mypRAKAU cgehCMGC hyrlAMH brryBMHDB 2y8oKFKIES 04u0BLG 0llrFGA lyytFMB 03osMALT dmaqPIMJU 2gq8PCOJ a7zzIEKU 2eqsDOCT bztsDMHCU ap8eJQICS jlnxJAHFT 0mj9JGA 00pzHRLAT eestCODOAS 05q8OJGE kyssEIDGS 5tbpJHBU 0gq7RGPJ 2aapODIS 78tvODKI fotwCGEJAU 7f4eAJMGCS 489pIQOCT 0weqDGC dcxqPLMIB 7qnlFPCJGT 1anxHNAG 7gytOBI 0yssCMLT 3oslNFICGU 4rreCMF 7f7pJPOIF asgqJDMFS adwnFKPIU 07rsRMEJFS ap2mBJGAGS 79r3GANCH 7qhqCGDI 3y01KGOALU jlmsDJFAT 7ntsKMI ajr3GMJRIS 4pqwFKDOJS iyyrROGB lsrsANCFS 499jAIMF 4rq5MFPL 7ljxFIBKC 04riLMAS by3lGAES esmfCLRDKU ehllEOAFGS 7llrFIA ltxtKCHBU gpsbCPIMJS 02rsQCLT 4ffpMFC mtssDHFU 0lltALFT 04tvGPK 2p8pBOJDIS 7aarJMIS bvrzMBEIU 8dteCIDU 04apIMH fnqhFQKCS 4xxtMFB 0gi4ARLG 9dbnFJPIAS 2uylDLHAS 9iqgHAGDU 4ttsJME 7avpEGEBI 04r7GRJ ecxtOKGCU 4uxlKGFU 4ffqDRAT 4pdqCMIAU 2jklOAJDGS 04rjGOAS ill5OFLGA att2RLE 4tq2NDRLE 2goeOCDS 2h6pJRCHU 5vrkINAES 4oqqMGNIS ceezGCKD 4q2pNLMJCT bjwgEJCHS 4rqsQMF 7k7dCIMDI 7sj8FPJIT 5zs7JHE 7mytMBI 0bo8IOJEH gkmlDPAL aps4JCOGT gqnaJDCJA brrzHAOAU fmytHNAU 7atjJPIOFU 4r7aRFAIDT 4b8eINIDU iylfQDOGC 2hzsHRKCU 0kkrDGA 7rreOCLFS adweJAHCS aym2EALEA 78qyBHAJT 5uqlELAS dg8zIOIPJT ahgbGDBQIT ahh2LEC 9l9pJAOF 2dpzCHDIU 7mw5MLBI 0hoeOKCMG bwqsMHD 03e0ECLFG getzCNAK lsssGOFS 2ggoOCODS 06ssPIODH 9n5qKRGFS 0axtFNBDG 0shwKGRC apreMCJS 3frsRAMFS 2hqsAOHCU 79fkRFJCI 04soLNJ 1gfzQICK 4zozEIQIBU aqwtBRDB 7yrlFAMI 7tvtBGEH 2grjOADS 003pPIDLHS 7weqICDI 47alMAIOCT deyeKDOID 3mmtOBLALU 0mytOBG fsqlNFQAU 7bhqECI 7hnpPEAI 0dpsIMLT 0hhqBLDT aoreNLCS 5k2qRDODGS 3nsvEMAMHT 4vrkLEJEAS 4nn7AJE 4tbxMGBKHS bvrlBIFU 2ipsQDLS bvreBIDU egseCQDU by4rOLBU 2jqsPNCIU 3itgDAGDU avxtEMJS 78krDAI 7ghwKIC 2cpnDLNGEU 789mCOJFAU 0gsuKPJNJ 8beqCMDQCT irf9NJCGF aflpQEPDAT 043zPGCK 4cefLMCPL 7gtzEOI bzs2RLHE bytlLMFBU 0ss2FRLDG 08ywNDBKG lotsGCGBU 0aspNLNJ gttsFPE 5uqeELCS 42wsOCIEGT 7aj9JAI 4bbpJOE 4nb7JEMJU asmrFMDS eyrlAQDS ftqyKAKFHU 4prlQJAS 4oplOGFU avwnOIAJIS apqfEIDU azzlBOCKS 4osrLMJ 188rOJCMIS gvxlPJHAS 05rjEGOAS 78wsKECJT 02q7JDG 2qkrAPEHF 4iwhGDKU 4wx9KPODL 46bvLBIS buwhLCHDS 3aeuRFOHDT 05tzKEG 9m4tCMLBU 0sluRGCKB azbzCPIBKS 5uqdBFGEU aqqzEOF eywzDHBS 7yypNIB 2j1pNLCIU 04vbIELT 59q1NGAOAU ajgqIMFGET 00osOGD 03qsNALT gprsROIU 7mkzIAK 4rrzBMF 3iqeFLCS 2mqjPNFCU 03dbCIDLBT 5yv7GEKIT 5ovyBENKGU 9gr2MPGMFS 4chzDMBLS egxlADHS 78esCQDJT 082sDQGMLU 02w7BJDG 6mm7QLFIT 2m4oODGS aorkQGFU eywfCLDLU 02qzKDG 06bvPLBIDS 2garRJQCU szztKOE 03rxDKFG burwGPMKGT 4sypGBPH av4eAOGJCS 0jyrIOBLG 4utyLBNJU dnnqRERIA 8drzCIOK by8fNJDBU 000tGMLFT dmssPMI 9mgqDOAU 8h3rLPGDKS 2crsICHU 8gwlQKFPCU nutxGDOKG emwgCNHCS 1mgqNJDT 0ctsALOJGU 79frQDAJT 77qsIOJS ckwtHMID aorlNLAS ez9mJRHFCU abz5LEB aptwMJBS 2gmrAODS 6rhwNFKGC 0grbMLQIT 4cynLPAHS bthqPECH 0aapRGC 2gj7AJPH aqspOJQDL 4hexFIBIDT 4cxnGFKU bvrmBIPFU 8estGCMDAS llxtMFBI 89qsQCOFA 7btzHBJT 3m2eCRGFS 09fqANBG 2nrjQHRFCU 3lrsFMAU 7aqdIMDU 03l9IFLAT 5ymrOAH fmwfHNDAU 5xr8KPIAT fotyNGEAJU 5y8dCIES 1qk3GFJNE 4u8jLQAIS 18qzKDI 4uvtNKGU syzyHNB 7eerCJRDT 7yvzIBK 7mmtFJFT 7ktzFGDKI 4hd8JEJC 0ymrGAG 0ggpAGB 7xrsARJT 04qqLPHNJ 5bqfIQHDBU lmzyBEHDS gnn9RJEA avg2CGDMJS 4jeeQJMCL emmrCOB 0btsQEG gqsfAOFIDU 5ursKOGU gqtwNDK 0amxBKCG 0mmqQGA aqssIORD 0fosRFG 6ggqNGC 0ffpFAGB 2yyrODHS 1mtzNEOI 0xreLCMGF 9ap8PIOAU ckqsPGD lnssEKDS 4rlrIMFA cnzsKOENI 2ggqCODS 4zxzIKMBIT 7fvbFAIFJT 7vwqIOJIS 1c1pNLPGBU aqqeDMCT 7a9lOJFAU 5c3sKMJQGS 7hhxEKIC 7mtzBMI 3m0pQGFMD 7yzzJEIT 0fzwARHEJT 0ghwKGC 2cxvFHDLBS 5ijtJPKFBT 0sgqGRC 0nmsJGEAJ 7gapJOI 0bzoNEGBG 0zpsINLBT 5utvBGEU 6zpsDRFGE ceqsRGD 8fplALOFBU 9pbvLFKBGS 0kqsIDH 2rpsLRDOAT 0sgpMCPG 4fg2DJECK akytRLMDB lktyDOEMK 3nr3AOJEK by5lGERAS 4ozvGELOB 13o6KHFJI 17xtRKINDS 7arjIOAS gsssGPI 09c2FGALB 18wzKDBI 6l9pJBMLCT 033qFGMLU 9jrlAIFU deq8OJID 4syrDHPFS 3ireAGNCS 7nnrEIA 4997RIDAT 9nnxKEAODS 02txDKG ann3LEA 78etMJCRDT 4nn9JEA 2gtvODMK 77krAIOJS mqtxQDK 468dLCIS bp3nJGEAGS 4oreEGDU 7bt7IBJT 7mapIMJU 0gqdRGMDU 0aarLMIS 6qp3CPNLG enzqNKDHDS dnsrRJQBGT 3iqzAGOK 4u3jLHAGS 7gppPJPNL 0m9lGMJFU 05tyEKG 8assRMCU 7uyqRGCKFU 5yaqOIES bvrkEJAS ajyhIPDKU 7sfqKDPBJT 77z5LRBIE mlzzFKB 4rtwMFK bineHAOBLS 0amrHAG bgfkAODKT apqzOEIU gzsfAHKBHS 9yyqOAKU 058pJOGE 79sqHAJHT bvqsHMGU 4sapEIES gwzzCHDT 7yrmFCOAI 7nbpEIMJU 2m19JPODGS 4qq2RLQD 8vzzDJHCS 5wajAIEOCT egmrMAG ajmpBJBMC 18o1DQLI 7mp9MJI cwzqLFPECT 2grkPCMGT 7eq7ICPJT ckk9JGDA 7cqeGDOI 4vvtNKIU gm4qRGQMI 4qtxPDK 0g27GEOLIT actvDNFLBS 6jjpGPEA 7zzrEIOIS 4cvhNDKGU 0retNDALFT 7mn7JFIT 5wqzBEMF ayyhDOFB 4b69IMJE 7yxsIPBL ckn4LCNBL 9mszHOHAU 7mnxKIA gqtrANDC 2tzrHPCKU 1a19JCPBI 1aytQBI 0ssqGOIS 5ysqICQAI 0knxDGAK 469pIPLS 7smqGNFJT 2nbzMCJEIU 7gd8JIC 5cnrFAKOGU 0mi5GAL 04eqCNALT cyyrRMGB 7jrsMJMI 0fqgJAKODU 4kkqQAPD af9rPAMIS 7kkfIARDK 04eeMCLG 497aRAIDT 18mtAKDKI egysEHDS 02sxCLGQGT 0eqsRDG 4ctyLOHOJU 2znpOLHCLU 2bblDIANIU 79p7FJI 7yf8IRJC 2d4pDRNLIU 4bfqCPEMAU anhsGQMEC 16e7CIRJF hwrsKND dew5JGCOJU 4ffaDRIAT 7nssMHEG 09txQFKG 25xpJPDKHS 4ilrFOGU 4r8dRMAGDT dlkrQNIFC 6tzzKEAGA 7yyqMIB sssyBKB dgtzOHNG 4ufeGNCODT 2cxjKCNJBS 0ao7QJG 1aj9JAQI geytKDKB 1g2oLOIMGU 3yi3MAOLA 4tt9MJE 3owwBJFKHS kyyrNDHS bv4fEJAGCS 19owJRAHT 0tnwAIEJH 0so1QLQG 04seLGMCS 6ge7KAGCL 0aczMLDHT 9mapPIFS 1gtsPGEIE ckkrGDA aprtBJML 0mmoRGA 4rpsPMF 79pbAJRIT bvqeEJCS dgssPOI age8JCNAT 4b7dJRHPDU 0rxzHEARJT bvryHMEIU 8d8dCNJAGU 0r97JMALIT 0mo3PLG 77psRID cymqRINFLT 02o0DLG 18srKDKI 26rzBRDLS 9jrgAINCS 5wqsOHD 9t3rIDHKES 9mpeBRDCU 4i8eRLICS 0r9lIAMGF anhqRDRDC 4u7zLQAIAS 041vLFMGBS 0whdDGCMDU 4ttjPOFHU lyzzAKFU dmq3PMLI lygsFGODT bvfqDMJDS 9mrlAPFS 04p9LRIT 47zzNIEKU axxlKHAMF gxxzNEHCT 00rjPGFCU 2mytODODT ajh8PAJFB 5uwtEKOGU 2u3iLADGDS 1bo5IQEL 0wxjDGBPK 4uwtBMGU fm3lQGFCS 0dpzREIOH 7ap8JPIT lssrPAOC 7rl3LFAI 2dxmEHFJAS 9jqzAIOK 4uvlHALS 1hgoKFBJET 0ks8IOJDH 0yp7JQG fnrsANKCS 4ttlOFHU 3garMPANIS 3xxpMHFIB av8fIDRJU apslGFIU 04qdGMDU 2ewtDBMAU 0gc7GCQJ 8dytKCPIU 055pHOIC ad3yRLHEGU 44saEBJEB 468vLMLOIS 9g7yHOAJEU 8gxjKPFCU 20reCPDLS 2hkxKAMHCU 3lqsRMDIE 9mytEOAU 0nj7EGAJ 0szvKGB 6mkyEQLDHT apqrJPML 0yxzGPBL 4ikrAMGU 3iqsMGAU 0eksECLFT 04ysHBG 9jrsARIU 4wsyKPDKA 0sqcADMFLT 3itvAGEU by2eGCES 7gdeJDMCS 7ahwKCI 7htsPEI 8grlFRCU 4pp7JFMIU 9jqsGAHU 2iwzBMEGCU cxrlAMFPG 7lrsRAJT hyrtHDHFKT 4chuGEOC apqhDIDU 4op9NGOJ 7yvtJNLB 3atzPMEAU 0sfjFOBGC adx5GMJGS 6jleLFMCJS gztlAFNCHU 7avbJBI 3jvoIRKAU 5y8vIEAMK 1xkrNAJFT 18ewKDCI 5amrGAMAU lmyzHBFS 4ptuNIEU cgxlARMGB 0ffqALDT 45v9IMEBIT 6astQIBGB 5cweFBKGFU ank3APLE cmheMGQCL 0su7BJQEG fmgqODOAU asseDOF gknxCHFT avwtBOJS 03fqFCG 9jxtEMJDS 3mzuJHEOAU hwtxHDK 0afzNDLHT aptlIFIU 3kkxRKDAI mxssHAHDT 469sJGOL 08srHCLHT 5ykfCPHDS 0azzLGBL dee4JICLD 97rsPAQIU 6smrFNGA 4opzBNGU hzrhNAEKBS 2gapFIES 0jnyOIECLU 7ggtJRDT dgytOHMG allrFPAT adfqDMJS 4oqlMFGU 5sssIEGS iyytOGPB 04olGMFU 2ov3DRMELFB 2zc2JMDMDJA 6g8zJFMHNI 778xAJMICJ iznhNDHOGCH avz8DIFOBJ 0392OJOFKI 3ohnLFAGOC 6rnhMCMFLGA 2o8bAIJDKML hjlrPBNJMC 1jqaHPGAJFC 9xlwFIPIALT 9ankAJOAPGFS ftgfOGFIAKBS 4tynIAILMEI 5q2eCREGMGF 41zbICEPOIU 0z9oDKENLOI 3gsiMHFHAOC 2zo1OKDOGFT 2c32CGALCOL dnegMCIDPDL dxnaAGJFPAI 5f7sERIOIAT 177zQBJMIC cznlJOFOGFA kttmFBOFBI fttfBIJMFCS 87keAEOFJBS 7o4aJCOLFGS 6hftCLNGEC 10hfAOJDMBLS 0zduOKCPEG 0balECRGCK 0iy6GNFMJIB aelbGNAPJD 1djhOLAIDJE 21viFIOBMAU 2fhdOCFOEMJ 8r2sCGQDAMD 0fhoGBRFGA 1qevGAKDIC bthnAKFHMFB ah7tGAHOGAT 1tn2GBFLFKT czk5JOGALE cj8aGAJFMJHU 1lofQCRMGF 1jz2JCMLRIB 3fdlLAHOFCL 3w53GOLRAOD 5fw5FLALAH 1zxyMIMKIEU cqyqCGDOGAS 0x5fDLFGOCGS psmsIDRMIA atx9ICIKFMJ 7ky3JBGDKH 06baOCJGDA 3t41JEMAKOJ 06wzLFMGBL 0nacOBJDHOI bfmnMELODIAT 5snfIMECMB 8sw3MJEMFMK 9kegDOFIDAU 43p4QMFBLB aunbIPFAIND 1gsdOIFPFJE ezr4ODPELI 1zc4JCFIFL 8cf9LDMRCJG 592mIQAGMFH 5czhKAMHJBS 0vbjAIFNIOI iiagJERFOFG 2lbnODAJMFA 0vhiAIOCLCG 8p2wJCLHEIU clktJMFLGA 2p22MAJQEAGS 5gryIMEGMJ 3gcyRFIBMA 1jniMIFMJIFT bqtfCGOPDOG 7r8qRNAMIDS 2a73PCFOJAL 292xMANKMJBU 2lh4PFMCQJFU mpanGDJHPFU 3djqDNALIOC 4wdtNJPODA 9uavIFKALIS 3xbbAIMJIFI 08a7CDRJGC 7xamCGFJOIF izmyLDPHNEA 283zDPMLECU cvbeJRMGCL 0licFIPAKG 9twaANBHMJE 15ycJMHCMEC 5y7xRAIEMK dvfqJDJROIU 4y2rHAMHNDGS dcsgPGFOJH 38h2GAMDGCT 40p4COGNDA 5bnaDJPEHC fx9hOARLDKGU 7tx4GDNDIBI 5aveDMHFCL dp4fOPDLAOF 67jjNFPOGDA aig2IAMJAKGS lohaQLIDMAL isbaOLGMFJU 3d3nDJARFGS 8t3fGQCPDKS 3ollFOARGD 2m78EIOPCJU 3t8jNCHFLBU 6f5tMAELFAT 0faoQJIODH 0e9sOLRECIT 695mANGMDQLU gtexBLMGECI 0js6FPIOJH 2cmxECRKAGU 4mfyQECLEL cwk8BLCGDK 0pe9JOENCJG 5fzkMIEAMDA aqz5AGRNDA krsbDMENEIT 5xprEMJPLD 1bbiMIANBIU 4dfhDGMCRJS 0er4IMKCJGT 2fbxLAMAIMH 4t2xOGJBMEG 1b6cROJDAHU 45xyIBFGFNJ 1c97OJAPID 6vyjMLGDJB 5ub5IEAOGND dpbmFCJIFOI 2ngeDLPMCLD 3hglFLMDCJF 2iqiEICEGDU 1fmaDNICJFT jsbmCRINDIT gjxaIMHJMBI 28luEOHFIAK 21joKDJRMA 6w1tMFALFBT 2czjGOBODCS ioa9GOLOFNJ 1vyvHKDJBMI 1kiuOBMKIFA 2cf8PJDCID 15mgHFJGBODU 47e9RJCNIND 4pg3QIMJAGS af94GCNFMJU bvbbJRBIPDU bey8FHBKOJE bjbwJBIMJI 4h04MRDHLFU dtq5GEGMINH ezgxIEIRKCG dgf4OJDNKC 2lsnLNCODJF 0vb1OJMGCLB 8nreDROEMCU asm8DBQJEA bigmDCMLAMH 2khxBPDGAKH 3tsbJDAOCJD 6oy9OAIKECLT 2ligDCJIOEA 37lkQIDOIAG 4mhuEIEMKA 1uwnMFIFJAT 1u35OLDIPEC 1v9oJAIDMJGT 8qqqRLCODA 0idlLAOFGOC 1i79HMICJMHT 1v1qRIQDMLU 6r1gPLOFRJG 695xKAHOLOI ckfhCKMFGEC jq9tGQJMCNG 6q7mIEMJHDJ 6y1tHLNPJIDS aiqtCOGRMDA 9xtmFBLAOFA 0nu6IOJEHB 9dmkFAJPIOA 6f7yDKRFAGC 18nlMCJFJIT 3d33LIDREBH 17e5IDJBHOHU 2opxJHOLCGU 2ibhCJDKICS dzmgIDODRIA bsnrIEODND 7lynIARIMFG 8fgdIODMCJF ijmsCLFRMJS bm3mMLOGEAS 5oq4HCLMJGU 6nyvLGEOGBS 8jz8CINIPMJ aq9hDIRFCMD 2f68AHJCOFJ 0gobBNLIOJU 3h01HFMFJA 7m3xCGDMKH 8iz9CNLAMKB eqgqPAGBDI 9o2gNFGDLCS 14h7QNLALI hx5bGMJFJFG 9ubqNFGPLMA 2sgePNCLFJU 9ibyJANLMK anbbPJDMJHU 1ip2MRELIF 32ykIAFIOFCT 8rahCKPDNLHU hx5mDOELAGAU 7e8mGFJOGEG 0fu7HMBFJG 6nggDBHOCGC 3gjfRKDOAI 1uloAJFODGU 1q1tMFAJNEA 6iwhHOBGDJ 9xarDOAQJGU 2vdxCJMDHNF 45s8OJGCIEA 4blnAJHMEA 6bhlAGKMCGF 8zefBODRALU 30paCIBGOJ 1621GMEPIDL 056iOEBMJFAU 769yNDLMLIC 7pf9CREJID 6x1sGAMEJGF ahwgFPOFBJ 7gfhEMLCLI 6refMFGCPKG 7fwmAFILMFLU 3bxrOIRKIAU gj3mFOINHAS 7qy3OBLFIDI fwrnFJFRALS subnNFLDGAGS 1f64GMGKDJIS 3sz2HRFHML 28b1MLMCLOF 8wgvLDGCMDCS dxkaAJNFANG 1obsMLGDIME 24z5ODOFIET 6mllOCLGAG 47fbMEHFOIDU 4vbfMFNJDCIS 4qb5GAFMIMD 5p5zMLEGBOD 12wgIORHCMD bft8AGRNJG 2qlzNAPKDI 8lq5NDCMGBT 9cq2RMGMFLS 13dhOCOBJNA 1bw2HMJGEK dm23HMGRLB 8indKFCGDOB 1fmpJDJQFAT 084eOLEOFJI 1gf3OLBGCH 2nbkMCJQEIU 3gwkAGFKOD 4py8EIMIMHD 7i23OGMJDKH htgbAOEJIBI 0h7wJHOIQJ fo54MADLAGFU 8x99JDIMJF 8xzwFKGRHA ady2PGOLFB 4jg9QJMCNGT hrzxGMKFGB ax5hOCRFALA 1zisCJOIEA 3hagFPIMFQJ 6lk2BLCGFBT coakIEJALMH 6tn8GAFHANG hv43GOLOGF 9oeyNFGLMLC 0cjiNCFOGDB a6qzBOLOGBU 2aygOKCKDHS 1xqtNKCOAIF fszbJDOJAGA 88xrMDHJDMF 2r7wRJCOJGF 2wjwKCMDPCGS 79s8MKGFJH 4ypvEIEGNEU 2x6pGNCJOF 8sfwLOIBFIDS mvgtQAOLMAJ 0k4zIAHAMID 18xmDRBQKI 5ptdJHODBIU bgz8GDPMJGB 22dhGDOFCIDT 8z2aDGDRKML 9grbIQHAIOL 2airDGRHMF brz9MDNDIAKT 0zg7LNCELG 0tl5ADJDGAL 19rqCNAMGF 1cvzJMKMLB 3zcnMGRKAGFS bjgaBIFOCJ 07fiRIFOCH 6g3yGBDPMLG 3bhzMDHBOCU 373zFNINHBS 9qeaKFOCIDT 5jdbJODIOBU 6xseAPNFJG lt45IMIDLFAU glxnCIBIMF 77wnARHMGD 20y9CGPJFOB cpyqILAOHAJ gkrhDHOJDJH gsynRAHDMF 8jydLNDLCIU kuhbPICJDJI 8g5qBFGEMJ 8igbJRHECGC 3qwlEHCMHFI 7zj5GEICICL 02l5DQGCLB buerNCIPID 1z7aJAFHOJG 0cnsGCGAOAI 0oqxOGDAKA mwhnLFGQODC 9y43PAOFGCS dtllPAGELH 1v3eKMGCMDI 5xjtIOFKNF bot4OFGOLGC 5syfKMCKMC afwpOPLMBJF 5fsaFGDGFJC ekfsOIFBIEC 2u1jCDGDLBS hls5FPELHE 379qEMEIAJU 2zvgHCJDODC bv8rIAIOJGS 41poCMANCIU hsxyLRHCKCG 07hiAIOLNFB 2ry9QAHRGEKT 6iexPDMLMLG npnzIRAOKAI 6sfrQLFHEHT 87n8RCIDLOB 7jfhJCMGCLH 174kMIEPDLCU 7hzbJDJDBG 4eygFRECGND 6hvxEIBDHFK 5iyjCHREJAS 5vl1JAOKAHD 2phjDQCJBMB be3hODNJDMA 8x2aDGDKMFL kx3hDGCDOBT ir35LPGRFC 66qaRIBJFBH 3un1AGFOLA 1rwxBIMEJOD 6wtpMJQMLDG 1iamMICJFGU 4khdECGEMFC mwbnMHFMCIDT 4dwvAOFKFIU 58fzCLDODCS jknmEHDPIAL 2eeiADIDMFB cxaxCJMHNIF 8fpaCOFAJC ikrrOLQNJD jphfMGCJDKH 7f54QLOIFJ kthbIDQMJDC 11srQMIMJGT 6hkjLNEAMDU 3djyCHMFJMB 1emjPFHOGEA 16zoCQOCGD bs3aLAPAMIT cvmgLCFJOFLT lqagORDJIAL jyxyMJDHNC 0t6vKIEHRB ecmyLDGBRMC aynnLIAMCPFU 2miiBMAFNIS 7ve3GOJDANK 39g3APMDNEL bqkgAREHFK 34qxDRMEAOD 0ayjLGOFOB 10bnFMLAINCU 5bdgMJHECL gvfsOILROJA dtw4DMHKMJG 33j7FAJRMAU 9ktjFLMEMDU 6wv9AGRDAJ 5l13PGMLNLAT ptbbJDMJHOG eqfaFIDRJCG 1q6aHDIPCJFT jmfhRAOLIB 6mggAODOFGC 4k2dPHLDIDU dmr9MGRJPH 3xjhFJPCMFB 5t42IRECLAH 23l2GCKOAJF jxgyBJDJHAT 4ntqIOEBOLU 7d2vIAOHAJS acngLHPCLMB 8tvmIMBEMFCS 1t3qCMRGMEI ctr3JCJMJG 1nxyDIJBINC hqbrKCMAIES 9px4GOBKAHU 5qhnEOCDOJFU 1kg6HEMGFCJ 6r22PKDGCLE 0291PLFAGD 4exjOCPDLB 9g85IFHOAJU 1ufaJDIRNEC 0exvEOGBGD 4dwaHKOELFB 8tjlBOARFJU 1zfmDPNEKI 1gunBNJMCHS bjenBIFOCL 0f82RIMHFL 1b1gHAICMEI fkbkBJFCGOE 3gahRHFIAML 8rmfOJCDLOF bc3xOEPLGBU du3sCGFLOJI 23gkCFIJOEAS 4ng3IAHAINC 47dyCQCJODT 1i9zMGMHCKF 9yqbGOAPOCJ 7q7lIALOBKT 6x3yIEMJFAH 00fbDMLFCMK 2umjDLIRAHS 0wcfDGCJPMDU 0zy5LQIEHB 1dyiCHFJBMI gzfaDIPBLDT 5ryeCKCDOHD bqgkLMHLDJC 4pb8JDQOJIS 8kntHRGDIMD jkabJDMLCKIT 0em5FGCLNA dw45GAFMIEL 35ulBEOCPDS 5jluFNBIOKC 0c45KMJMGAL 1tqnJNIEMDU 08gxBLDLGC 5angJRDOCHB 07flRJFMCJ 7gldOAILRK 4rlnNAIMFC 1ongMJAQFGT iu4sLNLOJGA bptbAEOHLFJ 1kcdJNDOCID hj3yOBJIEOC 8pkwFMALGDL 2wpuIMCEHOF 8owgAKGDPCU 3trdEMAMEGT 28mcFIAPKDI 2onqCKGOBK 9rxfDLRAOFA ctkgRIEALH 2aptPJMLCOJ 3ft1NFKBMFL ddxgEJICIMG 294vAGNBOFL 9g2tRDPLOJI 3sitJFOLIAG 7mtrIRJQNL ch8lIFAKMH amtsIPNGNIT 4t1sJEMKOK cnabAJGOJMA fvhqOFRJIMD 023hDBOGDCS mvbbIOGARJA cvq8OJGAPEC cyggDJAOGDC 2jn8CKOLQFA 7oh9RAJFIC gftlEAPNCGU 33pwRMFOAHT 149vNDHMGDS 6qy3IOQLDIB dtmgIDLODIA 2ro8FOIEGOIT 87t5IDJAMLC 3v5qDIAOJFGS 5hm4JNHEAL 9y1pMCNPGFAS 3m6tMAGQJIU 34xrALCJFMA hjfmJAIMBI jrnbFKIFJA 4gnxHFOAOH fx94MFGDNHF kishAOHBGDU cwaqLMDPGB msntHDHFLOA 4zvvGOCKEC bwnlMAJDJH 4kf5FGNLRDC 2wqxCHKCOAU 1z3qAMRGMEI 1ijnKFMJFAT dtslFAROIE 8u2nKADGDLAS 2i7uLAINECU by35AGAEML 3s2rOLPAHOD 0t0aIOIJCGE 96njGAFNLMA 46fqEOEGOC 1u5uPELPAGU 4lwgMFBPKB 6itxPDKGNCT qtnhIOCKDMA 4gelCMFPOD sw5hDMCMGFCS cny9HMJENJT 8twnBMDHBMJ 0j83DOJMGAL 1c9hJOJDGOA fyrwAHOAODG 4kmmGAOFOIU brqqCGQGEA fw9xAPJAHEU cjzgOBFGOCLS 2rcmAMAGRFC 39ffODNJFIF di3nGFPOAIC 7c23OGMJDNK 37s3OICHOBHU 6fzeHFLCMGF 6x1zGAOLOLG 2k5nGFJRCLHU dysnALAMIQE lqbnMIDPCJG 6kyxQEJCKHT cqzxLCNALB 3idyEAGOCK 8wl8ROAJFIE 5i84IAMLIPF 8nd2AHLBOAL adkbJOIPNA 1bgyCENCJHT 4n4dNJEMFKU hwnlMFKIND 8q8gGMCLDIS 1kxgMJGEAGCT 29a1DLFODIS 11w9JHFMIPJ 9kb9IFMKEL 5l1yIRMBIFK 8o4jNGFLCICU jvtgMGQJNDJ 0ovdNDGOBG qxgnDPIALMB 2c8tIDQLMJ 1w3mKMDAJIA 9rszANKMEAU 3xy8OEICLAT jvhrJRLNCID 27hbICMDPICT 6dllKIFOAH 2q3vPKBGDCI iinmCJGAMFGU 1b6bOJIEPA 0kzeOBJDJG 22iiFCJIOEB 1qmeJFMCMID 2tcfOKDGMCJ 0u7iMIANICIU 1j3zGBDMHMGU 1h5hMDHOGRB acqpNBOJGOB 7t7qPOCJHAU co4yIBPMEGC 5e4dNDHLBOF 6cfaMLNFLCK fus5MFJFAKS buywBQGOBL 66z9HOGNFHE 2v89IPCOAJA 2h69IFIDMJE kqh4RJFCLGD 0uvjOGFOBG 5s78IBMJRH 2hmbGFMEMJD 3eswFIOCIMGS fzy4FMBLPE 3gwwAPBRFHS 2zd8OIJDJND 1fzmIFMKFIU bp2hIDLIDBU gv5bGAHFOLIU 22oyNCMDCMB bo9bGORHCJA 1rzcCMCRIFB ckg5JNKDGCT 7t1pOJCKHBU 3ne3KMCPJH hrfgEMJCHFL 8jfrNQCOJDS nqs5BMFGCNC 4ty9IMKRKIS 1o14MIRDLFA 5n1sAMHALDU 7wvhICMDCI 89ztEALRAKT ahamHOJRFHU 4takBFOJFHU 9g14OLAROLG 44y3CFPJCLD 3jljIPFOAG ew4nFCRLHFU iughDGMFLFCS 9qztLAOAPD 0qz3CNLFCI 07mbLPIFBIT fna5HBLCOLE 1oxcKODGOHB 9g2qJRNGFLS 6svyLDNLGB 66sgDICGOGA 0xzmDALDOEU ppnaJDMJQBI 3p1lDGAJQFS cgygCEHPMIE 0mb0INFOLI 0fnaAKRLFG 11wlBJHFAMI 1tadGRDBJHU 7d95AJMIALB 0x8pMJOQFG 4pt8ANIROJ 0v9eRIJFICS 6pb7GOAJAHS eyenMGMLCLFU 22ewPKDBIA 9rxlLRAOFAJ bw4mQIAGEMF 1p97QMIOCJGS cugsCICHOCI 1wv4OJCENK 5pa7LMIKECS 28tgDCGOCNB iwmhPAGFJEA armyCDMDJOF 7oymCHDLAMI 19aoMGKDJHS hk3gALODHRJ 6l7yFKRFAGC btmtAKCIEMA cfk9EGBJFA lrg5IJMKFCI 2n09MIDCKHS 4l2rPGMIPF 5o1wFKMJGBS 0pgzIOGCGCK cffkMDJFGC 3zswEMAMHDT 6h35LMGMDJD kx5zAGPDALS 7gjmDOCOLIA dp4wLDKGBMG hl9hOGCLEHS 7jsjFIOGAJS 2o12LCORLDGS 17k8HPOGAJF 3nxdEBODMJ 2l8iINCOFNIT 9xbkAIFJAOF 28klDOCNLB dnsxIRJNEJ 1iv3OHMDIDJ 0tg5CRLQEG 7flkMAHFJIT a9xmKHAMFA 2rdyOHCFKIC btgzKDHBOAU 21g3DROCGDHU bme9PNJPHC 04m5AGOAML cr95LRGCLF 3tkmDALMHFAU 2ip9JODKNJU 1vq1NGMJNAU 59s4CKDGEBT 3xg8DJRFCH 2fa9LIDMJPF 22rbDROCNAJ 6g8jNFJBMLT hm9tIJPLMAI 3kfnRDCPKIT egfgFHPDICS 5jgnKGFBIOC 0b9eEHOGDCS 4o31OICQKGS 6fy7NHMIFJ 2g5iGFLCOD agsgCKMFPB 5q8xKMBIEMF mozrBDMHNIU 7fkxRKARFI 7snrKDMAIF 23wvMAHMIFK 0bevGEAKGB mu4bBJCOLGS 2niiBMKFAIS jwazIBJMDID 3k3gNLAROFK 79w3ELGFHB 5la5IAMIRFL fll9QIADMES 7fb9AJRGNCL edy9HCJDOIT 5qrtBHOHMD 1oxeJHEMCJS gyf4DQHFMLA 6kblFIALMGE 21dzDOCHDIU 78tnHDLGMFU 7xkhPFAJIA 9i5kDOGALEU 2ymaDOINFRA 1nhgGDMBNAH 13h9OEOCJIF 2kasMBHCGDC 0efbNJDCGB 57xqRLFHFJS ac9gNLBNFKU 5rjqMIQAGFH 4w7tIMDROIFS 8oq3MLRDOGT 5zb3OJBOLE 6x22BGFLAOLU 8lvaCMGEBIT 1pfoPDMJQFS 58deMKCLMHC fsyaCEJAJOL 7f3gGDOEAIC 8jlgQCMAGDC 2o32ILMCHNIS 6nkeGARLEL 4m8fGNDNHFS 23kfPFJMCOB 3ndaDMKFMJ hlmyOAOAOKA 7snkFBJFOIA 69d8JDCNLAT 18arJCMIMD 0d6iDJIEAOG 5hluGEJPHAJ 5pgjIOCRHCK 5vb5FJAIAOL dkexEIDAKB beymLOCMHDBS 0zuaHFOBJG bngvDGCKCNL dn8xEPIMJEU 4qnyGADMDCU 8cfhHCPDLIS 5gqrDMKANKC 2ce7NCGOLC 22rcPHDQCIU bkxeNAEHBMF prnyHDLNFGA bd22GRMGDL aievQNDODGU dvmrNAPGOJS 34yeARFMAL 16y7KDGOLH 6zgwBEIKAG iyx9GMIKOL chrwMFKQEG 4j4sMAMPLIU auf8PINDGC 6ns5EPGQLE 1hqqCJIEBLA 0j6fEJCIDOH 1y2yGRGDJFT 36jyFNFGMDT 5thjCLOBMEG 3gfvDIEMJC 3ytrCMGRMFAS 6ua8JOIDOCKT 8lxyOCENLHS 6nr8PLFGFJ 9se9OCLBOKB orzmAEHEOLAT 5l2tDLOKHEL puhsIDPJGNE 3ofyFOAKGDC dpzaEJRFBID 3a84FPMDLA 1l03JRAHENJ 4tgdLNDODCI 9pxxDMBHJFS bqmfJCKMDAH 2n7tODJPMDA 9favFPKIALS 2bstMBMKFBS im34OPFGDLT 28hmMHCODLAS kjznGNFKCHU 2qdoPODMJNCU cxzfMFGCLC 3ak5RGDRNHA kq5xGMDMDRCU ktgzBMCMBKG 8y1xHALHEBU 8hepAMHCOC 3p3hDBIALDAU 28mwOFIAKRD 88r2ODRLMCU 3qreJCFMFID 9el8IRNDRIA 4xf4DGNDJFC ay5qJRNGRLS 16emDCJMKAS bllgDBLOEC 01b4EIOJALH 3rtxAGEJGOF 0drcBIDMFLT 1pxcOCFHLFJS elsrJQFRLH 7d4dGERCMID 2f4aLOGFJI 14l9QMIPAJ lsn4FCMLQA 9uhqNDMGAOB 8cn8MKFAJFG bx2gPLBOFJ 4htfLDHNFHS 9dlfPINCGFS bubbGRJDOJH mmyxCHDOKHU bmgeMDOCHF 1zz6IJBGFIF 8rxmAMIFRAH 1g64MGKMDIS 7jznIEMJDIU 1fe7AIBFJF hoa4NGFOBJIU enewDMADKGC 6sxaMLENJGB 1hmoJNFRFA 8t4vAGAOLEBU 9kbpINAPOD 5673PEIMDL 4qgnANPJDAL 02cnAIJMCHD 0xt2DRFLFG 8l5rROLAGBU 6k4qNILOJDH cq3tJAPBLHU 39fzMFQIBK bs2mBPDLFBU fwfyAMCDJCHT 19fnHAMGCGF kx5tGLCLMAT 0kvxDNLDNL 5hdsBGJOEC 2857FKCLOEJ 2t05ELCMLRAU 1dmhPJGFAJH aysvHMFHMHD 3lh3GPNFCGD 8sqxMDIBOFT hnfnKAIMCI 2xa1CHOFJAL 23yuOAEHMFS 6t2xJOEIOCG aibzMJFQGEU 7d5wRIDMDLU 2q5yPKAGDCI 1twfKHDOIB 4nrhOFOHDOC 87q2MCEIOAL 3zivAIOFAMF frxrCHFPBH 0pjfDICOBG 2va3OJDGMAL 0mt5MFOPLG loanJAEKDIS 19xdBOAMIF 5ljvEPBMDC exktMBLCJFG 2ckwJPFJBHT 24uzFOBMFAU 2b4wOKDHCGS ivf4MJAIOLB hnmmHAOLAME 5f85EPBODLA 2tv7IDODBIT 3p7aOLAGFJHU 0upfGADOGDJ 5qlaCMBJEID 88wlFLOFIFB cczbJFARGEB 2aa5PDHDICS mz45DLCMLHU 484uDQDLMCT fsrwADMFHCT jwfmODOAMGC 8n7vGMKDBGS 2oexCQKOJDS 6c4xKOGENIFS 5iyhDLOBGD 3y6uJFROKDI 1g8jQAMCIC 8apvDMDPCOF aqnnFLNDMDA fn94NINIAOL ck8mCILAMDH 20nmGDALMA 31m1HALOFJS 56t5MFHPLF bsl9EKOLAH 9c32FNLMGALU 7rwwFAJHOJU 18pqBJPNDL as8yEIMKGE gxhsAENGCID 8fkgMFRALH 26m1DCGOLB 25fwHDOCNKS 78ybJBFIDI 9w4qCNRGFMD 1cqnCJMBLGS 7vfgCPICJFJ dxyrDHMEGB ovynCJEAMGB ilfhOCMGCGF 7e2wGFMKHD 56f3KOEGDOC 9shtIJFMDPC 1kx7KOHDLI hknfBOJDCJ 1pbkFJQIFOI 0s1sFRLDOG 6xbzQIBJMDI 2kpjOAPHFCU 4gp9AOCINAJ 7jz9MECICJT 5hhnOAMEHB dx3nEMDJPIA bsshDBOHFB 1rdrOJPNFC 5vgmPGFJIBU 2tijFKMFANG 16ggDICJODGU 0wajDPALGA 0mpoKPGPNIT 7w7wIFAMKID 67ajLQMALHS 6w59IANDRBG cjngCICDOCH 2ssnGMANBIU 9kltRNDPIC 3n0kNIAFHMF 2bm1HJDMDAL gvfgOIQLDJU 7kbgCMGDCPIS 32zqFIROFCT 3pj8NAIOCJ 0q7cNCKIMDH 06hcDOCQGD irxgLMBHCMD 1c9kGFQKOI 8xkqBJOGFIA 8yfbIRIMJCG 4gb5GLAPLIB 02wjIFOEHC 2nanNAJFAHAU 23n3GCJOKFB 3j5mIALARFU 7lbbIOJMFAJ culgLMGRKAL cc5nLRFODGD 5gghGBGDOFC ctb8MIENCHD 3b7oQGCJOE 2rzaHDMJEJB 3kxkAQHFMF nubmAGJOGOAS iqgsFAGCQD 2pnwAMINDAS 9oy8OGADMDHT 1t1fGNLDGOH bimkGOLPHAL 2925NDGRMDL 9gg2PFIMLC 1ewhKOBIDJ 6xkvJBJMCGF 3rneHOAPGFJ gxnmBLFPCNGT 4djvNINBMC 0tjeIEAGRK eeg9RCGNHCT 8or3MLBRDML 39h3GNFPCGD 7v9bJDOJMIAT 5fbsCKMIDJDS 3vy9LIMIFJS 2hglOHDJFCU 3lmlRMAGFJI 0ih8AOBJGD bfsbGNJPFG 7hg4FRLIEC 42qlPCGNID azdkMLRAKGS 05mfERALEG 2ahiAJPLMHC 7izjOKFGODI 4fgkMAGPMF 1l3bBLDOJIF gv4wPCHMJMA 3aibRFNEOAJ 3txpFMFPBK 6qtkGRDOAMC ljy4JHFCML 0zr8DHOIRJ 1wk2KNGFCJT 1irtMIENGND 0kr5AJGCKGT cr2ePMFGCJ 8fb2FLOIDME 573dHAMLDIU 59q4MGQGFL 3bdyOECKODS 9namHDCJFBU 4sbrENIEOGT 5dd8IOCJQI 0fwyBFGPBL atlkHMFMDAS 3q41LPFCGEC 5nv4LCOEHMD 4fg5RIAGNB 1ohyJOJCGDI 6ae5MCMGALB 1dfpKMBGDA 22ccCIDPODCOJ 6fjkMGJDAJFA 28hfMANBPLDI ffkkFALGRMFA 1192KMIOHNDI frggFNJMAMGC 33mnFGAJFMDA amrqAQFODOFC 11icODLROAID ffmhDJRBOFCH dj9eDICKMGDI 28ffGDJCIMDC brmvDMBDMDCH 1hanAJMHFGFC 6cbhDGLDNIMG 2x5kNEGAMFID 8khnHMLAMDGC 9qnhCOFMLEAJ 9en8CLOBDOCL oryyICOEJCGF ju5bGFMJIDNA qwhbLCIMDMCL 2qvgCGDNHODC 28dcOKDJCGCMA 1n7hMJDHDOGC 2wl5GAOFMLID 8ofaALMGDBOA hlb5GFJAOAOC 1p88PIADJFMJ uuttGEIEGAOG ox5mFPALMFGC 32l4GAIODBLA 9o23DGLDNAOL 1phgNDOGDCLI ipa9RFOLGFCJ hjb5FJAIAOLI dufhDOIDCHOG 1vncAFMIEIOG 6u5aGAOLFODG 9ebbIFMIFMID 5rnkOCINIFLA 2qgvGADIMCLD kwhmOGJFCIDL 9omhCOLOGBOC 1m5tMFOLAODI cl4mCDGJAMGF 33iiCJARMIFAI uunhLMGLCLGA bibaHNGAMGMD 28g3MIALFGDC 3rljMGADJFOF 6t9bILAMGDKD 9fmaLCFMBJFI 1vhnINCGBMGA 8kh5CMDMGCNI 3fnjLFAJHOFA 6uhfBDICGOGC 6oyaDHMLCIFJ qqhyALDIMDCJ 6k14LFIAODLG dj9aLGDPIBJE 88hgAODGPJCH 29mgCGDJGMEA kkfgAJRDICKGS no44COEGAMDL 6og4OBJFGDCL 1pakNIALFJMG 6c32ILAGROLG jw5bLDOJDIDI 39jiEOGAJMFGC 39mjHLFMDAJF ii44PFLAGCMG 29gcAMPAHFJC 3f2mELFGEAOE 8o25BLMGALOG 37h5IAGMJFMB bqnhAFJEOAID 2kd4MALDIBHC cvb5ILCMFLGD 0611NCGCMGDL 2vnbGJDMCIOB 1zdnAOJDOJOD 6n12OGMCGALE 1ja6CLPIDJFB 6c8aGCLDIMJG cnygFHMFMFOI 2lg4MLMCJOFA 1py4MIJECGNI frmmJFALQMFA 1q69EIMIOFJC 99nmDLFMFOIA 3fjkKFAJPOFA 82cdEMLCIODLA 8r28DGKMFAJA 5k3hCNLCGFOD 88hmBOFOIRDA 39kmQDOAMEGC kkgbIDMINDGC 2rjiICOFCLIA 6is2DGOGCGAL 2lbmNCOJFIOG it4hDGJCLOGD 8kfdECIRFMEC kihhCIMHDAOG 8ig9CINCMGOI ddagFOCJGMAH 6f43DGLCMGMF fxnkEARDLIMF 6638GAPLDOJG 6oz3GFLCMLMC 6olaMGMFHNGC rrnyEOIRDAGD 22mhFORDCHOJ 8ie4AMLFGBOA ci3wDLOGRDLA 88ddMIRIOCGDJ 33ijREAHOCLF cf54LCMJGMFK 2bfbMGMJFAGF 3fmkAOARMGFJ 1peaMAGFJCHE cu58LCFODGDJ 6cwaNDJDHMJI 6fakCLOFKFOD 39jjOGAQGFOCT 1e7fDLOJAIDJ 2xdnCDGJAMEB dpaxBFIFJOJI djbbFIBJFMJI dt4bBOAFLFOI 1389JOJFJOFJ iq4fAHOAIDCJ 3qa2CMBFLIDC 664yBGJOJICG 6ua9IMILMCKG 2wnkNCIFLOFC 33lkKFMEAJFJ 86ffDMBNGAOL 93ijMHFIALAOC cc24MELEPDGC 3dn2DHADIOLA rw5bDLOIFMJC 9fljPJALGFMA cc25RELIAGMG 6u9aMLCINFCJ 8rmhICGDJOFB fsnmCFJOFAOD 37miNFROFIDA 6fabCGJMIOFC 1p53OCFICLFI do3aODLFGAOH 99mhICMGBPFI 8tgfHCILDMDC 7pabGFIOAJAI 1ds9OPCJMAMF 2x2nCFGLFCOD 39kjDAJFPMFAU 7ih5DLMGOICI 177aEJMFJDIC kihfGNCDGCMA 1d2yICERLIOG 99jjDLFPOGFAG 26e4ICFGFOLC 2xh3DJCIMFLC 88hfIARICGDK 2l55GBFMAOLC 8whdCIODMJNC 33mjFCJBMFPC 6i5hCDGLDCMG cd2mCLCMGBMD 11e5JAHFMLCI 33nmAJMIFRIA gynmDLOJCMLA kshgMFGEMJCL qx5bDMJFAJFG 88ggAGRKECGF 3sjkOCGFMLDA dvb9AJDMBICJ 9fmkGFAJPOFA 1vnkINDQAMGA 6unhGKBDOCGD ii34DLCOGPDL 6l32MLOALCGF iqfhODOCMGCG cc22MCRCOLAGD io54GFJCKOJG 22jdPLCOJDJA du59FILFMJIA 2qauMIAKDGDB 1vluRMIEIOGA 31nmIDAJFRMA 11fuMBFKGDCI crymCDHJAMIF 8rgmGOAGFOBI 36kiNIFGALMA 22feOIDJGCOD 6612KHPOICJD 39gmMGFCIBOA iv9bIOIARJIA 6r4nMEJOGFAJ 8ogfFIKDCGOC ju59IFMHLOKG 22ggFIPKDBIA 2tgdOAKDGCMC 1k68FIMJGDOD 662bNGLCGOLI 2blbOGMJGAGE ci32MELFGCGOI 6o32FGLAOLRG 88efMGCLIDMC 664hDKMGCJMG 2whcDOCGDNJC 22cfOIPDPJIC 3799MEIAOCJC 6wffCMCMDLGC 2xg5MGBGCGFL frmlADLMEAOD 2eddAICMDAGB uyntFOLGDMFA ikffCDGLODCG ppaaNIQOJICG dcm5KMAFLFAG 3fzaFMALFLOL 22cePKCODJOI bqgnAIOCOBOA 6r23ELMGCNGF 8x59FLOEJDIC 8kgdIQODMCJF 1p8bHMFJGDMJ qqggNCQODCLA dd88ODPDMJFIC 3zd5DLAGOGOI cihnDMLEGOCG 2xhiLDMAJMGF blgnDGMDMJDG 89dnDJAJOFOI hpaaCLCFJIOJ 88gfGDLCIMDC 1v35FGDMJMAH qtmyBEIAJIOA vvbbIFLMGDKH 0uncMGFNCMGA 8tgmGAEIFMDC 6onmCOFMLAMG dpa9GJFHMJPG 2k12EGDJCMEL cvb3CILCMLGD in9xJCIJMEJI ivnlLIALMGDA 2xngADLBMFCL 2qlhMHCOLPDA hnxwGDPDAHAL kkgyFHFOFGCH dj98KMCIFOJCG 3v33LEOJDIMC 6u4wFGALDMLG 2pfbFOHLFJIC cs34ANGLMIOC 23cjFMADJNGB 4gqoDLDCKFJA 3rmkBJFOCMBG kwaaNIMFJIDA 8o9bLADLIDMJ 9ra9EMICJGFI 8xenDBNEJOFA ffnaFMFNAJIF dja9BFJOLIFJ 44rqFIJDRGDL 2w9aJMLCLINC be9gFLBIDJOD 6lb9AMEJICGF kqmnMIADJDGD 3xenAIMPCGFI 3f22EGLAMGNF 3wffCDGJFMDC 2w9hDIJDCIMD ic23KODGAMLDI ci5kGAJCLBMG 9f2mLQFIDAOF fdnkIMFPMAMI 4arqCMAOLRCJ 58hnOHOAJMDA cc43DOEGRDLA 1xkkBHMDJOFI io45BGAMDLFG cc4gAMDLIOFH 1fa9AOECJIFA 2ldfCIRDLMFC 9rgmFNKMAGFC ivb9ICFOAJAG 2w9fJMCDIMDC 0o12ORGDCLAL 1k4gAFGFCMEI hi55LCODGDNG 661nFMLPMGMF 3x1wMEGLODID 1oa6RAOCJAIF iw9fOFMINDCH 1v98JAIFJOLIS ii33OAPAMGCLF 1v53OFLFCRIC 6642JFKMJGAL 5f7nFIJEAMEI 9rkkLEALDOEA 1pfdGMCLDHOG 3xnkAJMDNAJE ip53IOLFCICI 1vaxBIJNAOJG 2833FKMAJGEA 5dnbNIAOGAOA 28gsJNCDOAMG 11bkOFKFJOIF 6la9MICDHFJF 1d24DJCGOLOF 1db9ICJDIMJG aurbDOHJMIOG 281hDGAICHMD cor4OICNHOIA 1z9hJIODJODA jvh9CIMJGDIC 31kmKEAJDIOA 28h4HMGALGDB jd89OBJAIDIMG 0641KFGCMLGD 2r7kOAIJDLMF bkhhOJCMDICI ekggMJDAGBOA cv55GKAMDLFG iwbbMCLDICMG 4aqoGMPINGMI 1vhiDOIEBIOG 37n5NAIOLALA 23h5ICIJOFCK 11ayEILMLGDI 89kjOHAGRDME auhtKMCFMGOC cr4nOHCMFLGC 385bGFIOLAOE 2k33DMAJOGAL 2lttCJMFLGAG cl44IMJDALHF 2w51KOIDCGMD bl55JODGDNDG hpawFOBJEMAI kq4xAOADIMDC jj99MFRFOIDJA 8rgjCFJNGMFC drakIAIRMFGC 8la3IAGMDIMC cub3AIAMFLFH frawGAFLIMFL 1jb5JCPMLAIC 1e9gJODOCIMG 2zdhDCMGBIDA eqfgCJFGDODC 8xndAJOBDMEC 6c83DNILDMJH 1pa7MGBJDHOG 9emhAJFIEOFA 2x5gBGADNLOF 3xnhFMAOAJAL 7j88FIBMJGDI 1d7aDJOKIFJF 6r1nAMPFCGCG 6c43ALDGAOLG 1p9aGLDKHOLG 0u12AGLFCMLG cd2bICLCMGMD 3f5mOFANJOFA 4gppCGDPGFAI 1wcfBGAFMBID 2kg3MIALDGDC oun5MFGAOLAG 8lhfAMQDCMLA jo49GMJFINAJ aarqARFODOFC au44GJCMLGMI 9rmkADGRLFJH frm5BLMAOFLA 1jf9MHBEIDLC kkhaDMIANDGC";
const preparedLessons=new Map(lessonCodes.split(' ').map(s=>[parseInt(s.slice(0,4),36),s.slice(4)]));
const lessons=new Map();
function lessonPath(target,minimum){
 const key=standard(target);
 if(!lessons.has(key)){
  const n=moveScore(minimum);
  let path=minimum;
  const code=preparedLessons.get(faceIndex(target));
  if(code)path=decodeRoute(code)[1];
  else if(n&&n<=8&&effort(minimum)>0){
   table??=indexRoutes();
   path=table(key,minimum)
  }
  if(moveScore(path)!==n||face(path.reduce(turn,solved))!==key)throw Error('Invalid lesson');
  lessons.set(key,path)
 }
 return lessons.get(key)
}
function stepLabel(m){
 const i=sides.indexOf(m[0]),j=slices.indexOf(m[0]);
 if(i>=0)return tr(sideNames[i]);
 if(j>=0)return tr('Middle layer')+' · '+m;
 return tr('Rotate the cube')+' · 0'
}
function showAlignment(state,align){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const target=box.querySelector('.duel > :last-child .face')||box.querySelector('.face');
 if(!target||!target.isConnected)return;
 const canvas=document.createElement('canvas');canvas.width=canvas.height=520;
 canvas.style.cssText='display:block;margin:6px auto;width:min(100%,245px,32vh);height:auto';
 canvas.setAttribute('aria-label',tr('Rotate the cube'));
 target.before(canvas);target.hidden=true;
 let i=0,start;
 function frame(now){
  if(!canvas.isConnected)return;
  start??=now;
  const m=align[i],t=Math.min(1,(now-start)/(m.endsWith('2')?920:620));
  renderCube(canvas,state,m,turnFraction(t,m.endsWith('2')));
  if(t===1){
   state=turn(state,m);i++;start=null;
   if(i===align.length){
    setTimeout(()=>{canvas.remove();target.hidden=false},350);return
   }
  }
  requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
}
// The title is part of the bitmap even when a share target drops metadata.
const shareName=()=>tr('Cube Solve Play');
// One visual language for exported achievements. Exported cards contain no player identity.
function shareCard(tint,title,caption,height){
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 canvas.width=900;canvas.height=height+64;
 const ink='#191b20',muted='#515b65';
 const round=(x,y,w,h,r,c)=>{ctx.fillStyle=c;ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x,y,w,h,r);else ctx.rect(x,y,w,h);ctx.fill()};
 const text=(y,txt,size,colour=ink,weight=700,x=450,width=780,align='center')=>{
  txt=String(txt??'');let n=size;do{ctx.font=weight+' '+n+'px CSPPoppins, system-ui, sans-serif';n--}while(n>18&&ctx.measureText(txt).width>width);
  ctx.fillStyle=colour;ctx.textAlign=align;ctx.textBaseline='alphabetic';ctx.fillText(txt,x,y,width)
 };
 round(0,0,900,canvas.height,0,tint);
 // Vector lockup from home-dynamic/brand/logo-horizontal.svg, drawn synchronously
 // so native share retains its user activation and works offline.
 const cubeLogo=
[["#FFE062",365.0,53.0,1,"M-11 -49Q0 -55.5 11 -49L81 -8Q94 0 81 8L11 49Q0 55.5 -11 49L-81 8Q-94 0 -81 -8Z"],["#FFE062",471.0,115.2,1,"M-11 -49Q0 -55.5 11 -49L81 -8Q94 0 81 8L11 49Q0 55.5 -11 49L-81 8Q-94 0 -81 -8Z"],["#FFE062",577.0,177.4,1,"M-11 -49Q0 -55.5 11 -49L81 -8Q94 0 81 8L11 49Q0 55.5 -11 49L-81 8Q-94 0 -81 -8Z"],["#FFE062",259.0,115.2,1,"M-11 -49Q0 -55.5 11 -49L81 -8Q94 0 81 8L11 49Q0 55.5 -11 49L-81 8Q-94 0 -81 -8Z"],["#FFE062",365.0,177.4,1,"M-11 -49Q0 -55.5 11 -49L81 -8Q94 0 81 8L11 49Q0 55.5 -11 49L-81 8Q-94 0 -81 -8Z"],["#FFE062",471.0,239.6,1,"M-11 -49Q0 -55.5 11 -49L81 -8Q94 0 81 8L11 49Q0 55.5 -11 49L-81 8Q-94 0 -81 -8Z"],["#FFE062",153.0,177.4,1,"M-11 -49Q0 -55.5 11 -49L81 -8Q94 0 81 8L11 49Q0 55.5 -11 49L-81 8Q-94 0 -81 -8Z"],["#FFE062",259.0,239.6,1,"M-11 -49Q0 -55.5 11 -49L81 -8Q94 0 81 8L11 49Q0 55.5 -11 49L-81 8Q-94 0 -81 -8Z"],["#FFE062",365.0,301.8,1,"M-11 -49Q0 -55.5 11 -49L81 -8Q94 0 81 8L11 49Q0 55.5 -11 49L-81 8Q-94 0 -81 -8Z"],["#77E37A",98.0,275.0,1.0,"M-47 -66Q-47 -82 -33 -74L34 -35Q47 -28 47 -13V66Q47 82 33 74L-34 35Q-47 28 -47 13Z"],["#40B4FD",205.0,336.5,1.0,"M-47 -66Q-47 -82 -33 -74L34 -35Q47 -28 47 -13V66Q47 82 33 74L-34 35Q-47 28 -47 13Z"],["#77E37A",312.0,398.0,1.0,"M-47 -66Q-47 -82 -33 -74L34 -35Q47 -28 47 -13V66Q47 82 33 74L-34 35Q-47 28 -47 13Z"],["#77E37A",98.0,400.5,1.0,"M-47 -66Q-47 -82 -33 -74L34 -35Q47 -28 47 -13V66Q47 82 33 74L-34 35Q-47 28 -47 13Z"],["#77E37A",205.0,462.0,1.0,"M-47 -66Q-47 -82 -33 -74L34 -35Q47 -28 47 -13V66Q47 82 33 74L-34 35Q-47 28 -47 13Z"],["#77E37A",312.0,523.5,1.0,"M-47 -66Q-47 -82 -33 -74L34 -35Q47 -28 47 -13V66Q47 82 33 74L-34 35Q-47 28 -47 13Z"],["#77E37A",98.0,526.0,1.0,"M-47 -66Q-47 -82 -33 -74L34 -35Q47 -28 47 -13V66Q47 82 33 74L-34 35Q-47 28 -47 13Z"],["#77E37A",205.0,587.5,1.0,"M-47 -66Q-47 -82 -33 -74L34 -35Q47 -28 47 -13V66Q47 82 33 74L-34 35Q-47 28 -47 13Z"],["#77E37A",312.0,649.0,1.0,"M-47 -66Q-47 -82 -33 -74L34 -35Q47 -28 47 -13V66Q47 82 33 74L-34 35Q-47 28 -47 13Z"],["#FF962F",632.0,275.0,-1.0,"M-47 -66Q-47 -82 -33 -74L34 -35Q47 -28 47 -13V66Q47 82 33 74L-34 35Q-47 28 -47 13Z"],["#FF962F",525.0,336.5,-1.0,"M-47 -66Q-47 -82 -33 -74L34 -35Q47 -28 47 -13V66Q47 82 33 74L-34 35Q-47 28 -47 13Z"],["#FF962F",418.0,398.0,-1.0,"M-47 -66Q-47 -82 -33 -74L34 -35Q47 -28 47 -13V66Q47 82 33 74L-34 35Q-47 28 -47 13Z"],["#FF962F",632.0,400.5,-1.0,"M-47 -66Q-47 -82 -33 -74L34 -35Q47 -28 47 -13V66Q47 82 33 74L-34 35Q-47 28 -47 13Z"],["#FF962F",525.0,462.0,-1.0,"M-47 -66Q-47 -82 -33 -74L34 -35Q47 -28 47 -13V66Q47 82 33 74L-34 35Q-47 28 -47 13Z"],["#FF962F",418.0,523.5,-1.0,"M-47 -66Q-47 -82 -33 -74L34 -35Q47 -28 47 -13V66Q47 82 33 74L-34 35Q-47 28 -47 13Z"],["#FF962F",632.0,526.0,-1.0,"M-47 -66Q-47 -82 -33 -74L34 -35Q47 -28 47 -13V66Q47 82 33 74L-34 35Q-47 28 -47 13Z"],["#FF962F",525.0,587.5,-1.0,"M-47 -66Q-47 -82 -33 -74L34 -35Q47 -28 47 -13V66Q47 82 33 74L-34 35Q-47 28 -47 13Z"],["#FF962F",418.0,649.0,-1.0,"M-47 -66Q-47 -82 -33 -74L34 -35Q47 -28 47 -13V66Q47 82 33 74L-34 35Q-47 28 -47 13Z"]];
 const wordLogo=
[["M83 34L69 46C57 31 33 36 33 57S57 88 69 68L84 78C65 111 15 97 15 57S65 5 83 34Z"],["M91 19H109V62C109 85 137 85 137 62V19H155V63C155 108 91 108 91 63Z"],["M168 19H200C224 19 232 45 214 55C235 62 230 95 202 95H168ZM186 35V49H198C209 49 209 35 198 35ZM186 63V79H201C213 79 213 63 201 63Z"],["M236 19H289V35H253V48H284V64H253V79H289V95H236Z"],[334.0,57.5,20.5,"#40B4FD"],["M436 28L427 42C415 32 399 31 399 40C399 51 437 45 437 72C437 99 399 105 377 83L387 69C399 81 419 84 419 74C419 62 380 69 380 42C380 17 413 10 436 28Z"],["M442 57A37.5 39 0 1 0 517 57A37.5 39 0 1 0 442 57ZM460 57A19.5 22 0 1 0 499 57A19.5 22 0 1 0 460 57Z"],["M526 19H544V78H574V95H526ZM566 19H586L603 71L621 19H641L612 95H594ZM646 19H699V35H663V48H694V64H663V79H699V95H646Z"],[743.5,57.5,20.5,"#FF962F"],["M791 19H820C857 19 857 71 820 71H809V95H791ZM809 35V55H819C834 55 834 35 819 35Z"],["M855 19H873V78H903V95H855ZM906 95L934 19H953L982 95H963L957 80H930L925 95ZM935 64H952L944 40ZM968 19H989L1004 47L1019 19H1040L1013 65V95H995V65Z"]];
 ctx.save();ctx.translate(125,9);ctx.scale(.5,.5);
 ctx.save();ctx.scale(.3726,.3726);
 for(const [fill,x,y,flip,d] of cubeLogo){ctx.save();ctx.translate(x,y);ctx.scale(flip,1);ctx.fillStyle=fill;ctx.fill(new Path2D(d));ctx.restore()}
 ctx.restore();ctx.translate(258,79);
 for(const entry of wordLogo){if(entry.length===1){ctx.fillStyle='#090909';ctx.fill(new Path2D(entry[0]),'evenodd')}else{const [x,y,r,fill]=entry;ctx.fillStyle=fill;ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fill()}}
 ctx.restore();
 ctx.translate(0,64);
 text(133,title,46);text(179,caption,29,muted,400);
 const panel=(y,h)=>round(36,y,828,h,38,'white');
 const pattern=(design,match,y)=>{
  const n=Math.sqrt(design.length),size=650,step=size/n,left=(900-size)/2;
  panel(y-25,size+50);
  for(let i=0;i<design.length;i++){
   const colour=match?({W:'#d0d7df',R:'#fe7364',O:'#ff962f',Y:'#ffe062',G:'#77e37a',B:'#40b4fd'})[design[i]]:col[design[i]];
   const gap=match?step*.097:0;
   if(match){round(left+i%n*step+gap/2,y+Math.floor(i/n)*step+gap/2,step-gap,step-gap,step*.12,colour||ink);continue}
   // Whole pixels, so squares of one colour meet without a hairline between them.
   const edge=k=>Math.round(k*step),a=i%n,b=Math.floor(i/n);ctx.fillStyle=colour||ink;ctx.fillRect(left+edge(a),y+edge(b),edge(a+1)-edge(a),edge(b+1)-edge(b))
  }
 };
 return {canvas,ctx,text,round,panel,pattern,ink,muted,cardHeight:height}
}
function resultCard(r){
 if(r.kind==='match')return pictureCard({count:1,sum:r.ms,moves:r.sequence?moveScore(r.sequence):0,unknown:r.sequence===null,assisted:r.help},r.moves,r);
 const rows=[];if(r.sequence)for(let i=0;i<r.sequence.length;i+=12)rows.push(r.sequence.slice(i,i+12).join(' '));
 const {canvas,ctx,text,round,panel,pattern,ink,muted,cardHeight}=shareCard(
  r.times?'#eaf7ff':'#f6f7fa',tr(r.times?'Par Five Scramble':'Daily challenge'),r.date+(r.crown?' · '+tr(r.crown):''),r.times?1250:1325+(rows.length?90+rows.length*46:0));
 if(r.times){
  panel(210,625);
  r.times.forEach((ms,i)=>{
   const y=272+i*112;
   round(76,y-27,25,25,12,ms?['#77e37a','#40b4fd','#ff962f','#fe7364','#ffe062'][i]:'#d0d7df');
   text(y,tr(dailyLabels[i]),36,ink,700,120,450,'left');text(y,ms?fmt(ms):'—',36,ink,700,818,220,'right');
   if(ms)text(y+42,tr(r.details[i].method)+(r.details[i].sequence?' · '+tr('Moves')+' '+moveScore(r.details[i].sequence):''),25,muted,400,120,690,'left');
  });
  panel(855,285);
  if(r.crown){
   cardCrown(ctx,round,450,866);
  }
  text(952,r.times.filter(Boolean).length+' / 5 · '+tr(dailyLabels[r.times.findLastIndex(Boolean)])+' · '+tr('Official total'),29,muted,400);
  text(1040,fmt(total(r.times)),76);
  const completed=r.details.filter((_,i)=>r.times[i]);
  if(completed.every(d=>d.sequence))text(1100,tr('Total moves')+' · '+total(completed.map(d=>moveScore(d.sequence))),34);
  text(1182,tr(r.method),32,'#146050');text(1223,tr(helpStatus(r)),28,muted,400);
  return canvas
 }
 pattern(r.pattern,true,235);
 panel(920,cardHeight-940);
 text(970,tr('Official time'),31,muted,400);text(1050,fmt(r.ms),72);text(1102,tr('Minimum moves')+' · '+r.moves,35);
 if(rows.length){text(1160,tr('Your solution')+' · '+moveScore(r.sequence),32);rows.forEach((line,i)=>text(1207+i*46,line,32))}
 text(cardHeight-64,tr(r.method),30,'#146050');text(cardHeight-24,tr(helpStatus(r)),27,muted,400);
 return canvas
}
const cardCrown=(ctx,round,x,y)=>{
 ctx.fillStyle='#e3a31a';ctx.beginPath();for(const [a,b] of [[-25,39],[-31,7],[-15,21],[0,0],[15,21],[31,7],[25,39]])ctx.lineTo(x+a,y+b);ctx.closePath();ctx.fill();round(x-25,y+43,50,5,2,'#e3a31a')
};
// A game's own result, in the same style. `picture` is a finished picture's canvas and `rows` a day's levels: {colour,label,value,small,crown}.
// `scramble` is the turns that make the same puzzle, and `hold` how to hold it first. `tile` is the small mosaic beside its name.
function gameCard({tint,title,caption,tile,picture,rows=[],label,big,lines=[],scramble,hold}){
 const tall=picture?Math.round(650*picture.height/picture.width)+50:rows.length*112+50,top=230+tall,low=(label?60:20)+(big?85:10)+lines.length*48+20,mix=[];
 for(let i=0,n=scramble?.length||0,each=Math.ceil(n/Math.ceil(n/11));i<n;i+=each)mix.push(scramble.slice(i,i+each).join('  '));
 const foot=mix.length?95+mix.length*52+(hold?40:0):0;
 const {canvas,ctx,text,round,panel,ink,muted}=shareCard(tint,tile?'':title,tile?'':caption,top+low+20+(foot&&foot+20));
 if(tile){
  // The two together are in the middle, and a long name is smaller.
  const wide=(txt,size,weight)=>{ctx.font=weight+' '+size+'px CSPPoppins, system-ui, sans-serif';return ctx.measureText(txt).width},size=Math.min(46,Math.floor(46*712/wide(title,46,700))),x=Math.round(450-(Math.min(712,Math.max(wide(title,size,700),wide(caption,29,400)))+116)/2);
  ctx.save();ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x,98,92,92,18);else ctx.rect(x,98,92,92);ctx.clip();ctx.drawImage(tile,x,98,92,92);ctx.restore();
  text(138,title,size,ink,700,x+116,712,'left');text(181,caption,29,muted,400,x+116,712,'left')
 }
 panel(210,tall);if(picture)ctx.drawImage(picture,125,235,650,tall-50);
 rows.forEach((v,i)=>{
  const y=272+i*112+(v.small?0:12);round(76,y-25,25,25,12,v.colour);text(y,v.label,36,ink,700,120,440,'left');
  text(y,v.value,36,ink,700,818,200,'right');if(v.small)text(y+42,v.small,25,muted,400,120,690,'left');if(v.crown)cardCrown(ctx,round,600,y-38)
 });
 panel(top,low);let y=top+(label?50:10);if(label)text(y,label,31,muted,400);
 if(big){y+=75;text(y,big,72)}else y+=label?8:25;
 lines.forEach((v,i)=>text(y+=i?46:50,v,i===lines.length-1?30:34,i===lines.length-1?'#146050':ink));
 if(foot){y=top+low+20;panel(y,foot);text(y+50,tr('Scramble'),31,muted,400);mix.forEach((v,i)=>text(y+104+i*52,v,38));if(hold)text(y+104+mix.length*52-6,hold,25,muted,400)}
 return canvas
}
// Share a result card without player names or storage identifiers.
async function shareResult(r){
 if(!permitted()||!shareable(r))return;
 if(r.sequence?.length>1800){
  const text=[shareName(),tr('Matched!'),fmt(r.ms),tr(r.method),tr(helpStatus(r)),tr('Moves')+' '+moveScore(r.sequence),r.sequence.join(' ')].join('\n');
  if(navigator.share)try{await navigator.share({title:shareName(),text});return}catch(e){if(e.name==='AbortError')return}
  if($('resultSave'))$('resultSave').textContent=text;
  return
 }
 return sendCard(resultCard(r),'cube-'+r.date+'-'+(r.times?'five':r.level+1)+'.png',$('resultSave'),()=>shareable(r))
}
// `words` go with the picture where the app it's sent to takes both, so that a scramble in it can be copied.
async function sendCard(canvas,name,save,current,words){
 if(!permitted()||!save||!current())return;
 const png=canvas.toDataURL('image/png');
 try{
  if(navigator.share&&navigator.canShare){
   const bytes=Uint8Array.from(atob(png.split(',')[1]),ch=>ch.charCodeAt(0));
   const files=[new File([bytes],name,{type:'image/png'})];
   const both=words&&{title:shareName(),files,text:words};if(both&&navigator.canShare(both)){await navigator.share(both);return}
   if(navigator.canShare({files})){await navigator.share({title:shareName(),files});return}
  }
 }catch(e){if(e.name==='AbortError')return}
 if(!permitted()||!current()||!save.isConnected)return;
 const link=document.createElement('a');
 link.href=png;link.download=name;link.textContent=tr('Save picture (PNG)');
 save.replaceChildren(tr('Save the picture and attach it in your messaging app.'),document.createElement('br'),link);
 if(words){const copy=document.createElement('p');copy.className='cardWords';copy.textContent=words;save.append(copy)}
 link.scrollIntoView({block:'nearest'})
}
function solutionSummary(moves){
 return '<h3>'+tr('Your solution')+'</h3>'+playedStrip(moves)+(moves.some(m=>'xyz'.includes(m[0]))?'<small>'+tr('Rotate the cube')+' · 0</small>':'')
}
// Official results follow the date and level, independently of practice.
const screenMethod='Solved on screen',physicalMethod='Solved with a physical cube';
const unknownMethod='Solve method not recorded';
const helpStatus=r=>r.help==null?'Solution use not recorded':r.help?'Solution viewed':'No solution viewed';
function facts(r){
 return `<div class="resultFacts"><span>${tr(r.method)}</span><span>${tr(helpStatus(r))}</span></div>`
}
function podium(title){
 return `<div class="podium"><span class="cup" aria-hidden="true">🏆</span><strong>${tr('Congratulations!')}</strong>${tr(title)}</div>`
}
function importOldMoves(){
 const old=getItem(key+'.sequences',null);
 if(!old?.date)return;
 const day=Object.keys(data.official||{}).find(d=>dateOf(d)===old.date);
 if(!day)return;
 const log=(data.dailyLog??={})[day]??=Array(5).fill(null);
 let changed=false;
 timesFor(day).forEach((ms,i)=>{
  const entry=old.entries?.[i];
  if(!ms||entry?.ms!==ms||log[i])return;
  const moves=entry.physical===true?null:savedMoves(entry);
  if(moves&&!moves.length)return;
  log[i]={ms,moves,physical:entry.physical===true,help:!!entry.help};changed=true
 });
 if(changed)save(true)
}
importOldMoves();
function officialDetails(i,ms,fresh,day=dayKey){
 if(fresh)return fresh;
 const item=data.dailyLog?.[day]?.[i];
 if(ms&&item?.ms===ms){
  if(item.physical)return {method:physicalMethod,help:!!item.help,sequence:null};
  const saved=savedMoves(item),target=dailyEntry(+day,i)[0];
  if(saved.length&&matchingRotation(saved.reduce(turn,recolour(solved,frames[target[4]])),target))
   return {method:screenMethod,help:!!item.help,sequence:official(saved)}
 }
 return {method:unknownMethod,help:null,sequence:null}
}
// The illustration uses the player's final position, aligned to the target.
// A physical solve gives us only the front, so show just that face.
function finishArt(sequence){
 const target=puzzle[0];
 if(!sequence)return '<div class="realFace">'+board(target)+'</div>';
 const state=sequence.reduce(turn,initialCube());
 const align=matchingRotation(state,target);
 if(!align)return '<div class="realFace">'+board(target)+'</div>';
 return heroCube(visiblePlanes(align.reduce(turn,state)))
}
function heroCube(faces){
 if(likeHome())return '<svg class="finishArt" viewBox="-41 -39 82 78" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><g transform="scale(1.22)">'+softCube(faces)+'</g><circle cx="23" cy="24" r="11" fill="#191b20" stroke="#fff" stroke-width="3"/><path d="M18 24l3.5 3.5 6.5-7" stroke="#fff" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 return '<svg class="finishArt" viewBox="-44 -41 88 82" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+
 '<defs><radialGradient id="winHalo"><stop stop-color="#c5faff" stop-opacity=".9"/><stop offset="1" stop-color="#6bbcff" stop-opacity="0"/></radialGradient>'+
 '<linearGradient id="qGloss" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".4"/><stop offset=".16" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#122444" stop-opacity=".1"/></linearGradient></defs>'+
 '<circle r="41" fill="url(#winHalo)"/><ellipse cy="32" rx="24" ry="3" fill="#102a77" opacity=".25"/>'+
 '<g transform="scale(1.18)">'+questCube(0,faces)+'</g>'+
 '<path fill="#ffdf46" d="M-31 -32l1.7 5 4 1.5-4 1.5-1.7 5-1.5-5-4-1.5 4-1.5zM35 -19l1 3 3 1-3 1-1 3-1-3-3-1 3-1zM-36 15l1 4 3 1-3 1-1 4-1-4-3-1 3-1z"/>'+
 '<circle cx="23" cy="22" r="10" fill="#ffdf46" stroke="#132748" stroke-width="1.4"/><path d="M18 22l3.5 3.5 6.5-7" stroke="#132748" fill="none" stroke-width="2.8"/></svg>'
}
// One tap finishes a real-cube level, so a mistaken tap can be taken back until
// the next button press. The target stays in view, so that time still counts.
let undoLast=null;
// Another tab may have moved on. Only the latest attempt, still unchanged, can reopen.
function canReopen(u){
 if(!u||data.dailyEnd?.day===u.day)return false;
 const slots=slotsFor(u.day),entry=data.dailyLog?.[u.day]?.[u.level];
 return slots[u.level]===u.ms&&entry?.physical===true&&entry.id===u.id&&!slots.slice(u.level+1).some(Boolean)
}
function goBack(){
 if(undoLast?.day!==dayKey||!canReopen(undoLast))undoLast=null;
 return undoLast?button('notFinished','↩ '+tr('Not finished? Go back'),'goBack'):''
}
document.addEventListener('click',e=>{
 const b=e.target.closest?.('button');
 if(!undoLast||!b||b.dataset.do==='notFinished')return;
 undoLast=null;box.querySelector('[data-do=notFinished]')?.remove()
},true);
function reopenLevel(u=undoLast,agreed=false){
 syncOfficial();
 if(!canReopen(u)){undoLast=null;return daily()}
 const slots=slotsFor(u.day).slice(),used=u.ms+Math.max(0,Date.now()-u.at);
 const limit=Math.min(300000,dailyBudget-total(timesFor(u.day))+u.ms);
 const expired=used>=limit||u.day!==today();
 if(expired&&!agreed)return confirmAction(tr('Time’s up!'),tr('If you go back, this level won’t count and today’s challenge ends.'),tr('Go back'),()=>reopenLevel(u,true));
 undoLast=null;
 slots[u.level]=expired?0:{elapsed:used,since:0,token:'',moves:u.moves};
 data.dailyLog[u.day][u.level]=null;
 if(expired&&u.day===today())data.dailyEnd={day:u.day,reason:'timeout'};
 storeSlots(u.day,slots);save(true);
 if(expired)daily();else start(u.level)
}
function dailyFinish(ms,turns=null,fresh=false){
 phase='finished';
 const attempt={method:turns?screenMethod:physicalMethod,help:!!hint,sequence:turns};
 const detail=practice?attempt:officialDetails(level,ms,fresh?attempt:null);
 turns=detail.sequence;
 result=null;
 if(!practice&&dailyClosed())return daily();
 const t=timesFor(dayKey),score=t.filter(Boolean).length,minimum=moveScore(puzzle[1]);
 const title=tr(dailyLabels[level]);
 const progress=practice?tr('Practice only'):tr('Par Five Scramble')+' · '+score+' / 5';
 let body='<div class="stageWin"><div class="stageTop">'+button('hub','←','','aria-label="'+tr('Par Five Scramble')+'"')+
  '<div><b>'+progress+'</b>'+(practice?'':'<div class="stagePips" aria-hidden="true">'+t.map(v=>'<i class="'+(v?'won':'')+'"></i>').join('')+'</div>')+'</div><span></span></div>'+
  '<h2 id="soloHeading">'+tr('Congratulations!')+'</h2><div class="stageHero">'+finishArt(turns)+
  '<div class="stageNumbers"><b class="stageRank">'+title+'</b>'+
  (practice?'':'<div class="stageTime" aria-label="'+tr('Official time')+' '+fmt(ms)+'">'+fmt(ms)+'</div>')+
  '<div class="stageMoves"><span>'+tr('Moves')+' <b>'+(turns?moveScore(turns):'—')+'</b></span><span>'+tr('Minimum moves')+' <b>'+minimum+'</b></span></div>'+(!practice&&perfectRun(dayKey)?'<b class="stagePerfect">👑 '+tr('Perfect so far!')+'</b>':'')+'</div></div>';
 if(practice){
  body+=button('retry','↻ '+tr('Practise'),'action questStart')+'<div class="stagePractice">'+watch()+button('hub',tr('Par Five Scramble'))+'</div>'
 }else{
  body+='<div class="stageTotals"><span>'+tr('Official total')+'<b>'+fmt(total(t))+'</b></span><span>'+tr('Time left')+'<b>'+fmt(remainingDay())+'</b></span></div>'+
   button('nextDayLevel',tr('Continue')+' · '+tr(dailyLabels[nextDaily()])+'  →','action questStart')+
   button('endDay',tr('Finish for today'),'stageEnd')+goBack();
 }
 body+='</div><div class="stageInfo">'+(practice?'':'<b class="stageStreak">🔥 '+tr('Streak')+' · '+leadingStreak().text+'</b>')+
  facts(detail);
 if(turns)body+='<details><summary>'+tr('Your solution')+'</summary>'+playedStrip(turns)+(turns.some(m=>'xyz'.includes(m[0]))?'<small>'+tr('Rotate the cube')+' · 0</small>':'')+'</details>';
 else body+='<small>'+tr('Moves not recorded')+'</small>';
 body+='</div>';
 draw('Par Five Scramble',body,'hub')
}
// Hold the first tap's time without writing a provisional record or face result.
// Keep started intact so going back includes the time spent deciding.
let heldTime=0;
function physicalMatch(at=performance.now()){
 if(phase!=='play')return;
 const time=elapsed+Math.max(0,at-started);
 if(mode!==4||!practiceTimer)return finish(true,[],time);
 heldTime=time;
 clearInterval(tick);phase='confirmMatch';
 confirmMatchScreen()
}
function confirmMatchScreen(){
 draw('Finish this attempt?', '<div class="clock">'+fmt(Math.max(10,Math.round(heldTime)))+'</div>'+
  button('confirmFinish',tr('Confirm finish'),'action')+
  button('continueSolve','↩ '+tr('Not finished? Go back'),'goBack')+
  '<p>'+tr('If you go back, the time spent here counts.')+'</p>','')
}
function finish(physical=false,align=[],raw=elapsed+performance.now()-started){
 if(phase!=='play')return;
 clearInterval(tick);
 const moves=physical?null:playedMoves().concat(align);
 const ms=mode===4&&!puzzle[1].length?0:mode===3?Math.max(10,Math.floor(raw/10)*10):Math.max(10,Math.round(raw));
 if(mode===5)return finishTile(ms,moves);
 if(mode===3){
  if(!practice&&dayKey!==today())return daily();
  if(!practice&&raw>=allowance())return endDaily('timeout');
  if(!practice&&!writeAttempt(ms,moves))return daily();
  if(!practice&&physical)undoLast={day:dayKey,level,ms,id:runToken,at:Date.now(),moves:rawMoves.slice()};
  feedback.hit(!practice&&dailyClosed()?'finish':'match');
  return dailyFinish(ms,moves,true)
 }
 const custom=id===null;
 syncRecords();
 const previous={...data.records[id]};
 if(!hint&&!custom){record(id,{ms:practiceTimer?ms:0,moves:moves?moveScore(moves):0});save()}
 phase='finished';
 result={kind:'match',date:dateOf(today()),level:custom?null:level,pattern:puzzle[0],ms,moves:moveScore(puzzle[1]),sequence:moves,training:hint||(custom&&practiceTimer),method:physical?physicalMethod:screenMethod,help:!!hint};
 feedback.hit('match');rememberFace(result);
 showMatch(previous)
}
function showMatch(previous){
 const custom=id===null,back=faceRun?'faces':'edit';
 const {ms,sequence:moves}=result,physical=moves===null;
 let body='<div class="winner faceWin">'+victoryHeader({count:1},false,back)+board(puzzle[0]);
 body+='<div class="pictureStats"><div>'+tr('Total time')+'<b>'+fmt(ms)+'</b></div><div>'+tr('Total moves')+'<b>'+(physical?'—':moveScore(moves))+'</b></div></div>';
 body+='<p><b>'+tr('Minimum moves')+' · '+result.moves+'</b></p>';
 body+='<div class="solveInfo"><span>'+tr(result.method)+'</span><span>'+(result.help?'▶ ':'✓ ')+tr(helpStatus(result))+'</span>'+(physical?'<span>'+tr('Moves not recorded')+'</span>':'')+'</div>';
 if(result.training)body+='<b>'+tr('Practice only')+'</b>';
 if(previous&&!hint&&!custom&&((practiceTimer&&(!previous.ms||ms<previous.ms))||(moves&&(!previous.moves||moveScore(moves)<previous.moves))))body+='<b class="newBest">'+tr('New personal best!')+'</b>';
 if(!custom&&data.records[id]?.ms)body+='<p>'+tr('Best time')+' · '+fmt(data.records[id].ms)+'</p>';
 if(!physical&&!hint&&!custom&&data.records[id]?.moves)body+='<p>'+tr('Best moves')+' · '+data.records[id].moves+'</p>';
 if(moves?.length)body+=solutionSummary(moves);
 if(!custom&&nextFace()>=0)body+=button('playFace','▶ '+tr('Play next')+' · '+challengeLabel(nextFace()),'action nextFace');
 body+=(custom?'':shareButton())+'<div class="again">'+button('retry','↻ '+tr('Try again'))+watch()+'</div>'+(faceRun?button('faces','← '+tr('One Face'),'timerOption'):button(back,tr('Edit design'),'timerOption'))+'</div>';
 draw('Matched!',body,back)
}
// Store a palette slot, so a replacement shade follows the player's choice.
const resetIndex=()=>Number.isInteger(prefs.resetFace)&&paint[prefs.resetFace]?prefs.resetFace:4;
const resetPrefs=document.createElement('section');
resetPrefs.id='resetFacePrefs';resetPrefs.dataset.user='';
const colourOrder=[0,1,3,4,5,2];
function showResetFace(){
 const selected=resetIndex(),active=!box.hidden&&['play','paused'].includes(phase);
 const label=i=>dot(i)+tr(hues[i]);
 resetPrefs.innerHTML='<strong>'+tr('Free play reset colour')+' · '+tr(hues[selected])+'</strong>'+
  '<div class="choices">'+colourOrder.map(i=>`<button type="button" value="${i}" style="background:${paint[i]};color:${stickerInk(paint[i]==='#fff'?'#ffffff':paint[i])}" aria-label="${tr(hues[i])}" aria-pressed="${i===selected}">${i===selected?'✓':''}</button>`).join('')+'</div>'+
  '<p>'+tr('Reset fills all nine squares. Undo restores your drawing.')+'</p><p>'+tr('In challenges, Reset uses the target’s centre colour.')+'</p>'+
  (!box.hidden&&phase==='free'?button('resetFace',dot(selected)+tr('Reset face')):'')+
  (active?'<p><b>'+tr('Reset cube')+' · '+label(colours.indexOf(puzzle[0][4]))+'</b></p>':'')
}
resetPrefs.onclick=e=>{
 const choice=e.target.closest('button');if(!choice)return;
 if(choice.dataset.do==='resetFace'){prefsDialog.close();if($('settings').open)$('settings').close();return act('resetFace')}
 prefs.resetFace=Number(choice.value);keepPrefs('resetFace');showResetFace();
 resetPrefs.querySelector('[aria-pressed=true]').focus({preventScroll:true})
};
$('options').addEventListener('click',showResetFace);
$('language').addEventListener('click',showResetFace);
const freeCount=document.createElement('output');
freeCount.id='freeCount';
const redoDrawings=[];
// Draw and My Art on Home open a picture directly, so going back from there is Home and not a Mosaic page they never saw.
let boardUp='mosaics';
const boardBack=()=>openPage(typeof boardUp==='function'?boardUp:boardUp==='home'?homeScreen:mosaicPage);
// One button at the top always goes up a level: a picture to Mosaic, a face to One Face, and any page to Home.
function labelBack(){
 const b=$('dailyLaunch'),up=box.hidden?boardUp==='home'?'':'Mosaic':phase==='free'?'One Face':['learnSkill','learnCube','learnRate','learnMine','learnCoach','learnt'].includes(phase)||phase==='myCube'&&forLearn?'Learn':'';
 b.innerHTML=(up?'<span aria-hidden="true">←</span>':'<svg class="uicon" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 11 12 3l9 8M5.5 9v11h13V9M10 20v-6h4v6"/></svg>')+'<span>'+tr(up||'Home')+'</span>';
 b.title=tr(up||'Home');b.setAttribute('aria-label',b.title)
}
function refreshDaily(){
 labelBack();
 for(const [key,n] of [['soloLaunch',1],['miniSize',9],['small',36],['large',100]]){
  const el=$(key);
  el.innerHTML=uiIcon('cube')+'<span>'+n+'</span>';
  el.title=tr(n===1?'1 cube':n+' cubes');el.setAttribute('aria-label',el.title)
 }
}
function openPage(page){
 document.body.dataset.one='';box.hidden=false;page();window.scrollTo(0,0)
}
$('dailyLaunch').onclick=()=>{
 if(active!==null||runClock||(!box.hidden&&phase==='play'))return;
 if(box.hidden)return boardBack();
 openPage(phase==='free'?facePage:['learnSkill','learnCube','learnRate','learnMine','learnCoach','learnt'].includes(phase)?learnPage:phase==='myCube'&&forLearn?learnMine:homeScreen)
};
$('language').addEventListener('click',()=>{refreshDaily();if(!box.hidden&&phase==='front')homeScreen(false);else if(!box.hidden&&pages[phase])pages[phase]()});
window.addEventListener('pageshow',refreshDaily);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshDaily()});
refreshDaily();
// Keep the last completed attempt for each drawing, separate from daily and ranked records.
const faceKey=key+'.drawingResults';
const faceResults=new Map();
function cleanFace(r){
 if(!r||typeof r.pattern!=='string'||!/^[ROYGBW]{9}$/.test(r.pattern)||
    !Number.isSafeInteger(r.ms)||r.ms<0||!/^\d{4}-\d{2}-\d{2}$/.test(r.date))return null;
 const seq=r.sequence;
 if(seq!==null&&(!Array.isArray(seq)||savedMoves({moves:seq}).length!==seq.length))return null;
 return {pattern:r.pattern,date:r.date,ms:r.ms,sequence:seq,
  training:!!r.training,help:!!r.help,method:seq===null?physicalMethod:screenMethod}
}
let facesSaved=true;
function loadFaces(){
 if(!facesSaved)return;
 const rows=[].concat(getItem(faceKey,[])||[]).slice(-bank.length).map(cleanFace).filter(Boolean);
 faceResults.clear();for(const r of rows)faceResults.set(r.pattern,r)
}
function storeFaces(){
 while(faceResults.size>bank.length)faceResults.delete(faceResults.keys().next().value);
 return facesSaved=putItem(faceKey,[...faceResults.values()].filter(v=>!v.sequence||v.sequence.length<=4096))
}
loadFaces();
function rememberFace(r){
 loadFaces();faceResults.delete(r.pattern);faceResults.set(r.pattern,r);storeFaces()
}
function faceStrip(r){
 if(!r)return '';
 const stat=(type,label,icon,value)=>button('faceResult','<span>'+icon+'</span>'+value,'',
  'data-view="'+type+'" aria-label="'+tr(label)+' '+value+'"');
 const count=r.sequence===null?'—':moveScore(r.sequence);
 return '<div id="faceRun">'+stat('result','Matched!',r.help?'▶':'🏆','1/1')+
  stat('moves',r.sequence===null?'Moves not recorded':'Total moves','↻',count)+
  stat('time','Total time',uiIcon('clock'),fmt(r.ms))+'</div>'
}
function reopenFace(){
 const r=faceResults.get(data.drawing);
 if(!r||phase!=='free')return;
 selectCanvasTarget();phase='finished';hint=r.help;
 result={...r,kind:'match',level:id===null?null:level,moves:moveScore(puzzle[1])};
 showMatch()
}
// Capture only while a pen is selected. A stroke makes one undo entry.
let faceBrush=0;
function useFaceTool(target,label){
 if(target==='brushList'){
  faceBrush=brushTools.findIndex(t=>t[1]===label);
  if(brush<0)brush=lastFaceInk;
  say(instructions[label]);return free()
 }
 if(label==='Preview'||label==='Zoom')return showDesignPreview();
 const changes=['630741852','210543876','678345012'][otherTools.findIndex(t=>t[1]===label)],mix=shuffle([...colours]);
 if(mix.join('')===colours)mix.push(mix.shift());
 const next=[...data.drawing].map((c,i)=>changes?data.drawing[changes[i]]:mix[colours.indexOf(c)]).join('');
 if(next!==data.drawing){editorHistory.push(data.drawing);redoDrawings.length=0;data.drawing=next;save()}
 return free()
}
function dab(s,i,colour){
 if(faceBrush===5){stamp=s;faceBrush=6;say(instructions.Stamp);return s}
 if(faceBrush===6)return stamp||s;
 const targets=new Set([i]),x=i%3,y=Math.floor(i/3);
 if(faceBrush===1||faceBrush===2)targets.add(y*3+2-x);
 if(faceBrush===2){targets.add((2-y)*3+x);targets.add(8-i)}
 if(faceBrush===3)for(const p of targets){
  for(const j of [p-3,p+3,p%3?p-1:-1,p%3<2?p+1:-1])if(s[j]===s[i])targets.add(j)
 }
 return [...s].map((c,j)=>(targets.has(j)||(faceBrush===4&&c===s[i]))?colour:c).join('')
}
function bindPaint(grid){
 grid.style.touchAction='none';
 let id=null,last=null;
 const before=data.drawing,ink=brush;
 function paintAt(e){
  const r=grid.getBoundingClientRect(),x=(e.clientX-r.left)*3/r.width,y=(e.clientY-r.top)*3/r.height;
  if(x<0||x>=3||y<0||y>=3){last=null;return}
  if(last&&faceBrush>=3)return;
  const [a,b]=last||[x,y];last=[x,y];
  const steps=Math.max(1,Math.ceil(Math.max(Math.abs(x-a),Math.abs(y-b))*4));
  for(let j=1;j<=steps;j++){
   const i=3*Math.floor(b+(y-b)*j/steps)+Math.floor(a+(x-a)*j/steps);
   const next=dab(data.drawing,i,colours[ink]);
   for(let k=0;k<9;k++)if(data.drawing[k]!==next[k]){
    const cell=grid.children[k],shade=paint[colours.indexOf(next[k])];cell.style.setProperty('--tile',shade);cell.style.color=stickerInk(shade);
    if(prefs.marks)cell.textContent=glyph[next[k]]
   }
   data.drawing=next
  }
 }
 grid.onpointerdown=e=>{
  if(id!==null||e.button!==0||!e.isPrimary)return;
  grid.setPointerCapture(e.pointerId);id=e.pointerId;paintAt(e)
 };
 grid.onpointermove=e=>{if(e.pointerId===id)paintAt(e)};
 grid.onpointerup=grid.onpointercancel=grid.onlostpointercapture=e=>{
  if(e.pointerId!==id)return;
  id=null;
  if(e.type==='pointerup')paintAt(e);
  if(before!==data.drawing){editorHistory.push(before);redoDrawings.length=0;save()}
  free()
 }
}
function free(){
 faceRun=false;
 if(prefs.simple)faceBrush=0;
 phase='free';mode=4;practiceTimer=false;history=editorHistory;
 if(brush>=0)lastFaceInk=brush;
 const activePen=brush>=0,last=faceResults.get(data.drawing);
 const ink=colourOrder.map(i=>button('ink'+i,prefs.marks?glyph[colours[i]]:brush===i?'✓':'','swatch',
  'style="--tile:'+paint[i]+';color:'+stickerInk(paint[i])+'" aria-label="'+tr(hues[i])+'" aria-pressed="'+(brush===i)+'"')).join('');
 const status=uiIcon(activePen?'pen':'cube')+(activePen?tr('Draw')+' · '+tr(hues[brush]):tr('Solve'));
 const tool=(id,icon,label,allowed=true)=>button(id,icon,'','title="'+tr(label)+'" aria-label="'+tr(label)+'" '+(allowed?'':'disabled'));
 const kitIcon=activePen?uiIcon(brushTools[faceBrush][0])+tr(brushTools[faceBrush][1]):'<svg aria-hidden="true" viewBox="0 0 28 24" width="30" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M9 7V4q0-2 2-2h6q2 0 2 2v3"/><rect x="2" y="7" width="24" height="15" rx="3"/><path d="M2 13h24M8 11v5m12-5v5"/></svg>';
 const content='<div class="faceCanvas board panel">'+board(data.drawing,true)+
  '<div class="faceReadout'+(last?' tracking':activePen?'':' startPlay')+'"><div class="turnTotal"><span>'+tr(last?'Min.':activePen?'Minimum moves':'Tap the face to start solving.')+'</span></div>'+faceStrip(last)+'<b class="penState">'+status+'</b></div></div>'+
  '<div class="faceControls"><div class="modeHint">'+tr(activePen?'Choose a colour, then tap or drag to paint.':'Tap the face to start solving.')+'</div>'+
  (activePen?slots(6,ink):'<div class="playPanel">'+button('faceTimer',uiIcon('clock')+fmt(last?.ms||0),'','aria-label="'+tr('Timed build')+'"')+button('tryDrawing',uiIcon('cube')+tr('Solve'))+'</div>')+(activePen?'<div class="faceTools">'+tool('undoDrawing',keyIcon('undo'),'Undo',history.length)+tool('redoDrawing',keyIcon('undo'),'Redo',redoDrawings.length)+
  (prefs.simple?'':tool('faceKit',kitIcon,'Toolbox'))+tool('facePreview',uiIcon('preview'),'Preview')+'</div>':'')+
  (prefs.simple||!activePen?'':'<p class="faceHint">'+tr('Tap the selected colour again to scroll without drawing.')+'</p>')+
  '<div class="faceChoices'+(activePen?'':' playing')+'">'+(!activePen?'':button('blankFace','<svg viewBox="0 0 30 30" aria-hidden="true"><rect x="1" y="1" width="28" height="28" fill="white" stroke="currentColor"/><path d="M10 1V29M20 1V29M1 10H29M1 20H29" stroke="#8795aa"/></svg>'+tr('Blank')))+
   button('records',uiIcon('cup')+tr('My records'),'faceRecords')+button('mode2',($('browse').querySelector('svg')?.outerHTML||uiIcon('puzzle'))+tr('Others'),'findFace')+
   (!activePen?'':button('faceLibrary',($('mine').querySelector('svg')?.outerHTML||uiIcon('folder'))+tr('My Designs'),'faceLibrary'))+'</div>'+
  '<div class="saveNote" role="status">'+tr(faceStored?'Auto-saved':'')+'</div></div>';
 draw('1 cube',content,'');
 if(activePen)bindPaint(box.querySelector('.face.edit'));
 box.querySelector('.turnTotal').prepend(freeCount);
 window.mosaicMinimum(data.drawing,freeCount,n=>{freeCount.textContent=String(n)});
 if(!freeCount.textContent)freeCount.textContent='…'
}
// Reset needs all 54 stickers back in place, not just a match on the front.
// The two-turn neighbourhood is independent of which colour started in front.
const reverseTurn=m=>m.endsWith('2')?m:m.endsWith("'")?m.slice(0,-1):m+"'";
let resetTable;
function buildResetTable(){
 const ids=points.map((_,i)=>i),paths=new Map([[solved.join(''),[]]]);
 const steps=[...sides+slices].flatMap(f=>[f,f+"'",f+'2']).map(m=>[m,turn(ids,m)]);
 const apply=(s,p)=>p.map(i=>s[i]).join('');
 const pairs=[];
 for(const [m,p] of steps)paths.set(apply(solved,p),[reverseTurn(m)]);
 for(const [m,p] of steps)for(const [n,q] of steps){
  if(m[0]===n[0])continue;
  const perm=q.map(i=>p[i]),key=apply(solved,perm);
  if(paths.has(key))continue;
  paths.set(key,[reverseTurn(n),reverseTurn(m)]);
  pairs.push([[m,n],perm])
 }
 return {paths,steps,pairs,apply}
}
function resetRoute(start,states,moves){
 if(!moves.length)return [];
 if(mode===7)return moves.map(reverseTurn).reverse();
 const frame=Object.fromEntries(start.map((c,i)=>[c,solved[i]]));
 const key=s=>s.map(c=>frame[c]).join('');
 const {paths,steps,pairs,apply}=resetTable??=buildResetTable();
 // Drop loops. A known shortcut to an earlier position also shortens long undos.
 const seen=new Map();
 let back=null,state;
 for(let i=0;i<states.length;i++){
  state=key(states[i]);
  const prior=seen.get(state),direct=paths.get(state);
  if(direct){
   back=null;
   for(let j=direct.length-1;j>=0;j--)back={move:direct[j],next:back,length:direct.length-j}
  }else if(prior&&prior.length<=(back?.length||0))back=prior;
  else back={move:reverseTurn(moves[i]),next:back,length:(back?.length||0)+1};
  seen.set(state,back)
 }
 const undo=[];
 for(let node=back;node;node=node.next)undo.push(node.move);
 // Meet the solved side halfway. Search only for routes faster than undo.
 if(undo.length>3)for(const [m,p] of steps){
  const tail=paths.get(apply(state,p));if(tail)return [m,...tail]
 }
 if(undo.length>4)for(const [pair,p] of pairs){
  const tail=paths.get(apply(state,p));if(tail)return [...pair,...tail]
 }
 return undo
}
function animateReset(start,states,moves,view){
 if(calm()||!moves.length)return;
 const route=resetRoute(start,states,moves);
 if(!route.length)return;
 const flat=!in3D(),host=box.querySelector(flat?'.swipeFace':'.viewport');
 const canvas=document.createElement('canvas');
 canvas.width=canvas.height=760;canvas.className='resetReplay';
 canvas.setAttribute('aria-hidden','true');
 host.append(canvas);
 // Only the overlay moves. The legal game state has already reset and accepts input immediately.
 const duration=Math.min(1250,route.length*105),begin=performance.now();
 const delta=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));
 const yaw=delta(view.yaw,camera.yaw),pitch=delta(view.pitch,camera.pitch);
 let frame,index=0,sounded=-1,state=states.at(-1),lastClick=-Infinity;
 // Reuse sticker permutations when a long unwind spans many moves per frame.
 const permutations=new Map();
 function stop(){
  cancelAnimationFrame(frame);canvas.remove();
  document.removeEventListener('pointerdown',stop,true);
  document.removeEventListener('keydown',stop,true);
  document.removeEventListener('visibilitychange',stop)
 }
 function tick(now){
  if(!host.isConnected||document.hidden)return stop();
  const t=Math.max(0,(now-begin)/duration);
  if(t>=1)return stop();
  const pos=t*route.length,k=Math.floor(pos),u=pos-k,ease=t*t*(3-2*t);
  while(index<k){
   const m=route[index++];
   if(!permutations.has(m))permutations.set(m,turn(points.map((_,i)=>i),m));
   state=permutations.get(m).map(i=>state[i])
  }
  const angle=flat?{yaw:0,pitch:0,flat:true}:{yaw:view.yaw+yaw*ease,pitch:view.pitch+pitch*ease};
  renderCube(canvas,state,route[k],u*u*(3-2*u),angle);
  // Very long histories skip frames. Never fire a backlog of overlapping clicks.
  if(k!==sounded){
   sounded=k;
   if(now-lastClick>=76){feedback.click();lastClick=now}
  }
  frame=requestAnimationFrame(tick)
 }
 document.addEventListener('pointerdown',stop,true);
 document.addEventListener('keydown',stop,true);
 document.addEventListener('visibilitychange',stop);
 tick(begin)
}

function act(a){
 if(mode===7&&phase==='settling')return;
 if(intro)return introAction(a);
 const i=Number(a.match(/\d+$/)?.[0]);
 if(games.includes(a))tryGame(a);
 if(/^(faceLevel|size)\d+$/.test(a))a=a.replace(/\d+$/,'');
 if((a==='edit'||a==='exit'||a==='list'||a==='home')&&timed()&&phase==='play')return pause();
 switch(a){
 case 'dailyStats':return recordHub(mode===12?gameRun?.game.id+'@'+gameRun?.puzzle:mode===7?'solves':mode===6?'':'daily');
 case 'faceResult':return reopenFace();
 case 'records':return recordHub();
 case 'solvePrefs':return openSolvePrefs(true);
 case 'dismissControls':box.querySelector('.controlsTip')?.remove();return;
 case 'orient':homeView();if(mode===12&&gameRun)gameRun.hold=[...gameRun.stood||[]];return play();
 case 'gameHint':return gameHint();
  case 'hiddenFaces':if(mode===12){gameSides=!gameSides;if(gameRun?.own)gameRun.own.fit=null}else if(mode===7)solveSides=!solveSides;else showHidden=!showHidden;return play();
 case 'picture':return requestTileExit();
 case 'discardTile':if(mode===5&&phase==='paused')leaveTile();return;
 case 'retryTile':{if(!tileRun)return;const k=tileRun.k;leaveTile();return enterTile(k)}
 case 'keepTile':return settleTile(false);
 case 'useTile':return settleTile(true);
 case 'faceKit':return openKit(brushTools[faceBrush][1]);
 case 'faceTimer':return findPath(data.drawing).length?countdown(()=>tryDrawing(true)):tryDrawing();
 case 'facePreview':return showDesignPreview();
 case 'realCube':return cubePage('solve',solving?.puzzle||window.CubeEnter?.last||'3x3');
 case 'savedCubes':return cubePage('saved',false);
 case 'bothCubes':return bothCubes();
 case 'dailyFive':return daily();
 case 'faces':return openPage(facePage);
 case 'mosaics':
  return openMosaics();
 case 'playFace':return playFace(nextFace());
 case 'faceLevel':return faceLevel(i);
 case 'ownFace':$('soloLaunch').onclick();return selectWork(true);
 case 'size':return pickSize(i);
 case 'carryOn':return showBoard();
 case 'drawOwn':return fromMosaics(a);
 case 'startGwil':return openMosaicDesign('Gwil');
 case 'pickPicture':case 'newMystery':case 'myDesigns':return fromMosaics(a);
 case 'gameBack':return gameBack();
 case 'solves':return solvesPage();
 case 'clue':return giveClue();
 case 'showSolve':return showSolve();
 case 'nextCube':return startSolve(nextSolve());
 case 'againCube':return startSolve(daySolve.i);

 case 'saveMoves':return saveMoves();
 case 'soloGuide':return showSoloGuide();
 case 'physical':
 case 'done':return physicalMatch();
 case 'confirmFinish':
  if(phase!=='confirmMatch')return;
  phase='play';return finish(true,[],heldTime);
 case 'continueSolve':
  if(phase!=='confirmMatch')return;
  elapsed+=performance.now()-started;
  phase='play';clock();return play();
 case 'tryDrawing':return tryDrawing();
 case 'edit':return faceRun?openPage(facePage):editDrawing();
 case 'nextDayLevel':if(mode===3&&phase==='finished'&&!practice&&dayKey===today()&&!dailyClosed())return start(nextDaily());return daily();
 case 'endDay':return finishDay();
 case 'notFinished':return reopenLevel();
 case 'startTimer':if(mode===3)return;return countdown(()=>{practiceTimer=true;elapsed=0;history=[];rawMoves=[];clock();play();window.scrollTo(0,0)});
 case 'leave':if(mode===4)return faceRun?openPage(facePage):editDrawing();if(mode===3)return daily();
 case 'exit':return home();
 case 'home':return home();

 case 'clear':{
  confirmAction(tr('Clear single cube records?'),'',tr('Delete'),()=>{clearRecords();recordHub('single')});
  return
 }
 case 'pause':return pause();
 case 'resume':
  if(mode===3&&!practice){
   syncOfficial();
   if(dayKey!==today()||dailyClosed()||slotsFor(dayKey)[level]?.token!==runToken)return daily();
   beginOfficial()
  }
  phase='play';clock();return play();
 case 'hub':return daily();
 case 'retry':if(mode===3&&!practice)return; if(mode===4)return practiceTimer?act('faceTimer'):tryDrawing();return mode===3&&dayKey!==today()?daily():start(id);
 case 'result':{const r=result;if(shareable(r))protect(()=>shareResult(r));return}
 case 'watch':
  if(mode===3&&!practice)return;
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

 case 'undo':if(mode===10)return learnUndo();if(mode===12)return gameUndo();if(history.length){feedback.hit('turn');parFiveUndo()}rawMoves.pop();history.pop();return play();
 case 'undoDrawing':if(history.length){redoDrawings.push(data.drawing);data.drawing=history.pop();save()}return free();
 case 'redoDrawing':if(redoDrawings.length){history.push(data.drawing);data.drawing=redoDrawings.pop();save()}return free();
 case 'faceLibrary':return openLibrary();
 case 'blankFace':{
  const blank='W'.repeat(9);
  if(data.drawing===blank)return openFace(blank);
  return confirmAction('Start again?','This will replace your picture. You can undo it.','Start',()=>openFace(blank))
 }
 case 'resetFace':{
  const next=colours[resetIndex()].repeat(9);
  if(data.drawing!==next){redoDrawings.length=0;history.push(data.drawing);data.drawing=next;save()}
  brush=-1;return free()
 }
 case 'reset':{
  if(phase!=='play')return;
  if(mode===10)return learnReset();
  const start=initialCube(),states=history,moves=rawMoves,view={...camera};
  history=[];rawMoves=[];homeView();parFiveFresh();
  // Daily and mosaic clocks keep running. Solo practice restarts on the tap as before.
  if(mode!==3&&mode!==5&&mode!==7){elapsed=0;if(timed())clock();else started=performance.now()}
  play();return animateReset(start,states,moves,view)
 }
 }
 if(a.startsWith('learn'))return learnAct(a);
 if(a.startsWith('cube'))return startSolve(i);
 if(a.startsWith('mode')){
  if(i===2){categories(true);gallery.showModal();return}
  mode=i;
  if(mode===3)return daily();
  if(mode===4){brush=-1;return free()}
  return home()
 }
 if(a.startsWith('daily'))return selectDaily(i);
 if(a.startsWith('ink')){brush=brush===i?-1:i;return free()}
 if(a.startsWith('tile')&&brush<0&&phase==='free')return tryDrawing();
 if(a.startsWith('tile')&&brush>=0){
  const next=dab(data.drawing,i,colours[brush]);if(next===data.drawing)return free();
  redoDrawings.length=0;history.push(data.drawing);data.drawing=next;save();return free()
 }
 if(a.startsWith('slice')||a.startsWith('inverseSlice'))return playTurn(slices[i]+(a.startsWith('inverse')?"'":''));
 if(a.startsWith('prime'))return playTurn(sides[i]+"'");
 if(a.startsWith('side'))playTurn(sides[i])
}
// Keyboard turns work with either layout and both cube views. Ignore typing,
// native browser shortcuts and dialogs displayed above the solve.
function solveKeydown(event){
 if(box.hidden||phase!=='play'||event.defaultPrevented||event.isComposing||event.altKey)return;
 const target=event.target;
 if(target?.isContentEditable||target?.closest?.('input,textarea,select,[role=textbox]'))return;
 // In a replay, Help and possibly Settings remain open beneath the tutorial.
 if(intro?.replay){
  if(!tileDialog.contains(target))return
 }else if(document.querySelector('dialog[open]:not(#tileChallenge):not(#enlarge)'))return;
 if(!tileDialog.open&&document.querySelector('dialog[open]'))return;
 if(intro){
  if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
   event.preventDefault();
   if(intro.busy||intro.returning)return;
   if(!event.repeat)playTurn(event.key==='ArrowLeft'?'U':'D')
  }
  return
 }
 const key=event.key.toUpperCase();
 const undo=key==='Z'&&!event.shiftKey&&(event.ctrlKey||event.metaKey);
 if(!undo&&(event.ctrlKey||event.metaKey))return;
 const turnKey=/^[RLUDFBMES]$/.test(key);
 if(!turnKey&&!undo&&key!=='BACKSPACE'&&!(key==='P'&&timed()))return;
 event.preventDefault();
 if(event.repeat)return;
 if(undo||key==='BACKSPACE'){
  if(mode===10||mode===12||history.length)act('undo')
 }else if(key==='P')pause();
 else playTurn(key+(event.shiftKey?"'":''))
}
document.addEventListener('keydown',solveKeydown);
// All inputs commit one legal layer turn through the same path.
function playTurn(move,progress=0){
 if(phase!=='play'||box.hidden)return;
 if(intro)return introTurn(move,progress);
 if(mode===10)return learnTurn(move,progress);
 if(mode===12)return gameTurn(move,progress);
 // What's pressed is a side of the cube as it's being held. What's kept is the turn of the cube as it began.
 const shown=move;move=gameReal(move);
 const before=history.at(-1)||initialCube();
 // A 2×2 has no middle layers.
 if(pocketSize(before)&&slices.includes(move[0]))return;
 parFiveTurn(move);rawMoves.push(move);
 history.push(turn(before,move));
 if(mode===7&&isSolved(history.at(-1)))return cubeDone(shown,progress,before);
 const align=mode===7?null:matchingRotation(history.at(-1),puzzle[0]);
 if(align){
  const matched=()=>{
   // Finishing the last tile can close the solve screen and restore its previous history.
   const solvingTile=tileRun;
   const seen=gameHeld(history.at(-1)),way=matchingRotation(seen,puzzle[0])||[];
   finish(false,align);if(!way.length||solvingTile&&tileRun!==solvingTile)return;
   showAlignment(seen,way);
   // Leave time to see the last whole-cube turn.
   if(tileRun&&returnTimer)returnSoon(3600)
  };
  if(mode!==5||!spatial||calm()){feedback.hit('turn');return matched()}
  // Show the winning turn like any other. The clock stops when it is made.
  const run=tileRun,stopped=performance.now();
  clearInterval(tick);play();phase='settling';
  box.querySelector('.viewport canvas').animateTurn(shown,progress,1,before);
  const timer=setTimeout(()=>endTurn?.(),move.endsWith('2')?480:340);
  endTurn=()=>{
   clearTimeout(timer);endTurn=null;
   if(tileRun!==run||phase!=='settling')return;
   phase='play';started+=performance.now()-stopped;matched()
  };
  return
 }
 play();
 if(in3D())box.querySelector('.viewport canvas')?.animateTurn(shown,progress,1,before);else feedback.hit('turn')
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
 if(e.key===key)syncRecords();
 if(e.key===key&&!box.hidden&&mode>5){syncOfficial();syncSolves();if(phase==='front')homeScreen(false);else if(phase==='solves')solvesPage()}
 if(e.key===key&&!box.hidden&&mode===3){
  syncOfficial();
  if(phase==='daily'||(phase==='finished'&&!practice)||(!practice&&['play','paused'].includes(phase)&&slotsFor(dayKey)[level]?.token!==runToken))daily()
 }
 if(!permitted()){$('raceSave')?.replaceChildren();$('resultSave')?.replaceChildren();$('pictureSave')?.replaceChildren();box.querySelector('.gameCard')?.replaceChildren()}});
// The rest of the play area still handles swipes, keypad moves and camera rotation.
box.addEventListener('pointerdown',e=>{
 if(intro||phase!=='play'||!timed()||mode===3||e.button!==0||!e.isPrimary||e.timeStamp<started)return;
 if(!e.target.closest('button[data-do="physical"]:enabled'))return;
 consumeFinishPress(e);physicalMatch(e.timeStamp)
},true);
box.onclick=e=>{const w=e.target.closest('.word');if(w)return openWord(w.dataset.word);const b=e.target.closest('button');if(b?.dataset.do)act(b.dataset.do);else if(b?.dataset.act&&mode===12)gameTap(b)};
// The size selector stays on screen. The mosaic editor retains its own state.
function markSize(){
 window.syncWorkModes?.();window.rememberScreen?.();labelBack();
 $('soloLaunch').setAttribute('aria-pressed',String(!box.hidden&&![3,6,7,8,9,10,11,12].includes(mode)));
 for(const [key,z] of [['miniSize',9],['small',18],['large',30]])
  $(key).setAttribute('aria-pressed',String(box.hidden&&side===z))
}
$('soloLaunch').onclick=()=>{
 if(active!==null||(!box.hidden&&phase==='free'))return;
 if(!box.hidden)pause();
 document.body.dataset.one='';box.hidden=false;markSize();
 brush=-1;free();window.scrollTo(0,0)
};
function openFace(s){
 if(s!=='WWWWWWWWW')rememberItem(3,s);
 if(box.hidden)$('soloLaunch').onclick();
 if(data.drawing!==s){editorHistory.push(data.drawing);redoDrawings.length=0;data.drawing=s;save()}
 brush=-1;free()
}
function closeFace(){
 if(box.hidden)return;
 pause();box.hidden=true;delete document.body.dataset.one;
 clearTimeout(pendingTotals.get(freeCount));markSize();window.scrollTo(0,0)
}
window.faceEditor={gallery:singleGallery,useFaceTool,draft:()=>faceStored?data.drawing:null,label:s=>{
 const i=challengeIndex.get(s);
 return i===undefined?tr('Free play'):challengeLabel(i)
},current:()=>!box.hidden&&phase==='free'?data.drawing:null,open:openFace,close:closeFace,sync:markSize};
for(const key of ['miniSize','small','large']){
 const select=$(key).onclick;
 $(key).onclick=()=>{
  closeFace();
  if(inkEnabled)window.setBoardInk(false);
  select();markSize();refreshDaily()
 }
}
markSize();
$('options').addEventListener('click',()=>{if(!box.hidden)pause()});
$('settings').addEventListener('close',()=>{
 if(box.hidden)return;
 markSize();
 if(phase==='free')free();
 else if(phase==='daily')daily();
 else if(phase==='front')homeScreen(false);
 else if(pages[phase])pages[phase]();
 else if(phase==='play')play();
 else if(phase==='confirmMatch')confirmMatchScreen();
 else if(phase==='paused')pausedScreen()
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!box.hidden)pause()});
setInterval(()=>{if(!box.hidden&&['daily','front','solves'].includes(phase)&&dayKey!==today()&&!$('adultPanel').open&&!$('confirmBox').open)({daily,front:homeScreen,solves:solvesPage})[phase]()},30000);
// Normalise the six possible centre colours by rotating the solved cube.
// The input order is right, left, up, down, front, back.
const frames={G:'ROWYGB',B:'ORWYBG',R:'BGWYRO',O:'GBWYOR',W:'ROBGWY',Y:'ROGBYW'};
const recolour=(state,frame)=>state.map(c=>frame[colours.indexOf(c)]);
const standard=target=>[...target].map(c=>colours[frames[target[4]].indexOf(c)]).join('');
const hardCodes=["QDJPCOFOI","QGPKADILC","QFIRAMDMJ","NLMHADGJF","NIMKADGJC","QCLRDMAMG","QJPHADILF","QAGPFOCOL","RHMEBJFGA","PJBRAELAG","IFOQARJAI","ADJRAIDMJ","KODGAMLDI","PKOEBIDLC","OAJRAHEGD","MJPLAIJNC"];
const routeCache=new Map([['GGGGGGGGG',[]],...bank.map(([s,path])=>[standard(s),path])]);
let table;
// Tie-break only. Prefer keeping the grip, seeing the turning face, and
// making a single quarter turn. Additive costs are invariant under reordering
// opposite faces, so the same commuting-turn pruning remains valid.
function turnEffort(m){
 return (m[0]==='z'?6:m[0]==='B'?4:m[0]==='D'?1:0)+(m.endsWith('2')?2:0)
}
const effort=path=>path.reduce((sum,m)=>sum+turnEffort(m),0);
function indexRoutes(maxTail=4){
 for(const code of hardCodes){const [p,path]=decodeRoute(code);routeCache.set(p,path)}
 const turns=[...sides].flatMap(s=>suffix.map(d=>s+d));
 const perm=turns.map(m=>turn(points.map((_,i)=>i),m));
 const positions=front.filter((_,i)=>i!==4);
 const cost=turns.map(turnEffort);
 const layers=[[[0,positions,0]]],codes=[],fees=[];
 // Assign bit positions by length, then effort. This makes the first
 // matching prefix optimal for a fixed suffix and final orientation.
 const bounds=[0],offsets=[];
 // Prefixes are full cube states, packed into one bit per sequence
 // for each (sticker position, colour). Suffixes need only 8 positions.
 const masks=Array.from({length:54*6},()=>new Uint32Array(1600));
 // Count each effort bucket first, then populate the same order without
 // retaining tens of thousands of temporary 54-sticker states.
 function add(state,code,prev,left,fee){
  if(left===0){
   if(!state){offsets[fee]=(offsets[fee]||0)+1;return}
   const j=offsets[fee]++;
   codes[j]=code;fees[j]=fee;
   for(let k=0;k<54;k++)masks[6*k+state[k]][j>>>5]|=1<<(j&31);
   return
  }
  for(let m=0;m<18;m++){
   const f=Math.floor(m/3);
   if(f===prev||(prev%2===1&&f===prev-1))continue;
   add(state&&perm[m].map(i=>state[i]),code*32+m+1,f,left-1,fee+cost[m])
  }
 }
 const init=solved.map(c=>colours.indexOf(c));
 for(let d=0;d<=maxTail;d++){
  // Only the offline lesson generator needs a fifth suffix turn.
  if(d<=4){
   offsets.length=0;
   add(null,0,-1,d,0);
   let next=codes.length;
   offsets.forEach((count,i)=>{offsets[i]=next;next+=count});
   add(init,0,-1,d,0);
   bounds.push(codes.length);
  }
  if(!d)continue;
  const layer=[];
  for(const [code,p,fee] of layers[d-1]){
   const prev=Math.floor(((code&31)-1)/3);
   for(let m=0;m<18;m++){
    const f=Math.floor(m/3);
    if((!code&&f===5)||f===prev||(prev%2===1&&f===prev-1))continue;
    layer.push([code*32+m+1,p.map(k=>perm[m][k]),fee+cost[m]])
   }
  }
  layers.push(layer.sort((a,b)=>a[2]-b[2]))
 }
 const words=Math.ceil(codes.length/32);
 if(words>masks[0].length)throw Error('Prefix index too small');
 function unpack(n){
  const result=[];
  for(;n;n>>>=5)result.push(turns[(n&31)-1]);
  return result
 }
 return (target,minimum)=>{
  // Centre-normalisation removes choice of face. Search the four in-plane
  // orientations at each depth, then undo the winning rotation for free.
  const candidates=[];
  for(const end of ['',"z'",'z2','z']){
   candidates.push({end,values:[...target].filter((_,j)=>j!==4).map(v=>colours.indexOf(v))});
   target=[6,3,0,7,4,1,8,5,2].map(k=>target[k]).join('')
  }
  // A lesson already has a proven minimum. Only search its exact layer.
  // Ordinary distance queries still stop at the first sufficient match.
  const depth=minimum?Math.max(0,moveScore(minimum)-4):0;
  const prefix=minimum?Math.min(4,moveScore(minimum)):4;
  const start=minimum?bounds[prefix]:0,stop=bounds[prefix+1];
  for(let level=depth;level<layers.length;level++){
   let best=minimum,limit=minimum?effort(minimum):Infinity;
   for(const {end,values:[a,b,c,d,e,f,h,i]} of candidates){
    const rotation=end?turnEffort(end):0;
    for(const [tail,p,fee] of layers[level]){
     const extra=fee+rotation;
     if(extra>=limit)break;
     const A=masks[p[0]*6+a],B=masks[p[1]*6+b],C=masks[p[2]*6+c],D=masks[p[3]*6+d],
           E=masks[p[4]*6+e],F=masks[p[5]*6+f],H=masks[p[6]*6+h],I=masks[p[7]*6+i];
     for(let j=start>>>5;j*32<stop;j++){
      if(minimum&&fees[Math.max(start,j*32)]+extra>=limit)break;
      let bits=A[j]&B[j]&C[j]&D[j]&E[j]&F[j]&H[j]&I[j];
      if(j*32<start)bits&=-1<<(start%32);
      if(!bits)continue;
      const k=j*32+31-Math.clz32(bits&-bits);
      if(k>=stop||fees[k]+extra>=limit)break;
      const path=unpack(codes[k]).reverse().concat(unpack(tail));
      if(end)path.push(end);
      if(minimum){best=path;limit=fees[k]+extra}
      else{
       if(!best||moveScore(path)<moveScore(best))best=path;
       if(level||!moveScore(best))return best
      }
      break
     }
    }
   }
   if(best)return best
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
const packedDistances="000060001b0007x000860009v000gt000hy000rd001470015b001at001by001ks001ly001vx0025y003c5003k8004nd0051a005zz006by006o4006p9006pi006v4006ve006vo006vv006w8006xu007ny007pv007x6007xz007ya007zw00807008bb008da008dj008jx008lv009xy00c3f00h5v00hcv00hky00ia800jo800k0500kom00krx00o0100o3b00ofv00onc00onx00ozb00qrh00rc000rfn00rfu00rzw011o9011pu011rk011zw01404014190147y014gu014qu014rx015090150u0153u015450155k015810159y015a9015ar015bb015bm015bw015c6015e4015ku015lx016u3016uo016z1016zx01761017bb017fh018000183c018bo018k1018na018nw0190x01a9z01aar01abk01abw01adb01ao201ap701arz01avv01axl01b0001b0b01b0w01b5301b5n01b5w01bbf01bc101bck01bfd01bfw01bk101bnz01bo801bp301bpn01bq701bs301bt901bu201bw001bwl01bxy01byr01bz201bzc01bzt01c0601c1u01c9w01cbk01cbs01dcj01dnv01do401dzb01dzt01f4601fdn01fe501fg401flx01fmh01fnv01inc01inx01lzv01m7y01m9u01mbt01ppa01pqe01uvw01vze025cm025zy02bcp02ffv02tbx02tnl02uzw02w2002zc102zyt02zzd02zzu03bo703fg103fjx03gnx03gp203ivv03jzd03jzx0400l043zx047kb04h4p04hbw04iz204jbl04k3d04kk104kna04knv04mbl04mvw04nbg04nbz04nw104nzu055zz056nw056vw057c1057pe057zx058c60601l061nz064cx065bx069fz06abk06bnx06bz306bzu06cbt06job06n3y06o0706o1b06p4706rcq06rjd06rjy06s0206sk206snd06t7e06t7n06u5006ua006ubn06uo506up006upa06utz06uv306uvd06uvw06uw706vd606vfx06vi606vnz06vo906vpx06vs606vta06vuy06vw106vxz06vya06vyu06vz406vze06vzo06vzy06w0806wln06xc006xos06xpn06xpw06xzw0755w075rm075zd075zx078nh07a8607c0c07eop07fc007fcl07ffw07fw207j9607pnz07po907ppv07rpm07s0507t5b07tas07tbx07u0x07w0b07wk107y9z07ybl07yo307yvw07z0207zc007zcb07zfx07zn507zny07zpx07zs507zux07zw107zya07zys07zzb07zzv081or081za0838x083ld089zw08blq08kc508lnx08lzv0903w093cv098zo09has09hbw09ncl09nny09nzv09odi09pnv09po509xzx09y9w09zy609zzv0agv50b64v0bc9x0bpo60buq20busl0buvv0c5w10c5zx0c8pz0ckok0cuz20cuzx0czzu0d8ld0e9ex0embx0f9dy0fhpx0gntj0guvx0guw80guxl0gv5y0gvzx0gwjy0gwp70h2sz0h3p70h49r0h4vy0h55n0h55x0h5zo0h5zy0h7px0hfzy0hled0hpzx0hubs0huzx0hyq20hzzw0i0070ijzx0ip3w0iqkd0k7zw0knfl0kok30l5bx0laby0lb020lbpx0lbww0lbzn0nfjc0nfjx0ngg50ngnd0nio40nip90nitx0nivu0nje80nji40njpv0njzv0o3fv0o3xz0o3zw0ojc40okms0oknb0onbz0onrb0onzu0osc10oxvs0oybu0p6sl0qupa0qus10qusl0qvzx0rcjk0rck30rdrn0reab0rffx0rftb0rfzf0rfzy0rvg20rwny0rzzw0s0bv0sism0skjw0tvbl0tw1o0tz7v0u11m0u7zx0uccl0ucw10wpzy0y8tv0z07x0z59m0z6bx0z6oy0z6vu0z7zw0zh0x1000b100vw101zx10abx10anv10bzu10cbt10knl10l1810mbu10u0a10upa10vzx117f211gmr11h4811o9811pq811pzy11re811uc2124vt12n8c13pzu14004140191403f1406q1407v1408f140nz14145141ar141bw143g01457w146o6146pa146vv147c1147zw14gbn14kqr14l8m14o3b14ok214vas14zyc1501l15406154o015546155ar155bw15auw15bc115by915bzw15pof15pqx15pv015q0x15qj915qnx15qux15uvw15z5v164pv16uz217c0517fe217fg017fjd17fjn17fjw17fll17g3b17gg517gkc17gnc17io617ip917ivd17ivw17j8517jeu17pod17zod18gqu18k0218k0m18kk118knc18knx18nc018nzx18q4c18wxm195041957n1957w1959u1969p196lm196o6197zx1989w19phn19rfx1a1fy1aa001aa9p1aa9z1aabm1aabx1abzx1ao051ao1k1ao5z1ao6r1ao7x1aozy1ap461apbd1aq021arg11arjc1arjx1artd1at1a1at5z1at6s1at7m1au9z1aubn1auo31auoo1auox1aup81aupi1auqx1aury1ausk1autw1auu81auur1auvc1auvt1auw61auxj1auxs1auy41auz91av011av5d1av5u1av8y1av991avby1avck1avfu1avi31avj81avkx1avnw1avo71avp31avpu1avrk1avs41avt91avtj1avu21avxx1avys1avzc1avzv1aw061aw241aw9v1awbt1awc51axo71axpv1b4q31b4sl1b4zt1b50x1b55u1b57k1b5bz1b5pv1b5zw1b6071b7o71bevv1bf831bf991bfc01bfcl1bffu1bfzw1bj1y1boo31bp0w1bp5v1bpjj1bpo91bppd1bppu1bprk1bpya1bpzw1bq7z1bqbk1btas1btbx1bu0y1buu41bw011bwk21bwkn1bwkx1bwnb1bwnx1bya01byo31bys01byvw1bz541bza31bzc01bzfx1bzhv1bzi51bzny1bzo91bzpn1bzpx1bzs41bzt91bzw01bzwm1bzyt1bzz31bzzd1bzzn1bzzv1c0071c0101c01l1c01u1c0bu1c1nd1c1pv1c9ny1ca381ca9v1cabk1cabt1cio61civw1ciw71ckdj1ckk41cklt1cko21ckzz1cl641clg51clgp1clpu1cly61ct041d34v1dok71dpn31dpnm1dpo61dppv1dzy61e1bx1e76i1eriq1fbzd1fbzw1fmkj1fnm11fnnx1g9km1hzyd1infy1iunx1iy0s1j0061j8da1kdny1kj9n1kkbn1kp461krte1kupa1kv6i1kvpw1kvzw1kxbz1lzc01lzzm1lzzv1m9c11m9yu1m9zy1ma9w1mc051mh7n1mio41mip91mjnx1mjzw1mkc51mkda1mkdj1mkk51mklu1mvnx1npdx1npo51nxnq1nxzw1o16z1o6vw1o7zx1o81v1oah31ob461obby1ogo51ogz91oqal1ornp1oybq1p4ry1p5as1p5bx1p6a41p6s61p6u31p6w21p6zy1p8k21p8nb1pbfx1pbzu1pc071pc9w1pfks1pp701ppbz1qg8l1qoix1qwwl1qzfx1qzze1qzzv1rfjd1rjzy1sbr41tiu71udzv1uuvx1uwk71v4vy1v5zx1vaw31vppo1vzzw1w3ct1wgkd1xnzw1xv4y1y4bq1ybxm1yczz1ygbn1ygk01yh5w1yhze1z3461z4bs1z5ar1z6031z6zx1zbzu1zpog1zsiy1zuvv1zvfw1zw9x1zya6200042000z200522005x200u5200w2200z3200zy2017z201o3201q1202nd203cy2046o204w8205022050x205202053y205542055e2055o2055v205682056s205fv205o8205pw205u3205w1205xz205z4205zd205zn205zw20611206bv206tx206vv2075v207i3207xy207zv20a0320abr20adq20af220bo220c3b20ck220fax20fbq20fc020ffu20fm120fw120h0m20kmd20koa20kpx20ku420o1l20p5v20pny20pot20ppu20pq720so020tar20tbc20tc720tvx20u0220u0x20u5420ubq20uf420uny20up420usf20uu320uue20uz120uzc20uzw20v8u20v9420vbl20vq020w0020w0l20wid20wna20wnw20wu120x7n20xcl20xff20xrn20xzy20y9z20yb120ybk20yln20yo220yrz20yw720z0020z0b20z1z20z5220z5v20za120zbf20zbp20zc120zck20ze920zfw20zh120zhk20znz20zo820zpw20zru20zs420zu120zux20zw020zwl20zxy20zz120zzc20zzm20zzt210102101k2101u210422108j2108t2109w210b0210ba210bk210bs211o4213at213c82140x215b2215bv219rl219rv219zd21a1l21a9d21abj21abt21pq121q3x21qkm21qnd21t0d21t5w21tc021tzx21uu6220yr222sm22dpv22har22i0x22icm22iya22izx22k0022kna22n0122n2122nbz22nnx22nyt22nzu230ur23f0523fj123gbn23gbx23h0n23h5v23hpw23hzx23nda241pv241zx2460y246cm246zw249cw249zy24a9z24abk24abv24avx24bzu24c4324hb224knl24uo524vnz24vze24vzx24wbl24zq6250052505y250pe250u5250z4251td252k2253hn254by254vx255032550o2550y2553z2555d2555n2555w255cl255fx255o9255px255u4255yu255ze255zo255zy256082569x256k7256u7257pc257pw257zm257zw25abr25f5w25fcl25ffv25fwn25p3g25ppw25pzx25s0z25tas25tp925u0325upy25uu425uz225uzm25uzx25v0725w0125wk125wnb25y3a25y9z25yp925z0125z0m25z0w25z5w25zc025zcl25zfo25zny25zo925zpx25zru25zs525zuy25zw125zwm25zz225zzc25zzv2608a260bu261pb269zw26a0s26a9w26bi426bzv26o0z26uu726vbz26vo826vpw26vzv273fv275o727iz227izw27nfx27nny27nzv27obu27pnv27tbw27wtz27xzx285tn2ayrs2azzv2b0a92bei62bpoy2bptx2bq012bqi32brfz2bt0x2bt4t2bt5u2btpv2c0022c05w2c3fv2c3zx2c5s42cknc2clpz2cmaa2cn012cnbr2cnbz2cnzc2cnzu2cr812dass2eygs2f55w2f5zx2f7l72faug2fffw2ffzy2fv1w2fz5x2fzfx2g60c2ghst2gv472gvj82hpzu2jbc22k0zw2k18j2k4642kffe2kk5y2knrf2ko012kokl2kw3e2ljdh2ltzw2mf472mgph2mnpy2mnz32mnzv2n6vv2nfcy2nfjm2ng0a2ngbx2nh0x2nh3x2nitw2nrfw2o17v2o1q82o21w2o8nn2o9zz2oa632oabl2oabx2obz32obzu2odnm2p3co2p6302pigt2py002qfsl2rdpx2rfzw2s0052s1qz2saa52sb4z2sb6x2srv82t5as2t5pv2tbzx2tqta2tvnq2tz5a2u0022u00x2u0502u05l2u0f12u0p12u0uy2u0y82u0z12u0zw2u5042u50y2u5522u55v2uczv2ukp12uspz2uuz12uz022uz5y2uzoa2uzpy2uzy02uzyu2uzz42uzzn2uzzw2v0bv2vi8d2vipa2vivx2vpm42vpmo2vpoc2vpox2vptd2vptw2vq3b2vq8x2vqk12vqnc2vqnx2vt042vt5w2w00m2w0nd2wbkg2wjc52wk022wk0m2wkk12wknc2wknx2wma02wmo52wnfy2wnzx2x50z2x6462x88v2xf7n2xfcx2xffy2xfhn2xgbm2xgbx2xh042xh5w2xhzx2y13z2y5at2y65y2y8kc2y9c32ya1y2ya9z2yaas2yabd2yabm2yabx2yb5p2ybzx2yilq2yrty2ysdy2yuo42yup92yuqy2yuvu2yuxt2yuy52yvzw2yybt2z0032z00d2z0512z05x2z0u42z1tc2z1tx2z2c02z3hm2z3zz2z49z2z4aa2z4bd2z4p82z4q22z4qx2z4rz2z4vu2z4y32z4z92z5012z50b2z50m2z50w2z51y2z52k2z53w2z54s2z55c2z55m2z55t2z5662z57b2z57j2z57s2z5a12z5aw2z5by2z5cj2z5fu2z5k12z5kx2z5nw2z5pu2z5s42z5tt2z5u22z5ux2z5v72z5vz2z5xx2z5yr2z5z22z5zb2z5zv2z6422z64w2z69v2z6bt2z6sj2z6tw2z6u62zaw22zc0m2zdrm2zfbz2zffu2zfzw2zo002zpo92zppu2zpxq2zpzw2zrck2zt462ztar2ztbc2zu042zu0y2zu182zw012zwk22zwny2zxq02zya02zybl2zybx2zyk02zyo42zz012zz0m2zz0w2zz3y2zz542zz5w2zzcl2zzdf2zzfx2zzn42zznf2zzny2zzo92zzpx2zzrl2zzrv2zzts2zzu22zzux2zzvz2zzwl2zzxy2zzyt2zzz32zzzd2zzzn2zzzv300073009w300bu3013y301pv309zm309zv30a9v30abk30bnx30bzv30kex30lfv30sza30t0430t0x30t3z30t5w30tzw30u1w30uox30utw30uu430uvb30vo630vpl30vpu30vz0313c231o9y31po631pzw31xzx324wl32x0934ffw34wnc34zcl34zw135els35utx35uvv360kd367ht367mt38vzx38xgh3910s391td392xd3950o3955v3969x39f5x39zc03a01v3a1s33a3463a9s53a9z43a9zy3aa9w3abny3abo83ahst3arhm3at023atuo3aup73aury3autv3auvu3bc003bizw3bnoi3bnpx3bnzv3bpn23bpnw3bpo53bs543by0r3by9w3bzxx3bzyt3bzzm3c1by3c6o43c6vv3c7zx3ch5v3ci1w3ckqs3clas3clbx3crfd3crfu3crzw3d4053d4tm3d5as3d5bx3dao33das13dbbz3dbck3dbys3dbzu3ddpu3efc23enhf3f6l73fasl3g1om3gak33ggo13gk023gnzv3goa93h0w53hqbx3i7ki3io1u3iolc3iual3iuvw3ivzy3j5zy3j8lb3j9nw3jffw3jfzn3jfzx3jg1w3jt003jzzw3mgvw3mq5t3n1zx3nuvw3o5fw3o5u43o5zw3oacm3oaze3ofc03offu3ofzv3ou033ouc03ouz13ouzx3ow013owji3oz013oz0d3ozbz3ozcv3oznx3ozzu3p5923p5s03pov03pzl13pzyc3q04h3q0nw3qgmf3qi8q3qnc03qnya3qnzv3qobu3qowp3qp013s4wp3s8k23t0053t55x3t5zy3t6093taw23tevx3tfa33tfzx3tkxs3tuzy3tzzw3uuu73v5463vfkx3wj013wkqs3wkrw3womu3wond3wozw3wqo43wqvw3wrzx3x4043x40y3x4nf3x4z33x5aq3x5bw3x8c93x8nb3x8nx3xanm3xbbz3xbrb3xbzu3xdzu3y0513y5zx3yaf23yafx3yaz33yazx3ycck3ycn43ycz13yfc13yfzx3ytv33yu023yuz03yuzv3yvoy3yw013ywnb3ywnw3yz013yza33yzbz3yzfw3yzzu3zco03zfjx3zg2b3zhfz3zio43zip93zivu3zjzw3zo033zo1r3zpod3zqny3zt023zt0x3zt1h3zta33ztbz3ztzw3zuzh3zx9q3zxat3zzg23zzjy3zzk73zzq23zzzi3zzzs400024000n4002a4003c4003x40046400k3400kn400mu400nd400ny400xc401zz402o4402vv403024035w40384403bh403c0403cl403eu403f4403fe403fv403g8403ls403m1403ml403nz403s5403w1403wc403wm403xy403y9403yt403z3403ze403zn403zw404074041v4049w404bl404bv4055v405pb405pw40cby40ctz40d5340dc140dpv40dw140dzd40dzn40dzx40e0840g0440haq40hb140hbw40ibp40ibz40iu340iz040izw40jc440jco40jcy40jje40jo240jte40jtx40jwq40k0040k0l40k3e40k3y40k7940kbz40kc840kdx40kk140kkb40kkm40km940kn140knb40knw40kpm40kpv40kul40kxe40kxx40kz040kzl40kzv40lir40lo140lzz40m1x40mbl40mbx40mly40mo540mon40mp840mt540mut40mvw40n0340n0b40n0w40n1z40n5w40n8340na140nbf40nbp40nby40ncb40ncj40nfc40nfv40ng740nm140nn340nnp40nnw40no840npw40ns440nt940nu240nvr40nvz40nwl40nxy40nys40nz240nzb40nzm40nzt40o0640o1k40o9w40obs40pc840pnb40pnv40po440ppt40pzk40pzt40ras40rc840rfj40rs140su440u0140ufl40uz140uzv40wrh40xfv40xxy40xzv40y1u40y5z40y9u40ybj40ybt40zy540zzu41hzx41q8241qbn41rpx41ru441rw241rz441rzx420k0427da427o3428nc428nx429o1429rx42abc42abl42abw42adv42bc142bzu42cbt42do542hqn42up942uvv42vzx42zt5431td432gh435024350x4355d4381a439464394r439be439by439e643af343au443aw243az343boy43bw643c0343c0n43c3d43c3y43ck343ckn43cne43cny43dkr43drx43ebn43eby43ep943evx43f0x43f2m43f8543fc143fcm43fdy43fet43ff343ffe43ffn43ffw43fhv43fnz43fpx43fs543fu343fue43fw243fwc43fwm43fxz43fyu43fz443fze43fzo43fzy43g0843g1w43g6m43g9x43gbl43gbw43h4743hfw43hmk43ho843hpw43mlr43mm043o8343poa43ppw43pya43qbv43tar43u0343u0n43uw143uz143vte43w0143w0m43w0v43w3e43w3y43wk243wkc43wkn43wnc43wnx43wzm43xzp43xzy43y0k43y1n43y8243y9z43ybm43yo443yp943z0243z0x43z5x43z8543zax43zbz43zck43zfe43zfw43zm143zny43zo943zpx43zu343zw143zys43zz143zzc43zzl43zzv440064409w440bu4415v441by441pv441z9446p3449fv449pw44a1l44a9w44ia044xc8450024503y450k3450kd450ne450ny450un453034535x453fw453zx4549x4553x45547455e8455fw455nx455o8455pw45do045dpx45k0045k0l45k3d45knc45nfw45nnx45nzm45nzv45o9y45ozz45p0l45p0u45pnv45po545pp145pzt45zzv46f2z47bzo47v3q48sfq498ld49ifb4a1ro4a3zx4abps4ac8o4acdo4agt24ai8q4aknx4anc14bk054bk244blby4bmz24bpkf4bqdc4brc04brwb4c1pw4c1y04c1zx4c3fd4c7cf4c80m4c9hy4c9o14cabd4cabm4cabx4cbc14cbnz4cbzu4ccbt4cnso4cs024d2zw4d46g4d55w4d8ry4de834deby4deo54dffx4dfke4dfpy4dfyt4dfzx4dh5w4dj0t4dktv4dphn4dpot4dppx4dpyu4dpzy4dr2c4drpx4drzw4dyo54dzzm4dzzw4e0bl4e1zb4ebg64f55v4ffo84fpnw4g0054g6ve4g7ov4gh5x4gk044gkkf4gkng4gko04gkqt4gkrb4gkrw4gkyl4gl0t4glas4gma34grc24grcl4grfw4grw24grzx4gv0t4h4064h40p4h47e4h4k54h4zz4h55k4h59y4h5as4h6u44hbc04hbzx4hdoj4hu0a4i05d4iaa24iabq4iac04iaf34iafb4iafw4iau34iauo4iaz24iazx4ifc24ifcl4iffw4ifw24ifzx4iiyn4inar4ip5x4ipoa4itat4iu044iuf34iunz4iuu34iuz24iyo54izzx4jdbx4jfjb4jip94jq3c4jq3x4jwqr4jyf14jyze4jzir4jzo14jzw34k0004k00l4k01p4k03a4k03n4k03v4k0ac4k0by4k0dd4k0g44k0k14k0km4k0kv4k0nb4k0nw4k0o64k0ul4k0zu4k29z4k2p94k3854k3c24k3cm4k3fc4k3fv4k3w24k3wm4k3ze4k3zw4k5464k5y64ka3d4kc1e4kc1l4kgpq4kic14kidq4kih24kjcp4kk024kk0m4kk3c4kkk24kkkm4kknb4kknw4km004kmo54kn034knc04knfg4knfy4kng94knnz4knt94knwl4kny94knze4knzw4ko9f4kob14koye4kp014kuy64ky9x4l57l4l6bn4l6pa4lcj14lfhl4lo3d4lp4l4lpcl4lprk4lprw4lptt4lpzy4lq9y4lqbm4lqbx4lrc24lrcl4lrfw4lrhv4lrpx4lrzo4lrzx4m8ad4ma004ma9z4mabm4mabx4mb044mb564mbze4mbzx4mrjd4mt7m4muo34mup94musl4muvd4muvu4muxk4mv5v4mvfv4mvyt4mvzw4mw254mwbu4n1tx4n5024n50x4n52l4n53x4n55u4n5a24n5z34n5zw4n8k54n8nh4n8o24n8qs4n9454na034naa34nabq4naf24naz34nbo34nc014nc0b4nc0m4nc3b4nc3x4ncbz4nck24nckc4nckn4ncnd4ncny4ndol4ndpz4ndrx4ne9z4nebx4neo24neox4neph4nerz4nevu4nf004nf0l4nf1z4nf5u4nf824nfa04nfaw4nfbf4nfbq4nfbz4nfca4nfck4nfdx4nfe94nfes4nff24nffb4nffm4nfft4nfg64nfgz4nfhj4nfhs4nfml4nfnx4nfo84nfpu4nfs34nfu14nfw04nfwl4nfyr4nfz24nfzc4nfzl4nfzv4ng064ng1u4ng604ng6k4ng7y4ng9m4ng9v4ngb84ngbj4ngbt4nh0v4nh3w4nh464nh4r4nh5t4nho74nhpv4nhy74nkk44nmdy4nmnd4no0a4np0w4np5o4npfv4npm04npmm4npny4npo94npp34nppu4npys4npzw4nq074nq7z4nq9w4nqbu4ns054nsa64nsk54nsrx4nt464ntbd4ntc74nte64nu034nu0y4nuf44nufx4nuu44nuue4nuys4nvq24nvw54nw024nw0m4nw0w4nw3e4nw3x4nwk24nwkn4nwnc4nwnx4nxq04nxrx4nxzz4ny0a4ny0k4nya04nybd4nybl4nybx4nynv4nyo44nyof4nyp94nyve4nyvx4nyxu4nyy54nyyz4nz024nz5x4nz844nzbq4nzbz4nzck4nzcu4nzfe4nzfo4nzfw4nzml4nzny4nzo94nzpx4nzq74nzs34nzvh4nzw04nzwl4nzxx4nzy94nzyt4nzz34nzzd4nzzn4nzzv4o0074o01l4o01u4o06m4o09w4o0a84o0ah4o0bk4o0bu4o15v4o1ms4o1nx4o1o64o1pv4o1ys4o1z14o1zv4o3at4o3ks4o8pi4o8vx4o9bz4o9fw4o9nx4o9zv4oa5z4oa9n4oa9v4oabk4oabt4oacz4obzm4ojq94ouqv4p0004p03c4p3c24p3cl4p3fw4p3g74p3m24p3o04p3zw4p4u54p4zg4p5004p50l4p50v4p53w4p5444p5k14p5km4p5o64p5p94p5zt4pdoa4pfo74ph464pmbx4pnff4pnzw4poy34ppo64ppp14pppv4ppz24ppzw4py9x4qnyd4qtny4rtex4ryec4scam4suzm4u3cm4u3fv4ugo14ugpq4ukk24uknb4uknv4ulkq4ump94umvx4unc14uns54unzw4vqbm4vtzv4wgx64wuvw4x6oz4xdrm4xedc4xfc14xffv4xfw24xfzw4xh464xywi4xzs54xzzv4y8a04y8ll4y9fw4y9zy4ya9d4ya9w4ybz34yv844ywqt4z00v4z1zz4z3c04z3dy4z3f34z3fn4z3fu4z3ny4z3zw4z49w4z5014z52j4z53v4z5454z55u4z5m04z5nx4z5o64z5pv4z8rb4zdpv4zfe64zjo24znc04znnx4znz34znzn4znzv4zoox4zp004zpnw4zpzu4zxxx4zxzd4zxzn4zxzw4zy9w4zyo34zzp34zzzm506vv507s6507u3507zw50cw150vbo50vbx511ne511pu51410514ro515ar515bx518nb51avw51b5x51bbz51bnx51bzu51cbt51e0651fnv51nnd52ko952kpx52kzx53abv53ccp550v355cfp55cpf561e9561pv56pv356quz56uvx56vzy57j1y57poa57ppw57s0657t0a57zzw58wyd59dpw59ffu59ixg59mab5b1zx5b6zn5bol15c5u35c5w15c5zx5c75w5ckk35ckp25ckzx5cmk15cpm05cpny5cpo95cppu5cprk5cpzw5crpv5cuu45cuz25cuzm5cuzx5cybx5cz175czzu5d1s35djkp5f7kf5fcwn5g4mp5h1te5h2kx5h55w5h5zy5hkob5hkpy5hmdc5hp5x5hppw5hrdx5hv075hzzw5i1pn5i1zm5ip1w5ivny5jfnw5jzbq5k92u5lq725njcc5nrry5o00e5o3fw5o3s55o3xz5o3zx5o41v5o5js5o5zw5o91w5oa0m5oadx5oalz5obod5odpv5odzd5odzw5oj615ojty5oknc5oknx5onc15onnz5onpw5onzu5oobt5p4r15pkvl5po3e5poae5prpx5pzre5q01x5q0bn5q0by5q83p5qart5qbzv5qr765r8qu5r9eh5rb3v5rc4t5rcne5rfcn5rffx5rfw25rfzy5rh3o5rir55ro005rpnz5rppx5rpzx5rq9x5rwnx5rxt25rzz25rzzw5tfo75tp025u6vv5unod5urfv5uv0s5uvbx5v0a15v5aq5v5bv5v9o15v9zz5vaas5vabw5vamr5vanm5vao35vbbz5vbzu5vcbt5vds35w5035wbod5wczn5wfpx5wio15wjof5wkc15wkxz5wkzx5wpnz5wpoa5wppw5wpzx5wqbm5wtcs5wund5wuz05wuzb5wuzw5wwnb5wybl5wylo5wynl5wznd5wznx5wzzu5xfnt5xgny5y03d5y0ny5y2y65yadx5yafm5yand5ydc15ydfx5ydpw5ydz45ydzx5yk005yknb5yknw5yl195yl7x5ylry5ylz65ym0a5ymbx5yn205yn5x5ync15ynw15ynzu5yund5yuz15yw3d5yz975z01a5z06r5z1465z1v15z5055z50z5z6by5z6tx5z6vu5z75v5z7zw5zcuz5zdtc5zfhm5zh025zh0c5zh0x5zh1z5zh5u5zhzw5zond5zpo15zpol5zppz5zq8n5zqbn5zrcl5zrfv5zrhu5zrta5zryt5zrzx5zt465zuu55zv0s5zwju5zwp25zybp5zyk15zz055zzc35zzg05zzo15zzry5zzzg600006000b6001m6001x6008m600a1600ab600b4600bn600by600sm600vw601026010n6010x6015v601cl601fw601j9601k2601ny601o9601ou601p4601pe601po601pv601q8601u3601uy601w0601wl601xq601xz601ya601yt601zd601zo601zw6021v6029w602bv603dx603es603fm603fv603xy603zv604046054560563605b1605bw60602606u3606z0606zw608k1608nb608nx608z0609046097o6097x609cm609fz609h4609ho609hx609o1609ok609ro609rx609zf609zy60a0960a1360a1o60a1y60a4560a5060a6260a8160a8b60a8l60a9560a9z60aaa60ab260abc60abl60abw60ak960alo60anl60anv60ao560aox60ap860api60arz60aut60avw60b0360b0b60b0l60b0w60b3x60b5360b5w60b6r60ba160bbf60bby60bck60bdz60bfd60bfw60bi360bnp60bnw60bo760bpm60bpv60bru60bs460bu260bux60bw060bxx60by960byj60bys60bz260bzc60bzl60bzt60c0660c1b60c1k60c1u60c2460c9w60cbk60cbs60cp760d3w60dnb60dnv60dor60dvy60dzt60e7x60gu460gzx60io860ixc60izm60k1o60kby60knm60knv60lbz60lck60lfv60lpv60lw060lzv60m9u60mbj60mbt60moy60ne660nnw60no760nxm60nxx60nzu60u5060vzx615036155v61661616bk61c0n61cny61dob61drn61e8261ec861fbs61fc161ffw61foa61fpx61gbv61kuy61kz361mdc61mk261mmt61mnd61mny61n6161o0161o1n61oa161oab61obo61oby61oq461ovx61p0361p0x61p5d61p5x61pc161pf461pfx61pi561pja61pk361pnz61poa61pp361ppd61ppw61prm61pv961pyu61pz461pze61pzo61pzy61q0861q9x61qbw61r8461ra261re761rfw61rn461rpn61rpw61rxo61rzm61t4561tar61tbw61u0x61vqm61vzh61w0061wnc61wnw61wvz61xzz61y0j61y1o61y8m61yab61ybm61ybx61yo461yq361z0261z0x61z2061z3z61z5461z8561zc061zcl61zfx61zhv61znx61zo861zoi61zpw61zu361zxz61zya61zyr61zz261zzb61zzm61zzv62006620896209w620bu62100621yg621yz621za629pv629zw62a2562a9w62akj62tzw62vpv62zd0630o8630yi633fx633zx637q463c0063ca163dzx63e9x63f5163fcj63ffv63fnx63fo863fpw63m0963mbm63mbw63n5x63nfx63nzv63obu63oc463pnv63po563r4663xzx63y9w63zxx647zo64ung64v0t64v2664vas64vmh651ml651o0651pw651zx6540665441655as655bx655ch658nd65bzx665z466fzp66h2a66k0x66kne66kny66ko966kp366kpw66kru66ku366kz266kzx66mdx66p5x66po966ppw66pzx66u0466uz266xzg66ybe66zzo66zzx674o867oj16803d683md683zx6871x688os688p168a8168aa168ac868ada68adw68afk68ajh68ak068anc68ap068bzz68dml68do068do968dpw68dzx68k0268kk168knc68knx68ko768kz168mbn68nzx69cfc69h0x69o3b69q1n69rm269rzw69ydn69z7l69zc169zzy6a0096a00r6a01k6a01v6a06w6a09z6a0aj6a0bl6a0bw6a0k96a1o06a1oa6a1pv6a1y06a1zw6a3ti6a6u36a80c6a8nw6aa0a6aaa06aabl6aabw6ab036abny6abpq6abpy6abzo6abzw6aj4w6aup96auvu6avo86avxy6avzw6b4e66b4qn6b50x6b55u6b5bz6b5pv6b5u26bfbg6bfc06bfcb6bfea6bffu6bfm16bfpv6bfwl6bfzn6bfzw6bg616bgbu6bj0s6bj136bj456bjat6bjq36bknf6bkp26bkpx6bkz36bm0v6bma16bmbz6bmc96bmdc6bnz66bnzz6bo1l6bo1x6boby6boo26bop86bp006bp0v6bp3x6bp486bp5u6bpbz6bpdy6bpe96bpfu6bpi26bpk06bpkw6bplz6bpml6bpn46bpnd6bpno6bpnx6bpo86bpoi6bpos6bpp26bppc6bppl6bppt6bpq66bprj6bprs6bps36bpuw6bpw06bpxy6bpy96bpys6bpz16bpzb6bpzm6bpzv6bq066bq1u6bq7y6bq886bq9v6bqbt6brcj6brdw6bre66brft6bro76brpm6brpv6bs056bt466btbm6btbx6btly6bu036butu6buu46buz26bw016bwbz6bwdx6bwk26bwkm6bwlq6bwnb6bwnx6by006by9r6bya06byab6bybc6bybm6bybx6byoz6bytq6byvx6bz026bz0x6bz5x6bzc06bzcl6bzfx6bznx6bzo86bzpo6bzpw6bzu16bzvz6bzxy6bzy96bzyt6bzz36bzzd6bzzn6bzzv6c0076c01u6c08a6c09w6c0bk6c0bu6c1m06c1n26c1o66c1pm6c1pv6c1zl6c5926c8nb6c8o56c8vd6c9ne6c9o76c9pw6c9zv6ca7x6ca9v6cabt6clxd6cpa86d70s6d8u36da016dd036dd406ddo96ddpw6deo16deom6deu56df636dfc96dfdb6dfdw6dfe46dffk6dfo66dfoz6dnze6dnzw6do9y6dobv6dpnw6dpo66dppv6dpzw6e0066edlx6ff466flzx6h5936huia6iabz6ianc6idpv6iuzv6jgn16jwhw6jzzz6k01l6k0ab6k0nv6k15w6k1u26k1zv6k5466ka006kabv6kbpp6kbzw6kcbw6knfd6l55w6lkk46lop96lppv6lpzw6lq9x6lrcb6lzc06lzy06lzzv6m4u46m4zy6m6xb6m8ac6m9546m9u36m9zy6ma9w6mby76mbzd6mio46mku76mzc56n50w6n5466nbc36ncu96ndny6ndo96ndoj6ndpu6ndrt6ndxz6ndzw6ne8a6ne9w6nfbf6nfca6nfcj6nfdm6nfdv6nfe56nffu6nfma6nfnx6nn0w6nnyt6nnz26nnzv6no9x6npnm6npnw6npzu6nwnm6nxvz6nxxp6nxxy6nxzw6ny7p6ny9w6nybu6nzpd6o0076o01b6o1au6o3g16o5ro6o6o56o6vw6o7nz6o7tb6o7zx6odcq6oh216ohu36okk66oko26okom6okqt6omk46orcl6orm26orzw6ouqu6ouvb6ov0a6ov0t6ov1x6p00b6p1dz6p1pv6p4056p41a6p47y6p4hy6p4o16p4ol6p4qt6p4rd6p4ry6p4tm6p4zz6p5096p51y6p5466p55a6p55t6p56y6p5aa6p5as6p5bd6p5bn6p5by6p5kt6p5ly6p6z26p6zx6p71c6p7936p8016p80m6p82t6p8k16p8kn6p8nb6p8nx6pa9z6pabm6pao36pap96pavn6pavw6pb026pbc06pbcl6pbfw6pbny6pbs46pbya6pbys6pbzd6pbzn6pbzv6pcbu6pdn26pdnw6pejm6pfdn6pfg46pfly6pfmi6pfnw6pl7l6pmbl6pmbu6pwvn6py2z6q8yx6qngb6qs056qtat6qtby6qtof6quyu6quzx6qzzw6rc1v6rg0m6rjnz6s7kb6sadx6shat6shby6sizy6sk3c6skmt6sknc6smo56snzw6t06u6t6bo6tagt6tb6z6tvbz6u5as6u5by6uaa06uabm6ubzw6uo076up5c6upbz6uuvx6uvsr6uvtb6uvzz6vcnx6vf226vfbi6vffw6vt466vt836vtat6vtbz6vuu46vvg26vvzs6vwnc6vya06vybm6vyo56vypa6vyvx6vzcm6vzfy6vzs66vzw26vzyk6vzyt6vzzd6vzzo6vzzw6w0076w01w6w08a6w0bm6w0bv6w1o76w1pn6wa1n6wc076wc6t6wfln6wklw6xhby6xok76yhzx6yi456ymmn6ymmx6ymv96yplt6ypvk6yvtr6yweb6z5b46z5bx6z5ku6z6py6z6z36z6zy6zaby6zbzw6zc9x6zfau6zhbn6zvi5700057000f7000z700537005y700z4705037050y7055w705c1705px705s5705zo705zx707w070acm70af370afx70fc170fcl70ffv70kcd70koa70kp370kpx70pnz70po970s0570t4670tbx70tvy70tzu70u0370u0y70u5470u5y70uf370ufy70uk470un570unf70unz70up370upn70upy70urm70uu470uuy70uw170uxz70uz270uzd70uzn70uzy70v0770v9y70wk170wn370wnc70ybl70ybx70z5w70zc070zfv70zk270zny70zpe70zs570zu270zuy70zw170zwm70zxz70zyk70zz270zzd70zzn70zzv7100q7109w710ba710bu711nw711o6714gs714rm7158t71593715as715bm715bw719rl71abu71aoy71bc071bo771fqn71o0471rqc71t0471tzx72i5472iz272izy72j9z72joc72knc72knx72nzw73h2173i9y73mf373n6n73prm746z3746zy74ab374abm74abx74bzw74pv374qjb74ygt74z517500z750u5750v0755047550y7555x755zz75fc275o0175obx75u0475upz75uvs75uy175uz375uzz75w0175y0075z0y75z3g75zfd75zu475zzw760077609x761mb76ymn76ytv77iu477iz277j0877mo577n18783db78k0778ngo78opx78ydd78ymb7943h7957h795bx7983z798mt798nc798ny79bzw79cbv7a6bm7a8mz7aazz7aevx7afc27aha37alib7auz27auzx7awn47awnd7awny7aybe7azw27azzd7b3ua7bfda7bfdk7bfjd7bgne7bgny7bip97bivv7bnt57bpoy7bptx7bq0m7bsop7bt037bt497btcl7btk47bzcq7bzq27bzzj7c0037c00n7c03d7c03y7c0dy7c0k37c0kn7c0ne7c0ny7c1pz7c1qb7c2007c3037c3c17c3cm7c3cv7c3ea7c3f47c3fe7c3fw7c3mm7c3q87c3w27c3wn7c3ze7c3zx7c41w7c4617c9wq7cany7cctz7cdcm7cdny7cdzw7cffw7ch807chas7chbx7ciu37cizx7cjcp7cjd97cjjy7cjlm7cjo37cjox7cjtd7cjty7ck017ck0m7ck2k7ck3e7ck3y7ckbo7ckbz7ckdd7ckdy7ckg57ckk27ckkm7ckm07ckmt7cknc7cknn7ckny7cko77ckpv7ckxd7ckxy7ckzm7ckzw7cmaa7cmbd7cmbx7cmm87cmnb7cmo47cmoo7cmvv7cn027cn5w7cnbz7cncb7cncl7cnfe7cnfw7cnny7cnpv7cns57cnw07cnwc7cnwm7cnxz7cnzc7cnzv7co067co9w7cobu7cpk17cpnw7cpo67cppv7ctjy7cuwa7cuxd7cuxy7cuzm7cwsc7cwvw7cxrt7cybl7cybu7d3jd7d5hf7desz7dnv27do3y7dpqa7dq0b7drc27drzx7e80m7e8k37e8nd7e8ny7eabe7eabn7eabx7eac77eb5w7ebzd7ebzm7ebzw7edo67eide7es7b7eskn7euo67f98n7fbpu7fc037fc0n7fc3e7fc3z7fck37fcko7fcnf7fcnz7fepb7fevy7ff047ff0y7ff5x7ffc27ffcm7ffeu7fffe7fffx7ffhv7ffw37ffwn7ffy07ffzf7ffzz7fgbm7fh487fpcw7fpya7fvje7fvt47fw027fw0n7fw3e7fw3z7fwg67fwk27fwkn7fwm07fwnd7fwnn7fwnz7fwpw7fwz17fyo57fyut7fz037fz187fz5y7fz7m7fzc17fzcm7fzfd7fzfx7fznz7fzpx7fzuy7fzw27fzwm7fzz37fzzd7fzzw7g0077g00r7g01w7g0447g09x7g0bm7g0bv7g1ny7g1o77g6xe7ga6c7gabm7gby87gjfp7gq8z7gqk27h03d7h50w7h55w7hawb7hez87hknc7hkny7hkxz7hm467hnzx7ho087hpnx7hpo77hpxx7hpzw7hu5o7ihc27iiqm7j4x87j5bx7jaby7jaln7jghc7kkk47kkng7ko007kuz27kwny7kzzw7l7tn7lgne7lr2z7lwo37lzbx7m02b7m8b07ma0n7maam7many7mjjy7mkk17mkno7mknx7ml7y7mlo27mmbn7mmby7mmd37mmo57mnfx7mnzw7mo1v7muz27mw9s7mwnn7mwnw7n6p97n6vv7nfcy7nfrn7ng6y7ngbo7nhu37nitm7nok37npom7nprm7nprx7nqby7nqs17nrc07nrfw7nroj7nrzw7nydd7nz067nzz77o0017o00b7o01n7o01y7o0a17o0ab7o0by7o1037o1nz7o1po7o1pw7o1y07o1yb7o1zx7o27z7o5ar7o5bx7o5cr7o5nu7o6z27o71u7o7q27o8m07o8nc7o8nx7o90z7o97y7o9cn7o9cx7o9g07o9he7o9hn7o9hy7o9o17o9ov7o9r47o9rn7o9ry7o9zz7oa1y7oa457oa5u7oa827oa8b7oa8w7oaa07oaaa7oaat7oabd7oabm7oaby7oac77oadc7oadv7oagy7oak07oaln7oaly7oam87oanb7oanw7oao47oap97oavd7oavw7ob027ob0x7ob1r7ob3y7ob547ob5v7obc07obfv7obnf7obnx7obo97obpw7obw17obxy7obya7obzd7obzm7obzv7oc067oc7y7oc9w7ocbl7ocbu7ocdi7od3x7odnw7odo67odpl7ofdm7oj067ojhy7ojoc7ok287okdn7okdw7oknm7ol5w7olc07olht7om9w7ombl7onzv7op6z7oupa7ovta7pd4n7pffw7pj5b7pmjj7pn6v7po017po0b7po1o7po1z7poac7pow87ppcm7ppfx7ppo07ppoa7pppx7ppw27ppyv7ppzp7ppzz7pq097pq1x7pqbw7przx7pt467pt5b7ptby7pwnc7py007py1z7py477py827pyab7pybn7pybz7pynn7pynw7pyvy7pz0y7pz537pz5x7pzc17pzfx7pzpx7pzs67pzu47pzya7pzyt7pzzd7pzzn7pzzw7q0bv7q83o7q8nx7qhlb7r2in7rc0c7rc1n7rckc7rfzn7rfzw7rm1o7rm647rmbm7rnc17rw3o7s0057s07x7s0zz7s1at7s6vw7s7nz7s7zx7sgzu7sh0y7sh5v7shu47sknh7skqs7skr37skrx7smg87srcm7ss6n7su6s7suo17suz57suzz7sv097sv0s7t0vw7t1dz7t1oa7t4037t40e7t40x7t4187t41i7t46r7t47w7t4c17t4cw7t4hv7t4k37t4ne7t4ny7t4qs7t4r37t4rv7t4u47t4uo7t4z27t4zw7t5077t51w7t5447t54f7t54o7t54z7t5597t55t7t5627t57g7t57z7t5947t5ap7t5b07t5ba7t5bk7t5bv7t5c57t5e47t5ks7t5lw7t5me7t5q37t5zt7t6027t60c7t6bz7t6z07t6zl7t6zw7t79x7t7zz7t8gp7t8k17t8na7t8nw7t9037ta447ta9g7ta9z7taa97taar7tab17tabk7tadu7taez7tao37taop7tap87tavx7taxl7tb027tb547tbbg7tbc07tbcj7tbet7tbfx7tbhl7tbn47tbny7tbo87tbpx7tbs47tbw17tbwl7tbxz7tbys7tbz37tbzd7tbzn7tbzv7tc1u7tc437tc9x7tcbb7tcbk7tcbu7tddw7tdhi7tdmj7tdzt7te057terx7tf2h7tflx7tfmf7th9x7tkxm7tmbl7togv7tpv27tqz37tupa7tuvv7tv0y7tybt7u0037u0z37u1447u5047u50y7u5px7u9b47uacl7uaf27uafx7uanz7uaz37ucjt7uck27ucn37ufc17ufcm7ukfx7uknf7uknz7uko97ukpx7ukz37ukzy7upnq7upoa7uppw7us047us0f7us6s7ut457ut5u7utaq7utbw7utmf7utod7utq27utv27utvd7utzs7uu017uu0w7uu167uu517uu5w7uua27uubo7uuby7uucj7uuf27uuk17uunc7uunw7uup27uuq67uutt7uuu27uuud7uuum7uuv67uuvq7uuw07uuxe7uuyq7uuyz7uuza7uuzk7uuzv7uv057uv0p7uv4x7uv927uv9w7uvbt7uw007uwby7uwna7uwnw7uxhn7uxzx7uy3a7uy637uy9z7uybk7uyo47uyoz7uyqw7uyvx7uz017uz5x7uzc07uzck7uzdz7uzfx7uzne7uzny7uzo77uzpx7uzu27uzux7uzwm7uzz27uzzd7uzzn7uzzv7v0067v09x7v0b17v0bk7v0bu7v0o17v1n27v1nv7v1o57v1oq7v5927v5ap7v8jz7v97m7v9ze7vabl7vfcp7vfd97vfg07vfjc7vfjx7viog7vipa7vism7vivv7vjcm7vjfw7vjs67vjzd7vk9x7vpjx7vpo37vptc7vptx7vsqy7vsvw7vt0y7vtu47vtzd7vuu67vyz47vzc57vzo27w0017w00m7w03b7w03x7w0am7w0bz7w0k27w0kn7w0nd7w0ny7w1om7w2vx7w3bs7w3c27w3cm7w3fe7w3fw7w3w27w3wn7w3zd7w3zx7w4627w70t7w8cc7wac97wadc7wak17walq7wand7wde07wdfx7wdoa7wdpv7wdzd7wdzx7we807webv7wg047wgk47wgnz7wh457wh5t7whaq7whb17whbb7whbw7whcg7wi017wiu37wivr7wiz07wizw7wjc27wjcm7wjd77wjg07wjjc7wjjw7wjo07wjoa7wjpz7wjtc7wjtv7wjw37wjzp7wjzz7wk0k7wk0u7wk1e7wk3b7wk3w7wk4z7wka07wkbn7wkbx7wkdc7wkdv7wkgo7wkh87wki17wkic7wkk07wkkb7wkkl7wkku7wklp7wkly7wkmq7wkn07wkn97wknk7wknv7wko57wkoz7wkpt7wkq37wkxc7wkyy7wkz97wkzt7wl7w7wlnq7wloa7wlpz7wlzy7wm097wm0j7wm0u7wm637wm8c7wm9q7wm9z7wma97wmbb7wmbk7wmbw7wmdu7wmlx7wmnu7wmo47wmof7wmoo7wmp87wmsl7wmvx7wmyf7wn027wn207wn5x7wnbz7wnck7wne97wnfx7wnny7wno77wnpx7wnrv7wns57wnu37wnw07wnwl7wny97wnyt7wnz37wnzc7wnzn7wnzv7wo067wo1u7wo607wo9n7wo9x7wobk7wobu7wojw7wozz7wpe77wpnc7wpnv7wpo57wppu7wpq57wpzt7wuxc7wuxx7wuy77wuyz7wx7v7wxhv7wxzx7wy9w7wyb17wybl7wybv7wz667x5197x57m7x57x7x5hn7x6a07x6o57x6pa7x7px7x7zy7x8k67xfbu7xfcn7xfd77xffy7xfhm7xgbn7xgqy7xh037xh0y7xh5v7xh7v7xhuz7xlb47xob67xpe17xpob7xprm7xpzz7xq967xq9z7xqbx7xrbh7xrcm7xrea7xrfv7xrnz7xrzn7xrzx7xud87xzo17xzzz7y01l7y0bn7y0by7y0ln7y1fw7y1o07y1oa7y1pw7y1yb7y4hw7y4nf7y4u47y51x7y5457y59z7y5aq7y5b17y5bw7y60x7y6jt7y6z07y6zl7y6zw7y7cn7y7g17y8007y80b7y8a17y8dx7y8k17y8lq7y8na7y8nl7y8nw7y8o67y8zu7y9027y90w7y9177y97m7y97v7y9c07y9ck7y9fy7y9hm7y9m17y9nz7y9o97y9ok7y9py7y9rm7y9zo7y9zx7ya087ya0i7ya1l7ya1w7ya437ya4y7ya627ya6m7ya6w7ya807ya8b7ya947ya9f7ya9p7ya9y7yaa97yaai7yaaq7yab07yaba7yabj7yabv7yac57yad97yalm7yalw7yan87yank7yant7yao47yavx7yb027yb0w7yb5x7yb8z7ybc07ybcj7ybdg7ybfe7ybfx7ybi57ybnx7ybo87yboi7ybpe7ybpx7ybs57ybu37ybw17ybwl7ybxy7ybyk7ybyt7ybz37ybzd7ybzm7ybzv7yc067yc9x7yca87ycbk7ycbu7ycc47ydnm7ydnv7ydo57ydpu7ydzt7yj047ykbm7yklm7ykn97yknl7yko57ym9w7ymbl7ymbv7yo067yo6s7yobu7yp467ypby7yppa7yrg17yt2n7yt5z7yt9b7yuo47yuof7yuop7yuoz7yupa7yupj7yuqd7yuqx7yus07yusl7yutx7yuus7yuvd7yuvn7yuvv7yuxk7yuy57yuza7yv037yv5w7yv847yv9a7yvbh7yvc07yvcl7yvfw7yvi57yvja7yvlh7yvny7yvpo7yvpw7yvs57yvtb7yvyt7yvzw7yw077yw1v7yw247yw9x7ywbl7ywlv7yxny7yyf57yyu67yzo67z0047z00o7z0k47z0uz7z1td7z2027z2k27z2ne7z34c7z3cy7z3fz7z3hy7z4by7z4o57z4p97z4q37z4qy7z4vw7z4yf7z4zt7z5027z50d7z50n7z50y7z5177z51z7z53p7z53y7z55d7z55n7z55v7z57k7z5a37z5ay7z5br7z5c07z5cl7z5fw7z5k27z5ky7z5lr7z5nf7z5ny7z5pw7z5u37z5uz7z5zw7z61v7z6427z64d7z64y7z67y7z69x7z6o47z6oo7z6p77z6vv7z8nh7z97j7zacm7zafy7zbc57zc027zc0m7zc3c7zc3y7zcc07zck27zckn7zcne7zcny7zdk57zdqa7zdyd7ze8c7zea07zes17zesm7zev47zevw7zf027zf207zf2m7zf5w7zf997zfa27zfax7zfbh7zfbr7zfc07zfcb7zfcm7zfd57zfdy7zfe97zfet7zffc7zffn7zffv7zfhk7zfhu7zfm17zfmm7zfnq7zfnz7zfo97zfoj7zfpw7zfvr7zfw17zfwb7zfwn7zfzd7zfzn7zfzw7zg1m7zg607zg6m7zg7p7zg9x7zgbl7zh5v7zhfv7zivt7ziz57zkli7zku47zkz47zkzy7zmad7zmdd7zmlq7zn057zno27znrd7zo007zo1m7zo3b7zo597zoab7zoby7zoo47zoua7zovw7zp027zp4a7zp5w7zp847zpa27zpc17zpcc7zpcl7zpdz7zpea7zpfw7zpi47zpif7zpj97zpk17zpm07zpml7zpnf7zpnp7zpny7zpoa7zpoj7zppd7zppm7zppv7zpq67zprk7zpta7zpu27zpxz7zpyb7zpyk7zpz37zpzn7zpzw7zq8a7zq9x7zqbl7zqbv7zr967zre67zrpw7zry87zs047zs0f7zs0p7zs0y7zs197zs6s7zs7x7zsbs7zsc37zslt7zso07zsrx7zsu57zsz47zszy7zt0t7zt467zt4g7zt4q7zt507zt5b7zt5t7zt637zt817zt8c7ztar7ztbc7ztbm7ztbw7ztc77zte57ztlx7zto57ztoe7ztq37zty67ztzt7zu027zu0c7zu0n7zu0x7zu167zu527zu5x7zu857zuax7zubq7zuc07zund7zuno7zuny7zuoi7zup37zus57zusf7zutu7zuu47zuue7zuuo7zuuz7zuv87zuvr7zuw17zuxq7zuxz7zuys7zuz17zuzc7zuzm7zuzw7zv077zv9x7zvaq7zvbv7zvco7zvg17zvgl7zvhp7zvjd7zvo27zvob7zvq17zvw57zvy37zvzg7zvzr7zw007zw0b7zw0l7zw0u7zw1p7zw207zw3c7zw3x7zw6p7zwa17zwal7zwbo7zwbz7zwc87zwdm7zwg57zwha7zwi37zwji7zwjs7zwk27zwkc7zwkn7zwkw7zwlp7zwlz7zwma7zwms7zwn27zwnb7zwnm7zwnw7zwo77zwpv7zwu17zwxx7zwz07zx047zx0o7zx7n7zx7x7zxay7zxc27zxcc7zxcm7zxcw7zxh37zxhy7zxmn7zxo17zxoa7zxpz7zxrn7zxrx7zxu57zxz57zxzp7zxzy7zy097zy1x7zy457zy4z7zy637zy6n7zy817zy8b7zy967zy9q7zya07zyab7zyak7zyas7zyb27zybc7zybl7zybw7zyc77zyda7zydm7zydv7zyjz7zyna7zynv7zyo17zyoc7zyom7zyow7zyp77zyph7zypr7zyq07zyqw7zyrf7zyry7zysk7zytw7zyu87zyus7zyv37zyvd7zyvn7zyvv7zyw67zywg7zyxb7zyxj7zyxt7zyy27zyzq7zyzz7zz0a7zz0k7zz0v7zz157zz1p7zz1y7zz3d7zz3w7zz487zz4t7zz527zz5d7zz5n7zz5v7zz667zz717zz7j7zz7t7zz827zz8n7zz987zza07zzaw7zzbe7zzbo7zzbx7zzc87zzcj7zzct7zzdd7zzdn7zzdw7zze87zzet7zzf37zzfc7zzfn7zzfv7zzg67zzh07zzhj7zzht7zzi27zzix7zzj87zzji7zzk07zzkw7zzlf7zzly7zzm97zzmk7zzmu7zzn27zznc7zznm7zznv7zzo77zzoh7zzot7zzp37zzpd7zzpm7zzpv7zzq67zzra7zzrj7zzrt7zzs37zzso7zzsy7zzt87zzts7zzu17zzuc7zzum7zzuw7zzv77zzvg7zzvq7zzvz7zzwa7zzwk7zzwv7zzx47zzxe7zzxo7zzxx7zzy87zzyj7zzyr7zzz17zzzb7zzzl7zzzs800078000f8000p800198001j8001t800238003i800418004x800568005z8007o8007x800898008i8008s8009m8009x800a6800af800ap800az800b9800bj800br800dh800lu800o1800u6800vc800vu800zz8010t8012t801468015u801bx801ch801dx801e6801fl801fu801g4801i2801j7801k0801km801ly801mr801n1801nb801nl801nv801o5801os801p2801pc801pm801pu801rj801s3801ub801uv801vz801xw801y7801yg801z0801za801zk801zs803by803ft80404805ah806xy8079w808gm808jz808lm808nm808o3808pj808q2808s0808vv808xu808y4809018090w809178093y8095v8097m809bz809fv809hm809hu809mv809nx809o8809oj809pv809rm809ru809s4809wm809zn809zv80a1m80a1u80a2380a6v80a7o80a7x80a9280a9m80a9v80aag80aaq80ab080aba80abk80abs80bby80bnw80bo680bpv80bvz80bz180bzl80bzt80ipa80kda80kgu80klu80lo780svx80t0y80uk780utx80vnn80vo7813c1813cm8146n8150m8153x81546815ck81adc81dfx81doa81dpw81f0281f0w81fck81fe681fny81fwk81g0481ggt81hbx81i5281iu381iuy81iys81iz181izx81j0681k0081kk181knb81knx81lo181lqa81lz581m9z81mbl81mbx81mdb81mjz81mo481mp881mvx81mxv81n0281n5e81n5x81nbh81nc081nfe81nfx81nny81no881np481npx81nrk81ns481nu281nw081nwl81nxy81ny981nys81nz281nzc81nzm81nzx81o0681o1k81o1v81o2681o9y81oa981obl81obv81oc281odh81ojw81ok681oo081oow81op581ou681ozy81p0t81p3w81p4681p5t81pbw81pch81pdc81pdw81pe681pi281pk081pkl81pmr81pn181pnb81pnl81pnv81po381pog81pp081ppa81ppk81pps81pq481ps281pt781pvy81pxx81py781pz081pza81pzj81pzt81skz81x0381xhm81xnz81xzw81y1m81ybk81ybv81znw81zvz81zxx81zy581zzu82kni82kr482lfb82utm8329f833ej83546835ar835bm835lx835nu83bpx83bzv83dny83do683dzv83e1b83f4783wda8407m84af384ag884qib84tbx84tof84uz184zc084zz384zzv850d9851ny851o6851zm852bb855ar85bny85h9m865uo8663t86fca86fe586knb86knw86ko786ku286mp986nzv86o1186oc586p4786pe786pnc86pny86po686z5x87iez87ioy87jny87prm87sgn87t45883pm883wc885o6886z2888nc889zp88a4588abl88abw88ac788ak088anb88boa88bzv88cox88d4788dny88do688dzm88kbx88nfx88v6i88wc788wdb88xca89053894o689cux89h0n89nps89okl89rcb89rpc89v1l89wiz89wny89zc089zny89zpx89zw189zzd89zzv8a0068a01u8a09w8a0bk8a1478a1ny8a1o68a1pv8a1xy8a3478a4z48a8468a8a18a8vx8a9px8a9z48a9zy8aa9w8abpk8aiy58akda8akjx8at188ata38aue48auez8auoy8b3c18b3cm8b3w28b41w8b50m8b5208b53x8b5468b5ny8b5o78b5zv8bcs28bcu08bdhm8bdoa8bf2b8bfca8bfck8bfe68bffm8bffv8bfmb8bi2m8bixy8bk3x8bkbz8bkk18bkn28bknb8bknx8blg08bm448bmbl8bmo48bn028bn5w8bnc08bncl8bnfw8bno98bnpw8bnw08bnys8bnz28bnzc8bnzm8bnzv8bo078bo1k8bo7z8bo9x8bobl8bobt8bod98bojx8bok78boo18botx8bozz8bp0l8bp338bp3x8bp478bpam8bpbx8bpc98bpdx8bpha8bpi38bplz8bpn28bpnc8bpnm8bpnw8bpo48bppt8bpxw8bpy78bpzu8brat8bsu48bw008bx7m8bxc08bxhv8bxrv8bxzw8by9v8bybu8byp68bzfm8bzne8bzwt8bzz28bzzm8c0068c4ne8c6vw8d8u18dao48dbny8dbw18dbzv8ddo68de058dfbx8dfkt8dfnv8dlfv8dlzv8dm248dm9v8dny68dnzv8ertj8ezzw8f4zx8h4ad8hxey8i1yb8iabn8io078io6t8ivzy8k9zx8kdfm8lky98lzzu8mbra8n5bx8nu1y8o55w8o5zw8o7o88ouzx8ozzc8ozzv8p0bu8p1b68p1nx8p4zx8p5438p5938p5bm8p6xx8p9zv8pabt8pqnd8quxc8qwim8qzzv8r6ua8r9n48sgzy8skbw8sn1z8t1ez8t55w8tyo58tzzx8u5938ua9x8uno78vnzw8vou88vy948vyo48vzzu8wqxw8x3do8x3qi8xiu28yij38z59d8zgxy9000n9003y900kx900ne903c0903cm903fd903fw903w1903y09070a90jo390knc90knx90ko790m0090npw90nzc90nzv90o0890pca90re690u3y90und90uxd90uxo90uxy90uz190uzm90xbz90xw190xzv90y9v90ybk90ybt90zwj913nb91dez91hwc92klx92knv92xg7938qu93acm93aup93c3d93eal93ffw93fzy93g0993hp493opa93wny9409y948gf949zx94a9x950mb95bah95iz295n0395nzw95oi095pnx95zwk97mbu989jh98ybn998nw99amr9aknd9auz19bfbu9c00b9c1pw9c1xz9c21v9c33e9c51y9c8nx9cabm9cabx9cac79cbpw9cbz29cbzd9cbzv9ccbu9cdnn9cdnx9chbl9ckb49ckbn9ckjz9ckly9cknb9cknm9cko59clbz9clzv9cm9v9cmb99dj4r9dmkx9do1n9doam9dp0y9dppo9dppw9drpe9dybe9dyby9e8nw9e9zx9ebxy9efuk9ew8t9fc1o9fc8n9fcac9fe1x9fffw9ffo89fmnn9fmnw9fmuu9fnzw9fwly9fwnc9fxw29h4069h5459h5as9h5bw9h6049h6zx9hb5y9hdnx9he0y9hec29henz9hf1w9hf4f9hfas9hfbw9hfe59hff99hfkq9hfm69hfmf9hh9x9hix29hlyu9hm9w9hmbl9iu049iuz29iv1b9iv939ivbm9j2199j3nb9j4hu9j4u39j4z29j51l9j54d9j58r9j5909ja9w9jabw9k03c9kk029kk0c9kkc09kkk19kknc9kknw9kmbx9knff9knfy9knzw9kt5r9kt919ku009kufj9kukm9kul69kunc9kuxa9kuxw9kuzt9kwlx9kxhl9kxhw9ky4d9ky9w9l57m9lda99lfcx9ls0t9m9c39m9zg9ma9z9mabm9madb9maln9mbzd9mbzw9mcbv9mes79miu29mjc19mjrl9mjtj9mjw29mjz49mk969mk9z9mkbm9mkda9mklk9mklw9mkn99mknk9mlzw9mm9w9mmbl9mmbw9mny69mup99muvv9muw89mv5e9mvzx9mwlm9mzo69n4vw9n50x9n55v9n69w9n6o49n7bg9n7ip9ndrm9neo49nfc09nfcl9nffv9nfhu9nfru9nfwm9npc19npj89npny9npo99npoj9nppv9nprl9npxq9npya9ns059nt469ntbx9nte69ntku9nuu49nuyt9nwca9nwk29nwkn9nwkx9nwnc9ny0a9nya09nybd9nypk9nys09nyvw9nyzt9nz029nz0w9nz5e9nz5o9nz5w9nzc09nzck9nze99nzf49nzfe9nzfw9nzny9nzpw9nzs49nzux9nzxy9nzyt9nzz39nzzd9nzzn9nzzx9o0089o01a9o01v9o07z9o09w9o0a99o0bv9o0o39o1bz9o1o79o1pu9o2059o3ks9o3lx9o3mg9o4yt9o4z39o58t9o5929o59x9o6k29o6vp9o6xc9o8bn9o8by9o8i29o8lm9o8nl9o8o29o8p89o8pi9o8vv9o8xk9o9009o90w9o95v9o9by9o9ck9o9fm9o9fv9o9hk9o9hu9o9lz9o9nw9o9o89o9pv9o9rk9o9s49o9w09o9ys9o9zc9o9zm9o9zv9oa079oa1k9oa1t9oa239oa419oa579oa5g9oa5z9oa7x9oa899oa8s9oa929oa9c9oa9m9oa9t9oaa79oaaf9oaaz9oab99oabi9oabt9obbz9obos9obpv9oby59obz19obzb9obzu9okk69ovzw9p3fx9p53x9pdoa9pkzx9pnta9pnwm9pnya9pnzw9po099po9z9poa89ppmt9pppv9ppxx9ppys9psz39ptbw9pund9px7w9pxzx9py079py9x9pybw9pyk69pyzz9pzkm9pzo59pzpb9pzxv9pzy49pzzt9q0059q6o59qlxd9qv0s9r4049r5bw9r6zw9rbzn9rbzv9rc9x9rd1z9rdnw9re059rfar9rfkr9rfmg9rgzx9rlzw9s5zw9saa39scnd9skp39snzz9stqx9szoj9szzm9szzv9t07z9t0ow9t0vl9t1o69t4gr9t4ne9t4z19t5439t5aq9t9zw9tavx9tbnx9tfjc9ts3c9u00c9uj1v9ujcn9uk009ukby9ukdd9ukna9uknw9ukzu9umbl9umvx9unw09unzv9uoar9up0v9up3x9upc79updx9upnw9upo69us0o9uu019uunb9uunx9uuu19uuvp9uuxb9uuxw9uuz09uuzl9uwlm9uxc09uxu39uxw19uxzw9uy9v9uz5n9vnc59vzc29vzzz9w1ok9w3pw9w4049w9rn9w9zy9wa099wa959waak9wabk9wabw9wadb9wan99wb5x9wbo89wbu29wbzv9wc079wcbu9wco39wd0j9wdnw9wdzl9wfl39wixc9wjom9wk1m9wka09wkbx9wkjz9wkll9wkna9wlxq9wlzw9wmbu9wn8y9wnfn9wnzv9wuo59wuvv9wwjx9x4p99x50x9x5o89x5vs9x6o49x6oy9x6vb9xffv9xfzd9xfzx9xhkx9xpfw9xpo99xppv9xu0e9xw019xw0m9xwnc9xwzm9xxz59xxzp9xy0j9xya09xyd29xyo49xyvw9xz029xzc09xzck9xzfw9xzny9xzo89xzpw9xzu39xzw19xzys9xzzc9xzzm9xzzv9y0079y01v9y09x9y0bt9y0u79y1nw9y1o59y1pv9y1zu9y2bu9y3469y3at9y3ks9y3zu9y4tv9y4u49y5929y6k29y6nd9y6ny9y6xc9y6xx9y6zv9y8009y89g9y89r9y8a09y8bn9y8by9y8lm9y8nb9y9019y90x9y95d9y95w9y9bz9y9fw9y9no9y9nx9y9pw9y9s59y9ta9y9w19y9yt9y9z39y9zd9y9zn9y9zw9ya1l9ya249ya8t9ya9d9ya9n9ya9u9yaa79yabj9yabu9yak79ybg69ybos9ybpw9ybxx9yby69yio59yivv9yjzx9ykbv9ykda9ypod9yq2b9ys0a9yt039yt0y9yt5v9yuo39yutw9yuu59yv009yvo89yyf39yyxq9yzoo9z0019z3cm9z3fv9z3zx9z46m9z4a99z50m9z51p9z53w9z5459z55b9z5dx9z5nx9z5zu9z8y09zak29zbz69zbzz9zdfw9zdnz9zdoa9zdoj9zdpv9ze9x9zesk9zfbf9zfbz9zfca9zfcj9zfmk9zfzu9zg1j9zhar9zi039ziz19zizx9zk019zkk29zkkw9zknb9zknx9zl049zlo09zlzq9zlzz9zma09zmbl9zmc79zmo29zmod9zmox9zmpi9zmsl9zmvw9zn009zn0w9zn169zn1z9zn349zn5w9znby9znck9zncu9znfw9zni39znma9znnw9zno89znoi9znpw9znq79znru9znvh9znw09znwb9znxy9zny99znys9znz29znzc9znzm9znzt9zo079zo1t9zo249zo7y9zo9n9zo9x9zoaq9zob09zobj9zobs9zoc39zod89zohy9zojx9zomz9zoow9zozz9zp3x9zp489zpbx9zpdd9zpdx9zpg49zpj89zply9zpmr9zpnb9zpnl9zpnu9zpo59zppb9zppu9zpxx9zpzk9zpzt9zqc39zr469zr5b9zs039zsz29zt919zt9y9zuf19zuk29zunx9zuu19zuxb9zvfz9zvrx9zvzq9zvzz9zwa09zwjg9zwjz9zwka9zwo39zwp89zwvv9zxbz9zxfn9zxfv9zxif9zxn49zxnx9zxo89zxpv9zxu29zxwl9zxxy9zxyt9zxzd9zxzn9zxzu9zy1u9zy8a9zy8u9zy9v9zyag9zybk9zybt9zyp79zz009zzby9zzfv9zzmj9zznv9zzo69zzpw9zzuu9zzw99zzxw9zzy59zzzb9zzzm9zzzu";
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
for(const [s,path] of bank)distances.set(faceIndex(s),moveScore(path));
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
     distances.set(id,moveScore(findPath(target)));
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
#cubeLesson .face i{border:0;width:auto;height:auto;border-radius:12%}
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
#cubeLesson .paces{display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:6px;margin-top:13px}
#cubeLesson .paces button{min-height:44px;font-size:14px;box-shadow:none}
#cubeLesson .paces [aria-pressed=true]{background:#ffdf47}
#cubeLesson[data-pace=step] #lessonNext{display:none}
#cubeLesson #lessonDo{font-size:16px;font-weight:bold}
#cubeLesson p:empty{display:none}
#cubeLesson:not([data-pace=step]) #lessonAgain{display:none}
#solveHost{width:min(100%,440px);margin:0 auto;padding:14px 13px 16px;background:white;color:#172947;border:2px solid #172947;border-radius:16px;text-align:left}
#solveHost h3{margin:0;font-size:30px;text-align:center}
#solveHost.cs-bare{padding:0;border:0;background:none}#solveHost.cs-bare>.cs-tip{color:white}
#solo:is([data-phase=front],[data-phase=solves],[data-phase=faces],[data-phase=mosaics],[data-phase=learn],[data-phase=learnSkill],[data-phase=learnCube],[data-phase=learnRate],[data-phase=learnMine],[data-phase=learnCoach],[data-phase=learnt],[data-phase=myCube]){background:none;border:0;box-shadow:none;padding:0 2px 12px;container-type:inline-size}
main:has(#solo[data-phase=front]:not([hidden])) #sizeBox{display:none}
main:has(#solo[data-quest]:not([hidden],[data-phase=play],[data-phase=front])) #sizeBox:has(#dailyLaunch){background:none;padding:0;display:block}
main:has(#solo[data-quest]:not([hidden],[data-phase=play],[data-phase=front])) #sizeBox>:not(#dailyLaunch){display:none}
main:has(#solo[data-quest]:not([hidden],[data-phase=play],[data-phase=front])) #sizeBox #dailyLaunch{width:auto;padding:0 16px;flex-direction:row;font-size:15px;border:2px solid #172947}
/* The new Home has its own title, buttons and white page. */
main:has(#solo[data-phase=front]:not([hidden]) .newHome){width:100%;max-width:none;padding:0}
main:has(#solo[data-phase=front]:not([hidden]) .newHome)>header,main:has(#solo[data-phase=front]:not([hidden]) .newHome) #sizeBox,body:has(#solo[data-phase=front]:not([hidden]) .newHome) #installArea{display:none}
body:has(#solo[data-phase=front]:not([hidden]) .newHome){background:#fff}
#solo[data-phase=front]:has(.newHome){background:none;border:0;padding:0;margin:0;box-shadow:none;border-radius:0}
.newHome{min-height:100svh}.newHome[data-dark]{background:#16181d}
/* So have My Scrambles and Move Master, which are part of the page for real cubes. */
main:has(#solo[data-phase=myCube]:not([hidden]) :is(.cs-shelf,.cs-enter,.cs-times)){width:100%;max-width:none;padding:0}
main:has(#solo[data-phase=myCube]:not([hidden]) :is(.cs-shelf,.cs-enter,.cs-times))>header,main:has(#solo[data-phase=myCube]:not([hidden]) :is(.cs-shelf,.cs-enter,.cs-times)) #sizeBox,body:has(#solo[data-phase=myCube]:not([hidden]) :is(.cs-shelf,.cs-enter,.cs-times)) #installArea,#solo:has(:is(.cs-shelf,.cs-enter,.cs-times)) .questIntro.hubPage>:not(#solveHost),#solo:has(:is(.cs-shelf,.cs-enter,.cs-times)) .learnRun{display:none!important}
body:has(#solo[data-phase=myCube]:not([hidden]) :is(.cs-shelf,.cs-enter,.cs-times)){background:#fff}
body:has(#solo[data-phase=myCube]:not([hidden]) .cs-times){background:#eaf5ff}
#solo[data-phase=myCube]:has(:is(.cs-shelf,.cs-enter,.cs-times)),#solo:has(:is(.cs-shelf,.cs-enter,.cs-times)) .questIntro.hubPage{background:none;border:0;padding:0;margin:0;box-shadow:none;border-radius:0}
#solveHost:has(:is(.cs-shelf,.cs-enter,.cs-times)){width:min(100%,480px);border:0;border-radius:0;padding:max(8px,env(safe-area-inset-top)) 18px 28px;min-height:100svh}
.unseen{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
#solo .versus{display:grid;grid-template-columns:1fr 1fr;gap:11px;position:relative}
#solo .half{border:2px solid #172947;border-radius:21px;padding:10px 9px 12px;color:white;text-align:center;display:flex;flex-direction:column;min-width:0}
#solo .half.mix{background:radial-gradient(ellipse at 50% 28%,#439bf7,#236add 48%,#134dbe)}
#solo .half.fix{background:radial-gradient(ellipse at 50% 28%,#2fc08f,#0f8c6a 48%,#086148)}
#solo .half h2{color:white;font-size:clamp(23px,7.4cqw,38px);font-weight:950;letter-spacing:-.6px;line-height:1.1;margin:0;text-shadow:0 2px 0 #0006}
#solo .half h2:focus{outline:none}
#solo .half canvas{display:block;width:min(100%,250px);height:auto;margin:2px auto;cursor:pointer}
#solo .half p{font-size:clamp(13px,3.7cqw,17px);line-height:1.3;font-weight:650;margin:0 0 10px;min-height:2.6em}
#solo .half button{width:100%;min-height:46px;margin:0 0 9px;padding:4px 5px;font-size:clamp(14px,4cqw,18px);font-weight:750;line-height:1.15;color:#172947;background:white;border:2px solid #172947;border-radius:14px;box-shadow:0 3px #172947}
#solo .half button:last-child{margin-bottom:0}
#solo .half button:not(.lead){flex:1;min-height:58px;font-weight:850;display:flex;flex-direction:column;align-items:center;justify-content:center}
.spin{position:relative}.spin i{position:absolute;right:2px;bottom:4px;width:24px;height:24px;border-radius:50%;background:#0a2f6e8c;color:white;font:800 15px/24px system-ui;pointer-events:none}.half.fix .spin i{background:#0645348c}
#solo .half button{position:relative}
#solo .half button em{position:absolute;right:-1px;top:-11px;padding:1px clamp(6px,2cqw,9px);border:2px solid #172947;border-radius:11px;background:#d6204a;color:white;font:850 clamp(11px,3.3cqw,13px)/1.3 system-ui}
#solo .half button small{display:block;font-size:12.5px;font-weight:650;margin-top:3px}
#solo .half button.lead{background:linear-gradient(#ffe957,#ffda29);font-weight:900;min-height:60px;flex-direction:column;gap:1px;display:flex;align-items:center;justify-content:center}
#solo .half button.lead small{font-size:12.5px;font-weight:700}
#solo .half button:focus-visible{outline:3px solid white;outline-offset:3px}
#solo .vs{position:absolute;left:50%;top:clamp(84px,30cqw,150px);transform:translate(-50%,-50%);background:#ffdf47;color:#172947;border:2px solid #172947;border-radius:50%;width:36px;height:36px;display:grid;place-items:center;font-weight:950;font-size:14px;z-index:1}
/* Both halves share their rows, so matching buttons line up in every language. */
#solo .versus{row-gap:0}
#solo .half{display:grid;grid-row:1/span 7;grid-template-rows:subgrid;align-content:start}
/* Pages. The panel is flat; only things you can press are raised. */
#solo[data-quest] .questIntro{box-shadow:none}
#solo .hubPage>time{display:block;margin-bottom:12px;font-size:clamp(14px,4.1cqw,18px)}
#solo .hubPage{padding-inline:clamp(9px,3.4cqw,20px)}
#solo .hubPage button{color:#172947}
#solo .hubLead{display:flex;align-items:center;gap:12px;width:100%;margin:0 0 10px;padding:9px 12px;text-align:left;min-height:64px;border:2px solid #172947;border-radius:15px;box-shadow:0 3px #172947;background-color:white}
#solo .hubLead canvas,#solo .hubLead .face{width:clamp(58px,21cqw,92px);height:auto;flex:none;border-radius:8px;margin:0}
#solo .hubLead .face{order:2;width:52px}
.hubText{flex:1;min-width:0}.hubText b{display:block;font-size:clamp(18px,5.4cqw,24px);line-height:1.2}.hubText small{display:block;font-size:14px;font-weight:700;margin-top:3px}
.hubList{background:white;border:2px solid #172947;border-radius:15px;overflow:hidden}
#solo .hubList button{display:flex;align-items:center;gap:9px;width:100%;margin:0;padding:6px 12px;min-height:46px;border:0;border-radius:0;box-shadow:none;background:none;font-size:15px;font-weight:700;text-align:left;font-variant-numeric:tabular-nums}
#solo .hubList button+button{border-top:1px solid #cfe0f4}
#solo .hubList button:active{background:#eaf3ff}
#solo .hubList b{flex:1;font-size:16px;display:flex;align-items:center;gap:8px;min-width:0}
.hubBar{flex:0 0 27%;height:8px;border-radius:5px;background:#dbe8f8;overflow:hidden}.hubBar i{display:block;height:100%;background:#1c60cf}
.hubSizes{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;background:#0b38938a;border-radius:14px;padding:4px;margin-bottom:11px}
#solo .hubSizes button{min-height:44px;margin:0;border:0;box-shadow:none;border-radius:11px;background:none;color:white;font-size:17px;font-weight:800;display:flex;align-items:center;justify-content:center;gap:6px}
#solo .hubSizes [aria-pressed=true]{background:white;color:#172947}
#gallerySizes{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;background:#0b4fb3;border-radius:14px;padding:4px;margin-top:9px}
#gallerySizes[hidden]{display:none}
#gallerySizes button{min-height:44px;min-width:0;margin:0;padding:0;border:0;box-shadow:none;border-radius:11px;background:none;color:white;font-size:17px;font-weight:800;display:flex;align-items:center;justify-content:center;gap:6px}
#gallerySizes [aria-pressed=true]{background:white;color:#172947}
#pictureResults.winner .biggerKey{display:flex;align-items:center;justify-content:center;gap:12px;text-align:left;line-height:1.2;padding:5px 12px}
.biggerKey canvas{width:46px;height:46px;border-radius:7px;flex:none;image-rendering:pixelated}
.biggerKey small{display:block;font-weight:650;font-size:14px}
#pictureResults.winner:has([data-view=tour]) .primary{margin-bottom:8px}
#pictureResults.winner:has(.biggerKey) #finalPicture{width:min(100%,max(130px,calc(93dvh - 508px)),340px)}
.hubGrid{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:3px}
#solo .hubGrid button{min-height:66px;margin:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:15px;font-weight:800;line-height:1.15;padding:7px;background:white;border:2px solid #172947;border-radius:15px;box-shadow:0 3px #172947}
#solo .hubGrid button:nth-child(odd):last-child{grid-column:1/-1}
.hubGrid .uicon{width:24px;height:24px}
#solo .hubPage button:focus-visible{outline:3px solid #ffdf47;outline-offset:2px}
#solo .nextFace{width:100%;margin:12px 0}
#sizeBox>:is(#soloLaunch,#miniSize,#small,#large){display:none!important}
main:not(:has(#solo[data-quest]:not([hidden]))) #sizeBox{display:grid;grid-template-columns:auto 1fr;gap:6px;align-items:center;background:none;padding:0}
main:not(:has(#solo[data-quest]:not([hidden]))) #sizeBox #dailyLaunch{width:auto;min-height:48px;padding:0 13px;flex-direction:row;gap:6px;font-size:15px;border:2px solid #172947}
main:not(:has(#solo[data-quest]:not([hidden]))) #sizeBox #workModes{grid-column:auto;margin:0}
/* Learn */
#solo .learnSay{background:white;border:2px solid #172947;border-radius:15px;padding:9px 13px;margin:9px 0;text-align:left;min-height:117px}
#solo .withPiece{display:flex;gap:12px}.withPiece>div{flex:1;min-width:0}.pieceArt{flex:0 0 58px;width:58px;height:60px;margin-top:3px}@media(max-width:350px){.pieceArt{flex-basis:46px;width:46px;height:48px}}.aimPair{display:flex;align-items:stretch;gap:9px;margin:0 0 12px;position:relative}.aimPair figure{flex:1;min-width:0;margin:0;padding:9px 4px 8px;border-radius:16px;background:#e6f8f0;text-align:center;color:#172947}.aimPair .aimEnd{background:#d5f5e6;box-shadow:inset 0 0 0 2px #0a6f54}.aimPair figcaption{font-size:15px;font-weight:800;line-height:1.2}.aimPair canvas{display:block;width:min(100%,27dvh);height:auto;margin:auto}.aimPair small{display:block;font-size:14px;line-height:1.2}.aimPair>i{position:absolute;left:50%;top:50%;width:32px;height:32px;margin:-16px;border-radius:50%;background:#172947;color:white;font:800 19px/31px sans-serif;text-align:center}@media(max-width:390px){.aimPair figcaption{font-size:13.5px;letter-spacing:-.01em}}@media(max-width:340px){.aimPair figcaption{font-size:12px}}
#solo .learnSay b{display:block;font-size:18px;line-height:1.25}
#solo .learnSay strong{font-weight:800}#solo .learnSay p{margin:5px 0 0;font-size:15.5px;line-height:1.4}
#solo .learnSay.good{background:#d7f7e8;border-color:#0a6f54}
#solo .learnSay.miss{background:#fff1cf}
#solo .learnSay .dot,#solo .learnHow .dot{margin:0 2px -2px 1px}
#solo .learnArena{background:#e6f8f0;border-radius:16px;padding:4px;position:relative}
#solo .learnArena .viewport{width:min(100%,37dvh,330px);margin:auto}
#solo .trailArena .viewport{width:min(100%,33dvh,330px)}
#solo .learnArena .viewport canvas{width:100%;height:auto;display:block}
#solo .learnGrip{display:flex;justify-content:space-between;gap:8px;margin-top:7px}
#solo .learnGrip button{flex:1;min-height:44px;font-size:14px;font-weight:800;background:white}
.learnRun{display:flex;justify-content:center;gap:6px;align-items:center;margin:8px 0 0;font-weight:900;font-size:17px;flex-wrap:wrap}
.learnRun span{min-width:38px;padding:4px 6px;border-radius:8px;background:#dcf3e9;text-align:center}.learnRun .past{background:#a9e5cb}.learnRun .now{background:#ffdf47;outline:2px solid #172947}
/* Room for an open block from the start, so the keys stay where they are. */
.learnRun.long{min-height:62px;gap:5px}.learnRun.long span{min-width:29px;padding:4px 3px}.learnRun.long .learnBlock{padding-inline:6px}.learnRun.long .learnBlock>div{gap:3px}
@media(max-width:350px){.learnRun.long{gap:3px}.learnRun.long span{min-width:25px;padding-inline:1px}.learnRun.long .learnBlock{padding-inline:4px}}
#solo .learnBig.learnTwo small{white-space:nowrap}@media(max-width:350px){#solo .learnBig.learnTwo b{font-size:38px;line-height:1.4}}
#solo .learnBig.whole b{font-size:31px;line-height:1.25}@media(max-width:350px){#solo .learnBig.whole b{font-size:24px}}
.learnBlock{display:flex;flex-direction:column;align-items:center;gap:3px;border:2px solid #0f8c6a;border-radius:11px;padding:4px 9px;background:white;color:#0a6f54}.learnBlock>b{font-size:15px;line-height:1.2}.learnBlock>div{display:flex;gap:5px;color:#172947}.learnBlock.open{padding:3px 6px 6px;border-color:#172947;color:#172947}.learnBlock.gone{background:#a9e5cb}
.learnRun .learnBlock.big span{min-width:32px;padding-inline:3px}.learnRun.long .learnBlock.big span{min-width:25px;padding-inline:1px}@media(max-width:350px){.learnRun .learnBlock.big{padding-inline:4px}.learnRun .learnBlock.big>div{gap:3px}.learnRun .learnBlock.big span{min-width:29px;padding-inline:1px}.learnRun.long .learnBlock.big span{min-width:22px}}
.learnTrail{margin:7px 0 9px;color:#172947;min-height:87px}.learnTrail:has(small){min-height:106px}.learnTrail.flat{min-height:58px}.learnTrail.flat:has(small){min-height:78px}.flat .trailTurns{display:none}.learnTrail>small{display:block;font-size:14px;font-weight:700;line-height:1.3;color:#0a6f54;text-align:center;min-height:18px}
.trailRow{display:flex;align-items:center;gap:9px;min-height:29px;padding:1px 0 1px 9px;border-left:4px solid transparent}.trailRow>b{flex:0 0 74px;font-size:13px;line-height:1.15;color:#4b5d73}.trailCore{border-left-color:#0f8c6a}.trailCore>b{color:#0a6f54}
.trailRow ol{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;align-items:center;font-size:17px;font-weight:800;line-height:1.3}
.trailRow li{display:flex;align-items:center;white-space:nowrap;color:#4b5d73}.trailRow li+li::before{content:'›';margin:0 6px;color:#6b7d90;font-weight:700}
.trailRow .trailPast{color:#0a6f54;font-weight:700}.trailRow .trailNow{color:#172947;font-weight:900}.trailRow .trailNow span{border-bottom:4px solid #0f8c6a}
.trailTurns{margin:3px 0 0 87px;min-height:24px;font-size:17px;font-weight:800}.trailTurns i{display:inline-block;font-style:normal;min-width:27px;transition:transform .12s}.trailTurns.many i{min-width:0;margin-right:9px}.trailTurns .past{color:#0a6f54;font-weight:700}.trailTurns .now{text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:4px;text-decoration-color:#0f8c6a}.trailTurns .beat{transform:scale(1.4);color:#0a6f54}
@media(max-width:350px){.trailRow{gap:5px;padding-left:6px}.trailRow>b{flex-basis:56px;font-size:12px}.trailRow ol{font-size:15px}.trailRow li+li::before{margin:0 3px}.trailTurns{margin-left:62px}}
.learnParty{position:relative;overflow:hidden;text-align:center}.learnParty canvas{display:block;width:min(66%,34svh);height:auto;margin:2px auto}.learnParty p{margin:4px 0 12px;font-size:16px;line-height:1.4}
.learnBits{position:absolute;inset:0;pointer-events:none}.learnBits i{position:absolute;top:-16px;width:11px;height:11px;border-radius:3px;opacity:0}
@media(prefers-reduced-motion:no-preference){.learnBits i{animation:learnFall 2.6s cubic-bezier(.3,.2,.6,1) both}}
@keyframes learnFall{0%{opacity:1;transform:none}85%{opacity:1}100%{opacity:0;transform:translate(var(--drift),min(520px,62svh)) rotate(560deg)}}
.learnMatch{position:absolute;right:8px;top:8px;padding:6px 13px;border-radius:99px;background:#0a6f54;color:white;font-size:15px;font-weight:800;white-space:nowrap}.learnArena.glancing .learnMatch{display:none}
.learnGlance{position:absolute;left:8px;top:8px;padding:6px 13px;border-radius:99px;background:#172947;color:white;font-size:15px;font-weight:800;box-sizing:border-box;max-width:calc(100% - 16px);opacity:0;pointer-events:none;transition:opacity .15s}
.learnArena.glancing .learnGlance{opacity:1}.learnArena .learnBig{transition:opacity .15s}.learnArena.glancing .learnBig{opacity:0}
.learnRun small{font-size:14px;font-weight:700;width:100%;text-align:center}
#solo .learnPad .turnKeys{margin-top:9px}
#solo .learnPad .turnKeys:not(:has(:nth-child(5))){grid-template-columns:repeat(4,1fr)}
#solo .learnPad .learnNow{background:#ffdf47!important;outline:3px solid #172947;outline-offset:-1px}
#solo .learnTools{display:grid;grid-template-columns:1fr 1fr 1fr;gap:7px;margin-top:9px}
#solo .learnMore{margin:18px 4px 8px;color:#fff;font-size:19px;text-align:center}#solo .learnTools button{min-height:44px;font-size:14px}#solo .learnOwn{grid-template-columns:minmax(0,1fr) minmax(0,1.6fr)}#solo .learnDid button{width:100%;min-height:50px;font-size:17px;margin:2px 0 11px}#solo .learnDid button:disabled{opacity:.5}#solo .learnStart{display:flex;gap:7px}#solo .learnStart .quiet{background:white;font-size:15px}
#solo .learnNext{width:100%;min-height:54px;margin:11px 0 0;font-size:19px}
.learnPips{display:flex;justify-content:center;gap:6px;margin:8px 0 0}.learnPips i{width:22px;height:7px;border-radius:5px;background:#bfe0d2}.learnPips .won{background:#0f8c6a}.learnPips .now{background:#ffcf24;outline:1.5px solid #172947}
#solo .learnColour{white-space:nowrap}
#solo .learnBig{position:absolute;left:11px;top:7px;width:112px;text-align:left;pointer-events:none;color:#172947}
#solo .learnBig b{display:block;font-size:54px;line-height:1.05;font-weight:900;transition:transform .16s;transform-origin:0 30%}
#solo .learnBig small{display:block;font-size:14px;line-height:1.15;font-weight:700}
#solo .learnBig.beat b{transform:scale(1.25)}
/* What they've just done, not what to do: grey, and smaller than a turn to make. Only a pattern they were asked for is green. */
#solo .learnBig.after{display:flex;flex-direction:column;color:#566176}#solo .learnBig.after.right{color:#0a6f54}#solo .learnBig i{font-style:normal;font-size:14px;line-height:1.25;font-weight:800}#solo .learnBig.after b{font-size:32px;line-height:1.15}#solo .learnBig.after.whole{width:auto;white-space:nowrap}#solo .learnBig.after.whole b{display:inline;font-size:20px}@media(max-width:350px){#solo .learnBig.after b{font-size:22px}#solo .learnBig.after.whole b{font-size:17px}#solo .learnBig.after.whole small{white-space:normal;width:72px}}
@media(prefers-reduced-motion:no-preference){#solo .learnBig.after{animation:learnNamed .32s .13s backwards}}
@keyframes learnNamed{from{opacity:0;transform:scale(.6)}65%{opacity:1;transform:scale(1.18)}}
#solo .learnPad .beat{transform:translateY(-3px) scale(1.09)}#solo .learnPad .beat:not(.learnNow){background:#fff0a8!important}.learnRun .beat{transform:scale(1.2);background:#ffdf47}.learnRun span{transition:transform .12s}
#solo .learnArena:has(.learnBig) .viewport>b{display:none}
#solo .learnOne{grid-template-columns:1fr}
#solo .learnAgain{margin:11px 0 0}#solo .learnRateMe{margin:0 0 11px}#solo .rateList button{min-height:56px}
#solo .rateTools{margin-top:8px;grid-template-columns:1fr 1fr}#solo .rateWin .stageEnd{margin-top:9px}#solo .rateTools button{font-size:14px;line-height:1.15}
.rateSteps{list-style:none;margin:10px 0 14px;padding:0;display:flex;flex-wrap:wrap;gap:6px;justify-content:center}.rateSteps li{padding:5px 10px;border-radius:99px;background:#ffffff26;font-size:15px;font-weight:700}.rateSteps .won{background:#a9e5cb;color:#0c3a2d}.rateSteps .now{background:#ffdf47;color:#172947}
#solo .learnPad .turnKeys:has(:nth-child(5)):not(:has(:nth-child(7))){grid-template-columns:repeat(6,1fr)}
#solo .learnHow{background:white;border:2px solid #172947;border-radius:15px;padding:6px 14px 10px;color:#172947;text-align:left;margin-bottom:11px}
#solo .learnHow li{margin:9px 0;font-size:16px;line-height:1.4}#solo .learnHow ol{padding-left:21px;margin:4px 0}#solo .learnHow p{font-size:15px;margin:6px 0;color:#172947;text-shadow:none}
/* Blue is Scramble. Green is Solve. */
#solo[data-quest] .questIntro h2{font-size:clamp(25px,8.6cqw,46px)}
#solo[data-phase=play] .bar{background:linear-gradient(#2a74e6,#1450bd);color:white;border-radius:14px;padding:4px}
#solo[data-phase=play] .bar h2{color:white}
#solo[data-phase=play] .bar button,#cubeLesson[data-solve] .lessonBar button{color:#172947;background:white}
#solo[data-solve] .solveTrack .played{background:none}
#solo[data-solve][data-phase=play] .bar,#cubeLesson[data-solve] .lessonBar{background:linear-gradient(#14a07a,#0a6f54);color:white;border-radius:14px;padding:4px}
#cubeLesson[data-solve] .lessonBar h2{color:white;padding-left:10px}
#solo[data-solve] .questIntro{background:radial-gradient(ellipse at 47% 49%,#2fc08f,#0f8c6a 45%,#0a6f54 78%,#075540)}
#solo[data-solve] .questIntro h2{text-shadow:0 3px 0 #06513d}
#solo[data-solve] .questIntro :is(time,strong),#solo[data-solve] .questLimit{text-shadow:0 1px 2px #06513d}
#solo[data-solve] .stageWin{background:radial-gradient(ellipse at 43% 35%,#27b587,#0d7f60 52%,#075540)}
#solo[data-solve] .stageWin h2{text-shadow:0 2px #06513d}
#solo[data-solve] .stageTop button,#solo[data-solve] .stageEnd{background:#075540;border-color:#b9f0dc}
#solo[data-solve] .solveArena{background:#e6f8f0}
#solo[data-solve] .solveTrack{background:#dcf3e9}
#solo[data-solve] .solveTrack .played{border-color:#a5d8c4}
#solo[data-solve] .turnKeys .side:nth-child(even){background:#dcf3e9}
#cubeLesson[data-solve]{background:#f2fbf7}
#cubeLesson[data-solve] .stage{background:#d9f2e7}
#cubeLesson[data-solve] .route span:not(.now,.past){background:#dcf3e9}
body:has(#solo[data-solve]:not([hidden])){background:radial-gradient(#b5dccb 1.1px,transparent 1.3px) 0 0/18px 18px,#e6f7ef}
#solo .solveGoal canvas{display:block;width:min(74%,84px);height:auto;margin:3px auto}
#solo .touchSolve .solveGoal canvas{width:66px;margin:0}
#solo .solveGoal .inMoves{display:block;font-size:clamp(15px,4.9cqw,24px);line-height:1.15;font-weight:950;text-wrap:balance}
#solo .solveGoal .clue{margin:5px 0 0;font-weight:800;color:#075540}
#solo .solveGoal .clue:empty{display:none}
#solo .rear .pocketFace{grid-template-columns:repeat(2,1fr)}#solo .stageWin>.stageEnd{margin-top:8px}#solo .saveMoves{width:100%;margin:8px 0 0}#solo .saveMoves:disabled{opacity:1;background:#d5f7ec;color:#075540}#solo .saveNote{margin:6px 0;font-weight:750;text-align:center}
.solveDay{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:9px 6px;border-bottom:1px solid #cfe6dc;font-size:14px}
.solveDay span{display:flex;gap:7px}.solveDay i{font-style:normal;font-size:17px;min-width:24px;text-align:center}.solveDay small{display:block;font-size:12px;min-height:15px}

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
// Par Five Scramble, Par Five Solve and the solving screen, in Home's style: the page is a pale tint of the game's colour and everything on it is white.
// @@ is #solo while it shows one of them, and WW is the page around it. The header's own buttons are kept and only look different.
style.textContent+=`
body:has(#solo[data-home]:not([hidden])){background:#eaf7ff}
body:has(#solo[data-home=solve]:not([hidden])){background:#fff0e0}
body:has(#solo[data-home=game]:not([hidden])){background:var(--game-page,#eef0f5)}
body:has(#solo[data-home=face]:not([hidden])){background:#eef9ee}body:has(#solo[data-home=mosaic]:not([hidden])),body:not(:has(#solo:not([hidden]))),body:has(#tileChallenge[open]){background:#eef0f7}
WW{position:relative;width:min(100%,540px);max-width:none;padding:10px clamp(13px,4vw,22px) 28px;font-family:CSPPoppins,system-ui,sans-serif}
WW>header{justify-content:center;height:44px;margin:0 0 10px;padding:0}
WW>header h1{flex:none;width:301px;max-width:calc(100% - 90px);height:44px;margin:0;font-size:0;background:url(home-dynamic/brand/wordmark.svg) center/contain no-repeat}
WW>header h1>*{display:none!important}
WW>header>button{position:absolute;right:clamp(4px,2vw,13px);top:10px;width:44px;height:44px;min-height:44px;padding:0;border:0;border-radius:50%;box-shadow:none;background:none;color:#15181b}
WW>header>button svg{display:none}WW>header>button:before{content:'•••';font:bold 18px system-ui;letter-spacing:2px;margin-right:-2px}
WW #sizeBox:has(#dailyLaunch){position:absolute;left:clamp(4px,2vw,13px);top:10px;width:44px;margin:0;padding:0;background:none}
WW #sizeBox #dailyLaunch{width:44px;height:44px;min-height:44px;padding:0;border:0;border-radius:50%;box-shadow:none;background:#fff;color:#15181b;font-size:0}
WW #sizeBox #dailyLaunch>*{display:none}
WW #sizeBox #dailyLaunch:before,@@ .bar button:first-child:before,@@ .stageTop button:before{content:'';width:11px;height:11px;border:solid;border-width:0 0 2.5px 2.5px;transform:rotate(45deg);margin-left:5px;flex:none}
WW:has(#solo:not([hidden]):is([data-phase=play],[data-phase=settling],[data-phase=finished],[data-phase=gamePage]))>header,WW:has(#solo:not([hidden]):is([data-phase=play],[data-phase=settling],[data-phase=finished],[data-phase=gamePage])) #sizeBox{display:none}
WW #installArea{color:#545961;font-size:12px;text-align:center}WW #installArea button{border:0;box-shadow:none;background:#15181b0f}
@@{--tile:#d2eeff;--strong:#abe0ff;--path:#abe0ff;background:none;border:0;border-radius:0;box-shadow:none;padding:0;color:#15181b;font-family:CSPPoppins,system-ui,sans-serif;letter-spacing:-.015em;container-type:inline-size}
@@[data-home=solve]{--tile:#ffe3c7;--strong:#ffbb77;--path:#ffd3a6}
@@ button{border:0;box-shadow:none;border-radius:16px;background:#f0f2f6;color:#15181b;font-family:inherit;font-weight:700;letter-spacing:-.03em}
@@ button:active{transform:scale(.97)}
@@ button:focus-visible,@@ summary:focus-visible{outline:3px solid #195fb7;outline-offset:2px}
@@ h2{font-weight:700;letter-spacing:-.04em;text-shadow:none;color:#15181b}@@ h2:focus{outline:none}
@@ .action{background:#191b20;color:#fff;border-radius:50px}
@@ .goBack,@@ .dailyGuide{background:none;color:#454b54;font-size:15px}
/* Starting */
@@ .questIntro{background:#fff;border:0;border-radius:19px;box-shadow:none;padding:18px clamp(14px,4.5cqw,20px) 16px;color:#15181b;text-align:left;overflow:hidden}
@@ .questIntro h2{display:block;font-size:clamp(24px,8.2cqw,34px);line-height:1.1;color:#15181b;letter-spacing:-.05em}
@@ .questIntro h2:before,@@ .questIntro h2:after{content:none}
@@ .questIntro time{font-size:14px;font-weight:400;color:#273942;text-shadow:none;margin:5px 0 0}
@@ .questIntro strong{font-size:clamp(17px,5cqw,21px);font-weight:700;letter-spacing:-.04em;color:#15181b;text-shadow:none;text-align:center;margin:6px 0 0}
@@ .questPath{aspect-ratio:360/200;margin:8px auto 4px}
@@ .questStart{min-height:54px;margin:12px 0 10px;border:0;border-radius:50px;background:#191b20;color:#fff;box-shadow:none;font-size:clamp(16px,4.9cqw,19px);font-weight:700}
@@ .questStart span{font-size:.72em;margin-right:4px}
@@ .questLimit{color:#273942;font-size:14px;font-weight:700;text-shadow:none}
@@ .questIntro :is(.timerOption,.pauseBack){width:100%;margin:10px 0 0;min-height:48px;border:0;border-radius:50px;background:#f0f2f6;color:#15181b;font-size:15px;font-weight:700}
@@ .questIntro p{color:#273942;text-align:center;margin:12px auto 0}
@@ .questStats{border:0;border-radius:0;background:none;box-shadow:none;padding:0;gap:11px;margin:11px 0 4px;font-size:15px;align-items:stretch}
@@ .questStats>span{background:#fff;border:0;border-radius:19px;min-height:64px;padding:8px 10px}
@@ .questStats .awardIcon{font-size:25px}@@ .streakText{font-size:15px;line-height:1.2}@@ .streakText small{color:#545961;font-weight:400}
@@ .questFinish{border:0;border-radius:19px;background:#fff;padding:14px;margin:11px 0}
@@ .podium{background:var(--strong);color:#15181b}@@ .podium strong{color:#15181b}
@@ .resultFacts span,@@ .resultFacts span+span{background:#eaedf3;color:#273942;border-radius:50px}
@@ .tier{border:0;border-radius:16px;background:#f0f2f6;box-shadow:none;padding:8px 14px}@@ .tier b{color:#15181b}@@ .tier span{font-weight:400;font-size:14px}
@@ .stageTotals{text-align:center;background:#ffffff80;color:#15181b;border-radius:16px}@@ .stageTotals span+span{border-left-color:#15181b2b}
/* Solving. The cube is always on plain white, so nothing competes with it.
   The name of the game goes under the wordmark, between the two buttons. */
@@ :is(.bar,.stageTop){display:grid;grid-template:28px auto/44px minmax(0,1fr) 44px;gap:0;align-items:center;background:none;color:#15181b;border-radius:0;padding:0;margin:0 -8px 10px;text-align:center}
@@ :is(.bar,.stageTop):before{content:'';grid-area:1/2;align-self:stretch;margin:0 5px;background:url(home-dynamic/brand/wordmark.svg) center/contain no-repeat}
@@ :is(.bar,.stageTop)>:is(h2,div){grid-area:2/2;font-size:16px;line-height:1.35;font-weight:700;letter-spacing:-.03em;color:#15181b;padding:3px 0 0;margin:0}
@@ :is(.bar,.stageTop)>button{grid-row:1/3}@@ :is(.bar,.stageTop)>button:last-child:not(:first-child){grid-column:3}
@@ .bar button,@@ .stageTop button{width:44px;height:44px;min-height:44px;padding:0;border:0;border-radius:50%;background:#fff;color:#15181b;font-size:0}@@ .bar button:last-child{background:none}@@ .bar button:last-child svg{width:24px;height:24px}
@@ .solveArena{background:#fff;border-radius:19px;padding:8px}
@@ .solveGoal{font-weight:700;font-size:14px;color:#15181b}@@ .solveGoal .inMoves{font-weight:700;letter-spacing:-.04em}@@ .solveGoal .clue{color:#15181b;font-weight:700}@@ #dailyTimeLeft{color:#15181b}
@@ .face{background:#191b20;border:0;box-shadow:none;border-radius:12%}
@@ .rear{margin:8px 0 6px;color:#545961}@@ .rear .face{background:#191b20;border-radius:9px;padding:3px;gap:2px;margin-top:3px}
@@ .swipeFace{outline:0;padding:8px;gap:6px;border-radius:19px}
@@ .turnKeys{gap:7px 6px}
@@ .turnKeys .side{border:0;border-radius:13px;box-shadow:none;background:#fff;font:700 clamp(17px,5.3cqw,21px) CSPPoppins,system-ui,sans-serif;letter-spacing:0;min-height:46px}
@@ .turnKeys .side:nth-child(even){background:var(--tile)}
@@ .dot{border-color:#15181b2e}@@ .turnKeys .side .dot{top:5px;left:5px;width:10px;height:10px;border-color:#15181b73}
@@ .solveTrack{background:#fff;border-radius:16px;padding:5px 6px 5px 12px}@@ .solveTrack strong{font-weight:700}
@@ .played{background:none;border-color:#c8cbd1;font-family:CSPPoppins,system-ui,sans-serif;font-weight:700}@@ .played small{font-family:inherit;font-weight:400;color:#545961}@@ .played b{font-weight:700}
@@ .played b:last-child{background:#191b20;color:#fff;border-radius:8px}
@@ .solveTrack button{background:#ffe98d;border-radius:50%}@@ .levelClock small{font-weight:700;color:#545961}@@ .levelClock{padding-right:6px}
@@ .solveTools button,@@ .solveTools button[aria-pressed=true]{border:0;border-radius:50px;background:#fff}@@ .solveTools button[aria-pressed=true]{background:var(--strong)}
@@ .solveTools .iconKey{border-radius:50%}
@@ .solveBottom .solveActions button{border:0;border-radius:50px;background:#fff;min-height:48px}@@ .solveBottom .solveActions .onCube{background:#ffe98d}
@@ .solveBottom .solveActions span:first-child{font-size:14px}
@@ .saveMoves:not(.questStart){min-height:50px;border:0;border-radius:50px;background:#191b20;color:#fff;font-size:16px}
@@ .controlsTip{background:#fff3c4;border-radius:16px}@@ .controlsTip button{background:none}
@@ .solveBottom summary{color:#454b54;font-weight:700;font-size:15px}
/* Solved */
@@ .stageWin{border:0;border-radius:0;box-shadow:none;background:none;color:#15181b;padding:0}
@@ .stagePips{margin-top:4px}@@ .stagePips i{background:#15181b24}@@ .stagePips i.won{background:#191b20}
@@ .stageWin h2{font-size:clamp(23px,8cqw,34px);font-weight:700;color:#15181b;text-shadow:none;margin:10px 0 2px}
@@ .stageHero{background:#fff;border-radius:19px;padding:14px;margin:10px 0 12px;grid-template-columns:44% minmax(0,1fr)}
@@ .stageHero .finishArt{max-height:24svh}
@@ .stageRank,@@ .stageTime{font-weight:700;letter-spacing:-.04em}@@ .stageMoves b,@@ .stagePerfect{color:#15181b}@@ .stageWin .stageTotals{background:#fff}
@@ .stageEnd,@@ .stagePractice button{border:0;border-radius:50px;background:#fff;color:#15181b;min-height:50px}
@@ .stageWin .saveMoves{background:#191b20;color:#fff;margin:9px 0 0}@@ .stageWin .saveMoves.stageEnd:not(:disabled){background:#fff;color:#191b20}@@ .stageWin .questStart+.saveMoves{background:var(--strong);color:#15181b}
@@ .saveMoves:disabled{background:#e4f8e5;color:#1c4a1e;opacity:1}
@@ .stageInfo{border:0;box-shadow:none;border-radius:19px;background:#fff}@@ .stageInfo summary{border-top-color:#dfe3ea}
/* The games in files of their own. .panel is a white box, .pill the black button and .button a white one. */
@@[data-home=game]{--tile:var(--game-tile,#e4e7ee);--strong:var(--game-strong,#d5dae4);--path:var(--game-strong,#d5dae4)}
@@ :is(.gamePage,.gameHead,.gameFoot){display:grid;gap:11px}@@ .gameHead:not(:empty){margin:0 0 11px}@@ .gameFoot:not(:empty){margin:11px 0 0}@@ .gameHead:empty,@@ .gameFoot:empty{display:none}@@ .mosaicSizes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}@@ .mosaicSizes .button{display:grid;gap:1px;padding:10px 4px;line-height:1.25}@@ .mosaicSizes [aria-pressed=true]{background:#191b20;color:#fff}@@ :is(.mosaicSizes,.mosaicShelf) small{font-size:13px;font-weight:400}@@ .mosaicShelf{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}@@ .mosaicShelf .button{display:grid;gap:3px;align-content:start;justify-items:center;padding:9px 5px;border-radius:16px;font-size:13px;line-height:1.25}@@ .mosaicShelf canvas{width:100%;height:auto;border-radius:6px}@@ .mosaicBoard{padding:9px}@@ .mosaicBoard canvas{display:block;width:100%;height:auto;cursor:pointer;border-radius:6px}@@ .drawFoot{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 3px 0}@@ .drawFoot b{font-size:18px}@@ .drawFoot .button{width:auto;min-width:104px;background:#191b20;color:#fff}@@ .drawFoot .button:disabled{background:#a9abb0;opacity:1}@@ .drawBoard canvas{touch-action:none;cursor:crosshair}@@ .drawInks{display:grid;grid-template-columns:repeat(var(--inks,6),minmax(0,1fr));gap:9px}@@ .drawInks button{height:46px;border:0;border-radius:13px;background:var(--ink);box-shadow:inset 0 0 0 1px #191b2022}@@ .drawInks [aria-pressed=true]{outline:3px solid #191b20;outline-offset:2px}@@ .drawTools{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}@@ .drawMine{margin:8px 2px 0;font-size:18px}@@ .mosaicGoal{align-items:center;justify-content:flex-start;gap:14px;padding:12px}@@ .mosaicGoal svg{width:92px;flex:none}@@ .mosaicGoal p{margin:0;text-align:left}@@ .mosaicTriangles{grid-template-columns:repeat(2,minmax(0,1fr))}@@ .mosaicStand{display:flex;align-items:center;gap:14px}@@ .mosaicStand svg{flex:none}@@ .mosaicStand h2{margin:0 0 4px;font-size:17px;text-align:left}@@ .mosaicStand p{margin:0;font-size:15px;text-align:left}@@ .rateAsk{display:grid;gap:4px;text-align:center}@@ .rateAsk :is(h2,p){margin:0}@@ .rateAsk h2{font-size:19px}@@ .rateAsk small{color:#545961}@@ .rateAsk p{font-size:14px;line-height:1.4}
@@ .panel{margin:0;padding:14px;border:0;border-radius:19px;background:#fff;box-shadow:none}@@ .panel>:first-child{margin-top:0}@@ .panel>:last-child{margin-bottom:0}
@@ button:is(.pill,.button){width:100%;min-height:50px;margin:0;padding:8px 16px;border-radius:50px;background:#fff;color:#15181b;font-size:16px}@@ button.pill{min-height:54px;background:#191b20;color:#fff;font-size:clamp(16px,4.9cqw,19px)}
@@[data-home=game] .solveArena{display:block}@@[data-home=game] .viewport{width:min(100%,56svh);margin:0 auto}@media(orientation:portrait){@@[data-home=game] .viewport canvas{width:min(100%,410px)}}@@[data-home=game] .gameTools .iconKey{background:#fff}@@[data-home=game] .gameTools .iconKey[aria-pressed=true]{background:var(--strong)}
/* The last buttons sit side by side, with the small print under them; on a short screen what's above the cube draws in too. What's still over, gameFit takes off the cube. */
@@ .gameFoot{grid-template-columns:repeat(2,minmax(0,1fr))}@@ .gameFoot>*{grid-column:1/-1}@@ .gameFoot>.button:not(.alone){grid-column:auto;padding:6px 10px;font-size:15px;line-height:1.15}@@ .gameFoot>.gameNote{order:1}@@:has(.gameFoot>[data-act=ready]) :is(.turnKeys,.gameTools [data-do=undo]){display:none}@@:has(.gameFoot>[data-act=ready]) .gameTools{justify-content:center}
@media(max-height:780px) and (orientation:portrait){@@ .gameHead{gap:7px}@@ .gameHead:not(:empty){margin-bottom:8px}@@ .gameHead .panel{padding:7px 12px}@@ .gameHead .gameNumbers{padding:5px 6px}@@ .gameHead .gameNumbers b{font-size:23px}@@ .gameHead .gameUsed{min-height:44px;padding:6px 14px}@@[data-home=game] .gameHead~.solveMain .solveArena{padding:2px 5px}@@[data-home=game] .gameHead~.solveMain .viewport canvas{margin-block:-5%}@@ .gameHead:has(>.gameNumbers+.gameNote+.panel){grid-template-columns:auto minmax(0,1fr);align-items:center}@@ .gameHead:has(>.gameNumbers+.gameNote+.panel)>:not(.gameNote,.gameNote+.panel){grid-column:1/-1}@@ .gameHead:has(>.gameNumbers+.gameNote+.panel)>.gameNote{padding:0 6px}@@ .gameHead:has(>.gameNumbers+.gameNote+.panel)>.gameNote+.panel{font-size:14px}@@ .panel:has(>.pyrBoard){padding:3px}@@ .gameHead:has(>.gameTarget){grid-template-columns:auto minmax(0,1fr)}@@ .gameHead>.gameTarget~:not(.gameUsed){grid-column:1/-1}@@ .gameTarget+.gameUsed{flex-direction:column;justify-content:center;align-items:center}}
@@ button.gameRow{display:flex;justify-content:space-between;align-items:center;gap:12px;width:100%;min-height:62px;margin:0;padding:9px 18px;border-radius:19px;background:#fff;font-size:18px;text-align:left}@@ .gameRow>b{white-space:nowrap}@@ .gameRow small{white-space:normal}@@ .gameRow span{text-align:right;font-size:16px}@@ .gameRow small{display:block;font-size:13px;font-weight:400;letter-spacing:-.01em;color:#545961}
@@ .gamePath{position:relative}@@ .gamePath :is(svg,canvas){position:absolute}@@ .gamePath svg{inset:0;width:100%;height:100%}@@ .lastPuzzle{width:34px;height:34px;margin-left:8px;vertical-align:middle;flex:none}@@ .gameTarget{display:flex;justify-content:center;gap:24px;padding:10px}@@ .gameTarget figure{margin:0;text-align:center;font-size:13px;line-height:1.2;color:#545961}@@ .gameTarget canvas{display:block;width:96px;height:96px}@@ .gameWon{text-align:center}@@ .gameWon canvas{display:block;width:110px;height:110px;margin:0 auto 6px}@@ .gameNumbers{display:flex;padding:9px 6px}@@ .gameNumbers>div{flex:1;min-width:0;text-align:center;padding:0 5px}@@ .gameNumbers>div+div{border-left:1px solid #dfe3ea}@@ .gameNumbers small{display:block;font-size:13px;line-height:1.3;color:#545961}@@ .gameNumbers b{font-size:29px;line-height:1.2;letter-spacing:-.04em}
@@ .gameHead .hintStrip{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:0;text-align:left;background:#ffe062;color:#17181d;line-height:1.2;padding-top:6px;padding-bottom:6px}@@ .hintStrip small{font-size:11.5px;line-height:1.2;color:inherit}@@ .hintStrip b{font-size:14.5px;text-wrap:balance}@@ .gameTools:has(.hintKey) .iconKey{flex:none;width:42px;padding:0}@@[data-home=game] .gameTools .hintKey[aria-pressed=true]{background:#ffe062;color:#17181d}@@ .raceHead{display:flex;align-items:center;gap:12px;padding:8px 14px 8px 8px;text-align:left}@@ .raceHead canvas{width:104px;height:104px;flex:none}@@ .raceHead>div{flex:1;min-width:0;display:grid;gap:6px}@@ .raceHead span{display:flex;justify-content:space-between;gap:8px;font-size:14px}@@ .raceHead progress{width:100%;height:8px;accent-color:#15181b}@@ .raceHead strong{font-size:30px;letter-spacing:-.04em;line-height:1;font-variant-numeric:tabular-nums}@@ .raceAsk h3{margin:0 0 10px}@@ .raceAsk>div{display:grid;grid-template-columns:1fr 1fr;gap:8px}@@ .raceAsk:has(>.one){display:flex;flex-direction:column}@@ .raceAsk>div.one{grid-template-columns:1fr;margin-top:10px;order:1}@@ .raceAsk>div[hidden]{display:none}@@ .raceAsk p{margin:0}@@ .raceAsk :is(.pill,.button){margin:0;width:100%}@@ .gameUsed{display:flex;flex-wrap:wrap;justify-content:space-between;align-content:center;gap:7px;min-height:58px;padding:9px 14px;font-size:14px;text-align:left}@@ .gameUsed.gameSays{justify-content:center;text-align:center;background:#191b20;color:#fff;font-size:17px}@@ .gameBar{display:flex;gap:4px;width:100%}@@ .gameBar i{flex:1;height:8px;border-radius:4px;background:#e2e5e9}@@ .gameBar i.used{background:#191b20}
@@ .gameTurns{display:flex;flex-wrap:wrap;gap:7px;justify-content:center;margin:12px 0;padding:0;list-style:none}@@ .gameTurns li{min-width:40px;padding:6px 7px;border-radius:11px;background:#f1f3f7;font-size:18px;font-weight:700;text-align:center}@@ .gameNote:empty{display:none}@@ .gameNote{margin:0;text-align:center;font-size:13px;color:#545961}@@ .gamePage textarea{width:100%;font:13px monospace}
@@ .gameTools{display:flex;gap:8px;margin:10px 0 0}@@ .gameTools button:first-child{flex:1;background:#fff}
@@ .gameWays{display:grid;grid-template-columns:1fr 1fr;gap:5px;padding:5px;border-radius:999px;background:#fff}@@ .gameWays button{min-height:46px;margin:0;border:0;border-radius:999px;background:transparent;font-size:16px;font-weight:700}@@ .gameWays button[aria-pressed=true]{background:#191b20;color:#fff}@@ .caseTurns{display:block;margin-top:3px;font-size:14px;font-style:normal;font-weight:400;line-height:1.35;letter-spacing:0}@@ .caseRow .caseTurns span{display:inline-block;max-width:none;margin-right:9px;text-align:left;font-size:inherit}@@ .caseStep{margin:14px 4px 2px}@@ .caseStep h2{margin:0;font-size:19px;line-height:1.2;letter-spacing:-.03em}@@ .caseStep p{margin:3px 0 0;font-size:14px}@@ .caseParts{display:flex;flex-wrap:wrap;gap:6px 18px;justify-content:center;margin:12px 0}@@ .caseParts .gameTurns{margin:0;gap:4px}@@ .caseParts li{min-width:36px;padding:6px 4px}@@ button.caseRow{gap:10px}@@ .caseRow figure,@@ .caseLook figure{margin:0}@@ .caseRow svg{display:block;width:54px;height:54px;flex:none}@@ .caseRow b{flex:1;white-space:normal;line-height:1.15}@@ .caseRow span{flex:none;max-width:34%}@@ .caseLook{display:flex;justify-content:center;gap:22px;margin-top:10px}@@ .caseLook svg{display:block;width:min(38vw,150px);height:auto}@@ .caseLook figcaption{text-align:center;font-size:13px;color:#545961;margin-top:5px}@@ .caseSay{text-align:center;font-size:19px;font-weight:700;line-height:1.25;min-height:30px}@@ .caseSay small{display:block;font-size:13.5px;font-weight:400;color:#545961}@@ .tally{display:flex;justify-content:space-between;align-items:center;gap:12px;width:100%;min-height:58px;margin:0;padding:9px 18px;border:0;border-radius:19px;background:#fff;font-size:16px;font-weight:700;text-align:left}@@ .tally:disabled{opacity:1}@@ .tally i{flex:none;width:52px;height:31px;border-radius:50px;background:#8b919b;position:relative}@@ .tally i:after{content:'';position:absolute;width:25px;height:25px;border-radius:50%;background:#fff;top:3px;left:3px}@@ .tally[aria-checked=true] i{background:#191b20}@@ .tally[aria-checked=true] i:after{left:24px}@@ .gameWays.three{grid-template-columns:repeat(3,1fr)}@@ .gameWays.three button{font-size:clamp(12.5px,3.7vw,15px);line-height:1.1;padding:4px 3px}@@ .fiveRows{list-style:none;margin:11px 0;padding:6px 18px}@@ .fiveRows li{display:flex;align-items:center;gap:12px;min-height:46px;margin:0}@@ .fiveRows li+li{border-top:1px solid #e6e8ec}@@ .fiveRows span{width:16px;color:#545961}@@ .fiveRows b{flex:1;text-align:left;min-width:0;font-size:14px;font-weight:400;line-height:1.2}@@ .fiveRows strong{font-size:18px;white-space:nowrap}@@ .fiveRows .leftOut strong{color:#6b7078;font-weight:400}@@ .fiveAverage{margin:0;font-size:38px;font-weight:700;letter-spacing:-.03em;line-height:1.1}
@@ .gameLeft{min-width:0;max-width:100%}@@ .gamePage .gameLeft h3{margin:2px 0 8px;padding:0;font-size:20px;text-align:center}@@ .gameLeft>div{display:flex;gap:10px;margin:0 -4px;padding:0 4px 8px;overflow-x:auto;scroll-snap-type:x proximity}@@ .gameLeft button{flex:1 0 132px;max-width:100%;min-width:0;display:flex;flex-direction:column;align-items:center;gap:6px;margin:0;padding:12px 10px;border-radius:19px;background:#fff;color:#191b20;scroll-snap-align:start}@@ .gameLeft button:only-child{flex-direction:row;gap:16px;padding:10px 18px;text-align:left}@@ .gameLeft canvas{width:72px;height:80px}@@ .gameLeft span{display:block;max-width:100%;min-width:0}@@ .gameLeft b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:16px}@@ .gameLeft small{display:block;font-size:13px;font-weight:400;color:#545961}@@ .ownPick{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);align-items:center;gap:16px;text-align:left}@@ .ownPick canvas{display:block;width:100%;aspect-ratio:.9}@@ .gamePage .ownPick div h2{margin:0 0 4px;padding:0;font-size:clamp(19px,6vw,25px);line-height:1.12;text-align:left;overflow-wrap:anywhere}@@ .ownPick p{margin:0;font-size:14px;text-align:left}@@ .gamePage .ownPick h3{margin:10px 0 2px;font-size:13px;text-align:left;font-weight:600;opacity:.7}@@ .gamePage .ownPick dl{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 8px;align-items:baseline;margin:0;font-size:13px}@@ .gamePage .ownPick :is(dt,dd){margin:0}@@ .gamePage .ownPick dd{font-size:16px;font-weight:700;text-align:right;font-variant-numeric:tabular-nums}@@ .gamePage .ownPick div .seal{display:block;width:56px;height:66px;margin:8px 0 0;stroke:none}
/* The timer for a real cube */
@@ .rt{display:grid;gap:11px;justify-items:stretch}@@ .rt [hidden]{display:none}@@ .rtSet,@@ .rtDone{display:grid;gap:11px}@@ .rtStage{position:relative;width:min(88%,300px,40svh);aspect-ratio:1;margin:0 auto}@@ .rtStage canvas{display:block;width:100%;height:100%;transform:scale(.9)}
@@ .rtCover{justify-items:center;text-align:center;gap:16px;padding:10px 0}@@ .rtCover h2{margin:0}@@ button.rtCup{width:min(84%,300px,44svh);aspect-ratio:1;margin:0;padding:0;border:0;background:none;box-shadow:none;cursor:pointer;touch-action:manipulation;-webkit-touch-callout:none}@@ .rtCup svg,@@ .rtFly{display:block;width:100%;height:100%;pointer-events:none}@@ .rtFly{position:fixed;z-index:40;animation:rtFly .5s ease-in forwards}@keyframes rtFly{to{transform:translateY(-120%) rotate(14deg);opacity:0}}
@@.gameBare :is(.gameTools,.turnKeys,.rear,.gameFoot:empty),@@.gameBare .solveMain>div+div,@@.gameBare .controlsTip{display:none!important}body:has(#solo.gameBare) #installArea,body:has(#solo .rtCover) #installArea,@@.gameBare .bar>:last-child:not(:first-child):not(h2){visibility:hidden}@@ .gameUsed:has(.rtSmall){align-items:center}@@ .rtCount{min-height:58px;text-align:center;font-size:62px;font-weight:700;line-height:58px;font-variant-numeric:tabular-nums}@@ .rtSmall{font-size:22px;font-weight:700;font-variant-numeric:tabular-nums}@@ .gameMine{margin:9px 0 -3px;font-size:19px}@@ .gameSaved b{white-space:normal;overflow-wrap:anywhere;font-size:16px}@@ .gameSaved small{margin:0}
@@ .rtSay{margin:0;text-align:center;font-size:18px;font-weight:600}@@ .rtSay:empty{display:none}@@ .rtClock{text-align:center;font-size:clamp(64px,23vw,118px);font-weight:700;line-height:1;letter-spacing:-.05em;font-variant-numeric:tabular-nums}@@ .rtTurns p{margin:0;text-align:center}
@@ .rt:is([data-state=count],[data-state=run],[data-state=done]){position:fixed;inset:0;z-index:30;align-content:center;gap:20px;padding:max(18px,env(safe-area-inset-top)) 18px max(18px,env(safe-area-inset-bottom));background:var(--game-page);overflow:auto}@@ .rt:is([data-state=count],[data-state=run]){cursor:pointer;touch-action:none;user-select:none;-webkit-user-select:none}@@ .rt:is([data-state=count],[data-state=run],[data-state=done]) .rtStage{width:min(84%,340px,40svh)}
@media (prefers-reduced-motion:reduce){@@ .rtFly{display:none}}
/* The Pyraminx */
@@ .gameKept{display:grid;grid-template-columns:48px minmax(0,1fr) auto;gap:10px;align-items:center;text-align:left}@@ .gameKept canvas{display:block;width:48px;height:48px;border-radius:11px}@@ .gameKept p{margin:0;min-width:0;line-height:1.15}@@ .gameKept small{display:block;margin-bottom:2px}@@ .gameKept b{font-size:16px;letter-spacing:-.03em;overflow-wrap:anywhere}@@ .gameKept button{width:auto;min-height:44px;margin:0;padding:8px 14px}@@ .pyrArt{display:block;width:min(100%,210px);height:180px;margin:0 auto 6px}@@ .pyrBoard{display:block;width:100%;height:min(330px,46svh);touch-action:none}@@ .gamePage .panel>p{margin:0;text-align:center}@@ .gamePage .panel h2{margin:0 0 6px;text-align:center}
@@ .pyrDots{display:flex;gap:6px;justify-content:center;margin:0 0 9px}@@ .pyrDots i{width:26px;height:5px;border-radius:3px;background:#e2e5e9}@@ .pyrDots .on{background:#191b20}
@@ .pyrSay{display:grid;gap:2px;text-align:center;min-height:68px;align-content:center;font-size:18px;line-height:1.25}@@ .pyrSay small{font-size:13px;color:#545961;font-weight:400}@@ .pyrSay+.gameTurns{margin:0}@@ .gameTurns .past{opacity:.4}@@ .gameTurns .now{background:#191b20;color:#fff}
@@ .gamePage .panel>.pyrDone{margin:0 0 12px}@media(orientation:portrait) and (max-height:820px){@@ .turnKeys.pyrKeys{grid-template-columns:repeat(8,1fr);gap:6px}@@ .turnKeys.pyrKeys button{min-width:0;padding:0}}@@ .pyrTwo{display:grid;grid-template-columns:64px 1fr;gap:9px}@@ .pyrTwo .button{font-size:30px;font-weight:400;line-height:1;padding:0 0 4px}@@ .pyrLearn{display:grid;gap:9px}@@ .pyrParts{margin:0;list-style:none;display:grid;gap:11px;counter-reset:p}@@ .pyrParts li{counter-increment:p;display:grid;grid-template-columns:30px 1fr;column-gap:10px;text-align:left}@@ .pyrParts li::before{content:counter(p);grid-row:1/3;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:#f1f3f7;font-weight:700}@@ .pyrParts .now::before{background:#191b20;color:#fff}@@ .pyrParts small{font-size:13px;color:#545961;line-height:1.35}@@ .pyrSteps{display:grid;grid-template-columns:64px 1fr 64px;gap:9px}@@ .pyrSteps .button{font-size:30px;font-weight:400;line-height:1;padding:0 0 4px}@@ .pyrKeys{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}@@ .pyrKeys .side{padding:0;min-height:42px}@@ .pyrPair{display:grid;grid-template-columns:1fr 1fr;gap:9px}
/* Mosaic: choosing what to build */
@@[data-home=mosaic]{--tile:#e4e7f0;--strong:#d5daea}
@@ .hubSizes{background:#f0f2f6;border-radius:50px;gap:0;margin:14px 0 11px}@@ .hubSizes button{border-radius:50px;background:none;color:#15181b;font-weight:700}@@ .hubSizes [aria-pressed=true]{background:#191b20;color:#fff}
@@ .hubLead{border:0;border-radius:19px;box-shadow:none;background:#f0f2f6;color:#15181b;margin:0 0 11px;padding:11px 14px 11px 11px}@@ .hubLead.questStart{background:#191b20;color:#fff}@@ .hubLead canvas{border-radius:11px;background:#fff}@@ .hubText b{font-weight:700;letter-spacing:-.04em}@@ .hubText small{font-weight:400}
@@ .hubGrid{gap:11px}@@ .hubGrid button{min-height:84px;border:0;border-radius:19px;box-shadow:none;background:#f0f2f6;color:#15181b;font-weight:700}
/* One Face */
@@[data-home=face]{--tile:#d3f1d4;--strong:#a9eaab}@@[data-home=face] .hubLead{margin-top:12px}
@@ .hubList{display:grid;gap:8px;background:none;border:0;border-radius:0}@@ .hubList button{min-height:52px;padding:7px 16px;border-radius:16px;background:#f0f2f6;font-size:15px}@@ .hubList button+button{border-top:0}@@ .hubList b{font-weight:700}@@ .hubBar{background:#d9dde4}@@ .hubBar i{background:#191b20}@@ .hubLead .face{flex:none;width:62px;padding:3px;gap:2px;border-radius:12%}
/* Learn. Green there still means that was right, and yellow is the next turn to make. */
body:has(#solo[data-home=learn]:not([hidden])){background:#e6f7f2}
@@[data-home=learn]{--tile:#d2f0e7;--strong:#93e2cb;--path:#93e2cb}
@@[data-home=learn] .hubPage{padding:0;background:none;border-radius:0;overflow:visible}@@[data-home=learn] .hubPage>time{margin:4px 2px 14px}@@[data-home=learn] .hubPage>h2{margin:4px 2px 0}
@@[data-home=learn] :is(.hubLead,.hubGrid button){background:#fff}@@[data-home=learn] .hubLead.questStart{background:#191b20;padding:14px 18px;gap:14px}@@[data-home=learn] .hubLead.questStart canvas{border-radius:14px;padding:4px}
@@[data-home=learn] .hubLead:not(.questStart){padding:13px 18px}
@@[data-home=learn] .hubList{gap:0;padding:4px 0;border-radius:19px;background:#fff}@@[data-home=learn] .hubList button{min-height:52px;padding:7px 18px;border-radius:0;background:none;font-size:16px}@@[data-home=learn] .hubList button+button{border-top:1px solid #e9ecf1}@@[data-home=learn] .hubList span{font-weight:400;font-size:14px;color:#545961}
/* A real cube: putting it in, its answer, and Race */
body:has(#solo[data-home=race]:not([hidden])){background:#ffeeeb}@@[data-home=race]{--tile:#ffd9d3;--strong:#ffaea4;--path:#ffaea4}
@@[data-phase=myCube] .hubPage{padding:0;background:none;border-radius:0;overflow:visible}@@[data-phase=myCube] .hubPage>time{margin:4px 2px 14px}@@[data-phase=myCube] .hubPage>h2{margin:4px 2px 0}
@@[data-home=race] .hubPage>:is(h2,time){position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
@@ #solveHost{width:100%;border:0;border-radius:19px;padding:18px;background:#fff;color:#15181b}@@ #solveHost.cs-bare{padding:0;background:none}
@@ #solveHost h3{font-weight:700;letter-spacing:-.045em}@@ #solveHost p{color:#273942}
@@ #solveHost.cs-bare>.cs-tip{color:#454b54}@@ #solveHost .cs-hold{color:#15181b;font-weight:700;letter-spacing:-.02em}@@ #solveHost .cs-proof{color:#1c4a1e}
@@ .cs-btn{margin-top:9px;min-height:52px;padding:8px 18px;border:0;border-radius:26px;box-shadow:none;background:#f0f2f6;color:#15181b;font-size:16px}@@ .cs-btn.primary{background:#191b20;color:#fff}@@ .cs-btn small{font-weight:400;font-size:13.5px;letter-spacing:-.01em;line-height:1.3}
@@ .cs-bare>.cs-btn{background:#fff}
@@ #solveHost .cs-hold{margin:0 0 14px}@@ #solveHost .cs-tip{margin:12px 0}
@@ .cs-note{border-radius:16px;background:#fff3c4}
@@ .learnMore{margin:20px 2px 9px;color:#15181b;font-size:20px;font-weight:700;letter-spacing:-.04em;text-align:left}
@@ .learnHow{border:0;border-radius:19px;padding:9px 18px 12px;color:#15181b}@@ .learnHow p{margin:6px 0;color:#273942;text-align:left}@@ .coachAdvice{background:white;border-radius:19px;margin-bottom:11px;padding-bottom:10px}@@ .coachAdvice>button{margin-bottom:0}@@ .coachAdvice>div{display:flex;gap:8px;padding:0 18px}@@ .coachAdvice>div button{flex:1;min-height:44px;margin:0;border:0;border-radius:22px;background:#e6f7f2;color:#15181b;font-size:15px;font-weight:600;box-shadow:none}@@ .coachAdvice>div [aria-pressed=true]{background:#9fe3cf}@@ .coachAdvice small i{display:block;margin-top:5px;font-style:normal;color:#566176}@@ .coachFacts li:first-child{border-top:0}@@ .coachFacts ul{list-style:none;margin:0;padding:0}@@ .coachFacts li{display:flex;justify-content:space-between;align-items:baseline;gap:14px;margin:0;padding:8px 0;border-top:1px solid #e3e8ee;font-size:15px}@@ .coachFacts li>span{white-space:nowrap;color:#566176;font-size:13px}
@@ .rateSteps li{background:#fff;font-weight:700}@@ .rateSteps .won{background:var(--strong);color:#15181b}@@ .rateSteps .now{background:#191b20;color:#fff}
@@[data-home=learn] .stageWin{text-align:center}@@[data-home=learn] .stageWin>p{color:#273942}@@[data-home=learn] .stageWin>.stageEnd{width:100%;margin:9px 0 0}
@@ .learnPips{margin:2px 0 0}@@ .learnPips i{background:#15181b24}@@ .learnPips .won{background:#191b20}@@ .learnPips .now{background:var(--strong);outline:1.5px solid #191b20}
@@ .learnSay{border:0;border-radius:19px;padding:9px 15px}@@ .learnSay b{font-size:17px;letter-spacing:-.03em}@@ .learnSay p{color:#273942;font-size:14.5px;letter-spacing:-.025em}@@ .learnSay p b{display:inline;font-size:inherit}@@ .learnSay.good{background:#d6f5dc}@@ .learnSay.miss{background:#fff3c4}
@@ .learnArena{border-radius:19px;background:#fff}
@@ .aimPair figure{border-radius:19px;background:#fff;color:#15181b}@@ .aimPair .aimEnd{background:#fff;box-shadow:inset 0 0 0 3px var(--strong)}@@ .aimPair figcaption{font-weight:700;letter-spacing:-.03em}@@ .aimPair i{background:#191b20}
@@ .learnRun span{background:#fff}@@ .learnRun .past{background:var(--strong)}@@ .learnRun .now{background:#ffe062;outline-color:#191b20}@@ .learnRun .learnBlock.open span:not(.past,.now){background:#f0f2f6}
@@ .learnBlock{border:0;border-radius:13px;color:#15181b;padding:6px 10px}@@ .learnBlock.open{border:0;padding:5px 8px 8px}@@ .learnBlock.gone{background:var(--strong)}
@@ .learnTrail{box-sizing:border-box;margin:7px 0 8px;padding:4px 10px 4px 6px;border-radius:16px;background:#fff;min-height:95px}@@ .learnTrail:has(small){min-height:114px}@@ .learnTrail.flat{min-height:66px}@@ .learnTrail.flat:has(small){min-height:86px}@@ .trailRow ol{font-size:16px;line-height:1.25;letter-spacing:-.03em}@@ .trailTurns{font-size:16px;line-height:1.4}@@ .learnTrail>small{color:#454b54}@@ .trailRow{border-left:0}@@ .trailRow .trailNow span,@@ .trailTurns .now{border-color:var(--strong);text-decoration-color:var(--strong)}@@ :is(.trailRow .trailPast,.trailTurns .past){color:#545961}
@@ :is(.learnTrail,.trailRow li.trailNow,.trailRow li.trailNow b){color:#15181b}@@ .trailRow li{color:#545961}@@ .trailRow>b{color:#545961}
@@ :is(.learnGrip,.learnTools,.learnStart .quiet,.learnStart) button:not(.action){border-radius:50px;background:#fff}
@@ .learnPad .learnNow{background:#ffe062!important;outline-color:#191b20}@@ .learnTools .iconKey{width:100%}
@@ :is(.learnDid,.learnStart) .action{border-radius:50px;min-height:54px}@@ .learnNext{border-radius:50px}
@@ :is(.learnMatch){background:#1c4a1e}@@ .learnGlance{background:#191b20}
@@ .learnBig{color:#15181b;top:9px;letter-spacing:-.03em}@@ .learnBig b{font-size:46px;font-weight:700;line-height:1.1}@@ .learnBig small{font-size:13px;line-height:1.2;letter-spacing:-.035em}@@ .learnBig i{font-size:13px;font-weight:700}@@ .learnBig.after b{font-size:28px}
@media(max-width:380px){@@ .learnBig{width:92px}@@ .learnBig b{font-size:38px}@@ .learnBig small{font-size:12px}@@ .learnBig.after b{font-size:21px}}
@@ .learnNext+.stageEnd{margin-top:9px}@@ .learnTools button{padding-inline:6px;gap:5px;white-space:nowrap}@@ .learnOwn button{white-space:normal;line-height:1.15;min-width:0}@@ .learnTools:lang(cy) button{font-size:13px}@media(max-width:350px){@@ .learnTools button{font-size:13px;gap:3px;letter-spacing:-.045em}@@ .learnTools button svg{width:17px}}
@media(max-height:500px) and (orientation:landscape){@@[data-phase=learnt]{padding-top:46px}}
/* A face, being drawn */
@@ :is(.swatch,.face.edit button){background:var(--tile)}
@@[data-phase=free] .face.edit{background:#191b20;border:0;border-radius:4.5%;padding:1.4%;gap:1.4%}@@[data-phase=free] .face.edit button{border-radius:14%}
@@[data-phase=free] .slots .swatch{border-radius:13px;box-shadow:inset 0 0 0 1px #15181b24}@@[data-phase=free] .swatch[aria-pressed=true]{outline:3px solid #191b20;outline-offset:2px}
@@[data-phase=free] .faceReadout .turnTotal{font-weight:400;color:#545961}@@ #freeCount{background:#f0f2f6;color:#15181b;border-radius:11px;font-family:inherit}@@[data-phase=free] .modeHint{color:#454b54;font-weight:400}@@[data-phase=free] .saveNote{color:#545961;font-weight:400}
@@[data-phase=free] :is(.faceTools,.faceChoices,.playPanel) button{background:#fff}@@[data-phase=free] :is(.faceTools,.playPanel) button{border-radius:50px}@@[data-phase=free] .playPanel [data-do=tryDrawing]{background:#191b20;color:#fff}
/* A face, matched */
@@ .faceWin .victory{margin:0;padding:6px 48px 4px;background:none;color:#15181b;overflow:visible}@@ .victory :is(.cup,i,.cup:before,.cup:after){display:none}@@ .faceWin .victory h2{color:#15181b;font-weight:700;letter-spacing:-.05em}@@ .faceWin .victory strong{font-weight:400;font-size:16px}@@ .faceWin .victory button{right:0;background:#fff;color:#15181b;width:44px;height:44px;border-radius:50%;font-size:24px;font-weight:400}
@@:has(.faceWin){background:none;padding:0}@@ .faceWin{background:none;border:0;box-shadow:none;color:#15181b}@@ .faceWin>.face{width:min(100%,max(130px,calc(93dvh - 500px)),300px);padding:6px;gap:6px;border-radius:8%}
@@ .faceWin .pictureStats div{background:#fff;border-radius:16px;font-size:14px;padding:8px 4px}@@ .faceWin .pictureStats b{font-size:25px;letter-spacing:-.04em}@@ .faceWin .solveInfo{color:#545961;font-weight:400}@@ .faceWin :is(.again button,.timerOption){background:#fff}@@ .faceWin>p:has(+[data-do=result]){display:none}@@ .faceWin [data-do=result]{margin-top:0;background:var(--strong);color:#15181b}
/* A picture, being drawn or built */
#boardName{display:none}
BB>#boardName{display:block;margin:-10px 0 9px;text-align:center;font-size:16px;line-height:1.35;font-weight:700;letter-spacing:-.03em;color:#15181b}
BB:not(:has(#solo[data-phase=free]:not([hidden])))>header #options{display:none}
BB #sizeBox{display:block;min-height:50px}BB #sizeBox:has(#dailyLaunch){position:static;width:100%}BB #sizeBox #dailyLaunch{position:absolute;left:clamp(4px,2vw,13px);top:10px}
BB #sizeBox #workModes{display:grid;margin:0;padding:4px;gap:0;border:0;border-radius:50px;background:#fff}BB #sizeBox #workModes button{min-height:42px;height:42px;border:0;border-radius:50px;background:none;color:#15181b;font:700 16px CSPPoppins,system-ui,sans-serif;letter-spacing:-.03em}BB #sizeBox #workModes button[aria-pressed=true]{background:#191b20;color:#fff}
BB .board.panel{border:0;border-radius:19px;box-shadow:none;background:#fff}BB aside .panel{border:0;border-radius:0;box-shadow:none;background:none}
BB #readout .score:not(#x){flex-shrink:1;min-width:0;font-weight:400;color:#545961;line-height:1.15}BB #readout #moveTotal{background:#f0f2f6;color:#15181b;border-radius:11px;font-family:inherit}
BB button:is(#keepPicture){flex:none;min-height:40px;margin:0 2px 0 auto;padding:4px 24px;border-radius:50px;background:#191b20;color:#fff;font-size:16px}BB #keepPicture:disabled{opacity:.35}BB #keepPicture.kept{opacity:1;background:#e4f8e5;color:#1c4a1e}
BB:has(#readout.startPlay) .modeHint{display:none}BB aside .modeHint{color:#454b54;font-weight:400}
BB :is(aside,#readout) button{border:0;box-shadow:none;font-family:inherit;letter-spacing:-.03em}BB aside button{background:#fff;color:#15181b;border-radius:16px}BB aside button:focus-visible{outline:3px solid #195fb7;outline-offset:2px}
BB #palette button{border-radius:13px;box-shadow:inset 0 0 0 1px #15181b24}BB #palette button[aria-pressed=true]{outline:3px solid #191b20;outline-offset:2px}
BB #quick button{border-radius:50px}BB #quick #toolButton{background:#fff;font-weight:700}BB #quick #toolButton[aria-pressed=true]{background:#d5daea}
BB #choices :is(#ideas button,#mine){background:#fff;border-radius:16px;font-weight:700}
BB .playPanel button{border-radius:50px}BB .playPanel #nextPicture.ready{background:#191b20;color:#fff}
BB #status{color:#545961;font-size:12px}
@media(max-height:500px) and (orientation:landscape){BB .board.panel{width:min(100%,max(220px,calc(100svh - 158px)))}}
@media(min-width:680px) and (min-aspect-ratio:9/10){BB{width:min(96vw,1000px)}}
/* One cube of a picture. It's the same full page as every other solve. It opens over the picture, so the finished cube can drop into place. */
#tileChallenge#tileChallenge:not([data-intro]){width:100vw;max-width:none;height:100dvh;max-height:none;margin:0;border:0;border-radius:0;box-shadow:none;background:#eef0f7;padding:0}
#tileChallenge:not([data-intro]) @@{width:min(100%,540px);margin:0 auto;padding:10px clamp(13px,4vw,22px) 28px}
@media(max-height:600px) and (orientation:landscape) and (min-width:610px){#tileChallenge:not([data-intro]) @@[data-phase=play]{width:min(98vw,880px)}}
#tileChallenge @@ .winner{background:none;border:0;box-shadow:none;color:#15181b}#tileChallenge @@ button:is([data-do=retryTile],[data-do=picture]:not(.primary,.action)){background:#fff}
/* Whatever opens over a page */
ZZ{border:0;border-radius:22px;box-shadow:none;background:#fff;color:#15181b;font-family:CSPPoppins,system-ui,sans-serif;letter-spacing:-.015em}ZZ::backdrop{background:#15181bb8}
ZZ h2{font-weight:700;letter-spacing:-.04em;color:#15181b}ZZ p{color:#454b54}
ZZ button{border:0;box-shadow:none;border-radius:50px;background:#f0f2f6;color:#15181b;font-family:inherit;font-weight:700;letter-spacing:-.03em}
ZZ button:is(.primary,#ok,#yes),ZZ button[aria-pressed=true]{background:#191b20;color:#fff}ZZ button:focus-visible,ZZ summary:focus-visible{outline:3px solid #195fb7;outline-offset:2px}
ZZ .bar button:is([data-close],#closeGallery,#goHome){width:44px;height:44px;min-height:44px;min-width:44px;padding:0;border-radius:50%;background:#f0f2f6;color:#15181b}
ZZ :is(input:not([type=checkbox],[type=range]),textarea){border:2px solid #dfe3ea;border-radius:14px;color:#15181b;font-family:inherit}
ZZ :is(.hubLink,.recordTier,.tier){border:0;border-radius:19px;box-shadow:none;background:#f0f2f6}ZZ .recordScroll{background:none}ZZ .recordCard .uicon{color:#15181b}
BB #pictureRun#pictureRun button[data-view],ZZ .tileStats button[data-view]{border:0;box-shadow:none;border-radius:11px;background:#f0f2f6;color:#15181b;font-family:inherit;min-height:42px}BB #pictureRun#pictureRun button[data-view=result]{background:#fff0b8}BB #pictureRun#pictureRun :is(button,strong){box-sizing:border-box;height:42px;min-height:0;align-self:center}BB #pictureRun .tileStats{background:none;gap:5px;padding:0}BB #pictureRun .tileStats>strong{background:#f0f2f6;color:#15181b;border-radius:11px}
#pictureResults#pictureResults.winner{border:0;border-radius:22px;box-shadow:none;background:#fff}#pictureResults#pictureResults.winner #finalPicture{border:0;box-shadow:none;border-radius:11px}
#pictureGoal#pictureGoal{border:1px solid #dfe3ea;border-radius:9px}BB #guessKey{background:#191b20;color:#fff;border-radius:50px;font-weight:700}ZZ#mysteryGuess canvas{border:0;border-radius:11px}ZZ#mysteryGuess .answers button{border-radius:16px}
#scoreHub#scoreHub#scoreHub button:is(.recordCard,.hubLink),#scoreHub#scoreHub#scoreHub .recordTier{border:0;border-radius:19px}
#keepBox{width:min(400px,92vw)}#keepForm{display:grid;gap:12px;margin:12px 0 0;text-align:center}#keepForm canvas{width:min(190px,30svh);height:auto;margin:0 auto;border-radius:11px;image-rendering:pixelated;outline:1px solid #dfe3ea}#keepForm input{width:100%;min-height:50px;text-align:center}#keepForm .primary{min-height:54px;font-size:18px}#keepForm p{margin:0;font-size:14px}#keepNote:empty{display:none}
@@ .word{text-decoration:underline dotted 2px #0a8a68;text-underline-offset:3px;cursor:pointer;-webkit-tap-highlight-color:#0a8a6833}@@ .hubList+.wordsCard{margin-top:12px}@@ .word:focus-visible{outline:3px solid #195fb7;outline-offset:2px;border-radius:4px}
#wordBox{width:min(420px,94vw)}#wordBody p{margin:12px 0 0;font-size:16px;line-height:1.45;color:#273942}#wordBody .wordPics{display:flex;justify-content:center;gap:6px;margin-top:8px}#wordBody figure{flex:1;max-width:190px;min-width:0;margin:0;text-align:center}#wordBody canvas{display:block;width:100%;aspect-ratio:1}#wordBody figcaption{font-size:13.5px;font-weight:600;line-height:1.25}
#wordBody .wordTurns{display:flex;flex-wrap:wrap;justify-content:center;gap:5px;font-weight:700}#wordBody .wordTurns span{min-width:34px;padding:4px 5px;border-radius:9px;background:#e6f7f2;text-align:center}#wordBody .wordTurns .now{background:#ffe062}
#wordBody .wordList{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}#wordBody button{min-height:46px;padding:8px 14px;font-size:16px}#wordBody>button{width:100%;margin-top:16px}
ZZ .bar{background:none;box-shadow:none}ZZ .bar button[data-close]{font-size:24px;font-weight:400}
ZZ button:is(.switchRow,.switchRow[aria-pressed=true]),ZZ .prefs>button{border-radius:16px;background:#f0f2f6;color:#15181b}ZZ #language{background:#f0f2f6}ZZ #language button{border-radius:14px}ZZ #language button[aria-pressed=true]{background:#fff;border:2px solid #191b20;border-radius:14px}
#libraryBox#libraryBox .saved{border:0;border-radius:19px;background:#f0f2f6;padding:9px}#libraryBox#libraryBox#libraryBox .saved button:first-child{border-radius:13px;background:none;padding:0}#libraryBox#libraryBox .saved :is(details button){background:#fff}#libraryBox#libraryBox#libraryBox .saved details button:last-child{background:#ffe9e9;color:#8d1f33}
ZZ canvas.mini{border:0;border-radius:11px}ZZ .moveBadge{background:#191b20;border-radius:50px;padding:4px 10px;font-weight:700;font-size:13px}
ZZ :is(details,#storageTools,#otherLists){border-color:#dfe3ea}ZZ :is(#shelves,#otherShelf,.toolGrid) button{border-radius:16px}ZZ :is(#shelves,#otherShelf,#savedSizes) button svg{stroke:currentColor}ZZ #cabinet button:first-child{border-radius:19px}
/* The gallery: a white heading, then white tiles on the page's own tint */
#gallery#gallery#gallery#gallery{background:#eef0f7;scrollbar-gutter:auto}#gallery#gallery header{background:#fff;border:0}#gallery#gallery :is(#topics,#cards,#found,#more){background:none}
#gallery#gallery#gallery :is(#topics>button,#cards button){border:0;border-radius:19px;background:#fff;box-shadow:none}#gallery#gallery#gallery #topics .collections button{border:0;border-radius:16px;background:#fff;box-shadow:none}
#gallery#gallery#gallery #topics #mystery{background:#191b20;color:#fff}#gallery#gallery #mystery>span{background:#ffffff1f;color:#fff;border:0}#gallery#gallery #mystery .tileProgress{background:#ffffff1f;border:0}
#gallery#gallery #gallerySizes{background:#f0f2f6;border-radius:50px;gap:0}#gallery#gallery#gallery #gallerySizes button{background:none;border-radius:50px}#gallery#gallery#gallery #gallerySizes button[aria-pressed=true]{background:#191b20;color:#fff}
#gallery#gallery#gallery #cards button.heart{background:none;color:#ab143b;border-radius:50px}#gallery#gallery#gallery #cards button.heart[aria-pressed=true]{background:#ffe2ea}
#gallery#gallery#gallery #filters button{background:#f0f2f6;border-radius:13px}#gallery#gallery#gallery #filters button[aria-pressed=true]{background:#191b20;color:#fff}
#gallery#gallery #extras summary{border-radius:50px;background:#f0f2f6}#gallery#gallery #extras>div{border:0;border-radius:19px;box-shadow:0 6px 24px #15181b33}
/* Watching the solution */
VV{border:0;border-radius:22px;box-shadow:none;background:#fff;color:#15181b;font-family:CSPPoppins,system-ui,sans-serif}
VV .lessonBar{background:none;color:#15181b;padding:0}VV .lessonBar h2{color:#15181b;font-weight:700;letter-spacing:-.04em;padding:0}
VV button,VV .lessonBar button{border:0;box-shadow:none;border-radius:50px;background:#f0f2f6;color:#15181b;font-family:inherit;letter-spacing:-.02em}VV .lessonBar button{width:44px;height:44px;padding:0;font-size:22px}
VV .controls .primary,VV .paces [aria-pressed=true]{background:#191b20;color:#fff}
VV .stage{background:#fff;border-radius:19px}VV .route span,VV .route span:not(.now,.past){background:#f0f2f6;border-radius:9px;font-weight:700}VV .route .past{background:#dfe3ea}VV .route .now{background:#191b20;color:#fff;outline:0}
VV::backdrop{background:#15181bb8}
VV i{border-color:#15181b2e}
/* The question before a timed go, and the cube's settings */
DD{border:0;border-radius:22px;box-shadow:none;background:#fff;color:#15181b;font-family:CSPPoppins,system-ui,sans-serif;letter-spacing:-.015em}DD::backdrop{background:#15181bb8}
DD h2{font-weight:700;letter-spacing:-.04em;color:#15181b}
DD button{border:0;box-shadow:none;border-radius:50px;background:#f0f2f6;color:#15181b;font-family:inherit;letter-spacing:-.03em;min-height:48px}
DD button:is(.primary,.apply,#confirmYes),DD button[aria-pressed=true]{background:#191b20;color:#fff}DD button.switchRow{border:0;border-radius:16px;background:#f0f2f6;color:#15181b}
DD #resetFacePrefs{background:#f6f7fa}DD #resetFacePrefs button{border:2px solid #dfe3ea}
DD .bar button{width:44px;height:44px;min-height:44px;padding:0;background:#f0f2f6;color:#15181b}
@media(max-height:720px){@@ .questIntro{padding-top:12px;padding-bottom:11px}@@ .questPath{max-height:28svh}@@ .questStart{min-height:50px;margin:8px 0}@@ .questStats>span{min-height:56px}}
@container(max-width:330px){@@ .solveTools{gap:5px}@@ .solveTools button:not(.iconKey){padding:3px 2px;gap:3px;font-size:12.5px;overflow-wrap:normal}@@ .solveTools button:not(.iconKey) svg{width:15px;height:15px}}
@media(max-height:600px) and (orientation:landscape) and (min-width:610px){WW:has(#solo[data-phase=play]){width:min(98vw,880px)}}
@media(max-height:720px) and (orientation:portrait){@@ .turnKeys .side{min-height:44px}@@ .bar{margin-bottom:6px}@@ .solveArena{padding:5px}}
`.replaceAll('@@','#solo#solo[data-home]').replaceAll('WW','main:is(:has(#solo#solo[data-home]:not([hidden])),:not(:has(#solo#solo:not([hidden]))))').replaceAll('BB','main:is(:not(:has(#solo#solo#solo:not([hidden]))),:has(#solo#solo#solo[data-phase=free]:not([hidden])))').replaceAll('ZZ','dialog:is(#homeMenu#homeMenu#homeMenu,#kit,#designPreview,#enlarge,#settings,#intro,#libraryBox,#backupBox,#installHelp,#keepBox,#wordBox,#shareBox,#loadBox,#confirmBox,#ask,#mysteryChoice,#mysteryGuess,#gallery,#about,#adultPanel,#pictureResults,#race,#records,#scoreHub)').replaceAll('DD','body:has(#solo#solo[data-home]:not([hidden])) :is(#confirmBox,#solvePrefs)').replaceAll('VV','#cubeLesson#cubeLesson[data-home]');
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
// When a layer is about to snap into place. A half turn snaps twice.
const snapTimes=half=>half?[.4,.83]:[.78];
// A 2×2 is a 3×3 with only its corners. Its other squares are '', so every turn works on it as it is, and it's drawn with the gaps closed up.
const pocketSize=state=>state[faceOrder[2][4]]==='';
// Where a sticker sits on a 2×2: the corners are the whole of it, so they're half as big again.
const pocketSpot=p=>p.map(v=>v*.75);
const readPocket=cube=>{const state=Array(54).fill('');[...'URFDLB'].forEach((f,k)=>[0,2,6,8].forEach((i,n)=>{state[faceOrder[sides.indexOf(f)][i]]={U:'W',R:'R',F:'G',D:'Y',L:'O',B:'B'}[cube[4*k+n]]}));return state};
function renderCube(canvas,state,move,progress,view){
 const hits=[],two=pocketSize(state),half=two?.75:.5,soft=!!canvas.closest?.('[data-home]');
 const c=canvas.getContext('2d'),size=canvas.width;
 c.clearRect(0,0,size,size);
 const yaw=view?.yaw??.54,pitch=view?.pitch??.42,s=Math.sin(yaw),u=Math.cos(yaw),v=Math.sin(pitch),w=Math.cos(pitch),free=view?.basis;
 const eye=free?free.eye:[s*w,v,u*w],scale=size*(view?.flat ? 1/3 : view ? .17 : .193);
 function project([x,y,z]){
  if(free)return [size/2+scale*dotted([x,y,z],free.right),size/2-scale*dotted([x,y,z],free.up)];
  return [size/2+scale*(x*u-z*s),size/2+scale*(v*(s*x+u*z)-w*y)]
 }
 const {axis,sign,slice,whole,wide}=move?layerInfo(move):{axis:0,sign:1,slice:false};
 const angle=move?-sign*progress*Math.PI/2*(move.endsWith('2')?2:move.endsWith("'")?-1:1):0;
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
 const ink='#142746',hold=soft?'#191b20':ink;
 // Every sticker in the game is this shape, the same as Home's cube and the logo. Flat ones get it from border-radius:12%.
 function sticker(center,k,r,turning,fill,line,width){
  const a=(k+1)%3,b=(k+2)%3,q=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([dx,dy])=>{const p=center.slice();p[a]+=r*dx;p[b]+=r*dy;return project(turning?rotate(p):p)});
  const mix=(m,n)=>[q[m][0]*.86+q[n][0]*.14,q[m][1]*.86+q[n][1]*.14];
  c.beginPath();q.forEach((p,i)=>{const from=mix(i,(i+3)%4),to=mix(i,(i+1)%4);c[i?'lineTo':'moveTo'](...from);c.quadraticCurveTo(...p,...to)});c.closePath();c.fillStyle=fill;c.fill();
  if(line){c.lineJoin='round';c.lineWidth=width;c.strokeStyle=line;c.stroke()}
 }
 // Draw from far to near. A rotating middle slice has a fixed slab on each side.
 const near=eye[axis]>=0?1:-1;
 const layers=!move||whole?[null]:slice?[-near,0,near]:near===sign?[null,sign]:[sign,null];
 for(const slab of layers){
  const moving=!!move&&(whole||slab===(slice?0:sign));
  if(move&&!whole){
   const center=[0,0,0];center[axis]=two?0:(slice?(slab===0?near:slab):wide?-sign:sign)*.5;
   square(center,axis,1.5,moving,soft?'#3a3e47':ink,hold,soft?10:2)
  }
  points.forEach((point,i)=>{
   if(two&&point.includes(0))return;
   if(move&&!whole&&(slice?Math.sign(point[axis])!==slab:moving!==(point[axis]*sign>=(wide?0:1))))return;
   const k=point.findIndex(n=>Math.abs(n)===2),normal=[0,0,0];
   normal[k]=Math.sign(point[k]);
   const n=moving?rotate(normal):normal;
   if(n[0]*eye[0]+n[1]*eye[1]+n[2]*eye[2]<=0)return;
   const pos=two?point.map(v=>v*.75):point.slice();if(!two)pos[k]*=.75;
   if(view&&!move){
    const path=new Path2D();
    for(const [x,y] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
     const q=pos.slice();q[(k+1)%3]+=x*half;q[(k+2)%3]+=y*half;
     path.lineTo(...project(q))
    }
    path.closePath();hits.push({p:point,k,path})
   }
   square(pos,k,half,moving,hold,hold,soft?10:2);
   sticker(pos,k,half*.903,moving,(state[i]==='?'?'#9ca3af':paint[colours.indexOf(state[i])])||'#c6cfdb',!soft&&moving&&!view?.opening&&'#fff5a3',4);
   // Half a star, on the edge that has to meet another. Eight points, so both halves are the same. The star is centred on the line between the two, and each tile shows only what falls on
   // its own colour. While its side is outlined there's less of the tile to see, so it's drawn smaller.
   const mark=view?.meet?.find(v=>v.n===i);
   if(mark){
    const lit=!move&&view.side&&point[layerInfo(view.side).axis]*layerInfo(view.side).sign>0,edge=lit?.355:.452,size=(lit?.78:1)*(prefs.marks?.8:1),{d,a}=mark;
    const shape=list=>{const w=two?1.5:1;c.beginPath();list.forEach(([x,y],n)=>{const q=pos.map((v,m)=>v+w*(x*a[m]+y*d[m]));c[n?'lineTo':'moveTo'](...project(moving?rotate(q):q))});c.closePath()};
    c.save();shape([[-edge,-edge],[edge,-edge],[edge,edge],[-edge,edge]]);c.clip();
    shape(Array.from({length:16},(_,n)=>{const r=size*(n%2?.28:.47),g=Math.PI*n/8;return [r*Math.cos(g),(lit?.39:.5)-r*Math.sin(g)]}));c.fillStyle='#8b1fe0';c.fill();c.restore()
   }
   if(prefs.marks&&glyph[state[i]]){
    // Centres also carry a face letter, so their symbol sits below it.
    const centre=view&&point.every(v=>v===0||Math.abs(v)===2);
    const [x,y]=project(moving?rotate(pos):pos),shade=paint[colours.indexOf(state[i])];
    c.font='bold '+Math.round(size*(centre?.045:.058))+'px sans-serif';c.textAlign='center';c.textBaseline='middle';
    c.fillStyle=stickerInk(shade==='#fff'?'#ffffff':shade);
    c.fillText(glyph[state[i]],x,y+(centre?20:0))
   }
   if(view&&!view.opening&&point.every(v=>v===0||Math.abs(v)===2)&&Math.abs(eye[k])>.24){
    // A star takes one side of the tile, so the letter moves over.
    const spot=mark?pos.map((v,m)=>v-mark.d[m]*.24):pos,[x,y]=project(moving?rotate(spot):spot);
    c.font=soft?'bold 36px CSPPoppins,sans-serif':'bold 34px sans-serif';c.textAlign='center';c.textBaseline='middle';
    c.lineWidth=soft?9:7;c.lineJoin='round';c.strokeStyle='white';c.fillStyle=soft?'#15181b':ink;
    const label=sides[2*k+Number(point[k]<0)],dy=prefs.marks?-22:0;
    c.strokeText(label,x,y+dy);c.fillText(label,x,y+dy)
   }
  })
 }
 // The side a lesson wants turned.
 if(view?.side&&!move){
  const [axis,way]={R:[0,1],L:[0,-1],U:[1,1],D:[1,-1],F:[2,1],B:[2,-1]}[view.side];
  for(const {p,k} of hits)if(p[axis]*way>0){const pos=two?pocketSpot(p):p.slice(),r=two?.62:.4;if(!two)pos[k]*=.75;square(pos,k,r,false,'transparent','#142746',17);square(pos,k,r,false,'transparent','#ffdf47',9)}
 }
 // The gap a lesson is asking for.
 if(view?.ring&&!move)for(const {p,k} of hits)if(view.ring.includes(points.indexOf(p))){
  const pos=two?pocketSpot(p):p.slice(),g=two?1.5:1;if(!two)pos[k]*=.75;
  // Two that match are joined up in white and green, so it's seen as well as said.
  // The line keeps to the edge, so the colour shows. The top's own centre is left alone: its letter takes up most of it.
  if(view.match&&!view.meet){if(p[1]===2&&!p[0]&&!p[2])continue;square(pos,k,.36*g,false,'transparent','#ffffff',9);square(pos,k,.39*g,false,'transparent','#0a6f54',10);continue}
  c.setLineDash([14,9]);square(pos,k,.37*g,false,'transparent','#142746',7);c.setLineDash([])
 }
 return {eye,project,hits}
}
let cancelLesson=()=>{};
viewer.onclose=()=>{if(!viewer.open)cancelLesson()};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&viewer.open)$('lessonPlay')?.dataset.playing==='yes'&&$('lessonPlay').click()});
function teach(target,known,location=''){
 const frame=frames[target[4]],path=lessonPath(target,known||findPath(target));
 const states=[recolour(solved,frame)];
 for(const m of path)states.push(turn(states.at(-1),m));
 if(face(states.at(-1))!==target)throw Error('Wrong final face');
 playRoute({title:location||tr('Animated solution'),front:frame[4],top:frame[2],states,path,pace:'slow',end:'Matched!',
  aside:'<b>'+tr('Target face')+'</b>'+board(target),
  note:path.length?'Start solved. Follow the arrows. Whole cube rotations x, y and z cost zero moves.':'No moves needed. Hold the solved cube as shown.'})
}
// The moving cube, for mosaic solutions and for real cubes. `pace` is normal, slow or step. Step by step waits after every turn,
// so someone can copy it on the cube in their hands.
function playRoute({title,front,top,states,path,pace,aside='',note='',end,onDone}){
 cancelLesson();
 const faceName=c=>dot(colours.indexOf(c))+tr(hues[colours.indexOf(c)]);
 const ctrl=(id,label,icon,cls='')=>`<button id="${id}" class="${cls}" aria-label="${tr(label)}" title="${tr(label)}">${icon}</button>`;
 viewer.innerHTML=`<div class="lessonBar"><h2 id="lessonTitle">${title}</h2>${ctrl('lessonClose','Close','×')}</div>
 <div class="setup"></div>
 <div class="stage"><canvas width="512" height="512" aria-label="${tr('Your cube')}"></canvas><div class="aim">${aside}<strong id="lessonCount"></strong></div></div>
 ${moveStrip(official(path))}
 <div class="move" id="lessonMove" aria-live="polite"></div><p id="lessonDo"></p>
 ${path.length?`<div class="controls">${ctrl('lessonPrev','Previous turn','❮')}${ctrl('lessonPlay','Play','▶','primary')}${ctrl('lessonNext','Next turn','❯')}</div>
 <div class="paces" role="group" aria-label="${tr('Speed')}">${[['step','Step by step'],['slow','Slow'],['normal','Normal']].map(([k,l])=>`<button data-pace="${k}">${tr(l)}</button>`).join('')}</div>
 <div class="foot">${ctrl('lessonAgain','Again','↻ '+tr('Again'))}${ctrl('lessonReset','Restart','↺ '+tr('Restart'))}</div>`:''}
 <p id="lessonNote"></p>`;
 viewer.toggleAttribute('data-solve',end==='Solved!');if(likeHome())viewer.dataset.home=box.dataset.home||'solve';else delete viewer.dataset.home;
 const canvas=viewer.querySelector('canvas'),steps=[...viewer.querySelectorAll('.route span')];
 let at=0,t=0,snaps=0,playing=false,one=false,raf=0,last=0;
 const count=path.length,playBtn=$('lessonPlay');
 // Which way the cube is held now. Turning the whole cube changes it.
 const holding=()=>{
  const s=states[at],f=s?s[faceOrder[4][4]]:front,u=s?s[faceOrder[2][4]]:top;
  viewer.querySelector('.setup').innerHTML=pocketSize(states[0])?'<span>Keep the same side facing you, and the same side on top.</span>':`<span>${tr('Front face')} (F) ${faceName(f)}</span><span>${tr('Upper face')} (U) ${faceName(u)}</span>`
 };
 function describe(){
  holding();
  // Step by step, the turn that has just been shown stays named while the player copies it.
  const step=pace==='step',waiting=step&&!playing&&!t,shown=waiting?at-1:at,m=path[shown],finished=at===count&&!t;
  $('lessonCount').textContent=count?moveScore(path.slice(0,shown+1))+' / '+moveScore(path):'✓';
  const from=official(path.slice(0,Math.max(0,shown))).length,to=official(path.slice(0,shown+1)).length;
  steps.forEach((el,i)=>el.className=i<from?'past':i<to?'now':'');
  if(m){
   const k=sides.indexOf(m[0]),d=suffix.indexOf(m.slice(1));
   $('lessonMove').innerHTML=(k<0||pocketSize(states[shown])?'':dot(colours.indexOf(states[shown][faceOrder[k][4]])))+stepLabel(m)+' ('+official([m]).join(' ')+') <em>'+arrows[d]+'</em> '+direction(d)
  }else $('lessonMove').textContent=shown<0?'':'✓ '+tr(end);
  $('lessonDo').textContent=!step||!count?'':finished?'✓ '+tr(end):tr(at||playing?'Do the same on your cube, then tap Next turn.':'Hold your cube like this, then tap Next turn.');
  $('lessonNote').textContent=step&&count||!note?'':tr(note);
  if(!count)return;
  viewer.dataset.pace=pace;
  $('lessonPrev').disabled=at===0&&t===0&&!playing;
  $('lessonNext').disabled=at===count;
  $('lessonAgain').disabled=!at||playing;
  for(const b of viewer.querySelectorAll('[data-pace]'))b.setAttribute('aria-pressed',String(b.dataset.pace===pace));
  const label=tr(step?finished&&onDone?'Done':at===count&&!t?'Replay':'Next turn':playing?'Pause':at===count?'Replay':'Play');
  playBtn.textContent=step?label+(at===count&&!t?'':' ❯'):(playing?'Ⅱ ':at===count?'↻ ':'▶ ')+label;
  playBtn.setAttribute('aria-label',label);playBtn.title=label;
  playBtn.dataset.playing=playing?'yes':'no'
 }
 function paintFrame(){
  // While the player copies a turn, don't point at the next one.
  const m=pace==='step'&&!playing&&!t?undefined:path[at];
  renderCube(canvas,states[at],m,turnFraction(t,m?.endsWith('2')))
 }
 function stop(){cancelAnimationFrame(raf);playing=false;last=0}
 function animate(now){
  if(!playing||!viewer.open)return;
  if(last)t+=(now-last)/(path[at].endsWith('2')?(pace==='normal'?1900:3300):(pace==='normal'?970:1900));
  last=now;
  if(t>=snapTimes(path[at].endsWith('2'))[snaps]){
   snaps++;
   // Turning the whole cube over moves no layer, so it stays quiet.
   if(!'xyz'.includes(path[at][0]))feedback.click(pace!=='normal')
  }
  if(t>=1){
   t=0;snaps=0;at++;
   if(one||at===count)stop();
   describe()
  }
  paintFrame();
  if(playing)raf=requestAnimationFrame(animate)
 }
 function run(single){
  stop();if(at===count){at=0;t=0;snaps=0}
  one=single;playing=true;describe();paintFrame();raf=requestAnimationFrame(animate)
 }
 function jump(n){stop();at=n;t=0;snaps=0;describe();paintFrame()}
 cancelLesson=stop;
 const close=()=>{stop();viewer.close()};
 $('lessonClose').onclick=close;
 if(count){
  playBtn.onclick=()=>{
   if(pace!=='step'){if(playing){stop();describe()}else run(false);return}
   // Tapping during a turn finishes it, so nobody has to wait for the picture.
   if(playing||t>0)jump(at+1);else if(at===count&&onDone){close();onDone()}else if(at===count)jump(0);else run(true)
  };
  $('lessonAgain').onclick=()=>{if(at){jump(at-1);run(true)}};
  $('lessonNext').onclick=()=>{if(playing||t>0)jump(Math.min(at+1,count));else run(true)};
  // Step by step, the player's own cube is only ever behind the turn being shown, so going back from it just stops it.
  $('lessonPrev').onclick=()=>jump(pace==='step'&&(playing||t>0)?at:Math.max(0,at-1));
  $('lessonReset').onclick=()=>jump(0);
  for(const b of viewer.querySelectorAll('[data-pace]'))b.onclick=()=>{if(playing||t>0)jump(Math.min(at+1,count));pace=b.dataset.pace;describe();paintFrame()}
 }
 viewer.showModal();viewer.scrollTop=0;jump(0)
}
// My Cube. Its files are only fetched when someone opens it, and the solver's 30 MB of data once they choose something there.
// The page can be left part way. Whatever the player has typed is still there when they come back.
const solveHost=document.createElement('div');
solveHost.id='solveHost';solveHost.dataset.user='';
let solving;
const script=src=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=src;e.onload=ok;e.onerror=()=>{e.remove();no(Error(src))};document.head.append(e)});
const fetched=window.CubeCheck?{'cube-check.js':Promise.resolve()}:{};
const loadFiles=async(...files)=>{for(const f of files)await(fetched[f]||=script('./'+f).catch(e=>{delete fetched[f];throw e}))};
// Whether the cube page was opened from Learn, which only wants the colours.
var forLearn=false;
// What an update would lose if the page were reloaded now: a game that's open, or a cube that's being solved.
// One that's half typed is kept, unless the device is out of space.
window.updateLoses=()=>box.hidden||phase!=='front'?'game':solving?.busy()||window.CubeEnter?.unkept()?'cube':'';
function leaveSolver(){if(!solving)return;solving.leave();if(!solving.busy()){solving.close();solving=null}}
// The solver writes a cube as six faces of nine, U R F D L B, each letter naming a centre: white, blue, red, yellow, green, orange.
const solverInk={U:'W',R:'B',F:'R',D:'Y',L:'G',B:'O'};
// Home's drawings of the cubes and icons, for the pages that match it. Without them it's the game's own cubes and no icons.
let artwork;
const plainArt={cube(c,cube){if(cube.length!==36)renderCube(c,gameCube(cube))},plain(){},icon(){}};
// Saved 3×3s are written with red as the front, and the drawings have green there. So their pictures are turned round first, or every colour
// round the sides would be the wrong one.
const greenFront=cube=>{let s=readCube(cube);for(let n=0;n<4&&s[faceOrder[4][4]]!=='G';n++)s=turn(s,'y');return [...'URFDLB'].map(f=>faceOrder[sides.indexOf(f)].map(i=>gameLetter[s[i]]||'?').join('')).join('')};
// Their own quickest solve, for Race: what made it, the turns they made and when, and a way to keep a time for it. Null until there's one whose turns are known.
const raceBest=async puzzle=>{
 await loadFiles('replay.js');if(!window.SolveLog||!window.SolveReplay)return null;
 const rules=gameRules[puzzle]||await gameLoad(puzzle),top=await SolveReplay.quickest({rules,log:SolveLog,puzzle});if(!top)return null;
 const {r,ms,film}=top,scramble=r.scramble.split(' '),name=r.positionId?ScrambleNames.saved(puzzle,r.positionId):'';
 return {scramble,ms,film,rules,draw:(canvas,cube,move,part=0,view={yaw:.54,pitch:.42})=>puzzle==='pyraminx'?pyraPaint(canvas,cube,move,part,view):renderCube(canvas,gameCube(cube),move,part,{...view,opening:true}),
  title(){const p=document.createElement('p'),c=document.createElement('canvas'),s=document.createElement('span');p.className='whose';s.textContent=name;c.setAttribute('aria-hidden','true');if(name){p.append(c,s);homeArt().then(a=>a?.tile(c,puzzle,r.positionId)).catch(console.error)}return p},
  keep(time){
   try{
    if(puzzle!=='3x3')return !!gameKeeper(puzzle,null,()=>null).keepTime?.({path:scramble,ms:time});
    const {start,back}=gameShelf(scramble,[]);return !!window.CubeLibrary.keepReal({cube:solverCube(start),best:back,ms:time,auto:true})
   }catch(e){console.error(e);return false}
  }}
};
const shelfArt=art=>({...art,cube:(c,cube)=>art.cube(c,cube.length===54?greenFront(cube):cube)});
const homeArt=()=>Promise.race([artwork??=import('./cube-art.mjs').then(m=>({tile:(c,puzzle,cube)=>nameTile(ScrambleNames.savedPicture(puzzle,cube),c,72),cube:m.drawCube,plain:m.plain,icon:(c,key,puzzle)=>{const p=m.icon(key,puzzle);if(!p)return;const k=puzzle==='pyraminx'?1.08:1,x=c.width*(1-k)/2,y=c.height*(1-k)/2;c.getContext('2d').drawImage(p,x,y,c.width*k,c.height*k)}})).catch(()=>plainArt),new Promise(r=>setTimeout(r,3000,plainArt))]);
const readCube=cube=>{const state=Array(54);[...'URFDLB'].forEach((f,k)=>faceOrder[sides.indexOf(f)].forEach((at,i)=>{state[at]=solverInk[cube[9*k+i]]}));return state};
// `as` is a page of it to open: {open} for a saved cube, or what enter.js's page is for. cubePage chooses for itself, and says so with {later}.
// {same} is for drawing it again, in another language perhaps, with whatever was there.
async function openSolver(as={purpose:'solve',puzzle:'3x3'}){
 const teaching=as.purpose==='teach',small=as.puzzle!=='3x3',begin=()=>{if(as.same&&solving.same())return;if(as.open)solving.open(as.open);else if(as.purpose)solving.enter(as)};
 forLearn=teaching;openHub(11,'myCube');
 draw('My Cube',pageHead(teaching?small?'My own 2×2':'My own cube':'My Cube',teaching?'I’ll help you solve it':'Solve a real cube')+'<i id="solveSpot"></i></div>');
 box.querySelector('#solveSpot').replaceWith(solveHost);
 if(solving)return begin();
 solveHost.replaceChildren();
 let art;try{[art]=await Promise.all([homeArt(),loadFiles('cube-check.js','solver/complete.js','shortest.js','enter.js','solve.js')])}
 catch{if(!solving)solveHost.textContent='This needs a connection the first time.';return}
 if(solving||phase!=='myCube')return;
 const read=readCube;
 solving=CubeSolve.mount(solveHost,{
  // Whichever puzzle they choose here is the one Home shows when they're back.
  shape:puzzle=>{try{localStorage.setItem('csp.home.v1.selected',puzzle)}catch{}},
  // My Scrambles has a look of its own, all white. Race has Race's colour.
  onView:view=>{if(phase!=='myCube')return;if(['shelf','enter','times','stats'].includes(view))delete box.dataset.home;else box.dataset.home=view==='race'?'race':'solve'},
  load:loadFiles,language:locale,
  // Once a grown-up has turned sharing on. `done` is told if it was copied instead, or can't be, so that the page can show the words.
  sending:{get on(){return permitted()},send:({name,...mix},done)=>protect(async()=>{
   // Its name goes under the first line. Every phone works out the same one.
   const [first,...rest]=ScrambleShare.message({...mix,language:locale(),base:new URL('./',location.href).href}).split('\n'),text=[first,name,...rest].join('\n');
   if(navigator.share)try{await navigator.share({text});return}catch(e){if(e.name==='AbortError')return}
   try{await navigator.clipboard.writeText(text);done('copied',text)}catch{done('',text)}
  })},
  race:{paint:(canvas,cube,move,progress,view)=>renderCube(canvas,read(cube),move,progress,{...view,opening:true}),click:()=>feedback.click(),best:()=>raceBest('3x3'),screen:duel=>openGame('race',{puzzle:'3x3',duel,back:()=>cubePage('race',false)})},
  colours:Object.fromEntries(Object.entries(solverInk).map(([k,c])=>[k,paint[colours.indexOf(c)]])),
  // For watching a solve again: how the puzzle turns, and one frame of it.
  replay:{rules:async puzzle=>gameRules[puzzle]||gameLoad(puzzle),draw:(puzzle,canvas,cube,move,part,view)=>puzzle==='pyraminx'?pyraPaint(canvas,cube,move,part,view):renderCube(canvas,gameCube(cube),move,part,{...view,opening:true})},
  sure:confirmAction,art:shelfArt(art),home:()=>openPage(homeScreen),more:()=>$('options').click(),games:()=>recordHub(),solveOne:puzzle=>openGame('solveACube',{puzzle}),
  two:{paint:(canvas,cube)=>renderCube(canvas,readPocket(cube)),
   play:({cube,moves,title,done})=>{const states=[readPocket(cube)];for(const m of moves)states.push(turn(states.at(-1),m));playRoute({title,states,path:moves,pace:'step',end:'Solved!',onDone:done})},
   teach:cube=>{if(cube)mineStart(cube,'2x2');openPage(learnMine)}},
  ...window.PyraminxSaved?{pyra:{shelf:pyraShelf,
   solved:cube=>openGame('pyraminx',{puzzle:'pyraminx',cube,typed:true,back:()=>enterPage({purpose:'solve',puzzle:'pyraminx'})}),
   solve:e=>openGame('pyraminx',{puzzle:'pyraminx',cube:e.cube,back:()=>cubePage('saved','pyraminx',undefined,e.id)}),teach:e=>openGame('pyraminx',{puzzle:'pyraminx',cube:e.cube,learn:true}),
   // One that's half typed has always been kept with the Pyraminx's own save, and so has one that's being solved on screen.
   draft:{get:()=>getItem(gameKey('pyraminx','pyraminx'),null)?.draft,set(draft){const key=gameKey('pyraminx','pyraminx'),had=getItem(key,null);return !(draft||had)||putItem(key,{game:null,...had,version:1,draft:draft||'?'.repeat(36),at:0})}},
   mixed:()=>getItem(gameKey('pyraminx','pyraminx'),null)?.game&&(()=>openGame('pyraminx',{puzzle:'pyraminx',back:()=>enterPage({purpose:'solve',puzzle:'pyraminx'})}))}}:{},
  // Its Competition result, which Full Solve keeps, and a way to be rid of it.
  competition:{of:e=>SolveACube.result(localStorage,gameKey('solveACube',e.kind),e.cube),forget:e=>SolveACube.forget(localStorage,gameKey('solveACube',e.kind),e.cube)},
  // One from a real competition. `compete` is its one go, and otherwise it's practice.
  speed:(e,way,compete)=>solveSaved({...e,official:true,compete},e.scramble.split(' '),way),
  // Those begun in Full Solve and not finished, and one that's been deleted, which isn't there either.
  left:kind=>SolveACube.left(getItem(gameKey('solveACube',kind),null),kind),removed:e=>SolveACube.drop(localStorage,gameKey('solveACube',e.kind),e.kind||'3x3',e.cube),
  // A solution they've typed in, for the coach.
  coached:(puzzle,path,turns)=>{if(puzzle==='3x3')try{coachSaw(path,turns)}catch(e){console.error(e)}},
  fullSolve:(e,path)=>solveSaved(e,path,'ask'),raceSaved:(e,path)=>solveSaved(e,path,'race'),
  teach:cube=>{if(cube)mineStart(cube);openPage(learnMine)},taught:cube=>{const m=mineOf('3x3');return !!m?.led&&m.cube===cube},
  play:({cube,moves,title,done})=>{const states=[read(cube)];for(const m of moves)states.push(turn(states.at(-1),m));
   playRoute({title,front:states[0][faceOrder[4][4]],top:states[0][faceOrder[2][4]],states,path:moves,pace:'step',end:'Solved!',onDone:done})}
 });
 begin()
}
// The mosaic that goes with a name, from the 36-cube pictures. It's small wherever it is, so it has no lines.
const nameTile=(id,c=document.createElement('canvas'),size=180)=>{
 const art=artFor(18)[id],g=c.getContext('2d');c.width=c.height=size;if(art)for(let i=0;i<324;i++){g.fillStyle=col[art[i]];g.fillRect(i%18*size/18,Math.floor(i/18)*size/18,size/18,size/18)}return c};
// Whether there's anything of theirs with one that saved itself, apart from a Competition go. `left` is SolveACube.left.
const holdsWork=(puzzle,e,left)=>!e.auto||!!e.fav||!!e.attempts?.length||!!e.real?.length||!!e.mine||!!e.part||!!e.search||e.searchMs>0||left.has(ScrambleNames.id(puzzle,e.cube));
// The game saves every Full Solve by itself. Of those that were never finished only the ones that can still be carried on with stay, and the ten newest Competition
// goes that were given up. Nothing with a heart, a time, a solution or a search is ever let go, nor anything they saved themselves. `spare` is the one just begun.
function clearOut(puzzle,spare){
 const comp=getItem(gameKey('solveACube',puzzle),null),left=SolveACube.left(comp,puzzle),L=window.CubeLibrary,shelf=puzzle==='3x3'?null:gameShelves[puzzle]||pyraShelf(),goes=e=>Object.values(comp?.comp?.own?.[e.cube]||{});
 const loose=(shelf||L).list().filter(e=>e.id!==spare&&!holdsWork(puzzle,e,left)&&!goes(e).some(v=>v.ms));
 const given=loose.filter(e=>goes(e).length).sort((a,b)=>b.date-a.date).slice(0,10);for(const e of loose)if(!given.includes(e))(shelf||L).remove(e.id)
}
// Whether one can go from My Scrambles once the result just put with it has been taken away again. A Competition go from before is enough to keep it, except
// for a championship's, which is kept with the championship.
const canGo=(puzzle,e,own)=>!!e&&!holdsWork(puzzle,e,SolveACube.left(getItem(gameKey('solveACube',puzzle),null),puzzle))&&(!!own?.official||!SolveACube.result(localStorage,gameKey('solveACube',puzzle),e.cube));
// What the new Home may ask the game for (#54). Home draws the tiles. The game says which of them work, and opens them.
// `puzzle` is '3x3' or '2x2'. `can` answers undefined for a tile it has never heard of, so a slip in Home's list is noticed.
const cubePage=async(name,small,cube,open)=>{let ready;openPage(()=>{ready=openSolver({later:true})});await ready;if(phase==='myCube')await solving?.go(name,small,fromHome(cube,small),open)};
// The page for putting a puzzle in, from a page that isn't the solver's.
const enterPage=as=>openPage(()=>openSolver(as));
// The saved Pyraminxes, for My Scrambles and for the games.
const pyraShelf=()=>pyraShelf.a??=window.PyraminxSaved?.shelf(localStorage);
// A saved cube in Full Solve, and back to it afterwards. `way` is 'screen', 'real' for the timer, or 'ask' to choose on a page of its own.
// A Pyraminx put in by hand may be held so that other colours face them. Then it starts from a solved one held the same way, so it's really theirs on screen.
// One in My Scrambles by what it's known by there. After a backup the same puzzle may be known by something else.
const savedOne=(puzzle,id,cube)=>{try{if(puzzle==='3x3'){const L=window.CubeLibrary;return L.get(id)||cube&&L.list().find(e=>e.cube===cube)||null}
 // The 2×2s' own file may not be here yet, and each is a save by itself.
 if(puzzle==='2x2'&&!gameShelves[puzzle])return Object.keys(localStorage).filter(k=>k.startsWith('cubeQuest.scrambles.2x2.v1.')).map(k=>getItem(k,null)).find(e=>e?.cube===cube)||null;
 const list=(gameShelves[puzzle]||pyraShelf()).list();return list.find(e=>e.id===id)||cube&&list.find(e=>e.cube===cube)||null}catch(e){console.error(e);return null}};
const least=list=>{const ms=(list||[]).map(r=>r.ms).filter(n=>n>0);return ms.length?Math.min(...ms):0};
const solveSaved=(e,path,way,leave)=>{const puzzle=e.kind||'3x3';openGame(way==='race'?'race':'solveACube',{puzzle,own:{path,way,name:e.name,key:e.cube,entry:e.id,...e.part?{part:{ms:e.part.ms,at:e.part.at,timed:e.part.ms>0,helped:e.part.helped,turns:e.part.turns.map(m=>({turns:[puzzle==='3x3'?greenMove(m):m],cost:1}))}}:{},fewest:e.fewest||0,screen:least(e.attempts?.filter(a=>!a.helped)),known:Math.min(...[e.best?.entered,e.mine?.turns,e.moves].filter(Array.isArray).map(l=>l.length)),...leave?{here:true}:{},...e.official?{official:true,compete:!!e.compete,...puzzle==='3x3'?{}:{cube:e.cube}}:puzzle==='3x3'?e.builtIn?{}:{shelf:e.id}:{id:e.id,cube:e.cube},...puzzle==='pyraminx'&&!e.official?{hold:e.hold,base:PyraminxSaved.replay(e.cube,PyraminxSaved.undo(path))}:{},best:least(e.real?.filter(r=>!r.helped)),leave:leave||(()=>cubePage('saved',puzzle,undefined,e.id))}})};
// A new player meets the parrot first. Finishing builds the rocket. Skipping goes on to the page.
const openMosaics=()=>{if(getItem('cubeQuest.firstMosaic.v1',null)===0){closeFace();if(firstMosaic())return}openPage(mosaicPage)};
// Race's and Par Five's 3×3 pages are in this file or solve.js, and the other puzzles' are a game of their own.
const alsoGame=(id,cube)=>Object.defineProperties({'3x3':cube},Object.fromEntries(['2x2','pyraminx'].map(puzzle=>[puzzle,{get:()=>games3.has(id)&&(()=>openGame(id,{puzzle}))}])));
const homeOpens={
 solve:{'3x3':cube=>cubePage('solve',false,cube),'2x2':cube=>cubePage('solve',true,cube),get pyraminx(){return games3.has('pyraminx')&&(cube=>cube?openGame('pyraminx',{puzzle:'pyraminx',cube,typed:true,back:()=>enterPage({purpose:'solve',puzzle:'pyraminx'})}):enterPage({purpose:'solve',puzzle:'pyraminx'}))}},
 race:alsoGame('race',()=>cubePage('race',false)),
 learn:{'3x3':()=>openPage(learnPage),'2x2':()=>{mineUse('2x2');openPage(learnMine)},get pyraminx(){return games3.has('pyraminx')&&(()=>openGame('pyraminx',{puzzle:'pyraminx',learn:true}))}},
 rateMe:alsoGame('rateMe',()=>openPage(learnRate)),
 parFiveScramble:alsoGame('parFiveScramble',()=>parOpen('parFiveScramble')),parFiveSolve:alsoGame('parFiveSolve',()=>parOpen('parFiveSolve')),
 mosaics:Object.defineProperties({'3x3':openMosaics},Object.fromEntries(['2x2','pyraminx'].map(puzzle=>[puzzle,{get:()=>games3.has('mosaics')&&gamePuzzles('mosaics').includes(puzzle)&&(()=>openGame('mosaics',{puzzle}))}]))),
 // Straight to an empty picture with a colour already picked, or back to the one they were drawing.
 draw:Object.defineProperties({'3x3':()=>{boardUp='home';fromMosaics('drawOwn')}},Object.fromEntries(['2x2','pyraminx'].map(puzzle=>[puzzle,{get:()=>games3.has('draw')&&gamePuzzles('draw').includes(puzzle)&&(()=>openGame('draw',{puzzle}))}]))),oneFace:alsoGame('oneFace',()=>openPage(facePage)),
 myScrambles:{'3x3':()=>cubePage('saved',false),'2x2':()=>cubePage('saved',true),pyraminx:()=>cubePage('saved','pyraminx')},
 myArt:{any:()=>{boardUp='home';fromMosaics('myDesigns',true)}},myStats:{'3x3':()=>cubePage('stats',false),'2x2':()=>cubePage('stats',true),pyraminx:()=>cubePage('stats','pyraminx')},settings:{any:()=>$('options').click()},about:{any:()=>$('about').showModal()},
 moveMaster:{'3x3':()=>cubePage('master',false)},myTimes:{'3x3':()=>cubePage('times',false),'2x2':()=>cubePage('times',true),pyraminx:()=>cubePage('times','pyraminx')},
 // Not built yet, or not something the game has a page for.
 language:{},dailyScramble:{},dailySolve:{},dailyMosaic:{},newFaces:{},matchTheCube:{},
 // A game in a file of its own is there as soon as its file has loaded.
 cubeSlider:Object.defineProperties({},Object.fromEntries(['3x3','2x2','pyraminx'].map(puzzle=>[puzzle,{get:()=>{const id=puzzle==='pyraminx'?'triangleSlider':'cubeSlider';return games3.has(id)&&gamePuzzles(id).includes(puzzle)&&(()=>openGame(id,{puzzle}))}}]))),
 ...Object.fromEntries(['plotTwist','solveACube','chameleon','memoryCube','blindfolded','blindSpots','unfolded'].map(id=>[id,Object.defineProperties({},Object.fromEntries(['3x3','2x2','pyraminx'].map(puzzle=>[puzzle,{get:()=>games3.has(id)&&gamePuzzles(id).includes(puzzle)&&(()=>openGame(id,{puzzle}))}])))]))
};
const homeOpen=(id,puzzle)=>Object.hasOwn(homeOpens,id)?homeOpens[id][puzzle]||homeOpens[id].any||null:undefined;
// Home's puzzles are held with yellow on top and green in front, and each letter is a side of that: U yellow, R orange, F green, D white,
// L red, B blue. The solver holds a 3×3 with white on top and red in front, and a 2×2 with white on top and green in front. A 2×2 has no
// centres to go by, so it borrows a 3×3's. Anything that isn't a cube that could be real is left out, and the page opens empty.
const fromHome=(cube,small)=>{
 const F=[...'URFDLB'];if(!cube||!(small?/^[URFDLB]{24}$/:/^[URFDLB]{54}$/).test(cube))return;
 const whole=small?F.map((f,k)=>cube[4*k]+f+cube[4*k+1]+f.repeat(3)+cube[4*k+2]+f+cube[4*k+3]).join(''):cube;
 const at=f=>F.find((_,k)=>whole[9*k+4]===f);if(F.some(f=>!at(f)))return;
 const turned=CubeSolve.held(whole,small?{U:at('D'),F:at('F')}:{U:at('D'),F:at('L')});
 return small?F.map((_,k)=>[0,2,6,8].map(i=>turned[9*k+i]).join('')).join(''):CubeComplete.fits(turned).count===1?turned:undefined
};
// A few words for a tile on Home about how far the player has got, or nothing. It only reads what the game has already saved.
const homeNotes={
 learn:puzzle=>{
  if(puzzle==='pyraminx')return getItem(gameKey('pyraminx'),null)?.lesson?tr('Carry on'):'';
  const small=puzzle==='2x2',k=small?mineOf('2x2')?.skill:learnNextUp();
  if(!k)return small?'':learnLine();
  return tr(small||learnState(k).step?'Carry on':'Next lesson')+': '+tr(learnTalk[k].title)
 },
 parFiveScramble:puzzle=>parNote('parFiveScramble',puzzle),
 parFiveSolve:puzzle=>parNote('parFiveSolve',puzzle),
 solveACube:puzzle=>SolveACube.note(getItem(gameKey('solveACube',puzzle),null),puzzle,{'zh-Hans':'zh'}[locale()]||locale(),own=>!!savedOne(puzzle,own.id,own.key)),
 mosaics:puzzle=>{if(puzzle==='pyraminx')return CubeMosaicPyraminx.note(getItem(gameKey('mosaics','pyraminx'),null));if(puzzle==='2x2')return CubeMosaicTwo.note(getItem(gameKey('mosaics','2x2'),null));const now=buildNow();return now.done&&now.done<now.count?now.done+' / '+now.count:''},
 oneFace:puzzle=>{if(puzzle!=='3x3')return window.CubeOneFace?.note(getItem(gameKey('oneFace',puzzle),null),puzzle)||'';const n=Object.keys(data.records).length;return n?n+' / '+bank.length:''},
 myScrambles:puzzle=>{const n=puzzle==='2x2'?pocketRows().length:puzzle==='pyraminx'?pyraShelf()?.list().length||0:(window.CubeLibrary?.backup()?.entries||[]).filter(e=>!e.id.startsWith('record-')).length;return n?tr('Saved')+': '+n:''},
 moveMaster:()=>{const all=(window.CubeLibrary?.backup()?.entries||[]).filter(e=>!e.id.startsWith('record-')&&e.best&&(!e.auto||e.fav||e.excluded>=0));return all.length?'✓ '+all.filter(e=>!e.untested&&e.excluded===e.best.entered.length-1).length+' / '+all.length:''},
 myStats:()=>{const n=playDays();return n?'🔥 '+n+' '+tr(n===1?'day':'days')+' · '+puzzleNames[streakPuzzle()]:''}
};
// Both Par Fives for the bar at the bottom of Home: which of today's five are done, the days in a row, and whether they've ever played one.
const homeToday=puzzle=>{
 return {days:playDays(),marks:Object.fromEntries(['parFiveScramble','parFiveSolve'].map(id=>[id,parToday(id,puzzle)])),played:parDays().size>0||Object.values(data.daily||{}).some(v=>v?.some?.(Boolean))||Object.keys(data.solves||{}).length>0}
};
// Which of today's five are done. On the day the 3×3 moved to the same game as the others, the ones done before it did still count.
const parToday=(id,puzzle)=>{const now=parResults(id,puzzle)[today()],old=puzzle==='3x3'&&id==='parFiveScramble'?timesFor(today()):[];return Array.from({length:5},(_,k)=>!!(now?.[k]?.m||old[k]))};
const parNote=(id,puzzle)=>outOfFive(parToday(id,puzzle).filter(Boolean).length);
const outOfFive=n=>n===5?'✓ 5 / 5':tr('Today')+': '+n+' / 5';
const homeCan=(id,puzzle)=>{const f=homeOpen(id,puzzle);return f===undefined?undefined:!!f};
// A 2×2 or Pyraminx drawing in My Art is opened on that puzzle's own page.
const artOf=puzzle=>games3.has('draw')&&(puzzle==='pyraminx'?window.CubeDrawPyraminx:window.CubeDrawTwo);let pyraFaces=null;
window.twoDrawings=Object.freeze({
 list:()=>['2x2','pyraminx'].flatMap(puzzle=>artOf(puzzle)?artOf(puzzle).saved({'zh-Hans':'zh'}[locale()]||locale()):[]),
 open({id,puzzle}){const up=boardUp;artOf(puzzle).start(id);hubList=false;openPage(()=>openGame('draw',{puzzle,back:up==='home'?undefined:()=>{boardUp=up;boardBack()}}))},
 async draw(canvas,e){
  const inks=Object.fromEntries([...colours].map((c,i)=>[c,paint[i]]));if(e.puzzle!=='pyraminx')return window.CubeMosaicTwo.draw(canvas,e.px,e.n,null,inks);
  try{pyraFaces??=await window.CubeMosaicPyraminx.faces();window.CubeMosaicPyraminx.draw(canvas,e.px,pyraFaces.boards[e.n],null,inks)}catch(error){console.error(error)}
 }
});
window.cubeHost=Object.freeze({
 puzzles:()=>['3x3','2x2','pyraminx'],
 can:homeCan,
 // `cube` is the position left on Home, or nothing if it's untouched.
 go:async(id,{puzzle='3x3',cube}={})=>{const f=homeOpen(id,puzzle);if(!f||phase!=='front'||box.hidden)return false;await f(cube);return true},
 note:(id,puzzle)=>homeCan(id,puzzle)&&Object.hasOwn(homeNotes,id)?homeNotes[id](puzzle):'',
 today:homeToday,cheer:()=>feedback.hit('finish'),
 night:()=>!!prefs.night,text:words=>tr(words),language:locale,updateReady:()=>!$('updateNow').hidden
});
// The home screen: Scramble starts solved, Solve starts mixed up.
// Its two cubes play the same five turns at the same time, one forwards and one backwards, so each click is a turn on both.
const demoTurns=['R','U',"F'",'L','D'];
let duet=0;
function bothCubes(run=true){
 const pair=()=>box.querySelectorAll('.versus canvas');
 // A redraw, for a new language say, picks up where the cubes had got to.
 if(!pair().length||!run&&duet)return;
 cancelAnimationFrame(duet);duet=0;
 const states=[solved];for(const m of demoTurns)states.push(turn(states.at(-1),m));
 const end=demoTurns.length,ms=900;
 // Even at both ends, so a turn run backwards lands at the same moment as the one running forwards.
 const ease=t=>{const p=Math.min(1,Math.max(0,(t-.17)/.66));return p*p*(3-2*p)};
 const paintAt=(canvas,x)=>{const k=Math.min(end-1,Math.floor(x));if(x>=end)renderCube(canvas,states[end]);else renderCube(canvas,states[k],x>k?demoTurns[k]:undefined,ease(x-k))};
 const show=x=>{const [mix,fix]=pair();if(fix){paintAt(mix,x);paintAt(fix,end-x)}return !!fix&&!box.hidden};
 if(!run||calm())return show(end);
 feedback.wake();show(0);
 let begin=0,clicks=0;
 const tick=now=>{
  begin||=now+350;
  const x=document.hidden||box.hidden?end:Math.min(end,Math.max(0,(now-begin)/ms));
  if(x<end&&x>=clicks+.78){clicks++;feedback.click()}
  duet=show(x)&&x<end?requestAnimationFrame(tick):0
 };
 duet=requestAnimationFrame(tick)
}
const solvesHelp='Each cube is 1 to 5 moves from solved. Use as many as you like, but the fewest earns a crown. A half turn counts as one. There’s no clock, and Undo counts as a move.';
const solvesFor=day=>data.solves?.[day]||Array(5).fill(null);
const nextSolve=()=>solvesFor(today()).findIndex(v=>!v);
const crowned=(v,i)=>!!v&&!v.h&&v.m===i+1;
// Par Five on the other puzzles has results of its own, in games/par-five.js. Any of them keeps the streak going, and a day still counts once.
// The 3×3's was a game of its own until it joined them. What was done in its Par Five Solve is the same thing, so it's shown with the rest. Its Par Five Scramble
// was one face against the clock, so those stay as they were, on a page of their own in My records. Nothing of either is changed or thrown away.
// Its older results, the way the shared game has them, so that one rule says which is better. With a day it's that day's alone, and any help there was with it makes it practice.
const parOld=day=>({version:1,run:null,days:Object.fromEntries((day===undefined?Object.keys(data.solves||{}):[day]).map(d=>[d,solvesFor(d).map((v,i)=>{
 const help=helpUsed(d,i),one={...v&&v.h<2?{m:v.m,...v.h?{h:1}:{}}:{},...help===2||day!==undefined&&help?{seen:true}:{}};return Object.keys(one).length?one:null})]))});
const parResults=(id,puzzle)=>{
 const P=window.CubeParFive,now=getItem(gameKey(id,puzzle),null);if(!P)return {};
 return P.results(puzzle==='3x3'&&id==='parFiveSolve'?P.join(now,parOld(),puzzle):now,puzzle)
};
const parEach=f=>window.CubeParFive?CubeParFive.puzzles.flatMap(p=>CubeParFive.modes.map(id=>f(id,p))):[];
const parDays=()=>new Set(parEach((id,p)=>Object.entries(parResults(id,p)).filter(([,row])=>CubeParFive.counts(row)).map(([d])=>+d)).flat());
// The puzzle they last played Par Five on, shown beside the streak. Before this was kept, it can only have been the 3×3.
const streakKey='cubeQuest.streak.v1',streakClean=v=>v?.version===1&&['3x3','2x2','pyraminx'].includes(v.puzzle)&&Number.isSafeInteger(v.at)&&v.at>0?{version:1,puzzle:v.puzzle,at:v.at}:null;
const streakPuzzle=puzzle=>{if(puzzle)putItem(streakKey,{version:1,puzzle,at:Date.now()});return streakClean(getItem(streakKey,null))?.puzzle||'3x3'};
const puzzleNames={'3x3':'3×3','2x2':'2×2',pyraminx:'Pyraminx'};
const lastPlayed=()=>{const p=streakPuzzle(),cube=p==='3x3'?window.CubeCheck?.solved:p==='2x2'?[...'URFDLB'].map(f=>f.repeat(4)).join(''):window.PyraminxSaved?.solved;return cube?'<canvas class="lastPuzzle" width="88" height="88" data-cube="'+cube+'" data-view="brand" role="img" aria-label="'+puzzleNames[p]+'"></canvas>':''};
// Days in a row with a level finished in Par Five Scramble or a cube solved in Par Five Solve, on any puzzle. Yesterday's run stands until today is over.
function playDays(day=today()){
 const others=parDays(),played=d=>others.has(d)||timesFor(d).some(Boolean)||solvesFor(d).some(v=>v&&v.h<2);
 let d=played(day)?day:day-1,n=0;while(played(d-n))n++;return n
}
// Which games on Home have been opened, so the others can say New. Nobody should play one game and never hear of the rest.
const triedKey='cubeQuest.tried.v1',games=['dailyFive','faces','mosaics','solves','learn','realCube'];
const tried=(()=>{
 const saved=getItem(triedKey,null);
 if(Array.isArray(saved?.games))return {games:saved.games.filter(g=>games.includes(g)),home:saved.home===true};
 // Anyone who played before this was kept has long known the first three.
 if(typeof newMosaicPlayer==='undefined'||newMosaicPlayer)return {games:[],home:false};
 return {games:['dailyFive','faces','mosaics',...(Object.keys(data.learn||{}).length?['learn']:[]),...(Object.keys(data.solves||{}).length?['solves']:[])],home:true}
})();
function tryGame(g){if(!tried.games.includes(g)){tried.games.push(g);putItem(triedKey,tried)}}
const isNew=g=>tried.games.length>0&&games.includes(g)&&!tried.games.includes(g);
// The new Home (#54) is ChatGPT's, and loads on its own. Until it has, the page is left blank for a moment. If it can't, on an
// older phone say, the Home below is shown instead, so there is always a way in.
var newHome=null,homeCode;
const homeStyles=fetch('./home-dynamic/mount.css').then(r=>{if(!r.ok)throw Error('No styles');return r.text()});
const homeReady=Promise.all([import('./home-dynamic/mount.mjs'),homeStyles]).then(([m,styles])=>({mount:(...a)=>m.CubeHome.mount(...a,{styles})}));
// After four seconds the Home below is shown, so nobody's left with a blank page. If the new one then arrives, it takes over.
const homeIs=code=>{homeCode=code;if(!box.hidden&&phase==='front')homeScreen()};
const homeWait=setTimeout(()=>homeIs(null),4000);
homeReady.then(homeIs,()=>{if(homeCode!==null)homeIs(null)}).finally(()=>clearTimeout(homeWait));
function closeHome(){try{newHome?.close()}catch(e){console.error(e)}newHome=null}
function showHome(){
 if(newHome)try{newHome.redraw();return true}catch(e){console.error(e);closeHome();homeCode=null}
 if(homeCode===null)return false;
 draw('Home','<h2 id="soloHeading" class="unseen">Cube Solve Play</h2><div class="newHome"'+(prefs.night?' data-dark':'')+'></div>');
 if(!homeCode)return true;
 try{const host=box.querySelector('.newHome');newHome=homeCode.mount(host,cubeHost);host.removeAttribute('data-dark');return true}catch(e){console.error(e);homeCode=null;return false}
}
// Night mode is only Home's so far. The phone's own bar at the top goes dark with it.
const nightBar=()=>{const m=document.querySelector('meta[name=theme-color]');m.dataset.day||=m.content;m.content=prefs.night?newHome&&!box.hidden&&phase==='front'?'#202b3b':'#14171d':m.dataset.day};
$('night').addEventListener('click',()=>{if(newHome&&!box.hidden&&phase==='front')showHome();nightBar()});
new MutationObserver(nightBar).observe(box,{attributes:true,attributeFilter:['hidden','data-phase']});
// The dot that says a new version is ready.
new MutationObserver(()=>{if(newHome&&!box.hidden&&phase==='front'&&!showHome())homeScreen(false)}).observe($('updateNow'),{attributes:true,attributeFilter:['hidden']});
function homeScreen(run=true){
 if(tried.games.length&&!tried.home){tried.home=true;putItem(triedKey,tried)}
 clearInterval(tick);syncOfficial();syncSolves();
 practice=false;practiceTimer=false;runToken='';result=null;phase='front';mode=6;dayKey=today();dailyDate=dateOf(dayKey);
 if(showHome())return;
 const five=timesFor(dayKey).filter(Boolean).length,cubes=solvesFor(dayKey).filter(v=>v&&v.h<2).length,days=playDays(),now=buildNow();
 // The headings say Scramble and Solve, so the buttons needn't.
 const key=(id,name,line,cls='',full='')=>button(id,(isNew(id)?'<em>'+tr('New')+'</em>':'')+'<span>'+(cls?'▶ ':'')+tr(name)+'</span><small>'+line+'</small>',cls,full?'aria-label="'+tr(full)+' '+line.replace(/<[^>]*>/g,'')+(isNew(id)?' · '+tr('New'):'')+'"':'');
 const five5=n=>(n===5?'✓ ':'')+n+' / 5';
 const side=(kind,name,line,keys)=>'<section class="half '+kind+'"><h2'+(kind==='mix'?' id="soloHeading"':'')+'>'+tr(name)+'</h2><div class="spin"><canvas width="400" height="400" data-play role="button" tabindex="0" aria-label="'+tr('Watch both cubes again')+'"></canvas><i aria-hidden="true">↻</i></div><p>'+tr(line)+'</p>'+keys+'</section>';
 draw('Home','<div class="versus">'+
  side('mix','Scramble','Turn a solved cube into a pattern.',key('dailyFive','Daily',five5(five),'lead','Par Five Scramble')+key('faces','One Face',Object.keys(data.records).length+' / '+bank.length)+key('mosaics','Mosaic',now.done&&now.done<now.count?now.done+' / '+now.count:tr('Pictures to build')))+
  side('fix','Solve','Put a mixed-up cube right.',key('solves','Daily',five5(cubes),'lead','Par Five Solve')+key('learn','Learn',learnLine())+key('realCube','My Cube',tr(solving?.busy()||window.CubeEnter?.busy()?'Carry on':'Scan, solve or race'))+(anySaved()?key('savedCubes','My Scrambles',''):''))+
  '<span class="vs" aria-hidden="true">VS</span></div>'+
  statsBar(days,tr('My records')));
 for(const c of box.querySelectorAll('.versus canvas')){
  c.onclick=()=>bothCubes();
  c.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();bothCubes()}}
 }
 bothCubes(run)
}
const pageHead=(title,line)=>'<div class="questIntro hubPage"><h2 id="soloHeading">'+tr(title)+'</h2><time>'+tr(line)+'</time>';
const pageHelp=()=>button('soloGuide',uiIcon('help')+tr('How to play'),'dailyGuide');
function openHub(kind,name){
 clearInterval(tick);practice=false;practiceTimer=false;runToken='';result=null;faceRun=false;phase=name;mode=kind
}
// One Face: the patterns in their five levels. It used to be the small "1" button above a picture.
let faceRun=false;
const nextFace=()=>levels.flatMap((_,k)=>challengeIds(k)).find(i=>!data.records[i])??-1;
function facePage(){
 openHub(8,'faces');syncRecords();
 const next=nextFace();
 draw('One Face',pageHead('One Face','Turn a cube to match the pattern.')+
  (next<0?'':button('playFace','<span class="hubText"><b>▶ '+tr('Play next')+'</b><small>'+challengeLabel(next)+'</small></span>'+board(bank[next][0]),'action questStart hubLead'))+
  '<div class="hubList">'+levels.map((name,k)=>{
   const ids=challengeIds(k),done=ids.filter(i=>data.records[i]).length;
   return button('faceLevel'+k,'<b>'+tr(name)+'</b><span class="hubBar" aria-hidden="true"><i style="width:'+Math.round(100*done/ids.length)+'%"></i></span><span>'+(done===ids.length?'✓ ':'')+done+' / '+ids.length+'</span><span aria-hidden="true">›</span>')
  }).join('')+button('ownFace','<b>'+uiIcon('pen')+tr('Make your own face')+'</b><span aria-hidden="true">›</span>')+'</div></div>'+pageHelp())
}
function playFace(i){
 if(i<0)return openPage(facePage);
 const pattern=bank[i][0];rememberItem(3,pattern);
 if(data.drawing!==pattern){editorHistory.push(data.drawing);redoDrawings.length=0;data.drawing=pattern;save()}
 history=editorHistory;mode=4;phase='free';brush=-1;faceRun=true;tryDrawing();window.scrollTo(0,0)
}
function faceLevel(k){
 categories(true);levelIndex=k;openGroup('All faces');gallery.showModal()
}
// Mosaic: each size keeps its own picture, so choosing a size shows what is on that board and never resizes it.
function buildNow(){
 const riddle=mystery(),stats=pictureStats(),blank=/^W+$/.test(pixels);
 const name=riddle?tr('Mystery build'):tr(Object.keys(artFor(side)).find(n=>design(n)===pixels)||'Your picture');
 return {blank,riddle,name,done:blank?0:stats.completed,count:stats.count}
}
function openMosaicDesign(id){
 showBoard();hubList=true;selectPicture(id);if(!$('ask').open)hubList=false
}
function hasMosaicDesign(){
 try{return collection().some(item=>!isFace(item))}catch{return false}
}
// The dialog is also used by One Face and Paint. Only the Mosaic chooser
// carries its actions into categories, favourites and search results.
window.mosaicShortcuts=(container,topics)=>{
 if(!hubList||boardUp!=='mosaics')return;
 const shelf=window.MosaicShelf;
 container.insertAdjacentHTML('afterbegin',shelf.actions(true,hasMosaicDesign(),topics));
 shelf.collage(container);
 for(const b of container.querySelectorAll('.mosaicAction'))b.onclick=()=>{
  if(b.dataset.do==='pickPicture')return showCategories();
  gallery.close();
  if(b.dataset.do==='myDesigns')return openLibrary(true);
  fromMosaics('drawOwn')
 }
};
function mosaicPage(){
 boardUp='mosaics';
 openHub(9,'mosaics');refreshMosaics();
 const now=buildNow(),over=now.done===now.count;
 // Gwil's the one to start with, unless they've just been sent here to build the rocket.
 const suggest=!now.riddle&&pixels!==miniArt['Little rocket']&&(now.blank||!now.done&&pictureNames.some(id=>design(id)===pixels));
 const px=suggest?design('Gwil'):pixels;
 const card=over?button('carryOn','<canvas width="180" height="180" aria-hidden="true"></canvas><span class="hubText"><b>✓ '+now.name+'</b><small>'+now.done+' / '+now.count+'</small></span>','hubLead'):
  window.MosaicShelf.lead(true,suggest?'startGwil':'carryOn',suggest?tr('Gwil'):now.name,now.done,now.count);
 window.MosaicShelf.three({box,drawPage:draw,card,mine:hasMosaicDesign(),help:pageHelp(),refresh:mosaicPage,swap:puzzle=>openGame('mosaics',{puzzle}),open:openMosaicDesign});
 const c=box.querySelector('.hubLead canvas')?.getContext('2d');if(!c)return;
 window.draw(c,px,false);
 // A mystery gives away only the cubes already built.
 if(now.riddle){
  const n=side/3,z=180/n,row=runFor();
  for(let k=0;k<n*n;k++)if(!doneTile(row[k])){c.fillStyle='#fff';c.fillRect(k%n*z,Math.floor(k/n)*z,z,z);c.fillStyle='#191b20';c.fillRect(k%n*z+z*.03,Math.floor(k/n)*z+z*.03,z*.94,z*.94);c.fillStyle='#fff';c.font='900 '+z*.6+'px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText('?',(k%n+.5)*z,(Math.floor(k/n)+.55)*z)}
 }
}
// Another tab may have drawn on this board or built more of it.
function refreshMosaics(){refreshMysteries();const row=getItem(progressKey,{})?.[pixels];if(Array.isArray(row)&&row.filter(doneTile).length>runFor().filter(doneTile).length)runs[pixels]=row}
function pickSize(z){if(z!==side)changeSize(z,false);mosaicPage()}
function showBoard(){
 closeFace();window.setBoardInk(false);update();markSize();
 if(!mystery())window.sweepBoard?.()
}
// Backing out of a list opened from the Mosaic page returns there, not to a board nobody asked for.
let hubList=false;
function fromMosaics(a,all=false){
 showBoard();hubList=true;
 if(a==='pickPicture')return $('browse').onclick();
 if(a==='myDesigns')return openLibrary(true);
 levelIndex=-1;
 if(a==='newMystery'){openMystery();if(!$('mysteryChoice').open&&!$('confirmBox').open)hubList=false;return}
 const own=!mystery()&&!Object.values(artFor(side)).includes(pixels);
 // A gallery picture can be fetched again, with its cubes still ticked. Only a mystery is worth asking about.
 if(!own&&pixels!==blank)selectPicture('Blank',!mystery())
 if($('ask').open)return;
 hubList=false;window.setBoardInk(true)
}
for(const id of ['gallery','libraryBox','mysteryChoice','ask','confirmBox']){
 const d=$(id),leave=()=>{if(!hubList)return;hubList=false;setTimeout(()=>{if(box.hidden&&active===null&&!document.querySelector('dialog[open]'))boardBack()})};
 d.addEventListener('cancel',leave);
 d.addEventListener('close',()=>setTimeout(()=>{if(!document.querySelector('dialog[open]'))hubList=false}));
 d.addEventListener('click',e=>{if(e.target.closest('[data-close],#closeGallery,#no,[id^=confirm][id$=No],.cancel'))leave()});
}
$('yes').addEventListener('click',()=>{if(hubList&&next==='Blank')setTimeout(()=>window.setBoardInk(true));hubList=false});
const pages={front:()=>homeScreen(),solves:()=>solvesPage(),faces:facePage,mosaics:mosaicPage,learn:()=>learnPage(),learnSkill:()=>learnSkill(),learnCube:()=>learnCube(),learnRate:()=>learnRate(),learnMine:()=>learnMine(),learnCoach:()=>learnCoach(),learnt:()=>learnPage(),myCube:()=>openSolver({same:true,purpose:forLearn?'teach':'solve',puzzle:solving?.puzzle||'3x3'})};
// `join(mine,theirs)` is for backups (#100): two saves as one clean save, or null if there's nothing worth keeping. Either can be missing or
// damaged. Joining the same two again changes nothing.
// Games in files of their own, in games/. Each one calls CubeGames.add({id,tint,open(stage),join}) and is given everything it needs through `stage` (#67),
// so it never touches this file, saved cubes, streaks or anyone else's results. `puzzles:['3x3','2x2']` says which it's ready for, `stage.puzzle` is the one that's open,
// and `join` is given it third. Each puzzle has a save of its own. The cube, the buttons and the page are this file's.
// A cube is 54 letters in U R F D L B order with white on top and green in front, however the player is holding it: the way CubeCheck has them.
const games3=new Map(),gameInk={U:'W',R:'R',F:'G',D:'Y',L:'O',B:'B'},gameLetter=Object.fromEntries(Object.entries(gameInk).map(([f,c])=>[c,f]));
window.CubeGames=Object.freeze({add:game=>{if(!/^[a-z][A-Za-z0-9]*$/.test(game?.id)||typeof game.open!=='function')throw Error('Invalid game');games3.set(game.id,game)}});
// A 2×2 is 24 letters, the corners of each side in the same order, and it has no centres to say how it's held: it stays as it is.
const gameCube=cube=>{if(cube.length===24)return readPocket(cube);const state=Array(54);[...'URFDLB'].forEach((f,k)=>faceOrder[sides.indexOf(f)].forEach((at,i)=>{state[at]=gameInk[cube[9*k+i]]}));return state};
// Back the other way, from however it's being held.
function gameFrame(state){
 if(pocketSize(state))return {s:state,path:[]};
 const first=['','x','x2',"x'",'z',"z'"].find(m=>(m?turn(state,m):state)[faceOrder[2][4]]==='W');
 let s=first?turn(state,first):state,path=first?[first]:[];
 while(s[faceOrder[4][4]]!=='G'){s=turn(s,'y');path.push('y')}
 return {s,path}
}
const gameSpots=state=>pocketSize(state)?[0,2,6,8]:[0,1,2,3,4,5,6,7,8],gameSpot=(state,n)=>{const at=gameSpots(state);return faceOrder[sides.indexOf('URFDLB'[Math.floor(n/at.length)])][at[n%at.length]]};
const gameRead=s=>[...'URFDLB'].map(f=>gameSpots(s).map(k=>gameLetter[s[faceOrder[sides.indexOf(f)][k]]]).join('')).join('');
function gameLetters(state){return gameRead(gameFrame(state).s)}
// Optional display-only mask for Blind Spot. Use the actual frame being painted, not the last
// reported turn, so swipes, regrips, undo and animated pre-turn frames cannot expose a colour.
// Neither state, gameLetters nor the legal move/undo engine ever contains a blank.
function gameDisplay(state){
 // Full concealment includes centres, but preserves the absent 2×2 stickers. They're still on show while it goes back to how it started.
 if(!gameRun?.showing&&gameRun?.o?.hideAll?.())return state.map(c=>c?'?':c);
 const mask=gameRun?.o?.mask;if(typeof mask!=='function')return state;
 const {s,path}=gameFrame(state),canonical=gameRead(s),small=pocketSize(state);
 let ids;
 try{ids=mask(canonical);if(!Array.isArray(ids)||ids.some(n=>!Number.isInteger(n)||n<0||n>=canonical.length||!small&&n%9===4))throw Error('Invalid display mask')}
 catch(e){console.error(e);ids=Array.from({length:canonical.length},(_,i)=>i).filter(i=>small||i%9!==4)}
 if(!ids.length)return state;
 const shown=s.slice();for(const n of ids)shown[gameSpot(state,n)]='?';
 return path.reverse().reduce((a,m)=>turn(a,m.endsWith('2')?m:m.endsWith("'")?m[0]:m+"'"),shown)
}
// One tap, as turns of the sides by their colours. A middle layer going one way is its two sides going the other.
function gameTurns(state,move){
 if(pocketSize(state))return [move];
 const back=m=>m[1]?m[0]:m[0]+"'",name=m=>gameLetter[state[faceOrder[sides.indexOf(m[0])][4]]]+m.slice(1);
 return ({M:['R',"L'"],E:['U',"D'"],S:["F'",'B']}[move[0]]?.map(m=>move[1]?back(m):m)||[move]).map(name)
}
// A game's cube and turns as My Scrambles holds them, with `back` as the way it was mixed in reverse.
function gameShelf(path,turns){
 const start=gameCube(window.CubeCheck.replay(window.CubeCheck.solved,path));
 return {start,mine:fixedTurns(start,turns),back:fixedTurns(start,path.slice().reverse().map(m=>m[1]==='2'?m:m[1]?m[0]:m+"'"))}
}
let gameRun=null;
// The colours to paint a game's cube in, which needn't be the ones it has. Only what's drawn changes, never the cube.
const gameSeen=state=>{if(mode!==12)return gameHeld(state);const as=gameRun?.as,shown=gameDisplay(state);return gameHeld(as?shown.map(c=>!c||c==='?'?c:gameInk[as[gameLetter[c]]]):shown)};
// How they're holding it, as turns of the whole cube from the way it began. Only what's drawn is turned, and the keys go by what's drawn: R is the
// side on the right, whichever that is. The game's own cube stays as it was, so its rules, its Undo and its saves never see any of this.
const gameHeld=state=>(heldBy()?.hold||[]).reduce(turn,state),gamePlaces=points.map((_,i)=>i),gameMoves=new Map();
const gameSwap=(move,out)=>{
 const hold=heldBy()?.hold||[];if(!hold.length||!move)return move;const k=hold.join(' ')+(out?'>':'<')+move[0];
 if(!gameMoves.has(k))for(const a of [...sides,...slices])for(const way of ['',"'"]){
  const same=turn(gamePlaces,a+way),held=turn(hold.reduce(turn,gamePlaces),move[0]);
  // Looking for the turn of the other cube that does the same as this one.
  if(!out&&hold.reduce(turn,same).every((v,i)=>v===held[i]))gameMoves.set(k,a+way);
  if(out){const mine=hold.reduce(turn,turn(gamePlaces,move[0]));if(turn(hold.reduce(turn,gamePlaces),a+way).every((v,i)=>v===mine[i]))gameMoves.set(k,a+way)}
 }
 const to=gameMoves.get(k);return move[1]==='2'?to[0]+'2':(to.length>1)===(move[1]==="'")?to[0]:to[0]+"'"
};
const gameReal=move=>gameSwap(move,false),gameDrawn=move=>gameSwap(move,true);
// The view of the cube while it's being turned round: which way is right, up and towards the player.
const homeBasis=()=>{const s=Math.sin(.54),u=Math.cos(.54),v=Math.sin(.42),w=Math.cos(.42);return {right:[u,0,-s],up:[-v*s,w,-v*u],eye:[s*w,v,u*w]}};
const along=(a,x,b,y)=>a.map((v,i)=>v*x+b[i]*y),dotted=(a,b)=>a.reduce((n,v,i)=>n+v*b[i],0),unitVector=v=>{const n=Math.hypot(...v);return v.map(x=>x/n)};
const rollBasis=({right,up,eye},x,y)=>{[right,eye]=[along(right,Math.cos(x),eye,Math.sin(x)),along(eye,Math.cos(x),right,-Math.sin(x))];[up,eye]=[along(up,Math.cos(y),eye,-Math.sin(y)),along(eye,Math.cos(y),up,Math.sin(y))];right=unitVector(right);up=unitVector(along(up,1,right,-dotted(up,right)));return {right,up,eye:[right[1]*up[2]-right[2]*up[1],right[2]*up[0]-right[0]*up[2],right[0]*up[1]-right[1]*up[0]]}};
const spunVector=(v,path)=>path.reduce((p,m)=>{const {axis}=layerInfo(m),a=(axis+1)%3,b=(axis+2)%3;for(let k=m[1]==='2'?2:m[1]?3:1;k;k--){const q=p.slice();q[a]=p[b];q[b]=-p[a];p=q}return p},v);
const betweenBases=(a,b,t)=>{const right=unitVector(along(a.right,1-t,b.right,t));let up=along(a.up,1-t,b.up,t);up=unitVector(along(up,1,right,-dotted(up,right)));return {right,up,eye:[right[1]*up[2]-right[2]*up[1],right[2]*up[0]-right[0]*up[2],right[0]*up[1]-right[1]*up[0]]}};
// The straight hold nearest to where they've let go, and where the view then is from there.
function nearestHold(basis){
 const home=homeBasis(),keys=['right','up','eye'];let best;
 for(const {path} of orientations){const to=Object.fromEntries(keys.map(k=>[k,spunVector(basis[k],path)])),score=keys.reduce((n,k)=>n+dotted(to[k],home[k]),0);if(!best||score>best.score+1e-9)best={path,basis:to,score}}
 return best
}
const joinHold=(hold,path)=>{const at=[...hold,...path].reduce(turn,gamePlaces);return orientations.find(({path})=>path.reduce(turn,gamePlaces).every((v,i)=>v===at[i])).path};
// How a cube that's been stood another way looks from there, once it's called by how it started.
const unheld=hold=>{const back=orientations.find(({path})=>!joinHold(hold,path).length).path,home=homeBasis();return Object.fromEntries(['right','up','eye'].map(k=>[k,spunVector(home[k],back)]))};
const gameReady=()=>!!gameRun?.draw&&!gameRun.busy&&!gameRun.locked,gameGone=new Promise(()=>{});
const gameSay=(f,...a)=>{try{return f?.(...a)}catch(e){console.error(e)}};
// `puzzle` is the one showing on Home, for a game that comes in more than one size, and `cube` is one they turned there.
function openGame(id,{puzzle='3x3',cube,own,learn=false,typed=false,back,duel}={}){
 const game=games3.get(id),key=gameKey(id,puzzle);let since=0,spent=0,ticking=false;
 // A 3×3 starter is for its last layer, so it's begun with that on top, as the lessons have it.
 const stood=puzzle==='3x3'&&own?.key&&window.CubeStarters?.match('3x3',own.key)?joinHold([],['z2']):[];
 const run=gameRun={game,puzzle,taps:[],stood,hold:[...stood]},here=()=>gameRun===run&&mode===12&&!box.hidden;
 const stored=()=>{try{return localStorage.getItem(key)}catch{return null}};let known=stored();
 const count=()=>{if(since)spent+=performance.now()-since;since=ticking&&here()&&!document.hidden?performance.now():0};
 run.count=count;run.stop=()=>{count();ticking=false;since=0;clearTimeout(run.wait)};
 for(const [k,v] of [['page',game.tint?.page],['tile',game.tint?.tile],['strong',game.tint?.strong]])if(v)document.body.style.setProperty('--game-'+k,v);else document.body.style.removeProperty('--game-'+k);
 const enter=now=>{clearInterval(tick);clearTimeout(run.wait);run.pending=null;mode=12;phase=now;box.classList.remove('gameBare');practiceTimer=false;result=null;history=[];rawMoves=[]};
 const stage={
  page({title,html,on={}}){
   if(gameRun!==run)return;
   putAway(run);run.on=on;run.draw=null;run.own=null;enter('gamePage');draw(title,'<div class="gamePage">'+html+'</div>','gameBack');window.scrollTo(0,0)
  },
  board(o){if(gameRun===run){putAway(run);run.turn=run.undo=null;return (puzzle==='pyraminx'?pyraBoard:gameBoard)(run,o,enter)}},
  // Nothing but the puzzle on show, for looking at it before a timed solve.
  bare(on){if(gameRun===run)box.classList.toggle('gameBare',!!on)},
  time:{start(){ticking=true;count()},stop(){count();ticking=false;since=0},reset(ms=0){count();spent=ms},get ms(){count();return Math.round(spent)}},
  // The player's own colours, by letter.
  cube,own,learn,typed,duel,enter(){if(gameRun!==run)return;endGame();enterPage({purpose:learn?'teach':'solve',puzzle})},get paint(){return Object.fromEntries([...colours].map((c,i)=>[c,paint[i]==='#fff'?'#ffffff':paint[i]]))},
  puzzle,masking:true,
  // Every game's save goes through here. If it's been changed elsewhere since this page last read or wrote it, and nothing has been done here but let the clock run, it's left alone,
  // so an old tab can't put back an earlier position, or undo a restored backup, just by being closed.
  load(){known=stored();return getItem(key,null)},
  save(value){if(stored()!==known&&(!run.touched||sameGame(known,value)))return true;const ok=putItem(key,value);known=stored();if(ok!==false)run.touched=false;return ok},
  paintFor:f=>paint[colours.indexOf(gameInk[f])],
  // A still picture of a cube, held the way the board starts.
  // A saved one as it looks in My Scrambles, or a grey one. `held` is for one that's the way a game has it, as a saved 3×3 has red in front.
  async portrait(canvas,cube,held){const art=await homeArt();if(canvas)art[cube?'cube':'plain'](canvas,!cube?puzzle:puzzle==='3x3'?greenFront(held?solverCube(gameCube(cube)):CubeLibrary.lastUp(cube)):cube)},rosette:(parent,n)=>window.CubeLibrary.rosette(parent,n),
  picture(canvas,cube){
   if(puzzle!=='pyraminx')return renderCube(canvas,gameCube(cube),null,0,{yaw:.54,pitch:.42});
   const inks={};for(const [i,c] of [...colours].entries())inks[c]=paint[i];const v=gameRules.pyraminx.create(canvas,()=>{},()=>{},{view:pyraView,palette:inks,label:game.id});v.setOrbitOnly(true);v.show(cube);canvas.style.pointerEvents='none'
  },
  // For Par Five: the day's five levels as the 3×3's are drawn, the streak, and a note that one's been played.
  path:o=>gamePath(o),streakBar:right=>statsBar(playDays(),right),played(){streakPuzzle(puzzle)},today,date:(day,short)=>new Date(day*86400000).toLocaleDateString(locale()==='en'?'en-GB':locale(),{timeZone:'UTC',day:'numeric',month:short?'short':'long',...short?{}:{weekday:'long',year:'numeric'}}).replace(/^(\w+day),/,'$1'),
  on(map){if(gameRun===run)run.on=map},
  // Turns that make the same puzzle as `path`, and are longer than the shortest solution known, so read backwards they aren't that. A saved one's own are used if they already are.
  // Null if there are none to be had, and then nothing shorter is given instead.
  // Sends some words, once a grown-up has turned sharing on. `done` is told if they were copied instead, or can't be, so that the page can show them.
  get sharing(){return permitted()},
  share(text,done){protect(async()=>{
   if(!permitted())return;const words=text+'\n'+new URL('./',location.href).href;
   if(navigator.share)try{await navigator.share({title:shareName(),text:words});return}catch(e){if(e.name==='AbortError')return}
   try{await navigator.clipboard.writeText(words);done('copied',words)}catch{done('',words)}
  })},
  // A picture of a result to send. `moves` and `fewest` go under it, and a browser that can't send one shows it to save instead, just below the button.
  get shareButton(){return '<button type="button" class="button" data-act="share">'+(permitted()?'↗ ':'🔒 ')+tr('Share result')+'</button><div class="gameCard" role="status"></div>'},
  card({moves,fewest,name,real,words,mix,...card},save){protect(()=>{
   const current=()=>gameRun===run&&save.isConnected;if(!current())return;
   return sendCard(gameCard({tint:game.tint?.page||'#f6f7fa',...card,lines:[...moves==null?[]:[tr('Total moves')+' · '+moves],...fewest==null?[]:[tr('Minimum moves')+' · '+fewest],tr(real?physicalMethod:screenMethod)]}),name+'.png',save,current,words&&words+'\n'+mixLink(mix))
  })},
  // The name a mixed-up puzzle has on every phone, and the mosaic that goes with it. `state` is as the games have it.
  naming:state=>({name:ScrambleNames.name(puzzle,state),tile:nameTile(ScrambleNames.picture(puzzle,state))}),
  // Turns that make the same one as `path` and are longer than any solution known. `show` is what was shown before, which stays if it's still good.
  async longer(path,show){
   // One in My Scrambles has turns of its own, and they're the ones shown here too.
   if(!show&&!own&&puzzle!=='pyraminx')try{
    const from=gameRules[puzzle].solved,cube=gameRules[puzzle].replay(from,path),had=puzzle==='3x3'?window.CubeLibrary.find(solverCube(gameCube(cube))):gameShelves[puzzle].list().find(e=>e.cube===cube);
    const mix=had&&(puzzle==='3x3'?await window.CubeLibrary.path(had.id):had.scramble||had.setup||await gameShelves[puzzle].prepare(had.id)),list=typeof mix==='string'?mix.split(' '):mix;if(list&&gameRules[puzzle].replay(from,list)===cube)return list
   }catch(e){console.error(e)}
   const {solved,replay}=gameRules[puzzle],from=own?.base||solved,cube=replay(from,path),back=path.slice().reverse().map(m=>m[1]==='2'?m:m[1]?m[0]:m+"'"),shelf=gameShelves[puzzle]||(puzzle==='pyraminx'?pyraShelf():null);
   try{
    // The shortest solution known: for a small puzzle the shortest there is, and for a 3×3 whatever has been saved, or this one backwards.
    // One from a competition is always mixed with the turns that were used there.
    if(own?.official)return path;
    const known=shelf?(await shelf.answer(cube)).length:Math.min(own?.known||Infinity,path.length);
    if(show&&show.length>known&&replay(from,show)===cube)return show;
    if(own&&path.length>known)return path;
    const got=shelf?await shelf.mixFor(cube):await window.CubeLibrary.madeBy({cube,best:back}),list=typeof got==='string'?got.split(' '):got;
    return list&&list.length>known&&replay(from,list)===cube?list:null
   }catch(e){console.error(e);return null}
  },
  // The ones of this puzzle in My Scrambles, hearts first, and a way to solve one here. `way` is 'screen' or 'real'.
  saved(){try{const list=puzzle==='3x3'?window.CubeLibrary.list():(gameShelves[puzzle]||pyraShelf()).list();return (list||[]).map(e=>({id:e.id,name:e.name,cube:e.cube,fav:!!e.fav,real:least(e.real?.filter(r=>!r.helped)),screen:least(e.attempts?.filter(a=>!a.helped))})).sort((a,b)=>b.fav-a.fav)}catch(e){console.error(e);return []}},
  // The same ones as they look in My Scrambles, in the page's .gameShelf.
  async showSaved({says,note,open}){
   const host=box.querySelector('.gameShelf'),art=host&&await homeArt();if(gameRun!==run||!host?.isConnected)return;
   putAway(run);
   const shelf=puzzle==='3x3'?null:gameShelves[puzzle]||pyraShelf(),lang=locale();
   run.list=window.CubeLibrary.mount(host,{language:lang==='en'?'en-GB':lang,art:shelfArt(art),...puzzle==='2x2'?{small:()=>shelf}:puzzle==='pyraminx'?{pyra:()=>shelf}:{},brief:{puzzle,says,note,open,all:()=>stage.to('myScrambles')}})
  },
  // One they've begun goes on from where it was left. A championship one isn't theirs, so how it's made is in the save with it.
  carryOn({own:{id,key,name,official},path}){
   if(!official)return stage.openSaved(id,'screen',0,key);
   endGame();solveSaved({id,name,cube:key,official,...puzzle==='3x3'?{}:{kind:puzzle}},path,'screen',()=>openGame('solveACube',{puzzle}));return true
  },
  canOpen:own=>!!own.official||!!savedOne(puzzle,own.id,own.key),
  dropPart(){try{if(puzzle==='3x3')window.CubeLibrary.keepPart(own.entry,null);else if(puzzle==='2x2')gameShelves[puzzle].keep(own.entry,{part:null})}catch(e){console.error(e)}},
  async openSaved(id,way,fewest,key){
   const shelf=puzzle==='3x3'?null:gameShelves[puzzle]||pyraShelf(),e=savedOne(puzzle,id,key);if(!e)return false;id=e.id;
   const mix=shelf?e.scramble||e.setup||await shelf.prepare(id):await window.CubeLibrary.path(id),path=typeof mix==='string'?mix.split(' '):mix;
   if(gameRun!==run)return true;if(!path)return false;
   endGame();solveSaved({...e,fewest,...puzzle==='3x3'?{}:{kind:puzzle},...puzzle==='pyraminx'?{hold:window.CubeLibrary.hold(e,locale())}:{}},path,way,()=>openGame('solveACube',{puzzle}));return true
  },
  // One frame of a turn, on a canvas of its own, as Race needs. `view` is where it's seen from, and a cube's .54 and .42 are its usual place.
  turning(canvas,cube,move,progress=0,view={yaw:.54,pitch:.42}){if(puzzle==='pyraminx')pyraPaint(canvas,cube,move,progress,view);else renderCube(canvas,gameCube(cube),move,progress,{...view,opening:true})},
  files:(...names)=>loadFiles(...names),
  // Their own quickest, which Race can put against them.
  get best(){return ()=>raceBest(puzzle)},
  // Writes a solve down: {path,show,level,real,comp,ms,moves,taps,helped,outcome,penalty}. Once it has been, it gives back what was kept, or null.
  log({path,show,real,comp,level,...more}){
   if(!window.SolveLog)return Promise.resolve(null);
   const N=window.ScrambleNames,rules=gameRules[puzzle],cube=own?own.key:N.shelved(puzzle,rules.replay(rules.solved,path));
   return SolveLog.add({puzzle,cube,scramble:(show||path).join(' '),surface:real?'real':'screen',mode:comp?'competition':'practice',source:!own?'full-solve':own.official?'wca':'my-scrambles',level,...more})
  },
  // The quicker ways to finish, which come back to the lessons.
  quicker(){if(gameRun!==run)return;const again={puzzle,own,learn,back};endGame();openGame('cases',{puzzle,back:()=>openGame(id,again)})},
  // The coach's page for this puzzle.
  coach(){if(gameRun!==run)return;endGame();coachFor=puzzle;openPage(learnCoach)},
  // What's written down for one Average of Five.
  five:set=>SolveLog.five(set),
  // Whether it counts in My Stats. True once that's been kept.
  tally:(was,on)=>SolveLog.count(was.id,on).then(()=>true).catch(e=>{console.error(e);return false}),
  // Puts one right that's already written down. Gives back the new one, or null.
  relog:(was,what)=>SolveLog.change(was,what).catch(e=>{console.error(e);return null}),
  rules:gameRules[puzzle],get shelf(){return gameShelves[puzzle]||(puzzle==='pyraminx'?pyraShelf():null)},
  // The smaller mosaic boards use the same starting stickers and sound as the 3×3.
  get mosaicPaint(){return Object.fromEntries([...colours].map((c,i)=>[c,softPaint(i)]))},
  mosaicMix(ms,elapsed){if(ms){if(here())feedback.scramble(ms,elapsed)}else feedback.stopMix()},
  get marks(){return !!prefs.marks},get reducedMotion(){return calm()},moveSound(){if(here())feedback.hit('turn')},missSound(){if(here())feedback.miss()},
  // From here to `lesson` is the 3×3's. `gameKeeper` has the first three for the other puzzles, which have no coach.
  ...puzzle!=='3x3'?gameKeeper(puzzle,own,()=>stage):{
  // The solution to this cube that's already in My Scrambles, if it isn't these turns: {moves,at}, or null.
  kept({path,turns}){
   const {start,mine}=gameShelf(path,turns),had=window.CubeLibrary.minesOf(solverCube(start));
   return had&&had.turns.join()!==mine.join()?{moves:had.turns.length,at:had.at}:null
  },
  // Puts a solved cube in My Scrambles with the player's own solution. `path` is the turns from solved that mixed it, and everything is held with white on top and green in front.
  // True once it's saved, or false. If there's another solution there that `replacing` doesn't name, nothing changes and that one comes back.
  keep({path,turns,ms,moves,replacing,quiet}){
   try{
    const {start,mine,back}=gameShelf(path,turns),got=window.CubeLibrary.keepSolved({cube:solverCube(start),best:back,turns:mine,ms,moves,quiet,scramble:own?.official&&path.join(' '),replacing:replacing?.at});
    return got?.had||!!got
   }catch(e){console.error(e);return false}
  },
  // Every Full Solve goes in by itself. `file` is for one that's been begun. `solved` is for one that's finished, with its time, and the turns if it was on screen, and gives back
  // what it's known by with a way to take it out again, or false. `show` is the turns that were shown for mixing it, and `quiet` is for a time that's kept somewhere else.
  file({path,show}){
   try{const {start,back}=gameShelf(path,[]),got=window.CubeLibrary.file({cube:solverCube(start),best:back,scramble:own?.official&&path.join(' '),setup:show?.join(' ')});if(got)clearOut('3x3',got.id);return got}catch(e){console.error(e);return false}
  },
  solved({path,show,turns,real,ms,moves,helped,quiet,at}){
   try{
    const L=window.CubeLibrary,f=stage.file({path,show}),{start,mine,back}=gameShelf(path,turns||[]),one={cube:solverCube(start),best:back,auto:true};if(!f)return false;
    let got=real?L.keepReal({...one,ms,at,helped}):turns?L.keepSolved({...one,turns:mine,ms,moves,helped,quiet,at}):{};
    // They've another solution there, which stays until they say.
    if(got?.had){got={};if(!quiet){const a=L.record(f.id,{kind:'screen',ms:Math.round(ms)||0,moves,...helped?{helped}:{},...at?{at}:{}});got=a&&{play:a.id}}}
    return got?{id:f.id,cube:one.cube,undo(){if(!L.take(f.id,got))return L.lastError==='missing';const e=L.get(f.id);if(canGo('3x3',e,own))L.remove(f.id);return true}}:false
   }catch(e){console.error(e);return false}
  },
  // Puts a time on a real cube in My Scrambles. `path` is the turns from solved that mixed it.
  keepTime({path,ms}){
   try{const {start,back}=gameShelf(path,[]);return !!window.CubeLibrary.keepReal({cube:solverCube(start),best:back,ms,auto:true,scramble:own?.official&&path.join(' ')})}catch(e){console.error(e);return false}
  },
  // A whole cube solved on screen, for the coach. True if it has a lesson to suggest, and `lesson` opens it.
  watched({path,turns}){try{return coachSaw(path,turns)}catch(e){console.error(e);return false}},
  lesson(){const pick=coachKept().told||coachPick();if(gameRun!==run||!pick)return;endGame();skill=pick;openPage(learnSkill)}
  },
  // Switch Unfolded in place, retaining each puzzle's existing save key.
  switchPuzzle(next){if(gameRun!==run||id!=='unfolded'||next===puzzle||!game.puzzles?.includes(next))return false;endGame();openGame(id,{puzzle:next});return true},
  // To another page for the same puzzle, by its name on Home.
  // Drawing and My Designs go back to the Mosaics they were opened from.
  to(page){
   if(gameRun!==run)return;closeGame();const mosaics=id==='mosaics'&&(()=>openGame('mosaics',{puzzle}));
   if(mosaics&&page==='draw')return openGame('draw',{puzzle,back:mosaics});
   const got=homeOpen(page,puzzle)?.();if(mosaics&&page==='myArt')boardUp=mosaics;return got
  },
  leave(){if(gameRun!==run)return;if(own||back){endGame();(back||own.leave)()}else closeGame()},get lang(){return {'zh-Hans':'zh'}[locale()]||locale()}
 };
 mode=12;phase='gamePage';
 // Only a game for more than one puzzle needs the others' rules, and they're there before it opens.
 if(game.puzzles&&!gameRules[puzzle]){
  stage.page({title:'…',html:'<div class="panel"><p role="status">…</p></div>'});
  gameLoad(puzzle).then(()=>{if(gameRun===run){endGame();openGame(id,{puzzle,cube,own,learn,typed,back,duel})}},e=>{console.error(e);if(gameRun===run)closeGame()});return
 }
 // So that the first solve is written down the moment it's finished.
 if(id==='solveACube')window.SolveLog?.ready().catch(console.error);
 try{const s=game.open(stage);if(gameRun===run)run.session=s}catch(e){console.error(e);if(gameRun===run)closeGame()}
}
// Whether a save is the one in `text`, apart from its clocks. A game may write its parts in another order.
const gameClocks=new Set(['elapsed','ms','observedAt','time']);
const sameGame=(text,value)=>{const plain=v=>Array.isArray(v)?v.map(plain):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).filter(k=>!gameClocks.has(k)).sort().map(k=>[k,plain(v[k])])):v;try{return JSON.stringify(plain(JSON.parse(text)))===JSON.stringify(plain(JSON.parse(JSON.stringify(value))))}catch{return false}};
// Anything pressed on a game's page, apart from its way out.
for(const kind of ['pointerdown','keydown','click'])document.addEventListener(kind,e=>{if(gameRun&&mode===12&&(box.contains(e.target)||e.target===document.body)&&!e.target.closest?.('[data-do=gameBack]'))gameRun.touched=true},true);
// Told once, however it's left, while its clock and its cube are still there to be saved.
function endGame(){const run=gameRun;if(!run)return;if(run.pending)gameFlush(run);if(gameRun!==run)return;gameSay(run.session?.leave?.bind(run.session));box.classList.remove('gameBare');putAway(run);if(gameRun===run){run.stop();gameRun=null}}
// The list of saved ones on a game's page goes with the page.
function putAway(run){const list=run.list;run.list=null;list?.close()}
function closeGame(){endGame();openPage(homeScreen)}
function gameBack(){const run=gameRun;if(run?.pending)gameFlush(run);if(gameRun!==run)return;if(run?.on?.back)gameSay(run.on.back);else closeGame()}
function gameTap(b){const run=gameRun;if(run?.pending)gameFlush(run);if(gameRun===run)gameSay(run?.on?.[b.dataset.act],b)}
document.addEventListener('visibilitychange',()=>gameRun?.count());
// The game is told about a turn once it's been seen, or as soon as the next one starts.
function gameFlush(run){clearTimeout(run.wait);const f=run.pending;run.pending=null;f?.()}
// How each puzzle turns, for games that are for more than the 3×3: {solved,done(cube),replay(cube,turns),turns}. `done` is for asking whether one's
// solved: a 2×2 has no centres, so turning opposite sides can leave it solved but facing another way. The other two are files of their own, loaded the first time.
const gameRules={'3x3':{solved:window.CubeCheck?.solved,replay:(cube,turns)=>window.CubeCheck.replay(cube,turns),done:cube=>cube===window.CubeCheck.solved,turns:[...'URFDLB']}};
const gameLoad=async puzzle=>{
 const shelf=puzzle==='2x2'?(await import('./two/shelf.mjs')).shelf(localStorage):pyraShelf(),rules=await gameFetch(puzzle);if(shelf)gameShelves[puzzle]=shelf;return gameRules[puzzle]=rules
};
const gameFetch=async puzzle=>Object.freeze(puzzle==='2x2'?await import('./two/model.mjs').then(m=>({solved:m.solved,replay:(cube,turns)=>m.replay(cube,turns),done:cube=>/^(?:(.)\1{3}){6}$/.test(cube),turns:[...'URFDLB']})):
 await Promise.all([import('./pyraminx/model.mjs'),import('./pyraminx/board.mjs')]).then(([m,b])=>({solved:m.solved,replay:(cube,turns)=>m.apply(cube,turns),done:cube=>PyraminxSaved.done(cube),turns:[...'ULRBulrb'],create:b.createBoard,camera:b.camera,stickers:b.projectedStickers,rounded:b.roundedSticker})));
// Puts one solved in a game with the saved 2×2s or Pyraminxes, the way the 3×3's `kept`, `keep` and `keepTime` do below.
const gameShelves={};
// `own` is a saved one they're playing. What they do goes with that one. A 2×2's turns may make it facing another way, and then a solution's letters would be
// wrong for the one that's saved, so only its time can be kept.
function gameKeeper(puzzle,own,stage){
 const shelf=gameShelves[puzzle],rules=gameRules[puzzle];if(!shelf||!rules)return {};
 const cubeOf=path=>rules.replay(own?.base||rules.solved,path),exact=!own||cubeOf(own.path)===own.cube,inShelf=own?.id,size=puzzle==='pyraminx'?3:4,quarter=m=>m[1]==='2'?2:m[1]?size-1:1;
 // Turns of one layer in a row are one turn, or none.
 const tidy=turns=>{const out=[];for(const m of turns){if(out.at(-1)?.[0]!==m[0]){out.push(m);continue}const n=(quarter(out.pop())+quarter(m))%size;if(n)out.push(m[0]+(n===1?'':n===size-1?"'":'2'))}return out};
 const had=path=>shelf.list().find(e=>inShelf?e.id===own.id:e.cube===cubeOf(path)),other=(path,turns)=>{const mine=had(path)?.mine;return mine&&mine.turns.join()!==tidy(turns).join()?{moves:mine.turns.length,at:mine.at}:null};
 const safe=fn=>{try{return fn()}catch(e){console.error(e);return false}},add=(path,more)=>inShelf&&shelf.list().some(e=>e.id===own.id)?own.id:shelf.add(own?.cube||cubeOf(path),exact?path.join(' '):undefined,more);
 return {
  kept:({path,turns})=>exact&&safe(()=>other(path,turns))||null,
  keep:exact&&(({path,turns,ms,moves,replacing,quiet})=>safe(()=>{
   const old=other(path,turns);if(old&&old.at!==replacing?.at)return old;
   const mine={turns:tidy(turns),at:Date.now(),helped:false};if(!mine.turns.length||!rules.done(rules.replay(cubeOf(path),mine.turns)))return false;
   const id=add(path);if(shelf.list().find(e=>e.id===id)?.cube!==cubeOf(path))return false;
   shelf.keep(id,puzzle==='2x2'?{mine,part:null}:{mine});
   // A saved one's time is kept by itself as soon as it's solved, so it isn't counted again here.
   if(!inShelf&&!quiet&&moves>0)shelf.play(id,{ms:Math.round(ms)||0,moves});return true
  })),
  // As the 3×3's, below. The turns shown for mixing one are what it's kept with. One that's there already, held another way, can't have a solution from this one.
  file:({path,show})=>safe(()=>{const id=own?add(path,{auto:true}):shelf.add(cubeOf(path),show?show.join(' '):puzzle==='pyraminx'?path.join(' '):undefined,{auto:true});clearOut(puzzle,id);return {id}}),
  solved:({path,show,turns,real,ms,moves,helped,quiet,at})=>safe(()=>{
   const {id}=stage().file({path,show})||{},e=id&&shelf.list().find(e=>e.id===id);if(!e)return false;const got={},mine=turns&&!e.mine&&e.cube===cubeOf(path)&&{turns:tidy(turns),at:Date.now(),helped:!!helped};
   if(real)got.real=shelf.time(id,ms,at);else if(turns&&!quiet)got.play=shelf.play(id,{ms:Math.round(ms)||0,moves,...helped?{helped}:{}},at);
   if(mine&&mine.turns.length&&rules.done(rules.replay(e.cube,mine.turns))){shelf.keep(id,puzzle==='2x2'?{mine,part:null}:{mine});got.mine=mine.at}
   return {id,cube:e.cube,undo:()=>safe(()=>{
    const now=shelf.list().find(e=>e.id===id);if(!now)return true;shelf.take(id,got);
    const e=shelf.list().find(e=>e.id===id);if(canGo(puzzle,e,own))shelf.remove(id);return true
   })}
  }),
  keepTime:({path,ms})=>safe(()=>{shelf.time(add(path,{auto:true}),ms);return true})
 }
}
function pyraPaint(canvas,cube,move='',progress=0,{yaw,pitch}){
 const {camera,stickers,rounded}=gameRules.pyraminx,c=canvas.getContext('2d'),path=ps=>{c.beginPath();ps.forEach((p,i)=>c[i?'lineTo':'moveTo'](...p));c.closePath()};
 c.clearRect(0,0,canvas.width,canvas.height);c.lineJoin='round';
 for(const {id,points} of stickers(camera(canvas.width,canvas.height,{...pyraView,yaw:pyraView.yaw+yaw-.54,pitch:pyraView.pitch+pitch-.42}),move,progress)){
  path(points);c.fillStyle=c.strokeStyle='#191b20';c.lineWidth=2;c.fill();c.stroke();if(id<0)continue;
  c.beginPath();rounded(points).forEach(({from,corner,to},i)=>{c[i?'lineTo':'moveTo'](...from);c.quadraticCurveTo(...corner,...to)});c.closePath();c.fillStyle=paint[colours.indexOf(cube[id])];c.fill()
 }
}
const pyraView={yaw:-.72,pitch:.25,zoom:1.22,drop:.55};
// A Pyraminx on the shared page, with the same calls as the cube below. It's 36 letters, and a turn is a layer (U L R B) or a point (u l r b).
// It has no middle to go by, so the whole puzzle is never held another way: they can only look round it.
function pyraBoard(run,o,enter){
 const rules=gameRules.pyraminx,back=m=>m[1]?m[0]:m+"'",inks={'?':'#9ca3af'};let head=o.head||'',foot=o.foot||'',mid=o.mid||'',view=null,canvas=null;const own={};
 for(const [i,c] of [...colours].entries())if('YBRG'.includes(c))inks[c]=paint[i];
 Object.assign(run,{on:o.on||{},taps:[],start:o.cube,busy:false,locked:!!o.locked,own,o});
 const live=()=>gameRun===run&&run.own===own,part=(name,html)=>{const el=live()&&box.querySelector('.'+name);if(el){el.innerHTML=html;paintCubes();gameFit()}},still=ms=>new Promise(r=>setTimeout(r,ms));
 if(o.undoHistory?.length){
  run.start=rules.replay(o.cube,o.undoHistory.flatMap(v=>v.turns).reverse().map(back));let state=run.start;
  run.taps=o.undoHistory.map(({turns,cost})=>({turns,cost,after:state=rules.replay(state,turns)}))
 }
 run.state=()=>run.taps.at(-1)?.after||run.start;
 const seen=state=>{if(!run.showing&&o.hideAll?.())return '?'.repeat(state.length);if(typeof o.mask!=='function')return state;let ids;try{ids=o.mask(state);if(!Array.isArray(ids)||ids.some(n=>!Number.isInteger(n)||n<0||n>35))throw Error('Invalid display mask')}catch(e){console.error(e);ids=[...Array(36).keys()]}const s=[...state];for(const n of ids)s[n]='?';return s.join('')};
 const ready=()=>{const undo=box.querySelector('.gameTools [data-do=undo]');if(undo)undo.disabled=!run.taps.length||run.busy||run.locked};
 const move=(before,m,time)=>{view.star();view.animate(seen(before),m,seen(run.state()),time);feedback.hit('turn');ready()};
 run.draw=()=>{
  draw(o.title,'<div class="gameHead">'+head+'</div><div class="panel"><canvas class="pyrBoard" tabindex="0"></canvas></div><div class="turnKeys pyrKeys">'+rules.turns.flatMap(m=>[m,m+"'"]).map(m=>'<button type="button" class="side" data-turn="'+m+'" aria-label="'+m.replace("'",'′')+' · '+PyraminxTurn(m,{'zh-Hans':'zh'}[locale()]||locale())+'">'+m.replace("'",'′')+'</button>').join('')+'</div>'+(mid?'<div class="gameMid">'+mid+'</div>':'')+'<div class="gameTools">'+
   button('undo',keyIcon('undo')+tr('Undo'),'','disabled')+(o.extraTools||'')+iconKey('orient','home','Reset view')+'</div><div class="gameFoot">'+foot+'</div>','gameBack');gameFit();
  canvas=box.querySelector('.pyrBoard');view=rules.create(canvas,m=>run.turn(m),()=>{},{view:pyraView,palette:inks,label:o.title,free:true,flick:flickOr,fixed:()=>!!o.hideAll?.()});view.show(seen(run.state()));view.setOrbitOnly(run.locked);ready();
  box.querySelector('.pyrKeys').onclick=e=>{const m=e.target.closest('[data-turn]')?.dataset.turn;if(m)run.turn(view.real(m))}
 };
 const hold=on=>{run.locked=!!on;if(live()){if(o.hideAll)view.show(seen(run.state()));view.setOrbitOnly(run.locked);ready()}};
 const told=(turns,undo)=>gameSay(run.o.turned,{turns,cost:1,undo,half:run.taps.at(-1)?.turns[0]??null,cube:run.state()});
 run.turn=m=>{
  if(!live()||phase!=='play'||!gameReady()||!rules.turns.includes(m[0]))return;const before=run.state();
  if(gameSay(o.allow,{turns:[m],cost:1,undo:false})===false)return;
  run.taps.push({turns:[m],cost:1,after:rules.replay(before,[m])});move(before,m);told([m],false)
 };
 run.undo=()=>{
  if(!live()||phase!=='play'||!gameReady()||!run.taps.length)return;const before=run.state(),turns=[back(run.taps.at(-1).turns[0])];
  if(gameSay(o.allow,{turns,cost:1,undo:true})===false)return;
  run.taps.pop();move(before,turns[0]);told(turns,true)
 };
 const board={
  head(html){head=html;part('gameHead',html)},foot(html){foot=html;part('gameFoot',html)},mid(html){mid=html;part('gameMid',html)},// Locked, a drag anywhere looks round it, as there's nothing to turn.
  lock:hold,
  // The same as on the cubes: it goes back to how it started, and then it's hidden.
  look(on){
   if(on||!o.hideAll?.()||!live()||calm())return hold(on);
   run.showing=true;if(!view.goHome(()=>{run.showing=false;hold(on)})){run.showing=false;hold(on)}
  },clearUndo(){run.start=run.state();run.taps=[];if(live())ready()},
  get cube(){return run.state()},
  async play(turns,{pace=620}={}){
   if(!live())return gameGone;
   run.busy=true;run.start=run.state();run.taps=[];view.resetView();ready();if(!calm())await still(260);
   for(const m of turns){if(!live())return gameGone;const before=run.start;run.start=rules.replay(before,[m]);
    // One that's meant to be watched turns slowly as well.
    move(before,m,pace>1000?pace-150:undefined);await still(calm()?200:pace)}
   if(!live())return gameGone;run.busy=false;ready()
  },
  // `mark` puts a star on those stickers until the next turn. If any can't be seen from the front, it goes round to where they can, and home again.
  async show(cube,{mark=[],hold=900}={}){
   if(!live())return gameGone;
   run.start=cube;run.taps=[];if(!mark.length){view.star();view.show(seen(cube));return ready()}
   run.busy=true;view.resetView();view.show(seen(cube));view.star(mark);ready();await still(hold);
   let at=pyraView;const go=async to=>{const from=at;at=to;for(let k=calm()?20:0;k<=20;k++){if(!live())return;const f=(1-Math.cos(Math.PI*k/20))/2;view.look({...pyraView,yaw:from.yaw+(to.yaw-from.yaw)*f,pitch:from.pitch+(to.pitch-from.pitch)*f});await still(25)}};
   if(live()){const stops=view.tour(mark);for(const to of stops){await go(to);await still(hold)}if(stops.length)await go(pyraView)}
   if(!live())return gameGone;run.busy=false;view.resetView();ready()
  }
 };
 enter('play');run.draw();window.scrollTo(0,0);return Object.freeze(board)
}
// Every game fits the screen: the cube gives up what the keys, Undo and the first buttons under them need. It never grows back part way through, so it doesn't jump about.
function gameFit(){
 const run=gameRun,foot=box.querySelector('.gameFoot'),view=foot&&box.querySelector('.solveArena .viewport canvas,.pyrBoard');if(!view||box.hidden||!run?.own)return;
 const last=[...foot.children].filter(e=>e.matches('.button')&&!e.hidden);last.forEach((e,i)=>e.classList.toggle('alone',i===last.length-1&&!(i%2)));
 const high=document.documentElement.clientHeight,wide=document.documentElement.clientWidth,side=view.matches('.pyrBoard')?'height':'width';view.style[side]='';if(wide>high)return;
 const size=view.getBoundingClientRect()[side],end=e=>e?e.getBoundingClientRect().bottom+scrollY+8-high:0,keys=end(box.querySelector('.gameTools')),all=Math.max(keys,end(foot.querySelector('.pill,.button')));
 const least=side==='height'?210:240,room=size-all>=least?size-all:Math.max(Math.min(size-keys,least),140),fit=run.own.fit;
 run.own.fit=Math.min(size,room,fit?.wide===wide&&fit.high===high?fit.size:size);run.own.fit={wide,high,size:run.own.fit};
 if(run.own.fit.size<size)view.style[side]=Math.floor(run.own.fit.size)+'px'
}
addEventListener('resize',()=>gameFit());document.fonts?.ready.then(()=>gameFit());
function gameBoard(run,o,enter){
 let head=o.head||'',foot=o.foot||'',mid=o.mid||'';
 const own={};
 Object.assign(run,{on:o.on||{},taps:[],start:gameCube(o.cube),as:o.colourMap||null,busy:false,locked:!!o.locked,ring:null,hold:[...run.stood||[]],own,o});
 const live=()=>gameRun===run&&run.own===own,part=(name,html)=>{const el=live()&&box.querySelector('.'+name);if(el){el.innerHTML=html;paintCubes();gameFit()}};
 // Carrying on where they left off: the turns that can still be taken back, oldest first. `cube` is what they lead to.
 const undo=m=>m[1]==='2'?m:m[1]?m[0]:m+"'",past=o.undoHistory||[];
 if(past.length){
  run.start=past.flatMap(v=>v.turns).reverse().map(undo).reduce(turn,run.start);let state=run.start;
  run.taps=past.map(({turns,cost})=>({move:turns.length>1?null:turns[0],cost,second:!cost,turns,after:state=turns.reduce(turn,state)}))
 }
 run.state=()=>run.taps.at(-1)?.after||run.start;
 run.draw=()=>{
  const state=run.state();
  draw(o.title,'<div class="gameHead">'+(hintStrip(run)||head)+'</div><div class="solveMain '+(withButtons?'padSolve':'touchSolve')+'"><div><div class="solveArena"><div class="viewport"><canvas width="760" height="760" aria-label="'+tr('Your cube')+'"></canvas><b></b></div></div>'+controlsTip()+
   (gameSides?'<div class="rear"></div>':'')+'</div><div>'+turnPad(state,pocketSize(state)?'RLUDFB':undefined)+(mid?'<div class="gameMid">'+mid+'</div>':'')+'<div class="gameTools">'+button('undo',keyIcon('undo')+tr('Undo'),'',run.taps.length&&!run.busy&&!run.locked?'':'disabled')+(o.extraTools||'')+(o.hint?hintKey(run):'')+
   iconKey('hiddenFaces','hidden','Hidden faces','aria-pressed="'+gameSides+'"')+iconKey('orient','home','Reset view')+'</div></div></div><div class="gameFoot">'+foot+'</div>','gameBack');
  bindSpace(state);gameFit()
 };
 const canvas=()=>box.querySelector('.viewport canvas'),still=ms=>new Promise(r=>setTimeout(r,ms));
 const board={
  head(html){head=html;if(!hintStrip(run))part('gameHead',html)},foot(html){foot=html;part('gameFoot',html)},mid(html){mid=html;part('gameMid',html)},
  // Looking round it, with nothing that turns it.
  // Everything's about to be hidden, so it goes back to how it started first. Otherwise nobody could tell which way they'd left it.
  look(on){
   const hold=run.hold||[],set=()=>{run.look=run.locked=!!on;if(live())run.draw()};if(on||!o.hideAll?.()||!hold.length||!live())return set();
   run.hold=[];if(calm())return set();
   run.showing=true;run.look=run.locked=true;run.draw();canvas().arrive(unheld(hold),420);setTimeout(()=>{run.showing=false;set()},460)
  },
  lock(on){run.look=false;run.locked=!!on;if(live())run.draw()},clearUndo(){run.start=run.state();run.taps=[];if(live())run.draw()},
  // `map` says which face's colour each face's stickers are painted in: {U:'D',D:'U',…} swaps white and yellow.
  colours(map,{animate=false}={}){
   if(!live())return;
   if([...'URFDLB'].map(f=>map?.[f]).sort().join('')!=='BDFLRU')throw Error('Invalid colours');
   const state=run.state(),before=gameSeen(state),oldCanvas=canvas();
   // Capture the old physical sticker colours before changing the display map.
   const geometry=animate&&!calm()&&oldCanvas?renderCube(oldCanvas,before,null,0,camera):null;
   run.as={...map};const after=gameSeen(state);
   if(!animate||before.every((v,i)=>v===after[i])){run.draw();return;}
   if(!geometry||!oldCanvas?.animate){run.draw();feedback.hit('land');return;}
   // Pick the clearest visible changed cubie. Group the three face stickers by
   // their physical cubie coordinates; the colour map never changes the position.
   const group=p=>p.map(v=>Math.sign(v)*Math.min(1,Math.abs(v))).join(',');
   const visible=geometry.hits.filter(h=>before[points.indexOf(h.p)]!==after[points.indexOf(h.p)]);
   const representative=visible.map(h=>({h,faces:points.map((p,i)=>({p,i})).filter(({p})=>group(p)===group(h.p))}))
    .sort((a,b)=>b.faces.length-a.faces.length)[0];
   run.busy=true;run.draw();
   const target=canvas(),arena=target?.closest('.viewport');
   if(!arena||!target?.animate){run.busy=false;run.draw();feedback.hit('land');return;}
   if(!representative){feedback.hit('land');run.busy=false;run.draw();return;}
   const rect=target.getBoundingClientRect(),parent=arena.getBoundingClientRect(),side=rect.width*.19;
   const overlay=document.createElement('div');
   overlay.setAttribute('aria-hidden','true');
   const spot=representative?representative.h.p.map(v=>Math.abs(v)===2?v*.62:v):[0,0,0];
   const [x,y]=geometry.project(spot);
   Object.assign(overlay.style,{position:'absolute',pointerEvents:'none',zIndex:'4',width:side+'px',height:side+'px',
    left:(rect.left-parent.left+x/oldCanvas.width*rect.width-side/2)+'px',top:(rect.top-parent.top+y/oldCanvas.height*rect.height-side/2)+'px',
    perspective:'500px'});
   const block=document.createElement('div');
   Object.assign(block.style,{width:'100%',height:'100%',position:'relative',transformStyle:'preserve-3d'});
   const faces=[[0,1,'rotateY(90deg)'],[0,-1,'rotateY(-90deg)'],[1,1,'rotateX(90deg)'],[1,-1,'rotateX(-90deg)'],[2,1,'rotateY(0deg)'],[2,-1,'rotateY(180deg)']];
   for(const [axis,sign,rot] of faces){
    const face=document.createElement('i'),sticker=representative?.faces.find(({p})=>p[axis]===sign*2);
    Object.assign(face.style,{position:'absolute',inset:'0',display:'block',boxSizing:'border-box',border:'3px solid #191b20',borderRadius:'12%',
     background:sticker?paint[colours.indexOf(before[sticker.i])]:'#30343b',transform:rot+' translateZ('+side/2+'px)',backfaceVisibility:'hidden'});
    block.append(face);
   }
   overlay.append(block);arena.append(overlay);
   const fly=overlay.animate([{transform:'translateY(0) scale(.9)',opacity:1},{transform:'translateY(-36px) scale(1.32)',opacity:1,offset:.5},{transform:'translateY(-60px) scale(.35)',opacity:0}],{duration:510,easing:'ease-in-out',fill:'forwards'});
   block.animate([{transform:'rotateX(-28deg) rotateY(32deg)'},{transform:'rotateX(332deg) rotateY(392deg)'}],{duration:510,easing:'ease-in-out'});
   // Highlight every changed visible sticker while the representative lifts.
   renderCube(target,before,null,0,{...camera,ring:points.map((_,i)=>i).filter(i=>before[i]!==after[i])});
   fly.finished.catch(()=>{}).then(()=>{
    overlay.remove();if(!live())return;
    renderCube(target,after,null,0,camera);feedback.hit('land');
    target.animate([{transform:'translateX(0)'},{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'translateX(0)'}],{duration:120}).finished.catch(()=>{}).then(()=>{if(live()){run.busy=false;run.draw()}});
   });
  },
  get cube(){return gameLetters(run.state())},
  // Turns the cube makes by itself. It goes back to white on top first, so the letters are the sides they say.
  async play(turns,{pace=620}={}){
   if(!live())return gameGone;
   run.busy=true;run.ring=null;run.start=gameCube(board.cube);run.taps=[];run.hold=[];homeView();run.draw();
   if(!calm())await still(260);
   for(const m of turns){
    if(!live())return gameGone;
    const before=run.start;run.start=turn(before,m);
    if(calm()){feedback.hit('turn');run.draw();await still(200);continue}
    await gameSpin(canvas(),before,m,pace);if(!live())return gameGone;feedback.hit('turn');run.draw();await still(120)
   }
   if(!live())return gameGone;
   run.busy=false;run.draw()
  },
  // Another cube in its place. `mark` rings stickers, by their place in the 54 letters, and the cube tips right round if any are at the back.
  async show(cube,{mark=[],hold=900}={}){
   if(!live())return gameGone;
   run.busy=true;run.start=gameCube(cube);run.taps=[];run.hold=[];homeView();
   run.ring=mark.length?mark.map(n=>gameSpot(run.start,n)):null;run.draw();
   if(mark.length){
    const back=mark.some(n=>n>=cube.length/2);await still(hold);if(!live())return gameGone;
    if(back)await new Promise(done=>canvas().glance({yaw:camera.yaw+Math.PI,pitch:-camera.pitch,ring:run.ring},()=>{},done,0))
   }
   if(!live())return gameGone;
   run.busy=false;run.draw()
  }
 };
 enter('play');homeView();run.draw();window.scrollTo(0,0);
 return Object.freeze(board)
}
// A hint (hint.js), on a page that has them: the first press says what to do next and puts half a star on the piece and half on where it goes, and the
// second shows the turn. They make it themselves, and then it's over until they ask again. A page with turns of its own says which is next: `next` gives
// {move,say} or {undo}, and with nothing to say first, the turn is shown straight away. It's all worked out on the game's own cube, so how it's
// being held only changes what's drawn and what the turn's called.
let hints;
const hintSay=(key,...a)=>CubeHint.say(key,({'zh-Hans':'zh'})[locale()]||locale(),...a),hintStars=()=>gameRun?.hint?.stars&&(gameRun.hold||[]).reduce((list,m)=>list.map(v=>starTurn(v,m)),gameRun.hint.stars);
const hintStrip=run=>{const h=run.hint;if(!h?.step)return '';const {at,step}=h,shown=at.move&&gameDrawn(at.move);
 return '<div class="panel gameUsed hintStrip" role="status"><small>'+hintSay(at.own?'name':'way')+'</small><b>'+(at.say&&step===1?at.say.replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'):at.undo?hintSay('undo'):step===1?hintSay(at.stage==='cross'&&!at.stars?'line':at.stage):hintSay('turn',hintSay(shown[0]),shown.replace("'",'′')))+'</b></div>'};
const hintKey=run=>{const name=hintSay('name');return button('gameHint',keyIcon('hint'),'iconKey hintKey','aria-label="'+name+'" title="'+name+'" aria-pressed="'+!!run.hint?.step+'"'+(run.busy||run.locked?' disabled':''))};
function gameHint(){
 const run=gameRun;if(run?.pending)gameFlush(run);if(!run?.o?.hint||gameRun!==run||phase!=='play'||!gameReady())return;
 const state=run.state();let h=run.hint;
 if(!h?.step&&run.o.next){const at=run.o.next();if(!at)return;h=run.hint={step:at.say||at.undo?1:2,at:{...at,own:true}}}
 else if(!h?.step){
  hints??=CubeHint.create({points,turn,lessons:learnAll});
  let at=run.way&&hints.at(run.way,state);
  if(!at){
   const way=hints.plan(state);if(!way)return;
   // One turn off the way, where starting again from here would mean doing a finished part once more.
   const order=['cross','corner','middle','yellow','edges','place','twist'],was=run.taps.length&&(run.taps.at(-2)?.after||run.start);
   if(run.way&&was&&order.indexOf(way.stage)<order.indexOf(run.way.stage)&&hints.at(run.way,was))at={stage:run.way.stage,undo:true};else{run.way=way;at=hints.at(way,state)}
  }
  h=run.hint={step:1,at,stars:at.stars}
 }else if(!h.at.undo)h=run.hint={...h,step:2};
 gameSay(run.o.hint);run.draw();const canvas=box.querySelector('.viewport canvas');
 if(h.step===2)return calm()||canvas.demo(gameDrawn(h.at.move));
 const view=hintView(hintStars());if(view)canvas.glance(view,()=>{},()=>{},250)
}
// Where to look from for both halves of a star, if the piece's half is out of sight. The nearest way that shows them best.
function hintView(stars){
 if(!stars)return null;const way=({n})=>{const p=points[n],k=p.findIndex(v=>Math.abs(v)===2);return [k,Math.sign(p[k])]},sides2=stars.map(way);
 const least=(yaw,pitch)=>{const eye=[Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)];return sides2.map(([k,v])=>eye[k]*v)};
 if(least(.54,.42)[0]>.1)return null;
 return [0,1,-1,2].flatMap(k=>[.42,-.42].map(pitch=>{const yaw=.54+k*Math.PI/2,[a,b]=least(yaw,pitch);return {yaw,pitch,score:(a>.1?2:0)+(b>.1?1:0)-Math.abs(k)*.2-(pitch<0?.1:0)}})).sort((a,b)=>b.score-a.score)[0]
}
// It's over as soon as they turn something. If that brought the star together, it's there whole for a moment. A half turn can be made as two quarters.
function hintTurned(run,turns){
 const h=run.hint;run.hint=null;if(!h?.step||!turns||turns.length>1||!h.at.move)return;
 const m=turns[0],want=h.at.move,stars=h.stars?.map(v=>starTurn(v,m));
 if(want[1]==='2'&&m[0]===want[0]&&m[1]!=='2'){run.hint={step:h.step,at:{...h.at,move:m},stars};return}
 if(m!==want||!h.at.joins||!stars)return;
 const whole=run.hint={stars};setTimeout(()=>{if(run.hint!==whole)return;run.hint=null;if(gameRun===run&&phase==='play')box.querySelector('.viewport canvas')?.again?.()},1700)
}
function gameSpin(canvas,state,move,ms){
 return new Promise(done=>{
  let begin;const step=now=>{
   if(!canvas?.isConnected)return done();
   begin??=now;const t=Math.min(1,(now-begin)/ms);renderCube(canvas,gameSeen(state),move,t*t*(3-2*t),camera);
   if(t<1)requestAnimationFrame(step);else done()
  };
  requestAnimationFrame(step)
 })
}
function gameTurn(move,progress=0){
 const run=gameRun;if(run?.turn)return run.turn(move);if(run?.pending)gameFlush(run);
 if(gameRun!==run||phase!=='play'||!gameReady()||pocketSize(run.state())&&slices.includes(move[0]))return;
 const real=gameReal(move),before=run.state(),last=run.taps.at(-1),turns=gameTurns(before,real);
 // Two quarter turns of one layer, one after the other, are one half turn. The second is part of the first.
 const second=!!last&&!last.second&&last.turns.join()===turns.join(),cost=second?0:slices.includes(move[0])?2:1;
 if(gameSay(run.o.allow,{turns,cost,undo:false})===false){if(gameRun===run&&gameReady()&&run.state()===before)box.querySelector('.viewport canvas')?.refuse(move,progress,before);return}
 const after=turn(before,real);run.ring=null;hintTurned(run,turns);run.taps.push({move:real,cost,second,turns,after});run.draw();
 gameTold(run,{turns,cost,undo:false,half:second?null:turns.length>1?turns:turns[0]},()=>box.querySelector('.viewport canvas').animateTurn(move,progress,1,before),230)
}
function gameUndo(){
 const run=gameRun;if(run?.undo)return run.undo();if(run?.pending)gameFlush(run);
 if(gameRun!==run||phase!=='play'||!gameReady()||!run.taps.length)return;
 const {move,cost,turns}=run.taps.at(-1),back=turns.map(m=>m[1]?m[0]:m+"'"),before=run.state();
 if(gameSay(run.o.allow,{turns:back,cost,undo:true})===false)return;
 run.ring=null;hintTurned(run);run.taps.pop();run.draw();const last=run.taps.at(-1);
 gameTold(run,{turns:back,cost,undo:true,half:last&&!last.second?last.turns.length>1?last.turns:last.turns[0]:null},()=>{const shown=gameDrawn(move);shown&&box.querySelector('.viewport canvas').animateTurn(shown[1]?shown[0]:shown+"'",0,1,before)},190)
}
function gameTold(run,what,show,ms){
 const cube=gameLetters(run.state()),tell=()=>{if(gameRun===run)gameSay(run.o.turned,{...what,cube})};
 if(calm()){feedback.hit('turn');return tell()}
 run.pending=tell;show();run.wait=setTimeout(()=>gameFlush(run),ms)
}
// Learn. The rules, examples and progress sums are in learn.js. A lesson has steps you're led through, then cubes you do alone.
// Only a cube done with no help counts as from memory. Watching never does, and a real cube is the player's own word.
const learnAll=CubeLearn.lessons({points,turn,solved}),learnSkills=['daisy','cross','righty','corner','lefty','middle','yellow','sune','edges','niklas','place','twist'];
// Quicker ways to do something a lesson already teaches: the lesson each one belongs to. They're extra, so they aren't counted with the twelve.
const learnQuick={facing:'corner',bend:'yellow',finish:'place',straight:'cross',pair:'middle',gold:'edges',last:'place'},learnExtra=Object.keys(learnQuick),learnRated=['facing','bend'],learnKnown=k=>!!learnState(k).memory||learnSkills.indexOf(k)<learnFrom();
// What the coach has seen of their finished solves (coach.js). It's kept on this device and only ever used to pick a lesson. `told` is the pick they've had a line about.
// `coachWays` are the quicker ways that come after the lessons, one for each puzzle (coach-methods.mjs), and they can be agreed to or turned down as well.
// What's been said about those has a save of its own. An older copy of the game that's still open writes the coach's other save again without anything it doesn't know.
const coachWays={'2x2':'ortega',pyraminx:'last-edges','3x3':'last-layer'},coachWaysKey='cubeQuest.coach.ways.v1',coachWaysClean=v=>v?.version===1&&v.said&&typeof v.said==='object'?Object.fromEntries(Object.values(coachWays).filter(k=>['yes','no'].includes(v.said[k])).map(k=>[k,v.said[k]])):{},coachWaySaid=p=>coachWaysClean(getItem(coachWaysKey,null))[coachWays[p]];
const coachKey='cubeQuest.coach.v1',coachSaid=(v=getItem(coachKey,null))=>v?.version===1&&v.said&&typeof v.said==='object'?Object.fromEntries([...learnSkills,...learnExtra].filter(k=>['yes','no'].includes(v.said[k])).map(k=>[k,v.said[k]])):{},coachClean=v=>{const said=coachSaid(v||null);return v?.version===1?{solves:CubeCoach.clean(v.solves),told:learnExtra.includes(v.told)?v.told:'',said}:{solves:[],told:'',said:{}}},coachKept=()=>coachClean(getItem(coachKey,null));
// What they've said about its advice. A yes keeps a lesson at the top until it's learnt, and a no stops it being suggested. Neither says they can do it.
const coachPicks=()=>{
 if(!window.CubeCoach)return [];
 const {solves,said}=coachKept(),can=k=>!!learnState(k).memory,picks=learnExtra.filter(k=>said[k]==='yes'&&!can(k)).slice(0,3);
 // The best few, one after another, as if the ones before had been learnt.
 for(let k;picks.length<3&&(k=CubeCoach.suggest(solves,v=>picks.includes(v)||said[v]==='no'||can(v)));)picks.push(k);
 return picks
},coachPick=()=>coachPicks()[0]||'';
const coachSays={facing:'You often do five Rightys. There’s a one-go way',bend:'You often take two goes at the yellow L',finish:'You could move the last corners without any twisting',straight:'You often make a daisy first. You could go straight to the cross',pair:'You often put the corners in, then the edges. You could do both at once',gold:'You often twist the last corners one by one. Sune can turn the whole top yellow',last:'You can turn the top yellow. This is how to finish from there'};
// Told about a finished solve. True if there's something new to say, which is once for each pick.
// How the coach puts what it has seen: the longer way, then the quicker one. Nothing is said about a quicker one it can't be sure of.
const coachNoticed={straight:['You make a daisy before the white cross','You go straight to the white cross'],facing:['You use five Rightys when a white corner faces the front','You put in a white corner that faces the front in one go'],pair:['You put the white corners in, then the edges','You put white corners and their edges in together'],
 bend:['You take two goes at the yellow L','You turn the yellow L into a cross in one go'],finish:['You move the last corners, then twist them','You move the last corners without twisting any'],gold:['You twist the last corners one by one','']};
// What other people call these, so they can be looked up anywhere. Checked against the usual sequences: the quick finish is an A perm, and the last edges are the U perms.
const coachCalled={straight:'cross on the bottom',facing:'white corner inserts',pair:'F2L, or first two layers',bend:'two-look OLL, yellow cross',gold:'two-look OLL, Sune',finish:'A perm',last:'two-look PLL, A perm and U perm'};
// The solves are looked at again from what's been written down, so one they've said not to count isn't one the coach goes by. Any from before solves were written down stay until three have been.
async function coachAgain(){
 if(!window.CubeCoach||!window.SolveLog)return;
 const all=(await SolveLog.turned('3x3')).map(({r,turns})=>({on:r.counted!==false,look:CubeCoach.look(CubeCheck.replay(CubeCheck.solved,r.scramble.split(' ')),turns)})).filter(v=>v.look);if(all.length<3)return;
 const was=coachKept();let solves=[];for(const v of all.filter(v=>v.on).slice(0,12).reverse())solves=CubeCoach.note(solves,v.look);if(JSON.stringify(solves)!==JSON.stringify(was.solves))putItem(coachKey,{...was,version:1,solves})
}
// The other two puzzles' coach, from coach-small.js. It keeps nothing: it goes by the solves that are written down, a dozen at most.
let coachFor='3x3';
const coachPicker=()=>'<div class="gameWays three" style="margin-bottom:11px" role="group" aria-label="'+tr('Puzzle')+'">'+['3x3','2x2','pyraminx'].filter(p=>p==='3x3'||games3.has(p==='2x2'?'solveACube':p)).map(p=>button('learnCoachFor-'+p,puzzleNames[p],'','aria-pressed="'+(p===coachFor)+'"')).join('')+'</div>',
 coachSmall={'2x2':{say:{facing:['You use five Rightys when a white corner faces the front','You put in a white corner that faces the front in one go']},tip:{facing:['','You often do five Rightys. There’s a one-go way']}},pyraminx:{say:{'bottom-edges':['You often set an edge up before you put it in','You put the bottom edges straight in']},tip:{'bottom-edges':['The bottom edges','Look for the ones that go straight in']}}};
const coachWayText={'2x2':['Quicker 2×2','Make one side, then two short steps finish it','Ortega'],pyraminx:['Quicker last edges','One set of turns finishes the last three edges','L3E, or last three edges'],'3x3':['Quicker last layer','Two steps finish the whole last layer','full OLL and PLL']};
// The quicker way to suggest, if their solves show it would save them turns. One they've agreed to stays until they know all of it, and it's never one they've turned down or already know.
const coachWayKnown=p=>{const have=CubeCases.read(getItem(gameKey('cases',p),null)).cases;return k=>have[k]?.s>1},coachWayAll=p=>({'2x2':()=>CubeCases.steps(),'3x3':()=>CubeCases.stepsBig()}[p]?.().flatMap(v=>v.list.map(e=>e.id))||CubeCases.pyra).every(coachWayKnown(p));
async function coachWay(p,rows){
 const said=coachWaySaid(p),knows=coachWayKnown(p);if(said==='no')return null;
 const {recommendMethod}=await import('./coach-methods.mjs'),found=recommendMethod(p,rows,{beginnerComplete:true,disagreed:false});
 if(found&&!found.examples.every(e=>e.cases.every(knows)))return {saved:found.examples[0].saved};return said==='yes'&&!coachWayAll(p)?{}:null
}
const coachWayCard=(p,{saved}={})=>{const [title,text,called]=coachWayText[p],yes=coachWaySaid(p)==='yes';return '<div class="coachAdvice">'+button('learnCoachWay','<span class="hubText"><b>'+title+'</b><small>'+(saved?'It would have saved you '+saved+(saved>1?' turns':' turn')+' on your last solve':text)+'<i>Cubers call it: '+called+'</i></small></span>','hubLead learnAgain learnRateMe')+'<div>'+button('learnCoachWayYes',yes?'✓ You agree':'I agree','','aria-pressed="'+yes+'"')+button('learnCoachWayNo','Not for me')+'</div></div>'};
const coachWayBack=p=>coachWaySaid(p)==='no'?'<h3 class="learnMore">Lessons you turned down</h3>'+button('learnCoachWayAgain','<span class="hubText"><b>'+coachWayText[p][0]+'</b><small>Tap to hear about it again</small></span>','hubLead learnAgain learnRateMe'):'';
// Recommend a real saved example, not a synthetic result or a claim of mastery.
const coachStarter=p=>{
 const e=window.CubeStarters?.pick(p);if(!e)return '';
 const label=CubeStarters.label(p,e.cube,locale()),name=ScrambleNames.saved(p,e.cube);
 return button('learnCoachStarter','<span class="hubText"><b>'+label+' · '+name+'</b><small>'+CubeStarters.tryWords(locale())+'</small></span>','hubLead learnAgain learnRateMe');
};
async function coachOther(p){
 openHub(10,'learnCoach');lesson=null;const head=pageHead('Coach','What I’ve learned about you.')+coachPicker(),foot='<h3 class="learnMore">Help me learn more</h3>'+coachStarter(p)+button('learnCoachSolve','<span class="hubText"><b>Full Solve</b><small>Turn it on screen, your usual way. I watch how you do it</small></span>','hubLead learnAgain learnRateMe')+'</div>';
 draw('Coach',head+foot);let M,list,way=null;
 try{M=await import('./coach-small.js');const D=gameRules[p]||await gameLoad(p);list=[];let n=0;const rows=await SolveLog.turned(p);for(const {r,turns} of rows){if(r.counted===false)continue;const seen=M.look(p,D.replay(D.solved,r.scramble.split(' ')),turns);if(seen)list.unshift(seen);if(++n===12)break}list=list.reduce((a,s)=>M.note(a,s),[]);way=await coachWay(p,rows).catch(e=>{console.error(e);return null})}catch(e){console.error(e);list=null}
 if(phase!=='learnCoach'||coachFor!==p)return;
 if(!list)return draw('Coach',head+'<div class="learnHow"><p role="alert"><b>I can’t look at your solves right now</b></p><p>Nothing has been lost.</p></div>'+foot);
 const {say,tip}=coachSmall[p],n=list.length,left=3-n,seen=M.noticed(p,list),sure=v=>v.quick&&v.of>2&&v.n===v.of,pick=M.suggest(p,list),line=(a,b)=>'<li><div>'+a+'</div> <span>'+b+'</span></li>',panel=(title,rows)=>rows.length?'<h3 class="learnMore">'+title+'</h3><div class="learnHow coachFacts"><ul>'+rows.join('')+'</ul></div>':'';
 draw('Coach',head+panel('Things you’ve mastered',seen.filter(sure).map(v=>line('✓ '+say[v.k][1],'every time')))+panel('What I’ve noticed',seen.filter(v=>!sure(v)).map(v=>line(say[v.k][+v.quick],v.n+' of '+v.of+(v.of===1?' solve':' solves'))))+
  (pick||way?'<h3 class="learnMore">Next steps</h3>':'')+(pick?button('learnCoachLesson','<span class="hubText"><b>'+(tip[pick][0]||tr(learnTalk[pick].title))+'</b><small>'+tip[pick][1]+'</small></span>','hubLead learnAgain learnRateMe'):'')+(way?coachWayCard(p,way):'')+
  (left>0?'<div class="learnHow"><p><b>'+(n?'I don’t know enough yet':'I don’t know you yet')+'</b></p><p>'+(n?'I’ve seen '+n+(n>1?' solves':' solve')+' done the way I teach. '+(left>1?left+' more':'One more')+', and I can pick lessons from how you solve.':'Do a Full Solve the way I teach it, and I’ll learn from it.')+'</p></div>':pick||way?'':'<div class="learnHow"><p><b>Nothing to suggest yet</b></p><p>I’ve watched your last '+n+' solves. Keep going, and I’ll tell you if I spot something.</p></div>')+coachWayBack(p)+foot)
}
// What the coach knows so far and the lessons it would pick, or how to help it find out.
function learnCoach(){
 if(coachFor!=='3x3')return coachOther(coachFor);
 const at=getItem(coachKey,null);coachAgain().then(async()=>{const way=window.SolveLog?await coachWay('3x3',await SolveLog.turned('3x3')):null;if(phase==='learnCoach'&&coachFor==='3x3'&&(way||JSON.stringify(getItem(coachKey,null))!==JSON.stringify(at)))openPage(()=>coachPage(way))}).catch(e=>console.error(e));coachPage()
}
// `way` is the quicker last layer, when their solves show it's worth suggesting. The lessons before it come first.
function coachPage(way=null){
 openHub(10,'learnCoach');syncSolves();lesson=null;
 const {solves:list,said}=coachKept(),n=list.length,picks=coachPicks(),no=learnExtra.filter(k=>said[k]==='no'&&!learnState(k).memory),rate=data.learn?.rate?.place,left=3-n,next=learnNextUp(),card=(id,title,text)=>button(id,'<span class="hubText"><b>'+title+'</b><small>'+text+'</small></span>','hubLead learnAgain learnRateMe');
 const advice=(k,text)=>{const id=[...learnSkills,...learnExtra].indexOf(k),yes=said[k]==='yes';return '<div class="coachAdvice">'+card('learnOpen'+id,tr(learnTalk[k].title),text)+'<div>'+button('learnCoachYes'+id,yes?'✓ You agree':'I agree','','aria-pressed="'+yes+'"')+button('learnCoachNo'+id,'Not for me')+'</div></div>'};
 // Mastered is only what they've shown: the quicker way every time in at least three solves, or a lesson done with no help.
 const seen=CubeCoach.noticed(list).map(v=>({...v,text:coachNoticed[v.k][+v.quick]})).filter(v=>v.text),sure=v=>v.quick&&v.of>2&&v.n===v.of,able=[...learnSkills,...learnExtra].filter(k=>learnState(k).memory),line=(a,b)=>'<li><div>'+a+'</div>'+(b?' <span>'+b+'</span>':'')+'</li>',panel=(title,rows)=>rows.length?'<h3 class="learnMore">'+title+'</h3><div class="learnHow coachFacts"><ul>'+rows.join('')+'</ul></div>':'';
 const mastered=[...seen.filter(sure).map(v=>line('✓ '+v.text,'every time')),...able.map(k=>line('✓ '+tr(learnTalk[k].title),'from memory'))];
 const facts=[...rate===undefined?[]:[line(rate===''?'Rate me says you can solve the whole cube':'Rate me says to start with '+tr(learnTalk[rate].title))],...seen.filter(v=>!sure(v)).map(v=>line(v.text,v.n+' of '+v.of+(v.of===1?' solve':' solves')))],known=mastered.length+facts.length;
 // Once three whole solves have been seen, a beginner's next lesson has nothing to offer. One they've agreed to stays until it's learnt.
 const agreed=learnSkills.find(k=>said[k]==='yes'&&!learnState(k).memory),start=agreed||(left>0&&next&&!picks.length&&(rate!==undefined||learnSkills.some(k=>learnState(k).step))?next:'');
 if(picks.length||start)way=null;else if(!way&&left<=0&&coachWaySaid('3x3')!=='no'&&learnExtra.every(k=>learnState(k).memory)&&!coachWayAll('3x3'))way={};
 draw('Coach',pageHead('Coach','What I’ve learned about you.')+coachPicker()+
  panel('Things you’ve mastered',mastered)+panel('What I’ve noticed',facts)+
  (picks.length||start?'<h3 class="learnMore">Next steps</h3>'+(start?advice(start,learnState(start).step?'Carry on where you were':'The next one for you'):'')+picks.slice(0,start?2:3).map(k=>advice(k,coachSays[k]+'<i>Cubers call it: '+coachCalled[k]+'</i>')).join(''):'')+
  (left>0?'<div class="learnHow"><p><b>'+(known?'I don’t know enough yet':'I don’t know you yet')+'</b></p><p>'+(n?'I’ve seen '+n+(n>1?' solves':' solve')+'. '+(left>1?left+' more':'One more')+', and I can pick lessons from how you solve.':'Do one of these, and I’ll learn from it.')+'</p></div>':picks.length||start?'':way?'<h3 class="learnMore">Next steps</h3>'+coachWayCard('3x3',way):'<div class="learnHow"><p><b>Nothing to suggest yet</b></p><p>I’ve watched your last '+n+' solves. Keep going, and I’ll tell you if I spot something.</p></div>')+
  '<h3 class="learnMore">Help me learn more</h3>'+coachStarter('3x3')+card('learnCoachSolve','Full Solve','Turn it on screen, your usual way. I watch how you do it')+
  card('learnRate','Rate me',rate===undefined?'Solved a real one before? Find out how far you can get':'See if you can get further now')+(no.length?card('learnCoachAgain','Lessons you turned down',no.map(k=>tr(learnTalk[k].title)).join(', ')+'. Tap to hear about them again'):'')+coachWayBack('3x3')+'</div>')
}
function coachSaw(path,turns){
 if(!window.CubeCoach)return false;
 const was=coachKept(),solves=CubeCoach.note(was.solves,CubeCoach.look(CubeCheck.replay(CubeCheck.solved,path),turns)),pick=CubeCoach.suggest(solves,k=>!!was.said[k]||!!learnState(k).memory),fresh=!!pick&&pick!==was.told;
 putItem(coachKey,{...was,version:1,solves,told:pick||was.told});return fresh
}
const learnExtraUp=()=>learnNextUp()?undefined:learnExtra.find(k=>!learnState(k).memory&&coachSaid()[k]!=='no');
let lesson=null,skill='daisy';
const rules=()=>learnAll[skill];
const learnRule=(s,turns)=>lesson.mine&&skill==='daisy'?learnAll.own.daisy(s):rules().advise(s,lesson.start,lesson.goal,turns),isPattern=()=>['righty','lefty','sune','niklas'].includes(skill);
// Righty, Lefty, Sune and Niklas are called by name from their own lesson onwards, never before.
const learnNames=()=>lesson?.rate?[]:skill==='finish'?[['Quick finish',CubeLearn.Finish],['Niklas',CubeLearn.Niklas]]:['gold','last'].includes(skill)?[['Quick finish',CubeLearn.Finish],['Left Sune',CubeLearn.LeftSune],['Sune',CubeLearn.Sune]]:['straight','pair'].includes(skill)?[]:learnQuick[skill]?[['Righty backwards',CubeLearn.Backwards],['Righty',CubeLearn.Righty]]:[['Righty','righty'],['Lefty','lefty'],['Sune','sune'],['Niklas','niklas']].filter(([,k])=>learnSkills.indexOf(k)<=learnSkills.indexOf(skill)).map(([name])=>[name,CubeLearn[name]]);
// A list of turns, split into the patterns that have names and the single turns between them.
const learnParts=list=>{
 const out=[];
 const known=learnNames();
 for(let from=0;from<list.length;){const [name='',p=[0]]=known.find(([,p])=>p.every((m,k)=>m===list[from+k]))||[];out.push({name,from,size:p.length});from+=p.length}
 return out
};
// Inside a pattern, the same turn twice is written as one half turn: U2.
const learnHalves=list=>{const out=[];list.forEach((m,from)=>{const v=out.at(-1);if(v?.m===m){v.m+='2';v.size=2}else out.push({m,from,size:1})});return out};
const learnState=(id=skill)=>{
 // A clock that was wrong and has been put right can leave a date in the future. Start waiting from today instead.
 const b=data.learn?.best?.[id];if(b?.memory>today()){b.memory=today();save()}
 return CubeLearn.standing(data.learn,id,today())
};
// A lesson already started comes first, then the earliest one not yet done from memory.
// Rate me can say to start further on. The lessons before that are still there for anyone who wants them.
const learnFrom=()=>{const p=data.learn?.rate?.place;return p===undefined?0:p===''?learnSkills.length:Math.max(0,learnSkills.indexOf(p))};
const learnNextUp=()=>{const left=learnSkills.slice(learnFrom()).filter(k=>!learnState(k).memory);return left.find(k=>learnState(k).step)||left[0]};
const learnDue=()=>[...learnSkills,...learnExtra].find(k=>learnState(k).due);
const learnLine=()=>{const k=learnNextUp();return tr(k?learnState(k).step?'Carry on':learnTalk[k].title:learnDue()?'Practise again':data.learn?.rate?.place===''?'Solved!':'Remembered')};
function learnSave(kind,ok,on='screen',best={}){
 const day=today(),at=Date.now(),id=at.toString(36)+Math.random().toString(36).slice(2,8).padEnd(6,'0');
 data.learn=CubeLearn.merge(data.learn,{log:kind?{[id]:{skill,kind,on,ok,day,at}}:{},best:{[skill]:{step:0,kept:0,...best}}});
 // The highest point is kept separately, so trimming old attempts can never lower it.
 const s=learnState();data.learn.best[skill].kept=Math.max(data.learn.best[skill].kept,s.kept);save()
}
// The words a newcomer wouldn't know. In a lesson they're underlined, and a tap says what one means, with a picture. English only, like the lessons.
// name, what to look for, what it means, and either the turns to play or the pictures to draw. `keep` picks the stickers that show; the rest are grey.
const spotAt=([x,y,z])=>[x,y,z].filter(v=>!v).length,oneCorner=([x,y,z])=>x>0&&y>0&&z>0,wordBase=['x2','y2'].reduce(turn,solved),wordCube=(keep=()=>true,change={})=>wordBase.map((c,n)=>change[n]??(keep(points[n])?c:'.'));
// Yellow on top and green in front, the way most of the lessons hold it.
// The top corner at the front right: in its place, in its place but twisted, or somebody else's.
const cornerCube=how=>{
 const at=points.flatMap((p,n)=>oneCorner(p)?[n]:[]),away=turn(wordBase,'U'),now=at.map((n,k)=>how==='twisted'?wordBase[at[(k+1)%3]]:how==='away'?away[n]:wordBase[n]);
 return wordCube(p=>p[1]<(pocket()?0:1)||spotAt(p)===2,Object.fromEntries(at.map((n,k)=>[n,now[k]])))
},flower=n=>wordCube(p=>p[1]===2&&spotAt(p)===2,Object.fromEntries(points.flatMap((p,k)=>p[1]===2&&spotAt(p)===1?[k]:[]).slice(-n).map(k=>[k,'W'])));
const wordBook={
 home:{name:'Home',find:/\bhome\b/i,say:'A corner is home when it’s in its own place: its three colours are the same as the three sides it sits between. It can be home and still be twisted.',pics:()=>[['Home',cornerCube()],['Home, but twisted',cornerCube('twisted')],['Not home',cornerCube('away')]]},
 twisted:{name:'Twisted',find:/\btwisted\b/i,say:'A corner that’s in its own place but facing the wrong way, so its colours are on the wrong sides.',pics:()=>[['Twisted',cornerCube('twisted')],['The right way round',cornerCube()]]},
 righty:{name:'Righty',find:/\bRightys?\b/,say:'Four turns: right side up, top to the left, right side down, top to the right. You’ll use it all the time.',turns:'Righty'},
 lefty:{name:'Lefty',find:/\bLeftys?\b/,say:'Righty in a mirror. Left side up, top to the right, left side down, top to the left.',turns:'Lefty'},
 sune:{name:'Sune',find:/\bSunes?\b/,only:3,say:'Seven moves that take the yellow edges round and leave the two layers below alone. Cubers everywhere call it this.',turns:'Sune'},
 niklas:{name:'Niklas',find:/\bNiklas(es)?\b/,say:'Eight turns that swap three corners of the top layer round and leave the fourth where it is. Cubers everywhere call it this.',turns:'Niklas'},
 daisy:{name:'Daisy',find:/\bdaisy\b/i,only:3,say:'Four white edges round the yellow centre, like a flower. It’s an easy halfway step to the white cross.',pics:()=>[['A daisy',flower(4),{pitch:.8}]]},
 petal:{name:'Petal',find:/\bpetals?\b/i,only:3,say:'One white edge next to the yellow centre. Four petals make a daisy.',pics:()=>[['One petal',flower(1),{pitch:.8}],['Four petals',flower(4),{pitch:.8}]]},
 whiteCross:{name:'White cross',find:/\bwhite cross\b/i,only:3,say:'The white centre with four white edges round it. The other colour on each edge matches the centre next to it.',pics:()=>[['Turned over',turn(wordCube(p=>p[1]===-2&&spotAt(p)>0||spotAt(p)===2&&!p[1]||p[1]===-1&&spotAt(p)===1),'x2'),{pitch:.6}]]},
 yellowCross:{name:'Yellow cross',find:/\byellow cross\b/i,only:3,say:'The yellow centre with four yellow edges round it. The corners don’t matter yet.',pics:()=>[['A yellow cross',wordCube(p=>p[1]===2&&spotAt(p)>0),{pitch:.8}]]},
 sequence:{name:'Sequence',find:/\bsequences?\b/i,say:'A few turns that you always do in the same order. Cubers also call it an algorithm, or an alg. This one is Righty.',turns:'Righty'},
 layer:{name:'Layer',find:/\blayers?\b/i,say:'One flat slice of the cube.',pics:()=>pocket()?[['Bottom layer',wordCube(p=>p[1]<0)],['Top layer',wordCube(p=>p[1]>0)]]:[['Bottom layer',wordCube(p=>p[1]<0)],['Middle layer',wordCube(p=>!p[1])],['Top layer',wordCube(p=>p[1]>0)]]},
 edge:{name:'Edge',find:/\bedges?\b/i,only:3,say:'A piece with two colours. There are 12 of them, and each one sits between two corners.',pics:()=>[['The edges',wordCube(p=>spotAt(p)===1)]]},
 corner:{name:'Corner',find:/\bcorners?\b/i,say:'A piece with three colours. There are eight of them, on a big cube or a small one.',pics:()=>[['The corners',wordCube(p=>!spotAt(p))]]},
 centre:{name:'Centre',find:/\bcentres?\b/i,only:3,say:'The square in the middle of a side. It stays put when the sides turn, so it tells you what colour that side will be.',pics:()=>[['The centres',wordCube(p=>spotAt(p)===2)]]},
 letters:{name:'Letters',find:/\b[RUFLDB](?:2\b|′)/,say:'Each letter is a side: R right, L left, U up on top, D down underneath, F front, B back. Turn that side clockwise, as if you were looking straight at it. ′ means turn it the other way, and 2 means turn it twice.',pics:()=>[['Right, up and front',wordCube(),{opening:false,big:true}]]}
};
// How each of them is said in the other languages, to find them there. Righty and the other names, and the letters, are the same everywhere.
// Welsh changes the start of a word, 'wrth ymyl' is beside and not an edge, and 'haen ganol' is a layer and not a centre.
const wordSaid={
 cy:{home:/adref|lle(?:oedd)? cywir/i,twisted:/[dt]h?roelli/i,daisy:/llygad y dydd|lygad y dydd/i,petal:/\b(?:ph|[pb])etal(?:au)?\b/i,whiteCross:/\b(?:ch?|g)?roes wen\b/i,yellowCross:/\b(?:ch?|g)?roes felen\b/i,sequence:/\b(?:d|dd|n)ilyniant(?:au)?\b/i,layer:/\bhaen(?:au)?\b/i,edge:/(?<!wrth )\bymyl(?:on)?\b/i,corner:/\b(?:ch?|g|ngh)orneli?\b/i,centre:/(?<!haen )\b(?:ch?|g)anol\b/i},
 es:{home:/en su (?:propio )?sitio|sus? sitios?(?: correctos?)?/i,twisted:/\bgirad[ao]s?\b/i,daisy:/\bmargarita\b/i,petal:/\bp[eé]talos?\b/i,whiteCross:/\bcruz blanca\b/i,yellowCross:/\bcruz amarilla\b/i,sequence:/\bsecuencias?\b/i,layer:/\bcapas?\b/i,edge:/\baristas?\b/i,corner:/\besquinas?\b/i,centre:/\bcentros?\b/i},
 'zh-Hans':{home:/归位/,twisted:/扭转|朝向/,daisy:/小花/,petal:/花瓣/,whiteCross:/白色十字/,yellowCross:/黄色十字/,sequence:/公式/,layer:/[顶底中]?层/,edge:/棱块/,corner:/角块/,centre:/中心块?/},
 ja:{home:/正しい(?:位置|場所)/,twisted:/ひね[らりるれっ]+|向き/,daisy:/デイジー/,petal:/花びら/,whiteCross:/白い?クロス/,yellowCross:/黄色?い?クロス/,sequence:/(?<!「)手順/,layer:/[上中下]?の?層|[上中下\d]段/,edge:/エッジ/,corner:/コーナー/,centre:/センター/}
};
const wordRight=k=>!pocket()||wordBook[k].only!==3,wordAlone=()=>!!lesson&&!lesson.done&&(lesson.how==='own'||!!lesson.mine&&lesson.solo===lesson.turns.length);
// These pages in the player's language, from learn-words.js. A whole sentence comes before the parts of it, and only an exact match changes, so a saved cube's name never does.
function learnSpeak(){
 const language=locale();if(language==='en'||!window.LearnWords)return;
 const own=language==='cy'?welsh:dictionaries[language],say=text=>LearnWords.find(text,language,tr)??LearnWords.around(text,words=>Object.hasOwn(own,words)?own[words]:undefined);
 const swap=(node,key)=>{const raw=node[key],text=raw.trim();if(!text)return;const out=say(text);if(out!==undefined)node[key]=raw.replace(text,()=>out)};
 // One with coloured dots in it: the dots go back beside their words, wherever those have moved to.
 for(const el of box.querySelectorAll(':has(> .learnColour)')){
  const out=LearnWords.find(el.textContent.trim(),language,tr);if(out===undefined)continue;
  const dots=new Map([...el.querySelectorAll('.learnColour')].map(d=>{const word=say(d.textContent)??d.textContent;d.lastChild.data=word;return [word,d]})),words=[...dots.keys()].sort((a,b)=>b.length-a.length);
  el.replaceChildren(...out.split(RegExp('('+words.join('|')+')')).map(part=>dots.has(part)?dots.get(part).cloneNode(true):part))
 }
 for(const el of box.querySelectorAll('p,li,small,span'))if(el.childElementCount&&!el.querySelector('button,svg,canvas,b + small,i')&&el.firstElementChild.textContent!==el.textContent)swap(el,'textContent');
 const walk=document.createTreeWalker(box,NodeFilter.SHOW_TEXT);for(let node;node=walk.nextNode();)if(!node.parentElement.closest('script,style,svg,[data-do^=learnMineCube]'))swap(node,'data');
 for(const el of box.querySelectorAll('[aria-label]')){const out=say(el.getAttribute('aria-label'));if(out!==undefined)el.setAttribute('aria-label',out)}
}
// The first of each in what's being said, and no more than three while a cube's being turned. Doing one from memory, or having said they'll try it themselves, there's no peeking at how it goes.
function markWords(){
 if(mode!==10)return;
 // A tappable word splits its sentence in two, so the whole sentence is put into their language first.
 learnSpeak();
 for(const part of box.querySelectorAll('.learnSay,.learnHow')){
  let left=part.matches('.learnSay')?3:99;
  for(const [k,{find,turns}] of Object.entries(wordBook)){
   // Some of what's said here is still English in every language, so that's looked for as well.
   const own=wordSaid[locale()]?.[k];
   if(!left)break;if(!wordRight(k)||turns&&wordAlone())continue;
   for(const area of [...part.querySelectorAll('p,li'),part]){
    const walk=document.createTreeWalker(area,NodeFilter.SHOW_TEXT);let node,hit;
    while((node=walk.nextNode())&&!(hit=!node.parentElement.closest('.word,button,svg,.learnRun')&&(own?.exec(node.data)||find.exec(node.data))));
    if(!hit)continue;
    const rest=node.splitText(hit.index),span=document.createElement('span');rest.splitText(hit[0].length);
    span.className='word';span.dataset.word=k;span.tabIndex=0;span.setAttribute('role','button');rest.replaceWith(span);span.append(rest);left--;break
   }
  }
 }
}
let wordFrame;
// A word's own name, kept under its own key so that Home isn't taken for the way back to the start.
const wordName=k=>window.LearnWords?.find('word '+k,locale())??wordBook[k].name,wordCaption=name=>tr(name==='Home'&&locale()!=='en'?'Home (correct corner position)':name);
function openWord(k){
 const d=$('wordBox'),body=$('wordBody'),word=wordBook[k],turns=word?.turns&&CubeLearn[word.turns].reduce((list,m)=>list.at(-1)===m?[...list.slice(0,-1),m+'2']:[...list,m],[]);cancelAnimationFrame(wordFrame);
 $('wordTitle').textContent=word?wordName(k):tr('Cube words');
 const pics=turns?[['',wordCube()]]:word?.pics()||[];
 body.innerHTML=word?'<div class="wordPics">'+pics.map(([name])=>'<figure><canvas width="420" height="420" role="img" aria-label="'+(name?wordCaption(name):wordName(k))+'"></canvas>'+(name?'<figcaption>'+wordCaption(name)+'</figcaption>':'')+'</figure>').join('')+'</div>'+(turns?'<p class="wordTurns">'+turns.map(m=>'<span>'+fancy(m)+'</span>').join('')+'</p>':'')+'<p>'+tr(word.say)+'</p>'+(wordAlone()?'':'<button data-word="">'+tr('All cube words')+'</button>'):
  '<div class="wordList">'+Object.entries(wordBook).filter(([k])=>wordRight(k)).map(([k])=>[k,wordName(k)]).sort(([,a],[,b])=>a.localeCompare(b,locale())).map(([k,name])=>'<button data-word="'+k+'">'+name+'</button>').join('')+'</div>';
 const views=[...body.querySelectorAll('canvas')],size=s=>pocket()?learnShow(s):s;
 const still=()=>pics.forEach(([,s,view],n)=>renderCube(views[n],view?.big?s:size(s),null,0,{yaw:.62,pitch:.5,opening:true,...view}));still();
 if(!d.open)d.showModal();$('wordTitle').tabIndex=-1;$('wordTitle').focus({preventScroll:true});d.scrollTop=0;
 if(!turns||calm())return;
 // Round and round, with a rest on the solved cube so it's clear where it starts.
 const marks=[...body.querySelectorAll('.wordTurns span')],states=turns.reduce((list,m)=>[...list,turn(list.at(-1),m)],[wordCube()]);let from=performance.now()+700,at=-1;
 const tick=now=>{
  if(!d.open||!views[0].isConnected)return;
  const t=Math.max(0,now-from)/620,k=Math.floor(t),done=k>=turns.length;if(done&&t>turns.length+2)from=now+900;
  const on=now<from||done?-1:k,p=Math.min(1,(t-k)/.72);
  if(on!==at){at=on;marks.forEach((m,n)=>m.classList.toggle('now',n===on))}
  renderCube(views[0],size(states[done?turns.length:k]),on<0?null:turns[k],on<0?0:p*p*(3-2*p),{yaw:.62,pitch:.5,opening:true});wordFrame=requestAnimationFrame(tick)
 };
 wordFrame=requestAnimationFrame(tick)
}
$('wordBody').onclick=e=>{const b=e.target.closest('button');if(b)openWord(b.dataset.word)};
box.addEventListener('keydown',e=>{const w=e.target.closest?.('.word');if(w&&['Enter',' '].includes(e.key)){e.preventDefault();e.stopPropagation();openWord(w.dataset.word)}});
// The twelve 3×3 lessons are in every language. The quicker ways, and the other puzzles' lessons, aren't yet.
// What each lesson says. The rules behind it are in learn.js.
const learnTalk={
 daisy:{title:'Daisy',about:'Put four white edges round the yellow centre. It’s the easy way into a white cross.',
  done:['That’s a daisy: four white petals round yellow.','Make room first, then bring the white up.','White underneath takes two turns.','Turn it to the side first, then bring it up.','A whole daisy, from a mixed-up cube.'],
  own:'Make a daisy',ownText:'Put four white petals round the yellow centre. Any way you like.',won:'It’s a daisy.',memory:'You made a daisy with no help. Next, it turns into a white cross.',
  cube:['Turn it into a daisy.','<li>Mix up your cube. Hold it with the <b>yellow centre on top</b>.</li><li>Find an edge with white on it. Bring it up so white is on top, next to yellow.</li><li>If its white faces outwards on the top or bottom layer, turn that side once. Now the side next to it can lift it up.</li><li>If a petal is in the way, turn the top first to make room.</li><li>Do that for all four.</li>','You should see four white petals round a yellow centre.','✓ I made a daisy']},
 cross:{title:'White cross',about:'Turn the daisy’s petals down, one at a time, to make a white cross underneath.',
  done:['One petal is down. White is underneath now, and its side matches the centre.','Match the colour first, then turn it down twice.','Finish one side, then turn the cube to the next.','That’s the white cross, with every side matching.'],
  own:'Make the white cross',ownText:'The daisy is ready. Turn it into a white cross underneath, with every side matching.',mixedText:'This cube is all mixed up. Make a daisy, then turn it into the white cross.',won:'The white cross is done.',memory:'You made the white cross from a mixed-up cube, with no help.',
  cube:['Daisy first, then the cross.','<li>Make a <b>daisy</b> on your cube.</li><li>Look at the side of the front petal. Turn the top until that colour matches the centre below it.</li><li>Turn the front <b>twice</b>. The petal goes underneath.</li><li>Do that for all four, turning the whole cube to reach each side.</li>','Look underneath: there should be a white cross. On every side, the bottom middle colour should match its centre.','✓ I made the cross']},
 righty:{title:'Righty',about:'Four turns that do a lot of work: R U R′ U′. Learn them here, and you’ll use them all the way to a solved cube.',
  done:['That’s Righty: side up, top left, side down, top right.','The same four turns. Your fingers will soon do them without you.','Six Rightys, and the cube is solved again. That’s a good way to practise.'],
  own:'Do a Righty',ownText:'Four turns, from memory.',mixedOwn:'Do three Rightys',mixedText:'Three in a row, without stopping if you can.',won:'That’s Righty.',memory:'You know Righty by heart. Next, it puts the white corners in.',
  cube:['Your cube will tell you if you got it right.','<li>Start with a <b>solved</b> cube.</li><li>Do Righty: <b>R U R′ U′</b>. Right side up, top to the left, right side down, top to the right.</li><li>Do it six times altogether.</li>','If the cube is solved again, you did every turn right.','✓ It’s solved again']},
 corner:{title:'White corners',about:'Use Righty to put the white corners in under the cross.',
  done:['That was one Righty: R U R′ U′.','Same four turns, three times over.','Always line it up first.','Turning the whole cube changes nothing. It just brings the gap to you.','Now you can rescue any white corner.'],
  own:'Put a white corner in',ownText:'Keep the cross, and any corners already in, where they are.',won:'The corner is in.',memory:'You put white corners in with no help. Next time you’re here, see if you still can.',
  // Six Rightys bring a solved cube back to solved, so a real cube can mark this one itself.
  cube:['Righty, until each one drops in.','<li>Make the <b>white cross</b> first, and hold it <b>underneath</b>.</li><li>Find a corner on top with white on it. Its other two colours show which two sides it goes between.</li><li>Turn the whole cube so that place is at the <b>front right</b>. Turn the top until the corner is above it.</li><li>Do <b>Righty</b> until it drops in with white underneath. That’s one, three or five times.</li><li>If no white corner is on top but one is still wrong, it’s <b>stuck</b>. Hold it at the front right and do Righty <b>once</b>. It comes out on top, ready to go in its own place.</li>','The whole white layer should be done, and the bottom row should match the centres on every side.','✓ The white layer is done']},
 facing:{title:'The quick corner',about:'White faces the front? That’s five Rightys, or Righty backwards once: U R U′ R′.',
  done:['One Righty backwards, and it’s in. That would have been five Rightys.','Line it up, check which way white faces, then Righty backwards.','White on the right is still one ordinary Righty. Always look first.','Wherever the gap is, bring it to the front right and look for white.'],
  own:'Put the white corner in',ownText:'Look which way white faces, then choose.',won:'The corner is in.',memory:'You can tell which way to go just by looking. That saves 16 turns every time white faces the front.',
  cube:['Righty, or Righty backwards.','<li>Make the <b>white cross</b> and hold it <b>underneath</b>.</li><li>Bring a white corner above its gap at the <b>front right</b>.</li><li>White faces <b>you</b>: do <b>Righty backwards</b>, <b>U R U′ R′</b>.</li><li>White faces <b>right</b>: do one ordinary <b>Righty</b>.</li><li>White on <b>top</b>: that one still takes three Rightys.</li>','Each corner should drop in with white underneath, and the cross should still be whole.','✓ I used the quick corner']},
 bend:{title:'The quick L',about:'An L doesn’t need two goes. Put Righty backwards between the F and the F′, and it’s a cross in six turns.',
  done:['Straight from an L to the cross. The usual way takes twelve turns.','Point the L to the back and the left first, just as you do now.','A line still wants the ordinary Righty. The quick one would only make an L.','Same shape, any side. Look at the top, not the front.'],
  own:'Make the yellow cross',ownText:'Look for an L or a line, then choose.',won:'The yellow cross is done.',memory:'You can tell an L from a line and pick the right turns. That saves a whole go whenever you see an L.',
  cube:['Righty backwards, between F and F′.','<li>Finish the <b>two lower layers</b> first, with yellow on top.</li><li>If the yellow edges make an <b>L</b>, turn the top until it points to the <b>back and the left</b>.</li><li>Do <b>F</b>, then <b>Righty backwards</b>, <b>U R U′ R′</b>, then <b>F′</b>.</li><li>If they make a <b>line</b>, do the usual <b>F, Righty, F′</b>.</li>','You should see a yellow cross in one go, with the two layers below still whole.','✓ I used the quick L']},
 finish:{title:'The quick finish',about:'All yellow on top, but some corners in each other’s places? Nine turns move them and keep them yellow, so there’s nothing left to twist.',
  done:['Solved, with no twisting at all.','Find the one that’s home and bring it to the front left. For Niklas it’s the front right.','The top wasn’t all yellow, so that one was Niklas, and the twisting comes after.','Some take two. Keep the same corner at the front left for both.'],
  own:'Move the corners home',ownText:'Look at the top first, then choose.',won:'All four corners are home.',memory:'You can spot an all-yellow top and finish the cube from there. It comes up about once in 40 cubes, and saves the whole of the last lesson when it does.',
  cube:['Nine turns, up to three times.','<li><b>Match the yellow edges</b> first.</li><li>Is the <b>whole top yellow</b>, corners as well? If not, use <b>Niklas</b> and then twist the corners, as usual.</li><li>Look for a corner that’s <b>home</b>. If none are, do <b>R′ F R′, B2, R F′ R′, B2, R2</b> once from any side. Then one will be.</li><li>Turn the whole cube so the corner that’s home is at the <b>front left</b>.</li><li>Do <b>R′ F R′, B2, R F′ R′, B2, R2</b>. If the cube isn’t solved, keep hold of it the same way and do it once more.</li>','If the whole top was yellow, the cube should be solved now.','✓ I used the quick finish']},
 gold:{title:'Yellow with Sune',about:'Once the yellow cross is made, one or two Sunes turn the whole top yellow, so there’s no twisting to do at the end. Corners, then edges finishes the cube from there.',
  done:['One Sune, and the top is yellow.','Left Sune is the same thing with your other hand.','Two yellow corners take two goes. The first Sune leaves you with one.','It’s the same with none. Put yellow on the left, and Sune leaves you with one.'],
  own:'Turn the top yellow',ownText:'The yellow cross is made. Count the yellow corners, then choose.',won:'The top is all yellow.',memory:'You can turn the whole top yellow in two goes at most. Now learn Corners, then edges to finish from there.',
  cube:['Count the yellow corners.','<li>Finish the <b>two lower layers</b> and the <b>yellow cross</b>. Don’t match the edges yet.</li><li><b>One</b> yellow corner: turn the top until it’s at the <b>front left</b>. If the corner beside it has yellow <b>facing you</b>, do <b>Sune</b>.</li><li>If it hasn’t, turn the top until the yellow one is at the <b>front right</b> and do <b>Left Sune</b>: L′ U′ L U′ L′ U′ U′ L.</li><li><b>Two</b>: turn the top until the front left corner has yellow <b>facing you</b>. Do <b>Sune</b>, then look again.</li><li><b>None</b>: turn the top until the front left corner has yellow <b>facing left</b>. Do <b>Sune</b>, then look again.</li>','The whole top should be yellow, with the two layers below still whole.','✓ I did it with Sune']},
 last:{title:'Corners, then edges',about:'The top is all yellow. The quick finish puts the corners in place, then Sune and Left Sune together move just the edges. There’s nothing else to learn.',
  done:['The corners are right. They may need the top turning, but that can wait.','When no two match, the first go gives you a side that does.','Sune, then Left Sune. The corners come back, and three edges have moved.','Left Sune, then Sune sends the edges the other way.'],
  own:'Finish the cube',ownText:'The top is all yellow. Look at the corners first, then the edges.',won:'It’s solved!',memory:'You can finish from a yellow top. With Yellow with Sune, the last layer takes about 55 turns. The usual way takes about 69.',
  cube:['Corners, edges, done.','<li>Get the <b>whole top yellow</b> first.</li><li>Look round the sides for <b>two corners the same colour</b> on one side. Turn the top until they’re at the <b>back</b>, and do the <b>quick finish</b>: R′ F R′ B2 R F′ R′ B2 R2.</li><li>If no side has two, do it from <b>anywhere</b>, then look again.</li><li>Now find a side that’s <b>all one colour</b> and turn the top until it’s at the <b>back</b>. If there isn’t one, use any side.</li><li>Does the front middle match the corners on the <b>left</b>? Do <b>Sune</b>, <b>U</b>, <b>Left Sune</b>. If it’s the <b>right</b>, do <b>Left Sune</b>, <b>U′</b>, <b>Sune</b>.</li>','Turn the top if it needs it, and the cube is solved.','✓ I finished it this way']},
 pair:{title:'Two at once',about:'Put a white corner in together with the edge that goes above it. That’s the white layer and the middle layer done at the same time.',
  done:['Both in, with one go.','They don’t have to touch first. Look for two that will meet when the top slides.','Opening the gap once can turn two awkward ones into two that are ready.','If one is stuck in the gap, open it and slide the top. It comes out with a job half done.','That’s all there is to it: take out, get ready, put in.'],
  own:'Finish the first two layers',ownText:'The white cross is made. Put each corner in together with its edge.',won:'The first two layers are done.',memory:'You can put a corner and its edge in together. All four take about 30 turns. One layer at a time takes about 90.',
  cube:['Open, slide, close.','<li>Make the <b>white cross</b> and hold it <b>underneath</b>.</li><li>Find a white corner and the edge with its other two colours. Hold the cube so their gap is at the <b>front right</b>.</li><li>Get both of them on <b>top</b>. If one is stuck in a gap, <b>open</b> that gap, <b>slide</b> the top and <b>close</b> it.</li><li>Do that again until they’re <b>side by side and match</b>, or until one slide will bring them together.</li><li><b>Open</b> their gap, <b>slide</b> them over it and <b>close</b> it. Then find the next two.</li>','You should have the white layer and the middle layer finished together, without putting the corners in first.','✓ I put them in together']},
 straight:{title:'The quick cross',about:'Skip the daisy. Put each white edge straight underneath, in the same order as the colours round the sides, then line them all up at the end.',
  done:['Straight in, with no daisy.','The bottom can turn whenever you like. Bring the gap to the piece, then turn it in.','Only the order matters until the end. One turn of the bottom puts them all right.','A whole cross in about nine turns. Through the daisy it’s about nineteen.'],
  own:'Make the white cross',ownText:'No daisy this time. Put each white edge straight underneath, then line them up.',won:'The white cross is done.',memory:'You can make the white cross without the daisy. It’s how nearly everyone fast starts a cube.',
  cube:['Straight underneath, no daisy.','<li>Mix up your cube. Hold it with the <b>yellow centre on top</b>, so white is underneath.</li><li>Put any white edge into the <b>bottom</b>, with white facing down. The first can go anywhere.</li><li>For the next, look at its other colour. The colours go round the bottom in the <b>same order as the centres</b> go round the sides.</li><li>Turn the <b>bottom</b> until the right gap is under the piece, then turn it in.</li><li>When all four are in, turn the bottom until every side <b>matches its centre</b>.</li>','Look underneath: there should be a white cross, with every side matching its centre, and you never made a daisy.','✓ I used the quick cross']},
 lefty:{title:'Lefty',about:'Righty in a mirror, for your left hand: L′ U′ L U. You’ll need both for the middle layer.',
  done:['That’s Lefty: side up, top right, side down, top left.','Everything Righty does, the other way round.','Six Leftys, and the cube is solved again, just like Righty.'],
  own:'Do a Lefty',ownText:'Four turns, from memory.',mixedOwn:'Do three Leftys',mixedText:'Three in a row, without stopping if you can.',won:'That’s Lefty.',memory:'You know Lefty by heart. Next, Righty and Lefty work together in the middle layer.',
  cube:['Your cube will tell you if you got it right.','<li>Start with a <b>solved</b> cube.</li><li>Do Lefty: <b>L′ U′ L U</b>. Left side up, top to the right, left side down, top to the left.</li><li>Do it six times altogether.</li>','If the cube is solved again, you did every turn right.','✓ It’s solved again']},
 middle:{title:'Middle layer',about:'Righty and Lefty together drop an edge into the middle layer. There’s nothing new to memorise.',
  done:['Opposite way, Righty, turn the cube, Lefty.','To the left, it’s the mirror: opposite way, Lefty, turn the cube, Righty.','Always match the front first. Then see which side its top colour belongs to.','Turn the cube so its colour is at the front, then do the same as before.','Now you can rescue a stuck edge too.'],
  own:'Finish the middle layer',ownText:'One edge is missing. Keep the white layer whole underneath.',mixedText:'Two edges are missing this time. Keep the white layer whole underneath.',won:'The middle layer is done.',memory:'You finished the middle layer with no help. Two layers done, one to go.',
  cube:['Two layers finished, one to go.','<li>Finish the <b>white layer</b> first, and hold it underneath.</li><li>Find an edge on top with <b>no yellow</b>. Turn the top until its side matches the centre below it.</li><li>If it belongs on the right: turn the top the <b>opposite way</b>, to the left, do <b>Righty</b>, turn the whole cube to the left, then do <b>Lefty</b>.</li><li>If it belongs on the left, do the mirror: top the opposite way, to the right, <b>Lefty</b>, turn the cube to the right, <b>Righty</b>.</li><li>If every edge on top has yellow but the middle isn’t finished, one is <b>stuck</b>. Hold it at the <b>front right</b> and do step 3 once. It comes out on top, ready to go in its own place.</li>','The bottom two layers should match all the way round.','✓ Two layers done']},
 yellow:{title:'Yellow cross',about:'Make a yellow cross on top with one extra turn round Righty: F, Righty, F′.',
  done:['A line turns into the cross: F, Righty, F′.','Point the line from left to right first, then it works every time.','An L takes two goes. It turns into a line, and the line turns into the cross.','From nothing to a cross: dot, L, line, cross. The same six turns each time.'],
  own:'Make the yellow cross',ownText:'Keep the two lower layers whole. The yellow corners don’t matter yet.',won:'The yellow cross is done.',memory:'You made the yellow cross with no help, whatever it started as. Next, a new pattern called Sune.',
  cube:['One pattern, up to three goes.','<li>Finish the <b>two lower layers</b> first, with yellow on top.</li><li>Look only at the yellow <b>edges</b> on top. They make a dot, an L, a line or a cross.</li><li>Turn the top so a <b>line</b> goes from left to right, or an <b>L</b> points to the back and the left.</li><li>Do <b>F, Righty, F′</b>. Look again, and repeat until you have a cross.</li>','You should see a yellow cross on top, with the two layers below still whole. If you only ever see one or three yellow edges, an edge has been put in the wrong way round, and no turns can fix that.','✓ I made the yellow cross']},
 sune:{title:'Sune',about:'A new pattern: R U R′ U R U2 R′. It moves the yellow edges round without spoiling anything below.',
  done:['That’s Sune: seven moves, starting and ending with the right side.','The same seven moves. U2 just means U twice.','Six Sunes, and the cube is solved again, just like Righty.'],
  own:'Do a Sune',ownText:'Seven moves, from memory.',mixedOwn:'Do two Sunes',mixedText:'Two in a row, without stopping if you can.',won:'That’s Sune.',memory:'You know Sune by heart. Next, it matches the yellow edges to their sides.',
  cube:['Your cube will tell you if you got it right.','<li>Start with a <b>solved</b> cube.</li><li>Do Sune: <b>R U R′ U R U2 R′</b>. U2 means the top goes round twice.</li><li>Do it six times altogether.</li>','If the cube is solved again, you did every turn right.','✓ It’s solved again']},
 edges:{title:'Match the edges',about:'The yellow cross is on top. Now make its sides match the centres, using Sune.',
  done:['Sune, then one turn of the top. All four sides match.','Turn the top until two sides match, then look where they are.','One at the back and one on the right. Then Sune.','Opposite each other takes two goes. After the first Sune, the two that match are side by side.'],
  own:'Match all four sides',ownText:'Make every side of the yellow cross match its centre.',won:'All four sides match.',memory:'You matched the yellow edges with no help. Only the yellow corners are left. Next, a pattern called Niklas that moves them.',
  cube:['Sune, once or twice.','<li>Make the <b>yellow cross</b> first, with the two lower layers finished.</li><li>Turn the top until <b>two sides</b> of the cross match their centres. If all four match, you’re done.</li><li>If the two are next to each other, hold the cube with one at the <b>back</b> and one on the <b>right</b>. Do <b>Sune</b>, then turn the top once to the left.</li><li>If they’re opposite each other, do <b>Sune</b> from any side, then start again from step 2.</li>','Every side of the yellow cross should match the centre below it.','✓ All four match']},
 niklas:{title:'Niklas',about:'A new pattern: U R U′ L′ U R′ U′ L. It moves three yellow corners round and leaves everything else alone.',
  done:['That’s Niklas: eight turns, with your hands taking it in turns.','The same eight turns. Right side, then left side, with the top moving in between.','Three Niklases, and the cube is solved again.'],
  own:'Do a Niklas',ownText:'Eight turns, from memory.',mixedOwn:'Do two Niklases',mixedText:'Two in a row, without stopping if you can.',won:'That’s Niklas.',memory:'You know Niklas by heart. Next, it takes the yellow corners home.',
  cube:['Your cube will tell you if you got it right.','<li>Start with a <b>solved</b> cube.</li><li>Do Niklas: <b>U R U′ L′ U R′ U′ L</b>.</li><li>Do it three times altogether.</li>','If the cube is solved again, you did every turn right.','✓ It’s solved again']},
 place:{title:'Corners home',about:'Use Niklas to move the yellow corners to their own places. It doesn’t matter yet if they’re twisted.',
  done:['One Niklas, and all four corners are home.','Find the one that’s home, bring it to the front right, then do Niklas.','Sometimes it takes two. Keep the same corner at the front right for both.','With none home, one Niklas from any side brings one home. Then look again.'],
  own:'Move the corners home',ownText:'Put every yellow corner between its own colours. Twisted is fine.',won:'All four corners are home.',memory:'You put all four corners home with no help. One more lesson and you can solve the whole cube.',
  cube:['Niklas, up to three times.','<li><b>Match the yellow edges</b> first.</li><li>Look for a yellow corner that’s <b>home</b>: its three colours match the sides around it, even if it’s twisted.</li><li>Hold that one at the <b>front right</b> and do <b>Niklas</b>, once or twice.</li><li>If none are home, do Niklas from any side first. Then one will be.</li>','Every yellow corner should sit between its own colours. Twisted is fine.','✓ All four are home']},
 twist:{title:'Twist the corners',about:'The last step. Righty twists the yellow corners, two at a time, until the whole cube is solved.',
  done:['Two Rightys, and yellow is underneath.','Four Rightys when yellow faces the front.','You solved it! The mess always sorts itself out on the last corner.'],
  own:'Solve the cube',ownText:'Turn it over, then twist the yellow corners until it’s all solved.',won:'The cube is solved!',memory:'',
  cube:['The last step, then it’s solved.','<li>With all four yellow corners <b>home</b>, turn the cube over so yellow is <b>underneath</b>.</li><li>Hold a twisted corner at the <b>bottom front right</b> and do <b>Righty twice</b>. If yellow isn’t underneath yet, do it twice more.</li><li>Turn <b>only the bottom layer</b> to bring the next twisted corner there, and do the same. The rest will look wrecked. Keep going, and don’t turn the whole cube.</li><li>After the last corner, turn the bottom layer until everything lines up.</li>','If one corner is twisted and everything else is solved, first check that yellow really is underneath the other three. If it is, your cube has been knocked or put together wrongly, and no turns can fix that. Don’t force it. Some cubes can be taken apart and put back properly, so see what the maker says.','✓ I solved my cube!']}
};
// What Rate me asks for at each stage, and what being able to do it means. The cubes come from the lessons.
const rateTalk={
 cross:['Make a white cross underneath','Any way you like. On every side, the cross should match its centre.','You can make a white cross','White cross'],
 corner:['Put a white corner in','Any way you like. Keep the cross, and any corners already in, where they are.','You can finish the white layer','White layer'],
 middle:['Finish the middle layer','Keep the white layer whole underneath.','You can solve two layers','Two layers'],
 yellow:['Make a yellow cross on top','Keep the two layers below whole. The yellow corners don’t matter.','You can make the yellow cross','Yellow cross'],
 edges:['Match the sides of the yellow cross','Make every side of the cross match its centre.','You can match the yellow edges','Edges'],
 place:['Move the yellow corners home','Put each one between its own colours. Twisted is fine.','You can put every corner in its place','Corners home'],
 twist:['Solve the cube','Only the yellow corners are left. Twist them until it’s done.','You can solve a cube!','Solved']
};
// For someone who can already solve one. They aren't told what's being looked for.
Object.assign(rateTalk,{bend:['Make a yellow cross on top','Keep the two layers below whole. Do it the way you always do.'],facing:['Put the white corner in','Keep the cross, and any corners already in. Do it the way you always do.']});
const learnRow=(id,label,value)=>button(id,'<b>'+tr(label)+'</b><span>'+value+'</span><span aria-hidden="true">›</span>');
const learnPicture=()=>{
 const c=box.querySelector('.hubLead canvas');if(!c)return;
 const {example,path}=rules().steps[0],{start,target}=rules().make(example,()=>.5),s=skill==='daisy'||isPattern()?path.reduce(turn,start):start,on=rules().keep(s,target);
 renderCube(c,s.map((v,i)=>on.has(i)?v:'.'))
};
const learnSoon=n=>n===1?'tomorrow':'in '+n+' days';
function learnPage(){
 openHub(10,'learn');syncSolves();lesson=null;
 mineUse('3x3');const small=mineOf('2x2');
 const next=learnNextUp(),due=learnDue(),pick=coachPick(),extra=pick?'':learnExtraUp();skill=next||learnSkills[0];
 const s=learnState(),fresh=!data.learn?.rate&&learnSkills.every(k=>!learnState(k).step);
 draw('Learn',pageHead('Learn','Learn to solve it yourself.')+
  (next?button('learnGo','<canvas width="180" height="180" aria-hidden="true"></canvas><span class="hubText"><b>▶ '+tr(s.step?'Carry on':'Start')+'</b><small>'+tr(learnTalk[next].title)+(s.step?' · step '+Math.min(s.step+1,rules().steps.length)+' of '+rules().steps.length:'')+'</small></span>','hubLead action questStart'):'')+
  (window.CubeCoach?button('learnCoach','<span class="hubText"><b>Coach</b><small>'+(pick?'Picked for you: '+tr(learnTalk[pick].title):coachKept().solves.length||data.learn?.rate?'See what I’ve learned about you':'I’ll watch how you solve, and pick lessons for you')+'</small></span>','hubLead learnAgain learnRateMe'):'')+
  button('learnMine','<span class="hubText"><b>'+(mine?.skill?'Carry on with my cube':'Teach me on my own cube')+'</b><small>'+(mine?.skill?mineLine():'Put it in once, and I’ll help you solve it')+'</small></span>','hubLead learnAgain learnRateMe')+
  button('learnTwo','<span class="hubText"><b>'+(small?.skill?'Carry on with my 2×2':'Teach me on my own 2×2')+'</b><small>'+(small?.skill?'Step '+(mineLists['2x2'].indexOf(small.skill)+1)+' of 4':'The same turns, on a smaller cube')+'</small></span>','hubLead learnAgain learnRateMe')+
  (extra?button('learnOn','<span class="hubText"><b>'+tr(learnTalk[extra].title)+'</b><small>A quicker way to do something you know</small></span>','hubLead learnAgain learnRateMe'):'')+
  (fresh?button('learnRate','<span class="hubText"><b>Solved one before? Rate me</b><small>A few cubes, no clock, to find where to start</small></span>','hubLead learnAgain learnRateMe'):'')+
  '<div class="hubList">'+learnSkills.map((k,n)=>learnRow('learnOpen'+n,(n+1)+'. '+tr(learnTalk[k].title),learnState(k).memory?'✓ '+learnState(k).level:n<learnFrom()&&learnState(k).level==='New'?'Skipped':learnState(k).level)).join('')+
   (fresh?'':learnRow('learnRate','Rate me','Find my place'))+'</div>'+
  '<h3 class="learnMore">Quicker ways</h3><div class="hubList">'+['straight','facing','pair','bend','gold','finish','last'].map(k=>learnRow('learnOpen'+(learnSkills.length+learnExtra.indexOf(k)),tr(learnTalk[k].title),learnState(k).memory?'✓ '+learnState(k).level:learnState(k).step||learnKnown(learnQuick[k])?learnState(k).level:'After '+tr(learnTalk[learnQuick[k]].title))).join('')+'</div>'+
  button('learnLastLayer','<span class="hubText"><b>Quicker last layer</b><small>Every way it can look, and the turns that finish it. Cubers call them PLL and OLL</small></span>','hubLead learnAgain wordsCard')+
  button('learnWords','<span class="hubText"><b>Cube words</b><small>Corner, layer, home, Righty: what they all mean</small></span>','hubLead learnAgain wordsCard')+
  (due?button('learnDue','<span class="hubText"><b>Practise again</b><small>'+tr(learnTalk[due].title)+' · two quick cubes</small></span>','hubLead learnAgain'):'')+
  '</div>');
 learnPicture()
}
function learnSkill(){
 openHub(10,'learnSkill');syncSolves();lesson=null;
 const s=learnState(),last=rules().steps.length,t=learnTalk[skill];
 const say=!s.memory?t.about:s.due?'See if you still have it.':s.next===null?'You’ve remembered this three times. Solving will keep it fresh.':'You’ve got it for now. Come back '+learnSoon(s.next-today())+' to see if it’s stuck.';
 const lead=s.due?['learnCheck','Practise again','Two quick cubes']:s.memory?null:['learnGo',s.step?'Carry on':'Start',s.step?'Step '+Math.min(s.step+1,last)+' of '+last:last+' short steps'];
 draw(t.title,pageHead(t.title,'Learn to solve it yourself.')+
  (lead?button(lead[0],'<canvas width="180" height="180" aria-hidden="true"></canvas><span class="hubText"><b>▶ '+tr(lead[1])+'</b><small>'+lead[2]+'</small></span>','hubLead action questStart'):'')+
  '<div class="learnHow"><p>'+say+'</p>'+(learnQuick[skill]&&!learnKnown(learnQuick[skill])?'<p>This is a quicker way to do part of <b>'+tr(learnTalk[learnQuick[skill]].title)+'</b>. Learn that one first.</p>':'')+'</div>'+
  '<div class="hubList">'+(s.memory?learnRow('learnCheck','On screen',s.level):s.step?learnRow('learnGo','On screen',s.step>=last-1?'Followed':'Started'):'')+
  learnRow('learnCube','On my own cube',s.cube==='done'?'✓ Done':s.cube?'Keep trying':'Not tried yet')+
  (s.step?learnRow('learnFirst','Start the lesson again',''):'')+(mine?.skill?learnRow('learnMine','Carry on with my cube',tr(learnTalk[mine.skill].title)):'')+'</div></div>');
 learnPicture()
}
// A cube of the player's own, solved with the lessons one after another. `start` and `turns` say exactly how far it has got, so it can be left
// at any point and picked up again. It's kept on this device only. Being led through it never counts as knowing a lesson.
// A 2×2 has a place of its own, so one of each can be on the go. It uses the same lessons: a 2×2 is the corners of a 3×3, so the edges and
// centres are made up, always finished, and never drawn. What's left is White corners, a top to line up, Corners home and Twist the corners.
const mineKeys={'3x3':'cubeQuest.teach.v1','2x2':'cubeQuest.teach.2x2.v1'},mineLists={'3x3':learnAll.own.stages,'2x2':['corner','edges','place','twist']};
const mineClean=(v,size)=>{
 try{
  const list=mineLists[size],count={};
  if(v?.version!==1||v.puzzle!==size||typeof v.cube!=='string'||typeof v.start!=='string'||!(v.skill===''||list.includes(v.skill))||!Array.isArray(v.turns)||v.turns.length>2000||!v.turns.every(m=>/^([RLUDFB]'?|y'?|x2)$/.test(m)))return null;
  for(const c of v.start)count[c]=(count[c]||0)+1;
  return v.start.length===54&&[...colours].every(c=>count[c]===9)?{version:1,puzzle:size,led:v.led===true,name:typeof v.name==='string'?v.name.slice(0,60):'',cube:v.cube,skill:v.skill,start:v.start,turns:v.turns,skips:Array.isArray(v.skips)?v.skips.filter(k=>list.includes(k)).slice(0,8):[],begun:v.begun===true}:null
 }catch{return null}
};
const mineLoad=size=>mineClean(getItem(mineKeys[size],null),size);
let mineSize='3x3',mineStages=mineLists['3x3'],mine=mineLoad('3x3');
const mineUse=size=>{if(size!==mineSize){mineSize=size;mineStages=mineLists[size];mine=mineLoad(size)}},mineOf=size=>size===mineSize?mine:mineLoad(size);
// Whether it's a 2×2 being shown: the lesson in hand, or the page about one.
const pocket=()=>lesson?!!lesson.two:mineSize==='2x2';
const pocketAdvice=()=>pocketAdvice.a??=TwoAdvice(CubeLearn);
const learnShow=s=>pocket()?s.map((c,n)=>points[n].includes(0)?'':c):s;
const learnTitle=k=>pocket()&&{corner:'White layer',edges:'Line up the top'}[k]||learnTalk[k].title;
const mineKeep=()=>{try{if(mine)localStorage.setItem(mineKeys[mineSize],JSON.stringify(mine));else localStorage.removeItem(mineKeys[mineSize])}catch{}};
const mineNow=()=>mine.turns.reduce(turn,[...mine.start]);
const mineLine=()=>tr(learnTitle(mine.skill))+' · step '+(mineStages.indexOf(mine.skill)+1)+' of '+mineStages.length;
// Start the stage this cube has reached. It's turned over first if yellow isn't on top.
function mineFrom(state){
 // Once the white layer is whole there may be a top to line up first. The made-up edges are put where they show that, just the once,
 // or a corner or two later it could look as if another way would have been shorter. A cube left somewhere that isn't a step starts afresh too.
 const small=mineSize==='2x2';let over=false;
 if(small&&(['','corner'].includes(mine.skill)&&(!mine.skill||learnAll.own.done('corner',state))||!['',...mineStages].includes(learnAll.own.stage(state)))){const now=pocketAdvice().begin(pocketAdvice().bare(state));if(now)state=now.state;else over=true}
 const m=learnAll.own.upright(state),s=m?turn(state,m):state,was=mineStages.indexOf(mine.skill);mine.skill=over?'':learnAll.own.stage(s);mine.start=s.join('');mine.turns=[];
 // Steps this cube has done by itself. They're said, or it looks as if one's been missed out.
 const now=mineStages.indexOf(mine.skill),passed=now>was+1?mineStages.slice(was+1,now):[];mine.skips=passed.includes('cross')?passed.filter(k=>k!=='daisy'):passed;mine.begun=was>=0;mineKeep()
}
const mineSkips=()=>mine?.skips||[];
// The same cube again carries on where it was. Saved cubes have white on top and red in front, and lessons have yellow on top, with green in front to begin with.
function mineStart({name,cube},size='3x3'){
 mineUse(size);
 if(mine?.cube===cube&&mine.skill){mine.name=name||mine.name;return mineKeep()}
 mine={version:1,puzzle:size,led:false,name:(name||'').slice(0,60),cube,skill:'',start:'',turns:[]};
 if(size==='2x2'){const now=pocketAdvice().begin(cube);if(now)mineFrom(now.state);else mineKeep()}
 else mineFrom(["y'",'x2','y','y'].reduce(turn,readCube(cube)));
 if(!mine.skill)mineNote='That one is already solved. Mix it up first, or choose another.'
}
// A 2×2 has no middles to go by, so say how to hold it by the corner nearest them.
const mineHold=s=>{const at=p=>learnColour(s[points.findIndex(q=>q.join()===p)]);return 'Find the '+at('1,2,1')+', '+at('1,1,2')+' and '+at('2,1,1')+' corner.</b> Hold your cube with it nearest you: '+at('1,2,1')+' on top, '+at('1,1,2')+' in front. It should look like the picture.'};
const pocketAbout={corner:'Righty puts the white corners in underneath, one at a time.',edges:'One turn of the top, so the last corners can go home.',place:'Niklas moves the yellow corners to their own places. It doesn’t matter yet if they’re twisted.',twist:'The last step. Righty twists the yellow corners, two at a time, until it’s solved.'};
const mineText=s=>s.replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';');
let mineSaved=[],mineNote='';
// The lesson to look at for the stage in hand: the pattern it uses, until that's known, then the stage itself.
const mineLesson=()=>{const k=pocket()?{corner:'righty',edges:learnState('niklas').memory?'place':'niklas',place:'niklas'}[mine.skill]:{corner:'righty',middle:'lefty',edges:'sune',place:'niklas'}[mine.skill];return k&&(!learnState(k).memory||pocket()&&mine.skill==='edges')?k:mine.skill};
function learnMine(){
 openHub(10,'learnMine');lesson=null;const small=pocket(),head=small?'My own 2×2':'My own cube';
 if(!mine?.skill&&small){
  const note=mineNote;mineNote='';
  return draw(head,pageHead(head,'I’ll help you solve it, a few turns at a time.')+(note?'<div class="learnHow"><p role="status"><b>'+note+'</b></p></div>':'')+
   button('learnMineScan','<span class="hubText"><b>▶ Put my 2×2 in</b><small>With the camera, or tap in the colours</small></span>','hubLead action questStart')+
   '<div class="learnHow"><p>It’s the corners of a 3×3, so it uses the same turns: Righty and Niklas. If you haven’t met them, you’ll be shown.</p></div>'+button('learnQuickTwo','<span class="hubText"><b>Ortega: quicker 2×2</b><small>Every OLL and PBL, with its turns</small></span>','hubLead learnAgain learnRateMe')+button('learnCoach','<span class="hubText"><b>Coach</b><small>See what I’ve learned about how you solve</small></span>','hubLead learnAgain learnRateMe')+'</div>')
 }
 if(!mine?.skill){
  const note=mineNote;mineSaved=[];mineNote='';try{mineSaved=(window.CubeLibrary?.backup()?.entries||[]).filter(e=>!e.id.startsWith('record-')).sort((a,b)=>b.date-a.date).slice(0,5)}catch{}
  return draw('My own cube',pageHead('My own cube','I’ll help you solve it, a few turns at a time.')+(note?'<div class="learnHow"><p role="status"><b>'+note+'</b></p></div>':'')+
   button('learnMineScan','<span class="hubText"><b>▶ Put my cube in</b><small>With the camera, or tap in the colours</small></span>','hubLead action questStart')+
   (mineSaved.length?'<div class="learnHow"><p>Or use one you’ve saved:</p></div><div class="hubList">'+mineSaved.map((e,n)=>button('learnMineCube'+n,'<b>'+mineText(e.name)+'</b><span></span><span aria-hidden="true">›</span>')).join('')+'</div>':'')+'</div>')
 }
 const state=mineNow(),at=mineStages.indexOf(mine.skill),front=hues[colours.indexOf(state[faceOrder[4][4]])].toLowerCase(),top=hues[colours.indexOf(state[faceOrder[2][4]])].toLowerCase();
 skill=mineLesson();
 draw(head,pageHead(head,mine.name?'Saved as “'+mineText(mine.name)+'”':'I’ll help you solve it, a few turns at a time.')+
  button('learnMineGo','<canvas width="180" height="180" aria-hidden="true"></canvas><span class="hubText"><b>▶ '+(at||mine.turns.length?'Carry on':'Start')+'</b><small>'+mineLine()+'</small></span>','hubLead action questStart')+
  '<div class="learnHow"><p><b>'+(small?mineHold(state):'Hold your cube with '+top+' on top and '+front+' facing you.</b> It should look like the picture.')+'</p><p>'+(small?pocketAbout[mine.skill]:learnTalk[mine.skill].about)+'</p></div>'+
  '<ol class="rateSteps">'+mineStages.map((k,n)=>'<li class="'+(n<at?'won':n===at?'now':'')+'">'+(n<at?'✓ ':'')+tr(learnTitle(k))+'</li>').join('')+'</ol>'+
  '<div class="hubList">'+learnRow('learnMineLesson','See the lesson first',tr(learnTalk[skill].title))+learnRow('learnMineLost','My cube looks different','')+learnRow('learnMineNew','Use a different cube','')+'</div></div>');
 const c=box.querySelector('.hubLead canvas');if(c)renderCube(c,learnShow(state))
}
// Something went wrong on the real cube. Only the player can see it, so the choices are to undo here as well, or to look at it again.
function learnLost(){
 openHub(10,'learnMine');lesson=null;
 draw('My own cube',pageHead('My cube looks different','That happens to everyone.')+'<div class="learnHow"><p><b>Just made a wrong turn?</b> Turn it back on your cube, and carry on.</p><p><b>Not sure what happened?</b> Put your cube in again and I’ll start from how it is now. Nothing is lost: I’ll skip whatever is already done.</p></div>'+
  button('learnMine','I’ve turned it back','action questStart')+'<div class="hubGrid">'+button('learnMineScan','Put my cube in again')+'</div></div>')
}
// `led` says the help has started, not just been looked at. From here on it's a cube they've had help with, saved now or later.
function mineGo(){
 // Someone who knows a quicker way is taken that way.
 skill=learnExtra.find(k=>!['straight','pair','gold','last'].includes(k)&&learnQuick[k]===mine.skill&&learnState(k).memory)||mine.skill;if(!mine.led){mine.led=true;mineKeep()}if(mineSize==='3x3')window.CubeLibrary?.seenCube(mine.cube);
 clearTimeout(lesson?.timer);
 lesson={mine:true,two:mineSize==='2x2',stage:mine.skill,step:rules().steps.findIndex(v=>v.how==='coach'),check:0,mixed:false,how:'coach',start:[...mine.start],target:'',goal:4,path:null,turns:[...mine.turns],pos:0,chain:null,count:0,boost:false,last:'',done:false,helped:false,hint:false,miss:'',on:null,auto:false};
 // Turns that didn't come from following the path, so start again from what they left.
 if(!learnRoute()){mineFrom(learnNow());return mine.skill?mineGo():openPage(learnMine)}
 learnPos();puzzle=['G'.repeat(9),[]];history=[];rawMoves=[];
 phase='play';mode=10;box.hidden=false;homeView();learnPlay();window.scrollTo(0,0)
}
// The turns that belong together from here, by the lesson's own way.
const learnGroup=(s,past)=>{
 // On a cube of their own, turning the cube comes before turning its top. It makes no difference to the cube, and the letters are right from then on.
 const list=learnNextTurns(s,past),setup=c=>c.length&&c.every(v=>v.m[0]==='U'||v.m[0]==='y');if(!learnRouted()||!setup(list))return list;
 // In these lessons the order is what's being taught: find the ones that match, then turn the cube to hold them right.
 if(!lesson.mine&&['edges','place'].includes(skill))return list;
 // The lining up can come in several goes. Add it all together, so the cube turns at most once, and then the top.
 const all=[];let goes=0,q=s,c=list;while(goes<8&&setup(c)){goes++;all.push(...c);q=c.reduce((q,v)=>turn(q,v.m),q);c=learnNextTurns(q,[...past,...all.map(v=>v.m)])}
 const first=all.findIndex(v=>v.m[0]==='U'),mixed=first>=0&&all.slice(first).some(v=>v.m[0]==='y');if(goes<2||goes===2&&!mixed&&first>0)return list;
 const total=f=>all.reduce((n,{m})=>n+(m[0]!==f?0:m.length>1?3:1),0)%4,moves=f=>[[],[f],[f,f],[f+"'"]][total(f)],sides=moves('y'),tops=moves('U');
 if(!sides.length&&!tops.length)return c;
 // The pieces have moved round with the cube, so look again before saying where they are.
 const held=sides.reduce(turn,s),seen=learnNextTurns(held,[...past,...sides]),as=(m,a,k,l)=>({m,a:{...a,half:k>0},twice:l.length>1&&!k}),say=f=>({...all.findLast(v=>v.m[0]===f).a,ring:null,piece:null});
 return [...sides.map((m,k,l)=>as(m,say('y'),k,l)),...tops.map((m,k,l)=>seen.length===l.length&&seen[k].m===m?seen[k]:as(m,say('U'),k,l))]
};
const learnNextTurns=(s,past)=>{
 // Stay with a corner till it's in, as below, whichever way it's done.
 if(lesson.mine&&skill==='facing'){const a=learnRule(s,past);if(a.say==='righty'&&!a.from)return Array(a.goes).fill(CubeLearn.Righty).flat().map((m,k)=>({m,a:{...a,at:k%4},twice:false}))}
 if(skill!=='corner'){
  // Lining a quick corner up is a group of its own, so the Rightys after it are counted together.
  const list=learnAll.chain(s,q=>learnRule(q,q===s?past:[])),cut=lesson.mine&&skill==='facing'?list.findIndex(v=>v.a.say==='righty'):-1;return cut>0?list.slice(0,cut):list
 }
 const a=rules().advise(s),m=a.moves[0]||''; // Stay with one corner until it's in. Part way through, another can look quicker, but changing over is baffling.
 if(a.say==='righty')return Array(a.goes).fill(CubeLearn.Righty).flat().map(m=>({m}));
 return a.say==='lift'?CubeLearn.Righty.map(m=>({m})):m?Array(m.endsWith('2')?2:1).fill({m:m.replace('2','')}):[]
};
const learnLaid=new Set(['daisy','cross','corner','middle','yellow','edges','place','twist']);
const learnRouted=()=>!!lesson?.mine||learnLaid.has(skill)&&!lesson?.rate&&(lesson?.how!=='own'||!!lesson.hint&&!!lesson.laid);
// Lessons are taught a job at a time: one piece, lined up, then the sequence that deals with it. This splits a list of turns into
// those jobs. `core` is where the sequence starts, and `key` says which one it is, so it can be recognised when it comes round again.
function learnSplit(list,from){
 const stage=lesson.stage||skill,raw=learnParts(list).map(p=>({...p,m:list[p.from]})),jobs=[];let k=0;
 while(k<raw.length){
  let a=raw.findIndex((p,n)=>n>=k&&(p.name||stage==='cross'&&p.m[0]==='F')),b=a;
  if(a<0){if(jobs.length){jobs.at(-1).push(...raw.slice(k));break}a=b=raw.length}
  else{
   const {name,m}=raw[a];
   if(stage==='middle'){a--;b+=3}
   else if(stage==='cross')b+=2;
   else{while(raw[b]?.name===name)b++;if(stage==='yellow'&&a>k&&raw[a-1].m[0]==='F'){a--;b++}}
  }
  const job=raw.slice(k,b);job.core=Math.max(0,a-k);job.key=a<raw.length?raw.slice(a,b).find(p=>p.name)?.name||'F':'';jobs.push(job);k=b
 }
 // The same turn twice running is one step, but lining up never runs into the sequence.
 return jobs.map(job=>{
  const parts=[];let core=0;
  job.forEach((p,n)=>{if(n===job.core)core=parts.length;const last=parts.at(-1);if(!p.name&&last&&!last.name&&last.m===p.m&&n!==job.core)last.size++;else parts.push({...p,from:p.from+from})});
  return {parts,core:job.core<job.length?core:parts.length,key:job.key,from:parts[0].from,to:parts.at(-1).from+parts.at(-1).size}
 })
}
// Where the player is: the job in hand, the step they're on, and what's been done before. It's worked out from the turns made,
// so it's the same after leaving and coming back. Nothing if they weren't made by following it.
function learnRoute(turns=lesson.turns){
 const L=lesson,own=learnAll.own,stage=L.stage||skill;
 if(L.path){
  const [job]=learnSplit(L.path,0),k=turns.length,was=own.pieces(stage,L.start),colours=own.pieces(stage,L.path.reduce(turn,L.start)).find(c=>!was.includes(c))||'';
  return k<L.path.length?learnPlace({...job,out:false,got:was.length,again:false,mirror:skill==='middle'&&L.step===1,past:0,start:L.start,colours},[job],turns,{turns:L.path.map(m=>({m})),at:k}):null
 }
 // In a lesson the player can go their own way. Pick up again from the first point that makes sense.
 for(let base=L.mine?0:L.base||0;base<=turns.length;base++){
  const r=learnWalk(turns,base,stage,own);if(r){if(turns===L.turns)L.base=base;return r}
  if(L.mine)return null
 }
 return null
}
const learnOf=parts=>parts.flatMap(p=>p.name?learnPattern(p.name):Array(p.size).fill(p.m)),learnTurning=r=>!!r&&r.at<r.job.lead,learnSide=(s,f=4)=>hues[colours.indexOf(s[faceOrder[f][4]])];
function learnWalk(turns,base,stage,own){
 // Once a step is finished there's nothing more to route, even if there are other turns that would follow on. A daisy can finish with white edges in place underneath.
 // But a Righty is always done to its end. Its last turn only moves the top, and leaving it out would leave the picture a turn behind the cube in their hands.
 const ends=q=>lesson.mine?own.done(stage,q):learnEnds(q);
 {let q=lesson.start,k=0;while(!ends(q)&&k<turns.length)q=turn(q,turns[k++]);if(ends(q)){const last=k&&learnWalk(turns.slice(0,k-1),base,stage,own);
  // In a lesson they can also have finished some way of their own, and then there's no Righty to end.
  if(!last||turns.length>=last.job.to||!lesson.mine&&turns.slice(k-1).some((m,n)=>m!==learnOf(last.job.parts)[k-1-last.job.from+n]))return null}}
 const count=s=>own.pieces(stage,s).length,first=turns.slice(0,base).reduce(turn,lesson.start);
 if(base&&stage==='middle'&&(learnRule(first,[]).say==='broken'||learnRule(first,turns.slice(0,base)).from))return null;
 let s=first,k=base,from=base,got=count(s),list=[],chain=null;const jobs=[],starts=new Map([[base,first]]);
 const add=()=>{const c=learnGroup(s,[...turns.slice(0,from),...list]);list.push(...c.map(v=>v.m));return c};
 const close=()=>{const made=learnSplit(list,from);made.forEach((j,n)=>{j.got=got;j.out=n<made.length-1&&count(s)>got});jobs.push(...made)};
 while(!chain){
  const c=add();if(!c.length)return null;
  const made=turns.slice(k,k+c.length);if(made.some((m,n)=>m!==c[n].m))return null;
  for(const {m} of c)s=turn(s,m);
  if(made.length<c.length)chain={turns:c,at:made.length};
  else{k+=c.length;if(count(s)>got&&!(stage==='twist'&&count(s)===4&&!ends(s))){close();got=count(s);from=k;list=[]}}
 }
 // Once the last piece is in, the rest of the stage is one more turn or two, so it belongs with it.
 while(!ends(s)&&list.length<160){if(count(s)>got&&(count(s)<4||ends(s)||stage!=='twist'))break;if(!add().length)break;s=[...turns.slice(0,from),...list].reduce(turn,lesson.start)}
 // The stage can be finished before the last pattern is. Leave out anything after that.
 let q=turns.slice(0,from).reduce(turn,lesson.start),end=list.length;for(let n=0;n<list.length;n++){q=turn(q,list[n]);if(ends(q)){end=n+1;break}}
 close();
 for(const j of jobs)if(j.to>from+end){j.parts=j.parts.filter(p=>p.from<from+end);j.to=j.parts.length?j.parts.at(-1).from+j.parts.at(-1).size:j.from}
 const all=jobs.filter(j=>j.parts.length),n=all.findIndex(j=>turns.length<j.to),job=all[n];if(!job)return null;
 job.start=turns.slice(0,job.from).reduce(turn,lesson.start);
 // The piece it's about: the one that's in when the job is done, or the one being taken out.
 const whole=[...turns.slice(0,job.from),...list.slice(Math.max(0,job.from-from))],after=whole.slice(0,job.to).reduce(turn,lesson.start),was=own.pieces(stage,job.start);
 job.colours=own.pieces(stage,after).find(c=>!was.includes(c))||'';
 if(job.out){const a=stage==='corner'?rules().advise(job.start):learnRule(job.start,[]);job.colours=stage==='corner'?[...a.corner,'W'].sort().join(''):(a.ring||[]).map(n=>job.start[n]).sort().join('')}
 const other={Righty:'Lefty',Lefty:'Righty'}[job.key],past=all.slice(0,n);
 // The first two steps of the lesson are the sequence and its mirror, so from the third on it's known.
 job.known=!lesson.mine&&stage==='middle'&&lesson.step>1;job.past=n;job.again=past.some(j=>j.key===job.key&&j.key);job.mirror=!job.again&&stage==='middle'&&past.some(j=>j.key===other);
 return learnPlace(job,all,turns,chain)
}
function learnPlace(job,jobs,turns,chain){
 // Any turning of the whole cube comes first, on a page of its own. `lead` is how many steps of it there are, and `ready` how many turns have been made by then.
 job.lead=job.parts.findIndex(p=>!'xy'.includes(p.m[0])||p.name);if(job.lead<0||job.lead>job.core)job.lead=0;
 job.ready=job.lead?job.parts[job.lead].from:job.from;job.held=learnOf(job.parts.slice(0,job.lead)).reduce(turn,job.start);
 const {parts}=job,at=parts.findIndex(p=>turns.length<p.from+p.size),part=parts[at];
 // Which go this is, when the same pattern comes several times running.
 let go=1,goes=1;if(part.name){while(parts[at-go]?.name===part.name)go++;goes=go;while(parts[at+goes-go+1]?.name===part.name)goes++}
 return {job,parts,at,part,chain,go,goes,made:turns.length-part.from}
}
// Stop at the start of each job to say what it is. Anyone who has already begun has seen it.
const learnIntro=r=>!!r&&!lesson.done&&lesson.turns.length===r.job.ready&&lesson.ready!==r.job.ready&&(lesson.mine||r.job.from===(lesson.base||0)||r.job.past>0);
const learnPieces={daisy:'Petal',cross:'White edge',corner:'White corner',middle:'Middle edge'},learnPattern=n=>learnNames().find(([name])=>name===n)[1];
const learnPiece=(colours,kind)=>{const order='WYROGB',c=[...colours].sort((a,b)=>order.indexOf(a)-order.indexOf(b)).map(learnColour);return 'the '+(c.length>1?c.slice(0,-1).join(', ')+' and '+c.at(-1):c[0])+' '+kind};
// Why a petal takes the turns it does: up in one, or to the side first, with room made if a petal's in the way.
// Which side to bring round. The colour says it better than an arrow, and it's true however they turn it.
const mineTurnWords=r=>{const to=mineTurned(r);if(pocket()&&r.part.m!=='x2')return 'Turn your whole cube '+(r.part.size>1?'halfway round':'to the <strong>'+(r.part.m==='y'?'left':'right')+'</strong>')+', as the picture shows.';if(pocket())return 'Turn your cube right over, so '+learnColour(to.top)+' is on top.';return (r.part.m==='x2'?'Turn your cube right over, so '+learnColour(to.top)+' is on top and ':'Turn your whole cube so ')+learnColour(to.front)+' is at the front.'};
// Half way through a middle edge. After a Righty it's always left, and after a Lefty it's always right, so say it as a rule.
const mineMidWords=r=>{
 const was=r.parts[r.at-1]?.name,then=r.parts[r.at+1]?.name,way={y:'left',"y'":'right'}[r.part.m];if(pocket()||!was||!then||!way)return ['Turn the whole cube',mineTurnWords(r)];
 return ['After a '+was+', turn '+way,'Turn the whole cube <strong>'+way+'</strong>, so '+learnColour(mineTurned(r).front)+' is at the front. Then do a <strong>'+then+'</strong>.']
};
const mineTurned=r=>{const s=r.at<r.job.lead?r.job.held:learnOf([r.part]).reduce(turn,learnNow());return {front:s[faceOrder[4][4]],top:s[faceOrder[2][4]]}};
// With the piece drawn beside them and the star on the cube, the steps don't need to spell its colours out.
function mineStepWords(a,words){
 const top='Turn the top '+({U:'one turn to the left',"U'":'one turn to the right',U2:'halfway round'}[a.next]||'until')+(a.half?', once more,':''),stage=lesson.stage||skill;
 if(!/learnColour/.test(words.join('')))return words;
 if(stage==='cross')return a.next?.[0]==='U'?['Match the colour',top+' to make the star whole.']:['Now turn it down','They match. Turn the front twice, and white goes underneath.'];
 if(stage==='corner'&&a.say==='line')return ['Find its gap',top+' so this corner sits above the marked gap.'];
 if(stage==='middle'&&a.say==='meet')return ['Match the front',top+' to make the star whole.'];
 if(stage==='middle'&&a.say==='put'&&a.way)return ['It belongs on the '+a.way,'Its top matches the '+a.way+'. So first turn the top the <strong>opposite way: '+(a.way==='right'?'left':'right')+'</strong>, clear of the gap.'];
 return words
}
function daisyPlan({parts}){
 const steps=parts.filter(p=>!'xy'.includes(p.m[0])),last=steps.at(-1),says=steps.slice(0,-1).map(p=>p.m[0]==='U'?'<strong>make room</strong>':'move it <strong>to the side</strong>'),up=last.size>1?'turn the front twice to bring the white <strong>up</strong>':'bring the white <strong>up</strong>';
 if(!says.length)return last.size>1?'Its white is underneath. Turn the front twice to bring it <strong>up</strong>, next to yellow.':'Bring its white <strong>up</strong> to the top, next to yellow.';
 const first=steps.some((p,n)=>n<steps.length-1&&p.m[0]!=='U')?'White can’t go straight up. ':'There’s a petal in the way. ',list=says.join(', ')+', then '+up+'.';
 return first+list.replace(/^((?:<strong>)?)(.)/,(_,tag,c)=>tag+c.toUpperCase())
}
// What this job is, and whether it's one they've met.
function learnJobWords({job}){
 const stage=lesson.stage||skill,{again,mirror,out,past,colours,got}=job;
 const between=()=>{const c=[...colours].filter(v=>v!=='W'&&v!=='Y').sort((a,b)=>'ROGB'.indexOf(a)-'ROGB'.indexOf(b)).map(learnColour);return c.join(' and ')};
 const goes=job.parts.filter(p=>p.name===job.key).length,times=['','once','twice','three times','four times','five times','six times'][goes]||goes+' times';
 const kind={daisy:'petal',cross:'petal',corner:'corner',middle:'edge',twist:'corner'}[stage],next=(lesson.mine?past||got?'Next ':'First ':['daisy','cross'].includes(stage)?got===3?'Last ':past||got?'Next ':'First ':past?'Next ':stage==='twist'?'First ':'This ')+kind;
 // Only talk about lining up when there's something to line up.
 const lined=job.core>job.lead,ready=job.parts.slice(0,job.core).flatMap(p=>Array(p.size).fill(p.m)).reduce(turn,job.start);
 const same=again?'<strong>Same sequence again</strong>, from a different side.'+(stage==='middle'&&job.parts[job.core]?.name?' The top has already gone the opposite way.':''):'';
 if(stage==='daisy')return [next,daisyPlan(job)+((lesson.mine?past||got:lesson.step)?'':' That makes the <strong>star</strong> whole.'+(daisyNeeds().petals<4?' This cube needs '+oneToFour[daisyNeeds().petals]+'.':''))];
 if(stage==='cross')return [next,again?'<strong>Same again:</strong> '+(lined?'turn the top until the star is whole, then ':'it matches already, so ')+'turn the front twice.':(lined?'Turn the top until the star is whole and the colours match. Then turn':'Its colour matches the centre already. Turn')+' the front twice.'];
 if(stage==='corner'){
  if(out)return ['This corner is stuck','It’s underneath already, but in the wrong place. '+(again?'<strong>The same sequence</strong>':job.key)+' lifts it out. Then it can go where it belongs.'];
  if(rules().advise(ready).say==='lift')return [next,'It’s in its gap, but the wrong way round. '+(again?'<strong>The same sequence</strong>':job.key)+' takes it out and puts it back: '+times+'.'];
  return [next,'It goes in the marked gap'+(again?'. <strong>Same again:</strong> '+(lined?'get it above, then ':'it’s above it, so ')+job.key+', '+times+' this time.':(lined?'. Get it above, then ':', and it’s above it already. ')+(times==='once'?(lined?'one ':'One ')+job.key+' drops it in.':(lined?'do ':'Do ')+job.key+' until it drops in: '+times+'.'))]
 }
 if(stage==='middle'){
  // The end of the last Righty can already have moved the top the opposite way for this one. Then there's nothing to turn first.
  const [a,b]=job.key==='Righty'?['Righty','Lefty']:['Lefty','Righty'],away=job.parts[job.core]?.name?'':'opposite way, ',clear=away?'':' The top has already gone the opposite way.';
  if(lesson.path)return lesson.step?['Now the mirror','It goes in the gap on the <strong>left</strong>, so swap over: opposite way, Lefty, turn the cube, Righty.']:['One edge, one sequence','It goes in the gap on the <strong>right</strong>. One sequence: opposite way, Righty, turn the cube, Lefty.'];
  if(out)return ['This edge is stuck','It’s in the wrong place, or the wrong way round. '+(again||job.known?'<strong>The same sequence</strong>':mirror?'<strong>The mirror</strong>':'The sequence')+' brings it out.'];
  return [next,'No yellow, so it goes in the middle. '+(same?same:job.known&&!past?(lined?'Line it up, then it’s':'It’s')+' <strong>the sequence you know</strong>.'+clear:(mirror?'It’s the other side this time, so <strong>the mirror</strong>: '+a+', then '+b+'.'+clear:(lined?'Line it up, then <strong>one sequence</strong>':'<strong>One sequence</strong>')+' drops it in: '+away+a+', turn the cube, '+b+'.'+clear))]
 }
 if(stage==='yellow')return again?['✓ Closer. Once more','<strong>Same sequence again.</strong> Each go moves it on: a dot, an L, a line, then the cross.']:['Make the yellow cross',(lined?'Line it up, then it’s':'It’s')+' <strong>one sequence</strong>'+(job.parts[job.core].name?': '+job.key+'.':': F, Righty, F′.')+' Don’t worry about the yellow corners.'];
 if(stage==='edges'&&pocket()){
  // With no edges to line up, what shows is how many corners are home. Niklas moves three, so it wants one home, or none.
  const was=pocketHome(job.start).length,now=pocketHome(learnOf(job.parts).reduce(turn,job.start)).length;
  return ['Line up the top','Niklas moves three corners and leaves one alone. '+(was===2?'Two are home now, so it can’t finish them. ':'')+'Turn the top until '+(now===4?'<strong>all four</strong> are home':now?'<strong>just one</strong> is home':'<strong>none</strong> is home')+': '+(now===1?'its two side colours match the sides underneath, even if it’s twisted.':'their colours '+(now?'match':'don’t match')+' the sides underneath.')]
 }
 if(stage==='edges'&&!job.key)return ['Match the yellow edges','They’re in the right order already. Turn the top until each one matches its side.'];
 if(stage==='edges')return again?['✓ Closer. Once more','<strong>Same sequence again</strong>, from a different side.']:['Match the yellow edges',(lined?'Line them up, then <strong>one sequence</strong>: ':'<strong>One sequence</strong>: ')+job.key+'. It moves the yellow edges round and leaves everything below alone.'];
 const a=stage==='place'&&learnRule(job.start,[]);
 if(a&&(a.say==='none'||a.say==='quick'&&!a.goes))return ['Bring the corners home','None of them is home yet. Do <strong>one sequence</strong>, '+job.key+', from any side. Then one will be.'];
 const spot=job.key==='Quick finish'?'front left':'front right';
 if(stage==='place')return again?['✓ Closer. Once more','<strong>Same sequence again.</strong> This time the corner at the '+spot+' is home, so keep that one there.']:['Bring the corners home','The corner at the '+spot+' is home already, so keep it there. Do <strong>one sequence</strong>: '+job.key+(goes>1?', '+times:'')+'.'];
 if(stage==='twist')return [next,again?'<strong>Same again:</strong> bring it round, then Righty, '+times+'. The rest still looks wrong until the last one.':(lined?'Bring it to the front right, then do Righty, '+times:'Do Righty, '+times+', until its yellow is underneath')+'. The rest looks wrong until the end.'];
 return ['','']
}
// The path. It's to read, not to press, so it mustn't look like a row of buttons.
function learnTrail(route,intro){
 const {parts,at,part,job,made}=route,turning=at<job.lead,name=p=>p.name||('xy'.includes(p.m[0])?{y:'⟲',"y'":'⟳',x2:'⇅'}[p.m]+' cube':fancy(p.m)),stage=lesson.stage||skill;
 const row=(label,from,to,kind)=>{
  const runs=[];for(let k=from;k<to;k++){const p=parts[k],v=runs.at(-1);if(p.name&&v?.p.name===p.name)v.n++;else runs.push({p,k,n:1})}
  if(!runs.length)return '';
  return '<div class="trailRow '+kind+'"><b>'+label+'</b><ol>'+runs.map(({p,k,n})=>{const on=!intro&&at>=k&&at<k+n;return '<li class="'+(!intro&&at>=k+n?'trailPast':on?'trailNow':'')+'"'+(on?' aria-current="step"':'')+'><span>'+name(p)+(n>1?on?' '+(at-k+1)+' of '+n:' ×'+n:p.size>1&&!p.name?' ×'+p.size:'')+'</span></li>'}).join('')+'</ol></div>'
 };
 const letters=!intro&&part.name?learnHalves(learnPattern(part.name)).map(v=>'<i class="'+(v.from+v.size<=made?'past':v.from<=made?'now':'')+'">'+fancy(v.m)+'</i>').join(' '):'';
 const seen=job.again||job.known?'Same again':job.mirror?'The mirror':'Sequence';
 const note=(learnPieces[stage]&&!lesson.path&&(lesson.mine||['daisy','cross'].includes(stage))?learnPieces[stage]+' '+(job.got+1)+' of '+(stage==='daisy'?daisyNeeds().petals:4)+(job.out?': get it out':''):'');
 return '<div class="learnTrail'+(parts.some(p=>p.name)?'':' flat')+'">'+(note?'<small>'+note+'</small>':'')+(turning?'':row(job.key?'Line it up':'Turns',job.lead,job.core,''))+(turning?'':row(seen,job.core,parts.length,'trailCore'))+'<div class="trailTurns'+(!intro&&part.name&&learnHalves(learnPattern(part.name)).length>7?' many':'')+'">'+letters+'</div></div>'
}
const mineDone=(p,r)=>'✓ '+(pocket()&&p.m[0]==='y'?'I’ve turned it':'xy'.includes(p.m[0])&&!p.name?(to=>p.m==='x2'?hues[colours.indexOf(to.top)]+' is on top':hues[colours.indexOf(to.front)]+' is at the front')(mineTurned(r)):'I’ve done '+(p.name||fancy(p.m)+(p.size>1?' twice':'')));
// The player has done this step on their own cube, so do it here too.
function mineDid(){
 const L=lesson,r=learnRoute(),p=r?.part;if(L.auto||!p)return;if('xy'.includes(p.m[0])&&!p.name)return mineSpin();
 homeView();
 const list=Array.from({length:p.from+p.size-L.turns.length},(_,k)=>p.name?learnPattern(p.name)[L.turns.length-p.from+k]:p.m);
 L.auto=true;
 const go=()=>{if(lesson!==L||phase!=='play'||L.done)return;const m=list.shift();if(!list.length)L.auto=false;learnTurn(m,0,true);if(list.length)setTimeout(go,calm()?0:260)};go()
}
// The whole cube has been turned. `dx` and `far` say which way a finger dragged the picture and how far round, so it goes on from there.
function mineSpin(dx=0,far=0){
 const L=lesson,r=learnRoute();if(L.auto||L.done||!r)return;
 const lead=learnTurning(r),list=(lead?learnOf(r.parts.slice(0,r.job.lead)).slice(L.turns.length-r.job.from):[r.part.m]),half=list.length===2&&list[0]===list[1],way=dx>0?"y'":'y';
 homeView();if(dx&&!half&&list[0]!==way){const from=learnSeen();L.miss='The other way. It’s gone back.';feedback.miss();learnPlay();box.querySelector('.viewport canvas').refuse(way,far/(Math.PI/2),from);return}
 const before=learnSeen();L.miss='';L.turns.push(...list);L.last='';L.chain=null;if(L.mine){mine.turns=[...L.turns];mineKeep()}L.since=performance.now();learnPlay();feedback.hit('turn');
 // A half turn comes out the same either way round, so it follows the finger.
 const back=half&&dx>0?-1:1;box.querySelector('.viewport canvas').animateTurn(half?list[0][0]+'2':list.at(-1),Math.min(1,far/(half?Math.PI:Math.PI/2))*back,back,list.length>1&&!half?list.slice(0,-1).reduce(turn,before):before)
}
// They've put a piece in without being shown the turns. Catch the picture up, and the next page asks them to compare.
function mineIn(){
 const L=lesson,r=learnRoute();if(L.auto||!r)return;
 L.turns.push(...learnOf(r.job.parts).slice(L.turns.length-r.job.from));
 L.chain=null;L.solo=null;L.last='';mine.turns=[...L.turns];mineKeep();learnPos();feedback.hit('match');
 if(learnPassed())learnDone();else learnPlay()
}
// Rate me looks at what you can do, never how fast. It starts near your own guess and stops as soon as it's sure.
let rated=null;
function learnRate(){
 openHub(10,'learnRate');lesson=null;
 draw('Rate me',pageHead('Rate me','No clock. Just a few cubes.')+
  '<div class="learnHow"><p><b>What can you do on a real cube?</b> A rough guess is fine.</p></div>'+
  (rated&&rated.place===undefined?button('learnRateOn','▶ Carry on where I was','action questStart'):'')+
  '<div class="hubList rateList">'+[['learnRate3','I can solve the whole cube'],['learnRate2','I can solve two layers'],['learnRate1','I can do one side'],['learnRateNever','I’ve never solved one']].map(([id,t])=>learnRow(id,t,'')).join('')+'</div></div>')
}
function rateCube(warm=false){
 const [id]=CubeLearn.stages[rated.at];skill=warm?'twist':id;
 // The warm-up is two turns from solved. It's there to show how the cube turns, so nothing about it is kept.
 const {start,target,goal}=warm?{start:["F","R"].reduce(turn,turn(solved,'x2')),target:'',goal:4}:rules().fresh(true);
 clearTimeout(lesson?.timer);
 lesson={rate:warm?'warm':id,step:rules().steps.length-1,check:0,mixed:true,how:'own',start,target,goal,path:null,turns:[],pos:0,chain:null,count:0,boost:false,last:'',done:false,helped:false,hint:false,miss:'',on:null};
 puzzle=['G'.repeat(9),[]];history=[];rawMoves=[];
 phase='play';mode=10;box.hidden=false;homeView();learnPlay();window.scrollTo(0,0)
}
function rateStart(at){rated=CubeLearn.rating(at);rateCube(true)}
function rateNext(how){
 if(learnQuick[lesson.rate])return how==='another'?rateMore():rateMoreNext(how);
 if(lesson.rate==='warm')return rateCube();
 const at=rated.at;rated=CubeLearn.rate(rated,how);
 // Two done with no help is what From memory means in the lessons too, so it counts there.
 if(how==='did'&&rated.got[at]===2)learnSave('',true,'screen',{step:rules().steps.length,memory:today()});
 if(rated.place===undefined)return rateCube();
 ratePlace(rated.place);rateDone()
}
// Someone who can solve the whole cube has nothing left to find in the twelve lessons. So look at how they do two cases that have a quicker way.
function rateMore(at=rated.more){
 rated.more=at;if(!at)rated.quick={};skill=learnRated[at];const {start,target,goal}=rules().fresh(false);
 clearTimeout(lesson?.timer);
 lesson={rate:skill,step:rules().steps.length-1,check:0,mixed:true,how:'own',start,target,goal,path:null,turns:[],pos:0,chain:null,count:0,boost:false,last:'',done:false,helped:false,hint:false,miss:'',on:null};
 puzzle=['G'.repeat(9),[]];history=[];rawMoves=[];
 phase='play';mode=10;box.hidden=false;homeView();learnPlay();window.scrollTo(0,0)
}
function rateMoreNext(how){
 rated.quick[lesson.rate]=how!=='did'?0:lesson.long?learnHalves(lesson.turns.slice(lesson.turns.findIndex(m=>!'Uy'.includes(m[0]))).filter(m=>m[0]!=='y')).length:-1;
 if(rated.more+1<learnRated.length)return rateMore(rated.more+1);
 rated.more=undefined;clearInterval(tick);phase='learnt';lesson=null;feedback.hit('finish');
 const todo=learnRated.filter(k=>rated.quick[k]>=0),best={facing:4,bend:6},what={facing:'the white corner',bend:'the yellow L'};
 draw('Rate me','<div class="stageWin rateWin"><h2 id="soloHeading">'+(todo.length?'There’s a quicker way':'Nothing to add')+'</h2><p>'+(todo.length?todo.map(k=>(rated.quick[k]?'You did '+what[k]+' in '+rated.quick[k]+' turns.':'You left '+what[k]+'.')+' It can be done in '+best[k]+'.').join('</p><p>'):'You did both of them the quick way already.')+'</p>'+
  (todo.length?button('learnOpen'+(learnSkills.length+learnExtra.indexOf(todo[0])),'▶ '+tr(learnTalk[todo[0]].title),'action questStart')+(todo[1]?button('learnOpen'+(learnSkills.length+learnExtra.indexOf(todo[1])),tr(learnTalk[todo[1]].title),'stageEnd'):''):button('solves','Try Par Five Solve','action questStart'))+button('learn','Back to Learn','stageEnd')+'</div>')
}
function ratePlace(place){data.learn=CubeLearn.merge(data.learn,{rate:{place,at:Math.max(Date.now(),(data.learn?.rate?.at||0)+1)}});save()}
function rateDone(){
 clearInterval(tick);phase='learnt';lesson=null;feedback.hit('finish');
 const {reached}=rated,ids=CubeLearn.stages.map(([id])=>id),next=learnNextUp(),name=next&&learnSkills.indexOf(next)>learnSkills.indexOf('righty')&&learnState('righty').level==='New'?' <span>You’ll meet the name <b>Righty</b>. That’s R U R′ U′.</span>':'',title=reached?rateTalk[ids[reached-1]][2]:'Let’s start at the beginning',word=ids.some((_,i)=>i<reached&&rated.real[i]);
 draw('Rate me','<div class="stageWin rateWin"><h2 id="soloHeading">'+title+'</h2><ol class="rateSteps">'+ids.map((id,i)=>'<li class="'+(i<reached?'won':i===reached?'now':'')+'">'+(i<reached?'✓ ':'')+rateTalk[id][3]+'</li>').join('')+'</ol><p>'+
  (!next?'<span>You know every step of the beginner’s way. If you’d like to see how it’s taught here, all the lessons are open.</span>':'<span>Your next lesson is <b>'+learnTalk[next].title+'</b>.</span> <span>'+learnTalk[next].about+'</span>'+name)+(word?' <span>I’ve taken your word for what you can do on a real cube.</span>':'')+'</p>'+
  (!next?button('learnRateMore','Is there a quicker way?','action questStart')+button('solves','Try Par Five Solve','stageEnd')+button('learn','See the lessons','stageEnd'):button('learnOn','▶ '+(learnState(next).step?'Carry on with ':'Start ')+learnTalk[next].title,'action questStart')+
   button('learn','Choose a different lesson','stageEnd'))+
  (reached?button('learnRateNever','Start from the beginning instead','stageEnd'):'')+'</div>')
}
function learnGo(step,check=0){
 const plan=rules().steps[step],alone=plan.how==='own'||check>0,mixed=check>0||learnState().own>0;
 const {start,target,goal}=alone?rules().fresh(mixed):rules().make(plan.example);
 // Step by step, the turns are known from the start.
 const path=!alone&&plan.path||null;
 clearTimeout(lesson?.timer);
 lesson={step,check,mixed,opens:!alone&&!step,how:alone?'own':plan.how,start,target,goal,path,turns:[],pos:0,chain:null,count:0,boost:false,last:'',done:false,helped:false,hint:false,miss:'',missed:check?lesson?.missed:false,due:check?lesson?.due??learnState().due:false,on:alone?null:rules().keep(start,target)};
 puzzle=['G'.repeat(9),[]];history=[];rawMoves=[];
 phase='play';mode=10;box.hidden=false;homeView();learnPlay();window.scrollTo(0,0)
}
const learnNow=(turns=lesson.turns)=>turns.reduce(turn,lesson.start);
// Grey out what doesn't matter yet. Stickers are followed by number, so the right ones stay coloured as they move.
function learnSeen(turns=lesson.turns){
 const state=learnNow(turns);if(!lesson.on)return learnShow(state);
 const from=turns.reduce(turn,points.map((_,i)=>i));return state.map((c,i)=>lesson.on.has(from[i])?c:'.')
}
const rightyWords=['right side up','top to the left','right side down','top to the right'],fancy=m=>m.replace("'",'′');
const learnColour=c=>'<span class="learnColour">'+dot(colours.indexOf(c))+hues[colours.indexOf(c)].toLowerCase()+'</span>';
// The turns in hand: a Righty, or everything it takes to deal with one piece. `help` says how much of it is shown, from 1 to 5.
function learnChain(){
 const L=lesson,plan=rules().steps[L.step];
 if(L.path){
  const size=plan.size||L.path.length,from=Math.floor(Math.min(L.turns.length,L.path.length-1)/size)*size;
  return {turns:L.path.slice(from,from+size).map(m=>({m})),at:L.turns.length-from,help:L.boost?1:plan.help[Math.min(from/size,plan.help.length-1)]}
 }
 // After an odd way round there may be no route to pick up. The lesson's own rules, below, still know what's next.
 const way=!L.chain&&learnRouted()&&learnRoute();if(way||!L.chain&&learnRouted()&&(L.mine||learnPassed()))L.chain={...way?.chain||{turns:[],at:0},help:plan.help?.[Math.min(L.count||0,plan.help.length-1)]??1};
 if(!L.chain){
  if(skill==='corner'){
   const a=learnAdvice(),righty=['finish','righty','lift'].includes(a.say),m=a.next||'';
   L.chain={turns:righty?CubeLearn.Righty.map(m=>({m})):m?Array(m.endsWith('2')?2:1).fill({m:m.replace('2','')}):[],at:righty?L.pos:0,help:plan.help?.[Math.min(L.count,plan.help.length-1)]}
  }else{const now=learnNow();L.chain={turns:learnAll.chain(now,s=>learnRule(s,s===now?L.turns:[])),at:0,help:plan.help?.[Math.min(L.count,plan.help.length-1)]}}
 }
 return L.hint||L.boost||L.mine?{...L.chain,help:1}:L.chain
}
// Turns to the end of the example by the lesson's own way.
function learnLeft(s){
 let n=0;
 while(!learnEnds(s)){const {moves}=learnRule(s);if(!moves.length||n>90)return Infinity;for(const m of moves){s=turn(s,m);n+=m.endsWith('2')?2:1}}
 return n
}
function learnFollowChain(move){
 const L=lesson,c=L.chain;
 if(L.path){if(L.turns.length%(rules().steps[L.step].size||L.path.length)===0)L.boost=false;return}
 if(!c)return;
 if(move===c.turns[c.at]?.m){
  if(++c.at<c.turns.length)return;
  if(move[0]!=='y')L.count++;
  L.chain=null;L.boost=false;return
 }
 // Another way is fine if it gets nearer. If it doesn't, bring the help back.
 L.chain=null;if(learnLeft(learnNow())>=learnLeft(learnNow(L.turns.slice(0,-1))))L.boost=true
}
function learnAdvice(){
 const {turns,pos,path}=lesson;
 if(!path&&skill!=='corner'){
  const {turns:list,at}=learnChain(),t=list[at];if(!t)return learnRule(learnNow(),turns);
  // The words go with the turn that's next, not with where the help began.
  const here=isPattern()&&learnRule(learnNow(),turns);
  return {...here&&here.say==='pattern'?here:t.a,next:t.twice?t.m+'2':t.m}
 }
 if(path&&turns.length>=path.length)return {say:'complete',pos:4};
 if(path&&['middle','yellow','edges','place','twist','bend','facing','finish'].includes(skill))return {...learnRule(lesson.start),at:turns.length,next:path[turns.length]};
 if(path&&isPattern())return {...learnRule(learnNow(),turns),next:path[turns.length]};
 if(path)return {...skill==='corner'?{}:rules().advise(learnNow()),say:'follow',next:path[turns.length],pos:turns.length%4};
 // On a cube of the player's own, a stray turn can look like the start of a Righty. Only finish one that puts the cross back.
 if(pos&&(!lesson.mine||learnAll.own.done('cross',CubeLearn.Righty.slice(pos).reduce(turn,learnNow()))))return {say:'finish',next:CubeLearn.Righty[pos],pos};
 const a=rules().advise(learnNow());return {...a,next:a.moves[0],pos:0}
}
// Which way a turn goes, in words. The keys show the letters.
const learnWay={R:'right side up',"R'":'right side down',U:'top to the left',"U'":'top to the right',F:'front to the right',"F'":'front to the left',L:'left side down',"L'":'left side up',D:'bottom to the right',"D'":'bottom to the left',B:'back to the left',"B'":'back to the right',y:'turn the cube left',"y'":'turn the cube right',x2:'turn it over'};
// Once the letters have gone, the words stop naming the turn as well.
function petalWords(a,how){
 const turnTop={U:'one turn to the left',"U'":'one turn to the right',U2:'halfway round'}[a.next],way=how?' Turn the '+learnWay[a.next?.replace('2','')]+'.':'';
 return {
  follow:skill==='daisy'?['One petal is missing','This white edge is ready to go up, next to yellow.'+way]:
   lesson.turns.length?['And once more','Turn the front again. The petal goes right underneath.']:['Turn this petal down','Its side is '+learnColour(learnNow()[a.ring?.[1]]||'B')+', the same as the centre below it. So turn the front twice: F, then F again.'],
  complete:['That’s it',''],
  find:['Turn the whole cube','The next white edge is on another side. Watch where it is, then bring it round to the front.'],
  room:['Make room first','There’s a petal in the way. Turn the top '+(how?turnTop+' ':'')+'to move it.'],
  up:['Bring the white up',(a.next==='F'?'It’s on the left side, facing away from you. It lands on top, next to yellow.':'White lands on top, next to yellow.')+way],
  under:a.half?['And once more','Turn the front again to bring the white to the top.']:['White is underneath','It’s under the front edge, facing down. '+(how?'Turn the front twice to bring it all the way up to the top.':'Bring it all the way up to the top.')],
  low:['White is low down','It would land the wrong way round. Move it to the side first.'+way],
  high:['White is facing you, not up','It’s on the top layer but the wrong way round. Move it to the side first.'+way],
  match:['Match the colour',a.colour?'Find the petal with '+learnColour(a.colour)+' on its side. Turn the top '+(how&&!a.half?turnTop+' so':'until')+' it’s above the '+learnColour(a.colour)+' centre.':''],
  drop:a.half?['And once more','Turn the front again. The petal goes right underneath.']:['Now turn it down',a.colour?'The petal’s side matches the '+learnColour(a.colour)+' centre. '+(how?'Turn the front twice, and white goes underneath.':'Send the white underneath.'):''],
  again:['And once more','Turn the front again. The petal goes right underneath.'],
  next:['On to the next side','This side is done. Turn the whole cube to the side that isn’t.'],
  done:['That’s it','']
 }[a.say]
}
const learnSay=m=>'Turn the '+learnWay[m]+': '+fancy(m)+'.';
function patternWords(a,how){
 const L=lesson,t=learnTalk[skill].title,size=CubeLearn[t].length,before=rules().steps[L.step].example?.before||0;
 if(a.say==='lost')return ['Not quite','That isn’t part of '+t+'. Undo until you’re back on track.'];
 if(a.say!=='pattern')return ['That’s it',''];
 const head=!L.path?t:rules().steps[L.step].size?t+' '+(before+Math.floor(L.turns.length/size)+1)+' of '+rules().all:before?'And again':'This is '+t;
 const say={righty:['First the right side goes up','Then the top goes to the left','The right side comes back down','And the top goes back to the right'],
  lefty:['First the left side goes up','Then the top goes to the right','The left side comes back down','And the top goes back to the left'],
  sune:['First the right side goes up','Then the top goes to the left','The right side comes back down','The top goes to the left again','The right side goes up again','Now the top goes round twice. That’s U2. The first one','And the second half of U2','Last, the right side comes back down'],
  niklas:['First the top goes to the left','The right side goes up','The top comes back to the right','Now the left side goes up','The top goes to the left again','The right side comes down','The top comes back to the right','Last, the left side comes down']}[skill][a.from];
 const intro={righty:'Four turns with your right hand. ',lefty:'Righty in a mirror, with your left hand. ',sune:'It starts like Righty, then goes its own way. ',niklas:'Your hands take it in turns for this one. '}[skill];
 return [head,(a.from||before||!L.path?'':intro)+say+(how?': '+fancy(a.next||''):'')+'.'+(rules().steps[L.step].size&&!a.from&&L.turns.length<size?' Do '+(rules().all===3?'three':'six')+' in a row and see what happens.':'')]
}
function middleWords(a,how){
 const [side,top]=(a.pair||[]).map(learnColour),right=a.way==='right',names=right?['Righty','Lefty']:['Lefty','Righty'],at=a.at??a.from??0,turnTop={U:'one turn to the left',"U'":'one turn to the right',U2:'halfway round'}[a.next];
 if(a.say==='put'||a.say==='out'){
  if(at===0)return a.say==='out'?['One is stuck',(learnRouted()?'':'This edge is in the wrong place or the wrong way round. ')+'The same turns bring it out. '+(how?learnSay(a.next):'')]:
   ['It belongs on the '+a.way,'Its top is '+top+', like the centre on the '+a.way+'. First turn the top away from there'+(how?', to the '+(right?'left':'right')+': '+fancy(a.next):'')+'.'];
  if(at===5)return ['Turn the whole cube','That was '+names[0]+'. Now bring the gap round to the '+(right?'left':'right')+', ready for '+names[1]+'.'];
  const name=names[+(at>5)];
  return at===1||at===6?['Now '+name,(at===1?a.say==='put'?'It belongs on the '+a.way+', and the top is out of the way. ':'The four turns you know. ':'The mirror of the last one'+(a.say==='out'?'. ':', and the edge drops in. '))+(how?learnSay(a.next):'')]:[name,how?learnSay(a.next):'Keep going.']
 }
 return {
  face:['Find its side','No yellow, so it goes in the middle. Turn the whole cube until '+side+' is at the front.'],
  meet:['Match the front',(learnRouted()?'':'No yellow on it, so it goes in the middle. ')+'Turn the top '+(how?turnTop+' so':'until')+' its '+side+' side meets '+side+'.'],
  findStuck:['One is stuck',(learnRouted()?'':'An edge in the middle layer is in the wrong place or the wrong way round. ')+'Turn the whole cube until it’s at the front right.'],
  broken:['The white layer is out of place','Undo until the white layer is whole again, then try from there.'],
  complete:['That’s it',''],done:['That’s it','']
 }[a.say]
}
function yellowWords(a,how){
 const at=a.at??a.from??0,turnTop={U:'one turn to the left',"U'":'one turn to the right',U2:'halfway round'}[a.next];
 if(a.say==='crown'){
  if(at===0)return [{dot:'Just a dot',bend:'An L, at the back and left',line:'A line, left to right'}[a.shape],{dot:'No yellow edges on top yet. F, Righty, F′ makes an L.',bend:'F, Righty, F′ turns an L into a line.',line:'F, Righty, F′ turns a line into the cross.'}[a.shape]+(how?' First, '+learnWay[a.next]+': '+fancy(a.next)+'.':'')];
  if(at===5)return ['Put the front back','That was Righty. '+(how?learnSay(a.next):'One turn to finish.')];
  return at===1?['Now Righty','The front stays turned while you do it. '+(how?learnSay(a.next):'')]:['Righty',how?learnSay(a.next):'Keep going.']
 }
 return {
  point:a.shape==='line'?['You have a line','Turn the top '+(how?turnTop+' so':'until')+' the line goes from left to right.']:['You have an L','Turn the top '+(how?turnTop+' so':'until')+' its two ends are at the back and the left.'],
  broken:['The lower layers are out of place','Undo until they’re whole again, then try from there.'],
  complete:['That’s it',''],done:['That’s it','']
 }[a.say]
}
function edgeWords(a,how){
 const at=a.at??a.from??0,turnTop={U:'one turn to the left',"U'":'one turn to the right',U2:'halfway round'}[a.next],[one,two]=(a.pair||[]).map(learnColour);
 if(['sune','across'].includes(a.say)){
  if(at===8)return ['One more turn of the top','That was Sune. '+(how?learnSay(a.next):'One turn and all four sides match.')];
  if(at)return ['Sune',at===5&&how?'Turn the top to the left twice: U2.':at===6&&how?'And once more, to finish the U2.':how?learnSay(a.next):'Keep going.'];
  return a.say==='sune'?['Now Sune','The two that match are at the back and on the right. '+(how?learnSay(a.next):'')]:['They’re opposite each other','Do Sune from here. After that, two that are side by side will match. '+(how?learnSay(a.next):'')]
 }
 return {
  match:a.half?['And once more','Turn the top to the left again.']:a.all?['They’ll all match','Turn the top '+(how?turnTop+' and':'until')+' all four sides match their centres.']:['Find two that match','Turn the top '+(how?turnTop+'. Then the ':'until the ')+one+' and '+two+' sides match their centres.'],
  hold:['Two match, side by side','Turn the whole cube '+(how?{y:'to the left',"y'":'to the right',y2:'halfway round'}[a.next]+' so':'until')+' one is at the back and the other is on the right.'],
  broken:['The yellow cross is out of place','Undo until the cross and both lower layers are whole again, then try from there.'],
  complete:['That’s it',''],done:['That’s it','']
 }[a.say]
}
function twistWords(a,how){
 const at=a.at??a.from??0,next=how&&a.next?learnSay(a.next):'',way={D:'to the right',"D'":'to the left',D2:'halfway round'}[a.next];
 if(a.say==='twist'){
  if(at%4)return ['Righty',next+(a.messy||at>1?' Never mind how the rest looks. It comes back at the end.':'')];
  if(at)return ['Righty again','They always come in twos. '+next];
  return ['Twist this corner',(a.goes===2?'Yellow faces right, so it takes two Rightys to put it underneath. ':'Yellow faces the front, so it takes four Rightys to put it underneath. ')+next]
 }
 return {
  over:['Turn the cube over','Righty twists the corner at the bottom, so yellow has to go underneath. Press Turn it over.'],
  next:a.half?['And once more','Turn the bottom the same way again.']:['Bring the next one round','It looks a mess: that’s normal. Turn just the bottom, '+(how?way:'until the next twisted corner is at the front right')+'.'],
  line:a.half?['And once more','Turn the bottom the same way again.']:['One last thing','Turn the bottom '+(how?way+' to line':'until you’ve lined')+' everything up.'],
  held:['The whole cube has turned','All the twisting happens from one side, so turn the cube back '+(how?{y:'to the left',"y'":'to the right',y2:'halfway round'}[a.next]+'.':'the way it was.')],
  broken:['Something’s out of place','Undo one turn at a time until this message goes, then carry on.'],
  complete:['That’s it',''],done:['That’s it','']
 }[a.say]
}
function placeWords(a,how){
 const at=a.at??a.from??0,next=how&&a.next?learnSay(a.next):'',turnCube={y:'to the left',"y'":'to the right',y2:'halfway round'}[a.next];
 if(['swap','none'].includes(a.say)){
  if(at)return ['Niklas',next||'Keep going.'];
  return a.say==='none'?['None are home yet','Do Niklas from any side, and one will be. '+next]:['One corner is home',(a.goes===2?'Keep it at the front right. This one takes two Niklases. ':'It’s at the front right. Niklas moves the other three. ')+next]
 }
 return {
  hold:['Find the one that’s home','Its three colours match the sides around it, even if it’s twisted. Turn the whole cube '+(how?turnCube+' so':'until')+' it’s at the front right.'],
  slip:['The top has slipped round','Turn it '+(how?{U:'to the left',"U'":'to the right',U2:'halfway round'}[a.next]+' so':'until')+' the yellow edges match their sides again.'],
  broken:['The yellow edges are out of place','Undo until the edges and both lower layers are whole again, then try from there.'],
  complete:['That’s it',''],done:['That’s it','']
 }[a.say]
}
// What the two quicker ways say. Lining up is the same as in the lesson each belongs to.
function quickWords(a,how){
 const at=a.at??a.from??0,say=how?learnSay(a.next):'Keep going.';
 if(skill==='finish'){
  if(a.say==='holdLeft')return ['All yellow on top','Now find the corner that’s home: its colours match the sides. Turn the whole cube '+(how?{y:'to the left',"y'":'to the right',y2:'halfway round'}[a.next]+' so':'until')+' it’s at the front left.'];
  return at?['Quick finish',at>=7?'The top is nearly back. '+say:say]:a.goes?['All yellow on top',(a.goes===2?'Keep the one that’s home at the front left. This takes two goes. ':'One is home, at the front left. One go moves the other three. ')+(how?learnSay(a.next):'')]:['All yellow, but none are home','Do it from any side, and one will be. '+(how?learnSay(a.next):'')]
 }
 if(skill==='bend'){
  if(a.say==='crown')return ['A line, not an L','The quick way is no use here: it would only make an L. A line still wants F, Righty, F′. '+(how?'First, '+learnWay[a.next]+': '+fancy(a.next)+'.':'')];
  return at===0?['An L, at the back and left','F, Righty backwards, F′ goes straight to the cross.'+(how?' First, '+learnWay[a.next]+': '+fancy(a.next)+'.':'')]:at===5?['Put the front back','That was Righty backwards. '+(how?learnSay(a.next):'One turn to finish.')]:at===1?['Now Righty backwards','The front stays turned while you do it. '+(how?learnSay(a.next):'')]:['Righty backwards',say]
 }
 if(a.say==='lift')return at?['Righty',say]:['Lift it out','It’s in the bottom layer, but in the wrong place or twisted. One Righty brings it up.'];
 if(a.say==='righty')return at?['Righty',say]:a.goes===1?['White faces right','That’s one ordinary Righty. Righty backwards is for when white faces you.']:['White is on top','That one still takes three Rightys.'];
 return at?['Righty backwards',say]:['White faces the front','Righty backwards drops it straight in: U R U′ R′. '+(how?learnSay(a.next):'')]
}
// The cross without the daisy. A piece is a run of turns: maybe one to free it, maybe the bottom to bring its gap round, then in at the front.
function straightWords(a,how){
 const way=how&&a.next?(' Turn the '+learnWay[a.next.replace('2','')]+(a.next.endsWith('2')?', twice':'')+'.').replace('Turn the turn','Turn'):'',piece='the white and '+learnColour(a.colour||'B')+' piece',at=a.at||0;
 if(a.say==='line')return a.half?['And once more','Turn the bottom again. Every side should match.']:['All four are in','They’re in the right order, so turning the bottom lines them all up at once.'+way];
 if(a.say==='turnTo')return ['Bring the next one round','It’s '+piece+'. Turn the whole cube so it can go in at the front.'+way];
 if(a.say!=='piece')return ['That’s it',''];
 const m=a.path[at];
 if(at&&a.path[at-1]===m)return ['And once more','The same turn again.'+way];
 if(m[0]==='D')return ['Bring its gap round','This is '+piece+'. Turn the bottom until its gap, marked underneath, is at the front.'+way];
 if(a.path.slice(at).every(v=>v===m))return ['Turn it in',(a.first?'This is '+piece+'. The first one can go anywhere.':at?'Its gap is ready, so it goes straight in, white underneath.':'This is '+piece+', and its gap is already in the right place.')+way];
 // `own` is about the first turn that's left, so work it out from the cube as it is now.
 if(!learnRule(learnNow(),lesson.turns).own)return ['Make room for it','One that’s already in moves out of the way for a moment. It goes back when this one goes in.'+way];
 return at?['Nearly there','One more turn, and it can go in.'+way]:['Free it first','This is '+piece+'. It can’t go straight in from here, so turn it out first.'+way]
}
// Corner and edge together. Every go is the same: maybe turn the top, then open the gap, slide the top and close it.
function pairWords(a,how){
 const at=a.at||0,m=a.path?.[at]||a.next||'',way=how&&m?(' Turn the '+learnWay[m]+'.').replace('Turn the turn','Turn'):'';
 if(a.say==='back')return ['Go back','That turn moved something that was already done.'+way];
 if(!a.path?.length)return ['That’s it',''];
 const two=a.colours?.map(c=>learnColour(c)).join(' and '),gap=a.path.findIndex(v=>/[RF]/.test(v)),side=/R/.test(a.path[gap])?'right side':'front';
 if(a.say==='turnTo')return a.stuck?['One is stuck','Turn the whole cube so the gap it’s in is at the front right.'+way]:['Bring the next two round','They’re the '+two+' ones. Turn the whole cube so their gap is at the front right.'+way];
 const stuck=a.stuck||[],where=a.say==='in'?a.together?'They’re side by side and they match':'They aren’t touching, but one slide will bring them together':a.say==='join'?'They’re both on top, but they can’t go in like this':a.say==='free'?'One of the pieces you need is stuck in this gap':stuck.length>1?'They’re both in the gap, but the wrong way round':'The '+stuck[0]+' is in the gap without its '+(stuck[0]==='corner'?'edge':'corner'),
  name=a.say==='in'?a.together?'They’re a pair':'They’ll meet on the way in':a.say==='join'?'Get them ready':'Take it out',who=!at&&a.colours?'Look for the white, '+two+' corner, and its edge. ':'';
 if(at<gap)return at&&a.path[at-1]===m?['And once more','The same turn again.'+way]:[name,who+where+'. First, line things up.'+way];
 if(at===gap)return at?['Open the gap','Bring the '+side+' up, and the gap comes with it.'+way]:[name,who+where+'. Open the gap.'+way];
 if(at===a.path.length-1)return ['Close it',(a.say==='in'?'They go in together.':a.dips>2||a.say==='free'?'Then look at them again.':a.together?'They come out side by side, and they match.':'They come out ready to meet.')+way];
 return at>gap+1?['Slide it again','The same turn again.'+way]:a.say==='in'?a.together?['Slide them across','The pair goes over the open gap.'+way]:['Slide the top','They meet over the open gap.'+way]:['Slide the top',(a.say==='join'?'This changes how they sit.':'This takes it out of the way.')+way]
}
// The last layer with Sune and the quick finish. `lead` is how many turns of the top come first.
function sunnyWords(a,how){
 const at=a.at||0,path=a.path||[],lead=path.findIndex(m=>m[0]!=='U'),say=how&&a.next?learnSay(a.next):'Keep going.',way=how&&a.next?' '+say:'',names={sune:'Sune',left:'Left Sune',corners:'Quick finish'};
 if(a.say==='back')return ['Go back','That turn isn’t part of it.'+way];
 if(a.say==='broken')return ['The lower layers are out of place','Undo until they’re whole again, then try from there.'];
 if(a.say==='line')return [at?'And once more':'Line up the top','Everything’s in the right order, so turning the top solves it.'+way];
 if(!path.length)return ['That’s it',''];
 if(skill==='gold'){
  if(at>lead)return [names[a.say],say];
  const name=a.count===1?'One yellow corner':a.count?'Two yellow corners':'No yellow corners';
  if(a.count===1)return [name,(a.say==='sune'?at<lead?'Turn the top until it’s at the front left.':'It’s at the front left, and the one beside it has yellow facing you. That’s Sune.':at<lead?'At the front left, the one beside it wouldn’t have yellow facing you. So bring it to the front right, for your left hand.':'It’s at the front right. That’s Left Sune.')+way];
  const face=a.count?'facing you':'facing left';return [name,(at<lead?'Turn the top until the front left corner has yellow '+face+'.':'The front left corner has yellow '+face+'. That’s Sune, then look again.')+way]
 }
 if(a.say==='corners'){
  if(at>lead)return [names.corners,say];
  return a.same?['Two corners match',(at<lead?'One side has two corners the same colour. Turn the top until that side is at the back.':'That side is at the back, so it’s time for the quick finish.')+way]:['No two corners match','Do the quick finish from any side. Then one side will match.'+way]
 }
 const [one,two]=a.say==='round'?[names.sune,names.left]:[names.left,names.sune],n=at-lead;
 if(n<0)return ['One side is finished','Turn the top until that side is at the back.'+way];
 if(!n)return a.same?['Which way do the edges go?','The front middle matches the corners on the '+(a.say==='round'?'left, so it’s Sune, then Left Sune.':'right, so it’s Left Sune, then Sune.')+way]:['No side is finished','Do Sune, then Left Sune from any side. Then one will be.'+way];
 return n<8?[one,say]:n===8?['Now the other hand','One turn of the top, then '+two+'.'+way]:[two,say]
}
function learnWords(a,help){
 const how=help<4;
 if(skill==='straight')return straightWords(a,how);
 if(skill==='pair')return pairWords(a,how);
 if(['gold','last'].includes(skill))return sunnyWords(a,how);
 if(skill==='finish'&&['quick','holdLeft'].includes(a.say))return quickWords(a,how);
 if(skill==='finish'&&!lesson.turns.length&&['swap','none','hold'].includes(a.say))return ['The top isn’t all yellow','So this is one for Niklas. '+placeWords(a,how)[1]];
 if(skill==='place'||skill==='finish')return placeWords(a,how);
 if(skill==='twist')return twistWords(a,how);
 if(skill==='edges')return edgeWords(a,how);
 if(skill==='yellow'||skill==='bend'&&a.say!=='quick'&&!(a.say==='crown'&&a.shape==='line'&&!(a.at??a.from)))return yellowWords(a,how);
 if(learnQuick[skill]&&(skill==='bend'||['quick','righty','lift'].includes(a.say)))return quickWords(a,how);
 if(isPattern())return patternWords(a,how);
 if(skill==='middle')return middleWords(a,how);
 if(skill!=='corner'&&skill!=='facing')return petalWords(a,how);
 const pair=a.corner?[...a.corner].map(learnColour):[],piece='the white, '+pair.join(' and ')+' corner',gap=pair.join(' and ');
 const turnWords={U:'to the left','U\'':'to the right',U2:'halfway round'}[a.next];
 return {
  follow:lesson.turns.length?how?['Righty: '+fancy(a.next||''),'Turn the '+rightyWords[a.pos]+'.']:['Keep going','You know this one now. Carry on until the corner drops in.']:lesson.step?['Sometimes it takes three','This time white is on top, so one Righty isn’t enough. Keep going until the corner drops in.']:
   ['Put it in the gap below','One Righty does it. The first turn is R: '+rightyWords[0]+'.'],
  complete:['Righty complete',''],
  finish:['Finish that Righty',how?'Next is '+fancy(a.next||'')+': '+rightyWords[a.pos]+'.':'Follow the four turns below.'],
  line:['Find its gap','Look at '+piece+'. It belongs between the '+gap+' sides. Turn the top '+(how?turnWords+' so':'until')+' it sits above that gap.'],
  hold:[learnRouted()?'Bring the gap round':'Bring the gap to the front right','Righty works at the front right. Turn the whole cube until '+(learnRouted()?'this corner':piece)+' and its gap are there.'],
  holdStuck:['One is stuck at the bottom','A white corner is in the bottom layer, but in the wrong place or twisted. Turn the whole cube until it’s at the front right.'],
  lift:['Lift it out','It’s in the bottom layer, but in the wrong place or twisted. One Righty brings it up.'],
  righty:['Now do Righty',a.goes===1?'White faces right, so one Righty drops it in.':a.goes===3?'White is on top, so it takes three Rightys. Keep going until it drops in.':'White faces the front, so it takes five Rightys. Keep going until it drops in.'],
  broken:['The cross is out of place','Undo until the white cross is back, then try again.'],
  done:['That’s it','']
 }[a.say]
}
// Some steps are about something the player can't see: underneath, on the left or at the back. Say what, so the cube can tip round to show it.
// need: stickers that must be seen for the step to make sense. ring: what to mark while they are.
// A picture of one piece, turned the way it's sitting in the cube, as if it were brought round to the front.
function pieceArt(s,piece,kind){
 const own=piece&&learnAll.own.find(s,piece);if(!own?.length)return '';
 const at=k=>own.find(n=>Math.abs(points[n][k])===2),x=at(0),z=at(2),flat=at(1),down=flat!==undefined?points[flat][1]<0:points[own[0]][1]<0,corner=x!==undefined&&z!==undefined;
 const [left,right]=corner?points[x][0]*points[z][2]>0?[z,x]:[x,z]:[x??z],y=v=>down?66-v:v;
 const quad=(list,n)=>'<path d="M'+list.map(([a,b])=>a+' '+y(b)).join('L')+'Z" fill="'+(n===undefined?'#33425c':paint[colours.indexOf(s[n])])+'"/>';
 return '<svg class="pieceArt" viewBox="0 0 64 66" role="img" aria-label="'+[...piece].map(c=>hues[colours.indexOf(c)].toLowerCase()).join(', ')+' '+kind+'"><g stroke="#172947" stroke-width="3.5" stroke-linejoin="round">'+quad([[32,3],[60,18],[32,33],[4,18]],flat)+quad([[4,18],[32,33],[32,63],[4,48]],left)+quad([[60,18],[32,33],[32,63],[60,48]],right)+'</g></svg>'
}
// What a finished step looks like, outlined: the part of the cube it's about.
const daisyCount=s=>({petals:learnAll.own.pieces('daisy',s).length,home:learnAll.own.pieces('cross',s).length}),oneToFour=['no','one','two','three','four'];
// How many petals this cube needs. White edges that are in place underneath already stay there.
const daisyNeeds=()=>lesson.mine&&lesson.stage==='daisy'?daisyCount((lesson.plan??=learnAimPlan()).end):{petals:4,home:0};
const daisyAim=({petals,home})=>{const n=oneToFour[petals],N=n[0].toUpperCase()+n.slice(1);return N+' white petal'+(petals===1?'':'s')+' round the yellow centre.'+(home?' The other '+(home===1?'white edge is':oneToFour[home]+' white edges are')+' already in place underneath, so '+(home===1?'it stays':'they stay')+' there.':'')};
const learnAimRing=(stage,s)=>stage==='edges'&&pocket()?pocketHome(s).flatMap(([x,z])=>points.flatMap((p,n)=>p[1]>0&&Math.sign(p[0])===x&&Math.sign(p[2])===z?[n]:[])):stage==='cross'?learnCross():stage==='daisy'&&s?[...points.flatMap(([x,y,z],n)=>y===2&&(!x||!z)&&(s[n]==='W'||!x&&!z)?[n]:[]),...(daisyCount(s).home?learnCross(s):[])]:points.flatMap(([x,y,z],n)=>({daisy:y===2&&(!x||!z),yellow:y===2&&(!x||!z),corner:y<0,middle:!y,edges:y===2&&(!x||!z)||y===1&&(!x||!z)||!y&&(!x||!z),place:y>0&&x&&z}[stage]?[n]:[]));
const learnAims={
 daisy:'Four white petals round the yellow centre.',cross:'A white cross underneath, and every side matches its centre.',corner:'White is finished underneath, and the bottom row matches all the way round.',
 middle:'Two layers finished. Only the top is left.',yellow:'A yellow cross on top. Don’t worry about the corners.',edges:'The yellow cross matches the sides, all the way round.',
 place:'Each yellow corner in its own place, even if it’s twisted.',twist:'A solved cube.'
};
// Lessons open the same way, on a cube chosen because it shows the whole idea in a few moves. Righty, Lefty, Sune and Niklas show the job they're for.
const learnServes={righty:'corner',lefty:'middle',sune:'edges',niklas:'place'},learnAimCubes={
 daisy:'BWWBOBOWOYRRRBORGWYOBGWGYOGBWGBYROYGBWWYGYWBGYRRGROOYR',
 cross:'WORYGOORGRBYGBGYWOGWYGWYORROBOWYWYRBROBRBBWWWGGYYBBRGO',
 corner:'ORRORGBGRYWGBYYYWYORBWWWBGBGBGRYOYWWGRYBBGWBOOOGROORYW',
 middle:'OOOROOYGYWWWGBGGRGBYOWWWGBGBBBRYOWWWGBYBYYRRBRRRORYGYO',
 yellow:'OOOOOOBOYWWWGBGBOBYYRWWWGBGBGYYYRWWWGBGBYRGBYRRRRRROYG',
 edges:'RRRRRRBGYWWWBGBGYGRYOWWWBGBGBRYYYWWWBGBGORBYYOOOOOOYOG',
 place:'BBBBBBYBYWWWORORRGBYOWWWORORORYYYWWWOROROGBYRGGGGGGYGY',
 twist:'RRRRRRBRRWWWBGBGYGRYYWWWBGBGBGYYYWWWBGBGOYBYOOOOOOOYOG'
};
Object.assign(learnAims,{
 righty:'Righty drops a white corner into its gap. Learn its four turns here first, on a solved cube.',
 lefty:'Lefty is Righty in a mirror. Together they put an edge into the middle layer.',
 sune:'Sune moves the yellow edges round until they match the sides.',
 niklas:'Niklas moves three yellow corners round, to get each one to its own place.'
});
const pocketAims=(stage,end)=>({
 corner:'White is finished underneath, and the sides match all the way round. There are no middles to go by, so match the white corner that’s in already.',
 edges:['No yellow corners home yet. That sounds worse, but it’s one that Niklas can finish.','Just one yellow corner home, the one that’s marked. That’s one Niklas can finish.'][pocketHome(end).length]||'All four yellow corners home, even if they’re twisted.',
 place:learnAims.place,twist:'A solved 2×2.'
}[stage]);
// How it's done, in a line. There's nothing to remember here.
function learnAimHow({stage,groups}){
 const kind={daisy:'petal',cross:'petal',corner:'corner',middle:'edge',twist:'corner'}[stage],keys=groups.map(g=>g.job.key).filter(Boolean),n=keys.length;
 if(kind)return (stage==='daisy'?'There’s nothing to remember: we’ll ':'We’ll ')+(stage==='cross'?'turn down':stage==='twist'?'twist':stage==='daisy'?'do it':'put in')+' <strong>one '+kind+' at a time</strong>.';
 return n&&keys.every(k=>k===keys[0])?'We’ll do <strong>one sequence</strong>'+(n>1?', '+({2:'twice',3:'three times'}[n]||n+' times'):'')+'.':n?'We’ll do <strong>one sequence at a time</strong>.':'It only needs lining up.'
}
// The stickers that matter in the finished step. The rest are drawn grey, so what's left is what to look for.
const learnAimKeep=(stage,ring)=>points.flatMap(([x,y,z],n)=>['place','twist'].includes(stage)||pocket()&&stage==='edges'||ring?.includes(n)||[x,y,z].filter(v=>!v).length===2||['middle','yellow','edges'].includes(stage)&&y<1?[n]:[]);
// The whole of a step, piece by piece, for showing before it starts: on their own cube, or on the lesson's example.
function learnAimPlan(){
 if(lesson.mine)return learnAimWalk();
 const was=[lesson,skill],stage=learnServes[skill]||skill;
 try{
  skill=stage;lesson={mine:true,stage,step:rules().steps.findIndex(v=>v.how==='coach'),how:'coach',start:[...learnAimCubes[stage]],target:'',goal:4,path:null,turns:[],pos:0,chain:null,done:false};
  // A sequence needs only one go to show what it's for.
  const start=lesson.start,plan=learnAimWalk();if(stage===was[1])return {...plan,start};
  const last=plan.groups.at(-1);return {...plan,groups:[last],start:last.states[0]}
 }finally{[lesson,skill]=was}
}
function learnAimWalk(){
 const L=lesson,stage=L.stage||skill,groups=[],turns=[];let s=[...L.start];
 while(groups.length<12&&!learnEnds(s)){
  const r=learnRoute(turns);if(!r)break;
  const moves=learnOf(r.job.parts).slice(turns.length-r.job.from),states=[];for(const m of moves){states.push(s);s=turn(s,m)}
  groups.push({moves,states,job:r.job});turns.push(...moves)
 }
 return {stage,groups,end:s}
}
const learnAiming=()=>!!lesson&&!lesson.done&&!lesson.turns.length&&(lesson.mine?mineSkips().length>0||lesson.aim!=='seen'&&!!learnAims[lesson.stage]:!!lesson.opens&&lesson.aim!=='seen'&&!!learnAimCubes[learnServes[skill]||skill]);
// A step that was there already, shown before going on.
function learnSkipped(skips){
 const last=skips.at(-1),names=skips.map(learnTitle),lucky=mine.begun&&skips.length===1&&last==='yellow';
 homeView();lesson.whole=false;lesson.ring=learnAimRing(last,learnNow());lesson.match=true;lesson.meet=lesson.side=null;
 draw(learnTitle(last),'<div class="learnPips" role="img" aria-label="Step '+(mineStages.indexOf(last)+1)+' of '+mineStages.length+'">'+mineStages.map((_,k)=>'<i class="'+(k<=mineStages.indexOf(last)?'won':'')+'"></i>').join('')+'</div>'+
  '<div class="learnSay good" role="status"><b>✓ Already done: '+(names.length>1?names.slice(0,-1).join(', ')+' and '+names.at(-1):names[0])+'</b><p>'+(!mine.begun&&!(last==='daisy'&&daisyCount(learnNow()).home)?'Your cube has got this far already, so that’s where we start.':(last==='daisy'&&daisyCount(learnNow()).home?daisyAim(daisyCount(learnNow())):'It’s there on your cube already, so there’s nothing to do this time.')+(lucky?' That’s luck: it happens about one time in eight.':pocket()&&last==='edges'?' That’s luck: it happens about one time in four.':''))+'</p></div>'+
  '<div class="learnArena trailArena"><div class="viewport"><canvas width="760" height="760" aria-label="'+tr('Your cube')+'"></canvas><b></b></div></div>'+
  '<div class="learnDid learnStart">'+button('learnReady',tr('Next: '+learnTitle(mine.skill)),'action')+'</div><div class="learnTools learnOwn">'+button('undo',keyIcon('undo')+'Go back one','','disabled')+button('learnMineLost','My cube looks different')+'</div>','learn');
 bindSpace(learnShow(learnNow()));if(last==='cross'||last==='corner')box.querySelector('.viewport canvas').tip(-.62)
}
// Where they are: the steps of the whole solve on their own cube, or the pages of a lesson.
const learnAimPips=()=>{const list=lesson.mine?mineStages:rules().steps,at=lesson.mine?mineStages.indexOf(lesson.stage):lesson.step;return '<div class="learnPips" role="img" aria-label="Step '+(at+1)+' of '+list.length+'">'+list.map((_,k)=>'<i class="'+(k<at?'won':k===at?'now':'')+'"></i>').join('')+'</div>'};
// A named sequence opens with the job it's for, on a loop. It's only to look at.
function learnAimServes({groups}){
 const {moves,states,job}=groups.at(-1),from=learnOf(job.parts.slice(0,job.core)).length;
 homeView();lesson.whole=false;lesson.meet=lesson.side=null;lesson.match=false;lesson.ring=null;
 draw(learnTalk[skill].title,learnAimPips()+'<div class="learnSay" role="status"><div><b>What '+learnTalk[skill].title+' is for</b><p>'+learnAims[skill]+'</p></div></div>'+
  '<div class="learnArena trailArena"><div class="viewport"><canvas width="760" height="760" aria-label="'+tr('Your cube')+'"></canvas><b></b></div></div>'+
  '<div class="learnDid learnStart">'+button('learnReady','▶ Let’s go','action')+'</div>','learn');
 bindSpace(states[from]);if(!calm())box.querySelector('.viewport canvas').flow(moves.slice(from),states.slice(from),()=>{},700)
}
// Where the step is heading, before the first turn: the cube as it is, and the same cube with the step finished.
function learnAim(){
 const skips=lesson.mine?mineSkips():[];if(skips.length)return learnSkipped(skips);
 const L=lesson,plan=L.plan??=learnAimPlan();if(!L.mine&&learnServes[skill])return learnAimServes(plan);
 const {stage}=plan,now=L.mine?learnNow():plan.start,top=now[faceOrder[2][4]],front=now[faceOrder[4][4]];
 // Both held the same way.
 let end=['','x','x2',"x'",'z',"z'"].map(m=>m?turn(plan.end,m):plan.end).find(s=>s[faceOrder[2][4]]===top);while(end[faceOrder[4][4]]!==front)end=turn(end,'y');
 const goal=stage==='daisy'?daisyAim(daisyCount(end)):pocket()?pocketAims(stage,end):learnAims[stage],under=['cross','corner'].includes(stage),ring=stage==='twist'?null:learnAimRing(stage,end),keep=learnAimKeep(stage,ring);
 homeView();L.whole=false;L.ring=L.meet=L.side=null;L.match=false;
 const cube=(label,name,note='')=>'<figure class="'+name+'"><figcaption>'+label+'</figcaption><canvas width="620" height="620" role="img" aria-label="'+label+(name==='aimEnd'?': '+goal:'')+'"></canvas>'+(note&&'<small>'+note+'</small>')+'</figure>';
 draw(learnTitle(skill),learnAimPips()+
  '<div class="learnSay" role="status"><div><b>Where you’re aiming</b><p>'+goal+' '+learnAimHow(plan)+'</p></div></div>'+
  '<div class="aimPair">'+cube(L.mine?'Your cube now':'The cube now','aimNow')+'<i aria-hidden="true">→</i>'+cube('What we’re aiming for','aimEnd',under?'seen from underneath':'')+'</div>'+
  '<div class="learnDid learnStart">'+button('learnReady','▶ Let’s go','action')+'</div>'+(!L.mine?'':'<div class="learnTools learnOwn">'+button('undo',keyIcon('undo')+'Go back one','','disabled')+button('learnMineLost','My cube looks different')+'</div>'),'learn');
 renderCube(box.querySelector('.aimNow canvas'),learnShow(now),'',0,{...camera});
 renderCube(box.querySelector('.aimEnd canvas'),learnShow(end.map((c,n)=>keep.includes(n)?c:'.')),'',0,{...camera,...under?{pitch:-.62}:{},ring,match:true})
}
// What to outline with the piece: its gap, or for a petal the centre it has to match first. Where it ends up underneath comes later.
function learnPlaceFor(job,s,stage=lesson.stage||skill){
 if(!job.colours||job.out||['daisy','twist'].includes(stage))return [];
 return stage==='cross'?points.flatMap((p,n)=>p.filter(v=>!v).length===2&&s[n]===job.colours.replace('W','')?[n]:[]):learnAll.own.home(s,job.colours)
}
// The petal's side and the centre it has to match, until it's turned down. `on` once they're one above the other.
function learnMeet(job,s){
 const stage=lesson.stage||skill;if(!job?.colours||job.out||!['cross','middle','corner'].includes(stage))return null;
 if(stage==='corner'){
  // The corner's white, and the bottom edge beside its gap, which waits at the front right. On the side the white faces, or the front.
  const own=learnAll.own.find(s,job.colours),w=own.find(n=>s[n]==='W'),p=points[w];if(p[1]<0||own.some(n=>points[n][1]===-1))return null;
  const k=p.findIndex(v=>Math.abs(v)===2),ways=k===1?[0,0,1]:[0,1,2].map(v=>v===1||v===k?0:-Math.sign(p[v])),right=k===0&&p[0]>0,edge=points.findIndex(q=>q.join()===(right?'2,-1,0':'0,-1,2'));
  return {own:[...own,...learnAll.own.home(s,job.colours)],pair:[{n:w,d:ways},{n:edge,d:right?[0,0,1]:[1,0,0]}],on:false,front:true}
 }
 const meets=(side,centre)=>[{n:side,d:[0,-1,0]},{n:centre,d:[0,1,0]}];
 if(stage==='middle'){
  // An edge on top: its outside colour meets the centre at the front.
  const own=learnAll.own.find(s,job.colours),side=own.find(n=>points[n][1]===1);if(side===undefined)return null;
  const f=[0,1,4,5].find(f=>s[faceOrder[f][4]]===s[side]);return {own,pair:meets(side,faceOrder[f][4]),on:side===faceOrder[f][1],front:f===4}
 }
 const f=[0,1,4,5].find(f=>s[faceOrder[f][4]]===job.colours.replace('W','')),own=learnAll.own.find(s,job.colours),side=own.find(n=>s[n]!=='W'),centre=faceOrder[f][4];
 return own.some(n=>s[n]==='W'&&points[n][1]===2)?{own,pair:meets(side,centre),on:side===faceOrder[f][1],front:f===4}:null
}
// The two edges that have to meet, for the piece in hand: half a star on each, whole when they do. It's painted on, so it's worked out where
// it's right and carried from there, one turn at a time, to where the piece is now.
// The middle layer has two of them: its side over its centre, then its top beside the centre it's going to.
// The yellow corners that are above their own colours, however they're twisted.
const pocketHome=s=>learnAll.own.done('corner',s)?[[1,1],[1,-1],[-1,1],[-1,-1]].filter(([x,z])=>{const at=q=>s[points.findIndex(v=>v.join()===q)],own=[x+',2,'+z,2*x+',1,'+z,x+',1,'+2*z].map(at);return ['Y',at(2*x+',-1,'+z),at(x+',-1,'+2*z)].every(c=>own.includes(c))}):[];
const learnMatchAt=job=>{const all=learnOf(job.parts);let s=job.start;for(let k=0;k<=all.length;k++){const v=learnMeet(job,s);if(v?.on&&v.front)return k;if(all[k])s=turn(s,all[k])}return -1};
function learnStars(job,made,still){
 const stage=lesson.stage||skill,own=learnAll.own;if(!job?.colours||job.out||!['daisy','cross','corner','middle'].includes(stage))return null;
 const all=learnOf(job.parts),centre=n=>{const p=points[n];return points.findIndex(q=>q.every((v,k)=>v===(Math.abs(p[k])===2?p[k]:0)))};
 if(stage==='cross'||stage==='middle'){
  const at=learnMatchAt(job),first=at>=0&&learnMeet(job,job.start);
  if(first&&(stage==='cross'||made<at||still&&made===at))return all.slice(0,made).reduce((list,m)=>list.map(v=>starTurn(v,m)),first.pair.map(({n,d})=>{const [x,,z]=points[n];return {n,d,a:Math.abs(x)===2?[0,0,-x/2]:[z/2,0,0]}}));
  if(stage==='cross')return null
 }
 const end=all.reduce(turn,job.start),here=own.find(end,job.colours);let n,q;
 if(stage==='daisy')n=here.find(k=>end[k]==='W');
 else if(stage==='middle'){const top=job.start[own.find(job.start,job.colours).find(k=>points[k][1]===2)];n=here.find(k=>end[k]===top)}
 // A corner's side goes next to the edge that's in already, on the bottom row. At the front, where it can be seen.
 else if(pocket()){
  const inn=own.pieces('corner',end),near=p=>points.findIndex(q=>q.join()===p);
  const ok=p=>{const k=near(p),[x,y,z]=points[k].map(Math.sign);return inn.includes(points.flatMap((v,m)=>v.every((c,a)=>Math.sign(c)===[x,y,z][a])?[end[m]]:[]).sort().join(''))};
  if(ok('-1,-1,2')){n=here.find(k=>points[k][2]===2);q=near('-1,-1,2')}else if(ok('2,-1,-1')){n=here.find(k=>points[k][0]===2);q=near('2,-1,-1')}else return null
 }else{n=here.find(k=>points[k][2]===2);q=points.findIndex(p=>p.join()==='0,-1,2')}
 q??=n===undefined?-1:centre(n);if(n===undefined||q<0)return null;
 const d=points[q].map((v,k)=>Math.sign(v-points[n][k])),a=stage==='daisy'?d[0]?[0,0,-1]:[1,0,0]:[0,1,0];
 return all.slice(made).reduceRight((list,m)=>list.map(v=>starTurn(v,m,-1)),[{n,d,a},{n:q,d:d.map(v=>-v||0),a}])
}
// The star has just come together. Stay on it for a moment before going on, and say what's done.
const learnBeatWords=job=>{const n=job.got+1,many=k=>(oneToFour[n]||n)+' '+k+(n>1?'s':'');return {daisy:['That’s '+many('petal'),'The star is whole: white is next to yellow.'],cross:['That’s '+many('petal')+' down','White is underneath, and its side matches its centre.'],corner:['That’s '+many('corner')+' in',pocket()?'It matches the corner beside it.':'It matches the edge beside it.'],middle:['That’s '+many('edge')+' in','It matches the centres on both sides.']}[lesson.stage||skill]};
let learnBeatFor=1500;
function learnBeat(){
 const L=lesson,{words,job,route,part}=L.beat,stage=L.stage||skill;L.ring=L.side=null;L.match=false;L.whole=false;L.meet=L.beat.meet;
 draw(learnTitle(skill),learnAimPips()+
  '<div class="learnSay withPiece good" role="status">'+pieceArt(learnNow(),job.colours,stage==='corner'?'corner':'edge')+'<div><b>✓ '+words[0]+'</b><p>'+words[1]+'</p></div></div>'+
  '<div class="learnArena trailArena"><div class="viewport"><canvas width="760" height="760" aria-label="'+tr('Your cube')+'"></canvas><b></b></div></div>'+learnTrail({...route,at:part,part:{},made:0})+
  '<div class="learnDid">'+button('learnReady','Carry on','action')+'</div>'+(L.mine?'<div class="learnTools learnOwn">'+button('undo',keyIcon('undo')+'Go back one')+button('learnMineLost','My cube looks different')+'</div>':L.path?'':'<div class="learnTools learnOne">'+button('undo',keyIcon('undo')+tr('Undo'))+'</div>'),'learn');
 bindSpace(learnShow(learnNow()))
}
function learnBeatOver(){const L=lesson;if(!L?.beat)return;clearTimeout(L.timer);L.beat=null;
 // A finger can still be looking round when the page goes on. Its picture is about to go, so put the view back here.
 homeView();L.since=performance.now();if(learnPassed())learnDone();else learnPlay()}
// A finished white cross: the white underneath, and each side it matches up to its centre.
// Given a cube, only the sides that are done.
const learnCross=s=>points.flatMap((p,n)=>{
 const under=p[1]===-2&&(!p[0]||!p[2]),beside=p[1]===-1&&[p[0],p[2]].some(v=>!v)&&[p[0],p[2]].some(v=>Math.abs(v)===2);if(!under&&!beside&&!(p.filter(v=>!v).length===2&&!p[1]))return [];
 const at=q=>s[points.findIndex(v=>v.join()===q.join())],x=Math.sign(p[0]),z=Math.sign(p[2]);
 return !s||!x&&!z||at([x,-2,z])==='W'&&at([2*x,-1,2*z])===at([2*x,0,2*z])?[n]:[]
});
function learnGlance(a,job){
 const L=lesson,now=learnNow(),spot=n=>{const p=points[n],k=p.findIndex(v=>Math.abs(v)===2);return {k,way:Math.sign(p[k])}};
 const eyeAt=({yaw,pitch})=>[Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)];
 const seen=(n,view,clear=.05)=>{const {k,way}=spot(n);return eyeAt(view)[k]*way>clear},where=n=>{const {k,way}=spot(n);return [['on the right','on top','at the front'],['on the left','underneath','at the back']][+(way<0)][k]};
 const white=list=>list?.find(n=>now[n]==='W');
 let need=[],ring=a.ring||[],say,side=null;
 if(job){
  // The piece this job is about, and where it goes.
  const own=learnAll.own,stage=L.stage||skill,piece=job.colours?own.find(now,job.colours):a.ring||[],gap=learnPlaceFor(job,now,stage);
  if(!piece.length)return null;
  const main=white(piece)??piece.find(n=>!seen(n,camera))??piece[0];need=[...stage==='daisy'||stage==='corner'?[main]:piece.filter(n=>!seen(n,camera)).slice(0,1),...gap.filter(n=>points[n][1]!==-2&&!seen(n,camera)).slice(0,1)];ring=[...piece,...gap];say=job.out?'It’s stuck here':!piece.some(n=>seen(n,camera))||!gap.length?'It’s here now':stage==='cross'?learnMeet(job,now)?.on?'It’s here now':'Match these two':'It goes here'
 }else if(L.done){
  // White is hidden the moment it's right, so show it.
  if(!['cross','corner','facing','straight'].includes(skill))return null;
  const seenNow=learnSeen(),under=points.flatMap((p,n)=>p[1]===-2&&seenNow[n]==='W'&&(!p[0]||!p[2])&&(!p[0]&&!p[2]||now[points.findIndex(q=>q.join()===[2*p[0],-1,2*p[2]].join())]===now[points.findIndex(q=>q.join()===[2*p[0],0,2*p[2]].join())])?[n]:[]),placed=!['cross','straight'].includes(skill)?rules().gapOf(now,[...L.target].join('')):[];
  ring=['cross','straight'].includes(skill)?learnCross(now):L.mine?learnAimRing('corner'):placed;need=(['cross','straight'].includes(skill)?under:placed).filter(n=>points[n][1]===-2).slice(0,1);say='White is underneath'
 }else if(['daisy','cross','straight'].includes(skill)){
  if(a.half||a.say==='follow'||a.at||!ring.length)return null;
  const n=a.say==='match'?ring[1]:a.say==='next'?ring[0]:white(ring);if(n===undefined)return null;
  need=[n];say=a.say==='next'?'This side isn’t done':a.say==='match'?hues[colours.indexOf(a.colour)]+' is '+where(n):'The white is '+where(n)
 }else if(['gold','last'].includes(skill)){
  // Only when what decides it is round the back or on the left.
  if(a.at||!ring.length||ring.some(n=>seen(n,camera)))return null;
  need=[ring[0]];say=skill==='gold'?'The yellow is here':a.say==='corners'?'These two match':'This side is finished'
 }else if(skill==='pair'){
  if(a.at||a.say==='back'||!ring.length)return null;
  const hidden=[['corner',ring.slice(0,3)],['edge',ring.slice(3,5)]].filter(([,p])=>p.length&&!p.some(n=>seen(n,camera)));if(!hidden.length)return null;
  need=hidden.map(([,p])=>p[0]);ring=ring.slice(0,5);say=hidden.length>1?'They’re both here':a.colours?'The '+hidden[0][0]+' is here':'It’s here now'
 }else if(['corner','facing'].includes(skill)&&a.piece&&!a.half&&!['quick','righty','lift'].includes(a.say)){
  const gap=rules().gapOf(now,a.corner),hidden=list=>!list.some(n=>seen(n,camera)),w=white(a.piece),stuck=a.say==='holdStuck';
  if(hidden(a.piece)||!seen(w,camera))need.push(w);
  if(!stuck&&hidden(gap))need.push(gap.find(n=>points[n][1]!==-2));
  ring=stuck?a.piece:[...a.piece,...gap];say=stuck?'It’s stuck here':a.say==='hold'?'They’re both here':need[0]===w?'The corner is here':'Its gap is here'
 }else if(skill==='lefty'&&L.step===0&&!L.turns.length){side='L';need=[points.findIndex(p=>p.join()==='-2,0,0')];say='This is the left side'}
 else if(learnRouted()&&skill==='middle'&&a.say==='put'&&a.at===0&&a.way==='left'){const left=points.findIndex(p=>p.join()==='-2,0,0');need=[left];ring=[points.findIndex(p=>p[1]===2&&!p[0]&&p[2]===1),left];say='Its top matches the left'}
 else if(skill==='finish'&&!L.step&&!L.mine&&L.turns.length===3){side='B';need=[points.findIndex(p=>p.join()==='0,0,-2')];say='This is the back'}
 if(!need.some(n=>!seen(n,camera)))return null;
 // To see underneath, just tip it back, with the front still facing. Otherwise take the nearest view that shows the most.
 const under=need.some(n=>points[n][1]===-2),views=(under?[.2]:[.54,-.54,2.1,-2.1,2.6,-2.6]).map(yaw=>{
  const pitch=under?-.9:.42,near=yaw+2*Math.PI*Math.round((camera.yaw-yaw)/2/Math.PI),v={yaw:near,pitch};
  return {...v,got:need.filter(n=>seen(n,v,.25)).length*20+(['corner','facing'].includes(skill)?ring.filter(n=>seen(n,v,.25)).length:0),far:Math.abs(near-camera.yaw)}
 }).sort((a,b)=>b.got-a.got||a.far-b.far);
 return {yaw:views[0].yaw,pitch:views[0].pitch,ring,side,say}
}
const learnEnds=s=>lesson.mine?learnAll.own.done(lesson.stage,s):rules().passed(lesson.start,s,lesson.goal),learnPassed=()=>learnEnds(learnNow())&&!(learnRouted()&&learnRoute());
function learnPlay(){
 if(learnAiming())return learnAim();
 if(lesson.beat)return learnBeat();
 const L=lesson,rate=L.rate&&(L.rate==='warm'?['Warm up','Two turns from solved: R′, then F′. Tap the keys or swipe the cube.']:rateTalk[L.rate]),steps=rules().steps.length,state=learnSeen(),a=L.done?{}:learnAdvice(),led=L.how!=='own'||L.hint,t=learnTalk[skill],righty=skill==='corner';
 const route=learnRouted()&&!L.done?learnRoute():null,intro=learnIntro(route),solo=!intro&&!!route&&L.solo===route.job.ready,still=intro||solo,turning=learnTurning(route);
 const chain=led&&!L.done?learnChain():null,help=chain?.help,next=still?undefined:chain?.turns[chain.at]?.m;
 const ownText=!righty&&L.mixed&&t.mixedText||t.ownText,ownTitle=!righty&&L.mixed&&t.mixedOwn||t.own;
 let words=L.done?[t.won,L.how==='own'?(L.long?'But that was the long way. Try another, and look before you start.':L.helped?(L.shown?'We did some of that together, so this one doesn’t count.':'You used a hint, so this one doesn’t count.')+' Try another.':L.check===1||!L.check&&learnState().own<2?'No help at all. One more like that.':'No help at all.'):t.done[L.step]]:
  rate?[...rate.slice(0,2)]:led?learnWords(a,help):[ownTitle,(L.check?'No prompts. ':'No prompts this time. ')+ownText];
 if(!led&&!L.done&&!rate){
  const n=['daisy','cross'].includes(skill)&&learnCounts()[0]?.in.length;if(n)words[0]+=': '+n+' of 4';
  if(L.offer)words[1]='Carry on from here, any way you like.';
  if(L.got)words=L.got.words;else if(L.stray)words=['This one’s got mixed up','That happens. Press Reset to put it back how it was, and try again.']
 }
 const good=L.done||!!L.got;
 if(rate&&L.done){words[0]=L.rate==='warm'?'That’s how it turns.':'You did it.';words[1]=L.rate==='warm'?'Now a few that count. Take as long as you like.':'No clock, no hurry.'}
 if(solo)words=['Your turn',(route.job.key?'Line it up, then do the same sequence.':'You know this one.')+' Press Show me the turns if you want them.'];
 else if(intro)words=learnJobWords(route);
 else if(route?.job.colours&&!L.done&&(L.mine||learnLaid.has(skill)))words=mineStepWords(a,words);
 // The lesson's own words for turning the cube say why. On their own cube, the page only has to say which side.
 if(turning)words=L.mine?[learnJobWords(route)[0],mineTurnWords(route)]:learnWords(a,help);
 else if(pocket()&&L.stage==='edges'&&route&&!still){const n=pocketHome(learnOf(route.job.parts).reduce(turn,route.job.start)).length;words=['Line up the top','Turn the top '+(route.part.size>1?'halfway round':'one turn to the '+(route.part.m==='U'?'left':'right'))+', so '+(['no corner is','just one corner is'][n]||'all four corners are')+' home.']}
 else if(route&&!still&&'xy'.includes(route.part.m[0])&&!route.part.name&&(L.mine||skill==='middle'))words=mineMidWords(route);
 else if(route?.go>1&&(L.mine||skill!=='twist'))words=[route.part.name+' again','That’s '+route.go+' of '+route.goes+'. '+(route.go<route.goes?'Keep going, even if it looks wrong for now.':'This is the last one.')];
 if(L.mine&&L.done){const c=skill==='daisy'?daisyCount(learnNow()):{};words=[pocket()&&{corner:'The white layer is done.',edges:'The top is lined up.'}[skill]||t.won,skill==='twist'?'':(c.home?daisyAim(c)+' ':'')+'Does your cube look the same? Then on to the next step.']}
 else if(L.done&&L.how!=='own'&&!righty)words[0]=L.step===0?'Just like that.':L.step===steps-2?t.won:'That’s the one.';
 if(righty&&!L.done&&!led&&!L.stray&&L.pos===0&&!rules().cross(learnNow())&&L.turns.length)words[1]='The cross is broken for now. Finish what you started, or undo.';
 // Kept up throughout, so the box stays the same height and the keys don't move under a finger.
 if(!led&&!L.done&&!rate)words[1]+=!isPattern()?' Drag beside the cube to see the back.':learnRule(learnNow(),L.turns).say==='lost'?' That last turn isn’t part of it. Undo, or press Hint.':'';
 L.ring=!next||help>1?null:!righty?(a.at??a.from)&&skill!=='pair'?null:a.ring||null:(L.path?!L.turns.length:['line','hold','righty'].includes(a.say)&&!L.pos)?rules().gapOf(learnNow(),a.corner||[...L.target].join('')):null;
 if(still){const own=learnAll.own,{job}=route,s=learnNow();L.ring=job.colours?[...own.find(s,job.colours),...learnPlaceFor(job,s)]:a.ring||null}
 else if((L.stage||skill)==='corner'&&route?.job.colours&&!route.job.out)L.ring=learnAll.own.home(learnNow(),route.job.colours);
 if(turning){const k=learnNow().findIndex((c,n)=>c===route.job.held[faceOrder[4][4]]&&points[n].filter(v=>!v).length===2);L.ring=k<0?null:[k]}
 if(pocket()&&L.stage==='edges'&&still)L.ring=learnAimRing('edges',learnNow());
 if(L.done&&(L.mine?L.stage!=='twist':learnLaid.has(skill)&&L.how!=='own'&&learnPassed()))L.ring=learnAimRing(L.stage||skill,learnNow());
 // With a star on the two edges that go together, only the gap still needs an outline.
 const stars=route&&!turning?learnStars(route.job,L.turns.length-route.job.from,still):null,meet=stars?learnMeet(route.job,learnNow()):null;
 L.match=!!(meet?.on&&meet.front&&(still||(L.stage||skill)==='cross'))||L.done&&!!L.ring;L.meet=stars||L.done&&!L.mine&&L.joined||L.got?.meet||null;
 if(stars&&L.ring){const own=learnAll.own.find(learnNow(),route.job.colours);L.ring=L.ring.filter(n=>!own.includes(n)&&!stars.some(v=>v.n===n))}
 L.side=next&&!'xy'.includes(next[0])&&(help===2||help===1&&calm())?next[0]:null;
 const sign=m=>m==='y'?'⟲':m==="y'"?'⟳':m==='x2'?'⇅':fancy(m);
 // A pattern the player already knows is one block with its name on. It opens into its letters when they get to it.
 const tile=({m},k,size=1)=>'<span class="'+(help>4?'':k+size<=chain.at?'past':k<=chain.at?'now':'')+'">'+sign(m)+'</span>';
 const list=chain?.turns.map(v=>v.m)||[],parts=learnParts(list),part=chain&&parts.find(p=>chain.at<p.from+p.size),halves=part?.name?learnHalves(list.slice(part.from,part.from+part.size)):[];
 const now=halves.find(v=>chain.at<part.from+v.from+v.size),shown=now?.size===2?now.m:next;
 const blocks=()=>parts.map(p=>{
  const {name,from:k,size}=p;if(!name)return tile(chain.turns[k],k);
  const open=help>4||p===part||list.length===size,plan=rules().steps[L.step],before=plan.example?.before||0,runs=L.path&&plan.size?L.path.length/size:0;
  const label=name+(runs?' '+(before+Math.min(runs,Math.floor((L.turns.length-chain.at+k)/size)+1))+' of '+(before+runs):'');
  return '<div class="learnBlock'+(open?' open':chain.at>=k+size?' gone':'')+(size>4?' big':'')+'"><b>'+label+'</b>'+(open?'<div>'+learnHalves(list.slice(k,k+size)).map(v=>tile(v,k+v.from,v.size)).join('')+'</div>':'')+'</div>'
 }).join('');
 const long=['middle','yellow','edges','place','twist','bend','facing','finish','straight','pair','gold','last'].includes(skill)?' long':'',strip=route?solo?'':learnTrail(L.route=route,intro):learnRouted()&&!L.done&&L.route&&learnPassed()?learnTrail({...L.route,at:L.route.parts.length,part:{}}):chain?.turns.length?'<div class="learnRun'+long+'" role="img" aria-label="'+tr('Turns')+': '+chain.turns.map(v=>'xy'.includes(v.m[0])?tr(learnWay[v.m]):fancy(v.m)).join(', ')+'">'+blocks()+'</div>':led&&long&&!L.done?'<div class="learnRun long"></div>':'';
 // Led, the letter comes before the turn. Alone, it comes straight after, to name what the player has just done.
 const named=led?next&&help<4?shown:'':L.last,[whole,wholeTurns]=!led&&learnNames().find(([,p])=>p.every((m,k)=>m===L.turns.at(k-p.length)))||[],big=whole?'<div class="learnBig after whole'+(isPattern()?' right':'')+'" aria-hidden="true"><i>'+(isPattern()?'✓ ':'')+'You did <b>'+whole+'</b></i><small>'+learnHalves(wholeTurns).map(v=>fancy(v.m)).join(' ')+'</small></div>':named&&!(L.done&&!led)?'<div class="learnBig'+(led?'':' after')+(/^[^x]2/.test(named)?' learnTwo':'')+'" aria-hidden="true">'+(led?'':'<i>You did</i>')+'<small>'+(route&&!route.part.name&&a.say==='put'&&a.at===0&&a.way?'opposite way: '+(a.way==='right'?'left':'right'):L.mine&&route&&!route.part.name&&route.part.size>1?learnWay[named.replace('2','')]+', twice':now?.size===2&&chain.at>part.from+now.from?'and once more':named==='U2'?'top left, twice':learnWay[named]||(learnWay[named.replace('2','')]||'middle layer')+(named.endsWith('2')?', twice':''))+'</small><b>'+sign(named)+'</b></div>':'';
 const show=next&&help>1?button('learnShow','💡 Show me'):'';
 const title=rate?'Rate me':L.check?'Practise again':learnTitle(skill),glance=turning&&(L.mine||a.say!=='next')?null:still?learnGlance(a,route.job):L.done||next&&help<3&&!(chain.at&&skill==='corner')?learnGlance(a):null;
 draw(title,'<div class="learnPips" role="img" aria-label="'+(learnQuick[L.rate]?'Cube '+(rated.more+1)+' of 2':rate?'Stage '+(rated.at+1)+' of '+rated.got.length:L.mine?'Step '+(mineStages.indexOf(L.stage)+1)+' of '+mineStages.length:L.check?'Cube '+L.check+' of 2':'Step '+(L.step+1)+' of '+steps)+'">'+(learnQuick[L.rate]?learnRated.map((k,i)=>'<i class="'+(i<rated.more||i===rated.more&&L.done?'won':i===rated.more?'now':'')+'"></i>').join(''):rate?rated.got.map((n,i)=>'<i class="'+(n||rated.real[i]||i===rated.at&&L.done&&L.rate!=='warm'?'won':i===rated.at?'now':'')+'"></i>').join(''):Array.from({length:L.mine?mineStages.length:L.check?2:steps},(_,k)=>{const now=L.mine?mineStages.indexOf(L.stage):L.check?L.check-1:L.step;return '<i class="'+(k<now||k===now&&L.done?'won':k===now?'now':'')+'"></i>'}).join(''))+'</div>'+
  '<div class="learnSay withPiece '+(good?'good':L.miss?'miss':'')+'" role="status">'+(route?.job.colours?pieceArt(learnNow(),route.job.colours,{daisy:'edge',cross:'edge',corner:'corner',middle:'edge',twist:'corner'}[L.stage||skill]):'')+'<div><b>'+(good?'✓ ':'')+words[0]+'</b><p>'+(L.miss?L.miss+' ':L.offer&&!L.done?L.offer+' ':'')+words[1]+'</p></div></div>'+
  '<div class="learnArena'+(learnRouted()?' trailArena':'')+'"><div class="viewport"><canvas width="760" height="760" aria-label="'+tr('Your cube')+'"></canvas><b></b></div>'+big+(glance?'<div class="learnGlance" aria-hidden="true">'+glance.say+'</div>':'')+(L.match&&!L.done?'<div class="learnMatch">✓ They match</div>':'')+'</div>'+strip+(intro?'<div class="learnDid learnStart">'+button('learnReady',route.job.past?'▶ Let’s do it':'▶ Let’s go','action')+(L.mine&&route.job.again&&!route.job.out?button('learnMineTry','I’ll try it myself','quiet'):'')+'</div>':'')+
  (L.done&&L.mine?button('learnNext',mine.skill?tr('Next: '+learnTitle(mine.skill)):'Finish','action learnNext')+(mine.skill?button('learnMineLesson','See the lesson first','stageEnd'):''):L.done?button('learnNext',rate?'Next':L.how==='own'&&L.helped?'Try another':L.how==='own'&&(L.check===2||!L.check&&learnState().own>=2)?'Finish':'Next','action learnNext'):
  (L.mine?intro?'':'<div class="learnDid">'+(solo?button('learnMineIn',route.job.colours?'✓ It’s in':'✓ I’ve done it','action',L.auto?'disabled':''):button('learnMineDid',route?mineDone(route.part,route):'✓ Done','action',route&&!L.auto?'':'disabled'))+'</div>':intro?'':'<div class="learnPad">'+(isPattern()||L.path&&!L.path.some(m=>m[0]==='y')?'':'<div class="learnGrip">'+(skill!=='twist'?button('learnSpin0','⟲ Turn the cube')+button('learnSpin1','Turn the cube ⟳'):led&&a.say!=='held'?button('learnOver','⇅ Turn it over','',next==='x2'?'':'disabled'):button('learnSpin0','⟲ Turn')+button('learnOver','⇅ Turn it over')+button('learnSpin1','Turn ⟳'))+'</div>')+turnPad(state,isPattern()?{lefty:'LU',niklas:'RLU'}[skill]||'RU':L.how==='own'&&!L.laid?'RLUDFB':skill==='finish'?['swap','none','hold','slip'].includes(a.say)?'RLU':'RFB':righty||['edges','facing'].includes(skill)?'RU':['middle','place'].includes(skill)?'RLU':skill==='twist'?L.path?'RU':'RUD':skill==='straight'?'RLDF':skill==='gold'?'RLU':skill==='last'?a.say==='corners'?'RUFB':'RLU':'RUF',true)+'</div>')+
  (L.mine?'<div class="learnTools learnOwn">'+(solo?button('learnMineShow','Show me the turns'):button('undo',keyIcon('undo')+'Go back one','',L.turns.length&&!L.auto?'':'disabled'))+button('learnMineLost','My cube looks different')+'</div>':L.path?show&&'<div class="learnTools learnOne">'+show+'</div>':'<div class="learnTools">'+button('undo',keyIcon('undo')+tr('Undo'),'',L.turns.length?'':'disabled')+button('reset',keyIcon('reset')+tr('Reset'))+(rate?L.rate==='warm'?button('learnRateSkip','Skip'):button('learnRateAnother','Another one'):L.how==='own'?button('learnHint','💡 Hint','',L.hint?'disabled':''):show||iconKey('orient','home','Reset view'))+'</div>')+(rate&&L.rate!=='warm'?'<div class="learnTools rateTools">'+button('learnRateNo','I don’t know how')+(learnQuick[L.rate]?'':button('learnRateReal','I can on my own cube'))+'</div>':'')),'learn');
 L.whole=!!route&&next?.[0]==='y';bindSpace(state);
 const [spin0,spin1]=['learnSpin0','learnSpin1'].map(k=>box.querySelector('[data-do='+k+']'));
 spin0?.setAttribute('aria-label','Turn the whole cube to the left');spin1?.setAttribute('aria-label','Turn the whole cube to the right');
 const view=box.querySelector('.viewport canvas'),arena=box.querySelector('.learnArena'),tip=(then,wait)=>view.glance(glance,on=>arena.classList.toggle('glancing',on),then,wait);
 if((L.done||still)&&glance)tip();
 if(!next||help>2||L.auto)return;
 // Point at the next turn, on the keys and on the cube, both at once.
 const slip=L.miss&&!calm()?900:0;
 const m=next,keyFor=m=>box.querySelector('[data-do='+(m==='x2'?'learnOver':m[0]==='y'?'learnSpin'+(m==="y'"?1:0):(m.endsWith("'")?'prime':'side')+sides.indexOf(m[0]))+']'),press=keyFor(m),letter=box.querySelector('.learnBig');
 press?.classList.add('learnNow');
 // They've just done this one right, so the picture keeps still. The letters, the path and the lit key stay.
 if(route&&part?.name&&learnSure.has(part.name))return;
 if(help>1){if(glance)tip();return}
 const canvas=view;
 if(halves.length&&chain.at===part.from&&!calm()){
  // Righty, Lefty and Sune play as one move. The letter, chain and keys follow, but the yellow key stays on the turn to make now.
  const tiles=[...box.querySelectorAll('.learnBlock.open span,.trailTurns i')];
  const play=wait=>canvas.flow(halves.map(v=>v.m),halves.map(v=>learnSeen([...L.turns,...list.slice(part.from,part.from+v.from)])),k=>{
   const m=halves[Math.max(k,0)].m;
   for(const el of box.querySelectorAll('.beat'))el.classList.remove('beat');
   letter.classList.toggle('learnTwo',m.endsWith('2'));letter.querySelector('b').textContent=sign(m);letter.querySelector('small').textContent=m==='U2'?'top left, twice':learnWay[m];
   if(k>=0)for(const el of [letter,tiles[k],keyFor(m)])el?.classList.add('beat')
  },wait);
  if(glance)tip(()=>play(250));else play(600+slip)
 }else{
  // First what it's about, then the turn that deals with it, and round again for anyone who missed it.
  const rock=(wait,after)=>canvas.nudge(m,on=>{for(const el of [press,letter])el?.classList.toggle('beat',on)},wait,after),both=wait=>tip(()=>rock(250,()=>both(200)),wait);
  if(glance)both();else rock((L.match?1800:halves.length?250:700)+slip)
 }
}
// Sequences they've just done right. The picture stops acting these out, until a slip.
const learnSure=new Set(),learnUnsure=()=>{const name=learnRoute()?.part.name;if(name)learnSure.delete(name)};
// On their own go nothing is led, so say when a piece goes in. These are the lessons with pieces to count; the others say so at the end.
const learnCounts=(s=learnNow())=>{
 const L=lesson,own=learnAll.own,list=L.mine||L.rate||L.path||L.how!=='own'?[]:{daisy:['daisy'],cross:['cross','daisy'],corner:['corner'],middle:['middle']}[skill]||[];
 // Part way through a pattern a piece can be in while the layer under it is out. That isn't in yet.
 return list.map(stage=>({stage,in:stage==='corner'&&!own.done('cross',s)||stage==='middle'&&!own.done('corner',s)?[]:own.pieces(stage,s)}))
};
// Start counting afresh from here: what's in, and how many turns the lesson's own way would take to the next piece.
const learnMark=()=>{
 const L=lesson,most=learnCounts();L.most=most.map(v=>v.in.length);L.mark=L.turns.length;let s=learnNow(),n=0;
 while(most.length&&n<40&&!learnEnds(s)&&!learnCounts(s).some((v,k)=>v.in.length>L.most[k])){const {moves}=learnRule(s);if(!moves.length)break;for(const m of moves){s=turn(s,m);if(!'xy'.includes(m[0]))n+=m.endsWith('2')?2:1}}
 // Room for a few turns of looking round, or for doing it another way.
 L.room=Math.max(6,n+4)
};
// A whole star where the piece that's just gone in meets the centre it belongs with.
const learnJoined=(stage,colours,s)=>{
 const here=learnAll.own.find(s,colours),n=stage==='daisy'?here.find(k=>s[k]==='W'):stage==='cross'?here.find(k=>s[k]!=='W'):here.find(k=>points[k][2]===2)??here.find(k=>points[k][0]===2)??here[0];if(n===undefined||stage==='corner')return null;
 const p=points[n],q=points.findIndex(v=>v.every((v,k)=>v===(Math.abs(p[k])===2?p[k]:0))),d=points[q].map((v,k)=>v-p[k]),a=stage==='daisy'?d[0]?[0,0,-1]:[1,0,0]:stage==='cross'?Math.abs(p[0])===2?[0,0,-p[0]/2]:[p[2]/2,0,0]:[0,1,0];
 return [{n,d,a},{n:q,d:d.map(v=>-v||0),a}]
};
function learnTally(move,job){
 const L=lesson,now=learnNow(),counts=learnCounts(now);if(!counts.length)return;
 // The last turn of a pattern only moves the top, so what was said still stands.
 if(!(L.got&&skill==='middle'&&move[0]==='U'))L.got=null;L.offer='';
 // Being shown, it's in when that job is finished.
 if(L.hint&&job&&L.turns.length<job.to)return;
 const at=counts.findIndex((v,k)=>v.in.length>L.most[k]);
 if(at>=0){
  const {stage,in:list}=counts[at],was=learnCounts(learnNow(L.turns.slice(0,-1)))[at].in,colours=list.find(c=>!was.includes(c))||list.at(-1),n=list.length,many=k=>(oneToFour[n]||n)+' '+k+(n>1?'s':'');
  if(!learnEnds(now)){
   if(L.hint){L.hint=L.laid=false;L.chain=null;L.base=0;L.offer='Your go again.'}
   else{L.got={words:{daisy:['That’s '+many('petal'),n<4?'White is next to yellow. Now find another.':'That’s the daisy. Now turn it into the cross.'],cross:['That’s '+many('petal')+' down','White is underneath, and its side matches its centre.'],middle:['That’s '+many('edge')+' in','It matches the centres on both sides.'],corner:['That’s '+many('corner')+' in','It matches the edge beside it.']}[stage],meet:learnJoined(stage,colours,now)};feedback.hit('match')}
  }
  return learnMark()
 }
 // Turn after turn and nothing new in: show them the next one. Not when they're being checked, which is the time to see if it's stuck.
 if(L.hint||L.check||learnEnds(now)||L.turns.slice(L.mark).filter(m=>!'xy'.includes(m[0])).length<L.room)return;
 if(learnRule(now,L.turns).say==='broken')L.stray=true;else{L.offer='Let’s do the next one together.';L.shown=true;learnHelp()}
}
function learnHelp(){
 // Count from what's in now. A piece that's come out again is one to help with.
 const L=lesson;learnMark();learnMiss();L.hint=true;L.got=null;L.stray=false;L.chain=null;
 // The same help as in the lesson, picked up from here. A mixed cube with no daisy yet goes turn by turn.
 L.laid=['daisy','corner','middle'].includes(skill)||skill==='cross'&&daisyCount(learnNow()).petals+daisyCount(learnNow()).home>3;if(L.laid){L.base=L.turns.length;L.ready=undefined}
}
function learnTurn(move,progress=0,auto=false){
 const L=lesson;if(!L||L.done||L.beat||L.auto&&!auto||learnAiming())return;
 // They're doing this piece on their own cube, so the picture waits.
 if(L.mine&&(L.solo===L.turns.length&&!auto||learnPassed()))return;
 // Fast fingers can go past the end of a led step. Its finish is already on the way, so leave that alone.
 if(L.path&&L.turns.length>=L.path.length)return;
 // On a cube of their own the picture has to stay in step with it, so only the turn that's shown is made.
 if(L.mine||L.whole)homeView();
 const before=learnSeen(),expected=L.mine?learnChain().turns[learnChain().at]?.m:L.path?.[L.turns.length];
 if(L.mine&&!expected)return;
 clearTimeout(L.timer);L.miss='';
 if(expected&&move!==expected){
  // Buzz, hold the wrong turn where it got to, then turn it back slowly. Put back in a blink, it isn't noticed.
  L.miss=(L.mine&&move[0]===expected[0]?'The other way.':'Not that one.')+' It’s gone back.';L.boost=true;learnUnsure();feedback.miss();learnPlay();
  box.querySelector('.viewport canvas').refuse(move,progress,before);return
 }
 const r=learnRouted()?learnRoute():null,made=r?L.turns.length+1-r.job.from:0,stars=r&&learnStars(r.job,made-1)?.map(v=>starTurn(v,move));
 if(r?.part.name&&r.made+1===r.part.size&&move===learnPattern(r.part.name)[r.made])learnSure.add(r.part.name);
 if(!L.most)learnMark();L.turns.push(move);L.last=move;if(L.mine){mine.turns=[...L.turns];mineKeep()}
 const R4=CubeLearn.Righty;
 // Where we are in a Righty. Other ways of turning are fine; they just aren't one.
 L.pos=skill!=='corner'?0:move===R4[L.pos]?(L.pos+1)%4:move==='R'?1:0;
 if(L.how!=='own'||L.hint)learnFollowChain(move);
 // Only for the turn the path asked for. In a lesson they can make another one there instead.
 const whole=stars&&!L.auto&&(L.mine||move===learnOf(r.job.parts)[made-1])&&(L.turns.length===r.job.to?learnBeatWords(r.job):(L.stage||skill)==='middle'&&learnMatchAt(r.job)===made?['The front matches','Now for its other colour, on top.']:null);
 learnTally(move,r?.job);
 // In a lesson, the end of a page says it's done already. The star stays whole there.
 if(whole&&!L.mine&&(L.path?L.turns.length===L.path.length:learnPassed()))L.joined=stars;
 else if(whole){L.beat={words:whole,job:r.job,route:r,part:r.at+1,meet:stars};if(!L.mine)L.since=performance.now()}
 learnPlay();
 box.querySelector('.viewport canvas').animateTurn(move,progress,1,before);
 if(L.beat)L.timer=setTimeout(()=>{if(lesson===L&&phase==='play'&&!L.done&&mode===10)learnBeatOver()},learnBeatFor);
 else if(L.path?L.turns.length===L.path.length:learnPassed())
  // Wait a moment. The last turn of a Righty only moves the top, and people's fingers will want to finish it.
  L.timer=setTimeout(()=>{if(lesson===L&&phase==='play'&&!L.done&&mode===10)learnDone()},calm()?250:L.path||!['corner','middle'].includes(skill)?420:1100)
}
function learnDone(){
 const L=lesson;L.done=true;L.miss='';feedback.hit('match');
 // Finished, but not with the turns this lesson is about.
 if(!L.mine&&L.how==='own'&&!L.helped&&rules().long?.(L.turns,L.start,learnNow())){L.long=true;if(!L.rate)learnMiss()}
 if(L.mine)mineFrom(learnNow());
 else if(L.how!=='own')learnSave('g',true,'screen',{step:L.step+1});
 // Rate me doesn't say which way it's hoping for, so the long way isn't a miss there. It isn't practice of the quick one either.
 else if(!L.helped&&!L.long&&!L.check&&L.rate!=='warm')learnSave('o',true);
 learnPlay();box.querySelector('.learnNext').focus({preventScroll:true})
}
// Turns have been taken back. The way on is worked out afresh from the start of the step, and a page that hasn't been reached any more can come round again.
const learnBack=L=>{L.beat=L.joined=L.chain=null;L.base=0;L.last='';if(!L.mine&&L.ready>L.turns.length)L.ready=undefined;L.got=null;L.stray=false;L.offer='';if(L.how==='own')learnMark()};
function learnUndo(){
 const L=lesson;if(L.path||!L.turns.length||L.done||L.auto)return;
 clearTimeout(L.timer);
 // Back to the start of the last step, or of this one if they're part way through.
 if(L.mine){learnUnsure();const r=learnRoute(L.turns.slice(0,-1));L.turns.length=learnTurning(r)?r.job.from:r?.part.from??L.turns.length-1;mine.turns=[...L.turns];mineKeep()}else L.turns.pop();
 learnBack(L);feedback.hit('turn');learnPos();learnPlay()
}
function learnPos(){const L=lesson;L.pos=skill!=='corner'?0:L.turns.reduce((pos,m)=>m===CubeLearn.Righty[pos]?(pos+1)%4:m==='R'?1:0,0)}
function learnReset(){const L=lesson;if(L.path||L.done||L.mine)return;clearTimeout(L.timer);L.turns=[];L.pos=0;L.count=0;L.boost=false;learnBack(L);L.ready=undefined;homeView();learnPlay()}
function learnMiss(){
 // Asking for help is what counts as a miss, so leaving afterwards can't hide it.
 const L=lesson;if(L.helped)return;
 L.helped=true;
 if(L.check){L.missed=true;learnSave(L.due?'r':'o',false)}else learnSave('o',false)
}
function learnNext(){
 const L=lesson,s=learnState();
 if(L.mine)return mine.skill?mineGo():learnParty('led');
 if(L.rate)return rateNext('did');
 if(L.check){
  if(L.helped||L.check===1)return learnGo(L.step,L.helped?L.check:2);
  if(!L.missed)learnSave(L.due?'r':'o',true);
  return learnFinish(L.missed?'miss':'kept')
 }
 if(L.how!=='own')return learnGo(L.step+1);
 if(L.helped||s.own<2)return learnGo(L.step);
 learnSave('',true,'screen',{step:rules().steps.length,memory:today()});learnFinish('memory')
}
// The first whole cube deserves more than a line of text. `real` is one solved in the player's own hands.
function learnParty(real){
 clearInterval(tick);phase='learnt';lesson=null;feedback.hit('finish');
 const bits=Array.from({length:28},(_,k)=>'<i style="left:'+(k*k*31%97+k%3)+'%;background:'+['#ffdf47','#ef3340','#1c60cf','#ff8a1f','#10a567','#fff'][k%6]+';animation-delay:'+(k*k*k*61%887)+'ms;--drift:'+(k*53%60-30)+'px"></i>').join('');
 draw('Learn','<div class="stageWin learnParty"><div class="learnBits" aria-hidden="true">'+bits+'</div><h2 id="soloHeading">'+(real?'You solved your cube!':'You can solve a cube!')+'</h2><canvas width="520" height="520" role="img" aria-label="'+tr('Solved!')+'"></canvas><p>'+
  (real==='led'?'Every turn was yours. Mix it up and try again, and see how much you remember.':real?'A real one, in your own hands. Mix it up and do it again. It gets easier every time.':'Daisy, cross, corners, middle, yellow cross, edges, corners home, and now the twist. That’s every step, and you know them all.')+'</p>'+
  (real?button('learn','Back to Learn','action questStart'):button('learnCube','Now solve a real one','action questStart')+button('learn','Back to Learn','stageEnd'))+'</div>');
 // It turns once, slowly, then rests.
 const c=box.querySelector('.learnParty canvas'),state=learnShow(turn(solved,'x2')),show=k=>renderCube(c,state,k<1?'y':'',k<1?1-(1-k)**3:0,{yaw:.62,pitch:.45,opening:true}),begin=performance.now();
 if(calm())return show(1);
 const spin=now=>{if(!c.isConnected)return;const k=Math.min(1,(now-begin)/1600);show(k);if(k<1)requestAnimationFrame(spin)};requestAnimationFrame(spin)
}
function learnFinish(how){
 if(skill==='twist'&&how==='memory')return learnParty(false);
 const s=learnState();clearInterval(tick);phase='learnt';lesson=null;feedback.hit('finish');
 const t=learnTalk[skill],next=how==='memory'&&(learnNextUp()||learnExtraUp());
 const text={memory:['From memory!',t.memory],kept:[s.kept?'Remembered!':'Still got it!',s.kept?'It’s sticking.':'Two cubes, no help.'],miss:['Nearly','You needed a hint this time, so we’ll come back to it soon. You haven’t lost anything.']}[how];
 draw('Learn','<div class="stageWin"><h2 id="soloHeading">'+text[0]+'</h2><p>'+text[1]+'</p>'+(next?button('learnOn',tr('Next: '+learnTalk[next].title),'action questStart')+button('learnCube','Try it on my own cube','stageEnd'):button('learnCube','Try it on my own cube','action questStart'))+button('learn','Back to Learn','stageEnd')+'</div>')
}
function learnCube(){
 openHub(10,'learnCube');lesson=null;
 const [line,list,check,yes]=learnTalk[skill].cube;
 draw('On my own cube',pageHead('On my own cube',line)+'<div class="learnHow"><ol>'+list+'</ol><p>'+check+'</p></div>'+
  button('learnYes',yes,'action questStart')+
  '<div class="hubGrid">'+button('learnNo','Not yet')+'</div></div>')
}
function mineAct(a){
 if(!a)return openPage(learnMine);
 if(a==='Scan')return openPage(()=>openSolver({purpose:'teach',puzzle:mineSize}));
 if(a.startsWith('Cube')){const e=mineSaved[+a.slice(4)];if(e)mineStart(e);return openPage(learnMine)}
 if(!mine?.skill)return openPage(learnMine);
 if(a==='New'){
  let saved=false;try{saved=mineSize==='2x2'?pocketRows().some(e=>e.cube===mine.cube):window.CubeLibrary.backup().entries.some(e=>e.cube===mine.cube)}catch{}
  return confirmAction('Use a different cube?',saved?'You’ll lose your place on this one. The cube itself stays saved in My Cube.':'You’ll lose this one. It isn’t saved in My Cube.','Choose another',()=>{mine=null;mineKeep();openPage(learnMine)})}
 if(a==='Lost')return openPage(learnLost);
 if(a==='Go')return mineGo();
 if(a==='Lesson'){skill=mineLesson();return openPage(learnSkill)}
 if(phase!=='play'||!lesson?.mine||lesson.done)return;
 // The next button appears under the same finger, so a double tap mustn't count as a turn made.
 if((a==='Did'||a==='In')&&performance.now()-(lesson.since||0)<350)return;
 if(a==='Did')return mineDid();
 if(a==='Try'||a==='Show'){lesson.ready=lesson.turns.length;lesson.solo=a==='Try'?lesson.ready:null;lesson.since=performance.now();return learnPlay()}
 if(a==='In')return mineIn();
}
function learnAct(a){
 if(a==='learnReady'){if((lesson?.mine||lesson?.opens||lesson?.beat)&&performance.now()-(lesson.since||0)<350)return;if(lesson?.beat)return learnBeatOver();if(phase==='play'&&lesson&&!lesson.done){if(mineSkips().length&&lesson.mine&&!lesson.turns.length){mine.skips=[];mineKeep();homeView()}else if(learnAiming()){lesson.aim='seen';homeView()}else lesson.ready=lesson.turns.length;lesson.since=performance.now();learnPlay()}return}
 if(a==='learn')return openPage(phase==='play'&&lesson?lesson.rate?learnRate:lesson.mine?learnMine:learnSkill:learnPage);
 if(a==='learnCoach')return openPage(()=>{coachFor=pocket()?'2x2':'3x3';learnCoach()});
 if(a.startsWith('learnCoachFor-'))return openPage(()=>{coachFor=a.slice(14);learnCoach()});
 if(a==='learnLastLayer')return openGame('cases',{puzzle:'3x3',back:()=>openPage(learnPage)});
 if(a==='learnQuickTwo')return openGame('cases',{puzzle:'2x2',back:()=>openPage(learnMine)});
 if(a==='learnCoachLesson')return coachFor==='2x2'?openPage(()=>{skill='facing';learnSkill()}):openGame('pyraminx',{puzzle:'pyraminx',learn:true});
 if(a==='learnCoachWay')return openGame('cases',{puzzle:coachFor,back:()=>openPage(learnCoach)});
 if(/^learnCoachWay(Yes|No|Again)$/.test(a)){
  const said=coachWaysClean(getItem(coachWaysKey,null)),k=coachWays[coachFor];if(a.endsWith('No'))said[k]='no';else if(a.endsWith('Again')||said[k]==='yes')delete said[k];else said[k]='yes';
  putItem(coachWaysKey,{version:1,said});return openPage(learnCoach)
 }
 if(a==='learnCoachStarter'){
  const e=window.CubeStarters?.pick(coachFor);if(e)return cubePage('saved',coachFor==='2x2'?true:coachFor==='pyraminx'?'pyraminx':false,undefined,e.id);
  return learnCoach();
 }
 if(a==='learnCoachSolve')return openGame('solveACube',{puzzle:coachFor});
 // Saying no to where Rate me put them means it's worth asking again.
 if(/^learnCoach(Yes|No)\d+$/.test(a)||a==='learnCoachAgain'){
  const was=coachKept(),said={...was.said},k=[...learnSkills,...learnExtra][+a.replace(/\D/g,'')];
  if(a==='learnCoachAgain'){for(const k of learnExtra)if(said[k]==='no')delete said[k]}else if(a.startsWith('learnCoachNo')){if(learnSkills.includes(k)){delete said[k]}else said[k]='no'}else if(said[k]==='yes')delete said[k];else said[k]='yes';
  putItem(coachKey,{version:1,...was,said});return openPage(a.startsWith('learnCoachNo')&&learnSkills.includes(k)?learnRate:learnCoach)
 }
 if(a==='learnTwo'){mineUse('2x2');return openPage(learnMine)}
 if(a==='learnWords')return openWord();
 if(a.startsWith('learnMine'))return mineAct(a.slice(9));
 if(a==='learnRate')return openPage(learnRate);
 if(a==='learnRateOn')return rateCube();
 if(a==='learnRateMore')return rated?.place===''?rateMore(0):openPage(learnRate);
 if(a==='learnRateNever'){rated=null;ratePlace(learnSkills[0]);skill=learnSkills[0];return learnGo(Math.min(learnState().step,rules().steps.length-1))}
 if(/^learnRate[123]$/.test(a))return rateStart(+a.at(-1));
 if(a.startsWith('learnRate')){if(phase==='play'&&lesson?.rate&&!lesson.done)rateNext({learnRateNo:'no',learnRateReal:'real'}[a]||'another');return}
 if(a.startsWith('learnOpen')){skill=[...learnSkills,...learnExtra][+a.slice(9)]||skill;return openPage(learnSkill)}
 if(a==='learnOn')skill=learnNextUp()||learnExtraUp()||skill;
 if(a==='learnGo'||a==='learnOn')return learnGo(Math.min(learnState().step,rules().steps.length-1));
 if(a==='learnFirst')return learnGo(0);
 if(a==='learnDue')skill=learnDue()||skill;
 if(a==='learnCheck'||a==='learnDue'){lesson=null;return learnGo(rules().steps.length-1,1)}
 if(a==='learnCube')return openPage(learnCube);
 if(a==='learnYes'||a==='learnNo'){learnSave('o',a==='learnYes','cube');if(a==='learnYes'&&skill==='twist')return learnParty(true);if(a==='learnYes')feedback.hit('match');return openPage(learnSkill)}
 if(a==='learnNext'&&lesson?.done)return learnNext();
 if(phase!=='play'||!lesson||lesson.done)return;
 if(a==='learnHint'){learnHelp();return learnPlay()}
 if(a==='learnShow'){lesson.boost=true;return learnPlay()}
 if(a==='learnSpin0')return learnTurn('y');
 if(a==='learnOver')return learnTurn('x2');
 if(a==='learnSpin1')return learnTurn("y'")
}
// The shortest way back for any cube up to six turns away, or nothing if it's further.
// Colours are read from the centres, so it doesn't matter how the cube is held.
const isSolved=state=>{const at=pocketSize(state)?[0,2,6,8]:[0,1,2,3,4,5,6,7,8];return faceOrder.every(f=>at.every(i=>state[f[i]]===state[f[0]]))};
let nearSolved;
function shortWay(state){
 if(!nearSolved){
  const ids=points.map((_,i)=>i),steps=[...sides].flatMap(f=>['',"'",'2'].map(m=>[f+m,turn(ids,f+m)]));
  const goal=points.map((p,i)=>faceOrder.findIndex(f=>f.includes(i))).join('');
  const near=new Map([[goal,[]]]);let edge=[goal];
  for(let d=0;d<3;d++){
   const next=[];
   for(const s of edge)for(const [m,p] of steps){let t='';for(const i of p)t+=s[i];if(!near.has(t)){near.set(t,[reverseTurn(m),...near.get(s)]);next.push(t)}}
   edge=next
  }
  nearSolved={near,steps}
 }
 const {near,steps}=nearSolved,name=Object.fromEntries(faceOrder.map((f,k)=>[state[f[4]],k]));
 const start=state.map(c=>name[c]).join('');
 if(near.has(start))return near.get(start);
 const seen=new Set([start]);let edge=[[start,[]]];
 for(let d=0;d<3;d++){
  const next=[];
  for(const [s,path] of edge)for(const [m,p] of steps){
   let t='';for(const i of p)t+=s[i];
   if(seen.has(t))continue;seen.add(t);
   const rest=near.get(t);if(rest)return [...path,m,...rest];
   next.push([t,[...path,m]])
  }
  edge=next
 }
}
// The same date gives the same five cubes on every device. Changing anything here changes past days too, so leave it alone.
function daySolves(day){
 return [1,2,3,4,5].map(n=>{
  let seed=day*8+n;
  const random=k=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)%k};
  for(;;){
   let start=solved;for(let i=0;i<n;i++)start=turn(start,'RLUDFB'[random(6)]+['',"'",'2'][random(3)]);
   const path=shortWay(start);if(path.length===n)return {start,path}
  }
 })
}
window.daySolves=daySolves;
// A game's puzzle can be turned right round, so its back is only drawn as well when it's asked for. That leaves room for a bigger one.
let daySolve=null,solveSides=true,gameSides=false;
const inMoves=i=>tr('Solve it in {n}').replace('{n}',i+1);
function solvesPage(){
 clearInterval(tick);syncSolves();
 practiceTimer=false;result=null;phase='solves';mode=7;dayKey=today();dailyDate=dateOf(dayKey);daySolve=null;
 const row=solvesFor(dayKey),solved=row.map(v=>!!v&&v.h<2),crowns=row.map(crowned),next=nextSolve(),count=solved.filter(Boolean).length,won=crowns.filter(Boolean).length,days=playDays();
 const date=new Date(dayKey*86400000).toLocaleDateString(locale()==='en'?'en-GB':locale(),{timeZone:'UTC',weekday:'long',day:'numeric',month:'long',year:'numeric'}).replace(/^(\w+day),/,'$1');
 const cubes=daySolves(dayKey).map(v=>visiblePlanes(v.start));
 let body='<div class="questIntro"><h2 id="soloHeading">'+tr('Par Five Solve')+'</h2><time>'+date+'</time>'+questPath(solved,next,next<0,cubes,row.map((_,i)=>inMoves(i)),crowns)+
  '<strong>'+(count===5?tr('All five solved!'):count?count+' / 5':tr('How far can you get today?'))+(won?' · 👑 '+won:'')+'</strong>';
 if(next>=0)body+=button('cube'+next,'<span aria-hidden="true">▶</span> '+(row.some(Boolean)?tr('Continue')+' · '+inMoves(next):tr('Play today’s challenge')),'action questStart')+
  '<div class="questLimit">👑 '+tr('Fewest moves wins a crown')+'</div>';
 body+='</div>';
 if(next<0)body+='<div class="questFinish"><h3>'+tr('Time to practise!')+'</h3>'+slots(1,row.map((v,i)=>button('cube'+i,'<b>'+(crowns[i]?'👑 ':solved[i]?'✓ ':'▶ ')+inMoves(i)+'</b><span>'+(v.m?tr('Moves')+' '+v.m+' · ':'')+tr('Practise')+'</span>','tier l'+i)).join(''))+'</div>';
 const best=Math.max(0,...Object.values(data.solves||{}).map(r=>r.filter(v=>v&&v.h<2).length));
 body+=statsBar(days,tr('Best')+' · '+best+'/5')+button('soloGuide',uiIcon('help')+tr('How to play'),'dailyGuide');
 draw('Par Five Solve',body)
}
const statsBar=(days,right)=>button('dailyStats','<span><span aria-hidden="true" class="awardIcon">🔥</span><span class="streakText"><small>'+tr('Streak')+'</small>'+(days?days+' '+tr(days===1?'day':'days'):tr('Start a streak'))+'</span>'+(days?lastPlayed():'')+'</span><span><span aria-hidden="true" class="awardIcon">🏆</span>'+right+'</span>','questStats','title="'+tr('My records')+'"');
function startSolve(i){
 const {start,path}=daySolves(today())[i];
 daySolve={day:today(),i,start,path};mode=7;phase='play';practiceTimer=false;result=null;
 puzzle=['G'.repeat(9),path];history=[];rawMoves=[];homeView();dayLooked();solvePlay()
}
const greenMove=m=>({L:'F',F:'R',R:'B',B:'L'}[m[0]]||m[0])+m.slice(1);
// What's been played, as turns of the sides with these middles, however the cube has been held. A middle layer turning one way is the two
// sides turning the other. The saved cubes are written like this, with their letters in `solverInk`. A 2×2 has no middles, and never moves round.
function fixedTurns(start,moves){
 if(pocketSize(start))return joinTurns(moves);
 const ink=Object.fromEntries(Object.entries(solverInk).map(([f,c])=>[c,f])),out=[];let state=start;
 const add=(side,n)=>out.push(ink[state[faceOrder[sides.indexOf(side)][4]]]+["","","2","'"][(n%4+4)%4]);
 for(const m of moves){
  const n=m[1]==="'"?-1:m[1]==='2'?2:1,pair={M:'LR',E:'DU',S:'FB'}[m[0]];
  if(pair){add(pair[0],-n);add(pair[1],n)}else if(sides.includes(m[0]))add(m[0],n);
  state=turn(state,m)
 }
 return joinTurns(out)
}
function joinTurns(moves){
 const out=[],q=m=>m[1]==="'"?3:m[1]==='2'?2:1,across={U:'D',D:'U',R:'L',L:'R',F:'B',B:'F'};
 for(const m of moves){
  const k=out.at(-1)?.[0]===m[0]?out.length-1:out.at(-1)?.[0]===across[m[0]]&&out.at(-2)?.[0]===m[0]?out.length-2:-1;
  if(k<0){out.push(m);continue}
  const n=(q(out[k])+q(m))%4;if(n)out[k]=m[0]+['','','2',"'"][n];else out.splice(k,1)
 }
 return out
}
// A 3×3 from the game, written the solver's way.
function solverCube(state){
 const flip=['','x','x2',"x'",'z',"z'"].map(m=>m?turn(state,m):state).find(s=>s[faceOrder[2][4]]==='W');
 let s=flip;while(s[faceOrder[4][4]]!=='R')s=turn(s,'y');
 const ink=Object.fromEntries(Object.entries(solverInk).map(([f,c])=>[c,f]));
 return [...'URFDLB'].map(f=>faceOrder[sides.indexOf(f)].map(i=>ink[s[i]]).join('')).join('')
}
// The saved copy of today's cube, if there is one. Looking at its answer there counts here too.
const dayEntry=run=>{try{const cube=solverCube(run.start);return window.CubeLibrary?.backup()?.entries.find(e=>e.cube===cube)}catch{}};
function dayLooked(){
 if(helpUsed(daySolve.day,daySolve.i)<2&&dayEntry(daySolve)?.seen){useHelp(2);keepSolve({m:0,h:2})}
}
// The same for the shared Par Five game: today's level with this cube is practice from now on, and so is one that's being played.
function parSeen(cube){
 if(!window.CubeParFive)return;const day=today();
 for(const [id,set] of [['parFiveSolve',day],['parFiveScramble',day+50000]]){
  const i=daySolves(set).findIndex(v=>solverCube(v.start)===cube),name=gameKey(id,'3x3'),now=getItem(name,null);if(i<0||CubeParFive.read(now,'3x3').days[day]?.[i]?.seen)continue;
  try{localStorage.setItem(name,JSON.stringify(CubeParFive.join(now,{version:1,days:{[day]:Array.from({length:5},(_,k)=>k===i?{seen:true}:null)},run:null},'3x3')))}catch(e){console.error(e)}
 }
}
// Everything else here that says what's been done with today's 3×3s, or that their answers have been seen: what the 3×3 kept before it joined the shared game, and any
// that were looked up in My Scrambles, perhaps before they came round. It goes into the shared game when that's opened, and as soon as a backup's been put back, as one may be being played in another tab.
function parKnown(){
 if(!window.CubeParFive)return;
 try{
  syncSolves();const day=today(),old=parOld(day),name=gameKey('parFiveSolve','3x3');
  if(old.days[day].some(Boolean)){const now=getItem(name,null),next=JSON.stringify(CubeParFive.join(now,old,'3x3'));if(next!==JSON.stringify(now))localStorage.setItem(name,next)}
 }catch(e){console.error(e)}
 try{const seen=new Set((window.CubeLibrary?.backup()?.entries||[]).filter(e=>e.seen).map(e=>e.cube));if(seen.size)for(const set of [0,50000])for(const v of daySolves(today()+set)){const cube=solverCube(v.start);if(seen.has(cube))parSeen(cube)}}catch(e){console.error(e)}
}
function parOpen(id){parKnown();openGame(id,{puzzle:'3x3'})}
// Told whenever the answer to a cube is shown or taught, however the cube got there. If it's one of today's, that's help with it, for good.
// A result earned first still stands.
window.cubeSeen=cube=>{
 parSeen(cube);const day=today(),i=daySolves(day).findIndex(v=>solverCube(v.start)===cube);if(i<0)return;
 syncSolves();if(helpUsed(day,i)>1)return;
 const row=v=>({[day]:Array.from({length:5},(_,k)=>k===i?v:null)});
 mergeHelp({[day]:Array.from({length:5},(_,k)=>k===i?2:0)});mergeSolves(row({m:0,h:2}));save()
};
// Where Save puts things. A cube that isn't in My Scrambles yet goes in first.
function saver(run){
 const L=window.CubeLibrary,cube=solverCube(run.start),entered=fixedTurns(run.start,run.path);
 const id=L.add({cube,best:{entered},excluded:entered.length-1,mine:true});
 if(!id)return null;
 if(helpUsed(run.day,run.i)>1)L.seen(id);
 return {mine:m=>L.keepMine(id,m)&&L.keepPart(id,null),part:p=>L.keepPart(id,p)}
}
function keepMoves(whole){
 const run=daySolve,turns=fixedTurns(run.start,rawMoves);let ok=false;
 try{const to=saver(run),at=Date.now(),helped=helpUsed(run.day,run.i)>0;if(to)ok=(whole?to.mine({turns,at,helped}):to.part({turns,at,helped,ms:0}))!==null}catch(e){console.error(e)}
 return ok
}
function saveMoves(){
 if(mode!==7)return;
 const good='✓ '+tr('Saved in My Scrambles'),bad=tr('Couldn’t save. This device may be out of space.');
 if(phase==='play'){if(history.length){const ok=keepMoves(false);solvePlay(ok?good:bad)}return}
 if(phase!=='finished')return;
 const b=box.querySelector('[data-do=saveMoves]'),ok=keepMoves(true);
 b.textContent=ok?good:bad;b.disabled=ok;box.querySelector('.saveNote')?.remove();b.setAttribute('role','status')
}
// Offered once it's solved. Saving takes the place of an earlier solution, so it says so first.
function saveButton(){
 const run=daySolve,at=dayEntry(run),old=at?.mine,same=old&&!at.part&&old.turns.join()===fixedTurns(run.start,rawMoves).join();
 return same?'<p class="saveNote">✓ '+tr('Saved in My Scrambles')+'</p>':button('saveMoves',tr('Save my solution'),'action questStart'+' saveMoves')+(old&&old.turns.join()!==fixedTurns(run.start,rawMoves).join()?'<p class="saveNote">'+tr('This replaces the {n}-move solution you saved before.').replace('{n}',old.turns.length)+'</p>':'')
}
function solvePlay(note=''){
 const state=history.at(-1)||daySolve.start,moves=playedMoves();
 const goal='<div class="solveGoal">'+tr('Target')+'<canvas width="240" height="240" aria-hidden="true"></canvas><span class="inMoves">'+inMoves(daySolve.i)+'</span><p class="clue" role="status">'+note+'</p></div>';
 const cube='<div class="viewport"><canvas width="760" height="760" aria-label="'+tr('Your cube')+'" aria-describedby="dragTip"></canvas><b></b></div>';
 const tools='<div class="solveTools">'+button('undo',keyIcon('undo')+tr('Undo'),'',history.length?'':'disabled')+
  button('reset',keyIcon('reset')+'<span>'+tr('Reset')+'</span>','','aria-label="'+tr('Reset cube')+'"')+iconKey('hiddenFaces','hidden','Hidden faces','aria-pressed="'+solveSides+'"')+iconKey('orient','home','Reset view')+'</div>';
 draw('Par Five Solve','<div class="solveMain '+(withButtons?'padSolve':'touchSolve')+'"><div><div class="solveArena">'+goal+cube+'</div>'+controlsTip()+(solveSides?'<div class="rear"></div>':'')+'</div><div>'+turnPad(state,pocketSize(state)?'RLUDFB':undefined)+
  '<div class="solveTrack"><strong aria-live="polite">'+tr('Moves')+' '+solveMoves()+'</strong>'+playedStrip(moves)+'<span class="levelClock">'+'<small>'+tr('Level')+' '+(daySolve.i+1)+'</small></span></div>'+tools+'</div></div>'+
  '<div class="solveBottom"><div class="solveActions">'+button('clue','💡 '+tr('Give me a clue'))+button('showSolve','▶ '+tr('Watch the solution'))+'</div>'+
  (history.length?button('saveMoves',tr('Save my moves so far'),'stageEnd saveMoves'):'')+
  '<details><summary>'+tr('Controls')+'</summary><p>'+tr(solvesHelp)+'</p><p>'+tr('Play Par Five Scramble or Par Five Solve each day to keep your streak.')+'</p><p id="swipeHint">'+guideText('swipe')+'</p><p id="dragTip">'+guideText('view')+'</p>'+turnHelp(true,false)+'</details></div>','solves');
 bindSpace(state);renderCube(box.querySelector('.solveGoal canvas'),pocketSize(state)?readPocket(pocketStart):solved)
}
// Par Five Solve adds up each turn as it's made, as the 2×2 and the Pyraminx do, so turning one back costs a move, and so does every Undo. The
// same quarter turn twice is a half turn, which is one move. It stops at the most a saved result can hold.
const parFive=()=>mode===7&&daySolve||null,parFiveFresh=()=>{const run=parFive();if(run){run.moves=0;run.costs=[]}};
const parFiveTurn=move=>{const run=parFive();if(!run)return;if(!run.costs)parFiveFresh();const half=run.costs.at(-1)>0&&move[1]!=='2'&&rawMoves.at(-1)===move,cost=half?0:moveScore([move]);run.costs.push(cost);run.moves=Math.min(4096,run.moves+cost)};
const parFiveUndo=()=>{const run=parFive();if(run){run.costs.pop();run.moves=Math.min(4096,run.moves+1)}};
const solveMoves=()=>{const run=parFive();return run?run.moves||0:moveScore(playedMoves())};
const helpUsed=(day,i)=>Math.max(data.solveHelp?.[day]?.[i]||0,solvesFor(day)[i]?.h||0);
// Written down as soon as it's asked for, so leaving straight afterwards can't lose it.
function useHelp(level){
 const row=Array(5).fill(0);row[daySolve.i]=level;mergeHelp({[daySolve.day]:row});save()
}
function giveClue(){
 if(mode!==7||phase!=='play')return;
 useHelp(1);
 const way=shortWay(history.at(-1)||daySolve.start);
 solvePlay('💡 '+(way?tr('{n} to go').replace('{n}',way.length):tr('More than 6 to go. Try Undo or Reset.')))
}
function keepSolve(result){
 const row=Array(5).fill(null);row[daySolve.i]=result;mergeSolves({[daySolve.day]:row});save();if(result.h<2)streakPuzzle('3x3')
}
function showSolve(){
 if(mode!==7||phase!=='play')return;
 useHelp(2);keepSolve({m:0,h:2});
 history=[];rawMoves=[];parFiveFresh();homeView();solvePlay();
 const {start,path,i}=daySolve,states=[start];for(const m of path)states.push(turn(states.at(-1),m));
 playRoute({title:inMoves(i),...pocketSize(start)?{}:{front:start[faceOrder[4][4]],top:start[faceOrder[2][4]]},states,path,pace:'slow',end:'Solved!'})
}
function cubeDone(move,progress,before){
 // Look at what every tab has saved first: the help may have been used in another one.
 syncSolves();dayLooked();
 const run=daySolve,used=helpUsed(run.day,run.i),help=used>0,viewed=used===2,m=solveMoves();
 // Once the solution has been watched, solving it again is practice.
 if(!viewed)keepSolve({m,h:used});
 const win=()=>{if(daySolve!==run||mode!==7||phase!=='settling')return;cubeWin(m,help,viewed)};
 solvePlay();phase='settling';
 if(calm()){feedback.hit('turn');return win()}
 box.querySelector('.viewport canvas').animateTurn(move,progress,1,before);
 setTimeout(win,move.endsWith('2')?520:380)
}
function cubeWin(m,help,viewed){
 phase='finished';
 const {day,i}=daySolve,least=i+1,crown=m===least&&!help&&!viewed,next=nextSolve(),row=solvesFor(day),count=row.filter(v=>v&&v.h<2).length;
 feedback.hit(count===5&&row[i].m===m?'finish':'match');
 draw('Par Five Solve','<div class="stageWin"><div class="stageTop">'+button('solves','←','','aria-label="'+tr('Par Five Solve')+'"')+
  '<div><b>'+tr('Par Five Solve')+' · '+count+' / 5</b><div class="stagePips" aria-hidden="true">'+row.map(v=>'<i class="'+(v&&v.h<2?'won':'')+'"></i>').join('')+'</div></div><span></span></div>'+
  '<h2 id="soloHeading">'+tr('Congratulations!')+'</h2><div class="stageHero">'+heroCube(visiblePlanes(history.at(-1)))+
  '<div class="stageNumbers"><b class="stageRank">'+inMoves(i)+'</b><div class="stageTime">'+tr('Moves')+' '+m+'</div>'+
  '<div class="stageMoves"><span>'+tr('Fewest possible: {n}').replace('{n}',least)+'</span></div>'+(crown?'<b class="stagePerfect">👑 '+tr('Fewest moves!')+'</b>':'')+'</div></div>'+
  (next>=0?button('nextCube',tr('Continue')+' · '+inMoves(next)+'  →','action questStart'):button('solves',tr('Back to Par Five Solve'),'action questStart'))+
  (viewed?'':saveButton())+(m>least?button('againCube','↻ '+tr('Try again'),'stageEnd'):'')+'</div>'+
  '<div class="stageInfo"><b class="stageStreak">🔥 '+tr('Streak')+' · '+playDays()+' '+tr(playDays()===1?'day':'days')+lastPlayed()+'</b><div class="resultFacts"><span>'+tr(viewed?'Solution viewed':help?'You used a clue':'No solution viewed')+'</span></div>'+
  '<details><summary>'+tr('Your solution')+'</summary>'+playedStrip(playedMoves())+'</details></div>')
}
// Cube-by-cube mosaic runs are independent of one-cube scores and daily attempts.
const tileDialog=document.createElement('dialog');
tileDialog.id='tileChallenge';tileDialog.setAttribute('aria-labelledby','soloHeading');
document.body.append(tileDialog);
const progressKey='studio3.pictureRuns.v1';
let runs=getItem(progressKey,{}),tileRun=null,restoreSolo=null,paintSignature='',savedOK=true;
if(!runs||typeof runs!=='object'||Array.isArray(runs))runs={};
const tileLabel=k=>tr('Row')+' '+(Math.floor(k/(side/3))+1)+' · '+tr('Column')+' '+(k%(side/3)+1);
window.finishedRun=s=>Array.isArray(runs[s])&&runs[s].slice(0,s.length/9).filter(doneTile).length===s.length/9;
window.completedRuns=()=>Object.keys(runs).filter(s=>valid(s)&&window.finishedRun(s));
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
  if(!distances.has(key))distances.set(key,moveScore(findPath(face)));
  list.push({...v,k,face,min:distances.get(key)})
 });
 return list
}
// Uniform faces need no turns and therefore carry no solving method.
const solveMethod=s=>s.unknown?(s.moves?'Screen and physical cube':'Solved with a physical cube'):(s.moves?'Solved on screen':'No moves needed');
const solutionUse=s=>s.assisted?'Solution viewed':'No solution viewed';
const formatScore=s=>s.unknown?(s.moves?s.moves+'*':'—'):String(s.moves);
const moveNote=s=>!s.unknown?'':tr(s.moves?'On-screen moves only':'Moves not recorded');
function victoryHeader(s,updated,back){
 const colours=['#ffdf47','#ff8271','#55e3be','#73baff'];
 const pieces=Array.from({length:20},(_,i)=>{
  const left=i%2?100-(3+i*3%19):2+i*3%19;
  return `<i aria-hidden="true" style="left:${left}%;top:${(i*37)%90}%;background:${colours[i%4]};--spin:${i*61}deg;--delay:${(i%6)*60}ms"></i>`
 }).join('');
 return `<div class="victory">${pieces}<span class="cup" aria-hidden="true">🏆</span><h2 id="${back?'soloHeading':'pictureHeading'}">${tr('Congratulations!')}</h2><strong>${back?tr('Matched!'):tr(updated?'New score!':'Picture complete!')} · ${s.count}/${s.count}</strong><button ${back?'data-do="'+back+'"':'data-view="close"'} aria-label="${tr('Close')}">×</button></div>`
}
const scoreNotes=s=>(s.unknown?'<small>'+(s.moves?'* ':'')+moveNote(s)+'</small> ':'')+(s.assisted?'<small>▶ '+tr('Solution viewed')+'</small>':'');
function pictureCard(s,min,match=null){
 const design=match?match.pattern:pixels,lines=[];
 if(match?.sequence?.length)for(let j=0;j<match.sequence.length;j+=12)lines.push(match.sequence.slice(j,j+12).join(' '));
 const caption=match?tr('1 cube')+' · '+tr(match.level===null?'Matched!':levels[match.level])+(match.training?' · '+tr('Practice only'):''):tr('Picture complete!')+' · '+s.count+' / '+s.count;
 const {canvas,text,panel,pattern,muted,cardHeight}=shareCard('#f6f7fa',tr(match?'One Face':'Mosaics'),caption+' · '+(match?match.date:dateOf(today())),1290+(lines.length?75+46*lines.length:0));
 pattern(design,!!match,235);
 panel(920,cardHeight-940);
 text(975,tr('Total time'),31,muted,400);text(1050,fmt(s.sum),72);
 text(1102,s.unknown&&!s.moves?moveNote(s):tr(s.unknown?'On-screen moves only':'Total moves')+' · '+s.moves,36);
 text(1150,tr('Minimum moves')+' · '+min,34);
 text(1196,tr(match?match.method:solveMethod(s)),30,'#146050');
 text(1234,tr(match?helpStatus(match):solutionUse(s)),27,muted,400);
 if(lines.length){text(1290,tr('Your solution'),30);lines.forEach((line,i)=>text(1336+i*46,line,32))}
 return canvas
}
// A timed build tracks progress on physical cubes, not individual turns.
window.buildResult=(pattern,time,training)=>{
 const section=$('raceShare'),minimum=$('raceMinimum'),title=tr('Timed build');
 const day=dateOf(today()),save=$('raceSave'),send=$('sendRace'),method=tr(physicalMethod);
 section.querySelector('b').textContent=shareName()+' · '+method;
 send.textContent=(permitted()?'↗ ':'🔒 ')+tr('Share result');
 send.onclick=()=>protect(()=>{
  const current=()=>!section.hidden&&$('race').open;if(!current())return;
  const card=shareCard('#fff2f0',title,tr(dims(pattern))+' · '+day,1190);
  card.pattern(pattern,false,235);card.panel(920,250);
  card.text(975,time?tr(training?'Practice':'Total time'):tr('Picture complete!'),32,card.muted,400);
  if(time)card.text(1050,time,72);
  card.text(1100,minimum.textContent,34);card.text(1150,method,30,'#146050');
  sendCard(card.canvas,'build-'+day+'.png',save,current)
 })
};

// The next size up of a finished gallery picture, unless it's already built. The rocket everyone starts with has a bigger cousin.
// One of the game's own pictures, rather than something they've drawn. Only these can be shared.
const fromGallery=()=>Object.keys(artFor(side)).some(n=>design(n)===pixels);
function biggerPicture(){
 const z=side===9?18:side===18?30:0,name=z&&Object.keys(artFor(side)).find(n=>design(n)===pixels);if(!name)return null;
 const as=artFor(z)[name]?name:name==='Little rocket'?'Rocket launch':'',art=artFor(z)[as];
 return art&&!pictureDone(art)?{z,name:as,art,count:z*z/9}:null
}
function showPicture(view='result',updated=false){
 const over=revealedMystery();if(over)return mysteryResult(over,over.ended);
 const s=pictureStats();
 if(!s.completed)return;
 const list=playedTiles(s),min=list.reduce((sum,e)=>sum+e.min,0);
 if(!s.finished&&view==='result')view='time';
 const summary=view==='result',target=pixels,bigger=summary?biggerPicture():null,tour=summary&&!tried.home;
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
   (tour?action('tour',tr('See what else you can play'),'primary'):'')+
   (bigger?action('bigger','<canvas width="180" height="180" aria-hidden="true"></canvas><span>'+tr('Build it bigger')+'<small>'+tr(bigger.count+' cubes')+'</small></span>',(tour?'':'primary ')+'biggerKey'):'')+
   (fromGallery()?'<p><b>'+shareName()+'</b></p>'+action('share',(permitted()?'↗ ':'🔒 ')+tr('Share result'),bigger||tour?'':'primary')+'<div id="pictureSave" role="status"></div>':'')+
   action('time',retryable?'↻ '+tr('Improve a cube'):tr('Cube breakdown'))
 }else{
  const excess=e=>e.moves===null?-Infinity:e.moves-e.min;
  list.sort((a,b)=>(view==='time'?b.ms-a.ms:excess(b)-excess(a))||a.k-b.k);
  html+=shortcuts+'<p>✓ '+s.completed+'/'+s.count+' · '+tr(view==='time'?'Slowest first':'Most extra moves first')+'</p>'+scoreNotes(s)+
    (s.finished?action('result','🏆 '+tr('Picture complete!')):'')+
    '<p>'+tr('Tap a cube to retry it. Your previous score is safe.')+'</p><div class="pictureRows">';
  for(const e of list){
   html+=`<button type="button" data-tile="${e.k}" ${e.min?'':'disabled'}><canvas width="90" height="90"></canvas><span><b>${tileLabel(e.k)}</b> ${e.help?'▶':''}<br>⏱ ${fmt(e.ms)} · ${tr('Moves')} ${e.moves??'—'}<br>${tr('Minimum moves')} ${e.min}</span><strong>${!e.min?'✓':view==='moves'&&excess(e)>0?'+'+excess(e)+' ↻':'↻'}</strong></button>`
  }
  html+='</div>'
 }
 if(!summary)html+=action('restart','↺ '+tr('Start picture again?'),'restartPicture');
 pictureDialog.innerHTML=html;
 function replay(k){
  if(target!==pixels)return pictureDialog.close();
  pictureDialog.close();
  if(tileRun)leaveTile();
  enterTile(k)
 }
 if(summary){
  const image=$('finalPicture');
  paintPicture(image,pixels);if(bigger)paintPicture(pictureDialog.querySelector('.biggerKey canvas'),bigger.art);
  if(image.hasAttribute('role')){
   image.onclick=e=>{
    const r=image.getBoundingClientRect(),n=side/3;
    const cell=v=>Math.max(0,Math.min(n-1,Math.floor(v*n)));
    const k=cell((e.clientY-r.top-image.clientTop)/image.clientHeight)*n+cell((e.clientX-r.left-image.clientLeft)/image.clientWidth);
    if(!list[k]?.min){pictureDialog.querySelector('.retryHint').textContent=tr('This cube needs no moves.');return}
    replay(k)
   };
   image.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showPicture('time')}}
  }
 }
 else pictureDialog.querySelectorAll('[data-tile] canvas').forEach((c,i)=>paintPicture(c,list[i].face));
 const save=$('pictureSave');
 pictureDialog.oncancel=tour?()=>setTimeout(()=>openPage(homeScreen)):null;
 pictureDialog.onclick=e=>{
  const b=e.target.closest('button');if(!b||b.disabled)return;
  if(target!==pixels){pictureDialog.close();return}
  if(b.dataset.tile!==undefined)return replay(Number(b.dataset.tile));
  const next=b.dataset.view;
  if(next==='restart'){
   return confirmAction(tr('Start picture again?'),tr('Clear ticks, time and moves for this picture only.'),tr('Start'),()=>{pictureDialog.close();storeRun([]);paintPlayBoard();sweepBoard()})
  }
  if(next==='tour'||tour&&next==='close'){pictureDialog.close();return openPage(homeScreen)}
  if(next==='close')return pictureDialog.close();
  if(next==='bigger'){pictureDialog.close();changeSize(bigger.z,false);markSize();selectPicture(bigger.name);window.scrollTo(0,0);return}
  if(next==='share'){
   if(!fromGallery())return;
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
 window.syncWorkModes?.();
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
  if(!zoomView){
   const info=(view,label,text)=>'<button type="button" data-view="'+view+'" aria-label="'+label+'" title="'+label+'">'+text+'</button>';
   const riddle=mystery(),progress=(riddle?cubesUsed(riddle):completed)+'/'+stats.count;
   const countIcon=riddle&&savedOK?uiIcon('cube'):finished?'🏆':!savedOK?'⚠':stats.assisted?'▶':'✓';
   const note=!savedOK?tr('Time not saved. Check storage.'):stats.assisted?tr('Solution viewed'):'';
   panel.innerHTML=completed?info(finished?'result':'time',(finished?tr('Picture complete!'):tr('Cube breakdown'))+' '+progress+' '+note,'<span>'+countIcon+'</span>'+progress)+
    info('moves',tr('Total moves')+' '+formatScore(stats),'<span>↻</span>'+formatScore(stats))+
    info('time',tr('Total time')+' '+fmt(sum),'<span>'+uiIcon('clock')+'</span>'+fmt(sum)):'';
   $('readout').classList.toggle('tracking',!!completed);
   $('readout').classList.toggle('startPlay',!completed&&!inkEnabled);
   $('readout').querySelector('.score span').textContent=tr(completed?'Min.':inkEnabled?'Minimum moves':mystery()?'Tap any ? to solve a cube.':'Tap any cube to start solving.')
  }else panel.innerHTML=completed?`<div class="tileStats"><strong>${finished?'🏆':'✓'} ${completed}/${stats.count}</strong><button type="button" data-view="moves" aria-label="${tr('Total moves')} ${formatScore(stats)}">↻ ${formatScore(stats)}</button><button type="button" data-view="time" aria-label="${tr('Total time')} ${fmt(sum)}">⏱ ${fmt(sum)}</button><button type="button" data-reset title="${tr('Start picture again?')}" aria-label="${tr('Start picture again?')}">↺</button></div>`+
   (finished?'<button type="button" data-view="result">🏆 '+tr('Picture complete!')+'</button>':'')+scoreNotes(stats)+(!savedOK?'<p>'+tr('Time not saved. Check storage.')+'</p>':''):'';
  panel.onclick=e=>{
   const b=e.target.closest('button');if(!b)return;
   if(b.dataset.view)return showPicture(b.dataset.view);
   if(b.hasAttribute('data-reset'))confirmAction(tr('Start picture again?'),tr('Clear ticks, time and moves for this picture only.'),tr('Start'),()=>{storeRun([]);paintPlayBoard();sweepBoard()})
  }
 }
}
window.paintCubeProgress=()=>{paintProgress();paintPlayBoard()};
$('language').addEventListener('click',()=>paintProgress());
window.addEventListener('storage',e=>{
 if(e.key===progressKey){if(pictureDialog.open)pictureDialog.close();runs=getItem(progressKey,{})||{};paintSignature='';paintProgress();paintPlayBoard();refreshGuess()}
});
// In Play, each unsolved cube shows one plain colour, the way cubes look on Home. A solved cube
// shows its part of the picture. This layer sits over the board. The design, Paint and
// saved progress underneath are unchanged.
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const playLayers=[['grid','pictureTicks'],['zoomCanvas','zoomTicks']].map(([,ticks])=>{
 const c=document.createElement('canvas');
 c.className='playBoard';c.width=c.height=1080;c.setAttribute('aria-hidden','true');c.hidden=true;
 $(ticks).before(c);return c
});
const goalKey=document.createElement('button'),goalArt=document.createElement('canvas');
goalKey.id='pictureGoal';goalKey.type='button';goalKey.dataset.user='';goalArt.width=goalArt.height=180;
goalKey.append(goalArt);$('readout').prepend(goalKey);
goalKey.onclick=()=>window.showDesignPreview();
const guessKey=document.createElement('button');
guessKey.id='guessKey';guessKey.type='button';guessKey.dataset.user='';guessKey.hidden=true;
guessKey.onclick=()=>revealedMystery()?startMystery():showGuess();goalKey.after(guessKey);
const guessDialog=document.createElement('dialog');
guessDialog.id='mysteryGuess';guessDialog.className='pop';guessDialog.dataset.user='';
guessDialog.setAttribute('aria-labelledby','guessHeading');document.body.append(guessDialog);
window.cubesBuilt=s=>Array.isArray(runs[s])?runs[s].slice(0,s.length/9).filter(doneTile).length:0;
window.clearCubes=s=>{if(savedOK)runs=getItem(progressKey,{})||{};delete runs[s];savedOK=putItem(progressKey,runs);paintSignature=''};
// Going past the size of the picture ends the mystery, by a wrong guess or by one more cube.
function mysteryDue(m,z=side){
 if(!m||m.ended)return null;
 return cubesBuilt(m.pixels)===z*z/9?'built':!m.score&&cubesUsed(m)>z*z/9?'over':null
}
function tooManyCubes(){return mysteryDue(mystery())==='over'}
// Use the latest cubes and guesses from every tab before deciding anything.
function refreshAttempt(){
 refreshMysteries();
 if(savedOK)runs=getItem(progressKey,{})||{}
}
// The game may have been closed after the last cube was saved but before the mystery ended.
function settleMysteries(){
 let settled=false;
 for(const z of [9,18,30]){
  const m=mysteries[z],how=mysteryDue(m,z);
  if(!how)continue;
  storeMystery(z,how==='built'?null:{...m,ended:how});
  if(how==='built')window.unlockMystery(m.name,m.pixels);
  settled=true
 }
 if(settled)update()
}
function showGuess(note=''){
 refreshAttempt();
 const m=mystery(),due=mysteryDue(m);
 if(due)return endMystery(due);
 if(!m){if(guessDialog.open)guessDialog.close();return}
 guessDialog.dataset.guessing='';
 const total=side*side/9,built=pictureStats().completed;
 const bar='<div class="bar"><h2 id="guessHeading">'+tr(m.score?'You got it!':'What’s the picture?')+'</h2><button type="button" data-act="close" aria-label="'+tr('Close')+'">×</button></div>';
 const act=(key,label,cls='')=>'<button type="button" data-act="'+key+'" class="'+cls+'">'+label+'</button>';
 guessDialog.innerHTML=bar+(m.score?
  '<strong class="answer">'+tr(m.name)+'</strong><p>'+tr('Cubes needed')+' · <b>'+m.score+' / '+total+'</b></p>'+
   act('reveal',tr('Reveal picture'),'primary')+act('close',tr('Keep building')):
  '<p role="status">'+tr(built?note||'A wrong guess adds 4. Go over the total and the picture is revealed with no score.':'Solve a cube first, then guess.')+'</p>'+(built?'<p>'+tr('Cubes used')+' · <b>'+cubesUsed(m)+' / '+total+'</b></p>':'')+'<div class="answers">'+
   m.options.map((n,i)=>'<button type="button" data-guess="'+i+'" '+(!built||m.wrong.includes(n)?'disabled':'')+'>'+(m.wrong.includes(n)?'✗ ':'')+tr(n)+'</button>').join('')+'</div>'+
   act('giveUp',tr('Reveal picture'),'giveUp'));
 guessDialog.onclick=e=>{
  const b=e.target.closest('button');if(!b||b.disabled)return;
  // Another tab may have guessed, built or finished since this was drawn.
  refreshAttempt();
  const now=mystery();
  if(now?.name!==m.name){paintSignature='';paintCubeProgress();return guessDialog.close()}
  if(JSON.stringify(now)!==JSON.stringify(m)||cubesBuilt(m.pixels)!==built)return showGuess();
  if(b.dataset.act==='close')return guessDialog.close();
  if(b.dataset.act==='reveal')return endMystery('guessed');
  if(b.dataset.act==='giveUp')return confirmAction(tr('Reveal picture?'),tr('You’ll see the answer before you guess.'),tr('Reveal picture'),()=>{if(mystery()?.name===m.name)endMystery('gaveUp')});
  const pick=m.options[+b.dataset.guess];
  if(pick!==m.name){
   storeMystery(side,{...m,wrong:[...m.wrong,pick]});
   if(tooManyCubes())return endMystery('over');
   paintSignature='';paintProgress();
   return showGuess('Not that one. 4 cubes added. Try again.')
  }
  storeMystery(side,{...m,score:cubesUsed(m)});
  feedback.hit('match');paintPlayBoard();showGuess()
 };
 if(!guessDialog.open)guessDialog.showModal()
}
function endMystery(how){
 const m=mystery();if(!m)return;
 if(guessDialog.open)guessDialog.close();
 // The result is stored first, so closing the game during the finish cannot lose it.
 const won=how==='guessed'||how==='built';
 stayHidden=how!=='built';
 storeMystery(side,how==='built'?null:{...m,ended:how});
 if(won)window.unlockMystery(m.name,how==='built'&&pixels);
 paintSignature='';paintProgress();syncWork();
 const target=pixels,then=()=>{if(pixels===target)mysteryResult(m,how)};
 update();celebratePicture(then,{reveal:true,leap:won})
}
window.refreshGuess=()=>{if(guessDialog.open&&'guessing' in guessDialog.dataset)showGuess()};
function mysteryResult(m,how){
 delete guessDialog.dataset.guessing;
 const total=side*side/9,done=how==='built',act=(key,label,cls='')=>'<button type="button" data-act="'+key+'" class="'+cls+'">'+label+'</button>';
 guessDialog.innerHTML='<div class="bar"><h2 id="guessHeading">'+tr(how==='gaveUp'?'The picture was':how==='over'?'Too many cubes!':'Mystery solved!')+'</h2><button type="button" data-act="close" aria-label="'+tr('Close')+'">×</button></div>'+
  '<strong class="answer">'+tr(m.name)+'</strong><canvas width="540" height="540" aria-hidden="true"></canvas>'+
  (how==='gaveUp'?'':how==='over'?'<p>'+tr('No score this time.')+'</p>':'<p>'+tr('Cubes needed')+' · <b>'+(m.score||total)+' / '+total+'</b></p>')+
  act('again','↻ '+tr('New mystery'),'primary')+(done?act('scores',tr('Cube breakdown')):'');
 paintPicture(guessDialog.querySelector('canvas'),pixels);
 guessDialog.onclick=e=>{
  const key=e.target.closest('button')?.dataset.act;if(!key)return;
  guessDialog.close();
  if(key==='again')startMystery();
  if(key==='scores')showPicture()
 };
 if(!guessDialog.open)guessDialog.showModal()
}
const playStyle=document.createElement('style');
playStyle.textContent=`.playBoard{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.playBoard[hidden],#pictureGoal[hidden]{display:none}
.playBoard:not([hidden])+.tileTicks{display:none}
#pictureGoal{flex:none;width:44px;height:44px;min-height:0;padding:0;overflow:hidden;border:2px solid #172947;border-radius:8px;box-shadow:none}
#pictureGoal canvas{display:block;width:100%;height:100%}
#guessKey{flex:none;min-height:44px;max-width:52%;padding:6px 14px;background:#ffdf47;font-size:16px;font-weight:800;overflow-wrap:anywhere}
#guessKey[hidden]{display:none}
body[data-mystery] #readout.tracking .score,body[data-mystery] #pictureRun [data-view=time]:last-child{display:none}
body[data-mystery] #pictureRun{grid-template-columns:1fr 1fr}
body[data-revealed] :is(#readout .score,#pictureRun,#zoomRun){display:none}
body[data-revealed] #guessKey{max-width:none;flex:1}
#mysteryGuess .answer{display:block;font-size:25px;margin:10px 0}
#mysteryGuess canvas{display:block;width:min(70%,34dvh);margin:10px auto;border:3px solid #172947;border-radius:8px}
#mysteryGuess .answers{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin:12px 0}
#mysteryGuess .answers button{min-height:62px;font-size:16px;overflow-wrap:anywhere}
#mysteryGuess .answers button:disabled{opacity:.5}
#mysteryGuess>button{width:100%;margin:6px 0;min-height:48px}
#mysteryGuess .giveUp{background:none;border:0;box-shadow:none;text-decoration:underline;font-size:14px}
#solo .goingBack{background-image:linear-gradient(#17294726,#17294726);background-repeat:no-repeat;background-size:0 100%}
@media(prefers-reduced-motion:no-preference){#solo .goingBack{animation:goingBack var(--wait,2.2s) linear}}
@keyframes goingBack{to{background-size:100% 100%}}
#solo .turnDone{font-size:22px;font-weight:800;color:#126550;margin:10px 0 14px}
#pictureJump{position:fixed;inset:0;width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:none;overflow:hidden}
#pictureJump::backdrop{background:none}
#pictureJump canvas{display:block;width:100%;height:100%}
@media print{.playBoard,#pictureGoal,#guessKey{display:none!important}}`;
document.head.append(playStyle);
// The same picture always starts the same way. No cube starts on its own centre colour or matches its neighbours.
let startFor='',startColours=[];
function startingColours(){
 if(startFor===pixels)return startColours;
 let seed=2166136261;for(const c of pixels)seed=Math.imul(seed^c.charCodeAt(0),16777619);
 const random=()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296};
 const n=side/3,list=[];
 for(let k=0;k<n*n;k++){
  const avoid=[cubeFace(pixels,k)[4],k%n?list[k-1]:'',list[k-n]];
  const choices=Object.keys(col).filter(c=>!avoid.includes(c));
  list.push(choices[Math.floor(random()*choices.length)])
 }
 startFor=pixels;return startColours=list
}
// A cube that's still to be built looks like the cubes on Home: its colours, rounded stickers and white between.
// What has been built is the picture itself, square and in the cube's real colours.
function plainCube(c,x,y,w,h,k,shade=softPaint(colours.indexOf(k)),seam='#fff'){
 c.fillStyle=seam;c.fillRect(x,y,w,h);
 const sx=w*.94/3,sy=h*.94/3,wide=sx*.903,high=sy*.903;c.fillStyle=shade;c.beginPath();
 for(let i=0;i<9;i++){
  const px=x+w*.03+i%3*sx+(sx-wide)/2,py=y+h*.03+Math.floor(i/3)*sy+(sy-high)/2;
  if(c.roundRect)c.roundRect(px,py,wide,high,Math.min(wide,high)*.14);else c.rect(px,py,wide,high)
 }
 c.fill();
 if(window.stageMarks)for(let i=0;i<9;i++)mark(c,k,x+w*.03+(i%3+.5)*sx,y+h*.03+(Math.floor(i/3)+.5)*sy,Math.min(wide,high))
}
function mark(c,k,x,y,size){
 c.fillStyle=stickerInk(col[k]);c.font='bold '+Math.round(size*.56)+'px sans-serif';
 c.textAlign='center';c.textBaseline='middle';c.fillText(glyph[k],x,y)
}
function artCube(c,x,y,w,h,s,grid=0){
 for(let i=0;i<9;i++){
  const px=x+i%3*w/3,py=y+Math.floor(i/3)*h/3;
  c.fillStyle=col[s[i]];c.fillRect(px,py,w/3,h/3);
  if(window.stageMarks)mark(c,s[i],px+w/6,py+h/6,Math.min(w,h)/3)
 }
 if(grid>0){
  c.save();c.globalAlpha=grid;c.strokeStyle='#172947';c.lineWidth=w*.03;c.strokeRect(x,y,w,h);
  c.beginPath();for(const j of [1,2]){c.moveTo(x+j*w/3,y);c.lineTo(x+j*w/3,y+h);c.moveTo(x,y+j*h/3);c.lineTo(x+w,y+j*h/3)}
  c.stroke();c.restore()
 }
}
const springy=t=>1+2.7*(t-1)**3+1.7*(t-1)**2;
const moving=new Map();
let shownBoard='',shownDone=new Set(),boardFrame=0,hiddenForJump=false;
// A solved cube comes back from the solve screen and lands in the picture.
const landTime=460;
function movingCube(c,x,y,w,k,t){
 const scale=1.5-.5*springy(t),big=w*scale;
 c.save();c.shadowColor='#17294788';c.shadowBlur=w*.25*(1-t);c.fillStyle='#172947';
 c.fillRect(x-(big-w)/2,y-(big-w)/2,big,big);c.restore();
 artCube(c,x-(big-w)/2,y-(big-w)/2,big,big,cubeFace(pixels,k),1-t)
}
// Pressing Play, or choosing a picture, shows it whole. A wave then crosses from the top right
// to the bottom left, and each unsolved cube turns to its plain starting colour.
let sweep=null;
// Time between waves, time for a row to turn, and the wait before the next row. Small cubes turn in one piece.
const sweepPace={3:[190,360,70],6:[90,340,35],10:[55,320,0]};
function stopSweep(){
 feedback.stopMix();sweep=null
}
function sweepBoard(){
 if(tileRun||checkJump||calm()||playLayers[0].hidden||shownDone.size>=side*side/9)return;
 const n=side/3,[step,turn,lag]=sweepPace[n],each=turn+2*lag;
 stopSweep();
 // Only unsolved cubes turn. Trim the sound to the first and last moving diagonals.
 const waves=[];
 for(let k=0;k<n*n;k++)if(!shownDone.has(k))waves.push(n-1-k%n+Math.floor(k/n));
 const first=Math.min(...waves)*step,last=Math.max(...waves)*step+each;
 sweep={from:performance.now()+420,step,turn,lag,each,length:step*(2*n-2)+each,first,last};
 cancelAnimationFrame(boardFrame);drawPlayBoard()
}
window.sweepBoard=sweepBoard;
// Each row turns like a layer of the cube, the middle one the other way.
function sweptCube(c,x,y,w,s,k,t){
 const {turn,lag,each}=sweep,lift=w*.07*Math.sin(Math.PI*t/each),rows=lag?3:1;
 const size=w+2*lift,left=x-lift,row=size/3,shade=softPaint(colours.indexOf(k));
 c.fillStyle='#fff';c.fillRect(left,y-lift,size,size);
 for(let j=0;j<3;j++){
  const u=Math.max(0,Math.min(1,(t-j*lag)/turn)),a=u*u*(3-2*u)*Math.PI/2,back=lag&&j===1;
  const out=Math.cos(a),into=Math.sin(a),oldW=size*out/(out+into),newW=size-oldW,top=y-lift+j*row,oldX=left+(back?newW:0),newX=left+(back?0:oldW);
  for(let i=0;i<3;i++){c.fillStyle=col[s[j*3+i]];c.fillRect(oldX+i*oldW/3,top,oldW/3+(i<2?.6:0),row+(j<2?.6:0))}
  const wide=newW*.94/3*.903,high=row*.94*.903;c.fillStyle=shade;c.beginPath();
  for(let i=0;i<3;i++){const px=newX+newW*(.03+(i+.5)*.94/3)-wide/2,py=top+(row-high)/2;if(c.roundRect)c.roundRect(px,py,wide,high,Math.min(wide,high)*.14);else c.rect(px,py,wide,high)}
  c.fill()
 }
}
// A hidden cube is a white question mark on a dark tile.
const questionRows=['01110','11011','00011','00110','00100','00000','00100'];
function questionCube(c,x,y,w,turn=1){
 const gap=w*.03,wide=(w-2*gap)*Math.abs(Math.cos(turn*Math.PI)),left=x+(w-wide)/2,front=turn>=.5;
 c.fillStyle='#fff';c.fillRect(x,y,w,w);
 // The board opens as plain yellow and each cube flips over to its question mark.
 c.fillStyle=front?'#191b20':'#ffe062';c.beginPath();if(c.roundRect)c.roundRect(left,y+gap,wide,w-2*gap,Math.min(wide,w)*.12);else c.rect(left,y+gap,wide,w-2*gap);c.fill();
 if(!front)return;
 const s=w*.085,sx=s*wide/(w-2*gap);c.fillStyle='#fff';
 questionRows.forEach((row,j)=>[...row].forEach((v,i)=>{if(v==='1')c.fillRect(x+w/2+(i-2.5)*sx,y+w/2+(j-3.5)*s,sx+.5,s+.5)}))
}
// Keeps the question marks up until the finished picture leaps out.
let stayHidden=false;
// Revealing runs the opening sweep backwards. Each question mark flips to a plain cube,
// then its layers turn into the picture, from the opposite corner.
const flipTime=260;
function revealSweep(done){
 const n=side/3,[step,turn,lag]=sweepPace[n],each=turn+2*lag,waves=[];
 stopSweep();
 for(let k=0;k<n*n;k++)if(!shownDone.has(k))waves.push(n-1+k%n-Math.floor(k/n));
 // Start with the first hidden cube, so nobody waits for diagonals that are already solved.
 const early=Math.min(...waves)*step,last=Math.max(...waves)*step-early+flipTime+each;
 sweep={from:performance.now()+260-early,step,turn,lag,each,length:early+last+120,first:early+flipTime,last:early+last,done};
 cancelAnimationFrame(boardFrame);drawPlayBoard()
}
function flippedCube(c,x,y,w,k,t){
 if(t<.5)return questionCube(c,x,y,w,1-t);
 const wide=w*Math.abs(Math.cos(t*Math.PI));
 c.fillStyle='#fff';c.fillRect(x,y,w,w);
 if(wide>1)plainCube(c,x+(w-wide)/2,y,wide,w,k)
}
function drawPlayBoard(){
 boardFrame=0;
 const now=performance.now(),n=side/3,w=1080/n,starts=startingColours();
 for(const [k,m] of moving)if(now-m.from>=landTime){moving.delete(k);m.done?.()}
 if(sweep?.done&&now-sweep.from>=sweep.length){
  const {done}=sweep;stopSweep();stayHidden=false;syncWork();return done()
 }
 if(sweep){
  const tWave=now-sweep.from;
  if(!sweep.played&&tWave>=sweep.first&&tWave<sweep.last){
   sweep.played=true;
   const span=sweep.last-sweep.first;
   feedback.scramble(span,tWave-sweep.first)
  }
  if(tWave>=sweep.length)stopSweep()
 }
 playLayers.forEach((layer,i)=>{
  if(layer.hidden||i&&!$('enlarge').open)return;
  const c=layer.getContext('2d');
  c.fillStyle='#fff';c.fillRect(0,0,1080,1080);
  if(hiddenForJump)return;
  const turning=[],hidden=stayHidden||!!mystery();
  for(let k=0;k<n*n;k++){
   if(moving.has(k))continue;
   const x=k%n*w,y=Math.floor(k/n)*w;
   if(sweep?.done&&!shownDone.has(k)){
    const t=now-sweep.from-(n-1+k%n-Math.floor(k/n))*sweep.step,left=flipTime+sweep.each-t;
    if(t<flipTime)flippedCube(c,x,y,w,starts[k],Math.max(0,t/flipTime));
    else if(left>0)turning.push([x,y,k,left]);
    else artCube(c,x,y,w,w,cubeFace(pixels,k));
    continue
   }
   const wave=sweep&&!shownDone.has(k)?now-sweep.from-(n-1-k%n+Math.floor(k/n))*sweep.step:Infinity;
   if(hidden&&!shownDone.has(k))questionCube(c,x,y,w,sweep?Math.max(0,Math.min(1,wave/sweep.each)):1);
   else if(shownDone.has(k)||wave<=0)artCube(c,x,y,w,w,cubeFace(pixels,k));
   else if(sweep&&wave<sweep.each)turning.push([x,y,k,wave]);
   else plainCube(c,x,y,w,w,starts[k])
  }
  for(const [x,y,k,wave] of turning)sweptCube(c,x,y,w,cubeFace(pixels,k),starts[k],wave);
  for(const [k,m] of moving)movingCube(c,k%n*w,Math.floor(k/n)*w,w,k,Math.min(1,(now-m.from)/landTime))
 });
 if(moving.size||sweep)boardFrame=requestAnimationFrame(drawPlayBoard)
}
// Set while a finish is showing. Another tab can clear or change the picture under it.
let checkJump=null;
function paintPlayBoard(landed){
 checkJump?.();
 // Wait for the solve screen to close, so the cube can be seen landing.
 if(tileRun)return;
 const show=!inkEnabled&&!/^W+$/.test(pixels),wasShown=!playLayers[0].hidden;
 for(const layer of playLayers)layer.hidden=!show;
 const riddle=mystery();
 const over=revealedMystery();
 goalKey.hidden=!show||!!riddle||!!over;guessKey.hidden=!show||!riddle&&!over;
 document.body.toggleAttribute('data-mystery',!!riddle);document.body.toggleAttribute('data-revealed',show&&!!over);
 if(over){guessKey.textContent='↻ '+tr('New mystery');guessKey.setAttribute('aria-label',tr('New mystery'))}
 if(riddle){guessKey.textContent=riddle.score?'✓ '+tr(riddle.name):'? '+tr('Guess');guessKey.setAttribute('aria-label',riddle.score?tr(riddle.name):tr('Guess the picture'))}
 if(!show){moving.clear();stopSweep();shownBoard='';return}
 const done=new Set();runFor().slice(0,side*side/9).forEach((v,k)=>{if(doneTile(v))done.add(k)});
 // A revealed picture is whole, once it has leapt out.
 const whole=over&&!stayHidden;
 if(whole)for(let k=0;k<side*side/9;k++)done.add(k);
 const fresh=[...done].filter(k=>!shownDone.has(k)),same=wasShown&&shownBoard===pixels;
 if(!same){moving.clear();stopSweep()}
 if(!riddle)paintPicture(goalArt,pixels);
 for(const k of [...moving.keys()])if(!done.has(k))moving.delete(k);
 if(same&&fresh.length===1&&!whole&&!calm()){
  moving.set(fresh[0],{from:performance.now(),done:landed});landed=null
 }
 goalKey.setAttribute('aria-label',tr('Preview'));goalKey.title=tr('Preview');
 shownBoard=pixels;shownDone=done;
 cancelAnimationFrame(boardFrame);drawPlayBoard();landed?.()
}
window.paintPlayBoard=()=>paintPlayBoard();
$('marks').addEventListener('click',()=>paintPlayBoard());
// The last cube is in. Hold still, leap off the board in a burst of stickers, then show the score.
// It can lift a picture from any square element, such as one shown in a dialog.
function celebratePicture(then,{pattern=pixels,from:place=g,reveal=false,leap:jumps=true}={}){
 const target=pattern,size=Math.sqrt(pattern.length),onBoard=place===g,power={9:1,18:1.25,30:1.6}[size];
 const layer=document.createElement('dialog'),canvas=document.createElement('canvas'),c=canvas.getContext('2d');
 layer.id='pictureJump';layer.setAttribute('aria-label',tr(jumps?'Picture complete!':'Reveal picture'));layer.append(canvas);document.body.append(layer);
 if($('enlarge').open)$('enlarge').close();
 let frame=0,over=false,from=0,box0=null,bits=[];
 const current=()=>onBoard?pixels===target&&!inkEnabled&&(reveal||pictureStats().finished):place.isConnected;
 const art=document.createElement('canvas');art.width=art.height=720;paintPicture(art,target);
 function end(){
  if(over)return;
  const valid=current();
  over=true;checkJump=null;cancelAnimationFrame(frame);hiddenForJump=stayHidden=false;moving.clear();if(sweep?.done)stopSweep();
  if(reveal)syncWork();
  layer.close();layer.remove();
  paintPlayBoard();
  if(!onBoard)place.style.visibility='';
  // Never show a score for a picture that is no longer finished.
  if(valid){if(jumps)feedback.hit('finish');then()}
 }
 checkJump=()=>{if(!current())end()};
 layer.onclick=end;layer.oncancel=e=>{e.preventDefault();end()};
 layer.showModal();
 const r=place.getBoundingClientRect();
 if(r.top<0||r.bottom>innerHeight)place.scrollIntoView({block:'center'});
 const ease=t=>t*t*(3-2*t),between=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)));
 const hold=520,crouch=hold+170,leap=crouch+330,hang=leap+420*power,rest=hang+380;
 function leapFrame(now){
  if(over)return;
  if(!current())return end();
  if(!from){
   from=now;const ratio=Math.min(2,devicePixelRatio||1);
   canvas.width=innerWidth*ratio;canvas.height=innerHeight*ratio;c.scale(ratio,ratio);box0=place.getBoundingClientRect()
  }
  const t=now-from,w=box0.width,cx=box0.left+w/2,cy=box0.top+w/2;
  c.clearRect(0,0,innerWidth,innerHeight);
  if(t>=rest)return end();
  if(t>=hold){
   if(!onBoard)place.style.visibility='hidden';
   else if(!hiddenForJump){hiddenForJump=true;drawPlayBoard()}
   const down=ease(between(t,hold,crouch)),up=springy(between(t,crouch,leap)),home=ease(between(t,hang,rest));
   const lift=t<crouch?0:up*(1-home),scale=(1-.08*down*(t<crouch?1:1-between(t,crouch,leap)))+(.26-.22*ease(between(t,leap,leap+260)))*lift;
   c.fillStyle=`rgba(16,30,56,${.62*ease(between(t,hold,leap))*(1-.5*home)})`;c.fillRect(0,0,innerWidth,innerHeight);
   if(t>=crouch&&!bits.length){
    const count=Math.round(54*power*power),s=w/size;
    for(let i=0;i<count;i++){
     const a=Math.PI*2*(i+Math.random())/count,v=(.35+Math.random()*.75)*w/420*power**.5;
     bits.push({a,v,x:Math.cos(a)*w*.36,y:Math.sin(a)*w*.36,s:Math.max(9,Math.min(24,s*(.45+Math.random()*.4))),spin:(Math.random()-.5)*.018,front:i%3===0,k:target[Math.floor(Math.random()*target.length)]})
    }
   }
   const throwBits=front=>{
    const u=t-crouch;if(u<0)return;
    for(const b of bits){
     if(b.front!==front)continue;
     const drag=(1-Math.exp(-u*.0022))/.0022,x=cx+b.x+Math.cos(b.a)*b.v*drag,y=cy+b.y+(Math.sin(b.a)*b.v-.28)*drag+.00042*u*u;
     c.save();c.globalAlpha=1-between(t,rest-300,rest);c.translate(x,y);c.rotate(b.spin*u);
     c.fillStyle='#172947';c.beginPath();c.roundRect?.(-b.s/2-1.5,-b.s/2-1.5,b.s+3,b.s+3,4);c.fill();
     c.fillStyle=col[b.k];c.beginPath();c.roundRect?.(-b.s/2,-b.s/2,b.s,b.s,3);c.fill();c.restore()
    }
   };
   throwBits(false);
   c.save();c.translate(cx,cy-w*.05*lift);c.rotate(-.045*lift*Math.cos(between(t,leap,hang)*Math.PI));c.scale(scale,scale);
   c.shadowColor='#08132acc';c.shadowBlur=46*lift;c.shadowOffsetY=26*lift;
   c.fillStyle='white';const edge=6*Math.min(1,lift);c.fillRect(-w/2-edge,-w/2-edge,w+2*edge,w+2*edge);
   c.shadowColor='transparent';c.drawImage(art,-w/2,-w/2,w,w);c.restore();
   throwBits(true)
  }
  frame=requestAnimationFrame(leapFrame)
 }
 if(calm()){stayHidden=false;paintPlayBoard();setTimeout(end,700);return}
 if(!onBoard){frame=requestAnimationFrame(leapFrame);return}
 const afterLanding=next=>{frame=requestAnimationFrame(()=>{if(!over)moving.size?afterLanding(next):next()})};
 if(stayHidden){
  paintPlayBoard();
  const landing=moving.size;
  return afterLanding(()=>{
   if(landing)feedback.hit('land');
   revealSweep(()=>{paintPlayBoard();feedback.hit('land');if(jumps)frame=requestAnimationFrame(leapFrame);else setTimeout(end,500)})
  })
 }
 // Start when the last cube has landed.
 paintPlayBoard();afterLanding(()=>{feedback.hit('land');leapFrame(performance.now())})
}
// Cube-by-cube progress and the latest single-cube results travel in backups.
const plainObject=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
const runEntry=v=>!plainObject(v)?null:doneTile(v)&&v.ms<=8640000000?{ms:v.ms,moves:v.moves,help:v.help===true}:v.ms===undefined&&v.help===true?{help:true}:null;
const runRow=(s,row)=>Array.from({length:s.length/9},(_,k)=>runEntry(row[k]));
// Take the backup's result only if it is no worse in both time and moves.
function betterTile(mine,theirs){
 if(!theirs||doneTile(mine)&&!doneTile(theirs))return mine??null;
 const help=!!(mine?.help||theirs.help);
 if(!doneTile(mine))return {...theirs,help};
 const dt=theirs.ms-mine.ms,dm=theirs.moves-mine.moves;
 return (mine.moves===null)===(theirs.moves===null)&&dt<=0&&dm<=0&&(dt<0||dm<0)?{...theirs,help}:mine
}
// Saved 2×2 cubes have a key each. two/saves.mjs looks after them, and checks every one again before it's used.
const pocketKey='cubeQuest.scrambles.2x2.v1.';
// A backup is read in one go, so the same rules are here too, and tests/two-game.mjs checks the two always agree. If a damaged copy got past
// this one, it would take the cube's place and a good copy could never be put back.
const pocketStart='UUUURRRRFFFFDDDDLLLLBBBB',pocketCorners=state=>[1,-1].flatMap(x=>[1,-1].flatMap(y=>[1,-1].map(z=>{
 const at=k=>state[points.findIndex(p=>p.join()===[x,y,z].map((v,n)=>n===k?2*v:v).join())];return (x*y*z>0?[1,0,2]:[1,2,0]).map(at).join('')})));
function pocketCube(cube){
 const own=pocketCorners(readPocket(pocketStart)),seen=new Set();let twist=0;
 for(const c of pocketCorners(readPocket(cube))){const k=own.findIndex(v=>(v+v).includes(c));if(k<0||seen.has(k))return false;seen.add(k);twist+=/[WY]/.exec(c).index}
 return twist%3===0
}
function pocketMoves(text,cube){
 if(typeof text!=='string')return false;const plain=text.trim().replace(/[’′]/g,"'");if(plain.length>2000||!/^(?:[URFDLB]['2]?\s*)+$/.test(plain))return false;
 return plain.match(/[URFDLB]['2]?/g).reduce(turn,readPocket(pocketStart)).join()===readPocket(cube).join()
}
// The same checks as `extras` in two/saves.mjs, which can't be loaded in time for this.
function pocketExtras(v){
 const out={},start=readPocket(v.cube),after=t=>t.reduce(turn,start),good=t=>Array.isArray(t)&&t.length>0&&t.length<=1000&&t.every(m=>typeof m==='string'&&/^[URFDLB]['2]?$/.test(m));
 const done=s=>sides.split('').every((_,f)=>new Set([0,2,6,8].map(k=>s[faceOrder[f][k]])).size===1),known=k=>plainObject(k)&&good(k.turns)&&Number.isSafeInteger(k.at)&&k.at>0&&typeof k.helped==='boolean';
 if(v.auto===true)out.auto=true;
 if(v.fav===true)out.fav=true;
 if(known(v.mine)&&done(after(v.mine.turns)))out.mine={turns:v.mine.turns,at:v.mine.at,helped:v.mine.helped};
 if(Array.isArray(v.real)){const real=[...new Map(v.real.filter(r=>r&&Number.isSafeInteger(r.at)&&r.at>0&&Number.isSafeInteger(r.ms)&&r.ms>0).map(r=>[r.at,{at:r.at,ms:r.ms}])).values()].sort((a,b)=>a.at-b.at),best=real.reduce((m,r)=>!m||r.ms<m.ms?r:m,null),late=real.slice(-100);if(real.length)out.real=late.includes(best)?late:[best,...late.slice(1)]}
 if(window.PyraminxSaved){const screen=PyraminxSaved.plays(v.screen);if(screen.length)out.screen=screen}
 if(known(v.part)&&Number.isSafeInteger(v.part.ms)&&v.part.ms>=0&&!done(after(v.part.turns)))out.part={turns:v.part.turns,at:v.part.at,helped:v.part.helped,ms:v.part.ms};
 if(typeof v.setup==='string'&&v.setup.length<=400&&good(v.setup.split(' '))){
  const made=v.setup.split(' ').reduce(turn,readPocket(pocketStart)),want=start.join();
  if(['','x','x2',"x'",'z',"z'"].some(a=>['','y','y2',"y'"].some(b=>[a,b].filter(Boolean).reduce(turn,made).join()===want)))out.setup=v.setup
 }
 return out
}
const pocketRow=v=>plainObject(v)&&v.version===1&&v.puzzle==='2x2'&&typeof v.name==='string'&&!!v.name.trim()&&v.name.length<=48&&Number.isSafeInteger(v.date)&&v.date>=0&&v.date<=8640000000000000&&typeof v.cube==='string'&&/^[URFDLB]{24}$/.test(v.cube)&&pocketCube(v.cube)&&(v.scramble===undefined||pocketMoves(v.scramble,v.cube));
// Home asks this, and it still has to open when the browser won't let anything be saved.
const anySaved=()=>{try{return !!(getItem('cubeQuest.scrambles.v1',null)||pocketRows().length||pyraShelf()?.list().length)}catch{return false}};
function pocketRows(){
 const rows=[];
 for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith(pocketKey))try{const v=JSON.parse(localStorage.getItem(k));if(pocketRow(v))rows.push(v)}catch{}}
 return rows
}
// What the games, the coach and a cube of their own in Learn keep, for a backup (#100). Each part is joined to what's here: records are
// combined, and anything started here stays. So restoring twice, or again after it was cut short, is safe.
// A game keeps each puzzle apart. The names without one are from before there was a choice, and never change. Unfolded has always kept its two sizes together.
const gameKey=(id,puzzle='3x3')=>'cubeQuest.game.'+id+(puzzle==='3x3'||id==='pyraminx'||id==='unfolded'&&puzzle==='2x2'?'':'.'+puzzle)+'.v1';
// The puzzles a game is ready for. In a backup one that isn't on a 3×3 has the puzzle after its name: `memoryCube@2x2`.
const gamePuzzles=id=>games3.get(id)?.puzzles||(id==='unfolded'?['3x3','2x2']:id==='pyraminx'?['pyraminx']:['3x3']),gamePart=name=>{const [id,puzzle='3x3']=name.split('@');return {id,puzzle}};
const moreParts={
 games:{ids:()=>[...games3.keys()].filter(id=>games3.get(id).join).flatMap(id=>[...new Map(gamePuzzles(id).map(p=>[gameKey(id,p),gameKey(id,p)===gameKey(id)?id:id+'@'+p])).values()]),key:name=>{const {id,puzzle}=gamePart(name);return gameKey(id,puzzle)},join(name,a,b){const {id,puzzle}=gamePart(name);return games3.get(id).join(a,b,puzzle)},short(name,now,theirs){const {id,puzzle}=gamePart(name);return games3.get(id).short?.(now,theirs,puzzle)}},
 // The coach's solves have no dates, so the longer list is used rather than counting any twice.
 // Whichever puzzle was played last.
 streak:{ids:()=>['last'],key:()=>streakKey,join:(_,...sides)=>sides.map(streakClean).filter(Boolean).sort((a,b)=>b.at-a.at)[0]||null},
// Secret solves on Home, kept by home-dynamic/secret.mjs in the order they were found.
 secret:{ids:()=>['home'],key:()=>'csp.home.v1.secret',join(_,...sides){const found=[...new Set(sides.flatMap(v=>Array.isArray(v?.found)?v.found:[]))].filter(p=>Object.hasOwn(puzzleNames,p));return found.length?{version:1,found}:null}},
 coach:{ids:()=>['coach','ways'],key:id=>id==='ways'?coachWaysKey:coachKey,join(id,...sides){if(id==='ways'){const [a,b]=sides.map(coachWaysClean),said={...b,...a};return Object.keys(said).length?{version:1,said}:null}const [a,b]=sides.map(coachClean),most=b.solves.length>a.solves.length?b:a,said={...b.said,...a.said};return most.solves.length||Object.keys(said).length?{version:1,solves:most.solves,told:most.told,said}:null}},
 // Saved Pyraminxes. What's here keeps its name and its turns.
 puzzles:{ids:()=>window.PyraminxSaved?['pyraminx']:[],key:()=>PyraminxSaved.key,join:(_,a,b)=>PyraminxSaved.join(a,b)},
 teach:{ids:()=>['3x3','2x2'],key:size=>mineKeys[size],join(size,...sides){return sides.map(v=>mineClean(v,size)).find(v=>v?.skill)||null}}
};
const moreBackup=()=>Object.fromEntries(Object.entries(moreParts).map(([k,p])=>[k,Object.fromEntries(p.ids().map(id=>{let v=null;try{v=p.join(id,getItem(p.key(id),null),undefined)}catch{}return [id,v]}).filter(([,v])=>v))]).filter(([,v])=>Object.keys(v).length));
const moreCheck=file=>{let any=false;for(const k of Object.keys(moreParts))if(file[k]!==undefined){if(!plainObject(file[k]))throw Error();any||=Object.keys(file[k]).length>0}return any};
function moreRestore(file){
 let ok=true;
 for(const [k,p] of Object.entries(moreParts))for(const id of p.ids())if(Object.hasOwn(file[k]||{},id))try{
  const here=getItem(p.key(id),null),v=p.join(id,here,file[k][id]);
  // Something's in the file, and nothing came of joining it to what's here: a save from a newer version, which is left as it is. It has to be said.
  if(!v&&p.join(id,null,file[k][id])){ok=false;continue}
  if(v&&JSON.stringify(v)!==JSON.stringify(here)&&!putItem(p.key(id),v))ok=false;
  // Or there wasn't room for all of it.
  else if(v&&p.short?.(id,v,file[k][id]))ok=false
 }catch{ok=false}
 mine=mineLoad(mineSize);return ok
}
window.savedProgress={
 // Every five that came in a backup, with what this device's history says of each one in it.
 async settle(solves){let ok=true;for(const set of new Set((solves?.items||[]).map(r=>r.set).filter(Boolean))){const rows=await SolveLog.five(set);for(const puzzle of new Set(rows.map(r=>r.puzzle)))if(!SolveACube.settle(localStorage,gameKey('solveACube',puzzle),puzzle,rows))ok=false}return ok},
 backup(){
  loadFaces();
  const pictures=Object.entries(getItem(progressKey,runs)||{}).filter(([s,row])=>valid(s)&&Array.isArray(row)).map(([s,row])=>[s,runRow(s,row)]).filter(([,row])=>row.some(Boolean));
  // If the saved scrambles can't be read, everything else can still be backed up.
  let scrambles,pocketCubes;try{scrambles=window.CubeLibrary?.backup()}catch{}
  try{pocketCubes=pocketRows();if(!pocketCubes.length)pocketCubes=undefined}catch{}
  return {pocketCubes,pictures:Object.fromEntries(pictures),faceResults:[...faceResults.values()].filter(cleanFace),scrambles,...moreBackup()}
 },
 // Returns whether the file holds any progress. Throws if any of it is damaged.
 check(file){
  const {pictures={},faceResults:faces=[],scrambles,pocketCubes=[]}=file,more=moreCheck(file);
  if(!Array.isArray(pocketCubes)||!pocketCubes.every(pocketRow))throw Error();
  if(scrambles!==undefined&&window.CubeLibrary&&!CubeLibrary.validate(scrambles))throw Error();
  if(!plainObject(pictures)||!Array.isArray(faces)||faces.length>5000||!faces.every(cleanFace))throw Error();
  for(const [s,row] of Object.entries(pictures))if(!valid(s)||!Array.isArray(row)||row.length>s.length/9||row.some(v=>v!==null&&!runEntry(v)))throw Error();
  return !!(Object.keys(pictures).length||faces.length||scrambles||pocketCubes.length||more)
 },
 restore(file){
  const {pictures={},faceResults:faces=[],scrambles,pocketCubes=[]}=file;
  // A game left open would save over what's restored.
  if(gameRun)closeGame();
  const moreOK=moreRestore(file);
  const kept=!scrambles||!window.CubeLibrary||CubeLibrary.restore(scrambles)!==false;
  parKnown();
  let pocketOK=true;
  try{
   // A heart, the player's own solution, the start of one and a set-up come too, if they're right for the cube.
   const have=new Map();for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith(pocketKey))try{const v=JSON.parse(localStorage.getItem(k));if(pocketRow(v)&&!have.has(v.cube))have.set(v.cube,k)}catch{}}
   for(const row of pocketCubes.filter(pocketRow)){
    const {date,cube,name,scramble}=row,k=have.get(cube);
    // What's already saved here is kept, and only what it hasn't got is added. Something damaged here counts as not having it.
    if(k){const {fav,mine,part,setup,real,screen,auto,...old}=JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify({...old,...pocketExtras(row),...pocketExtras({cube,fav,mine,part,setup}),...pocketExtras({cube,real:[...Array.isArray(row.real)?row.real:[],...Array.isArray(real)?real:[]],screen:[...Array.isArray(screen)?screen:[],...Array.isArray(row.screen)?row.screen:[]]}),auto:auto===true&&row.auto===true||undefined}))}
    else{const n=pocketKey+Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-');have.set(cube,n);localStorage.setItem(n,JSON.stringify({version:1,puzzle:'2x2',date,cube,name,scramble,...pocketExtras(row)}))}
   }
  }catch{pocketOK=false}
  const stored=getItem(progressKey,runs),all=plainObject(stored)?{...stored}:{};
  for(const [s,row] of Object.entries(pictures)){
   const mine=Array.isArray(all[s])?all[s]:[];
   all[s]=runRow(s,row).map((v,k)=>betterTile(mine[k],v))
  }
  const ok=putItem(progressKey,all);
  if(ok)runs=all;
  loadFaces();
  // The newest result for each face stays last, as the oldest is dropped first.
  const latest=new Map();
  for(const r of [...faces.map(cleanFace),...faceResults.values()])if(!latest.has(r.pattern)||r.date>=latest.get(r.pattern).date)latest.set(r.pattern,r);
  faceResults.clear();
  for(const r of [...latest.values()].sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:0))faceResults.set(r.pattern,r);
  const facesOK=storeFaces();
  paintSignature='';paintProgress();paintPlayBoard();if(!box.hidden&&phase==='free')free();
  if(!ok||!facesOK||!kept||!pocketOK||!moreOK)throw Error()
 }
};
// The solve screen opens on the colour that was tapped, then the whole cube turns to
// the colour this cube needs. Any press goes straight to the end of the turn.
let endTurn=null;
function turnFromBoard(colour,then){
 const end=initialCube(),undo=m=>m.endsWith('2')?m:m.endsWith("'")?m[0]:m+"'";
 const move=['y',"y'",'x',"x'",'y2'].find(m=>face(turn(end,undo(m)))[4]===colour);
 if(!move)return then(false);
 const start=turn(end,undo(move)),canvas=box.querySelector('.viewport canvas'),flat=box.querySelector('.solveArena>.face'),flatEnd=flat?.innerHTML;
 const hold=calm()?450:320,length=calm()?0:move.endsWith('2')?760:540;
 let frame=0,from=0,shown=-1;
 function show(t){
  if(canvas)return renderCube(canvas,t<1?start:end,t>0&&t<1?move:'',t<1?t:0,t<1?{...camera,opening:true}:camera);
  // The 2D view shows one face, so it turns edge-on and back.
  const side=t<.5?0:1;
  if(side!==shown){shown=side;flat.innerHTML=side?flatEnd:board(colour.repeat(9)).replace(/^<div[^>]*>|<\/div>$/g,'')}
  flat.style.transform=t>0&&t<1?`scaleX(${Math.max(.02,Math.abs(Math.cos(t*Math.PI)))})`:''
 }
 function finish(pressed){
  cancelAnimationFrame(frame);endTurn=null;
  if((canvas||flat)?.isConnected)show(1);
  then(pressed)
 }
 endTurn=()=>finish(true);
 show(0);
 frame=requestAnimationFrame(function step(now){
  from||=now;
  const t=(now-from-hold)/(length||1);
  if(t>=1)return finish(false);
  if(t>0)show(t*t*(3-2*t));
  frame=requestAnimationFrame(step)
 })
}
// On a phone, the click from the tap that opened this screen can arrive after it opens.
// It belongs to the board, so it must not skip the turn or press a button here.
let pressedHere=false,returnTimer=0;
tileDialog.addEventListener('pointerdown',()=>{pressedHere=true;stayHere();endTurn?.()},true);
tileDialog.addEventListener('keydown',()=>{stayHere();endTurn?.()},true);
tileDialog.addEventListener('click',e=>{
 if(e.detail&&!pressedHere){e.preventDefault();e.stopPropagation();return}
 stayHere();endTurn?.()
},true);
// A solved cube goes back to the picture by itself. Any press keeps the result open.
function stayHere(){clearTimeout(returnTimer);returnTimer=0;box.querySelector('.goingBack')?.classList.remove('goingBack')}
function returnSoon(wait=2200){
 const run=tileRun,key=box.querySelector('.action[data-do=picture]');
 key?.style.setProperty('--wait',wait+'ms');key?.classList.add('goingBack');
 function leave(){
  if(tileRun!==run||phase!=='finished')return;
  // Wait for anything shown over the result, such as the final whole-cube turn.
  if([...document.querySelectorAll('dialog[open]')].some(d=>![tileDialog,$('enlarge')].includes(d))){returnTimer=setTimeout(leave,900);return}
  leaveTile()
 }
 clearTimeout(returnTimer);returnTimer=setTimeout(leave,wait)
}
function enterTile(k){
 if(tileRun||!box.hidden||active!==null||runClock||checkJump)return;
 const over=revealedMystery();if(over)return mysteryResult(over,over.ended);
 // A tap does not have to wait for the sweep.
 if(sweep){stopSweep();cancelAnimationFrame(boardFrame);drawPlayBoard()}
 const target=cubeFace(pixels,k),plain=target===target[4].repeat(9),solved=doneTile(runFor()[k]);
 // A solved plain cube has nothing to retry. It hops, and its original result stands.
 if(plain&&solved){
  if(!calm()&&!playLayers[0].hidden){moving.set(k,{from:performance.now()-landTime*.45});cancelAnimationFrame(boardFrame);drawPlayBoard()}
  return
 }
 const path=findPath(target),tapped=startingColours()[k];
 // Restore a paused one-cube challenge or Free Play editor on return.
 const prior={mode,level,id,phase,history,hint,elapsed,started,brush,puzzle,rawMoves,practiceTimer};
 restoreSolo=()=>{({mode,level,id,phase,history,hint,elapsed,started,brush,puzzle,rawMoves,practiceTimer}=prior)};
 tileRun={k,board:pixels,label:tileLabel(k),previous:runFor()[k]};
 mode=5;id=null;phase=plain?'turning':'play';practiceTimer=false;history=[];rawMoves=[];homeView();hint=false;elapsed=0;started=performance.now();
 puzzle=[target,path];tileDialog.append(box);box.hidden=false;box.dataset.phase='';
 pressedHere=false;tileDialog.showModal();tileDialog.scrollTop=0;
 if(plain)return turnPlain(tapped);
 play();
 // The clock starts when the cube is ready to solve. A solved cube shows its picture, not a plain colour.
 if(solved)return clock();
 $('soloTime').textContent=fmt(0);
 turnFromBoard(tapped,()=>{if(tileRun)clock()})
}
// Nothing to solve: turn it to the right colour, take a quick look and go back.
function turnPlain(tapped){
 const run=tileRun,target=puzzle[0];
 draw(run.label,'<div class="solveMain"><div><div class="solveArena"><div class="solveGoal">'+tr('Target face')+board(target)+'<small>'+tr('No moves needed')+'</small></div>'+
  (spatial?'<div class="viewport"><canvas width="760" height="760" aria-label="'+tr('Your cube')+'"></canvas></div>':board(target))+'</div><p class="turnDone" role="status">&nbsp;</p></div></div>','picture');
 turnFromBoard(tapped,pressed=>{
  if(tileRun!==run)return;
  const row=runFor().slice();row[run.k]={ms:0,moves:0,help:false};storeRun(row);
  box.querySelector('.turnDone').textContent='✓ '+tr('Matched!');
  const back=()=>{
   endTurn=null;clearTimeout(timer);
   if(tileRun!==run)return;
   const finished=pictureStats().finished;
   leaveTile(!finished);if(finished){if(mystery())endMystery('built');else celebratePicture(offerPicture)}
  };
  const timer=setTimeout(back,pressed?120:620);
  endTurn=back
 })
}
function leaveTile(land=true){
 if(!tileRun)return;
 const placed=!tileRun.previous&&doneTile(runFor()[tileRun.k]);
 clearInterval(tick);endTurn=null;stayHere();
 tileRun=null;box.hidden=true;box.replaceChildren();box.dataset.phase='';
 $('sizeBox').after(box);tileDialog.close();restoreSolo();restoreSolo=null;markSize();
 paintSignature='';paintProgress();
 if(land&&tooManyCubes())return endMystery('over');
 if(land)paintPlayBoard(placed?()=>feedback.hit('land'):null)
}
// A physical solve can have zero on-screen moves. Guard that exit too.
function requestTileExit(){
 if(!tileRun)return;
 if(phase==='play')return pause();
 if(phase!=='paused')leaveTile()
}
tileDialog.oncancel=e=>{e.preventDefault();if(intro)return exitIntro(false);requestTileExit()};
// A repeated Back/Escape can close the dialog even after preventDefault().
// Normal exits clear tileRun before close. Ignore delayed events after a new open.
tileDialog.addEventListener('close',()=>{
 if(!tileRun||intro||tileDialog.open)return;
 tileDialog.showModal();
 if(phase==='play')pause()
});
const tileScore=r=>'⏱ '+fmt(r.ms)+' · '+(r.moves===null?tr('Moves not recorded'):'↻ '+r.moves);
function finishTile(ms,sequence){
 if(!tileRun)return;
 feedback.hit('match');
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
 if(!use||!pictureStats().finished)return;
 if(mystery()){leaveTile(false);return endMystery('built')}
 if(previous)return showPicture('result',true);
 leaveTile(false);celebratePicture(()=>showPicture())
}
function renderTileResult(status){
 const {attempt,previous,sequence}=tileRun;
 const [pattern,path]=puzzle;
 const frozen=sequence?`<div class="duel"><div class="goal">${tr('Target face')}${board(pattern)}</div><div>${tr('Your cube')}${board(pattern)}</div></div>`:board(pattern);
 const counts=sequence?tr('Moves')+' · '+moveScore(sequence)+' &nbsp; ':'';
 let body=`<div class="clock">✓ ${fmt(attempt.ms)}</div>${frozen}<b>${counts}${tr('Minimum moves')} · ${moveScore(path)}</b>`+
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
 draw('Matched!',body,'picture');
 if(status!=='choose')returnSoon()
}
settleMysteries();paintProgress();paintPlayBoard();

function bindLesson(el){
 let start=null;
 const enabled=()=>!viewer.open&&!runClock&&active===null&&(el===g?!inkEnabled:(!zoomed||pan));
 el.addEventListener('pointerdown',e=>{
  start=enabled()&&e.isPrimary&&e.button===0?{id:e.pointerId,x:e.clientX,y:e.clientY}:null
 });
 // A finger rolls as it taps. The browser cancels the touch if it becomes a scroll.
 const moved=e=>!start||start.id!==e.pointerId||Math.hypot(start.x-e.clientX,start.y-e.clientY)>(e.pointerType==='mouse'?8:18);
 el.addEventListener('pointermove',e=>{if(moved(e))start=null});
 el.addEventListener('pointercancel',()=>start=null);
 el.addEventListener('pointerup',e=>{
  const tap=!moved(e),from=start;start=null;
  if(!tap||!enabled())return;
  const rect=el.getBoundingClientRect(),n=side/3;
  const x=Math.floor((from.x-rect.left)*n/rect.width),y=Math.floor((from.y-rect.top)*n/rect.height);
  if(x<0||y<0||x>=n||y>=n)return;
  // Let the opening tap finish before the new dialog becomes a pointer target.
  const board=pixels,size=side;
  if(e.cancelable)e.preventDefault();
  requestAnimationFrame(()=>{
   if(enabled()&&el.isConnected&&pixels===board&&side===size&&!tileRun)enterTile(y*n+x)
  })
 })
}
bindLesson(g);bindLesson($('zoomCanvas'));
const cubeSamples=sampleCubes();
// The mode selector controls the existing editors. No copy of a design or solve is made.
const workModes=document.createElement('div'),playKey=document.createElement('button'),paintKey=document.createElement('button');
workModes.id='workModes';workModes.dataset.user='';workModes.setAttribute('role','group');
workModes.append(playKey,paintKey);$('sizeBox').append(workModes);
const playPanel=document.createElement('div'),runKey=document.createElement('button'),recordsKey=document.createElement('button');
playPanel.className='playPanel';playPanel.dataset.user='';
const nextKey=document.createElement('button'),putBack=document.createElement('button');
nextKey.id='nextPicture';putBack.id='putBack';playPanel.append(runKey,recordsKey,nextKey,putBack);
nextKey.onclick=()=>$('browse').onclick();putBack.onclick=()=>$('undo').onclick();
$('palette').after(playPanel);
// The name of the page, under the wordmark, and Save right under the picture.
const boardName=document.createElement('h2'),keepKey=document.createElement('button');
boardName.id='boardName';boardName.dataset.user='';document.querySelector('main>header').after(boardName);
keepKey.id='keepPicture';keepKey.type='button';keepKey.dataset.user='';$('readout').append(keepKey);
// Drawing on from a picture that's been saved offers the same name again.
function keepNameNow(){
 const known=Object.values(artFor(side));
 for(const s of [pixels,...past.map(x=>x.pixels).reverse()]){if(s.length!==pixels.length||s===blank||known.includes(s))return '';const name=keptAs(s);if(name)return name}
 return ''
}
keepKey.onclick=()=>{
 if(active!==null||mystery()||pixels===blank)return;
 $('keepNote').textContent='';$('keepName').value=keepNameNow();window.draw($('keepArt').getContext('2d'),pixels,false);
 $('keepBox').showModal()
};
$('keepForm').onsubmit=e=>{
 e.preventDefault();
 keepDesign($('keepName').value.trim(),text=>{$('keepNote').textContent=text},()=>{$('keepBox').close();syncWork();keepKey.focus({preventScroll:true})})
};
$('menuSettings').onclick=()=>$('options').click();
recordsKey.onclick=()=>recordHub();
runKey.onclick=()=>{if(pictureStats().completed)showPicture('time');else if(revealedMystery())showPicture();else if(!mystery())$('timerButton').onclick()};
let lastFaceInk=0;
const landingKey='cubeQuest.landing.v1';
let readyForLanding=false,welcomeChecked=false;
function selectWork(painting){
 if(active!==null)return;
 if(!box.hidden){
  if(phase!=='free')return;
  if(brush>=0)lastFaceInk=brush;
  brush=painting?lastFaceInk:-1;free()
 }else window.setBoardInk(painting)
}
playKey.onclick=()=>{if(playKey.disabled)return;selectWork(false);if(box.hidden&&active===null)sweepBoard()};paintKey.onclick=()=>selectWork(true);
function syncWork(){
 const solo=!box.hidden&&phase==='free',visible=box.hidden||solo;
 workModes.hidden=!visible;
 if(!visible)return;
 const painting=solo?brush>=0:inkEnabled;
 playKey.disabled=!solo&&painting&&!canPlayDrawing();
 playKey.innerHTML='<span aria-hidden="true">▶</span> '+guideText('playTab');
 paintKey.innerHTML=uiIcon('pen')+tr('Paint');
 workModes.setAttribute('aria-label',guideText('playTab')+' / '+tr('Paint'));
 playKey.setAttribute('aria-pressed',String(!painting));paintKey.setAttribute('aria-pressed',String(painting));
 const riddle=!solo&&mystery(),over=!solo&&!inkEnabled&&revealedMystery(),shown=over&&!stayHidden;
 paintKey.disabled=!!riddle;
 $('modeHint').textContent=tr(inkEnabled?'Choose a colour, then tap or drag to paint.':riddle?'Tap any ? to solve a cube.':'Tap any cube to start solving.');
 if(over)$('modeHint').textContent=shown?tr(over.name):'\u00a0';
 $('palette').hidden=!inkEnabled;playPanel.hidden=inkEnabled;
 // Drawing tools belong to Paint. Play keeps the clock, the records and a way to another picture.
 $('quick').hidden=$('choices').hidden=!inkEnabled;
 if(solo)boardName.textContent=tr('One Face');
 if(!solo){
  // The same name as the tile on Home that opens it.
  boardName.textContent=inkEnabled?{cy:'Lluniadu',es:'Dibujar',ja:'おえかき','zh-Hans':'画画'}[locale()]||'Draw':tr('Mosaic');
  const kept=pixels!==blank&&!!keptAs(pixels);
  keepKey.hidden=!inkEnabled||!!riddle;keepKey.disabled=kept||pixels===blank;keepKey.classList.toggle('kept',kept);
  keepKey.textContent=(kept?'✓ ':'')+tr(kept?'Saved':'Save')
 }
 if(!solo){
  const stats=pictureStats();
  runKey.innerHTML=uiIcon('clock')+fmt(stats.sum);
  runKey.setAttribute('aria-label',tr(stats.completed?'Cube breakdown':'Timed build')+' '+fmt(stats.sum));
  recordsKey.innerHTML=uiIcon('cup')+tr('My records');
  nextKey.innerHTML=uiIcon('puzzle')+tr('Choose a picture');nextKey.classList.toggle('ready',over||!riddle&&stats.finished);
  // Undo is offered here only when a picture has just taken the place of the player's own drawing.
  const last=past.at(-1)?.pixels;
  putBack.hidden=!!riddle||!last||last===pixels||/^W+$/.test(last)||Object.values(artFor(Math.sqrt(last.length))).includes(last);
  putBack.innerHTML=keyIcon('undo')+tr('Undo');
  g.setAttribute('aria-label',shown?tr(over.name):tr(inkEnabled?'Choose a colour, then tap or drag to paint.':'Tap any cube to start solving.'))
 }
}
function rememberScreen(){
 if(!readyForLanding||(!box.hidden&&mode===5))return;
 const tab=box.hidden?side:[3,6,7,8,9,10,11,12].includes(mode)?'daily':3;
 const old=getItem(landingKey,null);
 if(old?.tab!==tab||old.day!==today()||old.size!==side)putItem(landingKey,{tab,day:today(),size:side})
}
// Last cube tutorial. Only the wing is playable. The supplied cubes never
// enter the gallery, player drawings, picture results or Par Five Scramble.
const wing=19;
const parrot=[
'BBBBBRBRBBBBBBBBBB',
'BBBBBRRRRRBBBBBBBB',
'BBBBBBRRRRRRRBBBBB',
'BBBBBBRRRRWWWOBBBB',
'BBBBBBRRRRWBWOOBBB',
'BBBBBBRRRRWWWOOBBB',
'BBBBBRRRRRRROBBBBB',
'BBBBRRRRRRRBBBBBBB',
'BBBRRRYYRRRRBBBBBB',
'BBBRRRYYORRRBBBBBB',
'BBRYYYOOORRBBBBBBB',
'BBROOOGGRRRBBBBBBB',
'BRRYYGGRRRBBBBBBBB',
'BRYGGBROBOBBBBBBBB',
'BRGGBRBOBOBBBBBBBB',
'BRBBRBOOOOOOOOOBBB',
'BRBRBBBBBBBBOOBBBB',
'BRRBBBBBBBBBBBBBBB'
].join('');
const tiles=Array.from({length:36},(_,i)=>cubeFace(parrot,i));
const introCopy={
 en:['Skip','Swipe the top row left','Swipe the bottom row right','Finish the parrot','Tap the white cube','Build the rocket','Play again','Take off with your next challenge!'],
 cy:['Hepgor','Llithra’r rhes uchaf i’r chwith','Llithra’r rhes waelod i’r dde','Gorffen y parot','Tapia’r ciwb gwyn','Adeilada’r roced','Chwarae eto','I ffwrdd â ti at yr her nesaf!'],
 es:['Saltar','Desliza la fila superior a la izquierda','Desliza la fila inferior a la derecha','Completa el loro','Toca el cubo blanco','Construye el cohete','Volver a jugar','¡Despega hacia tu próximo reto!'],
 ja:['スキップ','上の段を左にスワイプ','下の段を右にスワイプ','オウムを完成させよう','白いキューブをタップ','ロケットを組み立てよう','もう一度遊ぶ','次のチャレンジへ出発！'],
 'zh-Hans':['跳过','向左滑动最上面一排','向右滑动最下面一排','完成鹦鹉拼图','点按白色魔方','拼出火箭','再玩一次','向下一个挑战出发！']
};
const wordsForIntro=()=>introCopy[locale()]||introCopy.en;
function firstMosaic(replay=false){
 if(intro||tileDialog.open||tileRun||runClock||active!==null)return false;
 const target=tiles[wing],start=recolour(solved,frames.Y);
 if(face(turn(turn(start,'U'),'D'))!==target)return false;
 // 0 means unfinished. Mark as seen only after a match or explicit exit.
 if(!replay&&!putItem('cubeQuest.firstMosaic.v1',0))return false;
 intro={spatial,mode,phase,puzzle,history,rawMoves,id,view:{...camera},replay};
 // Restore the actual nodes, including event handlers and unsaved editor state.
 if(replay)intro.screen={children:[...box.childNodes],hidden:box.hidden,phase:box.dataset.phase,home:box.dataset.home};
 spatial=true;mode=5;phase='play';id=null;history=[];rawMoves=[];puzzle=[target,['U','D']];homeView();
 tileDialog.append(box);box.hidden=false;tileDialog.showModal();tileDialog.dataset.intro='';
 const sheet=document.createElement('style');
 sheet.textContent=`
 #tileChallenge[data-intro] h2:focus{outline:none}
 #tileChallenge[data-intro]{border:0;border-radius:0;box-shadow:none;background:#eef0f7;color:#15181b;font-family:CSPPoppins,system-ui,sans-serif}
 #tileChallenge[data-intro]::backdrop{background:#eef0f7}
 #tileChallenge[data-intro] #solo{padding:14px}
 #tileChallenge[data-intro] .solveMain{display:block}

 #tileChallenge[data-intro] .solveGoal{font-size:17px}
 #tileChallenge[data-intro] .solveGoal .face{width:86px}
 #tileChallenge[data-intro] .topline{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
 #tileChallenge[data-intro] #solo#solo .topline button,#tileChallenge[data-intro] select{min-height:44px;background:#fff;border-radius:50px;box-shadow:none;color:#15181b;font:700 14px CSPPoppins,system-ui,sans-serif;padding:6px 16px;border:0}
 #tileChallenge[data-intro] #dragTip{font-size:clamp(17px,4.8vw,22px);margin:12px auto;text-wrap:balance;line-height:1.3;font-weight:700;letter-spacing:-.04em;text-align:center}
 #tileChallenge[data-intro] .viewport b{display:none}
 #dragTip .keyHint{display:none}
 @media(pointer:fine){
  #dragTip .swipeArrow{display:none}
  #dragTip .keyHint{display:inline-block;font-size:.85em;font-weight:400;color:#545961}
  #dragTip kbd{padding:0 5px;border:1px solid #aab2bf;border-bottom-width:2px;border-radius:5px;background:white;font:bold 1em sans-serif}
 }
 #tileChallenge[data-intro] .faceWin>.face{width:min(42vw,165px)}
 #tileChallenge[data-intro] .macaw{position:relative;width:min(81vw,49dvh,398px);aspect-ratio:1;margin:12px auto;box-shadow:0 0 0 8px #fff;border-radius:6px}
 #tileChallenge[data-intro] .macaw canvas{display:block;width:100%;height:100%;border-radius:inherit}
 #tileChallenge[data-intro] .macaw .gap,#tileChallenge[data-intro] .macaw .land{position:absolute;left:16.66667%;top:50%;width:16.66667%;height:16.66667%;margin:0;padding:0;min-height:0;min-width:0;border:0;border-radius:0;background:transparent;box-shadow:none}
 #tileChallenge[data-intro] .macaw .land{animation:land .64s ease-out both}
 @keyframes land{0%{transform:translate(82%,-65%) scale(2.8);box-shadow:0 6px 18px #15181b88;outline:2px solid white}70%{transform:scale(1.09)}100%{transform:none}}
 @media(prefers-reduced-motion:reduce){#tileChallenge[data-intro] .macaw .land{animation:none}}
 #tileChallenge[data-intro] .gap:focus-visible{outline:4px solid #ffda29}
 #tileChallenge[data-intro] .gap::after{content:'';position:absolute;inset:0;border:3px solid white;border-radius:4px;animation:signal 1.65s ease-out infinite;pointer-events:none}
 @keyframes signal{0%,15%{opacity:1;transform:scale(1)}80%,100%{opacity:0;transform:scale(1.48)}}
 @media(prefers-reduced-motion:reduce){#tileChallenge[data-intro] .gap::after{animation:none}}
 #tileChallenge[data-intro] #soloHeading.bird{font-size:28px;font-weight:700;letter-spacing:-.05em;text-align:center;margin:6px auto 16px}
 #tileChallenge[data-intro] .takeOff{font-weight:700;margin:8px 0;text-wrap:balance}
 #tileChallenge[data-intro] .againBird{width:100%;margin-top:9px}
 #tileChallenge[data-intro] .topline b{color:#15181b}
 #tileChallenge[data-intro] .viewport canvas{width:min(100%,47dvh,410px)}
 #tileChallenge[data-intro] #solo#solo .go{background:#191b20;color:#fff;border-radius:50px;min-height:54px;width:100%}
 #tileChallenge[data-intro] #solo#solo .againBird{border-radius:50px;background:#fff;min-height:50px}
 @media(max-height:690px){
  #tileChallenge[data-intro] #solo{padding:7px}
  #tileChallenge[data-intro] .topline{margin-bottom:0}
  #tileChallenge[data-intro] .solveGoal .face{width:60px}
  #tileChallenge[data-intro] #dragTip{margin:5px auto}
  #tileChallenge[data-intro] .viewport canvas{width:min(100%,42dvh)}
  #tileChallenge[data-intro] .macaw{margin:6px auto;width:min(80vw,44dvh)}
 }
 @media(orientation:landscape) and (max-height:540px){
  #tileChallenge[data-intro] .viewport canvas{width:min(100%,52dvh)}
  #tileChallenge[data-intro] .solveArena{grid-template-columns:34% 66%}
  #tileChallenge[data-intro] .faceWin .victory{grid-column:2;margin:0;border-radius:12px}
  #tileChallenge[data-intro] .faceWin{display:grid;grid-template-columns:1fr 1fr;gap:6px;align-items:center}
  #tileChallenge[data-intro] .faceWin .macaw{grid-area:1/1/4/2;width:min(42vw,72dvh)}
  #tileChallenge[data-intro] #soloHeading.bird{font-size:20px;margin:0}
 }
 `;intro.sheet=sheet;document.head.append(sheet);showBird();if(!replay)window.addEventListener('load',()=>{if(intro&&phase==='intro')showBird()},{once:true});return true
}
// The finished cubes form one continuous image. Only the last cube is gridded.
function birdBoard(){
 return '<div class="macaw"><canvas width="648" height="648" aria-hidden="true"></canvas></div>'
}
function paintBird(onLanded){
 const place=box.querySelector('.macaw'),canvas=place.firstElementChild,ctx=canvas.getContext('2d');
 paintPicture(canvas,parrot);
 const x=wing%6*108,y=Math.floor(wing/6)*108;
 plainCube(ctx,x,y,108,108,'W','#fff','#191b20');
 if(!onLanded){
  place.insertAdjacentHTML('beforeend',button('pickWing','','gap','aria-label="'+wordsForIntro()[4]+'"'));
  return
 }
 const piece=document.createElement('canvas');
 piece.className='land';piece.width=piece.height=108;
 paintPicture(piece,tiles[wing]);place.append(piece);
 const complete=()=>{
  if(!place.isConnected)return;
  paintPicture(canvas,parrot);piece.remove();feedback.hit('land');
  celebratePicture(onLanded,{pattern:parrot,from:place})
 };
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)complete();
 else piece.addEventListener('animationend',complete,{once:true})
}
function showBird(){
 phase='intro';intro.busy=false;history=[];rawMoves=[];homeView();
 const c=wordsForIntro();
 box.dataset.phase='intro';box.dataset.home='mosaic';
 box.innerHTML='<div class="topline"><select></select><b>35 / 36</b>'+button('skip',c[0])+'</div><h2 class="bird" id="soloHeading" tabindex="-1">'+c[3]+'</h2>'+birdBoard()+'<h2 id="dragTip">'+c[4]+'</h2>';
 paintBird();languagePicker(showBird);$('soloHeading').focus({preventScroll:true});tileDialog.scrollTop=0;
}
function languagePicker(redraw){
 const picker=box.querySelector('select');
 // Replays use the current Help language without changing the caller's settings.
 if(intro.replay){picker.replaceWith(document.createElement('span'));return}
 for(const b of $('language').querySelectorAll('button'))picker.add(new Option(b.title,b.lang));
 picker.value=locale();picker.setAttribute('aria-label',tr('Language'));
 picker.onchange=()=>{$('language').querySelector('button[lang="'+picker.value+'"]').click();redraw()};
}
function introAction(a){
 if(a==='pickWing'){
  phase='play';play();tileDialog.scrollTop=0;
  turnFromBoard('W',()=>{});
  return
 }
 if(a==='againBird')return showBird();
 exitIntro(a==='nextPicture')
}
function introPlay(cube,state){
 const c=wordsForIntro(),n=history.length;
 const keyHint=' <span class="keyHint">'+guideText('orPress')+' <kbd>'+(n?'→':'←')+'</kbd></span>';
 box.dataset.phase='play';
 box.innerHTML='<div class="topline"><select></select><b>'+Math.min(2,n+1)+' / 2</b>'+button('skip',c[0])+'</div><div class="solveMain touchSolve"><div class="solveArena"><div class="solveGoal"><h2 id="soloHeading">'+tr('Target face')+'</h2>'+board(puzzle[0])+'</div>'+cube+'</div></div><h2 id="dragTip" tabindex="-1">'+(n?c[2]+'<span class="swipeArrow"> →</span>':'<span class="swipeArrow">← </span>'+c[1])+keyHint+'</h2>';
 languagePicker(play);
 $('dragTip').focus({preventScroll:true});bindSpace(state)
}
function introTurn(move,progress){
 if(intro.busy||intro.returning)return;
 const before=history.at(-1)||initialCube(),canvas=box.querySelector('canvas');
 if(move!==puzzle[1][history.length]){canvas.animateTurn(move,progress,0,before);if(!progress||matchMedia('(prefers-reduced-motion: reduce)').matches)play();return}
 history.push(turn(before,move));rawMoves.push(move);
 if(face(history.at(-1))!==puzzle[0]){play();box.querySelector('canvas').animateTurn(move,progress,1,before);return}
 intro.busy=true;play();box.querySelector('canvas').animateTurn(move,progress,1,before);
 setTimeout(()=>{
  if(!intro||!intro.busy)return;
  feedback.hit('match');
  phase='finished';if(!intro.replay)putItem('cubeQuest.firstMosaic.v1',1);
  // Leave the picture unobstructed until the wing lands and the leap finishes.
  const session=intro;
  box.innerHTML='<h2 id="soloHeading" hidden>'+tr('Matched!')+'</h2>'+birdBoard();
  tileDialog.scrollTop=0;
  paintBird(()=>{
   if(intro!==session||!tileDialog.open)return;
   const c=wordsForIntro();
   draw('Matched!','<div class="winner faceWin">'+victoryHeader({count:36},false,'picture')+
    birdBoard()+'<div>'+(session.replay?'':'<p class="takeOff">'+c[7]+'</p>')+
    button('nextPicture',session.replay?guideText('backToHelp'):c[5],'go')+'</div>'+button('againBird',c[6],'againBird')+'</div>','picture');
   paintPicture(box.querySelector('.macaw canvas'),parrot)
  })
 },520)
}
function exitIntro(picture){
 const screen=intro.screen;
 if(!screen)putItem('cubeQuest.firstMosaic.v1',1);
 Object.assign(camera,intro.view);intro.sheet.remove();
 ({spatial,mode,phase,puzzle,history,rawMoves,id}=intro);intro=null;
 box.hidden=true;box.replaceChildren();$('sizeBox').after(box);tileDialog.close();delete tileDialog.dataset.intro;
 if(screen){
  box.replaceChildren(...screen.children);box.hidden=screen.hidden;
  if(screen.phase===undefined)delete box.dataset.phase;else box.dataset.phase=screen.phase;
  if(screen.home===undefined)delete box.dataset.home;else box.dataset.home=screen.home;
  $('replayIntro')?.focus({preventScroll:true});
  return
 }
 if(picture){
  // A returning tab may already be on nine cubes. Refresh even in that case
  // so the gallery's replacement prompt sees any newer drawing.
  if(side===9){
   readDraft(9);pixels=drafts[9];[past,future]=historyBySize[9];update()
  }else changeSize(9,false);
  // Mosaic itself comes next, with the rocket ready. That's where the sizes and everything else are.
  selectPicture('Little rocket');markSize();
  if($('ask').open)$('ask').addEventListener('close',()=>setTimeout(()=>openPage(mosaicPage)),{once:true});
  else openPage(mosaicPage)
 }
 // Skipping goes on to Mosaic, which is what they asked for.
 else openPage(mosaicPage)
}
const openHome=()=>{if(active===null&&!runClock)openPage(homeScreen)};
function firstVisit(initial=false){
 if(document.querySelector('dialog[open]')||active!==null||runClock||document.hidden)return;
 const last=getItem(landingKey,null);
 if(!welcomeChecked&&typeof newMosaicPlayer!=='undefined'&&newMosaicPlayer){
  welcomeChecked=true;
  // The parrot waits until a new player first opens Pictures. 0 means it hasn't been finished yet.
  if(!last&&getItem('cubeQuest.firstMosaic.v1',null)===null)putItem('cubeQuest.firstMosaic.v1',0)
 }
 if(last?.day!==today()){
  if(box.hidden||phase==='free'||phase==='daily'||pages[phase])openHome();
  return
 }
 // The game always opens on Home. Each page there has a way to carry on.
 if(initial)openHome()
}
// The game's address, or one that opens it at a scramble.
const mixLink=mix=>{const base=new URL('./',location.href).href;try{return ScrambleShare.message({...mix,base}).split('\n').pop()}catch{return base}};
// Somebody's sent a link with a scramble in it. Nothing's kept until they press Save. If they're in the middle of something, they're asked first.
function sentScramble(){
 const sent=location.hash;if(!sent.startsWith('#scramble'))return;
 window.history.replaceState(window.history.state,'',location.pathname+location.search);
 const r=ScrambleShare.read(sent);
 // A link that's been cut short goes in the box as it came, and the page says what's wrong with it. A very long one doesn't, and isn't cut to fit, as that could make a different scramble.
 const open=()=>enterPage({purpose:'save',puzzle:r.puzzle||'3x3',start:'moves',master:false,sent:r.error?sent.length>300?'#scramble=…':sent:r.turns.join(' ')});
 if(phase==='front'||box.hidden)open();else confirmAction(tr('Open the scramble you were sent?'),tr('You’ll leave this page.'),tr('Open it'),open)
}
window.addEventListener('hashchange',()=>sentScramble());
window.syncWorkModes=syncWork;window.rememberScreen=rememberScreen;
readyForLanding=true;syncWork();firstVisit(true);sentScramble();
document.addEventListener('visibilitychange',()=>{if(!document.hidden)firstVisit()});
window.addEventListener('pageshow',()=>firstVisit());


window.addEventListener('pagehide',()=>{if(!box.hidden){if(mode===12&&gameRun){if(gameRun.pending)gameFlush(gameRun);gameSay(gameRun?.session?.save?.bind(gameRun.session))}else pause()}});
})();

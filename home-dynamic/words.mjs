// Built-in Home copy. The app can override any key using host.text.
const words={
  "puzzle.pyraminx": ["Pyraminx","Pyraminx","Pyraminx","金字塔魔方","ピラミンクス"],
  "menu": ["Menu","Dewislen","Menú","菜单","メニュー"],
  "options": ["Options","Opsiynau","Opciones","选项","オプション"],
  "choose": ["Choose puzzle","Dewis pos","Elegir puzle","选择魔方","パズルを選択"],
  "previous": ["Previous puzzle","Pos blaenorol","Puzle anterior","上一个魔方","前のパズル"],
  "next": ["Next puzzle","Pos nesaf","Siguiente puzle","下一个魔方","次のパズル"],
  "solve": ["Solve","Datrys","Resolver","还原","解く"],
  "daily": ["Daily challenges","Heriau dyddiol","Retos diarios","每日挑战","毎日のチャレンジ"],
  "games": ["More games","Mwy o gemau","Más juegos","更多游戏","その他のゲーム"],
  "collection": ["My Collection","Fy nghasgliad","Mi colección","我的收藏","マイコレクション"],
  "close": ["Close","Cau","Cerrar","关闭","閉じる"],
  "controls": ["Turn controls","Rheolyddion troi","Controles de giro","转动控制","回転操作"],
  "undo": ["Undo last turn","Dadwneud y tro olaf","Deshacer último giro","撤销上一步","1手戻す"],
  "reset": ["Reset puzzle","Ailosod y pos","Reiniciar puzle","重置魔方","パズルをリセット"],
  "settings": ["Help & settings","Help a gosodiadau","Ayuda y ajustes","帮助与设置","ヘルプと設定"],
  "about": ["About","Am yr ap","Acerca de","关于","このアプリについて"],
  "language": ["Language","Iaith","Idioma","语言","言語"],
  "top": ["Back to top","Nôl i’r brig","Volver arriba","回到顶部","トップへ"],
  "motion": ["Reduce motion","Lleihau symudiad","Reducir movimiento","减少动画","動きを減らす"],
  "hint.moveMaster": ["Find the fewest moves.","Dod o hyd i’r ateb byrraf.","Busca la solución más corta.","寻找最短解法。","最短手順を探そう。"],
  "hint.rateMe": ["Find your starting level.","Dod o hyd i dy lefel.","Descubre tu nivel inicial.","找到适合你的起点。","今のレベルを確認しよう。"],
  "hint.draw": ["Make your own picture.","Creu dy lun dy hun.","Crea tu propio dibujo.","创作自己的图画。","自分の絵を作ろう。"],
  "hint.mosaics": ["Build a picture with cubes.","Creu llun gyda chiwbiau.","Crea un dibujo con cubos.","用魔方拼出图画。","キューブで絵を作ろう。"],
  "solved": ["Solved!","Wedi datrys!","¡Resuelto!","还原成功！","完成！"],
  "tile.race": ["Race","Rasio","Carrera","竞速","レース"],
  "tile.learn": ["Learn","Dysgu","Aprender","学习","学ぶ"],
  "tile.solveACube": ["Solve a Cube","Datrys Ciwb","Resuelve un cubo","还原魔方","キューブを解く"],
  "tile.rateMe": ["Rate Me","Asesu fy lefel","Evalúame","水平测试","レベル診断"],
  "tile.moveMaster": ["Move Master","Move Master","Move Master","Move Master","Move Master"],
  "tile.dailyScramble": ["Daily Scramble","Cymysgu dyddiol","Mezcla diaria","每日打乱","毎日のスクランブル"],
  "tile.dailySolve": ["Daily Solve","Datrys dyddiol","Solución diaria","每日还原","今日の一問"],
  "tile.parFiveScramble": ["Par Five Scramble","Par Five Cymysgu","Par Five Mezcla","Par Five 打乱","Par Five 混ぜる"],
  "tile.parFiveSolve": ["Par Five Solve","Par Five Datrys","Par Five Resolver","Par Five 还原","Par Five 解く"],
  "tile.dailyMosaic": ["Daily Mosaic","Mosaig y dydd","Mosaico diario","每日拼图","今日のモザイク"],
  "tile.draw": ["Draw","Lluniadu","Dibujar","画画","おえかき"],
  "tile.unfolded": ["Unfolded","Dadblygu","Desplegado","展开魔方","アンフォールド"],
  "tile.plotTwist": ["Plot Twist","Tro annisgwyl","Giro inesperado","剧情反转","どんでん返し"],
  "tile.mosaics": ["Mosaics","Mosaigau","Mosaicos","马赛克","モザイク"],
  "tile.myScrambles": ["My Scrambles","Fy mhosau","Mis mezclas","我的打乱","スクランブル"],
  "tile.myArt": ["My Art","Fy lluniau","Mi arte","我的作品","私の作品"],
  "tile.myStats": ["My Stats","Fy ystadegau","Mis datos","我的统计","マイ記録"],
  "tile.blindSpots": ["Blind Spot","Man dall","Punto ciego","盲区","死角"],
  "tile.newFaces": ["New Faces","Wynebau Newydd","Nuevas caras","新面孔","新しい面"],
  "tile.chameleon": ["Chameleon","Chameleon","Camaleón","变色龙","カメレオン"],
  "tile.memoryCube": ["Memory Cube","Ciwb Cof","Cubo de memoria","记忆魔方","記憶キューブ"],
  "tile.cubeSlider": ["Cube Slider","Llithro Ciwbiau","Desliza cubos","魔方滑块","キューブスライダー"],
  "tile.oneFace": ["One Face","Un wyneb","Una cara","单面","一面"],
  "tile.matchTheCube": ["Match the Cube","Copïo’r ciwb","Copia el cubo","复原图案","見本と合わせる"],
  "saveError": ["Changes will only last while this page is open.","Dim ond tra bo’r dudalen ar agor y caiff newidiadau eu cadw.","Los cambios solo durarán mientras esta página esté abierta.","更改仅在此页面打开时保留。","変更はこのページを開いている間のみ保持されます。"],
  "limit": ["Undo or reset to continue.","Dadwneud neu ailosod i barhau.","Deshaz o reinicia para continuar.","请撤销或重置以继续。","元に戻すかリセットしてください。"],
  "update": ["New version ready","Fersiwn newydd yn barod","Nueva versión disponible","新版本已就绪","新しいバージョンがあります"],
  "unavailable": ["Unavailable","Ddim ar gael","No disponible","不可用","利用できません"],
  "cube": ["{n} Cube","Ciwb {n}","Cubo {n}","{n} 魔方","{n} キューブ"],
  "topFace": ["Top","Brig","Arriba","顶面","上面"],
  "right": ["Right","Dde","Derecha","右面","右面"],
  "front": ["Front","Blaen","Frente","前面","前面"],
  "bottom": ["Base","Gwaelod","Base","底面","下面"],
  "left": ["Left","Chwith","Izquierda","左面","左面"],
  "back": ["Back","Cefn","Atrás","背面","背面"],
  "yellow": ["Yellow","Melyn","Amarillo","黄","黄"],
  "orange": ["Orange","Oren","Naranja","橙","オレンジ"],
  "green": ["Green","Gwyrdd","Verde","绿","緑"],
  "white": ["White","Gwyn","Blanco","白","白"],
  "red": ["Red","Coch","Rojo","红","赤"],
  "blue": ["Blue","Glas","Azul","蓝","青"]
};

export function localise(host,language){
  const i=Math.max(0,['en','cy','es','zh','ja'].indexOf(language.toLowerCase().split('-')[0]));
  return (key,fallback='')=>{
    const full='home.'+key;
    const text=host.text?.(full);
    if(typeof text==='string'&&text&&text!==full)return text;
    return words[key]?.[i]||fallback||words[key]?.[0]||key;
  };
}


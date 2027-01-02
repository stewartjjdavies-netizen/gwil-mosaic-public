// Cube Slider: a corner target, one buffer row/column and one gap.
// No dependence on the 3-D cube, its library, the host or the DOM.
(function(root){
 'use strict';
 const VERSION=1, SIZES=[2,3,4], COLOURS='WRGY', BUFFER_ROW='B', BUFFER_COL='O', GAP='.';
 // These are scramble walk lengths, not promised optimal solve distances.
 const SETTINGS=Object.freeze({
  2:Object.freeze({steps:8,minMismatch:2}),
  3:Object.freeze({steps:24,minMismatch:4}),
  4:Object.freeze({steps:48,minMismatch:7})
 });
 // Bank v1: stable row order, certified optimal solution (destination tile indices).
 // Eight distinct puzzles per move target; never reorder or replace existing rows.
 const BANK_VERSION=1, BANK=Object.freeze({
  2:Object.freeze([
   Object.freeze(["YRWG","WYR.GOBBO",[0,1,2]]),
   Object.freeze(["YWRG","YGWRBOB.O",[4,1,2]]),
   Object.freeze(["GWRY","GWOYBOR.B",[4,3,6]]),
   Object.freeze(["YRWG","R.OYGOWBB",[0,3,6]]),
   Object.freeze(["RYGW","Y.ORWOGBB",[0,3,6]]),
   Object.freeze(["YGRW","YGOWO.RBB",[4,3,6]]),
   Object.freeze(["WRGY","WYR.GOBBO",[4,1,2]]),
   Object.freeze(["WGRY","G.OWYORBB",[0,3,6]]),
   Object.freeze(["RYGW","RYOWOBGB.",[7,4,3,6]]),
   Object.freeze(["RWGY","RYWBGO.BO",[3,4,1,2]]),
   Object.freeze(["YGRW","GO.YWORBB",[1,0,3,6]]),
   Object.freeze(["GWRY","GY.RBWBOO",[5,4,1,2]]),
   Object.freeze(["WRGY","RO.WYOGBB",[1,0,3,6]]),
   Object.freeze(["GWRY","RGWBYO.BO",[3,0,1,2]]),
   Object.freeze(["RYGW","RWYGOOBB.",[7,4,1,2]]),
   Object.freeze(["WGYR","WRGBYO.BO",[3,4,1,2]]),
   Object.freeze(["GWYR","WROGOBY.B",[4,1,0,3,6]]),
   Object.freeze(["YGRW","RYGWO.BBO",[4,3,0,1,2]]),
   Object.freeze(["GRWY","YGO.ROWBB",[0,1,4,3,6]]),
   Object.freeze(["RWGY","WYORO.GBB",[4,1,0,3,6]]),
   Object.freeze(["GRWY","RBOGY.WBO",[2,1,0,3,6]]),
   Object.freeze(["YGRW","Y.GWBORBO",[2,5,4,3,6]]),
   Object.freeze(["WRYG","YWRBGOB.O",[6,3,0,1,2]]),
   Object.freeze(["RYGW","R.YWOOGBB",[2,5,4,3,6]]),
   Object.freeze(["YGWR","YOGWO.BRB",[4,1,2,5,4,7]]),
   Object.freeze(["WRGY","RYOWBO.GB",[7,4,1,0,3,6]]),
   Object.freeze(["RYGW","GRYBWOBO.",[7,6,3,0,1,2]]),
   Object.freeze(["YGWR","YOOR.GWBB",[5,2,1,4,3,6]]),
   Object.freeze(["GWYR","GWOOBRY.B",[4,3,6,7,4,5]]),
   Object.freeze(["YGWR","Y.GWBOBOR",[2,5,8,7,4,5]]),
   Object.freeze(["WYRG",".YOWBOGRB",[3,6,7,4,3,6]]),
   Object.freeze(["YWRG","YWO.BGBRO",[4,7,6,3,4,5]]),
   Object.freeze(["WYRG","WOOGBYR.B",[4,5,2,1,4,3,6]]),
   Object.freeze(["WYGR",".WYGBOBOR",[1,2,5,8,7,4,5]]),
   Object.freeze(["RYGW","Y.ORBOWGB",[0,3,6,7,4,3,6]]),
   Object.freeze(["YGWR","GWOBYR.BO",[3,4,1,0,3,4,5]]),
   Object.freeze(["GYWR","W.GRBYBOO",[2,5,4,3,0,1,2]]),
   Object.freeze(["GRYW","R.OGBOWYB",[0,3,6,7,4,3,6]]),
   Object.freeze(["GWYR",".WOGBRBYO",[3,4,7,6,3,4,5]]),
   Object.freeze(["WGYR","WOO.RGYBB",[4,5,2,1,4,3,6]]),
   Object.freeze(["RGYW","YRGBBOOW.",[5,4,7,6,3,0,1,2]]),
   Object.freeze(["YGRW",".RYWOGBBO",[1,2,5,4,3,0,1,2]]),
   Object.freeze(["GRYW",".RWGOOYBB",[1,2,5,4,1,0,3,6]]),
   Object.freeze(["YWRG","GYOWBO.RB",[7,4,3,0,1,4,3,6]]),
   Object.freeze(["YRWG",".RGYOBWBO",[1,2,5,4,1,0,3,6]]),
   Object.freeze(["WYGR","WOYROBGB.",[7,4,1,2,5,4,3,6]]),
   Object.freeze(["RYGW","YO.RBOWGB",[1,0,3,6,7,4,3,6]]),
   Object.freeze(["GYWR","WGYB.ORBO",[3,6,7,4,3,0,1,2]]),
   Object.freeze(["GRWY","YROGB.WBO",[2,1,0,3,6,7,4,1,2]]),
   Object.freeze(["RYWG","YO.RBOWBG",[1,0,3,6,7,8,5,4,7]]),
   Object.freeze(["WRGY","ROYWOBG.B",[4,1,2,5,4,1,0,3,6]]),
   Object.freeze(["RWGY","B.OWRYGBO",[0,3,4,5,2,1,0,3,6]]),
   Object.freeze(["WRGY","Y.ORBOWGB",[0,3,6,7,4,1,0,3,6]]),
   Object.freeze(["RGYW","ROWBGOYB.",[5,2,1,4,3,6,7,4,5]]),
   Object.freeze(["GYRW","RGYBBOO.W",[8,5,4,7,6,3,0,1,2]]),
   Object.freeze(["WYRG","WOBGO.RYB",[4,7,8,5,2,1,4,3,6]]),
   Object.freeze(["RYGW","GR.BOYWBO",[5,4,3,6,7,4,3,0,1,2]]),
   Object.freeze(["YWRG","YBOGBORW.",[5,4,7,8,5,2,1,4,3,6]]),
   Object.freeze(["YWGR","GO.RWYBBO",[1,4,5,2,1,4,3,0,1,2]]),
   Object.freeze(["RGWY","GOOW.YBRB",[7,6,3,4,5,2,1,0,3,6]]),
   Object.freeze(["WGRY","YRWBBG.OO",[3,0,1,2,5,4,3,0,1,2]]),
   Object.freeze(["WYRG","WO.GBORYB",[1,4,7,8,5,2,1,4,3,6]]),
   Object.freeze(["RGWY","YGOR.OBWB",[7,8,5,2,1,0,3,4,1,2]]),
   Object.freeze(["RGWY","YBRG.OWBO",[1,2,5,4,3,0,1,4,3,6]]),
   Object.freeze(["WRYG",".OYRWOBGB",[3,4,1,2,5,4,1,0,3,4,7]]),
   Object.freeze(["YGWR","W.YBOGRBO",[2,5,4,3,6,7,4,3,0,1,2]]),
   Object.freeze(["GWYR","GOORBBY.W",[8,5,4,7,8,5,2,1,4,3,6]]),
   Object.freeze(["RGWY","Y.ORGBWBO",[4,5,2,1,0,3,6,7,4,1,2]]),
   Object.freeze(["WYRG","BRW.OYBGO",[0,1,2,5,4,7,6,3,0,1,2]]),
   Object.freeze(["RWYG","OOGWR.YBB",[2,1,0,3,4,5,2,1,0,3,6]]),
   Object.freeze(["YGRW","YORO.GBBW",[5,2,1,4,5,8,7,6,3,4,5]]),
   Object.freeze(["GWYR","ROOWBGY.B",[4,5,2,1,0,3,4,1,0,3,6]]),
   Object.freeze(["RYWG","GRYB.OOWB",[3,6,7,4,3,0,1,2,5,4,3,6]]),
   Object.freeze(["WGRY","RGOBWO.BY",[7,8,5,2,1,4,7,6,3,0,1,2]]),
   Object.freeze(["RGWY","O.BGROWBY",[0,3,4,1,0,3,6,7,8,5,4,7]]),
   Object.freeze(["RGYW","YROBBOG.W",[6,3,0,1,4,7,8,5,2,1,4,7]]),
   Object.freeze(["YRWG","GROBYO.WB",[3,4,7,8,5,2,1,0,3,4,1,2]]),
   Object.freeze(["WGRY","GOOW.BYBR",[7,8,5,4,1,0,3,6,7,4,3,6]]),
   Object.freeze(["YGRW","R.OGBOBYW",[4,7,8,5,2,1,4,3,0,1,4,7]]),
   Object.freeze(["GWYR","W.YBROBGO",[2,5,4,7,6,3,4,1,0,3,4,5]]),
  ]),
  3:Object.freeze([
   Object.freeze(["WWGRRWYYG","W.GOWRWORYGOBYBB",[0,4,8,9,13]]),
   Object.freeze(["WGGWYWRRY","WGGOWRYWRYBOBB.O",[10,9,5,6,7]]),
   Object.freeze(["YWGWGRRWY","YGO.WWRORGYOBWBB",[2,1,5,9,13]]),
   Object.freeze(["RYWWWYGGR","RYWOWRWOG.YOBGBB",[5,6,10,9,13]]),
   Object.freeze(["WGYYGRRWW","WGRYY.WORGWOBBBO",[9,10,6,2,3]]),
   Object.freeze(["GYWRYWRGW","GYWO.RWWRYGOBBBO",[5,9,10,6,7]]),
   Object.freeze(["RWYWGWGRY","RWYOWR.WGYGOBBBO",[10,9,5,6,7]]),
   Object.freeze(["RWYGGWWRY","RWYOGGYWBWRO.BBO",[8,9,10,6,7]]),
   Object.freeze(["WRGYWYRWG","WRGOYWYOWBBGR.BO",[9,8,12,13,14,10,11]]),
   Object.freeze(["GRWWYGYRW","GRWOWYGO.BRWBYBO",[9,13,12,8,9,10,11]]),
   Object.freeze(["GYYWGWRWR","GYYOW.WORGOBBWBR",[9,13,14,15,11,10,14]]),
   Object.freeze(["RGYWGWRWY","GGYORW.OWRYOBWBB",[5,1,0,4,8,9,13]]),
   Object.freeze(["YYWRRGWWG","YYWORRGOWO.BBWBG",[9,13,14,15,11,10,14]]),
   Object.freeze(["WRGWGWRYY","WROGWGO.RYWOBBYB",[6,2,3,7,6,10,14]]),
   Object.freeze(["WRYYWGWRG",".WRGYWOYWRGOBBBO",[1,2,3,7,6,2,3]]),
   Object.freeze(["RGYRWWGWY","RGYO.RWYGWBWBBOO",[5,6,7,11,10,6,7]]),
   Object.freeze(["YWYGRWGRW","WGYOGYWOR.WOBRBB",[8,4,5,1,0,4,5,9,13]]),
   Object.freeze(["WWRYGWGYR","YWWO.GRWGROOBYBB",[0,1,2,6,7,11,10,9,13]]),
   Object.freeze(["GYGWWWYRR","GYOW.RWGWYROBBBO",[8,9,5,6,7,3,2,6,7]]),
   Object.freeze(["WYWGRRWYG","WWROGYROWYBGBBO.",[14,10,6,2,1,5,6,10,11]]),
   Object.freeze(["GWWWYRYRG","YWWO.GWRYRGOBBBO",[5,1,0,4,5,1,2,6,7]]),
   Object.freeze(["WGWGYYRWR","WGWOGW.YBRYOBRBO",[10,9,13,12,8,9,5,6,7]]),
   Object.freeze(["WWRYGGYWR","WWROYGGOB.BORYWB",[13,12,8,9,13,14,10,9,13]]),
   Object.freeze(["GWWRRWGYY","GWRORWOOGY.WBBYB",[11,7,6,2,1,5,6,10,14]]),
   Object.freeze(["WRRWWGYGY","WWROWYROB.GOGYBB",[5,1,2,6,10,9,13,12,8,9,13]]),
   Object.freeze(["WWRRYYGGW","WWRORYWYB.BOGBGO",[8,12,13,14,10,9,13,14,10,6,7]]),
   Object.freeze(["GYRRWGYWW","GYRORW.WBYOGBBWO",[7,11,10,14,13,12,8,9,10,6,7]]),
   Object.freeze(["RWWYGWYRG","YRWOWR.GYGBWBBOO",[7,11,10,9,5,4,0,1,5,6,7]]),
   Object.freeze(["YWRWWGRYG","YWROW.BGYWOGRBBO",[9,8,12,13,14,10,11,7,6,10,11]]),
   Object.freeze(["GGYRRYWWW","GRYOGYWO.WROBBWB",[9,10,6,5,1,0,4,5,9,10,14]]),
   Object.freeze(["WRYWGWYRG","RYOWWWGGY.ROBBBO",[10,6,7,3,2,1,0,4,5,6,7]]),
   Object.freeze(["WWYRYGRGW","WWYO.RYGBROOGBWB",[5,6,7,11,10,14,13,12,8,9,13]]),
   Object.freeze(["GYYWGRWWR","GY.OWWYOBRGRBBWO",[6,10,9,5,6,10,14,13,12,8,9,10,11]]),
   Object.freeze(["YGWRWGWYR","Y.OORGWOWGWBBYRB",[5,9,10,14,15,11,7,3,2,6,5,9,13]]),
   Object.freeze(["YGYWWRGRW","WYWOGYORGR.OBBWB",[6,2,1,5,4,0,1,5,6,7,11,10,14]]),
   Object.freeze(["GRRYGWWYW","GROOYYO.WRGWBBWB",[6,10,9,5,6,10,11,7,3,2,6,10,14]]),
   Object.freeze(["YGYRWRWWG","YGO.RWYWWBORBGBO",[2,6,7,11,10,9,13,14,10,9,5,6,7]]),
   Object.freeze(["WGRRWYWGY","WWGYR.ORWGBOBBOY",[1,2,3,7,6,2,3,7,11,15,14,10,11]]),
   Object.freeze(["WGGWWRRYY","GGORWW.YRWOOBYBB",[7,3,2,1,0,4,5,9,13,14,10,6,7]]),
   Object.freeze(["WRWRGWYGY","WWWOGRGORBOBYBY.",[11,10,6,2,1,5,4,8,12,13,9,10,14]]),
   Object.freeze(["GRWYYRWWG","GWROYRWOBYOBB.WG",[14,15,11,10,6,2,1,5,9,13,12,8,9,10,14]]),
   Object.freeze(["RYWWWGRYG","WRGWYYWOBRBOBOG.",[11,10,14,13,12,8,9,5,4,0,1,5,6,2,3]]),
   Object.freeze(["YGRRGWYWW","YYGOW.ROBRWWBGBO",[4,0,1,2,6,5,9,13,12,8,4,5,9,10,11]]),
   Object.freeze(["WWWYRYGRG","WWOOY.RRGBOWBGYB",[6,7,11,10,14,13,9,5,6,7,3,2,6,10,14]]),
   Object.freeze(["WWRYWGYGR","WROOWG.BYWORBYGB",[5,9,13,14,10,11,7,3,2,1,0,4,8,9,13]]),
   Object.freeze(["YGRYWWRWG","GROWYWYORBWG.BBO",[13,9,5,6,10,11,7,3,2,1,0,4,5,6,7]]),
   Object.freeze(["YWWRGRYWG","YWOGYR.WGROOBWBB",[7,3,2,6,7,11,10,9,8,4,5,6,10,9,13]]),
   Object.freeze(["WGRGYYRWW","GWGR.WWOYOBYRBBO",[8,12,13,9,5,4,0,1,2,3,7,11,10,6,7]]),
   Object.freeze(["RYGGWWWRY","YGGOWRO.RWBYBWBO",[6,5,4,8,9,13,14,10,6,5,1,0,4,5,9,10,11]]),
   Object.freeze(["WWYRGGRYW","RRGOY.WOGWYOBBWB",[4,0,1,5,6,2,1,5,9,8,4,0,1,5,9,10,14]]),
   Object.freeze(["YGWYGRRWW","YYG.GOOWBWROWRBB",[7,6,5,4,0,1,2,3,7,6,10,9,13,12,8,9,13]]),
   Object.freeze(["GWYRWRWGY","GYO.RWBOBRWOGWYB",[2,1,5,9,10,14,15,11,7,6,5,9,13,12,8,9,13]]),
   Object.freeze(["RWGWRGYYW","YWRWR.OGYOGOBBWB",[4,0,1,2,3,7,6,10,14,13,9,8,4,0,1,2,3]]),
   Object.freeze(["YGRWGWWYR","WYGWWOGRYB.OBBRO",[14,13,9,8,4,0,1,2,6,5,1,2,3,7,6,2,3]]),
   Object.freeze(["YGRYWWGRW","YG.OWYORGBWOBWRB",[6,7,3,2,1,5,4,0,1,2,6,10,14,13,9,10,14]]),
   Object.freeze(["WWWGYRGRY","WRW.YOOWGGBOBYRB",[7,6,5,1,2,3,7,6,5,4,8,9,13,14,10,9,13]]),
   Object.freeze(["RWYGWYGRW","WGYYRORW.BWOGBBO",[12,13,9,5,6,7,11,15,14,13,9,5,1,0,4,5,6,2,3]]),
   Object.freeze(["GYWGYRWRW","YOYRGRGWBWOOBW.B",[10,9,13,12,8,9,5,6,2,1,0,4,5,6,7,3,2,6,7]]),
   Object.freeze(["RRYWYGWGW","YWRYRBGG.WOOBWBO",[9,5,6,7,11,10,9,13,14,10,9,5,1,0,4,5,1,2,3]]),
   Object.freeze(["GWRYRGYWW","WR.OGBRWYYOWBBGO",[6,7,11,10,6,5,1,0,4,8,9,10,14,15,11,7,6,10,11]]),
   Object.freeze(["YWWYGRWRG",".GYOWRWOYBBGRWBO",[1,2,6,5,4,0,1,5,4,8,12,13,9,8,12,13,14,10,11]]),
   Object.freeze(["WYWYWRRGG","YWOOWBWOYG.RBRGB",[11,7,3,2,6,10,9,5,1,0,4,8,9,13,12,8,9,10,14]]),
   Object.freeze(["GWYWRRGWY","GWYOWGROB.BBYWOR",[5,6,10,11,15,14,13,12,8,9,13,14,10,11,7,6,10,9,13]]),
   Object.freeze(["GWYGRWRYW","GGWORWY.BROYBWBO",[11,10,6,7,11,15,14,13,12,8,4,0,1,2,6,5,9,10,14]]),
   Object.freeze(["RWYWWYRGG","YOGOR.WWRYOWBBGB",[6,2,1,0,4,5,6,7,11,10,9,5,6,7,3,2,1,5,6,10,14]]),
   Object.freeze(["WRRYGYWGW","WWROYBRWGBOY.BGO",[13,9,5,4,0,1,2,6,7,11,10,14,13,9,8,4,5,9,10,6,7]]),
   Object.freeze(["GYRWYWRWG","WRWOYGO.BBWGRYBO",[6,2,1,5,4,8,9,13,12,8,4,0,1,5,9,13,12,8,9,10,11]]),
   Object.freeze(["WRWWYYRGG","YWWRG.OWRGBOBYBO",[9,13,14,10,9,5,4,0,1,2,3,7,6,10,9,5,4,0,1,2,3]]),
   Object.freeze(["GYRWWWGYR","WWGOYORR.BYOWGBB",[12,13,9,10,6,5,1,2,6,7,3,2,6,5,4,0,1,5,4,8,12]]),
   Object.freeze(["WWRWGYGRY","WWROGBRYBO.OBWGY",[9,13,14,15,11,10,6,5,9,13,12,8,4,5,9,10,6,7,11,10,14]]),
   Object.freeze(["WYGRWYWRG","WG.OYBYOWROBWBRG",[1,0,4,8,9,5,1,0,4,8,12,13,14,10,9,13,14,15,11,10,14]]),
   Object.freeze(["WYRGGYRWW","GWOOYWGRBB.WBYRO",[14,13,9,10,14,13,12,8,9,5,4,0,1,5,6,7,3,2,6,10,11]]),
   Object.freeze(["GWWRWYGRY",".WOOWWYYGBRBRBOG",[4,8,12,13,14,15,11,10,14,13,9,10,11,7,3,2,1,0,4,8,9,10,11]]),
   Object.freeze(["RWWGRGWYY","RGOW.RWWBGOOYBYB",[5,6,7,3,2,6,7,11,10,14,13,12,8,9,5,1,2,6,5,4,8,9,13]]),
   Object.freeze(["WYGYWGRRW","GOWWWRYGYBOOR.BB",[9,5,6,2,1,0,4,8,12,13,14,10,6,2,3,7,6,2,1,5,6,2,3]]),
   Object.freeze(["GWYWYWRGR","GYWOW.BGWOORRBYB",[9,8,12,13,14,10,11,7,6,5,9,13,14,10,11,7,6,2,1,5,9,10,14]]),
   Object.freeze(["RWGGYWWRY","WOYWR.GOWBOGBYRB",[6,2,1,0,4,5,6,7,11,10,14,13,9,10,6,7,3,2,6,7,11,10,14]]),
   Object.freeze(["RWGGYWWRY","GGYOW.RWRBOOBWBY",[6,7,11,10,9,13,14,15,11,10,6,2,1,5,9,8,4,0,1,5,6,10,14]]),
   Object.freeze(["WWGYGRWYR","GYRO.WORBWBOYGWB",[5,1,0,4,5,9,13,14,10,6,7,11,10,6,2,1,5,9,13,12,8,9,13]]),
   Object.freeze(["RYWGYGWRW","YGOYRWOW.WRBBBOG",[9,10,11,15,14,10,11,7,6,2,3,7,6,5,1,0,4,5,1,2,6,10,11]]),
  ]),
  4:Object.freeze([
   Object.freeze(["YGGRGYWRYRWWWYGR","YGGROGYWROYR.WOWGWOBBYRBB",[17,22,23,18,17,16,21]]),
   Object.freeze(["YRYGWYGRWGWRYRWG","YRRYOWY.GOWGGWRYRWGOBBBBO",[2,3,8,7,12,13,14]]),
   Object.freeze(["GWYRRYGRRYGWGWYW","GWYRORYGRORYYGWGWBB.BBOWO",[18,23,22,17,12,13,14]]),
   Object.freeze(["GWYWWWGRRYRRYYGG","GWYWOWRGROW.RROYYYGOBBGBB",[6,5,10,11,16,17,22]]),
   Object.freeze(["RRYGYRGYYGWWWGWR","R.RGOYRYGOYGWYOWGWROBBWBB",[2,7,8,13,12,17,22]]),
   Object.freeze(["RGWWYRYYWYGGRWRG","G.WWORYRYOWYYGGRWRGOBBBBO",[0,5,6,7,12,13,14]]),
   Object.freeze(["YGRWRGRYWGRWYWGY","YGRWORGRYOWGRWO.YWBOBBYGB",[16,17,22,23,18,17,22]]),
   Object.freeze(["RWWWRWGRGYGRGYYY","RWWWORWGROGYRYOGYBGYBB.BO",[17,18,13,12,17,18,19]]),
   Object.freeze(["YWGWGRGYWRYRGYRW","YWGWOGRGYOWRR.RGYBYOBBOBW",[18,17,12,13,14,19,24,23,18,19]]),
   Object.freeze(["RYWRYRGYRWGWWGGY","RYWOOYRGGRRWGYWW.GYOBBBBO",[17,12,7,8,9,4,3,8,13,14]]),
   Object.freeze(["YGYGWRWRWYYWRRGG","YGYGOWRRWOWYWGORYRBOBB.GB",[23,18,13,8,7,12,11,16,17,22]]),
   Object.freeze(["YYRGGWYWGYGWRRRW","YYR.OGWYGOGYWWORRGOBBBRBW",[8,13,12,17,22,23,24,19,18,23]]),
   Object.freeze(["WYRWGYWRYGYRGRGW","WYRWOGYR.OYGWGYGRWBRBBBOO",[7,12,13,14,19,18,17,12,13,14]]),
   Object.freeze(["RGWYWRWGWGYYRYRG","RGWYOWRWGOWYGYOBBRYOR.BGB",[16,15,20,21,16,11,12,13,18,23]]),
   Object.freeze(["GYYGRGGYWYRRRWWW","GYYGORGGYOWYROWRWRBOBB.WB",[23,18,13,14,19,18,13,12,17,22]]),
   Object.freeze(["WGGYWYRGRRYWWGRY","WGYOOW.YGGRRRYWWGRYOBBBBO",[7,8,9,4,3,2,7,12,13,14]]),
   Object.freeze(["YRRGGGRWWYRYWGYW","YRRGOGGRWOWWYRYGYB.OBBOBW",[17,16,15,10,11,12,13,14,19,24,23,18,19]]),
   Object.freeze(["GWGWYRGYWYGRWRRY","YGWWOWRGGOW.RYORYGYOBBRBB",[16,15,10,5,0,1,2,7,8,13,12,17,22]]),
   Object.freeze(["WGGRGYGRYRWWRYWY","WGGROYRGROGR.WOYBWWOBBYYB",[17,22,21,16,11,6,5,10,15,16,17,18,23]]),
   Object.freeze(["RYWGRWRYYWGGRWGY","RYWGORWRYOW.GYGYBBGOWRBBO",[10,15,20,21,16,15,20,21,22,17,18,13,14]]),
   Object.freeze(["GYWYGRYRWRRWYGWG","RGY.OYYWROGRRWOWYGGOBBWBB",[2,7,6,5,0,1,6,5,10,15,16,17,22]]),
   Object.freeze(["YWYWGGRWWRRYGRYG","WGYWOWYGWOGRRROR.YYOBBBGB",[15,10,5,6,1,0,5,6,7,12,13,18,23]]),
   Object.freeze(["GWWWYRGRYWYRGRYG","GWWWOYGR.OYRWOGGRYBRBBYBO",[7,6,11,12,17,22,23,18,19,14,13,18,19]]),
   Object.freeze(["GGWRRYYRGWWYRYGW","GGWRORYYROGWYOORW.BYBBWGB",[12,11,16,17,22,23,18,19,14,13,18,17,22]]),
   Object.freeze(["GWWRGRYRGYWWRYGY","GWWROGYWROGRWGO.BYYYBRBBO",[16,17,18,13,12,7,6,11,16,21,20,15,16,17,18,19]]),
   Object.freeze(["GWGYRYWRWWRGGYRY","GWYO.RWGROWYWOOGYRBGBBYRB",[3,2,7,6,11,12,17,22,23,18,19,14,13,18,17,22]]),
   Object.freeze(["RRGWYGYWGWYYWGRR","RGRGWWYYOOYGYRWWGR.OBBBBO",[13,14,9,8,13,12,7,6,5,10,11,6,1,2,3,4]]),
   Object.freeze(["GGYGWWWRRYRYRGWY","GGYGOWWYWORYRBORBR.OBWYGB",[13,12,7,8,13,12,17,22,23,18,17,22,21,16,17,22]]),
   Object.freeze(["YRGWYGWRWWRRYGGY","GYRWOYWGROWGGRRY.WYOBBBBO",[11,12,17,16,11,6,1,0,5,6,1,2,7,12,13,14]]),
   Object.freeze(["YWWRYGGRGRGWYYRW","WWRROYYGWOGRGBOYYGBWBB.RO",[23,18,19,14,13,8,3,2,1,0,5,6,7,12,17,22]]),
   Object.freeze(["WWYYWWGRGRGRYGYR","W.YOOWWGGYYWRROGGYROBBBRB",[6,11,16,15,10,11,12,7,8,9,4,3,8,13,18,23]]),
   Object.freeze(["YYGWWGYRGWRGWRYR","YYGWOWYRORGGROGWWYBOBRB.B",[18,13,14,9,8,13,14,19,18,13,8,7,6,11,16,21]]),
   Object.freeze(["WRGWRWWRYGYGGYYR",".WGWORRWWOYGOORGYGYYBBBRB",[1,6,7,8,13,14,9,8,13,12,17,18,19,14,13,12,17,18,23]]),
   Object.freeze(["GWRYRGWRYGYRYWGW","GWRYORWR.OYGGGOYBROBBYWBW",[7,6,11,12,17,22,21,16,17,22,23,24,19,18,13,12,17,18,23]]),
   Object.freeze(["WRGWWRGYYGYWYRGR","WRGWOWRGYORYWORGYBB.YBGBO",[18,17,22,23,18,13,14,19,18,13,12,11,10,15,16,11,10,15,20]]),
   Object.freeze(["RYGRGGYGYWWWWYRR","RYGROGGYGOYYWOR.BWBOBWWRB",[16,21,20,15,16,11,12,17,22,23,18,13,14,19,18,13,12,17,22]]),
   Object.freeze(["GRWGYGRGWWRYRYYW","G.WGOGRRGOYBRWYWBYBOWRYBO",[6,5,10,15,20,21,16,11,10,15,20,21,16,17,22,23,18,13,14]]),
   Object.freeze(["RRYYRGRWYGWWWGGY","RRRYYYRGOOGGWWO.WWBOBBYGB",[16,11,10,5,6,7,2,3,4,9,8,13,12,17,22,23,18,17,22]]),
   Object.freeze(["RYWYYGRWWGGYRRWG","RYWYOGRGROY.GWGWRBBYBWBOO",[6,5,10,15,16,21,22,17,16,11,12,7,8,13,14,19,18,13,14]]),
   Object.freeze(["WYRYRRWRYGYGWGGW","RGYRORWWYRWYYOOG.GGOBBBWB",[15,10,5,6,1,0,5,10,11,6,1,2,3,8,9,14,13,18,23]]),
   Object.freeze(["WGRRWRGYYGRYYWWG","WRGROWGORRYGWYYYW.BOBBBOG",[12,7,8,9,14,19,24,23,18,13,12,7,6,1,2,3,8,9,14,13,18,19]]),
   Object.freeze(["WRWYRWYWGRGGRGYY","WRYOORWWWY.GYOGRRGBOBBGYB",[11,16,17,22,23,18,13,12,17,22,23,18,13,8,9,4,3,2,7,8,13,14]]),
   Object.freeze(["WYGRRGYWWGRRWYGY","WWROOGGYW.YRGROWYRGYBBBBO",[4,3,2,7,6,11,10,5,0,1,2,7,12,11,10,5,6,7,12,17,18,19]]),
   Object.freeze(["RYRWYWGYGWYRGRWG","RYROOGY.RWGWYGOWBYWOBBRGB",[12,13,8,9,4,3,8,7,12,17,22,21,16,15,10,5,6,11,16,17,18,23]]),
   Object.freeze(["RGYWGRRYGWWRYYWG","RGYWOGRYOGGWROOY.YBBBBRWW",[17,22,23,24,19,18,13,8,9,14,13,8,7,12,17,22,23,18,13,12,17,22]]),
   Object.freeze(["GWYWWWGRRYYGGRRY","WGYWORWGROGWROYBY.RGBBYBO",[22,21,20,15,10,5,0,1,6,11,12,17,16,11,12,17,18,19,14,13,18,19]]),
   Object.freeze(["WGYGRYGYWGRRWRWY","WGYGOYB.YOGRGROBRRWOWWBYB",[12,17,16,15,10,11,6,5,10,15,20,21,16,11,10,15,20,21,16,17,18,23]]),
   Object.freeze(["RRWYWYGRGYWGWRGY","RRWYOWYYGOWGRRGBBB.OBGYWO",[23,22,17,18,23,22,21,16,15,10,11,12,17,22,21,16,11,6,7,8,13,14]]),
   Object.freeze(["WYGGYRYRWYRGGWWR","YRYGGGWYOO.WYROWWGRRBBBBO",[5,6,1,2,3,4,9,8,13,18,17,16,15,10,11,6,1,0,5,6,11,12,13,18,19]]),
   Object.freeze(["RWYWWGRGYRGRGYWY","WRWOORW.YRGWRGOYGYGYBBBBO",[8,13,18,19,14,9,4,3,2,7,12,11,10,5,0,1,6,11,10,15,16,17,12,13,14]]),
   Object.freeze(["WGGRRRYYWGYRYWWG","R.GOOGWGYRWRRYOWBYWOYBBGB",[6,5,0,1,2,7,12,11,6,7,8,9,4,3,8,13,12,17,18,23,22,21,16,15,20]]),
   Object.freeze(["WYYWRYGGWRWRGRYG","WYYWOYWGGO.GYWRBRBBOBRROG",[11,16,21,22,17,12,11,16,21,20,15,10,11,6,5,10,11,12,13,14,19,24,23,18,19]]),
   Object.freeze(["RGYWYWGGWGRYWRYR","YRGGWWW.YOWGYOORGRBBBBYRO",[8,3,4,9,14,13,18,23,24,19,14,13,12,11,16,15,10,5,0,1,2,7,12,17,22]]),
   Object.freeze(["GWRRWWGGYRYGRYYW","W.GRRGWWYOYRGOYRYBOGBBWBO",[0,5,6,7,8,13,12,7,2,3,4,9,8,13,14,19,18,17,22,23,18,17,12,13,14]]),
   Object.freeze(["YYRWYWGGRWRGYGWR","YYROOYWRWWG.YGGRWBOGBBBRO",[12,7,8,9,4,3,8,13,14,19,18,23,22,17,16,11,10,15,16,11,6,7,8,13,14]]),
   Object.freeze(["WWYRGWWGGYYRRRGY","WWYRO.WWGOGGROOBYBBBYRYRG",[10,11,16,21,20,15,16,17,22,23,24,19,18,13,12,17,22,21,16,17,22,23,18,17,22]]),
   Object.freeze(["RRYWGYRYGGYWWGRW","YGRRY.YOOWGYRWOWGGOBBBRBW",[0,1,2,3,4,9,8,7,6,5,0,1,2,3,4,9,8,7,12,11,16,17,22,23,24,19,18,23]]),
   Object.freeze(["YWWGGRGYRGRRYWYW","YWYGGGGRWORWROOBRBBOBYY.W",[18,17,16,21,20,15,16,11,6,7,8,3,2,7,8,3,4,9,14,13,12,17,22,23,24,19,18,23]]),
   Object.freeze(["YWYYRWRGGWGRGRYW","YWWYOGRR.WGRGOYBWRBOBYGBO",[9,14,13,8,9,14,19,18,13,12,11,16,17,22,21,20,15,10,5,6,1,2,3,8,13,12,17,22]]),
   Object.freeze(["WYWWGGYGRRYRRGYW","WGYOWGWRO.RRGOORGYBYBBYBW",[8,7,6,1,2,7,12,17,22,23,18,19,14,13,8,3,4,9,8,7,12,17,18,19,24,23,18,19]]),
   Object.freeze(["GYGWGWYRRRGYYWWR","YWGWORGYROGBWYOGBBRORY.WB",[17,12,11,6,5,10,15,20,21,16,17,12,13,18,23,22,17,18,13,12,11,6,1,0,5,10,15,20]]),
   Object.freeze(["RYWWGYRGWRGGYWRY","YYWWOGRRGOWYWRGR.BOOBYBGB",[21,22,17,18,23,22,17,16,15,10,11,12,13,18,17,16,15,10,5,6,1,0,5,10,11,12,13,14]]),
   Object.freeze(["WRWRWGYYGRRYYGGW","WWRWOGYRRYYGBOORBGOYBW.GB",[21,16,15,10,11,16,17,22,23,18,19,14,13,12,7,6,5,0,1,2,3,8,9,14,13,18,17,22]]),
   Object.freeze(["GYRYGRWYWRRGGWWY","GRYRYWYOOOWGW.ORBRWGGBBYB",[8,7,6,11,10,15,20,21,16,11,10,5,6,1,2,3,4,9,8,7,12,17,18,19,14,13,18,23]]),
   Object.freeze(["YYWGRYRGRWWGRGWY",".YRGORWYOYRYOBGRWBGGBWBWO",[1,6,7,2,1,6,11,16,21,22,17,18,13,14,9,8,13,12,11,16,17,18,19,14,13,18,23,22,17,18,19]]),
   Object.freeze(["GYYRWYGGGWWRRYRW","W.GROYGWGOYGBWWRYBORBYBRO",[6,5,10,11,16,21,22,17,12,7,6,5,0,1,6,7,2,1,6,11,12,13,14,19,18,23,22,17,18,13,14]]),
   Object.freeze(["WYGYWGGRYRYRWWRG","YGGGOWWROYYRORRBBWYOB.WGB",[16,17,22,21,20,15,16,17,12,7,2,1,0,5,6,7,2,3,8,9,4,3,8,13,18,23,22,17,12,13,14]]),
   Object.freeze(["YRGGGYGRYWYRRWWW","GGWO.RGROGYYYYORWWBOBBWRB",[3,8,9,4,3,8,7,2,1,0,5,10,11,12,7,6,1,0,5,6,11,12,17,18,23,22,17,12,13,18,23]]),
   Object.freeze(["RYGWGYYRWGWGWRRY","YGYWOWRGGORBRYOBWBROGW.YB",[17,16,15,20,21,16,11,10,15,20,21,16,11,10,5,6,7,2,1,0,5,6,7,12,13,8,7,12,17,18,23]]),
   Object.freeze(["RWGYGRGWWYYWRRGY","RWYWOWGYWYRGOOORRYBGBBG.B",[18,19,14,13,12,7,8,9,14,13,8,7,6,11,10,5,6,11,12,13,18,17,12,13,8,3,2,7,12,17,22]]),
   Object.freeze(["WRWWGYYGRYRRGWGY","GWRGORW.WOGYYOYBRYBOBWRGB",[6,11,12,17,16,21,20,15,10,5,0,1,2,7,8,3,2,7,12,17,22,23,18,13,14,19,18,13,12,17,22]]),
   Object.freeze(["WRGWRGYRWWYYGYGR","RGWOOWWGYYRGYRRYGBOOB.BWB",[22,23,18,17,22,23,18,13,14,9,4,3,2,1,0,5,10,11,6,7,8,13,12,17,16,15,10,11,12,13,14]]),
   Object.freeze(["WWGRRYRYGRGGYWWY","RWYWRBYO.OWRGGGWGBYOYRBBO",[7,2,3,4,9,8,7,12,11,10,5,0,1,2,7,12,11,16,21,20,15,10,11,16,21,20,15,16,21,22,17,12,13,14]]),
   Object.freeze(["GWYGRRYRRWYYGWWG","RGWO.WBRGORWYYGRWYOYBGBBO",[3,8,7,12,17,16,11,6,5,0,1,2,7,12,13,14,19,18,17,16,11,6,5,10,15,16,21,20,15,16,17,18,13,14]]),
   Object.freeze(["WGGRYGRYYRWGWWRY","YR.OOGGWRYWYGBOBGRWYBWRBO",[1,6,5,0,1,6,5,10,11,16,17,18,19,14,13,12,7,8,9,4,3,2,1,0,5,6,11,16,21,20,15,16,17,22]]),
   Object.freeze(["WWRWGYWRGYYGRGRY","WR.WOWGRGOBWYOYBYGBORRYGB",[1,0,5,6,11,12,17,22,23,18,13,14,19,18,13,8,7,6,11,12,17,22,21,20,15,10,11,16,21,20,15,16,17,22]]),
   Object.freeze(["YRGYRGWYWRRWGGYW","RYYYWWGOORRGWOOBGGRW.BYBB",[15,16,17,18,19,14,13,8,9,4,3,8,9,14,13,8,7,2,3,4,9,8,7,6,11,10,5,0,1,2,7,12,17,22]]),
   Object.freeze(["YRWWRRYGYRGWGYGW","YRWOORRGWWBYYY.GBBOOWGRGB",[9,4,3,8,7,12,13,14,19,18,17,22,21,20,15,10,11,12,17,22,21,16,15,20,21,16,11,12,17,22,23,18,17,22]]),
   Object.freeze(["WYRRWGYGYWRGGRWY","YWW.YYRGRRWROOOGWGOGBBBYB",[4,9,14,19,18,17,16,11,6,1,2,3,4,9,14,13,12,11,10,5,6,1,0,5,6,7,2,3,8,9,14,13,18,23]]),
   Object.freeze(["WGGYWRWGRRWGRYYY","WRWGGWWOOGRBYOYRBY.GRBYBO",[13,14,9,8,7,2,3,4,9,8,13,14,19,18,17,22,21,16,11,10,15,20,21,16,17,12,7,6,1,2,3,8,13,14]]),
  ]),
 });
 const int=(n,a,b)=>Number.isSafeInteger(n)&&n>=a&&n<=b;
 const sizeOK=n=>SIZES.includes(n);
 const seedOK=n=>int(n,1,0xffffffff);
 function rng(seed){
  let x=seed>>>0;
  return n=>{x^=x<<13;x^=x>>>17;x^=x<<5;return (x>>>0)%n;};
 }
 function shuffle(a,random){
  a=a.slice();for(let i=a.length-1;i>0;i--){const j=random(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;
 }
 // Immutable base rows with additional certified isomorphic rows. The first
 // base rows retain their old numeric IDs; append-only for this bank version.
 function permutations(s){return s.length?[...s].flatMap(c=>permutations(s.replace(c,'')).map(p=>c+p)):['']}
 function relabel(s,from,to){return [...s].map(c=>{const i=from.indexOf(c);return i<0?c:to[i]}).join('')}
 function catalogue(base,variants){
  const rows=[],groups=[],seen=new Set(),cache=new Map(),byShape=new Map();
  const key=row=>row[0]+'|'+row[1];
  // Fold colour/axis-equivalent base seeds into one layout group as well.
  const prepared=base.map(row=>{const all=variants(row),canonical=[key(row),...all.map(key)].sort()[0];if(!byShape.has(canonical)){byShape.set(canonical,groups.length);groups.push([])}return {row,all,g:byShape.get(canonical)}});
  function add(row,g){const id=key(row);if(seen.has(id))return;seen.add(id);groups[g].push(rows.length);rows.push(row)}
  prepared.forEach(v=>add(v.row,v.g));prepared.forEach(v=>v.all.forEach(r=>add(r,v.g)));
  return {rows,groups,cache};
 }
 // One randomised deck per difficulty. A round draws at most one variant
 // of each original layout before reshuffling the original layouts again.
 // Keep the same random seed and cursor in the attempt, including restart.
 function order(cat,seed){
  if(cat.cache.has(seed))return cat.cache.get(seed);
  const random=rng(seed),groups=cat.groups.map(g=>shuffle(g,random)),out=[];
  const max=Math.max(...groups.map(g=>g.length));
  let prior=-1;
  for(let i=0;i<max;i++){
   const next=shuffle(groups.map((g,j)=>g.length>i?j:-1).filter(j=>j>=0),random);
   if(next.length>1&&next[0]===prior)[next[0],next[1]]=[next[1],next[0]];
   for(const j of next){out.push(groups[j][i]);prior=j}
  }
  if(cat.cache.size>=4)cat.cache.delete(cat.cache.keys().next().value);
  cat.cache.set(seed,out);return out;
 }
 function randomSeed(){try{const a=new Uint32Array(1);root.crypto.getRandomValues(a);return a[0]||1}catch{return 1+Math.floor(Math.random()*0xffffffff)}}
 function deckValid(cat,a,index){
  if(a.deckSeed===undefined&&a.deckTurn===undefined&&a.deckVersion===undefined)return true;
  return a.deckVersion===1&&seedOK(a.deckSeed)&&int(a.deckTurn,0,Number.MAX_SAFE_INTEGER)&&order(cat,a.deckSeed)[a.deckTurn%cat.rows.length]===index;
 }
 function nextDraw(cat,previous,index,seed=randomSeed()){
  const keep=previous&&previous.deckSeed!==undefined&&deckValid(cat,previous,index)&&previous.deckTurn<Number.MAX_SAFE_INTEGER;
  const deckSeed=keep?previous.deckSeed:seed,deck=order(cat,deckSeed),deckTurn=keep?previous.deckTurn+1:(index==null?-1:deck.indexOf(index))+1;
  return {index:deck[deckTurn%deck.length],deckVersion:1,deckSeed,deckTurn};
 }
 function fields(a){return a?.deckSeed===undefined?{}:{deckVersion:a.deckVersion,deckSeed:a.deckSeed,deckTurn:a.deckTurn}}
 function later(x,y,oldIndex){if(x.deckSeed===undefined&&y.deckSeed!==undefined)return true;if(x.deckSeed!==undefined||y.deckSeed!==undefined)return x.deckSeed===y.deckSeed&&y.deckTurn>x.deckTurn;return oldIndex(y)>oldIndex(x)}
 root.SliderDeck=Object.freeze({permutations,relabel,catalogue,order,nextDraw,deckValid,fields,later});
 const squareCatalogs={};
 function squareCatalog(n){
  if(squareCatalogs[n])return squareCatalogs[n];
  const w=n+1,perms=permutations(COLOURS),transpose=(s,k)=>Array.from({length:s.length},(_,i)=>s[(i%k)*k+Math.floor(i/k)]).join('');
  // Transposition preserves the top-left target and all distance labels;
  // swap buffer colours to retain the existing blue-row/orange-column convention.
  return squareCatalogs[n]=catalogue(BANK[n],([target,start,path])=>perms.flatMap(p=>{
   const t=relabel(target,COLOURS,p),b=relabel(start,COLOURS,p);
   return [[t,b,path],[transpose(t,n),relabel(transpose(b,w),'BO','OB'),path.map(i=>(i%w)*w+Math.floor(i/w))]];
  }));
 }
 function adjacent(width,index){
  if(!int(width,3,5)||!int(index,0,width*width-1))return [];
  const x=index%width,y=Math.floor(index/width),out=[];
  if(x>0)out.push(index-1);if(x<width-1)out.push(index+1);
  if(y>0)out.push(index-width);if(y<width-1)out.push(index+width);
  return out;
 }
 function slide(board,width,index){
  if(typeof board!=='string'||board.length!==width*width||!int(index,0,board.length-1))return null;
  const gap=board.indexOf(GAP);if(!adjacent(width,gap).includes(index))return null;
  const a=[...board];[a[gap],a[index]]=[a[index],a[gap]];return a.join('');
 }
 function targetAt(board,n){
  const w=n+1;return Array.from({length:n},(_,r)=>board.slice(r*w,r*w+n)).join('');
 }
 function mismatch(board,n,target){
  const actual=targetAt(board,n);return [...target].reduce((sum,c,i)=>sum+(c!==actual[i]),0);
 }
 function won(board,n,target){return targetAt(board,n)===target;}
 function goalFor(n,target){
  return Array.from({length:n},(_,r)=>target.slice(r*n,r*n+n)+BUFFER_COL).join('')+
   BUFFER_ROW.repeat(n)+GAP;
 }
 function generate(n,seed){
  if(!sizeOK(n)||!seedOK(seed))throw TypeError('Invalid slider puzzle');
  const w=n+1,random=rng(seed),settings=SETTINGS[n];
  // Four target colours occur as evenly as possible; two spare colours are
  // reserved for the buffer only. Even the smallest target uses all four.
  const target=shuffle(Array.from({length:n*n},(_,i)=>COLOURS[i%4]),random).join('');
  const goal=goalFor(n,target);
  let best=null;
  for(let attempt=0;attempt<96;attempt++){
   let board=goal,prev=-1,walk=[],seen=new Set([goal]);
   for(let i=0;i<settings.steps;i++){
    const gap=board.indexOf(GAP),choices=adjacent(w,gap).filter(j=>j!==prev);
    const unseen=choices.filter(j=>!seen.has(slide(board,w,j)));
    const options=unseen.length?unseen:choices;
    const j=options[random(options.length)];
    prev=gap;board=slide(board,w,j);seen.add(board);walk.push(j);
   }
   const score=mismatch(board,n,target);
   if(!best||score>best.score)best={board,walk,score};
   if(score>=settings.minMismatch)return {n,width:w,seed,target,goal,start:board,walk};
  }
  // A seed with unusually repetitive walks still gets a reachable, unsolved
  // board. The deterministic two-step escape moves the gap into the target.
  if(best&&best.score>0)return {n,width:w,seed,target,goal,start:best.board,walk:best.walk};
  const walk=[w*w-1-w,w*w-2-w];
  const start=walk.reduce((s,i)=>slide(s,w,i),goal);
  return {n,width:w,seed,target,goal,start,walk};
 }
 // The v1 legacy seed generator remains byte-for-byte in behaviour. Bank
 // attempts are explicitly tagged and cannot collide with existing seeds.
 function bankPuzzle(n,index){
  if(!sizeOK(n)||!int(index,0,squareCatalog(n).rows.length-1))throw TypeError('Invalid bank position');
  const [target,start,solution]=squareCatalog(n).rows[index];
  return {n,width:n+1,seed:index+1,bankVersion:BANK_VERSION,bankIndex:index,target,start,minimum:solution.length,solution:solution.slice()};
 }
 function puzzleFor(a){
  if(a.bankVersion===undefined&&a.bankIndex===undefined)return generate(a.n,a.seed);
  if(a.bankVersion!==BANK_VERSION||a.seed!==a.bankIndex+1)throw TypeError('Invalid bank identity');
  return bankPuzzle(a.n,a.bankIndex);
 }
 function createBank(n,index=0){
  const p=bankPuzzle(n,index);
  return {n,seed:p.seed,bankVersion:BANK_VERSION,bankIndex:index,board:p.start,history:[],moves:0,elapsed:0,finished:false};
 }
 function nextIndex(n,previous){return nextDraw(squareCatalog(n),previous,previous?.bankIndex).index}
 function nextAttempt(n,previous,how,seed){
  if(previous&&how==='restart')return previous.bankVersion===BANK_VERSION?{...createBank(n,previous.bankIndex),...fields(previous)}:create(n,previous.seed);
  const d=nextDraw(squareCatalog(n),previous,previous?.bankIndex,seed);
  return {...createBank(n,d.index),...fields(d)};
 }
 function create(n,seed){
  const p=generate(n,seed);
  return {n,seed,board:p.start,history:[],moves:0,elapsed:0,finished:false};
 }
 function validAttempt(a,n){
  try{
   if(!a||a.n!==n||!sizeOK(n)||!seedOK(a.seed)||typeof a.board!=='string'||
    !Array.isArray(a.history)||a.history.length>100000||!int(a.moves,0,Number.MAX_SAFE_INTEGER)||
    a.moves<a.history.length||(a.moves-a.history.length)%2!==0||!Number.isFinite(a.elapsed)||a.elapsed<0||
    typeof a.finished!=='boolean')return false;
   const p=puzzleFor(a);if(!deckValid(squareCatalog(n),a,a.bankIndex)||a.deckSeed!==undefined&&a.bankVersion!==BANK_VERSION)return false;let board=p.start;
   for(const index of a.history){
    if(won(board,n,p.target))return false; // no moves after completion
    board=slide(board,p.width,index);if(board===null)return false;
   }
   return board===a.board&&a.finished===won(board,n,p.target);
  }catch{return false;}
 }
 function step(a,index,p){
  if(a.finished||a.history.length>=100000||a.moves>=Number.MAX_SAFE_INTEGER)return null;
  const board=slide(a.board,p.width,index);if(board===null)return null;
  return {...a,board,history:[...a.history,index],moves:a.moves+1,finished:won(board,a.n,p.target)};
 }
 function undo(a,p){
  if(a.finished||!a.history.length)return null;
  const history=a.history.slice(0,-1);
  const priorGap=history.at(-1)??p.start.indexOf(GAP);
  const board=slide(a.board,p.width,priorGap);
  if(board===null)return null;
  // The move comes back, too (Stewart). Moves an earlier version charged for undoing stay as they were.
  return {...a,board,history,moves:a.moves-1,finished:won(board,a.n,p.target)};
 }
 // Independent slots preserve progress when switching sizes. Discard only
 // malformed slots, not other saved attempts, and report them to the UI.
 function restore(raw){
  const data={version:VERSION,active:null,attempts:{}},invalid=[];
  if(raw==null)return {data,invalid};
  if(!raw||raw.version!==VERSION||!raw.attempts||typeof raw.attempts!=='object'||Array.isArray(raw.attempts))return {data,invalid:['all']};
  for(const n of SIZES){
   if(Object.hasOwn(raw.attempts,n)){
    if(validAttempt(raw.attempts[n],n))data.attempts[n]=JSON.parse(JSON.stringify(raw.attempts[n]));
    else invalid.push(n);
   }
  }
  if(sizeOK(raw.active)&&data.attempts[raw.active])data.active=raw.active;
  else if(raw.active!==null&&raw.active!==undefined&&!invalid.length)invalid.push('active');
  return {data,invalid};
 }
 root.CubeSliderCore=Object.freeze({VERSION,SIZES:Object.freeze(SIZES),SETTINGS,GAP,adjacent,slide,targetAt,mismatch,won,goalFor,generate,create,bankPuzzle,puzzleFor,createBank,nextAttempt,nextIndex,bankSize:n=>sizeOK(n)?squareCatalog(n).rows.length:0,validAttempt,step,undo,restore});
})(globalThis);

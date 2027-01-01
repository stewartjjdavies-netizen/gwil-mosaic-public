// 2×2 Chameleon: frozen legal targets, exact depths four, five and six.
(function(root){'use strict';const levels=[
 [
  {
   "route": "R U R2 U'",
   "cube": "BBUFRUBUFDFLDUDFDLLLRRRB"
  },
  {
   "route": "F2 R' F' U'",
   "cube": "BLURUDULLBFFRRDFDBLDFRUB"
  },
  {
   "route": "U' R' U2 R'",
   "cube": "RDBLBRBFDUFUDRDUFRLLFULB"
  },
  {
   "route": "U2 F2 R F",
   "cube": "UFLRDLBLBFDURRDFRULBDFUB"
  },
  {
   "route": "U2 F2 R' F'",
   "cube": "UBLLFRURUDFBRLDBRFLDDFUB"
  },
  {
   "route": "U F U F'",
   "cube": "LULUBLRRBRUFRDDDFULFFDBB"
  },
  {
   "route": "F U2 R U",
   "cube": "ULFBUFRDULFDRBDFBRLDURLB"
  },
  {
   "route": "F' U2 F' U",
   "cube": "LRDRFFLRLUBFRUDDBFLUDUBB"
  },
  {
   "route": "F U2 R U2",
   "cube": "FUBLURRDUFFDRBDFULLDBRLB"
  },
  {
   "route": "U' R2 F2 R'",
   "cube": "ULUFRFLBRDBDDFDLBFLRURUB"
  },
  {
   "route": "R U R' F2",
   "cube": "UURDLRDRFFURLFDDFULBBLBB"
  },
  {
   "route": "F R' U' R'",
   "cube": "BRURUUFULBFLRDDLDBLDFRFB"
  },
  {
   "route": "U' R U2 F2",
   "cube": "FUBDLBFFDFRUULDRRRLBLDUB"
  },
  {
   "route": "U' R F R",
   "cube": "ULLDFUFFFRDRRUDUBDLBBRLB"
  },
  {
   "route": "F2 U2 R' F2",
   "cube": "DBBURRRLUFDBFUDFLLLRDFUB"
  },
  {
   "route": "F R U2 R",
   "cube": "FBFDRLRDLBFBRUDFUULDURLB"
  },
  {
   "route": "U' F' R' F",
   "cube": "UBUUFRRDLLRUDFDFBBLFDRLB"
  },
  {
   "route": "F U' F U",
   "cube": "DUBLURLRUFFDUFDDFLLRBRBB"
  },
  {
   "route": "U' R F' U",
   "cube": "RURLURDFBFLFBLDRDDLUBFUB"
  },
  {
   "route": "U R' U2 R2",
   "cube": "LRBFRBFFDDFRDUDUBRLLUULB"
  },
  {
   "route": "R U' F2 R'",
   "cube": "FUBRDRLBDFLDUFDLURLFBRUB"
  },
  {
   "route": "R F2 R F'",
   "cube": "UFLRULFRUBDDRRDULFLBDBFB"
  },
  {
   "route": "R U' F' R",
   "cube": "FDFFDBRDLLLBBUDRUULURRFB"
  },
  {
   "route": "F U R F'",
   "cube": "LRURBBRBRDUFFDDLFFLLUDUB"
  },
  {
   "route": "F' R2 F U",
   "cube": "UUULFBDDRDBBRRDRFFLULLFB"
  },
  {
   "route": "F' R2 U R2",
   "cube": "RUDRDRBFRFFLLUDLFBLUBUDB"
  },
  {
   "route": "U F U' R",
   "cube": "UDURUFRRFBFDRBDULLLDLBFB"
  },
  {
   "route": "U' R2 F R2",
   "cube": "URLUFDRUFLRFFDDBBDLUBRLB"
  },
  {
   "route": "R' U F2 R'",
   "cube": "UDFLBRLUUURDBFDRFRLDFLBB"
  },
  {
   "route": "U' R2 F' R'",
   "cube": "ULRFRFUDBDLFBRDFBDLUURLB"
  },
  {
   "route": "U F2 R U2",
   "cube": "RDFUFRRBDLRDUBDLFLLBFUUB"
  },
  {
   "route": "R U' R F2",
   "cube": "FLUDLFBDBFBLDUDRURLRURFB"
  },
  {
   "route": "R2 U R F",
   "cube": "URLBDFBBFRUURRDLFDLFDLUB"
  },
  {
   "route": "U2 F' U2 F",
   "cube": "RLULUUURBFFFDRDDDRLLBFBB"
  },
  {
   "route": "U2 F2 U F2",
   "cube": "DUUULFFRBBLLUDDDFRLFRRBB"
  },
  {
   "route": "F2 R2 U F",
   "cube": "DURBDBULFRBLRFDDFULULRFB"
  },
  {
   "route": "R U F2 R",
   "cube": "UFBRDLRBDFRBFUDLFRLUDLUB"
  },
  {
   "route": "R2 F2 U R2",
   "cube": "UUDURLBFLFBLDUDDBFLRFRRB"
  },
  {
   "route": "R2 F' R F'",
   "cube": "UBDRFULRLUBFDUDFLFLRRBDB"
  },
  {
   "route": "F R U R",
   "cube": "LUFDRLRBUBFBRUDLFRLDFDUB"
  },
  {
   "route": "R2 U2 R2 F2",
   "cube": "DUUDLRRLFFFFUDDURLLRBBBB"
  },
  {
   "route": "R' F2 U' R'",
   "cube": "BDULFRULLDUFBRDFDBLRFRUB"
  },
  {
   "route": "F U' F2 R'",
   "cube": "UBRUFRDBFLDRLFDLBULFDRUB"
  },
  {
   "route": "F' R U2 F2",
   "cube": "FRBLUUDRDFBRUFDBDRLLFLUB"
  },
  {
   "route": "U F R2 U2",
   "cube": "DLBUFDBURLFLRUDFRULDFBRB"
  },
  {
   "route": "R F' R2 U",
   "cube": "RUBLFBRBRDFULFDRDULULFDB"
  },
  {
   "route": "U' F2 U2 F'",
   "cube": "DDBBURURRLRLFFDDLULUFFBB"
  },
  {
   "route": "F U' F2 U'",
   "cube": "LRURFFBRBUDLLUDDURLFDFBB"
  },
  {
   "route": "R' F2 U R2",
   "cube": "FUDFRLBDLDULBUDBUFLRFRRB"
  },
  {
   "route": "F' R' U2 F'",
   "cube": "BRLDFULDBRDFRUDFRULBFULB"
  },
  {
   "route": "U' R2 U F2",
   "cube": "UUUDLRBFRFRRDDDULFLFBBLB"
  },
  {
   "route": "U' F' U2 R'",
   "cube": "RBULURBDRFLUBRDFDFLUDFLB"
  },
  {
   "route": "F R2 F2 U2",
   "cube": "RURULRDUFBBFDLDLDULRBFFB"
  },
  {
   "route": "R F U2 R2",
   "cube": "LRFBRFDLUUDFRLDUURLBDFBB"
  },
  {
   "route": "R' F' R2 U'",
   "cube": "LFURUDRFLBFDLBDRFBLURDUB"
  },
  {
   "route": "U F' R' U'",
   "cube": "BLUBRUDDFURRFFDFDLLUBRLB"
  },
  {
   "route": "U F U R'",
   "cube": "LBFFLRLUUUFURBDRFRLDDDBB"
  },
  {
   "route": "U2 R' U R'",
   "cube": "UDFRFRDLLUFBDRDUBULLFRBB"
  },
  {
   "route": "R2 F2 R U",
   "cube": "UUFFDBRRLLBUDFDFBULRLRDB"
  },
  {
   "route": "U2 R U2 F'",
   "cube": "FURRBRDLFDUFLLDFRULBBDUB"
  },
  {
   "route": "U F R F2",
   "cube": "URBRDUDBDFBFRLDLFRLUFLUB"
  },
  {
   "route": "U2 R2 U F'",
   "cube": "UUFLUFDLRFRFBLDUBDLDRRBB"
  },
  {
   "route": "F' U2 R F2",
   "cube": "RBBLULRUDFLBFUDFDRLDUFRB"
  },
  {
   "route": "U' F' R U",
   "cube": "FUFFRRRFDDLDBBDRLLLUBUUB"
  },
  {
   "route": "U' R' U' F",
   "cube": "BRLRUUURFBUBFLDFDDLLFRDB"
  },
  {
   "route": "R' U2 R' F'",
   "cube": "BDLLBRDRUUDFRLDURFLBFUFB"
  },
  {
   "route": "F2 U' R U'",
   "cube": "RFUULURFBBFDUBDLDRLRLFDB"
  },
  {
   "route": "F' U2 F R'",
   "cube": "RBUFURUUFRFRDBDBDLLLDFLB"
  },
  {
   "route": "R' U R U'",
   "cube": "RUUBRFRBFUFFDDDLBLLLRDUB"
  },
  {
   "route": "U2 F' U F'",
   "cube": "LUFDLFRRLFDBFUDDBULRRUBB"
  },
  {
   "route": "F' R U' R",
   "cube": "FUUDRFRLLBFBLUDDRBLURDFB"
  },
  {
   "route": "F U' F2 R2",
   "cube": "UURDRBFDFBDULLDRBULFLRFB"
  },
  {
   "route": "U R U' F'",
   "cube": "RFRRBDDBFDFFLLDLUULURBUB"
  },
  {
   "route": "F R U' R'",
   "cube": "FUUURRFRLFFLRDDDLBLDBUBB"
  },
  {
   "route": "R F U2 F",
   "cube": "LLBRFDURDUDBFLDBURLRFFUB"
  },
  {
   "route": "F R F' R2",
   "cube": "UDUBRRUBRUFLDFDRLFLLFBDB"
  },
  {
   "route": "U2 R' U' R2",
   "cube": "BBUFRLUBRDFLDFDUDFLLURRB"
  },
  {
   "route": "F2 R2 U R",
   "cube": "DLDBRFLBRUFDUFDLFBLRURUB"
  },
  {
   "route": "U2 F U F'",
   "cube": "LUFULFRRLBUFBDDDFULRRDBB"
  },
  {
   "route": "R2 F R2 F",
   "cube": "URUDLDUUBFFFRRDLLRLDBBFB"
  },
  {
   "route": "F2 R' F U2",
   "cube": "RRBULUBLDBDULRDFDRLFFFUB"
  },
  {
   "route": "U F' U R'",
   "cube": "BBRFLRLDDURUFBDFRFLUDULB"
  },
  {
   "route": "F' U2 R U'",
   "cube": "BFRUBLRUDRFDLBDFUFLUDLRB"
  },
  {
   "route": "R2 U F' U2",
   "cube": "RFUUFDDRLLRFBLDUUBLDRBFB"
  },
  {
   "route": "F2 U' R F",
   "cube": "URRBUFFFFLDURLDLBULBDRDB"
  },
  {
   "route": "U R2 U' R2",
   "cube": "DUUUBBBRFRFRDDDUFLLLLRFB"
  },
  {
   "route": "F' U F' U'",
   "cube": "UDRBRFLRFUDFFUDDLULRLBBB"
  },
  {
   "route": "F2 U R U2",
   "cube": "FDRDFFRBURFDUBDLLBLRLUUB"
  },
  {
   "route": "F' R' U2 F2",
   "cube": "BRFLUURDRFBDUBDFRDLLFULB"
  },
  {
   "route": "U F U2 R'",
   "cube": "FBUFDRFULLFURLDRUBLDDRBB"
  },
  {
   "route": "F U' F2 U2",
   "cube": "RRLUBUBRURDLLUDDDFLFFFBB"
  },
  {
   "route": "U2 R F' U'",
   "cube": "BRURDDDLRFBFRLDFUFLUBLUB"
  },
  {
   "route": "U' R F U2",
   "cube": "BLLUBDFFURDDRRDRUFLBFLUB"
  },
  {
   "route": "F R2 U2 R2",
   "cube": "DURLURDLFFFFRLDURULDBBBB"
  },
  {
   "route": "R U' R F",
   "cube": "FLLBUFDDFLBBRRDRUDLUURFB"
  },
  {
   "route": "U2 R F R'",
   "cube": "UULULLUFFBDRRBDDRDLBFFRB"
  }
 ],
 [
  {
   "route": "U2 R' F2 U2 R2",
   "cube": "DUBFRRLRDDUUFBDULRLLBFFB"
  },
  {
   "route": "R' U' R F2 R'",
   "cube": "BBDUFULBFLFDUFDLDRLRRRUB"
  },
  {
   "route": "F' R F' R' F",
   "cube": "UURFDRRLFLRFBDDFLULDBBUB"
  },
  {
   "route": "U2 F2 U R2 F'",
   "cube": "DURFURUFBRLBFLDUFDLDBRLB"
  },
  {
   "route": "R F' R' F' U2",
   "cube": "BRUULULDBBDFFUDFDRLRFRLB"
  },
  {
   "route": "U2 F' U' R2 F",
   "cube": "ULUFUDDBBRDBFRDLFRLRFLUB"
  },
  {
   "route": "R' F2 R' U2 R2",
   "cube": "DFDFLLRLFUUUBFDURRLRDBBB"
  },
  {
   "route": "U2 R2 F' U F2",
   "cube": "RULRUFFLFBRUDLDUBDLFRDBB"
  },
  {
   "route": "F2 R F' R2 U'",
   "cube": "RBULUULBLFFDRFDRFBLDRUDB"
  },
  {
   "route": "R F R U' R2",
   "cube": "FUUURRRFLFDFRDDLLBLBBUDB"
  },
  {
   "route": "R F' R U' R'",
   "cube": "DFUDLRDRLFFRLFDBRBLUUBUB"
  },
  {
   "route": "R F U2 R' F2",
   "cube": "LUBRBRRFUDLUFFDDULLDBFRB"
  },
  {
   "route": "R F2 U F2 R",
   "cube": "BDULFRRBFDRBFUDLDLLUFRUB"
  },
  {
   "route": "R' U R2 F U'",
   "cube": "FUULFRFDFDLDBRDBULLUBRRB"
  },
  {
   "route": "F2 U R' U' R2",
   "cube": "BRDFLBULFUFBULDDDRLRURFB"
  },
  {
   "route": "U R' U' F2 U'",
   "cube": "LDBRUFLRDBFFUUDFBRLRLUDB"
  },
  {
   "route": "F2 U R F' U'",
   "cube": "RRDLUDUBFFLFFRDLURLDBBUB"
  },
  {
   "route": "R2 U R2 U2 R'",
   "cube": "URURBFFBBDFUDLDLRRLLDFUB"
  },
  {
   "route": "U2 R F' U2 R2",
   "cube": "RLBFLDFRUUBDRRDUBLLUFDFB"
  },
  {
   "route": "R F2 U F R'",
   "cube": "BURLBRDFDUFFLLDRDFLUBRUB"
  },
  {
   "route": "U' R2 F U2 F'",
   "cube": "BLBDRDFFRBFRRUDUUULDFLLB"
  },
  {
   "route": "U R' U2 F U2",
   "cube": "RLULBDURRUULBFDFBFLRFDDB"
  },
  {
   "route": "R2 F U F' U2",
   "cube": "DFULFDRRLDUBFUDURBLLRBFB"
  },
  {
   "route": "U' F U2 F U",
   "cube": "DBFLFLURUDLRUBDDFRLFURBB"
  },
  {
   "route": "U2 F' R2 F U'",
   "cube": "LUUUBBDDRRFBLRDRFFLULDFB"
  },
  {
   "route": "R' U F' R' F2",
   "cube": "UDUUBRBDRRURLDDFFFLBFLLB"
  },
  {
   "route": "R' F' U F U2",
   "cube": "UUURULBRLBFRDDDFRBLLFFDB"
  },
  {
   "route": "F' R2 F2 U2 R'",
   "cube": "LFLBRDLUFUBUDBDFUDLRRFRB"
  },
  {
   "route": "U2 F' U R U",
   "cube": "RLFLUURFDFBDRBDRDLLUBFUB"
  },
  {
   "route": "F U' F R F2",
   "cube": "ULBURURFDFFFDDDUBRLLBRLB"
  },
  {
   "route": "U2 R F2 R U'",
   "cube": "FBUBDULLRRDFFUDUDFLRRLBB"
  },
  {
   "route": "R2 F2 U' F' R2",
   "cube": "DRBURDFURFLLBDDLFULUBRFB"
  },
  {
   "route": "U R' F' U R'",
   "cube": "BDBFLRDDRURBFRDFUULUFLLB"
  },
  {
   "route": "F' R2 F' R2 F'",
   "cube": "UUDDLLUUFFBFDRDRLRLRFBBB"
  },
  {
   "route": "R2 F' U R2 F",
   "cube": "RLUBRDUFFULFBRDDBLLUFDRB"
  },
  {
   "route": "F' R2 U R U'",
   "cube": "DBRDRUDBFBFRLFDLLULURFUB"
  },
  {
   "route": "F U2 F2 U F2",
   "cube": "RLUULFFRBBDDLRDDFRLFUUBB"
  },
  {
   "route": "R2 F2 U R' U'",
   "cube": "FLUDLUFLBFBDDRDFURLRBRUB"
  },
  {
   "route": "R U R2 F' U",
   "cube": "RUBBDLDUURRFDLDFULLFFBRB"
  },
  {
   "route": "R2 F R2 U2 F2",
   "cube": "ULDRUDDUFBBBURDLRRLLFFFB"
  },
  {
   "route": "U' F U2 R' U'",
   "cube": "BFBURLBUUFFURRDLDLLDDRFB"
  },
  {
   "route": "R U R2 U2 R",
   "cube": "BLBLBFUDDUFFDRDRRRLLUUFB"
  },
  {
   "route": "F U2 F' R2 U2",
   "cube": "DLDLUUDRFFBFRLDURRLUBBFB"
  },
  {
   "route": "R2 U' R F2 R",
   "cube": "DFFLBLBFUUURBDDUFRLRDRLB"
  },
  {
   "route": "R' F2 U' R2 F",
   "cube": "BURBULFUULLDFRDFDBLDFRRB"
  },
  {
   "route": "U2 F' U2 F U'",
   "cube": "LLRUBFURDRFFDRDDBFLLUUBB"
  },
  {
   "route": "U R U2 F2 R'",
   "cube": "FUBRFBLBDULDUFDURRLFLDRB"
  },
  {
   "route": "U' F' U' F2 U'",
   "cube": "RBULFLRRRDUBFUDDDFLLUFBB"
  },
  {
   "route": "F' R2 U R2 F",
   "cube": "RUUBDRRFFRLFBDDLFLLUBUDB"
  },
  {
   "route": "R F U F2 R'",
   "cube": "LURLBRBFDURRFDDUFFLUBDLB"
  },
  {
   "route": "U R' F U' F2",
   "cube": "BFBBRRLRUUDFLUDFDLLFURDB"
  },
  {
   "route": "R2 U' F2 U F",
   "cube": "UDFFDRDRLLLBBRDUBULUFRFB"
  },
  {
   "route": "F' U2 F' U2 F",
   "cube": "DLUURURRBFFFLDDDLRLUBFBB"
  },
  {
   "route": "U2 R' U R2 F",
   "cube": "UBLUFLFDFLRDFRDBBDLUURRB"
  },
  {
   "route": "R2 F' R' U F",
   "cube": "RUUDFBFDFRRRUUDFBLLBLDLB"
  },
  {
   "route": "U' F2 R' U2 R2",
   "cube": "RFBLBLRBDULFUDDUFRLFDURB"
  },
  {
   "route": "U2 F R' U' F",
   "cube": "BFDFUULUFRRDUFDBDRLBLRLB"
  },
  {
   "route": "F' R' F' U2 R'",
   "cube": "DLBUBDLLDRFUUBDFFRLRFRUB"
  },
  {
   "route": "F U2 R U R'",
   "cube": "ULFUFDURULFBRLDDBRLDFRBB"
  },
  {
   "route": "U R U R2 F",
   "cube": "UBLDFRLUFRFULBDRRDLUDFBB"
  },
  {
   "route": "R F2 R' U R2",
   "cube": "BFUFLLBBRUDLFUDUDFLRDRRB"
  },
  {
   "route": "F' R2 U2 F U'",
   "cube": "RDDUFFUDRLBBRLDRFBLULUFB"
  },
  {
   "route": "R2 U2 R' F' R'",
   "cube": "DULURRBDUFFLRUDFRFLDBBLB"
  },
  {
   "route": "F' R F U R",
   "cube": "UDULFRRBRDDBRUDLFFLBFLUB"
  },
  {
   "route": "F U' R' U R2",
   "cube": "UDUFUFRDFRFBRUDBLLLDLBRB"
  },
  {
   "route": "F' R' U2 R2 F",
   "cube": "BFURBDFLFDFLUDDURLLRRUBB"
  },
  {
   "route": "U F2 R F' U",
   "cube": "FURFDLUBBLFRRBDLUDLDFRUB"
  },
  {
   "route": "F R2 F' U' R'",
   "cube": "RFUUBUBRLRFRDDDFFBLLLUDB"
  },
  {
   "route": "U R U' F' U",
   "cube": "RRRFRBDBBDFFLLDLFDLUUUUB"
  },
  {
   "route": "U' R2 U F R",
   "cube": "URLRDDFRFFRUFLDBLDLUBBUB"
  },
  {
   "route": "F' R F U F'",
   "cube": "UURFDBRRDLRDFBDBFFLULLUB"
  },
  {
   "route": "F U2 R2 U R2",
   "cube": "ULDULDFFRBFURLDRBBLDFRUB"
  },
  {
   "route": "F' U2 R2 U' R2",
   "cube": "LRRULUBBDBFRLDDUFFLUFDRB"
  },
  {
   "route": "R U2 F2 R2 F'",
   "cube": "FFRLURULUFDBRLDDRBLBUDFB"
  },
  {
   "route": "U F' U2 R' U'",
   "cube": "BRRULBFDDBRUFLDFDFLUURLB"
  },
  {
   "route": "F' R' U F R2",
   "cube": "RDUFDBBBFLRLDUDUFLLFRURB"
  },
  {
   "route": "U2 R' U R' F",
   "cube": "UDLUFRRLFLBUDFDUBDLRFRBB"
  },
  {
   "route": "U' F2 U2 R2 U",
   "cube": "UDDULFRBRBLFUDDURBLFLFRB"
  },
  {
   "route": "R U F R' F'",
   "cube": "UUBFRRRFUDFDDBDRFLLLBLUB"
  },
  {
   "route": "U R' F U' R",
   "cube": "BDUULFRRFBUFBDDUDLLRLRFB"
  },
  {
   "route": "F' U F U R'",
   "cube": "UBFFURLURRFUDBDRFDLLDLBB"
  },
  {
   "route": "R2 U' R2 F' U2",
   "cube": "BRUDFUDFBRLFBLDUDRLUFRLB"
  },
  {
   "route": "F2 R U2 R' U2",
   "cube": "FFUFLLLRBUFUUBDDRRLRDDBB"
  },
  {
   "route": "F2 R U' F' R2",
   "cube": "FRFBRUUBRULLBFDRDDLUFLDB"
  },
  {
   "route": "R2 F2 R U2 F",
   "cube": "FURLFRURBDUBRLDFLDLFBUDB"
  },
  {
   "route": "F' R2 F U2 R2",
   "cube": "URLRDDLLFFBFRUDURDLUBFBB"
  },
  {
   "route": "R' U2 F' U F2",
   "cube": "LBLRBUURFDLFURDFBDLFRUDB"
  },
  {
   "route": "R' U' R' F' U'",
   "cube": "DFBUBUDRDRLFBLDUFRLULRFB"
  },
  {
   "route": "U2 F' U' R' F2",
   "cube": "UBURURFDLBRRDUDFFBLFDLLB"
  },
  {
   "route": "U2 F2 U' R' F'",
   "cube": "UBFFRRURDDRBFLDBFLLUDLUB"
  },
  {
   "route": "R' F R' F R2",
   "cube": "URFUBDRLURLFUDDDLRLFBBFB"
  },
  {
   "route": "U F' U2 R U2",
   "cube": "FULRDBRUUFRDFBDRDFLULLBB"
  },
  {
   "route": "U R U' R F'",
   "cube": "RFRBURDDBLFFLLDRUDLUUBFB"
  },
  {
   "route": "F R U' F2 R",
   "cube": "FFBLBDRRDUDBLUDULRLFRUFB"
  },
  {
   "route": "F' U2 R F' R",
   "cube": "RDDFLBULLUBFRRDUDFLURFBB"
  },
  {
   "route": "U2 R F2 U' F'",
   "cube": "BDDRUFFLRBRDFRDFUBLULLUB"
  }
 ],
 [
  {
   "route": "R' F R' U R F'",
   "cube": "LRUBRFRBFURUBFDLFLLDDDUB"
  },
  {
   "route": "F' R2 F' U F' R'",
   "cube": "RFFLBDUUDUULBFDFBLLRRDRB"
  },
  {
   "route": "R2 F U F U R'",
   "cube": "UFFFDRLDLLBUDBDRBULRURFB"
  },
  {
   "route": "U F2 R' F2 U R'",
   "cube": "FUUFLFDRBUUBLRDFDRLBRLDB"
  },
  {
   "route": "R2 F' R' F2 U' F",
   "cube": "FLRBUFBDDLBUDRDFUFLRURLB"
  },
  {
   "route": "U' F' R U' R2 F'",
   "cube": "FBFLFRBLUDBLRUDFRRLUDDUB"
  },
  {
   "route": "F' R U F' U' R",
   "cube": "UFRFLDRDFUDBLUDBLULFRBRB"
  },
  {
   "route": "R' F2 U F R2 F2",
   "cube": "FDULUBBDLFDUFRDFUBLRRRLB"
  },
  {
   "route": "R' F' U' F U F2",
   "cube": "UBUDLRLRBFUURBDFFRLFDLDB"
  },
  {
   "route": "F U2 R U F' U2",
   "cube": "RULUBBRDURUFRDDFBFLFLDLB"
  },
  {
   "route": "U2 F R2 F' U R",
   "cube": "RULFRBUFUDFRDBDRBFLLLDUB"
  },
  {
   "route": "U2 R2 U' R2 F U2",
   "cube": "FLUDFDUBFRRBBLDUULLDFRRB"
  },
  {
   "route": "F2 R2 F' R' F' R2",
   "cube": "UDLFURLBURBDDFDULFLRFBRB"
  },
  {
   "route": "U2 R' U R F' R2",
   "cube": "ULLRFDDDBULBURDRBULFFRFB"
  },
  {
   "route": "R2 U F2 R F' U'",
   "cube": "FRUBDUDBFRBRRFDLDLLUFLUB"
  },
  {
   "route": "R' U2 R' F' U R",
   "cube": "LRLFDFRUBLDURFDRUULBDFBB"
  },
  {
   "route": "F' R F' R2 U R",
   "cube": "DLBRDFBBRFFRUDDLLULRUFUB"
  },
  {
   "route": "R2 U' F R2 F' R'",
   "cube": "DLRLUUDRFFFBDRDBFULLBRUB"
  },
  {
   "route": "U R' F2 R' F' U'",
   "cube": "DLURBDLFFDUUBBDRFLLRFRUB"
  },
  {
   "route": "R' U' R F2 R F'",
   "cube": "BFBUBLUFURFFRRDUDLLDDRLB"
  },
  {
   "route": "R U2 F R U F",
   "cube": "LFBLBDULDUBFRRDFFRLURDUB"
  },
  {
   "route": "R F2 R' F2 R2 F",
   "cube": "UBRLFRFRFDBURLDFLULUDBDB"
  },
  {
   "route": "R' U' R' U2 R F'",
   "cube": "RRFRFDDBLUFFRLDLUULDBBUB"
  },
  {
   "route": "F U2 R U2 R2 U",
   "cube": "BFFBDRRUDRFBRUDLULLDULFB"
  },
  {
   "route": "R U2 R' U' F2 U'",
   "cube": "FDUBUFDRBLRRFFDDLRLULUBB"
  },
  {
   "route": "R2 U2 R F2 R' F2",
   "cube": "DUFBRLRRDUBUUFDFRLLLFBDB"
  },
  {
   "route": "F U F' R' U2 F2",
   "cube": "LBFFLURRUUDDLBDFBRLFRUDB"
  },
  {
   "route": "R F2 U F2 U' R2",
   "cube": "UDBBRFDFDURRFFDULRLULBLB"
  },
  {
   "route": "R2 F2 R' U2 R2 F'",
   "cube": "FFLRULDLUBUBRRDURFLFDDBB"
  },
  {
   "route": "F2 R2 U' F' U2 R'",
   "cube": "RFDRDLFURFLUBLDFUBLUDBRB"
  },
  {
   "route": "F R U R2 F' U'",
   "cube": "BBLRULRLFBUFRDDFDDLFURUB"
  },
  {
   "route": "F' R U2 F U' R2",
   "cube": "RLFBRURFDUDFRDDUFLLBBULB"
  },
  {
   "route": "U2 R U2 R' F U'",
   "cube": "ULFLFUBRRDUURRDDFDLFBLBB"
  },
  {
   "route": "R' F2 U' R2 F' R2",
   "cube": "BRRFUBLDDRLFBUDFDFLUURLB"
  },
  {
   "route": "R' F2 U2 R2 F' U'",
   "cube": "URDRDUBLLFDURRDUFFLBFLBB"
  },
  {
   "route": "R2 U' F2 R F' R2",
   "cube": "DFBRBULFUDBDRFDRFLLULRUB"
  },
  {
   "route": "F2 U' F R F R'",
   "cube": "UDUBUFRRFLDURFDFBLLBLRDB"
  },
  {
   "route": "R' F' U' F' U' F",
   "cube": "RDURBFURLDFRLBDFFBLULUDB"
  },
  {
   "route": "R' F2 U F R' F2",
   "cube": "FDLLURBBFFUULRDRUDLBFRDB"
  },
  {
   "route": "U R U2 F' R F2",
   "cube": "FDUBRBUFLULLFFDRRBLDRDUB"
  },
  {
   "route": "F U2 F R' U2 F",
   "cube": "FDRRBRLUFDRFUUDBDULBFLLB"
  },
  {
   "route": "U2 R U' R2 U2 F2",
   "cube": "FUFDLFRBRFLDBBDULDLURURB"
  },
  {
   "route": "F R U F2 U F'",
   "cube": "BLLRFDFRBUDUFLDBDULRFRUB"
  },
  {
   "route": "F2 U2 R' F' U' R",
   "cube": "BFDFUDLULRBFRUDBDFLURRLB"
  },
  {
   "route": "U2 F2 U R' U' R'",
   "cube": "BUDFURLFFRBDUFDUDRLLBRLB"
  },
  {
   "route": "R2 U2 R' U' F2 R2",
   "cube": "FDBBRBULUURLDFDDULLFRRFB"
  },
  {
   "route": "F U2 R F R U2",
   "cube": "RDBLURDLRFDFRLDUFULBFUBB"
  },
  {
   "route": "R2 F2 U' R' U R'",
   "cube": "UULFRLUBFDBFDRDULDLRFBRB"
  },
  {
   "route": "F2 R F' U2 F' R'",
   "cube": "RULUFRRRBLDULFDFBULFBDDB"
  },
  {
   "route": "R2 U R U F2 R",
   "cube": "DFFRULBLUBFLRUDFRRLDDBUB"
  },
  {
   "route": "F U2 F U2 F R2",
   "cube": "RURDRLRLFBBFUDDDUULLFBFB"
  },
  {
   "route": "U2 F R2 F' R' F",
   "cube": "UBLDRUBRFBLLUUDFRDLFRFDB"
  },
  {
   "route": "R U' F U' R' U2",
   "cube": "UFUFRRFUBDDLRDDLLRLBUBFB"
  },
  {
   "route": "U F U R U2 F'",
   "cube": "RFFRBRRLDDUFLDDFULLBUBUB"
  },
  {
   "route": "R' F R U R' U",
   "cube": "ULLBDDLRBRUFRUDFBULFFRDB"
  },
  {
   "route": "R2 F2 U' R U F'",
   "cube": "UDURFRDFBULBURDLLRLFFBDB"
  },
  {
   "route": "F2 R' F2 R F2 U'",
   "cube": "FBUUFULRLLDDFFDDUBLRRRBB"
  },
  {
   "route": "U' R' F' U' F R",
   "cube": "BBURFURULUFFDDDLDBLLRRFB"
  },
  {
   "route": "F2 U R' U F2 U",
   "cube": "RDUDFFULRRRBBLDFUFLDLBUB"
  },
  {
   "route": "U2 R' U2 F2 R' U",
   "cube": "BFBDFULRRRFDUFDDUULRLLBB"
  },
  {
   "route": "U2 R F U' R' F2",
   "cube": "BUDRBLFFLDRRUUDDUFLBFLRB"
  },
  {
   "route": "R2 U F' U2 F R2",
   "cube": "RFDURUDURFFRDFDBUBLLLBLB"
  },
  {
   "route": "R2 U' R2 F U2 F",
   "cube": "BLDRUDDFRBFRUFDUUBLRFLLB"
  },
  {
   "route": "F' U' F R' F' U'",
   "cube": "BUUFRBDRBDFFLLDUDRLULRFB"
  },
  {
   "route": "U' F2 R F2 R2 F",
   "cube": "UDBRBRRFUDDULFDUBLLFFRLB"
  },
  {
   "route": "U2 R2 F' R U R",
   "cube": "RUFULLRFDBBFRDDRBLLUFDUB"
  },
  {
   "route": "F' U R' F R2 U",
   "cube": "URFBUURRDLUDBBDFFLLRFLDB"
  },
  {
   "route": "U R F2 R2 U' R",
   "cube": "URUUBDLUFRDDFFDBRLLRBFLB"
  },
  {
   "route": "F' R2 F' U' R2 U",
   "cube": "ULRUFDBBDLFUURDRLFLRFBDB"
  },
  {
   "route": "U2 R2 F R2 F U2",
   "cube": "DURURLUUBFFBRLDRLDLDFFBB"
  },
  {
   "route": "F2 U R2 F U2 F2",
   "cube": "FRRBUULBBLRFDUDUDDLFFLRB"
  },
  {
   "route": "F R' U2 R2 F2 U'",
   "cube": "FRBLFFRLRDRDFBDULULUDUBB"
  },
  {
   "route": "F U2 F2 U R F",
   "cube": "RDLFRFBFBDDURRDUFULBLULB"
  },
  {
   "route": "F2 U' R F R2 U",
   "cube": "RULLURFUFFDDRRDBFDLBBULB"
  },
  {
   "route": "F2 U F2 U' R U'",
   "cube": "LLUDFDRFLRRDUBDRUBLBFFUB"
  },
  {
   "route": "F2 R' F U' R F'",
   "cube": "BUBLUFLFRFLDBFDDDULURRRB"
  },
  {
   "route": "R2 U R F R' U",
   "cube": "LUDULLDBFBUBRRDUFRLFFDRB"
  },
  {
   "route": "U2 F' R' U F' R'",
   "cube": "LLDRFDFRRULDURDBBBLFFUUB"
  },
  {
   "route": "R F' R F U F'",
   "cube": "UURFDBRRBLRBDUDUFDLFLLFB"
  },
  {
   "route": "U R' U F R F",
   "cube": "UBRDLLRLUFFDRBDFRBLDUFUB"
  },
  {
   "route": "U F' R' F2 U R'",
   "cube": "FLFFLDDUUUUBLRDRRRLBFDBB"
  },
  {
   "route": "F R2 U' F R' U'",
   "cube": "FRRDFDULFRBBRLDDLULUBUFB"
  },
  {
   "route": "R' F2 R U2 F U",
   "cube": "RFLFUUURFRFBRLDDUDLDLBBB"
  },
  {
   "route": "U R' U R' F2 R'",
   "cube": "URRFRBLUBDUDFFDBRDLLUFLB"
  },
  {
   "route": "U R F' R U' R2",
   "cube": "DUUUBBLDFRRDFFDRRLLULBFB"
  },
  {
   "route": "U' R2 F' U2 F U'",
   "cube": "RRFULFUFUBFRDBDUBRLLDDLB"
  },
  {
   "route": "U' F2 R U F' U",
   "cube": "DDRUBRUFBRBLUFDRLDLLFFUB"
  },
  {
   "route": "R' U F2 U2 R2 F'",
   "cube": "DBRRFUBFDULRBDDULFLURFLB"
  },
  {
   "route": "F R' U R2 F' R",
   "cube": "LLUFRUDURDRBURDLFFLBBDFB"
  },
  {
   "route": "U F2 R F R2 F",
   "cube": "UFBUBRLDDRDULBDRFRLFULFB"
  },
  {
   "route": "F R' U' F R2 F'",
   "cube": "BFUUBLUURRFLRFDBDFLDDRLB"
  },
  {
   "route": "U2 F2 R F R2 F",
   "cube": "URBULBFDDBDULLDRRRLFUFFB"
  },
  {
   "route": "U R2 U2 F' R' F",
   "cube": "DRDUFBRDFLBUUFDFRRLLUBLB"
  },
  {
   "route": "R2 U R' F U' R",
   "cube": "FDUULFRRFBDBFUDDULLRLRBB"
  },
  {
   "route": "U' R2 F U2 F' R",
   "cube": "BBBRFRFDRUFURLDFUULDDLLB"
  },
  {
   "route": "U' F R2 U' F U2",
   "cube": "RDDFLRLURURDFFDBUBLUFBLB"
  }
 ]
];root.ChameleonTwoBank=Object.freeze({version:1,levels:Object.freeze(levels.map(rows=>Object.freeze(rows.map(Object.freeze))))});})(globalThis);

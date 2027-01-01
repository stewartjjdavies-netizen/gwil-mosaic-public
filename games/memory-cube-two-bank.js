// Exact 2×2 Memory Cube target bank. Generate: node tests/memory-cube-two-bank.mjs --generate
(function(root){'use strict';root.MemoryCubeTwoBank={
 "version": 1,
 "levels": [
  [
   {
    "route": "U",
    "cube": "UUUUBBRRRRFFDDDDFFLLLLBB"
   },
   {
    "route": "U2",
    "cube": "UUUULLRRBBFFDDDDRRLLFFBB"
   },
   {
    "route": "U'",
    "cube": "UUUUFFRRLLFFDDDDBBLLRRBB"
   },
   {
    "route": "R",
    "cube": "UFUFRRRRFDFDDBDBLLLLUBUB"
   },
   {
    "route": "R2",
    "cube": "UDUDRRRRFBFBDUDULLLLFBFB"
   },
   {
    "route": "R'",
    "cube": "UBUBRRRRFUFUDFDFLLLLDBDB"
   },
   {
    "route": "F",
    "cube": "UULLURURFFFFRRDDLDLDBBBB"
   },
   {
    "route": "F2",
    "cube": "UUDDLRLRFFFFUUDDLRLRBBBB"
   },
   {
    "route": "F'",
    "cube": "UURRDRDRFFFFLLDDLULUBBBB"
   },
   {
    "route": "D",
    "cube": "UUUURRFFFFLLDDDDLLBBBBRR"
   },
   {
    "route": "D2",
    "cube": "UUUURRLLFFBBDDDDLLRRBBFF"
   },
   {
    "route": "D'",
    "cube": "UUUURRBBFFRRDDDDLLFFBBLL"
   },
   {
    "route": "L",
    "cube": "BUBURRRRUFUFFDFDLLLLBDBD"
   },
   {
    "route": "L2",
    "cube": "DUDURRRRBFBFUDUDLLLLBFBF"
   },
   {
    "route": "L'",
    "cube": "FUFURRRRDFDFBDBDLLLLBUBU"
   },
   {
    "route": "B",
    "cube": "RRUURDRDFFFFDDLLULULBBBB"
   },
   {
    "route": "B2",
    "cube": "DDUURLRLFFFFDDUURLRLBBBB"
   },
   {
    "route": "B'",
    "cube": "LLUURURUFFFFDDRRDLDLBBBB"
   }
  ],
  [
   {
    "route": "D' B",
    "cube": "RBUURDBDFFRRDDLFULUFLBLB"
   },
   {
    "route": "F2 R",
    "cube": "UFDFLLRRFUFDUBDBLRLRDBUB"
   },
   {
    "route": "F2 L2",
    "cube": "UUDDLRLRBFBFUUDDRLRLBFBF"
   },
   {
    "route": "L2 D'",
    "cube": "DUDURRBFBFRRDDUULLBFBFLL"
   },
   {
    "route": "R' U2",
    "cube": "BUBULLRRDBFUDFDFRRLLFUDB"
   },
   {
    "route": "R D",
    "cube": "UFUFRRFDFDLLDDBBLLUBUBRR"
   },
   {
    "route": "D2 F'",
    "cube": "UURLDRDLFBFBLRDDLURUBBFF"
   },
   {
    "route": "L2 D",
    "cube": "DUDURRBFBFLLUUDDLLBFBFRR"
   },
   {
    "route": "D2 B2",
    "cube": "DDUURRLLFFBBDDUULLRRFFBB"
   },
   {
    "route": "B U",
    "cube": "URURBBRDRDFFDDLLFFULULBB"
   },
   {
    "route": "F' L'",
    "cube": "FUFRDRDRLFDFBLBDUULLBRBU"
   },
   {
    "route": "D' F",
    "cube": "UUFLURUBRFRFBRDDLDFDBBLL"
   },
   {
    "route": "B U2",
    "cube": "UURRULRDBBFFDDLLRDULFFBB"
   },
   {
    "route": "B' R'",
    "cube": "LBUBUURRFLFUDFRFDLDLRBDB"
   },
   {
    "route": "D2 F",
    "cube": "UURLURULBFBFLRDDLDRDBBFF"
   },
   {
    "route": "U' B",
    "cube": "FRUUFDRDLLFFDDBLUBULBRBR"
   },
   {
    "route": "U2 B2",
    "cube": "DDUULLRRBBFFDDUURRLLBBFF"
   },
   {
    "route": "F' L",
    "cube": "BUBRDRDRUFRFFLFDLLUUBDBL"
   },
   {
    "route": "R F'",
    "cube": "UFRRBRDRDDFFLLDBLFLUUBUB"
   },
   {
    "route": "F' U'",
    "cube": "URURFFDRLUFFLLDDBBLUDRBB"
   },
   {
    "route": "L2 U",
    "cube": "DDUUBFRRRRBFUDUDBFLLLLBF"
   },
   {
    "route": "D F2",
    "cube": "UUDDBRLFLLFFUUDDLFBRBBRR"
   },
   {
    "route": "L D",
    "cube": "BUBURRUFUFLLFFDDLLBDBDRR"
   },
   {
    "route": "D L2",
    "cube": "DUDURRFFRFBLUDUDBBLLBLRF"
   },
   {
    "route": "L F2",
    "cube": "BUDFLRLRFUFUUBFDLRLRBDBD"
   },
   {
    "route": "F2 L",
    "cube": "BUBDLRLRUFDFFUFDLLRRBDBU"
   },
   {
    "route": "B2 U",
    "cube": "UDUDBBRLRLFFDDUUFFRLRLBB"
   },
   {
    "route": "U F",
    "cube": "UULFUBURFRFRRBDDFDLDLLBB"
   },
   {
    "route": "F U2",
    "cube": "LLUULDURBBFFRRDDURLDFFBB"
   },
   {
    "route": "F' R2",
    "cube": "ULRDRDRDFBFBLUDRLULUFBFB"
   },
   {
    "route": "D' R",
    "cube": "UFURBRBRFDRDDLDBLLFFUBUL"
   },
   {
    "route": "L B'",
    "cube": "LLBURBRUUFUFFDRRFLDLDDBB"
   },
   {
    "route": "R2 B'",
    "cube": "LLUDRURDFBFBDURRDLULBBFF"
   },
   {
    "route": "L2 U2",
    "cube": "UDUDLLRRBFBFUDUDRRLLBFBF"
   },
   {
    "route": "R B",
    "cube": "RRUFRBRDFDFDDBLLFLULUUBB"
   },
   {
    "route": "D' R'",
    "cube": "ULUBRBRBFURUDFDRLLFFDBDL"
   },
   {
    "route": "R' D2",
    "cube": "UBUBRRLLFUDBFDFDLLRRDBFU"
   },
   {
    "route": "B' L2",
    "cube": "DLRURURUBFBFLDURLDLDBFBF"
   },
   {
    "route": "D' B'",
    "cube": "FLUURUBUFFRRDDBRDLDFBLBL"
   },
   {
    "route": "R2 F2",
    "cube": "UDUDLRLRBFBFDUDULRLRFBFB"
   }
  ],
  [
   {
    "route": "R U' B",
    "cube": "DRUUFBRDLLFDDBULFBFLURBR"
   },
   {
    "route": "R B2 R2",
    "cube": "BBUULRLRFBFBDDFFRLRLDUDU"
   },
   {
    "route": "U2 B L2",
    "cube": "DRRULDRDFBFFLDULLURUBFBB"
   },
   {
    "route": "U2 R2 D'",
    "cube": "UDUDRRBBBBLLUUDDRRFFFFLL"
   },
   {
    "route": "L2 U2 R",
    "cube": "UFUFRLRLBDBDUBUBRRLLDFDF"
   },
   {
    "route": "F L' F2",
    "cube": "FURBLRDRFDFRLFBDDULUBLBU"
   },
   {
    "route": "L U2 L'",
    "cube": "BBUBLLRRFDFFDDFDRLRLUUBU"
   },
   {
    "route": "F U2 R'",
    "cube": "LBUFDRLUBLFURBDFURLDDFRB"
   },
   {
    "route": "B' D2 F'",
    "cube": "LLRDRURLFBFBLUDDDURUBBFF"
   },
   {
    "route": "L U' B2",
    "cube": "DFBBULRBLLUFFDUURDFLDBRR"
   },
   {
    "route": "D' L2 U2",
    "cube": "UDUDFFBBBRBRUDUDRRLLLFLF"
   },
   {
    "route": "R2 U L2",
    "cube": "DUDDFBRRBRLBUUDULLBFLFFR"
   },
   {
    "route": "B2 U' R'",
    "cube": "DBDRFLFRRUFUDLUFBBRLULDB"
   },
   {
    "route": "U L D'",
    "cube": "BULUBBBDURRRDDRFLFUFLDLF"
   },
   {
    "route": "D R B",
    "cube": "RRULFBFDFDLDDRLBFLUBUURB"
   },
   {
    "route": "B' U' R",
    "cube": "LLLFRFUFDDFRDBRRBBDLUUUB"
   },
   {
    "route": "B' R' B",
    "cube": "URUBUFRRFLFUDFDDBLLLDRBB"
   },
   {
    "route": "B R2 D",
    "cube": "RDULDRFBFBULLDURULFBFBDR"
   },
   {
    "route": "U2 L2 F2",
    "cube": "DUDURLLRFFBBUDUDLRRLFFBB"
   },
   {
    "route": "U' F U'",
    "cube": "UBULFLURBDFLRFDDRRLDUFBB"
   },
   {
    "route": "L' D' L2",
    "cube": "DUBURRBULFURFDFBFDLLBRLD"
   },
   {
    "route": "L F R'",
    "cube": "BBLBRRBUUUFLRUFFLFLDDDRD"
   },
   {
    "route": "D' R F2",
    "cube": "UFLDFRLRDRDFRUDBLBFBUBUL"
   },
   {
    "route": "D2 R U'",
    "cube": "FBUUFDLRLLBDDFDBUBRRLRUF"
   },
   {
    "route": "B2 R2 U'",
    "cube": "DUDUFBLRRLFBDDUUFBRLLRFB"
   },
   {
    "route": "F L2 F2",
    "cube": "RURULRLRFBFBLDLDDUDUBFBF"
   },
   {
    "route": "L U2 B'",
    "cube": "LRUBLURBBDUFFDRLFRDLFDUB"
   },
   {
    "route": "R D' B'",
    "cube": "FLUFRUUFFDRRBBBRDLDDBLUL"
   },
   {
    "route": "D' R U",
    "cube": "UURFUBBRBRRDDLDBFDFFLLUL"
   },
   {
    "route": "F2 D' B",
    "cube": "RBDDLDBUFFLRUDLFURUFLBRB"
   },
   {
    "route": "F' L B'",
    "cube": "ULBRDBDUUFRFFLRRFLDUDLBB"
   },
   {
    "route": "D2 B2 U2",
    "cube": "UUDDLLLLFFBBDDUURRRRFFBB"
   },
   {
    "route": "D2 L' U2",
    "cube": "UBUFLRLLBUDBFDBDRRLRDFFU"
   },
   {
    "route": "D' F2 R2",
    "cube": "UUDDBLRFRLFBUUDDLBFRFBRL"
   },
   {
    "route": "B U' R",
    "cube": "RLRFRFDFUDFLDBLRBBULUDUB"
   },
   {
    "route": "F2 R' F",
    "cube": "UBRRDRBLFFDULRDFLULFDBUB"
   },
   {
    "route": "B2 R' D2",
    "cube": "DBUBLLRLFDDBFUFDRLRRUBFU"
   },
   {
    "route": "F2 L U2",
    "cube": "DBUBLLLRBDDFFUFDLRRRUFBU"
   },
   {
    "route": "B D2 F",
    "cube": "RRDLUDULBFBFURDDULRLBBFF"
   },
   {
    "route": "U R' U'",
    "cube": "BLUURUBRFFFUDRDFDLLLBRDB"
   }
  ],
  [
   {
    "route": "R' B2 L2 F",
    "cube": "DDRRBLBLDDUURRUULFLFBFBF"
   },
   {
    "route": "L' F' R2 B",
    "cube": "BDRDRRRBFBDBLULLLUFFFDUU"
   },
   {
    "route": "B U2 R' D",
    "cube": "UBRFLDFRBUULLDFBRDDBLFUR"
   },
   {
    "route": "D2 B L2 D'",
    "cube": "DLLURDFFBFLDDRRURUBBFBLU"
   },
   {
    "route": "B R' F U'",
    "cube": "BLRLFFBRUDURRDLFLBUFUDDB"
   },
   {
    "route": "L F L' B2",
    "cube": "DDFLBLUFRUFFDRUURDRLBBLB"
   },
   {
    "route": "U F D L2",
    "cube": "DUDFUBFRRRLDURLBBBDFLLUF"
   },
   {
    "route": "F' L2 U L'",
    "cube": "DLBUBFDRURRFFLLDFLBUURBD"
   },
   {
    "route": "R2 F' R2 F2",
    "cube": "ULDLUDDUFFFBURDRLRLRFBBB"
   },
   {
    "route": "L2 F R B2",
    "cube": "BULFULRLBRFDRBBDRUDDFUFL"
   },
   {
    "route": "U F' R B2",
    "cube": "LDBFDLRFRLRDFBFUBUDUBULR"
   },
   {
    "route": "D2 B L F'",
    "cube": "BLRLDDFDFBRUULBRUURBFLFD"
   },
   {
    "route": "R' D L D2",
    "cube": "RBBBRRBLUURDFLDFDLFUDFUL"
   },
   {
    "route": "U2 L2 U' B",
    "cube": "BRDDBDRULLFFUDFRUFURBLBL"
   },
   {
    "route": "U' R' D' F",
    "cube": "UBUBURRBFLRUDFDDBLFFDRLL"
   },
   {
    "route": "B2 R F L'",
    "cube": "FFULURFLLFUDBRBBDBRRULDD"
   },
   {
    "route": "B2 L D' B'",
    "cube": "URBURBBDDFRLDUDLFRFFULBL"
   },
   {
    "route": "R B L2 D2",
    "cube": "DRLFRBLFBDBFLUBRLURDUFUD"
   },
   {
    "route": "F' R F2 U",
    "cube": "BULFRBURUDLFFRDBDFLDLRUB"
   },
   {
    "route": "D F2 L2 B",
    "cube": "RFDDBDLDRLBFUURFUBULRBLF"
   },
   {
    "route": "U R B2 L",
    "cube": "UDUFRLRFLDUDRBFUBBLFBRLD"
   },
   {
    "route": "F' D L2 D2",
    "cube": "DUDRDRULRFDFLRLUBBFFBLBU"
   },
   {
    "route": "R' B U' F",
    "cube": "RBLDRUUDFBULRFLLDDUFRFBB"
   },
   {
    "route": "F2 R' B' L'",
    "cube": "FLFBRULBUULDUFBRRRDFBDDL"
   },
   {
    "route": "U L B L'",
    "cube": "URUUBDRFRRLFDDLLFFUBBLDB"
   },
   {
    "route": "F' U F' L",
    "cube": "BUUDLBLRRFBFRUDDLFRULDBF"
   },
   {
    "route": "U' R2 B2 L",
    "cube": "FDLDRLFBUBURLUFURFLBBDRD"
   },
   {
    "route": "L2 U2 B R2",
    "cube": "LDULURDLBFBBURRDDRULFBFF"
   },
   {
    "route": "D' R2 U L2",
    "cube": "DUDDRBRRLBLBUUDUFFLFLRFB"
   },
   {
    "route": "D' L2 U2 R",
    "cube": "URURBFBFBDBDULULRRLLDFDF"
   },
   {
    "route": "U' B2 L' F'",
    "cube": "LDFRDLRBLFDULFBUBURFBURD"
   },
   {
    "route": "U L' F' U2",
    "cube": "RBURFUBRLUDDLLLDDBFFRFBU"
   },
   {
    "route": "U' R2 F2 D'",
    "cube": "UDUDLRLBRFBFUUDDBFBLFRLR"
   },
   {
    "route": "B' L D2 F2",
    "cube": "BLFRUUDLDBFLUBDFDLRRBRUF"
   },
   {
    "route": "L2 B' D L",
    "cube": "ULFURDBFLFDLBUDDBUBLFRRR"
   },
   {
    "route": "D2 B' L' D2",
    "cube": "FLBURUDDDFBRRFDFLRLUBULB"
   },
   {
    "route": "B L' F' L'",
    "cube": "FRDRDDBDLFBLRUULUFLUBRBF"
   },
   {
    "route": "L F' U R'",
    "cube": "RBRLDRBFDBUULRFUFFLBDULD"
   },
   {
    "route": "B2 R U2 B2",
    "cube": "BUFDRRLRUBFUDBUFLRLLBDDF"
   },
   {
    "route": "D L B' L",
    "cube": "RBDURRFUBFBLUDURDLLLDFBF"
   }
  ],
  [
   {
    "route": "F2 U F2 U' L'",
    "cube": "FURUFFFRULDLBDBDRBLLRDBU"
   },
   {
    "route": "D' R B R' U'",
    "cube": "LURUFRBBFLRRDDLDFUUFBDLB"
   },
   {
    "route": "L' D2 F2 L B2",
    "cube": "BFUDRRLRFBBDUFUFLLRLUDDB"
   },
   {
    "route": "R2 F' L B' D",
    "cube": "ULBRUBRFUBUDRBRLFLFFDLDD"
   },
   {
    "route": "L F R F' U",
    "cube": "UBRULDRRBBUFFDFBRDLLLFUD"
   },
   {
    "route": "R B2 R' U' R",
    "cube": "BLBFRFRDRDFDDBFLUURLULBU"
   },
   {
    "route": "F L2 B' D L2",
    "cube": "RDRLURBFUFFLDUDRBBLLFDUB"
   },
   {
    "route": "D' R' U2 F' U2",
    "cube": "RLUBRUDBFUDRBFDRFLFLBUDL"
   },
   {
    "route": "R2 B D2 B R",
    "cube": "UBUBURUDFLBRLBDFRLRDDFLF"
   },
   {
    "route": "U2 L U2 R2 U'",
    "cube": "DDUUFBRLLLUUBFFBFBLRRRDD"
   },
   {
    "route": "B' D2 L F U",
    "cube": "LFDLBDULBUBFDRBDULURRFFR"
   },
   {
    "route": "L' D F' D L'",
    "cube": "FUBDBRDLDLDFFLUUURLRBRBF"
   },
   {
    "route": "D L2 F' D' R2",
    "cube": "DDRUFRRDFLUBLUBFBURBFLLD"
   },
   {
    "route": "B' L2 U' R D'",
    "cube": "LDDFRBUFLDUFBRLUBFBRRULD"
   },
   {
    "route": "L2 F' R' B2 L'",
    "cube": "FUBBRLDLLUBRDFLDUDURFRFB"
   },
   {
    "route": "F D' R B R",
    "cube": "UDLDBBRBFLUFRDLUFDUFRLRB"
   },
   {
    "route": "B D F2 U B2",
    "cube": "DLLRBBLLBDFFUURDFUBRDRFU"
   },
   {
    "route": "F D' B2 U' F",
    "cube": "RLFLDFLLUBRDBFUUDRRDUFBB"
   },
   {
    "route": "U2 B R D B2",
    "cube": "BBUFRRFUBDULRDBLLRLFDDFU"
   },
   {
    "route": "F2 U B' D2 R'",
    "cube": "LFDRDRBDLFLUBRUBDFLUUBRF"
   },
   {
    "route": "F U' F2 R2 U2",
    "cube": "DRUUBUFDLRDULLDRRBLFFBFB"
   },
   {
    "route": "R F' R' D F'",
    "cube": "UURFLRDRFUDLFBFDLULRBBBD"
   },
   {
    "route": "U2 R' B U' R",
    "cube": "RRRULBDUBBFLDBRLDDULUFFF"
   },
   {
    "route": "D2 B' R' B' D'",
    "cube": "DDUBURRDFLRBFUDLLLBUFFBR"
   },
   {
    "route": "B R' B L U",
    "cube": "LBBRDURLDFUUFFFUDRLLRBBD"
   },
   {
    "route": "L2 U2 R' B' L",
    "cube": "DRFBLULBLDUDBFBRFULRFRDU"
   },
   {
    "route": "B2 L' U' B2 R",
    "cube": "ULFFRDBRLDUDBLUDLUFRFBBR"
   },
   {
    "route": "B R' U' L' U",
    "cube": "FUUBDRRRFRLUBFDFDLLUBLDB"
   },
   {
    "route": "D L2 D' R2 D2",
    "cube": "DDDUFRBLRLFLUUUDBBRRFLFB"
   },
   {
    "route": "F2 D2 R F2 R2",
    "cube": "UDFBRRLRUUDDBFUDLRLLFBBF"
   },
   {
    "route": "B2 R' D2 L2 U",
    "cube": "FFBBUDRLLLBBDUUDUDLRRRFF"
   },
   {
    "route": "R D R2 D2 R'",
    "cube": "ULULFBDUFDDBFRFRLLRRDBBU"
   },
   {
    "route": "L' D F2 U F'",
    "cube": "BFBLFUUFRDUFLRDDLUBBLDRR"
   },
   {
    "route": "B' L2 D B2 D'",
    "cube": "DRRURBFBBFBLLDULFDLDURUF"
   },
   {
    "route": "R' F L' B2 U",
    "cube": "UFLBUDBDULDUBRBFRFRLRFLD"
   },
   {
    "route": "R' F' R2 D2 B",
    "cube": "DURFRLLBUDUBRDLRLBUFFFDB"
   },
   {
    "route": "F L2 D' B' U2",
    "cube": "LDDBULBUFLURRDFRURLFBFBD"
   },
   {
    "route": "F2 D2 F R' B'",
    "cube": "LLRBRUDFBUBRLFDRUDFDBFUL"
   },
   {
    "route": "U2 R' B2 L2 B",
    "cube": "LRBFLULUDUDUFBLRDRDRFBBF"
   },
   {
    "route": "B' U L2 U L",
    "cube": "RDDLDFRURBLFBDLRFBFULUBU"
   }
  ]
 ]
};})(globalThis);

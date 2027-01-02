// What one Pyraminx face can show and the fewest turns to it from solved, for Mosaics. games/mosaic-pyraminx.js has the pictures and the pages, and loads this when it opens.
import {stickers,faceColours,turn,apply} from '../pyraminx/model.mjs';
// The fewest big turns from solved to each front face (its six stickers that aren’t points). Small letters are anticlockwise.
export const front=[28,30,31,33,34,35];
export const table=Object.fromEntries("GGGGGG: GBBGGB:U GRRGGR:u RGRGRG:L YGYGYG:l YYGYGG:R BBGBGG:r GBRGRB:UL YBYGYB:Ul YYBYGB:UR RBBBGB:Ur BRRGRR:uL YRYGYR:ul YYRYGR:uR GBRBGR:ur RBBGRB:LU RYRGRR:Lu YGRYRG:LR BBRBRG:Lr YBBGYB:lU YGRGYR:lu YRYYYG:lR BBYBYG:lr YBGYGB:RU YRRYGR:Ru RYRYRG:RL YYBYYG:Rl BBYBGB:rU BRRBGR:ru RBRBRG:rL YBGBYG:rl GYBGGB:BU GRBGGR:Bu RGBGRG:BL RGYGYG:Bl RYGYGG:BR BYGBGG:Br GRBGGB:bU GRYGGR:bu RGYGRG:bL BGYGYG:bl BYGYGG:bR BRGBGG:br GRRGRR:ULU GYGGRG:ULu YBRYRB:ULR RBRBRB:ULr YRRGYR:UlU YGGGYG:Ulu YRYYYB:UlR RBYBYB:Ulr YRGYGR:URU YGGYGG:URu GYRYRB:URL YYBYYB:URl RRYBGR:UrU RGGBGG:Uru GBRBRB:UrL YBBBYB:Url GYRGGR:UBU GGBGGG:UBu GBYGYB:UBl RYBYGB:UBR RYBBGB:UBr GGYGGG:Ubu GBYGRB:UbL BBYGYB:Ubl RGBBGB:Ubr BGGGRG:uLU BYBGRB:uLu YRRYRR:uLR GBRBRR:uLr YGBGYB:ulu YRYYYR:ulR GBYBYR:ulr YBBYGB:uRu BYRYRR:uRL YYBYYR:uRl GGYBGG:urU GBBBGB:uru BBRBRR:urL YBRBYR:url GYGGGG:uBU BRGGRR:uBL BRYGYR:uBl RYRYGR:uBR GYRBGR:uBr GRGGGG:ubU GBYGGB:ubu BRYGRR:ubL GYRYGR:ubR GBGGGB:LUl YGBYRB:LUR RBBBRB:LUr BYYGYR:LuL GYGGGR:Lul YGRYRR:LuR RBRBRR:Lur YYRYRR:LRu YGYYYG:LRL GGBYGG:LRl BBYBRB:LrU BYRBRR:Lru YBYBYG:LrL GBGBGG:Lrl RYBGRB:LBU RYBGRR:LBu YGBGYG:LBL RGGGGG:LBl BGRBRG:LBr RYGGRR:Lbu BGGGGG:Lbl BGRYRG:LbR BRRBRG:Lbr RBRGRB:lUl YRBYYB:lUR RBBBYB:lUr BGGGGR:luL RGRGRR:lul YRRYYR:luR YBYYYB:lRU YGRYYR:lRu GRGYGG:lRL RRBYRG:lRl BBYBYB:lrU BGRBYR:lru RBGBRG:lrl YYBGYB:lBU YGBGYR:lBu GRYYYG:lBR BRYBYG:lBr BGRGRG:lbl BRYYYG:lbR YBBYYB:RUl BBGBGB:RUR RGGGGB:RUr BRRYRR:RuL YRBYYR:Rul BBRBGR:RuR GGRGGR:Rur RBGYRB:RLU RYRYRR:RLu GGRGRG:RLr YBGYYB:RlU YYRYYR:Rlu BRBBYG:RlR GGBGYG:Rlr RYBYRG:RBL RYBYYG:RBl RBGBGG:RBR YRGYGB:RbU YRYYGR:Rbu GYBYYG:Rbl BBRBRB:rUL YBGBYB:rUl GGYGGB:rUR RYYYGB:rUr BRRBRR:ruL YRGBYR:rul RBYBRB:rLU RYRBRR:rLu YYRYRG:rLr YBYBYB:rlU GRGGYG:rlR YYGYYG:rlr BGYBGB:rBU BRYBGR:rBu RBBBRG:rBL RBGBYG:rBl BRYBGB:rbU YRGYGG:rbr GYBGRB:BUL RYYGYB:BUl BYBBGB:BUr YRBGRR:BuL RRYGYR:Bul RYBYGR:BuR GYBBGR:Bur RRBGRR:BLu RGBYRG:BLR BYBBRG:BLr RYBGYB:BlU RGBGYR:Blu RBYYYG:BlR BYYBYG:Blr RYGYGB:BRU RRBYGR:BRu RYYYYG:BRl BYRBGB:BrU BRBBGR:Bru RYBBRG:BrL RYGBYG:Brl GRYGRB:bUL BRYGYB:bUl BYBYGB:bUR YRBBGB:bUr RRYGRR:buL BYYYGR:buR GRYBGR:bur RRBGRB:bLU RBYGRR:bLu BGYYRG:bLR BRYBRG:bLr BRBGYB:blU BGYGYR:blu BYYYYG:blR BRGYGB:bRU BRYYGR:bRu RYYYRG:bRL BYRYYG:bRl BRBBGB:brU RRYBRG:brL BRGBYG:brl YBRYRR:ULUR RYYGYG:ULuL GYBGGG:ULul YBGYRG:ULuR YRGYRR:ULRU YYGYRG:ULRu GBBYGB:ULRl RRYBRR:ULrU RYGBRG:ULru GYRGRR:ULBU GYBGRG:ULBu YBRGYB:ULBL RGRBRB:ULBr BBBGGB:ULbl RBRYRB:ULbR BRBGGR:UlUL GBRBYR:UlUr RGBGGG:UluL YRGYYG:UluR YGGYYG:UlRu GRBYGB:UlRL GRBYRB:UlRl RRYBYR:UlrU RGGBYG:Ulru GBBBRB:Ulrl YYRGYR:UlBU GBRGGB:UlBL BRYYYB:UlBR RGYBYB:UlBr YBRGYR:UlbU BBRGRB:Ulbl RRYYYB:UlbR RBGBGR:URUR GBGGGR:URUr RGRYRG:URuL YGBYYG:URul BBGGGG:URur GRGYRR:URLU GYGYRG:URLu YRGYYR:URlU RRBBYB:URlR GBBGYB:URlr YGBYGG:URBu GYBYYB:URBl YGYYGG:URbu BYBYYB:URbl GGBGGB:URbr YRBBYR:UrUl GBYGGR:UrUR GYYYGR:UrUr RGRBRG:UruL YGBBYG:Urul GBGGGG:UruR GRYBRR:UrLU GYGBRG:UrLu YYRYRB:UrLr YRYBYR:UrlU YRGBYG:Urlu GRBGYB:UrlR RGYBGR:UrBU RGYBGG:UrBu GBBBYB:UrBl RBBGGB:UrBR GBGBRB:UrbL YGBYGB:Urbr BYRGRR:UBUL GYYGYR:UBUl BYRBGR:UBUr YGRGRG:UBuL GGYGYG:UBul RYBYGG:UBuR BYBBGG:UBur GGBGRG:UBLu RYRBRB:UBLr GYRGYR:UBlU RYYBYB:UBlr RYGYGR:UBRU RGBYGG:UBRu GYYYYB:UBRl RYRBGR:UBrU RGBBGG:UBru GYRBRB:UBrL GYBBYB:UBrl YGRBGR:UbUr RYYYGG:UbuR BGYBGG:Ubur GBYGRG:UbLu RBYYRB:UbLR RGYBRB:UbLr BRRGYR:UblU RYYYYB:UblR RRGYGR:UbRU RGYYGG:UbRu GYYYRB:UbRL BYGYYB:UbRl RRRBGR:UbrU GGYBRB:UbrL BGBBYB:Ubrl GGRGGG:uLUl YRGYRG:uLUR BBGBRG:uLUr GYYGYB:uLuL GYRGGB:uLul YRBYRB:uLuR YGBYRG:uLRU YYBYRB:uLRu GRBYGR:uLRl GGYBRG:uLrU GYBBRB:uLru YBYBYR:uLrL BYGGRG:uLBU YRGGYR:uLBL BRRGGR:uLBl GGRBRR:uLBr BYGGRB:uLbu GRRYRR:uLbR RGRGGG:ulUL BBGBYG:ulUr GGRGGB:uluL BGRGRB:ulul YGBYYB:ulRu GRRYGR:ulRL BRBYRR:ulRl GGYBYG:ulrU GGBBYB:ulru YYGGYG:ulBU GRGGGR:ulBL RRYYYR:ulBR YRGGYG:ulbU GRYYYR:ulbR BRGGGG:uRUr GBRYRB:uRuL RRBGGB:uRur BGGYRG:uRLU BYBYRB:uRLu GRRBRR:uRLR GRBBYR:uRlR GRBGYR:uRlr YBRYGB:uRBu BYGYRR:uRBL BYBYYR:uRBl RBRBGR:uRBR YBYYGB:uRbu RYBYYR:uRbl GBRGGR:uRbr YGRBYG:urUl GRYGGG:urUR BYYYGG:urUr YBRBYB:urul BGYBRG:urLU BYBBRB:urLu YGYBYG:urlU YGBBYB:urlu GRRGYR:urlR GBYBGB:urBu BBGBRR:urBL BBRBYR:urBl RRRGGR:urBR GRYBGG:urbU YBRYGR:urbr RYGGRG:uBUL BYYGYG:uBUl YBGGRB:uBuL BBBGRB:uBLu RRGYRR:uBLR GYGBRR:uBLr BYGGYG:uBlU BGBGYB:uBlu RGYYYR:uBlR GYYBYR:uBlr RBBYGB:uBRu BYYYYR:uBRl GYRBGG:uBrU BYGBRR:uBrL BYRBYR:uBrl RRYGRG:ubUL BRYGYG:ubUl GYGYGG:ubUR YBGBGG:ubUr RBYGRB:ubuL GYYYGB:ubuR RBYBGB:ubur BRGGRG:ubLU BBYGRB:ubLu GRYYRR:ubLR GBYBRR:ubLr BRGGYG:ublU BGYGYB:ublu GYYYYR:ublR GBYYGB:ubRu BYYYRR:ubRL GRGBGG:ubrU BBYBRR:ubrL GGRGYG:LULu GRRGGG:LUlu YYGYGB:LUlR RBGBGB:LUlr GGYYYB:LURL GGBYGB:LURl RYYBRR:LUrU GBYBYB:LUrL RBGGGB:LUBl RGBBRB:LUBr RGGGRG:LUbu BBGGGB:LUbl RRBBRB:LUbr BGRGYG:LuLU RBYBYR:LuLr YYGYGR:LulR YBBYRB:LuRu BGYYYR:LuRL GGBYGR:LuRl RGYBRG:LurU BBYBYR:LurL GBYBGR:Lurl RYRGRG:LuBU BYGGYR:LuBL BYGGGR:LuBl RGRBRR:LuBr RBGGRB:Lubu GGRYRR:LubR GBYYYB:LRUL RGRGRB:LRUr GYBYGR:LRul YBRYYB:LRLU GBRYGB:LRlU YYGYRR:LRBu YBRBRG:LRBR RRRGRG:LRbr GBGBGB:LrUl RGYGRB:LrUR RGYYRB:LrUr BYYBYR:LruL GYGBGR:Lrul RGRYRR:Lrur YGRBYR:LrLu RRYGYG:LrLR RYGGGG:LrlR BRYBRB:LrBU YBBBYG:LrBL BYYBRB:LrbU YBRBYG:LrbL YRRYRG:Lrbr GYBGYB:LBUL RYGGGB:LBUl BGBBRB:LBUr YYBGYR:LBuL RYGGGR:LBul YGBYRR:LBuR RGBBRR:LBur YRBGYR:LBLu YRBYYG:LBLR BGBBYG:LBLr RYBGGB:LBlU RRBGGR:LBlu YBGYGG:LBlR BGGBGG:LBlr YYBYRR:LBRu RGGYGG:LBRl BYBBRR:LBru BYGGGB:LbUl BGBYRB:LbUR GRBBRB:LbUr YYYGYR:LbuL BGGYRR:LbuR RRGBRR:Lbur YBGGYR:LbLu BYBGGB:LblU BRGGGR:Lblu BYRYRB:LbRU BGRYGG:LbRl YRYBYG:LbrL RYYGRG:lUlu YGRYRB:lUlR YGYYYR:lURU GRGYGB:lURL RRBYRB:lURl RGYBYR:lUrU RGYBYG:lUru YBRGRB:lUBl GRBYYB:lUBR YGRGYG:lUbu RYBBYB:lUbr BGYGGG:luLU BRBGGB:luLu YBGBGR:luLr YBRBRR:lulr BRGYGR:luRL RRBYRR:luRl BBGBGR:lurL RBGBRR:lurl YYYGYG:luBU BGRGRR:luBl GRRYYR:luBR YRRBYR:luBr BGYGGR:lubL RBGYGB:lRUL RBBYRB:lRUl RGYGYB:lRUr BGGYGR:lRuL RGBYRR:lRul YGGGGG:lRLr BGBBRG:lRlR YGBGRG:lRlr YGGYYR:lRBu GRBYGG:lRBL GBYBYG:lRBR YRYGYG:lRBr YGYYYB:lRbU GRBYRG:lRbl RBGBRB:lrUl YGYGYB:lrUR BGGBGR:lruL RGGBRR:lrul GRRBGR:lrLu YYGGGG:lrLR YGGGRG:lrlR BYYBYB:lrBU GBBBGG:lrBL BGYBYB:lrbU GBYBGG:lrbL RYRGRB:lBUl BRBBYB:lBUr YGBGGR:lBuL GRBYYR:lBuR GYBYGG:lBLR BRBBGG:lBLr GBRYRG:lBlR GGBYYR:lBRu RRRYRG:lBRl BYGBYB:lBrU BGBBYR:lBru GRBBGG:lBrL RRGBRG:lBrl BRBYYB:lbUR GGYGGR:lbuL BRRYYR:lbuR BRYBGG:lbLr BGBGRB:lblU BYRYRG:lblR BGYYYB:lbRU BGRYYR:lbRu GRYYGG:lbRL BRRYRG:lbRl BRGBRG:lbrl BGRBRB:RULR RGBGYB:RUlr YBRBRB:RURL YGRGRB:RUrL GBBYYB:RUBl YYYYGG:RUbu BYGYRG:RuLU BYGYRB:RuLu GGRGRR:RuLr YYGYYB:Rulu BRBBYR:RulR GGBGYR:Rulr BYYBGG:RuRU YBGBYR:RuRl BRYYRR:RuBL YBRBGR:RubR BGGBRB:RLUR RGGGRB:RLUr BGRBRR:RLuR YGGBGG:RLRl GBBGRB:RLrU YGYGGG:RLrl RYGYRR:RLBu GYRGRG:RLBr RYYYRR:RLbu GRRGRG:RLbr BRGBYB:RlUR RGGGYB:RlUr BYGYGR:RluL BRRBYR:RluR BGRGYR:Rlur YRGBGG:RlRL YYGYYR:RlBu YYBYGG:RlBL GRBBYG:RlBR GRBGYG:RlBr YGGYYB:RlbU GYRYRG:Rlbl RBBYYB:RBUl GYGGGB:RBUr RRBYYR:RBul RGBBRG:RBLR RBGYYB:RBlU RYGYYR:RBlu RBBBYG:RBlR GYBGYG:RBlr RRGBGR:RBRu RBYBYG:RBRl RYBGRG:RBrL YRGGGB:RbUr BBYBGR:RbuR RRGYRB:RbLU RGYYRR:RbLu GRBGRG:RbLr GRGYYB:RblU BBBBYG:RblR GBRBYG:RbRl RRBGRG:RbrL GRYGYG:Rbrl BYGBRG:rULu GYRGRB:rULR RYRYRB:rULr GRGGYB:rUlR RYGYYB:rUlr RBGYGG:rUru BGRBGR:rUBU BBYBGG:rUBu GBGBYB:rUBl RGYGGB:rUBR BBGBRB:rUbL RGYYGB:rUbr GYRYRR:ruLr GRGGYR:rulR GYGYYR:rulr GBBGGG:ruRU YGYGYR:ruRl GBGYGG:rurU BRBBRR:ruBL RGRGGR:ruBR BRGBRR:rubL BGRGGR:rubR BBGBYB:rLUL GGYGRB:rLUR RYYYRB:rLUr BYGBYR:rLuL BYGBGR:rLul YBGYRB:rLrU BYBYGG:rLrl YBRYRG:rLBr RYBBRR:rLbu GRYGYB:rlUR GYRYYR:rlur GBRGYR:rlRu YBRYYR:rlru YGYBYB:rlBU BBBBGG:rlBL RGGBYB:rBUl YYYYGB:rBUr GRBBRR:rBuL RRGBYR:rBul RGYGGR:rBuR YYBYRG:rBLr RBGGYG:rBlR RGBGGB:rBRU RRYGGR:rBRu YGRYGB:rBrU BRGBRB:rbUL YRGBYB:rbUl BGYGGB:rbUR YRYYGB:rbUr GRYYGR:rbur RRYBRB:rbLU YRYBYB:rblU BGGGYG:rblR BRYGGR:rbRu YRBYGB:rbrU RRGYRG:rbrL GRBGRR:BULU GRGGRG:BULu RRBGYR:BUlU RGGGYG:BUlu RBYYYB:BUlR GYBYRB:BURL GBBGGR:BUbU YYYGYB:BUbl BGBBGB:BUbr YRBGRB:BuLu RBBYRR:BuLR GYBBRR:BuLr RBYYYR:BulR RYYYYR:BuRl GGRBGG:BurU GYBBGB:Buru YYBBRR:BurL RYRBYR:Burl GYYGGB:BuBu YRGGRR:BuBL BYBYGR:BuBR GRBBGR:BuBr YRRGRR:BubL GBBBGR:Bubr RGBYRB:BLUR RGYYYG:BLRL GGYYGG:BLRl BYRBRB:BLrU RYYBYG:BLrL GYGBGG:BLrl RRGGRR:BLbu RGRGYG:BLbL BBBBRG:BLbr BYBBYB:BlUr YGGGGR:BluL RGBGRR:Blul RBBYYR:BluR YYBBYR:Blur RYRYYB:BlRU RGBYYR:BlRu RBYYRG:BlRl BYRBYB:BlrU RRBGYB:BlBU RGYGYR:BlBu BGBGRG:BlBl GBYYYG:BlBR RGRGYR:Blbu YBYYYG:BlbR BYGBGB:BRUR BGGGGB:BRUr YRBYRR:BRuL BYBBGR:BRuR GGBGGR:BRur RYGYRB:BRLU RRRYGR:BRbu GYYYYG:BRbl YYGBGG:BRbR YYBBRB:BrUL RYGBYB:BrUl BYRYGB:BrUr YRBBRR:BruL RRBBRR:BrLu RYRBYB:BrlU RBBBYR:Brlu GBGGYG:BrlR RYGYYG:Brlr BGRBGB:BrBU RYYBRG:BrBL BYGBYG:BrBl RRGYGG:BrBr BBRBGB:BrbU YYGBYG:Brbl GRYGRR:bULU GBGGRG:bULu BBYYRB:bULR YRYBRB:bULr BYYYYB:bUlR BGGYGG:bURu BYRYYB:bURl YRBBGR:bUrU GRYBRB:bUrL BRRBYB:bUrl GRRGRB:bUBL YBBBGB:bUBr GYYGGR:bUbU GRBGRB:bUbL RRYGYB:bUbl YGBBGB:bUbr GRYBYR:bulr BRBYGB:buRu BYRYYR:buRl GGBBGG:burU GRBBGB:buru GRRGGB:buBu YYYYGR:buBR GRGGGB:bLUl YRBBRB:bLUr RBYGYR:bLuL BGYYRR:bLuR YRYBRR:bLur BRRYRB:bLRU BBYYRR:bLRu BGYYYG:bLRL GGRYGG:bLRl BRBBRB:bLrU RBRGRR:bLBu YGYYRG:bLBR RBGGRR:bLbu BGBGYG:bLbL RGYYRG:bLbR BYYBRG:bLbr RRYGRB:blUl YRBBYB:blUr RGGGGR:bluL RGYGRR:blul BGYBYR:blru BBBGYB:blBU YGYGRG:blBl YRYYRB:bRUL BRRYYB:bRUl BRGBGB:bRUR YGGGGB:bRUr RRYYRR:bRuL RBYYRR:bRLu GGYGRG:bRLr BRGYYB:bRlU BBYYYR:bRlu BYRBYG:bRlR BBGYGB:bRBU YYRYYG:bRBl BYGYGB:bRbU BRBYGR:bRbu GYRYYG:bRbl RRGBGG:bRbR BRGBYR:brul RBYBRR:brLu BYYYRG:brLr GYGGYG:brlR BYGYYG:brlr RRRBRG:brBL BBGYGG:brBr BGRGYB:ULULu YYBYGR:ULUlR GBBYGR:ULURl GYYBRG:ULUrU GBGGRB:ULUbu RBRGYB:ULuLU RBBBGG:ULulr GBBYGG:ULuRl RRRBRR:ULuru RYBGYG:ULuBL RYBGGG:ULuBl RGGBRG:ULuBr GRGGRR:ULubu BYBGGG:ULubl BBGYRG:ULubR BRYYYR:ULRUL GBGGRR:ULRUr RBGGRG:ULRur RRYBYB:ULRLR GRGYGR:ULRlU GGRGRB:ULRBr BBBYGB:ULRbl BRYBYR:ULrUL GBYGRR:ULrUR GBYYRR:ULrUr GYBBGG:ULrul RBGYRG:ULrur YGGBYG:ULrLu RGYBRR:ULrBU BBBBGB:ULrbl BYRGYR:ULBUL GYBGGR:ULBUl YYRGYG:ULBuL YBBYRG:ULBuR YRRYYB:ULBLR RGRBYB:ULBLr GBGYGB:ULBRl YGRBYB:ULBrL GGBBGB:ULBrl BYBGGR:ULbUl RBRYRR:ULbUR YBGGYG:ULbLu BYRGGR:ULblU RYGYRG:ULbRu YRBYGR:UlULR GGGGRG:UlUlU GYYGRB:UlUlu GRBYRR:UlURl BBBBGR:UlUrL GGRBYR:UlUBr YBGGYB:UlUbu GYRBYR:UlUbr RBYGGB:UluLU YBBBGG:UluLr RRBYGG:UluRL GBGBRG:Ulurl BRGYYG:UluBR RGYGGG:UlubL GBYGYR:UlRUr GGBYRG:UlRul GGGYGG:UlRLu YBBGGB:UlRLr YBBGRB:UlRlr GRRYGB:UlRBL YBYYYR:UlRbU BRBYRB:UlRbl YBYGYR:UlrUR GGBBRG:Ulrul GGGBGG:UlrLu YYBGGB:UlrLR GRGBRG:Ulrlu RYYBYR:UlrBU RGRBYG:UlrBu GBRBGB:UlrBL RBYGYB:UlrbR YGRGGG:UlBuL BRBYYG:UlBuR RGRBGB:UlBLr BGBYYG:UlBRu GRGYRB:UlBRl RYBBYR:UlBrU RGBBYG:UlBru GGRBGB:UlBrL GGBBRB:UlBrl BBYGGR:UlbUL BBRGRR:UlbUl RRRYYR:UlbUR RRGYYG:UlbuR RGYBGB:UlbLr RGGYYG:UlbRu GRYYGB:UlbRL BRGYRB:UlbRl RBRBYR:UlbrU GGYBGB:UlbrL YGGYRG:URULU GBRGRR:URULr RRBBYR:URUlR GBBGYR:URUlr YBBBYR:URURl YBRGRR:URUrL BRBYYR:URUBl GBGBGR:URUbR RYBYRB:URuLU BBRGRG:URuLr RRBBYG:URulR BBBGYG:URulr RYYBGB:URuRU BYRGGB:URurU RBRGRG:URurL GGBYYG:URuBl BYGGGG:URuBr YBYGGB:URLrl GYBYRG:URLBu YYRYYB:URLBL GYBYGB:URLBl GBGYRR:URLbU GYYYRG:URLbu GBGGYR:URlUr RRGBYG:URluR BBGGYG:URlur YYRYGB:URlBL GGBGYB:URlBr YBGYYR:URlbU GRGYYR:URBlU RBYBGG:URbuR GBYYRG:URbLu BRGYYR:URblU BGGBRG:UrULU GYBYYR:UrUlr RBYGGR:UrUBR GBYYGR:UrUbr BYBYYG:Urulr YBYGYG:UruRl RBGGGG:UruBR RRBBGB:UrubU RRBBGR:UrLUl GYYYRR:UrLUr RYBBYG:UrLuL RYBBGG:UrLul GGYBRR:UrLBU YRRYRB:UrLBr GYRBRG:UrLbu GRYGYR:UrlUR RRBBGG:UrluL GRRBRG:Urlul YGYBYR:UrlBU RBRBGB:UrlBL GGBBYR:UrBUl GGRBRG:UrBuL GGBBYG:UrBul RBYGGG:UrBuR GGYBYR:UrBlU GRYBYG:UrBlu YGRYGR:UrBrU YGYYGR:UrbUr BGYYGG:Urbur YGGYRB:UrbLr GGGYRB:UrbrL RRRYRR:UBULR BGRBGG:UBUrU GRBGGG:UBUBU BYGGRR:UBUBL YGRGRR:UBuLu RBRYRG:UBuLR BYRBRG:UBuLr GGRGYR:UBulu RRYYYG:UBulR YYRBRG:UBurL GYGBYG:UBurl BGBBGG:UBuBr RBBYRG:UBLuR GYYBYB:UBLrL GBRGYB:UBLbL YGBGGG:UBluL RRBYYG:UBluR YYBBYG:UBlur RGBYYG:UBlRu GRYYRB:UBlRl GGGGYG:UBlbu RYGBGR:UBRUR BBGGGR:UBRUr GGYYYG:UBRul BBBGGG:UBRur GYGYRR:UBRLU GRBYYG:UBRlu YYBBGB:UBRbR YYRBRR:UBrUL GYBBYR:UBrUl BYRYGR:UBrUr YGRBRG:UBruL GYRBRR:UBrLU RYBYYB:UBrlr RGRBGR:UBrBU GYYBRB:UBrBL RGBYGB:UBrBr GYGBRB:UBrbL YYBBYB:UBrbl BGYGRG:UbULU YGYBRR:UbULr BYGYYR:UbURl YGRBGG:UbUrU BGYBRR:UbUrL GYYGGG:UbUbU BGYBYG:Ubulr BGGBYG:Uburl YGRBRR:UbLUr RBYGYG:UbLuL YGYBRG:UbLur BBYYYB:UbLRL RBYBRG:UbLru BBRGYB:UbLBL YBYYRB:UbLBR RYYBRB:UbLbr RYRYYR:UblUR GYGYRB:UblRl RRRBYR:UblrU YBYGRB:UblBl BBRGYR:UblbU YRYYRR:UbRUL RGGBGR:UbRUR YBGGGR:UbRUr BGGYYG:UbRul BBYGGG:UbRur GBGGYB:UbRlr GBYGGG:UbruR GBYBRG:UbrLu GGRBRB:UbrBL GGGBRB:UbrbL YYRYGG:uLUlR BBRBGG:uLUlr BRBGRR:uLUBu BGRGGG:uLUbl GRYYYB:uLuRL GYRGYB:uLuBL GBBBRG:uLRUR BRBGRG:uLRUr YYGYRB:uLRbu BRYGRG:uLrUR BRYYRG:uLrUr GYRBGB:uLrul BRBGRB:uLruR RYGGYG:uLBUL BYRGGG:uLBUl YYGGYB:uLBuL GGGBYR:uLBLr GGRBGR:uLBlr YGGBYR:uLBrL GRGYRG:uLbUR YGRYGG:ulULR BYYGRR:ulUlu RRRYGG:ulURL BRBYRG:ulURl RBRBGG:ulUrL YRBGYB:ulUbU GRGYYG:ulUbR YBRBGB:uluLr RRBYYB:uluBR RGRYGG:ulRUL BGBYRG:ulRUl GGRYGB:ulRuL YRRGGR:ulRLr YGRYYB:ulRBu YYRGGR:ulrLR GYYBYG:ulrBU GGRBYB:ulrBu BYRGRG:ulBUl RGBYYB:ulBRu GYRBYG:ulBrU RRYGGG:ulbUL BRRGRG:ulbUl GGBYYB:ulbRu GRGBYG:ulbrU BRBGYG:uRUlr YRRGRG:uRUrL RRRGRB:uRuLr GRBBYB:uRulR GYYBGR:uRuRU GBYYRB:uRuBL GBGYRB:uRubL YRRBGR:uRLRl YRYGGR:uRLrl BYYYRB:uRLbu GYRYGB:uRluL BBBYYB:uRBul RYRGGB:uRBur BBRYRB:uRBLu GYGGRR:uRBLr RGBBYR:uRBlR GYBGYR:uRBlr YBGGGG:uRbUr BRGYRG:uRbLU BRYYRB:uRbLu GRGBRR:uRbLR BBGGRR:uRbrL BBBBRB:urULU GRRGYG:urUlR BBRYGR:urUru BRYGGG:urUbR BRYYGG:urUbr GRRGYB:urulR YRYGYB:uruRl RBGYGR:ururU BGRBYG:urLUL GRYGRG:urLUR GYRBYB:urLuL RRRGRR:urLBR BYGBRB:urLbu BYBYRR:urlrl RRRGYR:urlBR BBRBYB:urBul RRYGGB:urBuR YRRBYG:urbUl YBYYGG:urbUr GRYGGB:urbuR RBYYGB:urbur YBGYRR:urbLr BBGYRR:urbrL YBBYYR:urbrl RGGYRG:uBULR YBGGRG:uBuLu RYGBRB:uBuLr RGYYYB:uBulR RYGBGG:uBuru YYGBRB:uBurL GYRGGG:uBLUl GGGBRR:uBLBr BBGGRB:uBLbu GBGBRR:uBLbr RYRGGG:uBlUL YGRGGB:uBluL BGGGRB:uBlul GGRYGR:uBlRL BBBYRB:uBRLu RBRYGB:uBRBu YYRBGR:uBRbR YYGBRG:uBrUL BYRYGG:uBrUr YBGBRB:uBruL BYYBRR:uBrBL RBRYGR:uBrBr YYRBYR:uBrbl GGYYRG:ubULR YBYBRG:ubULr YBGBGB:ubUrU BBRBYG:ubUrl RRGGRG:ubUbL BBBBYB:uburl YBGBRG:ubLUr YBYBRB:ubLur GBYBRB:ubLru BRGGYR:ubLbL GYYBRR:ubLbr RRRGGG:ublUL GYGYYG:ublUR RGRGGB:ubluL BGYGRB:ublul GGYBYB:ublru YRYGRR:ublBl YRYYRG:ubRUL YRGGGG:ubRUr BRRBYG:ubrUl GBRYGR:ubrBr YBRYYG:LULuR YGRYYG:LULRu BYBGRR:LUlUL YRBGRG:LUluL GBRBGG:LUlur YRRYGG:LUlRu RYYBGR:LUlrU RRRBGG:LUlru RGGBGB:LUlBr RRGBGB:LUlbr GGRYYG:LURLu GYRYGG:LURlu YBBBRB:LURBR RGBGRB:LURBr GGRYYB:LURbL BGBYGB:LURbl GGRBYG:LUrLu GRRBGG:LUrlu GBRBYB:LUrbL RYRGGR:LUBlU RRBGGG:LUBlu RGGYGB:LUBRl BGRYGB:LUbRl GRYBYB:LUbrL YRRYYG:LuLUR GGGGGB:LuLuL RGBBYB:LuLru BYRGYG:LuLBU RYYGRR:LulbL GYGYGR:LulbR BGRYYG:LuRLU BGBYYB:LuRLu RYYGYR:LuRLr RYBBGR:LuRlR RYBGGR:LuRlr BGGYYR:LuRBL BGBYGR:LuRBl YGBYGR:LuRbl RYYGGR:LurlR BBGBYR:LurBL YYRGRR:LurBR RGGBYR:LuBLr YGGYGR:LuBlR BGGBYR:LuBrL BGYBGR:LuBrl GGRYRG:LubUR GBRBRG:LubUr BBGGYB:LubLu BRGGGB:Lublu BRYBYB:LRULR GGYGYB:LRUrL BGRYYB:LRuLu RGBGGR:LRulr RGRGYB:LRLUr YRGBRG:LRLRl RBBGYB:LRLrU YYYYYR:LRlul YBGBRR:LRBuR RGGGRR:LRBur YRBBYG:LRBLR RGBGYG:LRBLr YYGBRR:LRBRu RRBGYG:LRbLr YRBGYG:LRbrL YGYGRB:LrUBR RRYYRB:LrUbr RGGYGR:Lrulr RBBGRG:LruRU GGGGGR:LruRl GGYYGR:Lrurl BYBBYR:LruBL YYGBGR:LruBl YGBBYR:LrLbu RYYGGB:LrlUR RBRGGR:LrlRu GRYBGB:LrlBU GGYYRB:LrBUr YGGGRR:LrBuR RGGYRR:LrBur RRYBGB:LrBlU YYGGRR:LrBRu GYGBGB:LrbUl BGGGRR:LrbuR YYYBYB:LrbLU BRRGYG:LrbLR GYYBGB:LrblU BGGBGB:LBUlr RBBGRR:LBUbU YBGYGR:LBulR YGBYYR:LBuRL RYBBRB:LBuru RYGGRB:LBuBu YYGGYR:LBuBL BGBYRR:LBuBR GGBYRR:LBubR RBBBRR:LBubr YRGGGR:LBLuL YYYYYB:LBLRU YBBYGR:LBluR GGBBGR:LBlur YBGYYG:LBlRl BYYBGB:LBlrU RRGGGR:LBlBu BGBBRR:LBRuR RYRYGB:LBRlU RYGBGB:LBrUl BGYYRB:LBrUr RBBBGR:LBrlu GYGGYR:LbULU GBRGYG:LbULu BRRGGG:LbUlu GRGBGB:LbUlr BGRYGR:LbuRl YGGYRR:LbuBR GGGYRR:LbubR BBGYYR:LbLRu BRGYGG:LbLRL BGBGGG:LbLbL GRGBGR:Lblur BRGBGR:Lblru BRRBRB:LbRUR BBGYGR:LbRlu BYRBGG:LbRlR YRRBRG:LbRBR GGBYRB:LbrUr YYYBYR:LbruL BBRYRG:LbrBr YRYYGG:lULRu RRYBGG:lULru BGBGYR:lUlUL YYYYRG:lUlRu YBGGGB:lUlBl BGRYRB:lUlBR GGRYRB:lUlbR BBYGYG:lURur GGYBGR:lUrLU YGBGRB:lUrlR YYBGRG:lUBlu RRRBRB:lUBlr RYGBYR:lUBrU GRRYYG:lUbuR GBRGGG:lUbLu GGYYYR:lUbRU YRRGYB:luLul YGYBGG:luLrU BYYGGG:luLBU BRYGGB:luLbu BBYBRG:lulUr YGGGYR:lulBL YRGBGR:luRLR YGBBRR:luRlR YGBGRR:luRlr YYYYYG:luRBU YYYBYG:lurBU BYYGRG:luBlU YRRBRR:luBlr GRRYYB:lubuR RBRBYB:lubur BBRGGB:lubLu YBYBGR:lubLr BYRGRB:lublu GBRYYB:lubRu RGRYGR:lRULU RRYYGG:lRULu GBBYRB:lRUbl BRYYGB:lRuLu RRYYRG:lRulU BGYBRB:lRlUR YGBBRG:lRlBR GBGBYR:lRBuR YRBGGG:lRBLr GGYYGB:lRbLU YYGGGB:lrULR RRGYGB:lrULr YGGGRB:lrUlR YBBGYG:lruRU BGBBGR:lruBL YGGBRR:lruBl YYYGGB:lrLUR RRYYGB:lrLUr YGBBGR:lrBuL YRBYGG:lrBLr RGGBRB:lrbUl RRRYRB:lBURl YYRGRB:lBUBl YBBGYR:lBUbU YRBGGB:lBuLu GBRYRR:lBulR YYRGYB:lBuBu GYGYGB:lBLRU GBBYRR:lBluR GYBYRR:lBlRu GBRYGG:lBlRl GGGYYR:lBRBu GGRYYR:lBRbu GRRYRG:lBRbl YGGGYB:lBrUR YYBGGG:lBrLR BBYYGB:lbULR YRYBGR:lbuLr YGRGYB:lbuBu BGGYGB:lbLRU GYYYGG:lbLbR BGRYRR:lbRul BBRYRR:lbRlu BGBYYR:lbRbu BGGBRR:lbrul YYYGGG:lbrLR YYGGRG:lbrlR BBYYYG:lbrBr BRYBRR:RULRU YGGBGB:RULRl YGBGGB:RULrl YRGBGB:RUlRL YRGBRB:RUlRl RYRBRG:RURuL RRGGYB:RURlR YGGYGB:RURbr YYBGYG:RUrul RYYGGG:RUrbu GBBYYR:RUBUl GBRYYR:RUBlU RBYBGR:RUBRU YGRGGR:RUbUr RYYBGG:RUbRu GYGGRB:RuLru RYRYGG:RulUL BGGGYB:Rulur GYGGYB:Rulru RBGBYR:RuRbl BYBGRG:RurLU BGYGRR:RurBL GBBYYG:RuBUl BGGYRB:RuBLu GYYGRR:RuBLr GBGYYG:RuBlU GYGYYB:RuBlu YBYBGB:RubuR GGBGRR:RubLr YRYBGG:RubRU BBBBRR:RubRL BGBGRR:RubrL YGGBRB:RLUbR RRGGRB:RLUbr YGGBGR:RLuRl YGYGGR:RLurl BYBGYR:RLruL YYYGGR:RLrul RBYYGG:RLrlR YRGGRB:RLbUr BYBBYG:RlURu RRGBRB:RlURl RYBGYR:RlUrU GRGBYB:RlUBR RBGGYB:RlUbr BYBGYG:RlurU YBBYYG:RluBU GRRBYR:RluBR RYGBRR:RlRul YRBBGG:RlRBL GRGBYR:RlBuR GYGBYR:RlBRu RRGYYR:RBUlU YYBGRB:RBUrL GYBGRR:RBuLr RYRGYR:RBurl RYRYYG:RBLbL RBGBYB:RBlUR RYBYRR:RBlul RRGYYB:RBlBU GBBBYG:RBlBR RGGYYB:RBlbU GBYGYG:RBRlR RGGGYR:RBrlu GYYGYG:RBrBl YRBGGR:RbUrU YBYYGR:RbUBU RGGYRB:RbuLu BBBBYR:RbulR YRRYGB:RbuBu GGYGRR:RbLru YRYGGG:RbLrl YRGGYB:RblUr GBGYYB:RblBU GGGYYB:RblbU GRRBYB:RbRUl RRGGGG:RbRbR GGYGYR:Rbrlu BYYGGB:rULRl RGRYRB:rULbr BRYGRB:rUlRl RBGYYG:rUlru BYYYGB:rUlrL BRGYRR:rUrLU GBGBYG:rUBul GBBGRG:ruLRU GBGYRG:ruLrU RRGGYR:rulBR GBGYYR:rulBr GBRGRG:ruRUL BBBGRG:ruRLU BYYGRB:ruRLu RBGGYR:ruBlR BGGGYR:rublR BRBGGG:rubRU BBYGGB:rubRu BRRBGG:rLUlu BYYGGR:rLRul YRGYRB:rLrBU YYYYRR:rLBru RBBYGG:rLBrl BGGBYB:rLbUL YGYBGB:rLblU RBGYYR:rlUrU BRRYGR:rlrLu BRBYGG:rlBrL YGRBRB:rlbUl YGYBRB:rlblU YRBYRG:rlbrl GGGBYB:rBUBl YGGBYB:rBUbl YGYYGB:rBUbr RBBGGG:rBuRU YYYYRB:rBLUr RBRBYG:rBLbL RBYGRG:rBlRl YBBBRG:rBlBl GGBGRB:rBRUL RGRYYB:rBrlU YRGYYB:rbUlr RRGBYB:rbUbl BRRBGB:rbuBu BRRGRB:rbLRU BBYGYR:rblRu GRGGRB:rbRUL BGBGGB:rbRbU RYRGYB:BULBL RBBGYR:BUlbU RRBYGB:BUrBr GYRYYB:BUBRl GRRBRB:BUBrL RGBBGR:BUbUr GBBGRR:BUbLU YRGGRG:BuLBU YRYGRB:BuLBu YBBYRR:BuLBR GGBBRR:BuLBr GBBBRR:BuLbr RGRYYG:BulRU YBYYRR:BulRl RRGGYG:BulBU GBYYYR:BulbR RBBYGR:Burbr BYYGYB:BuBul YRGBRR:BuBrL RYYGRB:BLuBu YYBBRG:BLRBR RYRBYG:BLrbL YGBBRB:BLBUr YGYYRR:BLBuR RYGGYR:BLbLu RGRYYR:BlURU RBRYYB:BlRBU RGGYYR:BlRBu GBYYGG:BlRBL BBYYRG:BlRBl YYGBGB:BlrUL BBRYYB:BlrUr GYYBGG:BlrBL BGRBYB:BlrbU BRBBRG:BlBlr YYBBGR:BRubR BYBYRG:BRlBl RBGYRR:BRBLu BBGYYB:BRBlU GYBBYG:BRbRl YYRBRB:BrUBL GYGBYB:BrUBl BGRGGB:BrUBR BRRYGB:BrUBr YYGBYB:BrUbl YRRBRB:BruLu BGBGGR:BruBR RRYYGR:BrBru GRRBGB:bULrl BRRGYB:bULBL BBGYYG:bURlu YYRBYB:bURlR BGBYGG:bURbu YGBBGG:bUrbu GRGBRB:bUrbL YRRBYB:bUrbl RYYYGR:bUbUR BRBGYR:buLbL BBYYGR:burBr BRGGRB:buBuL YBBBRR:bLUrU RRGGGB:bLUbl RBGGGR:bLubl GGYYRR:bLubR YBYBRR:bLubr YGYGRR:bLRur YRYBRG:bLRBR BYBGYB:bLbLU RRYBYG:blRbR GRYYRG:blBlR RBRYYR:bRLuL GYYGRG:bRLbr BGGYYB:bRlbU BBRYYR:bRlbu GYRGYG:bRlbr RRBBRG:bRbRL BYYBGR:brUbU BGYYGB:brBrU GGGGRR:ULuLul RGRBYR:ULuLru RBBYYG:ULuRBL RBRYYG:ULuRbL YBBYGG:ULuRbl BBRYGG:ULubRl GGRGYB:ULRBLr RRRBYB:ULRbLR YBYGRR:ULrUBR YYBBGG:ULruBl BBGGRG:ULrubR YBBGRG:ULrBuR GBGYGR:ULBURl BBBYRG:ULBubR GRRYRB:ULBlRL YYRBYG:ULBruL YBBGGG:ULbLuL BBBYGR:UlUlRl YYRGRG:UlUBUl GGGBGR:UlUBLr GGGYRG:UlRUlU RBBGGR:UlRUrL RGYYGR:UlRuLu BBBYRR:UlRbUl RYRBGB:UlRbLR YYBGGR:UlrULR GGGBRG:UlrUlU YBBGRR:UlrUlR BBBGGR:UlrURL BBRGYG:UlrBuR RBRGYR:UlrbRU YBRGGB:UlBRLr GBBYRG:UlBRlu YYRGGB:UlBrLR GRBBRG:UlBrlu BBRGGR:UlbUbL RBYYGR:UlbRUL YBRGGR:URULrl YBGGRR:URUrBL BBGGYR:URulur BYRGYB:URulrU GGGYGR:URuRur BRRGGB:URurbU YRYBGB:URubRU YBBBGR:URLURl RBBGYG:URLuLr YBYGGG:URLurl YBBGGR:URlUrL GGGGYR:URlUBr GYBBRG:URlRul YRRBGB:URlRBL YBYBGG:URbubR YGYGGB:URbLrl GGGYYG:UrUlrU BBGYRB:UruLrU YGRBGB:UruRUr BBBGYR:UrLURL BBYGRR:UrLUBR BBYGRG:UrLBuR RRRGGB:UrlRBL RGRYGB:UrlBrL RBRGGB:UrBuRU BBRYGB:UrBurU BGYYGR:UrBuru GGGGRB:UrblRl YBYYRG:UBLBuR GBBGYG:UBlUbU RGRBGG:UBRURU YBRGRG:UBRurL YGGBRG:UBrubL YYGBYR:UbURlR YYRBGG:UbUrbU RBRGYG:UbLubL YBYGRG:UbLRur YBRGYG:UbLbuL GRYBRG:Ublrlu GGGGYB:UbRlBr BBYYGG:UbruBr BRRYGG:uLUbRl GGGBYG:uLurLu YRYGRG:uLrUBR RRRYGB:uLrulr YYRBGB:uLruBl YRRGRB:uLrBuR RYRBGG:uLrbUl RYGGYB:uLbULU GBBBYR:ulUBur YYBGRR:ulUBlu YRRGGB:ulRuLr GGGYGB:ulRubL YYRGGG:ulrULR RRRGYB:ulrBuR YRRGYG:ulBrUR BRRYYG:ulBrUr YYGGGR:ulBrLR YRRBGG:uRLURl YRYGGB:uRLurl RBRYGG:uRLbUl BYGGYB:uRlUrU YRRGGG:uRlUrL YBYGGR:uRbLrl GRRBYG:uRblRU BBRYYG:urUlBr GGGBGB:urUrUR RRRBYG:urbUBl YGYYRB:uBulRl RYRGYG:uBLUbL YBRYGG:uBrBUr YBRBGG:ubLUlr GRRYGG:ubRuBu GBRYYG:LULuBR YRBBRG:LUlruL BBRGGG:LURlur YYYBRR:LURbRU RGBYGR:LUrUlr YYYGRG:LurUBR YYGGRB:LurBuR BRGGYB:LuBlul RBRGGG:LRbRlR RRRYYB:LrUbLr RRRGYG:LruLUR YYYBRG:lUlUrU YGYBGR:lUbrUL YYYBGR:lubLBr YYYGRB:lRulru BBBYYR:RULbUL YYYBRB:RuLbRu YYYBGG:RulRLU BBBYGG:RluLBU RRRYYG:BUbluR YYYBGB:BLbrlU BBBGRR:BRburL BBBYYG:buBRUl RRRBGB:blBULr YYYGRR:brBLRu YBRGGG:ULbLubL".split(' ').map(e=>e.split(':')));
export const C=[...faceColours];
const perms=a=>a.length?a.flatMap(x=>perms(a.filter(y=>y!==x)).map(p=>[x,...p])):[[]];
const even=p=>p.reduce((n,x,i)=>n+p.slice(i+1).filter(y=>y<x).length,0)%2===0;
const turnings=perms([0,1,2,3]).filter(even);
// The face that's towards you, in the order its colours are written.
export const face=stickers.filter(s=>s.face===3);
const key=(f,cs)=>f+':'+cs.map(c=>c.join('')).sort().join('/'),ids=new Map(stickers.map(s=>[key(s.face,s.corners),s.id]));
// The same nine places on every face, each way round.
const looks=turnings.map(p=>face.map(s=>ids.get(key(p[s.face],s.corners.map(c=>{const q=[0,0,0,0];c.forEach((v,i)=>q[p[i]]=v);return q})))));
export const shows=(cube,pattern)=>looks.some(l=>l.every((id,i)=>cube[id]===pattern[i]));
const tips=[0,1,2].map(a=>({name:'ulr'[a],tip:face.findIndex(s=>s.kind==='tip'&&s.bands[a]===2),next:face.findIndex(s=>s.kind==='centre'&&s.bands[a]===1)}));
const at=front.map(id=>face.findIndex(s=>s.id===id)),known=new Map();
// The fewest turns to a face, counting a point as one, or null if it can’t be made. Its big turns are the fewest to the six stickers that aren’t points, and those
// also settle which points are still wrong: one turn each. So the least over all twelve ways of holding it is the least there is. `goal` is how to hold a solved one.
function way(pattern){
 if(known.has(pattern))return known.get(pattern);let best=null;
 for(const p of turnings){
  const goal=p.map(i=>C[i].repeat(9)).join(''),back=c=>C[p.indexOf(C.indexOf(c))],path=table[at.map(i=>back(pattern[i])).join('')];if(path===undefined)continue;
  let cube=apply(goal,[...path].map(m=>m===m.toLowerCase()?m.toUpperCase()+"'":m)),moves=[...path].map(m=>m===m.toLowerCase()?m.toUpperCase()+"'":m),ok=true;
  for(const t of tips){const m=['',t.name,t.name+"'"].find(m=>(m?turn(cube,m):cube)[face[t.tip].id]===pattern[t.tip]);if(m===undefined){ok=false;break}if(m){cube=turn(cube,m);moves.push(m)}}
  if(ok&&(!best||moves.length<best.moves.length))best={goal,moves};
 }
 known.set(pattern,best);return best;
}
// Some are made with their colours going round the other way. What one of those can show is the mirror image of what the other can, turned the mirrored way.
const swap=s=>s.corners.map(c=>[c[0],c[2],c[1]].join('')).sort().join('/'),place=face.map(s=>s.corners.map(c=>c.slice(0,3).join('')).sort().join('/')),across=face.map(s=>place.indexOf(swap(s)));
const reflect=m=>({L:'R',R:'L',l:'r',r:'l'}[m[0]]||m[0])+(m[1]?'':"'");
export function make(pattern,other=false){
 if(!other)return way(pattern);const w=way(across.map(i=>pattern[i]).join(''));
 return w&&{goal:[0,2,1,3].map(f=>w.goal.slice(f*9,f*9+9)).join(''),moves:w.moves.map(reflect)};
}
// A picture is a list of puzzles, each pointing up or down. Places are in puzzle widths, with y going down.
const H=Math.sqrt(3)/2,mix=(w,ps)=>[0,1].map(d=>w.slice(0,3).reduce((n,v,i)=>n+v*ps[i][d],0)/3);
export function grid(inside,n){
 const out=[];for(let r=-n;r<n;r++)for(let c=-2*n;c<2*n;c++)for(const up of [true,false]){
  const x=c+r/2+.5,y=r*H,ps=up?[[x+.5,y],[x,y+H],[x+1,y+H]]:[[x+1,y+H],[x+1.5,y],[x+.5,y]],mid=mix([1,1,1],ps);
  if(inside(mid[0],mid[1]))out.push({up,ps,mid,cells:face.map(s=>s.corners.map(w=>mix(w,ps)))});
 }return out.sort((a,b)=>Math.round((a.mid[1]-b.mid[1])*3)||a.mid[0]-b.mid[0]);
}
const hex=n=>(x,y)=>Math.abs(y)<n*H&&Math.abs(y)+2*H*Math.abs(x)<2*n*H;
const up3=(x,y)=>y<4*H&&y-2*H*Math.abs(x)>-4*H,star=n=>(x,y)=>{const t=(a,b)=>b<n*H&&b-2*H*Math.abs(a)>-2*n*H;return t(x,y)||t(x,-y)};
// Each picture's puzzles, in the order its stickers are written.
export const shapes={pinwheel:grid(hex(1),2),star:grid(star(2),5),flower:grid(hex(3),4),mountain:grid(up3,5),fish:grid(hex(4),5),world:grid((x,y)=>Math.abs(y)<3*H&&Math.abs(y)+2*H*Math.abs(x)<10*H,6)};
// The shapes there are to draw on.
export const boards={6:shapes.pinwheel,24:grid(hex(2),3),54:shapes.flower};

// More pictures on the same boards, in the same sticker order.
Object.assign(shapes,{
 sun:boards[6],
 gem:boards[6],
 cube:boards[6],
 petals:boards[6],
 kite:boards[6],
 waves:boards[6],
 heart:boards[24],
 compass:boards[24],
 honey:boards[24],
 sail:boards[24],
 bow:boards[24],
 snow:shapes.star,
 flare:shapes.star,
 melon:boards[54],
 tree:shapes.mountain,
 volcano:shapes.mountain,
 ladybird:shapes.fish,
 sky:shapes.world
});

// The 36-piece boards belong to the gallery only. Keep the Draw boards and
// sticker order for saved drawings unchanged.
const blossom=shapes.flower.filter(t=>Math.hypot(...t.mid)<2.2);
const scene=grid((x,y)=>Math.abs(y)<2*H&&Math.abs(x)<2.25,4);
const peak=grid((x,y)=>y<4*H&&y-2*H*Math.abs(x)>-2*H,4);
Object.assign(shapes,{
 love:shapes.pinwheel,
 fir:shapes.pinwheel,
 crown:shapes.pinwheel,
 tulip:shapes.pinwheel,
 sloop:shapes.pinwheel,
 bug:shapes.pinwheel,
 peaklet:shapes.pinwheel,
 toad:shapes.pinwheel,
 tinyfish:shapes.pinwheel,
 tinybee:shapes.pinwheel,
 hut:shapes.pinwheel,
 ring:shapes.pinwheel,
 leaf:shapes.pinwheel,
 dart:shapes.pinwheel,
 spark:shapes.pinwheel,
 peaks:shapes.pinwheel,
 harlequin:shapes.pinwheel,
 yacht:scene,
 daisy:blossom,
 crab:scene,
 spruce:peak,
 puff:scene,
 duck:scene,
 facets:blossom,
 fox:scene,
 berries:scene,
 lava:peak,
 harvest:scene,
 medal:blossom,
 bat:scene,
 cap:scene,
 peach:scene,
 swirl:blossom,
 jelly:scene,
 heart36:scene,
 midnight:scene,
 tile:blossom,
 alps:peak,
 buggy:scene,
 cactus:scene,
 petalstar:blossom,
 owl:shapes.fish,
 beacon:shapes.fish,
 butterfly:shapes.fish,
 turtle:shapes.fish,
 planet:shapes.fish,
 rosette:shapes.fish,
 parrot:shapes.fish,
 dragon:shapes.fish,
 poppy:shapes.fish,
 rocket:shapes.fish,
 island:shapes.fish,
 orbit:shapes.fish,
 frog:shapes.fish,
 pagoda:shapes.fish,
 orchard:shapes.fish,
 whale:shapes.fish,
 sunburst:shapes.fish,
 castle:shapes.fish,
 moth:shapes.fish,
 lilypond:shapes.fish,
 sunset:shapes.fish,
 prism:shapes.fish
});

// Each row gives the outermost half-step from the centre. A pair leaves
// a space in the middle (e.g. the two ears). Preserve grid's sticker order.
// -1 skips a row to put the first triangle in the opposite orientation.
function outline(rows){
 return grid((x,y)=>{
  const row=rows[Math.floor(y/H)],col=Math.round(2*Math.abs(x));
  return Array.isArray(row)?row[0]<=col&&col<=row[1]:col<=row
 },rows.length+2)
}
const outer=hex(5),inner=hex(3),points=star(3),hole=star(1);
Object.assign(shapes,{
 northstar:grid((x,y)=>points(x,y)&&!hole(x,y),7),
 garland:grid((x,y)=>outer(x,y)&&!inner(x,y),6),
 sweetheart:outline([[4,4],[3,5],[2,6],[1,7],7,6,5,4,3,2,1,0]),
 kitten:outline([[6,6],[5,7],[4,8],8,8,7,6,5,2]),
 monarch:outline([[6,8],[3,9],8,7,4,5,[1,6],[2,5],[3,4]]),
 shuttle:outline([0,1,2,3,3,3,4,5,5,6,6,2,1,0]),
 diadem:grid((x,y)=>{
  const r=Math.floor(y/H),c=Math.round(2*Math.abs(x));
  return r>=0&&r<4?(c<=r||8-r<=c&&c<=[8,9,9,8][r]):c<=[7,7,7,5][r-4]
 },9),
 evergreen:outline([0,1,2,3,2,3,4,5,2,3,6,7,2,1]),
 fuji:outline([2,3,4,5,6,7,8,9]),
 jewel:outline([-1,1,2,3,4,5,6,6,5,4,3,2,1]),
 guppy:grid((x,y)=>{
  const r=Math.floor(y/H),c=Math.round(x*2);
  return Math.abs(c+2)<=[1,4,5,6,6,5,4,1][r]||r>0&&r<7&&c>=4+Math.abs(r-3.5)&&c<=9
 },10),
 clipper:outline([0,1,2,3,4,5,1,10,9,8])
});

// Inclusive half-step ranges from left to right, one pair per row.
// A single number means just that triangle.
function strips(...rows){
 return grid((x,y)=>{
  const span=rows[Math.floor(y/H)],i=Math.round(2*x);
  return Array.isArray(span)?span[0]<=i&&i<=span[1]:i===span
 },Math.max(5,rows.length+1))
}
// All eleven non-hexagonal ways to join six triangles, plus the fox
// silhouette pointing the other way to make a little rocket.
Object.assign(shapes,{
 snake:strips([1,2],[2,5]),
 sweet:strips(4,[1,4],1),
 duckling:strips([2,3],[0,3]),
 sub:strips(4,[1,5]),
 redboot:strips([0,1],[0,3]),
 twins:grid((x,y)=>Math.floor(y/H)===0?Math.abs(x-1.5)===.5:y>H&&y<2*H&&x>=.5&&x<=2,3),
 longboat:strips(4,[0,4]),
 cub:grid((x,y)=>y>0&&(y<H?Math.abs(x-0.5)===.5:y<2*H?x>=0&&x<=1:y<3*H&&x===.5),4),
 sapphire:strips([0,4],2),
 pencil:strips(2,[1,2],[0,1],0),
 sandglass:strips([1,3],[1,3]),
 spacepod:outline([0,1,[1,1]])
});
const littleStar=star(2);
Object.assign(shapes,{
 starframe:grid((x,y)=>littleStar(x,y)&&!hole(x,y),5),
 bunny:outline([[2,2],[1,2],2,3,3,3,1,0]),
 jellybell:outline([0,1,2,3,3,4,1,0]),
 flyagaric:outline([2,3,4,4,1,1]),
 owlet:outline([[4,4],[3,4],4,4,3,2]),
 stingray:strips(0,[-1,1],[-3,3],[-5,5],[-3,3],[-1,1],[0,1],[-1,0]),
 valentine:outline([[2,2],[1,2],3,3,3,2,1,0]),
 bloom:grid((x,y)=>y>0&&(y<H?x===0||Math.abs(x)===1:2*Math.abs(x)<=[3,3,2,1,2,2,0][Math.floor(y/H)-1]),9),
 airship:outline([2,3,3,2,1,1,1,1]),
 gown:outline([[2,2],3,2,1,2,3,3]),
 airplane:grid((x,y)=>{
  const r=Math.floor(y/H),i=Math.round(2*x);
  return r===1&&i===5||i>=[0,-1,-5,-4,-1,0][r]&&i<=[2,2,5,5,2,2][r]
 },7),
 sprucelet:outline([0,1,2,1,2,3,4,1])
});

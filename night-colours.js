// Data only for #167. No DOM, preference or canvas changes. Day stays in the
// original styles. Use the matching Night role only when Night is selected.
// Do not replace equal hex values globally. They can have different jobs.
// Keep the player's actual palette for stickers, scans, print and exports.
(root => {
  'use strict';
  const tint = (page, tile, strong) => ({page, tile, strong});
  const band = (colour, card) => ({colour, card});
  const families = (orange, neutral, coral, green, blue, yellow) =>
    ({orange, neutral, coral, green, blue, yellow});

  // Snapshot of the existing roles, including separate values for a hub,
  // a game and My Scrambles even where they have the same name.
  const day = {
    page:'#fff', panel:'#fff', raised:'#fff', line:'#c8cbd1', focus:'#195fb7',
    text:'#15181b', quiet:'#545961', secondary:'#454b54',
    button:'#f0f2f6', action:'#191b20', onAction:'#fff',
    right:'#0a6f54', rightPanel:'#d6f5dc', wrong:'#7c1d13', wrongPanel:'#ffe3df',
    aimPanel:'#d5f5e6', lessonMiss:'#fff3c4',
    home:{
      page:'white', bar:'white', text:'#15181b', line:'#e6e8ed',
      cardText:'#16181d', note:'#2b2f38',
      picker:'#eef0f5', pickerText:'#535a67', selected:'#16181d', selectedText:'#fff',
      cube:band('#85cffe','#bfe5ff'), solve:band('#ffe062','#fff1b0'), play:band('#ff8a7d','#ffc2ba')
    },
    shelf:{
      tile:families('#ffbb77','#eaedf3','#ffa69c','#a8edaa','#abe0ff','#ffe98d'),
      orangeCard:'#fff5ea', neutralCard:'#f6f7fa'
    },
    hubs:{
      game:tint('#eef0f5','#e4e7ee','#d5dae4'),
      default:tint('#eaf7ff','#d2eeff','#abe0ff'),
      solve:tint('#fff0e0','#ffe3c7','#ffbb77'),
      // v114 only. The own hub was removed in v116. Do not recreate it.
      own:tint('#fff8dc','#ffedb0','#ffe07a'),
      mosaic:tint('#eef0f7','#e4e7f0','#d5daea'),
      face:tint('#eef9ee','#d3f1d4','#a9eaab'),
      learn:tint('#e6f7f2','#d2f0e7','#93e2cb'),
      race:tint('#ffeeeb','#ffd9d3','#ffaea4')
    },
    games:{
      blindSpots:tint('#fff9df','#ffe98d','#ffe062'),
      chameleon:tint('#f1fae7','#baf1bd','#8cda80'),
      cubeSlider:tint('#fff2f0','#ffa69c','#fe7364'),
      draw:tint('#eef0f7','#dfe3ee','#c3cadb'),
      memoryCube:tint('#eefbf0','#a8edaa','#77e37a'),
      mosaics:tint('#eef0f7','#dfe3ee','#c3cadb'),
      parFiveScramble:tint('#eaf7ff','#bfe5ff','#40b4fd'),
      parFiveSolve:tint('#fff0e0','#ffd9b0','#ff962f'),
      plotTwist:tint('#ffe9f3','#fbd3e4','#f6c0da'),
      pyraminx:tint('#f3edff','#e3d8fa','#cdbbf3'),
      race:tint('#ffeeeb','#ffd9d3','#ffaea4'),
      rateMe:tint('#e6f7f2','#c5ece1','#7fd3bd'),
      solveACube:tint('#fff0e0','#ffbb77','#ff962f'),
      unfolded:tint('#eaf7ff','#b2dfff','#40b4fd')
    }
  };

  // Ordinary text and icons use text, quiet or secondary. Use onAction only
  // on action or the equivalent selected pair. Use line for control outlines,
  // focus outside the control, and right/wrong on their corresponding panels.
  // Give art a panel backing. Avoid filters on containers holding stickers.
  const night = {
    page:'#14171d', panel:'#1e232c', raised:'#292f3a', line:'#b0bac9', focus:'#a7d8ff',
    text:'#f2f4f8', quiet:'#d1d7e1', secondary:'#dce2eb',
    button:'#343c49', action:'#bfdbf5', onAction:'#162231',
    right:'#91e3b6', rightPanel:'#15382f', wrong:'#ffb7af', wrongPanel:'#47282b',
    aimPanel:'#18392e', lessonMiss:'#43371c',
    home:{
      page:'#14171d', bar:'#202b3b', text:'#f2f4f8', line:'#b0bac9',
      // On these brighter bands and cards use home.text, cardText and note
      // at full opacity. For control edges use focus, not the generic line.
      cardText:'#f2f4f8', note:'#eff1f5',
      picker:'#2a2d35', pickerText:'#d3d8e1', selected:'#bfdbf5', selectedText:'#162231',
      cube:band('#326891','#397299'), solve:band('#7a661c','#806b23'), play:band('#9d4c45','#aa534c')
    },
    shelf:{
      tile:families('#513722','#333c4b','#553538','#244433','#26425b','#514423'),
      orangeCard:'#362a21', neutralCard:'#252c36'
    },
    hubs:{
      game:tint('#191d24','#29313f','#394354'),
      default:tint('#151f2a','#22374a','#2b4a62'),
      solve:tint('#241e19','#412f20','#573b24'),
      // v114 only. The own hub was removed in v116. Do not recreate it.
      own:tint('#231f17','#39321f','#504324'),
      mosaic:tint('#191d25','#293241','#3a4455'),
      face:tint('#15221b','#213a2b','#2a4b38'),
      learn:tint('#12221f','#1d3933','#254a42'),
      race:tint('#271b1e','#43292c','#5c3639')
    },
    games:{
      blindSpots:tint('#231f16','#3b331d','#514225'),
      chameleon:tint('#192119','#2b3824','#39492f'),
      cubeSlider:tint('#261b1d','#42282a','#5e3637'),
      draw:tint('#191d25','#2b3240','#394356'),
      memoryCube:tint('#15221a','#1f3728','#2c4932'),
      mosaics:tint('#191d25','#2b3240','#394356'),
      parFiveScramble:tint('#151f2a','#22394e','#2a4962'),
      parFiveSolve:tint('#241e19','#402e21','#543a25'),
      plotTwist:tint('#251b23','#40273a','#59354b'),
      pyraminx:tint('#211c2c','#332b48','#443960'),
      race:tint('#271b1e','#43292c','#5c3639'),
      rateMe:tint('#12221f','#213831','#254a42'),
      solveACube:tint('#241e19','#412e20','#573921'),
      unfolded:tint('#151f2a','#22384e','#294964')
    }
  };
  const freeze = obj => {
    for (const child of Object.values(obj)) if (typeof child === 'object') freeze(child);
    return Object.freeze(obj);
  };
  // The renderer owns these. Do not clone, reset or recolour custom stickers.
  root.CubeColours = freeze({day, night, stickers: current => current});
})(globalThis);

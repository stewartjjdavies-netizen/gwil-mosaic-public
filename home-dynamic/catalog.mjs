// Isolated Home catalogue projection; not wired into the live app.
// The design JSON is the ordered reference, not an authority for route availability.
const puzzles=['3x3','2x2','pyraminx'];
const sections=['primary','daily','pictures','collection','games'];
const heights=['short','tall'];
const isKey=x=>typeof x==='string'&&/^[a-z][A-Za-z0-9]*$/.test(x);

export function validateCatalogue(data){
  if(!data||!Array.isArray(data.rows))throw Error('Catalogue rows required');
  const ids=new Set();
  for(const row of data.rows){
    if(!sections.includes(row.section)||!heights.includes(row.height)||
      (row.heightWhenPair!==undefined&&!heights.includes(row.heightWhenPair))||
      !Array.isArray(row.tiles)||row.tiles.length<1||row.tiles.length>3)throw Error('Invalid catalogue row');
    for(const tile of row.tiles){
      if(!isKey(tile.id)||ids.has(tile.id))throw Error('Invalid or duplicate tile ID: '+tile.id);
      ids.add(tile.id);
      if(!isKey(tile.icon)||!isKey(tile.family)||typeof tile.label!=='string'||!tile.label.trim()||
        !Array.isArray(tile.puzzles)||!tile.puzzles.length||new Set(tile.puzzles).size!==tile.puzzles.length||
        tile.puzzles.some(p=>!puzzles.includes(p)))throw Error('Invalid tile: '+tile.id);
    }
  }
  return ids;
}

// host.can(id,puzzle): true = available; false = known but unavailable;
// undefined/non-boolean or thrown error = unknown, fail closed and record a diagnostic.
// Preview route strings and mock-up state are intentionally never forwarded.
export function projectCatalogue(data,puzzle,host){
  validateCatalogue(data);
  if(!puzzles.includes(puzzle)||typeof host?.can!=='function')throw Error('Invalid puzzle or host capability');
  const rows=[],menu=[],unknown=[];
  for(const row of data.rows){
    const tiles=[];
    for(const tile of row.tiles){
      if(!tile.puzzles.includes(puzzle))continue;
      let can;
      try{can=host.can(tile.id,puzzle)}catch{can=undefined}
      if(can!==true){if(can!==false)unknown.push(tile.id);continue}
      const entry={id:tile.id,titleKey:'home.tile.'+tile.id,label:tile.label,icon:tile.icon,
        family:tile.family,iconByPuzzle:tile.iconByPuzzle===true,state:'enabled'};
      tiles.push(entry);menu.push(entry);
    }
    if(tiles.length)rows.push({section:row.section,height:tiles.length===2&&row.heightWhenPair?
      row.heightWhenPair:row.height,columns:tiles.length,tiles});
  }
  return {rows,menu,unknown};
}

export function assertKnownCatalogue(data,host){
  for(const puzzle of puzzles){
    const {unknown}=projectCatalogue(data,puzzle,host);
    if(unknown.length)throw Error('Unknown Home capabilities for '+puzzle+': '+unknown.join(', '));
  }
}

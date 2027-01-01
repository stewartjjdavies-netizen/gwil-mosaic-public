import assert from 'node:assert/strict';
import fs from 'node:fs';
import {validateCatalogue,projectCatalogue} from '../home-dynamic/catalog.mjs';
import {localise} from '../home-dynamic/words.mjs';
const data=JSON.parse(fs.readFileSync(new URL('../home-dynamic/design/tiles.json',import.meta.url),'utf8'));
validateCatalogue(data);
for(const [id,icon] of [['memoryCube','memory'],['plotTwist','plotTwist'],['blindSpots','blind'],['chameleon','chameleon']]){
 const tile=data.rows.flatMap(r=>r.tiles).find(t=>t.id===id);
 const all=id==='chameleon'?['3x3','2x2']:['3x3','2x2','pyraminx'];assert.deepEqual(tile.puzzles,all);assert.equal(tile.icon,icon);
 for(const puzzle of data.puzzles)for(const available of [false,undefined,true]){
  const menu=projectCatalogue(data,puzzle,{can:key=>key===id?available:false}).menu;
  assert.equal(menu.filter(item=>item.id===id).length,all.includes(puzzle)&&available===true?1:0);
 }
 for(const lang of ['en','cy','es','zh','ja'])assert.notEqual(localise({},lang)('tile.'+id),'tile.'+id);
}
console.log('2×2 Memory Cube, Plot Twist, Blind Spot and Chameleon Home capability/labels pass; absent until host indicates ready.');

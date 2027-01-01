// What's on Home, and where. This is the one place to change it.
//
// A door is one of the coloured sections. Its groups hold tiles, by the ids in design/tiles.json, in the order they're shown.
//  • Move a game: move its id to another group or door. It goes from the menu's list to match.
//  • Take one off: put its id in `hidden`. Just deleting it isn't enough: a tile nobody has placed turns up at the end of the
//    `rest` door, so that a new game can't be built and then never seen.
//  • Change a logo: add it to `logos`. A name is a drawing in stickers.mjs and pyraminx.mjs. Anything with a dot in it is a picture
//    file in this folder, and can be different for each puzzle: {'3x3':'brand/new.svg',any:'solve'}.
//  • Add a door: add it to `doors`, and its name as `door.<id>` and line as `door.<id>.line` in words.mjs.
// A tile that isn't ready for the puzzle being shown is left out, and so is a group with nothing in it.
// `show` is how a group looks: 'cards' two across, 'pictures' small ones side by side, 'rows' logo beside words.
// `art` is what's drawn on a closed door, in the order it's drawn: width, how far from the right and the top, and how far it leans,
// measured on a phone 390 wide. 'puzzle' is the cube that can be turned.
export const layout={
 doors:[
  {id:'cube',colour:'#85cffe',card:'#bfe5ff',logo:'myStats',
   art:{any:[{logo:'myStats',width:86,right:100,top:50,lean:-5},{logo:'myArt',width:96,right:22,top:50,lean:9}]},
   groups:[{show:'cards',tiles:['myScrambles','moveMaster','myStats','myArt']}]},
  {id:'solve',colour:'#ffe062',card:'#fff1b0',logo:'brand',
   art:{any:'puzzle'},
   groups:[{show:'cards',lead:'solve',tiles:['learn','rateMe','solveACube','race']}]},
  {id:'play',colour:'#ff8a7d',card:'#ffc2ba',logo:'chameleon',
   art:{any:[{logo:'chameleon',width:104,right:10,top:60},{logo:'mosaics',width:106,right:84,top:22,lean:-5}],
    '2x2':[{logo:'chameleon',width:106,right:24,top:60},{logo:'mosaics',width:110,right:66,top:18,lean:-5}],
    pyraminx:[{logo:'plotTwist',width:108,right:20,top:44},{logo:'mosaics',width:98,right:80,top:22,lean:-5}]},
   groups:[
    {name:'everyDay',show:'rows',tiles:['parFiveScramble','parFiveSolve']},
    {name:'pictures',show:'pictures',tiles:['mosaics','draw','oneFace']},
    {name:'games',show:'rows',tiles:['blindSpots','memoryCube','chameleon','plotTwist','cubeSlider','unfolded']}]}
 ],
 // The dark bar at the bottom: a button for each, with its five marks.
 today:{colour:'#16181d',tiles:[{id:'parFiveScramble',mark:'#40b4fd'},{id:'parFiveSolve',mark:'#ff962f'}]},
 rest:'play',
 hidden:[],
 logos:{mosaics:{'3x3':'gwil'}}
};

// The doors for one puzzle, from the tiles it has. Nothing here draws anything, so a mistake in the list above is caught by a test.
export function arrange(view,puzzle,plan=layout){
 const tiles=new Map(view.menu.map(t=>[t.id,t])),placed=new Set(plan.hidden);
 const doors=plan.doors.map(door=>({...door,
  art:door.art?.[puzzle]??door.art?.any??[],
  groups:door.groups.map(group=>({...group,tiles:group.tiles.filter(id=>!placed.has(id)&&tiles.has(id)&&placed.add(id)).map(id=>tiles.get(id))}))}));
 const over=[...tiles.values()].filter(t=>!placed.has(t.id)),rest=doors.find(d=>d.id===plan.rest)||doors.at(-1);
 if(over.length)(rest.groups.findLast(g=>g.show==='rows')||rest.groups.at(-1)).tiles.push(...over);
 for(const door of doors)door.groups=door.groups.filter(g=>g.tiles.length||g.lead);
 return {doors,today:plan.today.tiles.filter(t=>tiles.has(t.id)).map(t=>({...t,tile:tiles.get(t.id)}))};
}
// A tile's logo: the drawing's name, or a picture file.
export function logoOf(tile,puzzle,plan=layout){
 const own=plan.logos[tile.id];
 return (typeof own==='string'?own:own?.[puzzle]??own?.any)||tile.icon;
}

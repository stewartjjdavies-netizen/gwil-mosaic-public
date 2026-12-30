// Initial Pyraminx teaching milestone. Pure model advice, not a full
// beginner solution: match tips, then line up the axial centres.
// Once all four tips and centres are correct, edge teaching is not yet covered.
// The physical hold and inferred colour scheme are retained throughout.
import {axes,stickers,turn} from './model.mjs';
import {inspect} from './solver.mjs';

const pieces=[...axes].map((axis,i)=>{
  const centres=stickers.filter(s=>s.kind==='centre'&&s.bands[i]===1);
  const tips=stickers.filter(s=>s.kind==='tip'&&s.bands[i]===2);
  return {axis, pairs:centres.map(c=>({centre:c.id,tip:tips.find(t=>t.face===c.face).id}))};
});
const tipMatches=(cube,p)=>p.pairs.every(({centre,tip})=>cube[centre]===cube[tip]);
const centreMatches=(cube,goal,p)=>p.pairs.every(({centre})=>cube[centre]===goal[centre]);

// Returns a semantic stage and one turn in the player's present hold.
// Highlight IDs refer to the existing physical model, never a remapped cube.
// A host can localise the stage, axis and direction independently.
export function earlyLesson(cube){
  const input=inspect(cube);
  if(!input.ok)return {ok:false,reason:input.reason};
  const goal=input.goal;
  const progress={tips:pieces.filter(p=>tipMatches(cube,p)).length,
    centres:pieces.filter(p=>centreMatches(cube,goal,p)).length};
  const tip=pieces.find(p=>!tipMatches(cube,p));
  const centre=tip?null:pieces.find(p=>!centreMatches(cube,goal,p));
  const piece=tip||centre;
  if(!piece)return {ok:true,stage:cube===goal?'solved':'edges',goal,progress,
    milestoneComplete:true,solved:cube===goal,next:null};
  const stage=tip?'tips':'centres';
  const a=tip?piece.axis.toLowerCase():piece.axis;
  const move=[a,a+"'"].find(m=>tip?tipMatches(turn(cube,m),piece):centreMatches(turn(cube,m),goal,piece));
  if(!move)throw Error('Validated Pyraminx has no axial correction');
  const expected=turn(cube,move);
  const targets=piece.pairs.map(({centre,tip:t})=>({sticker:tip?t:centre,
    reference:tip?centre:null,colour:tip?cube[centre]:goal[centre]}));
  return {ok:true,stage,goal,progress,milestoneComplete:false,solved:false,next:{
    axis:piece.axis,move,direction:move.length===1?'clockwise':'anticlockwise',
    targets,expected
  }};
}

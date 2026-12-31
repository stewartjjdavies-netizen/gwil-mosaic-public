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
  // Prefer a displaced axial piece with an already-correct neighbour.
  // A reference must be on the same face and outside the moving layer.
  const aligned=pieces.filter(p=>centreMatches(cube,goal,p));
  const referenceFor=id=>aligned.flatMap(p=>p.pairs)
    .find(q=>stickers[q.centre].face===stickers[id].face)?.centre??null;
  const displaced=pieces.filter(p=>!centreMatches(cube,goal,p));
  const centre=tip?null:(displaced.find(p=>p.pairs.some(q=>referenceFor(q.centre)!==null))||displaced[0]);
  const piece=tip||centre;
  if(!piece)return {ok:true,stage:cube===goal?'solved':'edges',goal,progress,
    milestoneComplete:true,solved:cube===goal,next:null};
  const stage=tip?'tips':'centres';
  const a=tip?piece.axis.toLowerCase():piece.axis;
  const move=[a,a+"'"].find(m=>tip?tipMatches(turn(cube,m),piece):centreMatches(turn(cube,m),goal,piece));
  if(!move)throw Error('Validated Pyraminx has no axial correction');
  const expected=turn(cube,move);
  const targets=piece.pairs.map(({centre,tip:t})=>{
    if(tip)return {sticker:t,reference:centre,colour:cube[centre]};
    const reference=referenceFor(centre),colour=goal[centre];
    if(reference!==null)return {sticker:centre,reference,colour,
      reason:{kind:'matching-centre',stickers:[reference]}};
    // The tip opposite this face has the other three colours, in
    // every physical colour scheme and orientation. It is a genuine
    // visible reason even when no axial centres are aligned yet.
    const opposite=pieces[stickers[centre].face];
    return {sticker:centre,reference:null,colour,
      reason:{kind:'opposite-tip',axis:opposite.axis,
        stickers:opposite.pairs.map(q=>q.tip),missingColour:colour}};
  });
  const focus=targets.find(t=>t.reference!==null)||targets[0];
  return {ok:true,stage,goal,progress,milestoneComplete:false,solved:false,next:{
    axis:piece.axis,move,direction:move.length===1?'clockwise':'anticlockwise',
    targets,focus:focus.sticker,expected
  }};
}

import {axes,solved,stickers,moves,turn,apply} from '../pyraminx/model.mjs';
import {inspect} from '../pyraminx/solver.mjs';
import {earlyLesson} from '../pyraminx/early-lesson.mjs';
const check=(ok,message)=>{if(!ok)throw Error(message);};
const permutations=a=>a.length<2?[a]:a.flatMap((c,i)=>permutations(a.filter((_,j)=>j!==i)).map(p=>[c,...p]));
const colours=[...new Set(solved)];
let seed=908323;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;};
// Independent sticker checks: a tip matches if its face colour agrees
// with the axial centre adjoining it, irrespective of centre alignment.
const pieces=[...axes].map((axis,i)=>({
  tip:stickers.filter(s=>s.kind==='tip'&&s.bands[i]===2),
  centre:stickers.filter(s=>s.kind==='centre'&&s.bands[i]===1)
}));
function counts(cube,goal){
  return {tips:pieces.filter(p=>p.tip.every(t=>cube[t.id]===cube[p.centre.find(c=>c.face===t.face).id])).length,
    centres:pieces.filter(p=>p.centre.every(c=>cube[c.id]===goal[c.id])).length};
}
let starts=0,turns=0,edgeHandoffs=0,solvedEnds=0;
for(const scheme of permutations(colours)){
  const map=Object.fromEntries(colours.map((c,i)=>[c,scheme[i]]));
  for(let n=0;n<60;n++){
    const sequence=Array.from({length:n%21},()=>moves[(rand()>>>16)%moves.length]);
    let cube=[...apply(solved,sequence)].map(c=>map[c]).join('');
    const goal=inspect(cube).goal;
    let previous='tips',steps=0;
    while(true){
      const advice=earlyLesson(cube),actual=counts(cube,goal);
      check(advice.ok&&advice.goal===goal,'physical colour frame');
      check(advice.progress.tips===actual.tips&&advice.progress.centres===actual.centres,'independent sticker counts');
      if(advice.milestoneComplete){
        check(actual.tips===4&&actual.centres===4&&!advice.next,'complete only on all four of each');
        check(advice.solved===(cube===goal),'no false solved claim');
        check(advice.stage===(cube===goal?'solved':'edges'),'honest edge handoff');
        if(advice.solved)solvedEnds++;else edgeHandoffs++;
        break;
      }
      checkCentreReason(cube,advice);
      const {move,axis,expected,targets}=advice.next;
      check(advice.stage==='tips'||advice.stage==='centres','known stage');
      check(previous!=='centres'||advice.stage==='centres','tips stay matched during centre stage');
      previous=advice.stage;
      check(moves.includes(move)&&move[0].toUpperCase()===axis&&targets.length===3,'valid named move');
      check(expected===turn(cube,move)&&targets.every(t=>expected[t.sticker]===t.colour),'physical target replay');
      check(inspect(expected).goal===goal,'hold unchanged');
      const after=counts(expected,goal);
      if(advice.stage==='tips'){
        check(move[0]===move[0].toLowerCase(),'tip move only');
        check(after.tips===actual.tips+1&&after.centres===actual.centres,'one more tip');
        check([...cube].every((c,i)=>stickers[i].kind==='tip'||c===expected[i]),'no non-tip changed');
      }else{
        check(actual.tips===4&&after.tips===4&&after.centres===actual.centres+1,'one more centre; no lost tips');
        check(move[0]===move[0].toUpperCase(),'whole-layer turn');
      }
      cube=expected;turns++;steps++;check(steps<=8,'bounded milestone');
    }
    starts++;
  }
}
check(!earlyLesson('Y').ok,'bad length');
check(!earlyLesson('Y'.repeat(36)).ok,'bad counts');
check(earlyLesson(solved).stage==='solved','solved input');
check(earlyLesson(turn(solved,'u')).next.move==="u'",'one unmatched tip');
check(earlyLesson(turn(solved,'U')).next.move==="U'",'matched tips, one displaced centre');
check(edgeHandoffs>0&&solvedEnds>0,'both ending paths exercised');
console.log(starts+' starting positions across 24 colour schemes, '+turns+' verified teaching turns; '+edgeHandoffs+' edge handoffs, '+solvedEnds+' solved');


// Check physical reasons independently of the inferred goal. Exhaust
// all 81 axial configurations in each of the 24 colour schemes.
function checkCentreReason(cube,advice){
  if(advice.stage!=='centres')return;
  const {targets,focus,expected}=advice.next;
  check(targets.some(t=>t.sticker===focus),'focus identifies a target');
  let matches=0;
  for(const t of targets){
    const face=stickers[t.sticker].face;
    check(t.reason&&Array.isArray(t.reason.stickers),'every centre target has a reason');
    if(t.reference!==null){
      matches++;
      check(t.reason.kind==='matching-centre'&&t.reason.stickers.length===1&&t.reason.stickers[0]===t.reference,'explicit matching reason');
      check(stickers[t.reference].kind==='centre'&&stickers[t.reference].face===face,'same face');
      check(!targets.some(q=>q.sticker===t.reference),'reference is another piece');
      check(cube[t.reference]===t.colour&&expected[t.reference]===t.colour,'reference stationary and matches');
    }else{
      check(t.reason.kind==='opposite-tip'&&t.reason.axis===axes[face],'opposite vertex');
      const ids=t.reason.stickers,actual=pieces[face].tip.map(s=>s.id);
      check(ids.length===3&&new Set(ids).size===3&&ids.every(id=>actual.includes(id)),'actual opposite tip stickers');
      const coloursHere=new Set(ids.map(id=>cube[id]));
      check(coloursHere.size===3&&!coloursHere.has(t.colour)&&t.reason.missingColour===t.colour,'missing fourth colour');
      check(ids.every(id=>cube[id]===expected[id]),'opposite tip stationary');
    }
  }
  if(advice.progress.centres>0){
    check(matches>0,'aligned neighbour must supply at least one reference');
    check(targets.find(t=>t.sticker===focus).reference!==null,'prefer direct match for focus');
  }else check(matches===0,'no invented matching centre');
}
let axialCases=0,reasonTurns=0,zeroCentreCases=0;
for(const scheme of permutations(colours)){
  const mapping=Object.fromEntries(colours.map((c,i)=>[c,scheme[i]]));
  for(let n=0;n<81;n++){
    let state=solved;
    for(let i=0;i<4;i++){
      const k=Math.floor(n/3**i)%3;
      if(k)state=turn(state,axes[i]+(k===2?"'":''));
    }
    let cube=[...state].map(c=>mapping[c]).join('');
    if([0,1,2,3].every(i=>Math.floor(n/3**i)%3!==0))zeroCentreCases++;
    let steps=0;
    while(true){
      const advice=earlyLesson(cube);
      if(advice.milestoneComplete)break;
      check(advice.stage==='centres','axial moves keep tip matches');
      checkCentreReason(cube,advice);
      cube=advice.next.expected;reasonTurns++;
      check(++steps<=4,'axial reason milestone bounded');
    }
    axialCases++;
  }
}
check(zeroCentreCases===24*16,'all no-aligned configurations exercised');
console.log(axialCases+' exhaustive axial starts, '+reasonTurns+' centre turns with physical witnesses, '+zeroCentreCases+' no-aligned starts');

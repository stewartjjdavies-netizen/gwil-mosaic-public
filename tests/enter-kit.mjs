// The page for putting a puzzle in (enter.js), for the tests that go through it. `p` is a Playwright page.
import {flatFace} from '../pyraminx/input.mjs';
const box='.cs-enter ',F='URFDLB';
export const pressIn=async(p,action)=>{await p.click(box+`[data-action="${action}"]`);if(['colours','moves'].includes(action))await p.waitForSelector(box+`main[data-page=${action}]`)};
export const choose=async(p,puzzle)=>{const b=p.locator(box+`[data-action="puzzle-${puzzle}"]`);await b.waitFor();if(await b.getAttribute('aria-pressed')!=='true')await b.click();await p.waitForSelector(box+`main[data-puzzle="${puzzle}"]`)};
// Where the four sides' stickers are in the whole puzzle, in the order they're asked for.
const row=c=>Math.floor((c.points[0][1]+c.points[1][1]+c.points[2][1])),across=c=>c.points[0][0]+c.points[1][0]+c.points[2][0];
export const sideOrder=length=>length===36?[3,1,2,0].flatMap(f=>[...flatFace(f).cells].sort((a,b)=>row(a)-row(b)||across(a)-across(b)).map(c=>c.id)):[...'FRBL'].flatMap(f=>(length===54?[0,1,2,3,5,6,7,8]:[0,1,2,3]).map(i=>F.indexOf(f)*length/6+i));
export const ink=(p,c)=>p.click(box+`[data-ink="${c}"]`);
export const spot=async p=>+await p.getAttribute(box+'.cs-sq.on','data-at');
export const labels=p=>p.locator(box+'.cs-sq').evaluateAll(b=>b.map(x=>x.getAttribute('aria-label')).join());
export const typeSides=async(p,cube,from=0,to)=>{for(const i of sideOrder(cube.length).slice(from,to))await ink(p,cube[i])};
// Whatever it still asks for. Only a 3×3 does.
export const typeRest=async(p,cube)=>{let n=0;while(await p.locator(box+'.cs-sq.on').count()&&n++<30)await ink(p,cube[await spot(p)])};
export const typeIn=async(p,cube)=>{await typeSides(p,cube);await typeRest(p,cube)};
// From the first page to the end of it.
export const enterColours=async(p,puzzle,cube)=>{await choose(p,puzzle);await pressIn(p,'colours');await typeIn(p,cube);await pressIn(p,'yes')};
export const enterMoves=async(p,puzzle,moves,name)=>{await choose(p,puzzle);await pressIn(p,'moves');await p.fill(box+'textarea',moves);if(name)await p.fill(box+'form input',name);await p.click(box+'form .pill')};
// All the way out of it.
export const leaveEntry=async p=>{for(let n=0;n<4&&await p.locator('.cs-enter').count();n++){await pressIn(p,'back');await p.waitForTimeout(60)}};
// What the page says, with the entry page's own words if that's what's open.
export const words=async(p,host='#solveHost')=>await p.locator(box+'main').count()?p.innerText(box+'main'):p.innerText(host);
// One that's already been typed: on to its colours, over them, and yes.
export const enterTyped=async(p,puzzle='pyraminx')=>{await choose(p,puzzle);if(await p.locator(box+'main[data-page=ways]').count())await pressIn(p,'colours');await pressIn(p,'check');if(await p.locator(box+'[data-action=yes]').count())await pressIn(p,'yes')};

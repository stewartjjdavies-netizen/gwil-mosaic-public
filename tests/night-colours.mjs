// Run from any directory with node tests/night-colours.mjs.
// Data contract only. Pixel comparisons and computed styles belong to integration.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {ink, cubePaint} from '../home-dynamic/cubes.mjs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const sandbox = {};
vm.runInNewContext(read('night-colours.js'), sandbox);
assert.deepEqual(Object.keys(sandbox), ['CubeColours']);
const {day:d, night:n, stickers} = sandbox.CubeColours;
function checkTree(a, b) {
  assert(Object.isFrozen(a) && Object.isFrozen(b));
  assert.deepEqual(Object.keys(a).sort(), Object.keys(b).sort());
  for (const key of Object.keys(a)) {
    if (typeof a[key] === 'object') checkTree(a[key], b[key]);
    else {
      assert.match(a[key], /^(white|#[a-f0-9]{3}|#[a-f0-9]{6})$/);
      assert.match(b[key], /^#[a-f0-9]{6}$/);
    }
  }
}
checkTree(d, n);

// Check the existing Day declarations in context, including near matches.
const quest = read('quest.js'), shelf = read('library.js');
const layout = read('home-dynamic/layout.mjs'), css = read('home-dynamic/mount.css');
const has = (src, part) => assert(src.includes(part), 'Check Day declaration ' + part);
for (const part of [
  '.newHome){background:'+d.page+'}', '.questIntro{background:'+d.panel+';',
  '.aimPair .aimEnd{background:'+d.raised+';', '.played{background:none;border-color:'+d.line,
  'focus-visible{outline:3px solid '+d.focus, 'background:none;color:'+d.text+'}',
  '#installArea{color:'+d.quiet, '.dailyGuide{background:none;color:'+d.secondary,
  'border-radius:16px;background:'+d.button, '.action{background:'+d.action+';color:'+d.onAction+';',
  '.aimEnd{background:'+d.aimPanel+';box-shadow:inset 0 0 0 2px '+d.right,
  '.learnSay.good{background:'+d.rightPanel+'}', '.learnSay.miss{background:'+d.lessonMiss+'}'
]) has(quest,part);
has(shelf, '.error{background:'+d.wrongPanel+';color:'+d.wrong+';');
const h = d.home;
for (const part of ['background:'+h.page+';color:'+h.text+';', 'top:0;background:'+h.bar+';',
  'border-bottom:1px solid '+h.line+'}', 'background:'+h.picker+';max-width:100%',
  'color:'+h.pickerText+';white-space:', '[aria-pressed=true]{background:'+h.selected+';color:'+h.selectedText+'}'])
  has(css,part);
has(css, '.ch-solve{background:var(--card);border-radius:20px;text-align:left;color:'+h.cardText+'}');
has(css, '.ch-note{font-size:calc(13px*var(--t));line-height:1.28;color:'+h.note+'}');
const bands = ['cube','solve','play'];
for (const id of bands) has(layout, "id:'"+id+"',colour:'"+h[id].colour+"',card:'"+h[id].card+"'");
for (const [id,tile] of Object.entries(d.shelf.tile)) {
  const card = d.shelf[id+'Card'];
  has(shelf, '.family-'+id+'{--tile:'+tile+(card ? ';--card:'+card : '')+'}');
}
for (const [key,{page,tile,strong}] of Object.entries(d.hubs)) {
  const attr = key === 'default' ? '' : '[data-home='+key+']';
  // v114 quest.js line 3682. #165 removes the entire own hub.
  if (key === 'own' && !quest.includes(attr)) {
    assert.deepEqual([page,tile,strong],['#fff8dc','#ffedb0','#ffe07a']);
    continue;
  }
  const fallback = (prop,c) => key === 'game' ? 'var(--game-'+prop+','+c+')' : c;
  has(quest,'@@'+attr+'{--tile:'+fallback('tile',tile)+';--strong:'+fallback('strong',strong));
  const rule = quest.split('body:has(#solo'+(attr || '[data-home]')+':not([hidden]))').at(1);
  assert(rule, key);
  has(rule.split('}')[0], '{background:'+fallback('page',page));
}
const games = {blindSpots:'blind-spot', chameleon:'chameleon', cubeSlider:'cube-slider',
  draw:'draw-two', memoryCube:'memory-cube', mosaics:'mosaic-two', parFiveScramble:'par-five',
  parFiveSolve:'par-five', plotTwist:'plot-twist', pyraminx:'pyraminx', race:'race',
  rateMe:'rate-me', solveACube:'solve-a-cube', unfolded:'unfolded'};
assert.deepEqual(Object.keys(d.games).sort(), Object.keys(games).sort());
for (const [key,file] of Object.entries(games)) {
  const {page,tile,strong} = d.games[key];
  has(read('games/'+file+'.js'), "{page:'"+page+"',tile:'"+tile+"',strong:'"+strong+"'}");
}
const paint = ['#ed4147','#ff912c','#fff','#ffe03e','#11ba78','#1888ed'];
const col = {R:'#ed343e',O:'#ff871b',Y:'#ffdf32',G:'#10a465',B:'#1964cc',W:'#ffffff'};
has(quest, "paint=['"+paint.join("','")+"']");
has(read('index.html'), 'col={'+Object.entries(col).map(([k,v])=>k+":'"+v+"'").join(',')+'}');
for (const palette of [paint,col,ink,cubePaint,{...col,R:'#dd2122',O:'#ff8400'}]) {
  const before = structuredClone(palette), frozen = Object.isFrozen(palette);
  assert.equal(stickers(palette),palette);
  assert.deepEqual(palette,before);
  assert.equal(Object.isFrozen(palette),frozen);
}

// Compare unrounded ratios for the intended pairings, including quiet text.
function light(hex) {
  const [r,g,b] = hex.slice(1).match(/../g).map(pair => {
    const c = parseInt(pair,16)/255;
    return c <= 0.04045 ? c/12.92 : ((c+0.055)/1.055)**2.4;
  });
  return 0.2126*r + 0.7152*g + 0.0722*b;
}
let pairs = 0;
const worst = {3:Infinity,4.5:Infinity};
function check(fg,bg,min=4.5) {
  const a = light(fg), b = light(bg);
  const ratio = (Math.max(a,b)+0.05)/(Math.min(a,b)+0.05);
  assert(ratio >= min, fg+' on '+bg+' gives '+ratio+' below '+min);
  worst[min] = Math.min(worst[min],ratio);
  pairs++;
}
const stack = (bottom,middle,top) => assert(light(bottom)<light(middle) && light(middle)<light(top));
stack(n.page,n.panel,n.raised);
const surfaces = [n.page,n.panel,n.raised,n.button,n.rightPanel,n.aimPanel,n.wrongPanel,n.lessonMiss,
  n.home.page,n.home.bar,n.home.picker,...Object.values(n.shelf.tile),n.shelf.orangeCard,n.shelf.neutralCard];
for (const {page,tile,strong} of [...Object.values(n.hubs),...Object.values(n.games)]) {
  stack(page,tile,strong);
  surfaces.push(page,tile,strong);
}
for (const key of bands) {
  const {colour,card} = n.home[key];
  stack(n.home.page,colour,card);
  // Home has its own note and card colours. Keep each band distinct from
  // the page, and test its intended text and control pairs at full opacity.
  for (const bg of [colour,card]) {
    check(bg,n.home.page,3);
    for (const fg of [n.home.text,n.home.cardText,n.home.note]) check(fg,bg);
    for (const fg of [n.focus,n.action]) check(fg,bg,3);
  }
}
for (const bg of surfaces) {
  for (const fg of [n.text,n.quiet,n.secondary]) check(fg,bg);
  for (const fg of [n.line,n.focus,n.action]) check(fg,bg,3);
}
check(n.right,n.rightPanel);
check(n.right,n.aimPanel);
check(n.wrong,n.wrongPanel);
check(n.onAction,n.action);
check(n.home.text,n.home.page);
check(n.home.text,n.home.bar);
check(n.home.line,n.home.bar,3);
check(n.home.pickerText,n.home.picker);
check(n.home.selected,n.home.picker,3);
check(n.home.selectedText,n.home.selected);
console.log('Day roles and sticker identity passed. Night contrast:',pairs,'checks, minimum text',
  worst[4.5].toFixed(2),'controls',worst[3].toFixed(2));

// Home owns only its supplied container. The host owns URLs, settings and all game screens.
// Load the catalogue before mounting in browsers without JSON import attributes.
// Node's state tests import this module without a DOM; they provide their own data.
const catalogue=typeof document==='undefined'?undefined:await (async()=>{
  const response=await fetch(new URL('./design/tiles.json',import.meta.url));
  if(!response.ok)throw Error('Home catalogue unavailable: '+response.status);
  return response.json();
})();
import {projectCatalogue,puzzleOrder} from './catalog.mjs';
import {cubes,selected,storePut} from './puzzles.mjs';
import {localise} from './words.mjs';
import {pyraminx} from './pyraminx.mjs';
import {layout,arrange,logoOf} from './layout.mjs';
import {secrets,confetti,crown} from './secret.mjs';
export const homePuzzles=new Map([...cubes,['pyraminx',pyraminx]]);
export function availablePuzzles(data,host,registry=homePuzzles){
  return puzzleOrder(data,host).filter(id=>{
    if(!registry.has(id))return false;
    if(id!=='pyraminx')return true;
    try{return host.can('solve',id)===true}catch{return false}
  });
}

const make=(tag,cls='',text='')=>{
  const node=document.createElement(tag);
  if(cls)node.className='ch-'+cls;
  if(text)node.textContent=text;
  return node;
};
function button(cls,label,fn,text=label){
  const b=make('button',cls,text);
  b.type='button';b.setAttribute('aria-label',label);b.onclick=fn;
  return b;
}
function brand(name){
  const img=make('img','logo');
  img.src=new URL('./brand/'+name+'.svg',import.meta.url).href;
  img.alt='Cube Solve Play';return img;
}
// The section that's open, kept while the page is, so coming back from a game finds it as it was left.
let remembered=null;
// How big a door's name can be and still miss its picture: about half a letter's height for each letter, a whole one in Chinese or Japanese.
const fitted=(text,most,room)=>Math.min(most,Math.floor(room/[...text].reduce((n,c)=>n+(c>'\u2e80'?1:.56),0)));
// How much bigger than asked for this phone draws its words. Android can be set to do it, and it changes no other size.
function textScale(){
  const probe=make('div','','M');probe.style.cssText='position:absolute;visibility:hidden;font:100px/1 sans-serif;padding:0;border:0;height:auto';
  try{document.body.append(probe);const z=probe.offsetHeight/100;return z>=.5&&z<=4?z:1}catch{return 1}finally{probe.remove()}
}
// Something to scan: a face in a frame, with as many stickers as the puzzle has.
function scanPicture(puzzle){
  const c=['#fe7364','#40b4fd','#ffe062','#77e37a','#ff962f','#fe7364','#40b4fd','#ffe062','#77e37a'];
  const square=n=>c.slice(0,n*n).map((v,k)=>`<rect x="${20+k%n*57/n}" y="${20+Math.floor(k/n)*57/n}" width="${57/n-1.5}" height="${57/n-1.5}" rx="3.5" fill="${v}"/>`).join('');
  const face=puzzle==='pyraminx'?'<path d="M48 16 82 76H14Z" fill="#fff" stroke="#fff" stroke-width="7" stroke-linejoin="round"/>'+[[48,16,0],[36.7,36,0],[59.3,36,0],[48,36,1],[25.3,56,0],[48,56,0],[70.7,56,0],[36.7,56,1],[59.3,56,1]].map(([x,y,down],k)=>`<path d="${down?`M${x} ${y+17.5}l-8.5-15h17Z`:`M${x} ${y+2.5}l8.5 15h-17Z`}" fill="${c[k%4]}" stroke="${c[k%4]}" stroke-width="1.5" stroke-linejoin="round"/>`).join(''):
    '<rect x="17" y="17" width="62" height="62" rx="9" fill="#fff"/>'+square(puzzle==='2x2'?2:3);
  const span=make('span','scan');
  span.innerHTML='<svg viewBox="0 0 96 96" aria-hidden="true"><path d="M6 24V14a8 8 0 0 1 8-8h10M72 6h10a8 8 0 0 1 8 8v10M90 72v10a8 8 0 0 1-8 8H72M24 90H14a8 8 0 0 1-8-8V72" fill="none" stroke="#16181d" stroke-width="5" stroke-linecap="round"/>'+face+'</svg>';
  return span;
}
// The existing game styles #solo button and translates text in the light DOM.
// Keep these controls isolated and register only the two uniquely named font faces.
const mounted=new WeakMap(), loaded=new WeakSet();
function loadFonts(doc){
  if(loaded.has(doc)||!doc.fonts||typeof FontFace!=='function')return;
  for(const weight of ['400','700']){
    const url=new URL('./fonts/poppins-'+weight+'.woff2',import.meta.url);
    const face=new FontFace('CSPPoppins','url("'+url+'")',{weight,display:'swap'});
    doc.fonts.add(face);
  }
  loaded.add(doc);
}
export function mount(element,host,{data=catalogue,registry=homePuzzles,styles,plan=layout}={}){
  if(!element||typeof host?.go!=='function'||typeof host.can!=='function'||typeof host.puzzles!=='function')
    throw Error('Home requires a container and puzzles, can and go callbacks');
  const inlineStyles=styles!==undefined;
  if(inlineStyles&&(typeof styles!=='string'||!styles.trim()))throw Error('Home stylesheet unavailable');
  function available(){
    const ids=availablePuzzles(data,host,registry);
    if(!ids.length)throw Error('No registered Home puzzle is available');
    return ids;
  }
  let order=available();
  mounted.get(element)?.close();
  loadFonts(element.ownerDocument);
  const container=make('div','host'),shadow=container.attachShadow({mode:'open'});
  // The host has already fetched the stylesheet; avoid a second network request.
  const css=make(inlineStyles?'style':'link');
  if(inlineStyles)css.textContent=styles;
  else{css.rel='stylesheet';css.href=new URL('./mount.css',import.meta.url).href;}
  const root=make('section');root.className='csp-home';
  const header=make('div','header'), picker=make('div','picker'), doors=make('div','doors'), today=make('section','today');
  const panel=make('dialog','dialog');
  const message=make('p','message'),announcement=make('span','status');
  message.hidden=true;message.setAttribute('role','status');announcement.setAttribute('aria-live','polite');
  let store;
  try{store=host.storage===undefined?window.localStorage:host.storage}catch{}
  let closed=false,game,board,canvas,view,home,t,party;
  let id=selected(order,store),quietMode=false,open=plan.doors.some(d=>d.id===remembered)?remembered:null;
  const secret=secrets(store);
  const quiet=()=>quietMode||window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const games=new Map();
  const ready=()=>typeof host.updateReady==='function'?host.updateReady():host.updateReady===true;
  const name=pid=>t('puzzle.'+pid,instance(pid).label());
  function instance(pid){
    if(!games.has(pid)){
      const g=registry.get(pid)(pid,store,quiet,k=>t(k));
      // A secret solve is there to be found again next time, and shown to somebody else.
      if(g.solved)g.reset();
      games.set(pid,g);
    }
    return games.get(pid);
  }
  function can(key){
    try{return host.can(key,id)===true}catch{return false}
  }
  function feedback(key){message.hidden=!key;message.textContent=key?t(key):''}
  function persisted(ok){feedback(ok===null?'limit':!ok?'saveError':null)}
  function dispatch(key,ctx={puzzle:id}){
    if(closed)return;
    if(panel.open)panel.close();
    if(key!=='settings'&&!can(key)){feedback('unavailable');return}
    host.go(key,ctx);
  }
  function solve(){dispatch('solve')}
  function turn(move,fraction=0){
    if(closed||party)return;
    // Turned from the menu while a section is open: go back to where the puzzle can be seen.
    if(!board)openDoor(null);
    board?.settle();
    const from=game.position,result=game.move(move);
    persisted(result);
    if(result===null){board?.show(from);return}
    const turned=board?.animate(from,move,game.position,fraction),solved=game.solved;
    if(solved){const pid=id,fresh=secret.add(pid);Promise.resolve(turned).then(()=>{if(!closed&&id===pid)celebrate(pid,fresh?secret.found.length:0)})}
    else announcement.textContent=move.replace("'",'′');
    puzzleTools();
  }
  function choose(next){
    if(next===id||closed||party)return;
    id=next;storePut(store,'selected',id);
    redraw();
    announcement.textContent=name(id);
  }
  function shift(dir){if(order.length>1)choose(order[(order.indexOf(id)+dir+order.length)%order.length])}
  // Keyboard focus stays on the same control when the page is drawn again.
  function keepFocus(run){
    const key=shadow.activeElement?.dataset.focus;run();
    if(key)root.querySelector('[data-focus="'+key+'"]')?.focus({preventScroll:true});
  }
  // A logo: one of the drawings, or a picture file named in layout.mjs.
  function logo(what){
    if(!what.includes('.'))return game.icon(what);
    const img=make('img','file');img.src=new URL('./'+what,import.meta.url).href;img.alt='';return img;
  }
  const byId=new Map(data.rows.flatMap(row=>row.tiles.map(tile=>[tile.id,tile])));
  const logoFor=key=>byId.has(key)?logoOf(byId.get(key),id,plan):key;
  function renderPicker(){
    picker.hidden=order.length<2;picker.setAttribute('role','group');picker.setAttribute('aria-label',t('choose'));
    picker.replaceChildren(...order.map(pid=>{
      const b=button('pick',name(pid),()=>choose(pid),pid==='pyraminx'?t('puzzle.pyraminx'):pid.replace('x','×'));
      b.dataset.focus='pick-'+pid;b.dataset.puzzle=pid;b.setAttribute('aria-pressed',String(pid===id));return b;
    }));
  }
  function openDoor(next){
    if(closed||party||next===open)return;
    const tops=new Map([...doors.children,today].map(d=>[d.dataset.door,d.getBoundingClientRect().top]));
    open=remembered=next;message.hidden=true;
    keepFocus(()=>{renderDoors();renderToday()});
    if(root.getBoundingClientRect().top<-1)root.scrollIntoView({block:'start'});
    if(quiet())return;
    // Each one slides from where it was. The ones below are drawn on top, so nothing needs to change size.
    for(const d of [...doors.children,today]){
      const was=tops.get(d.dataset.door);if(was===undefined||!d.animate)continue;
      const by=was-d.getBoundingClientRect().top;
      if(Math.abs(by)>1)d.animate([{transform:'translateY('+by+'px)'},{transform:'none'}],{duration:280,easing:'cubic-bezier(.2,.8,.2,1)'});
    }
    doors.querySelector('.ch-inside')?.animate?.([{opacity:0},{opacity:1}],{duration:220,easing:'ease-out'});
  }
  function puzzleTools(){const b=doors.querySelector('.ch-putback');if(b)b.hidden=!game.changed||game.solved}
  function renderPuzzle(door){
    canvas=make('canvas','cube');canvas.setAttribute('role','img');
    const back=button('putback',t('putBack'),()=>{board.settle();persisted(game.reset());board.show(game.position);puzzleTools()},'↺');
    door.append(canvas,back);
    board=game.board(canvas,turn,()=>{},{room:16,edge:3,onTap:()=>openDoor(door.dataset.door)});
    board.show(game.position);
  }
  function picture(door,art){
    for(const {logo:what,width,right,top,lean=0,flip} of art){
      const img=logo(logoFor(what));if(!img)continue;
      img.classList.add('ch-art');
      img.style.cssText='width:calc('+width+'*var(--u));right:calc('+right+'*var(--u));top:calc('+top+'*var(--u));transform:rotate('+lean+'deg)'+(flip?' scaleX(-1)':'');
      door.append(img);
    }
  }
  function group(g){
    const part=make('div','group');part.dataset.show=g.show;
    if(g.name)part.append(make('h3','heading',t(g.name)));
    const list=make('div','tiles');
    if(g.lead==='solve'&&can('solve')){
      const label=t('solveMine.'+id),b=button('solve',label,solve,''),copy=make('span','copy');
      copy.append(make('b','title',label),make('small','sub',t(id==='pyraminx'?'hint.solve.pyraminx':'hint.solve')));
      b.append(copy,scanPicture(id));b.dataset.focus='solve';list.append(b);
    }
    list.append(...g.tiles.map(tile=>activity(tile,false,g.show)));
    list.dataset.count=g.tiles.length;
    // Two rows of pictures with a name under each, as even as they can be.
    if(g.show==='icons'){const n=g.tiles.length,first=Math.floor(n/2);[...list.children].forEach((b,i)=>{const row=n<4?n:i<first?first:n-first;b.style.gridColumn='span '+12/row;b.dataset.row=row})}
    part.append(list);return part;
  }
  function renderDoors(){
    board?.close();board=canvas=null;
    doors.replaceChildren(...home.doors.map((d,k)=>{
      const door=make('section','door'),title=t('door.'+d.id),inside=d.id===open;
      door.dataset.door=d.id;const shade=c=>root.dataset.night&&globalThis.CubeNight?.on?globalThis.CubeNight.ground(c):c;door.style.cssText='--door:'+shade(d.colour)+';--card:'+shade(d.card);
      door.dataset.state=open?inside?'open':'strip':'closed';
      const h=make('h2','doorname'),b=button('doorhead',title,()=>openDoor(inside?null:d.id),'');
      b.dataset.focus='door-'+d.id;b.setAttribute('aria-expanded',String(inside));
      const word=make('span','doortitle',title);
      if(!open)word.style.fontSize='calc('+fitted(title,60,176)+'*var(--u)/var(--z,1))';
      b.append(word);h.append(b);door.append(h);
      if(!open){
        const line=t('door.'+d.id+'.line'),left=d.left&&progress(d.left);
        b.setAttribute('aria-label',title+'. '+line+(left?'. '+left:''));b.append(make('span','doorline',line));
        if(left)b.append(make('span','left',left));
        if(d.art==='puzzle')renderPuzzle(door);else picture(door,d.art);
      }else if(inside){
        b.append(make('span','shut','✕'));
        const body=make('div','inside');body.append(...d.groups.map(group));door.append(body);
      }else{
        const img=logo(logoFor(d.logo));if(img)b.append(img);
        b.append(make('span','go','›'));
      }
      return door;
    }));
    if(board)puzzleTools();
  }
  // One slim strip: the days in a row and the secret solves. Until there are days to count it says what's new, and leads to it.
  function renderToday(){
    let now=null;try{now=host.today?.(id)||null}catch{}
    const to=home.doors.find(d=>d.id===home.today.opens),here=open===to?.id;
    const days=now?.days,words=days?t(days===1?'day':'days').replace('{n}',days):here||!to?'':t('everyDay.line');
    const found=secret.found.filter(p=>order.includes(p)||registry.has(p));
    today.dataset.door='today';today.style.setProperty('--door',home.today.colour);today.replaceChildren();
    today.hidden=!words&&!found.length;
    if(words){
      const line=here||!to?make('span','streak'):button('streak',words,()=>openDoor(to.id),'');
      if(days)line.append(make('span','flame','🔥'));
      line.append(make('b','todayname',words));
      if(!here&&to){line.append(make('span','go','›'));line.dataset.focus='today'}
      if(days)line.setAttribute('aria-label',words);
      today.append(line);
    }
    if(found.length)today.append(badge(found,()=>celebrate(found.at(-1),found.length,true)));
  }
  function five(marks){
    const row=make('span','five');row.setAttribute('aria-hidden','true');
    row.append(...marks.map(on=>{const i=make('i');if(on)i.dataset.on='';return i}));return row;
  }
  const finished=pid=>{const img=instance(pid).icon('solve');img?.classList.add('ch-tiny');return img};
  function badge(found,run){
    const whole=found.length>=3,b=run?button('badge',t('secret.badge').replace('{n}',found.length),run,''):make('span','badge');
    b.dataset.found=Math.min(3,found.length);if(run)b.dataset.focus='badge';
    for(const pid of whole?['3x3']:found.slice(0,2)){const img=finished(pid);if(img)b.append(img)}
    if(whole){const c=make('span','crown');c.innerHTML=crown;b.append(c)}
    return b;
  }
  // `level` is how many have now been found, or 0 for one they'd found before.
  function celebrate(pid,level,again=false){
    if(closed||party)return;
    if(panel.open)panel.close();
    const top=level>=3,show=make('div','party');show.dataset.level=Math.max(1,Math.min(3,level));
    const air=make('canvas','air'),spot=make('div','spot'),star=make('canvas','star'),card=make('div','won');
    air.setAttribute('aria-hidden','true');star.setAttribute('aria-hidden','true');
    const title=t(top?'secret.all':'secret'),line=t(top?'secret.all.line':level?'secret.'+level:'secret.again');
    spot.append(star);if(top){const c=make('span','bigcrown');c.innerHTML=crown;spot.append(c)}
    const words=make('span','copy');words.append(make('b','title',title),make('small','sub',line));
    card.append(badge(level?secret.found.slice(0,level):[pid]),words);
    show.append(air,spot,card);root.append(show);
    // The puzzle that was solved, or for the crown the 3×3, turned by its own board with nothing able to touch it.
    const g=instance(top&&again?'3x3':pid),shown=g.board(star,()=>{},()=>{},{room:16,edge:4});shown.show(g.done);
    // Each celebration only ever ends itself, in case Home is redrawn and another is opened straight away.
    let stop=()=>{};const me=party={end};
    // The key that closes it does nothing else, or Enter on the badge would only open it again.
    const key=e=>{e.preventDefault();e.stopPropagation();end()};
    const timer=setTimeout(end,top?7500:5200),
      // Not straight away, or the end of the last turn would close it.
      listen=setTimeout(()=>{show.onclick=end;window.addEventListener('keydown',key,true)},500);
    function end(){
      if(party!==me)return;party=null;clearTimeout(timer);clearTimeout(listen);stop();shown.close();window.removeEventListener('keydown',key,true);show.remove();
      if(!closed){keepFocus(renderToday);puzzleTools()}
    }
    announcement.textContent=title+' '+line;
    try{host.cheer?.(Math.max(1,level))}catch{}
    if(quiet())return;
    shown.spin(top?2600:2100);
    const box=spot.getBoundingClientRect();stop=confetti(air,Math.max(1,Math.min(3,level)),[box.left+box.width/2,box.top+box.height/2]);
    spot.animate?.([{transform:'scale(.55)'},{transform:'scale(1.12)',offset:.45},{transform:'scale(1)'}],{duration:620,easing:'ease-out'});
    card.animate?.([{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],{duration:320,delay:260,fill:'backwards',easing:'ease-out'});
    if(top)spot.querySelector('.ch-bigcrown').animate?.([{opacity:0,transform:'translate(-50%,-260px) rotate(-30deg)'},{opacity:1,transform:'translate(-50%,8px) rotate(4deg)',offset:.75},{transform:'translate(-50%,0) rotate(-7deg)',opacity:1}],{duration:800,delay:1900,fill:'backwards',easing:'cubic-bezier(.3,0,.4,1)'});
  }
  // Progress comes from the game, never from a second Home store.
  function progress(key){
    try{
      const note=host.note?.(key,id);
      return typeof note==='string'?note.trim():'';
    }catch{return ''}
  }
  function activity(entry,menu=false,look=''){
    const label=t(entry.titleKey.slice('home.'.length),entry.label);
    const b=button(menu?'item':'tile',label,()=>dispatch(entry.id),'');
    b.dataset.action=entry.id;if(!menu)b.dataset.focus='tile-'+entry.id;
    const what=logoOf(entry,id,plan),image=logo(menu&&what==='race'?'raceLight':what);
    if(image)b.append(image);
    const copy=make('span','copy');copy.append(make('b','title',label));
    if(!menu&&!['pictures','icons'].includes(look)){
      // How far they've got if there's anything to say, and otherwise what it is.
      const note=progress(entry.id),key='hint.'+entry.id,hint=t(key+'.'+id,t(key,' ')).trim();
      let marks=false,five5=null;
      if(look==='rows')try{const now=host.today?.(id);marks=!!now?.marks?.[entry.id];if(now?.played)five5=now.marks?.[entry.id]}catch{}
      if(five5){copy.append(five(five5));b.setAttribute('aria-label',label+' · '+five5.filter(Boolean).length+' / '+five5.length)}
      else if(note&&!marks||hint){copy.append(make('small',note&&!marks?'note':'sub',note&&!marks?note:hint));b.setAttribute('aria-label',label+' · '+(note&&!marks?note:hint))}
    }else if(!menu){const note=progress(entry.id);if(note)b.setAttribute('aria-label',label+' · '+note)}
    b.append(copy);return b;
  }
  function menuButton(label,run,icon){
    const b=button('item',label,run);
    const picture=icon&&game.icon(icon);
    if(picture)b.prepend(picture);
    return b;
  }
  function showMenu(options){
    if(closed||party)return;
    const heading=options?t('options'):t('menu');
    panel.setAttribute('aria-label',heading);
    panel.classList.toggle('ch-drawer',!options);
    const bar=make('div','bar');
    bar.append(options?make('h2','heading',heading):brand('logo-horizontal'),button('close',t('close'),()=>panel.close(),'×'));
    panel.replaceChildren(bar);
    const settings=()=>dispatch('settings');
    if(!options){
      if(can('solve'))panel.append(menuButton(t('solveMine.'+id),solve,'brand'));
      // The same sections as Home, in the same order.
      for(const d of home.doors){
        const tiles=d.groups.flatMap(g=>g.tiles);if(!tiles.length)continue;
        panel.append(make('h3','group',t('door.'+d.id)),...tiles.map(tile=>activity(tile,true)));
      }
      panel.append(menuButton(t('settings'),settings,'info'));
    }else{
      if(ready())panel.append(menuButton(t('update'),settings,'info'));
      panel.append(make('h3','group',name(id)));
      function change(run){
        panel.close();openDoor(null);board?.settle();persisted(run());board?.show(game.position);puzzleTools();
        announcement.textContent=name(id);
      }
      if(game.canUndo)panel.append(menuButton(t('undo'),()=>change(()=>game.undo())));
      panel.append(menuButton(t('reset'),()=>change(()=>game.reset()),'brand'));
      const controls=make('details','controls');
      controls.append(make('summary','summary',t('controls')));
      const keys=make('div','keys');
      for(const m of game.allowed)keys.append(button('key',m.replace("'",'′'),()=>{panel.close();turn(m)}));
      controls.append(keys);panel.append(controls);
      const motion=menuButton(t('motion'),()=>{
        quietMode=!quietMode;
        motion.setAttribute('aria-pressed',String(quietMode));
      },'motion');
      motion.setAttribute('aria-pressed',String(quietMode));panel.append(motion);
      for(const k of ['language','about'])if(can(k))panel.append(menuButton(t(k),()=>dispatch(k),k==='about'?'info':null));
      panel.append(menuButton(t('settings'),settings,'help'));
    }
    panel.showModal();panel.scrollTop=0;
  }
  panel.onclick=e=>{if(e.target===panel){
    const r=panel.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close();
  }};
  root.onkeydown=e=>{
    if(closed||panel.open||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey||party)return;
    if(e.key==='Escape'&&open){e.preventDefault();openDoor(null)}
    else if((e.key==='ArrowLeft'||e.key==='ArrowRight')&&shadow.activeElement?.closest('.ch-picker')){e.preventDefault();shift(e.key==='ArrowLeft'?-1:1);picker.querySelector('[aria-pressed=true]')?.focus()}
  };
  function redraw(){
    if(closed)return;
    const ids=available();
    order=ids;
    if(!order.includes(id))id=order[0];
    if(panel.open)panel.close();
    panel.replaceChildren();
    party?.end();board?.close();board=canvas=null;
    root.style.setProperty('--z',textScale());
    root.lang=(typeof host.language==='function'?host.language():host.language)||document.documentElement.lang||'en';
    t=localise(host,root.lang);
    game=instance(id);
    view=projectCatalogue(data,id,host);home=arrange(view,id,plan);
    const menu=button('menu',t('menu'),()=>showMenu(false),'');
    const more=button('more',t('options'),()=>showMenu(true),'•••');
    for(const el of [menu,more])el.setAttribute('aria-haspopup','dialog');
    menu.dataset.focus='menu';more.dataset.focus='more';
    if(ready()){
      more.dataset.update='true';more.setAttribute('aria-label',t('options')+' · '+t('update'));
    }
    // Night mode, from Settings: the top goes dark, to match the strip at the bottom.
    const night=typeof host.night==='function'&&!!host.night();
    if(night)root.dataset.night='true';else delete root.dataset.night;
    keepFocus(()=>{header.replaceChildren(menu,brand(night?'wordmark-light':'wordmark'),more);renderPicker();renderDoors();renderToday()});
  }
  function close(){
    if(closed)return;
    closed=true;party?.end();board?.close();
    if(panel.open)panel.close();
    games.clear();container.remove();mounted.delete(element);
  }
  const api=Object.freeze({redraw,close});
  root.append(header,picker,message,doors,today,announcement,panel);
  if(!inlineStyles){
    root.style.visibility='hidden';
    const reveal=()=>{root.style.visibility=''};
    css.addEventListener('load',reveal,{once:true});css.addEventListener('error',reveal,{once:true});
  }
  shadow.append(css,root);element.append(container);
  try{redraw();mounted.set(element,api)}catch(error){close();throw error}
  return api;
}
export const CubeHome=Object.freeze({mount});

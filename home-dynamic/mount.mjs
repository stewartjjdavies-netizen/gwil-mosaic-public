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
export function mount(element,host,{data=catalogue,registry=homePuzzles,styles}={}){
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
  const header=make('div','header'), stage=make('div','stage'), dots=make('div','dots');
  const panel=make('dialog','dialog'), rows=make('div','rows'), bottom=make('div','bottom');
  const message=make('p','message'),announcement=make('span','status');
  message.hidden=true;message.setAttribute('role','status');announcement.setAttribute('aria-live','polite');
  let store;
  try{store=host.storage===undefined?window.localStorage:host.storage}catch{}
  let closed=false,game,board,canvas,view,t,launch,swipeAnimation,version=0;
  let id=selected(order,store),quietMode=false;
  const quiet=()=>quietMode||window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const games=new Map();
  const ready=()=>typeof host.updateReady==='function'?host.updateReady():host.updateReady===true;
  const name=pid=>t('puzzle.'+pid,instance(pid).label());
  function instance(pid){
    if(!games.has(pid))games.set(pid,registry.get(pid)(pid,store,quiet,k=>t(k)));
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
  function cancelFinish(){
    ++version;launch=null;board?.settle();canvas?.getAnimations().forEach(a=>a.cancel());
    if(canvas)canvas.inert=false;
    root.removeAttribute('aria-busy');
  }
  function handOff(){
    const context=launch;
    if(!context)return;
    cancelFinish();
    board.show(game.position);
    dispatch('solve',context);
  }
  async function solve(){
    if(closed)return;
    if(launch){handOff();return}
    if(panel.open)panel.close();
    board.settle();board.show(game.position);
    launch={puzzle:id};
    if(game.changed)launch.cube=game.position;
    const token=++version;
    if(quiet()){handOff();return}
    root.setAttribute('aria-busy','true');
    canvas.inert=true;
    // Skip ahead in long histories. A second tap on Solve immediately continues.
    const frames=game.finish().slice(-12);
    const deadline=performance.now()+900;
    for(const {from,move,to} of frames){
      if(performance.now()>=deadline){board.show(frames.at(-1).to);break}
      await board.animate(from,move,to,0,1,Math.min(96,820/frames.length));
      if(token!==version)return;
    }
    if(canvas.animate)await canvas.animate([{transform:'scale(1)'},{transform:'scale(.96)'},{transform:'scale(1)'}],
      {duration:170,easing:'ease-out'}).finished.catch(()=>{});
    if(token===version)handOff();
  }
  function turn(move,fraction=0){
    if(launch||closed)return;
    board.settle();
    const from=game.position,result=game.move(move);
    persisted(result);
    if(result===null){board.show(from);return}
    board.animate(from,move,game.position,fraction);
    announcement.textContent=game.solved?t('solved'):move.replace("'",'′');
  }
  function shift(dir){
    if(order.length<2||closed||launch)return;
    choose(order[(order.indexOf(id)+dir+order.length)%order.length],dir);
  }
  function choose(next,dir){
    if(next===id||closed||launch)return;
    const focused=root.contains(shadow.activeElement);
    const key=shadow.activeElement?.dataset.focus;
    id=next;
    storePut(store,'selected',id);
    redraw();
    if(focused&&key)root.querySelector('[data-focus="'+key+'"]')?.focus({preventScroll:true});
    announcement.textContent=name(id);
    if(!quiet()&&canvas.animate)swipeAnimation=canvas.animate(
      [{opacity:.2,transform:'translateX('+dir*65+'%)'},{opacity:1,transform:'none'}],
      {duration:210,easing:'ease-out'});
  }
  const solveButton=button('solve','',solve);
  const previous=button('prev','',()=>shift(-1),'‹'),next=button('next','',()=>shift(1),'›');
  previous.dataset.focus='previous';next.dataset.focus='next';
  function renderPuzzle(){
    stage.replaceChildren();dots.replaceChildren();
    canvas=make('canvas','cube');canvas.setAttribute('role','img');
    stage.append(canvas);dots.hidden=order.length<2;
    if(!dots.hidden){
      previous.setAttribute('aria-label',t('previous'));next.setAttribute('aria-label',t('next'));
      stage.append(previous,next);
      order.forEach((pid,i)=>{
        const dot=button('dot',name(pid),()=>choose(pid,Math.sign(i-order.indexOf(id))),'');
        dot.dataset.focus='dot'+i;
        dot.setAttribute('aria-current',String(pid===id));dots.append(dot);
      });
    }
    board=game.board(canvas,turn,shift);board.show(game.position);
    solveButton.hidden=!can('solve');
    solveButton.textContent=t('solve');solveButton.setAttribute('aria-label',t('solve')+' · '+name(id));
    fit();
  }
  function fit(){
    if(!stage.clientWidth||!stage.clientHeight)return;
    const size=Math.min((stage.clientWidth-83)/2.83,(stage.clientHeight-14)/3.275);
    solveButton.style.width=Math.max(44,Math.round(2*Math.SQRT1_2*5.893/3*size))+'px';
  }
  const observer=new ResizeObserver(fit);
  // Progress comes from the game, never from a second Home store.
  function progress(key){
    try{
      const note=host.note?.(key,id);
      return typeof note==='string'?note.trim():'';
    }catch{return ''}
  }
  function activity(entry,menu=false){
    const label=t(entry.titleKey.slice('home.'.length),entry.label);
    const b=button(menu?'item':'tile',label,()=>dispatch(entry.id),'');
    b.dataset.action=entry.id;b.dataset.family=entry.family;
    const image=game.icon(menu&&entry.icon==='race'?'raceLight':entry.icon);
    if(image)b.append(image);
    const copy=make('span','copy');copy.append(make('b','title',label));
    if(!menu&&['rateMe','moveMaster','mosaics','draw'].includes(entry.id))copy.append(make('small','sub',t('hint.'+entry.id+(entry.id==='mosaics'&&id==='pyraminx'?'.pyraminx':''))));
    if(!menu){
      const note=[entry.shared?t('shared'):'',progress(entry.id)].filter(Boolean).join(' · ');
      if(note){
        copy.append(make('small','note',note));
        b.setAttribute('aria-label',label+' · '+note);
      }
    }
    b.append(copy);return b;
  }
  function renderRows(){
    rows.replaceChildren();bottom.replaceChildren();
    let section;
    for(const row of view.rows){
      if(section!==row.section&&['collection','daily','games'].includes(row.section))
        rows.append(make('h2','heading',t(row.section)));
      section=row.section;
      const line=make('div','row');
      line.dataset.columns=row.columns;line.dataset.height=row.height;line.dataset.section=row.section;
      for(const tile of row.tiles)line.append(activity(tile));
      rows.append(line);
    }
    if(view.rows.length)bottom.append(button('top',t('top'),()=>root.scrollIntoView({behavior:quiet()?'instant':'smooth'})));
  }
  function menuButton(label,run,icon){
    const b=button('item',label,run);
    const picture=icon&&game.icon(icon);
    if(picture)b.prepend(picture);
    return b;
  }
  function showMenu(options){
    if(closed||launch)return;
    const heading=options?t('options'):t('menu');
    panel.setAttribute('aria-label',heading);
    panel.classList.toggle('ch-drawer',!options);
    const bar=make('div','bar');
    bar.append(options?make('h2','heading',heading):brand('logo-horizontal'),button('close',t('close'),()=>panel.close(),'×'));
    panel.replaceChildren(bar);
    const settings=()=>dispatch('settings');
    if(!options){
      if(can('solve'))panel.append(menuButton(t('solve'),solve,'brand'));
      for(const tile of view.menu)panel.append(activity(tile,true));
      panel.append(menuButton(t('settings'),settings,'info'));
    }else{
      if(ready())panel.append(menuButton(t('update'),settings,'info'));
      panel.append(make('h3','group',name(id)));
      function change(run){
        panel.close();board.settle();persisted(run());board.show(game.position);
        announcement.textContent=game.solved?t('solved'):name(id);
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
    if(closed||panel.open||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey||launch)return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();shift(e.key==='ArrowLeft'?-1:1)}
  };
  function redraw(){
    if(closed)return;
    const ids=available();
    order=ids;
    if(!order.includes(id))id=order[0];
    if(panel.open)panel.close();
    panel.replaceChildren();
    cancelFinish();swipeAnimation?.cancel();board?.close();
    root.lang=(typeof host.language==='function'?host.language():host.language)||document.documentElement.lang||'en';
    t=localise(host,root.lang);
    game=instance(id);
    view=projectCatalogue(data,id,host);
    const menu=button('menu',t('menu'),()=>showMenu(false),'');
    const more=button('more',t('options'),()=>showMenu(true),'•••');
    for(const el of [menu,more])el.setAttribute('aria-haspopup','dialog');
    if(ready()){
      more.dataset.update='true';more.setAttribute('aria-label',t('options')+' · '+t('update'));
    }
    header.replaceChildren(menu,brand('wordmark'),more);
    renderPuzzle();renderRows();
  }
  function close(){
    if(closed)return;
    closed=true;cancelFinish();swipeAnimation?.cancel();board?.close();observer.disconnect();
    if(panel.open)panel.close();
    games.clear();container.remove();mounted.delete(element);
  }
  const api=Object.freeze({redraw,close});
  root.append(header,stage,dots,solveButton,message,announcement,rows,bottom,panel);
  root.addEventListener('click',e=>{
    if(launch&&e.target!==solveButton){e.preventDefault();e.stopPropagation()}
  },true);
  if(!inlineStyles){
    root.style.visibility='hidden';
    const reveal=()=>{root.style.visibility=''};
    css.addEventListener('load',reveal,{once:true});css.addEventListener('error',reveal,{once:true});
  }
  shadow.append(css,root);element.append(container);
  try{redraw();observer.observe(stage);mounted.set(element,api)}catch(error){close();throw error}
  return api;
}
export const CubeHome=Object.freeze({mount});

// The 2×2 inside My Cube. solve.js mounts it and lends its own buttons and colours, so both sizes look and work alike.
// The game draws the cube: paint(canvas,cube) shows one, and play({cube,moves,title,done}) shows the turns on it.
// A cube is 24 letters, as in model.mjs. The letters are colours, and the places follow however the player holds it.
import {faces,tiles,decode} from './model.mjs';
import {fromMoves,completed,verified} from './input.mjs';
import {collection} from './saves.mjs';

const sides='FRBL',at=(f,i)=>faces.indexOf(f)*4+i;
const det=([a,b,c])=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
const home=c=>tiles[at(c,0)].normal;
const corners=[0,1,2,3,12,13,14,15].map(cap=>[cap,...tiles.map((t,i)=>i).filter(i=>i!==cap&&tiles[i].point.join()===tiles[cap].point.join())]);
// The four sides show two colours of every corner. Which way round they go settles the third, so the top and bottom can be worked out.
export function finish(typed){
  const all=[...typed];
  for(const [cap,a,b] of corners){
    const way=det([cap,a,b].map(i=>tiles[i].normal));
    all[cap]=[...faces].find(c=>det([c,all[a],all[b]].map(home))===way);
    if(!all[cap])return null;
  }
  const cube=all.join('');
  try{decode(cube);return cube}catch{return null}
}

const problems={length:'That’s too many moves to read.',moves:'Use turns like R U′ F2, with a letter for each side: U, D, L, R, F or B.'};

export function mount(host,{hex,name,el,button,choice,cap,paint,play,teach,scan,chooser,sure=(title,detail,label,go)=>go(),worker=()=>new Worker(new URL('./worker.mjs',import.meta.url),{type:'module'})}){
  let drawn,typed,face,spot,view,again,cube,scramble,moves,from,w,waiting=0,shut=false,problem='',teaching=false;
  const fresh=()=>{typed=Array(24).fill('?');face='F';spot=0;view='menu';again=false;cube=scramble=moves=from=null;problem=''};
  let brought;
  const entered=()=>typed.filter(c=>c!=='?').length,full=f=>[0,1,2,3].every(i=>typed[at(f,i)]!=='?');
  // Where to carry on. A side that's done can be looked at again part way, so there has to be a way on from it.
  const unfinished=()=>[...sides].find(f=>!full(f));
  const many=n=>n+' move'+(n===1?'':'s');
  const shelf=()=>collection(localStorage);
  const picture=(state,label)=>{const c=el('canvas',{className:'cs-two-cube',width:420,height:420,role:'img','aria-label':label});paint(c,state);return c};

  // Learn takes the cube from here, and this page is left ready for another.
  const lesson=(state,row)=>{teaching=false;fresh();show();teach({cube:state,name:row?.name})};
  function solve(state,text=null,row=null){
    if(teaching)return lesson(state,row);
    cube=state;scramble=text;from=row;moves=null;view='wait';show();
    const mine=++waiting,fail=()=>{if(mine!==waiting)return;w?.terminate();w=null;view='stuck';if(!shut)show()};
    if(completed(cube)){moves=[];view='answer';return show()}
    try{w??=worker()}catch{return fail()}
    w.onerror=w.onmessageerror=fail;
    w.onmessage=({data})=>{if(mine!==waiting)return;if(!verified(cube,data?.moves))return fail();moves=data.moves;view='answer';if(!shut)show()};
    w.postMessage(cube);
  }
  // The camera has seen the four sides. The top and bottom are worked out, so show them before going on.
  const scanned=state=>{typed=[...state];again=true;spot=-1;face='F';view='check';show()};
  // Nothing on a 2×2 says which way up it goes, so name the corner to find.
  const nearest=s=>{const [u,f,r]=[at('U',3),at('F',1),at('R',0)].map(i=>name[s[i]]);return 'Find the '+u+', '+f+' and '+r+' corner. Hold it nearest you, with '+u+' on top and '+f+' in front.'};
  function put(colour){
    if(spot<0)return;
    typed[at(face,spot)]=colour;
    if(again){spot=-1;return show()}
    const next=[0,1,2,3].find(i=>typed[at(face,i)]==='?');
    if(next!==undefined){spot=next;return show()}
    check();
  }
  function check(){
    const left=unfinished();
    if(left){face=left;spot=[0,1,2,3].find(i=>typed[at(left,i)]==='?');return show()}
    again=true;spot=-1;face='F';
    if(finish(typed)){view='check';return show()}
    view='type';show('A real cube can’t have these colours. Check each side and tap any square that’s wrong.');
  }
  const square=(f,i,c,pick)=>{
    const b=el(pick?'button':'span',{className:'cs-sq'+(pick&&i===spot?' on':'')+(c==='?'?' none':''),'aria-label':(pick?'Side '+(sides.indexOf(f)+1):f==='U'?'Top':'Bottom')+', '+['upper left','upper right','lower left','lower right'][i]+': '+(name[c]||'empty')});
    b.style.background=hex[c]||'';
    if(!pick)b.setAttribute('role','img');else{b.type='button';b.onclick=()=>{spot=i;show()};if(i===spot)b.setAttribute('aria-current','true')}
    return b;
  };
  const grid=(f,state,pick)=>el('div',{className:'cs-grid cs-two-grid',role:'group'},...[0,1,2,3].map(i=>square(f,i,state[at(f,i)],pick)));
  const holds=['Hold your cube any way you like. Keep the same side on top all the way round.',
    'Turn the whole cube so the side on the right faces you. Keep the same side on top.',
    'Turn it the same way again. Keep the same side on top.','Turn it the same way once more. Keep the same side on top.'];

  function save(){
    let store,n=1;
    try{
      store=shelf();const {rows}=store.read(),names=new Set(rows.map(r=>r.name));
      const old=rows.find(r=>r.cube===cube);if(old){view='shelf';return show('You’ve already saved this one: '+old.name+'.')}
      while(names.has('2×2 cube '+n))n++;
      store.save('2×2 cube '+n,cube,scramble||undefined);view='shelf';show();
    }catch{show('Your cube couldn’t be saved. This device may be out of space.')}
  }
  function row(entry){
    const failed=e=>show(e.message==='changed'?'That cube was changed somewhere else. Here’s how it is now.':'That couldn’t be saved. This device may be out of space.');
    const label=el('b',{textContent:entry.name}),line=el('small',{textContent:entry.scramble?entry.scramble.replaceAll("'",'′'):new Date(entry.date).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})});
    const words=el('div',{},label,line),keys=el('div',{className:'cs-two-keys'},
      button('Solve',()=>solve(entry.cube,entry.scramble,entry),true),
      button('Rename',()=>{
        const input=el('input',{value:entry.name,maxLength:48,'aria-label':'New name'}),form=el('form',{className:'cs-two-name'},input,el('button',{className:'cs-btn',textContent:'Save'}));
        form.onsubmit=e=>{e.preventDefault();if(!input.value.trim())return input.focus();try{shelf().rename(entry,input.value);show()}catch(e){failed(e)}};
        keys.replaceWith(form);input.focus();input.select();
      }),
      button('Delete',()=>sure('Delete this cube?','“'+entry.name+'” will be gone from this device.','Delete it',()=>{try{shelf().remove(entry);show()}catch(e){failed(e)}})));
    return el('article',{className:'cs-two-row'},picture(entry.cube,entry.name),words,keys);
  }

  const screens={
    menu:()=>[teaching?null:chooser(),el('div',{className:'cs-menu'},el('h3',{textContent:teaching?'Put your 2×2 in':'Solve my 2×2'}),el('p',{textContent:teaching?'I need to see it once. Then I’ll help you solve it, a few turns at a time.':'Got a mixed-up 2×2? I’ll show you the shortest way to solve it.'}),
        scan?choice('Scan four sides','Hold the cube and show one side at a time. The top and bottom are worked out for you.',()=>scan({complete:finish,done:scanned}),true):null,
        choice('Type in the colours',scan?'No camera needed.':'Four sides, four squares each.',()=>{view='type';show()},!scan),
        choice('Type or paste moves','Got a scramble written down? Put it in here.',()=>{view='moves';show()})),
      el('div',{className:'cs-menu'},el('h3',{textContent:'My 2×2 cubes'}),el('p',{textContent:'Cubes you’ve saved on this device.'}),button('Open',()=>{view='shelf';show()})),
      teaching?button('Back to Learn',()=>{teaching=false;fresh();show();teach()}):null],
    type:()=>[el('div',{className:'cs-steps cs-two-steps'},...[...sides].map((f,i)=>el('button',{type:'button',className:face===f?'on':'',textContent:full(f)&&face!==f?'✓':i+1,'aria-label':'Side '+(i+1),disabled:!full(f)&&f!==face&&f!==unfinished()&&!again,
        onclick:()=>{face=f;spot=again?-1:[0,1,2,3].find(i=>typed[at(f,i)]==='?')??-1;show()}}))),
      el('p',{className:'cs-hold',textContent:holds[sides.indexOf(face)]}),grid(face,typed,true),
      el('p',{className:'cs-tip',textContent:spot<0?'Tap a square to change it.':'Tap the colour of the outlined square.'}),
      el('div',{className:'cs-colours',role:'group','aria-label':'Colours'},...['U','R','F','D','L','B'].map(c=>{const b=el('button',{type:'button','aria-label':cap(name[c]),onclick:()=>put(c)},el('span',{textContent:cap(name[c])}));b.style.setProperty('--c',hex[c]);return b})),
      again||!unfinished()?button('Check again',check,true):full(face)?button('Carry on with side '+(sides.indexOf(unfinished())+1),check,true):null],
    check:()=>{const whole=finish(typed);return [el('p',{className:'cs-hold',textContent:'Does your cube look like this? Turn back to side 1, then check the top and the bottom.'}),
      el('div',{className:'cs-pair'},...['U','D'].map(f=>el('figure',{},grid(f,whole),el('figcaption',{textContent:f==='U'?'Top: tip it towards you. Side 1 is below.':'Bottom: tip it up. Side 1 is above.'})))),
      button('Yes, it matches',()=>solve(whole),true),
      button('No, something’s different',()=>{view='type';show('One of the four sides probably has a wrong colour. Check each one and tap any square that’s wrong.')})]},
    moves:()=>{
      const input=el('input',{id:'cs-two-moves',placeholder:'R U′ F2',autocomplete:'off',autocapitalize:'characters',spellcheck:false,'aria-label':'Moves'});
      const form=el('form',{className:'cs-two-name'},input,el('button',{className:'cs-btn primary',textContent:'Solve it'}));
      form.onsubmit=e=>{e.preventDefault();const text=input.value.trim();try{solve(fromMoves(text),text.replace(/[’′]/g,"'"))}catch(err){const n=host.querySelector('.cs-note');n.textContent=problems[err.message]||problems.moves;n.hidden=false}};
      return [el('h3',{textContent:'Type the moves'}),el('p',{className:'cs-hold',textContent:'They start from a solved 2×2 with white on top and green facing you.'}),form];
    },
    wait:()=>[el('p',{className:'cs-hold',role:'status',textContent:'Finding the shortest way…'})],
    stuck:()=>[el('p',{className:'cs-hold',role:'status',textContent:'That didn’t work this time. Your cube is still here.'}),button('Try again',()=>solve(cube,scramble,from),true)],
    answer:()=>!moves.length?[el('h3',{textContent:'It’s already solved!'}),button('Solve another cube',()=>{fresh();show()},true)]:
      [el('h3',{textContent:many(moves.length)}),el('p',{className:'cs-proof',textContent:'This is the shortest possible.'}),
        picture(cube,'Your cube'),el('p',{className:'cs-hold',textContent:'Hold your cube like this. '+nearest(cube)}),
        button('Show me the turns',()=>play({cube,moves,title:many(moves.length),done:()=>{const back=from;fresh();from=back;view='done';show()}}),true),
        teach&&moves.length>1?button('Teach me to solve it',()=>lesson(cube,from)):null,
        from?null:button('Save this cube',save),
        from?button('Back to My 2×2 cubes',()=>{fresh();view='shelf';show()}):button('Solve another cube',()=>{fresh();show()})],
    done:()=>[el('h3',{textContent:'🎉 Solved!'}),from?button('Back to My 2×2 cubes',()=>{fresh();view='shelf';show()},true):button('Solve another cube',()=>{fresh();show()},true)],
    shelf:()=>{
      let found;try{found=shelf().read()}catch{found={rows:[],skipped:0}}
      return [el('h3',{textContent:'My 2×2 cubes'}),
        found.rows.length?null:el('p',{className:'cs-hold',textContent:'Nothing saved yet. Solve a 2×2, then tap Save this cube.'}),
        found.skipped?el('p',{className:'cs-tip',textContent:'Some saved cubes couldn’t be read. They’ve been left as they are.'}):null,
        ...found.rows.map(row),button('Back to My Cube',()=>{fresh();show()})];
    }
  };
  function show(note){
    host.replaceChildren(el('p',{className:'cs-note',role:'alert',hidden:!note,textContent:note||''}),...screens[view]().filter(Boolean),
      ...['type','check','moves','stuck'].includes(view)?[button(entered()?'Start again':'Back',()=>{const go=()=>{fresh();show()};if(entered()<4)go();else sure('Clear this cube?','You’ll need to put the colours in again.','Clear it',go)})]:[]);
    // A new page starts at its top, even if the last one had been scrolled down.
    if(drawn!==view&&host.isConnected&&host.getBoundingClientRect().top<0)host.scrollIntoView({block:'start'});
    drawn=view;
    if(view==='moves')host.querySelector('#cs-two-moves').focus();
  }
  fresh();show();
  return {busy:()=>entered()>0,show:()=>show(),
    // The new Home opens this at the saved cubes, or brings one to solve.
    go:(name,state)=>{
      if(name!=='saved'&&!state)return;
      // Home still has a cube it brought, so nothing is lost by moving on from it. The same one again is already here.
      const kept=typed.join('')===brought?.colours;if(kept&&state===brought.state&&name!=='saved')return;
      const begin=()=>{fresh();if(name==='saved'){view='shelf';show()}else{typed=[...state];again=true;spot=-1;solve(state);brought={state,colours:typed.join('')}}};
      if(entered()&&!kept)sure('Clear this cube?','You’ll need to put the colours in again.','Clear it',begin);else begin();
    },
    // Learn asks for a cube this way. Anything already typed is kept.
    teach:on=>{if(teaching===on)return;teaching=on;if(on&&!['menu','type','check'].includes(view))fresh();show()},
    // An answer or a half-typed cube stays. A list or a finished one doesn't need to.
    leave:()=>{if(['shelf','done','moves'].includes(view)||view==='answer'&&from){fresh();show()}},
    close:()=>{shut=true;waiting++;w?.terminate();w=null}};
}

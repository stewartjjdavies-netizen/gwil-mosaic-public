// Race against a physical cube. Inject the existing solver, never a second worker.
(function(root){
  'use strict';
  const words={
    title:'Race the computer|Rasio’r cyfrifiadur|Carrera contra el ordenador|挑战电脑|コンピューターと対決',
    demo:'Trial · 8 prepared races|Prawf · 8 ras barod|Prueba · 8 carreras preparadas|试用 · 8组预设比赛|体験版 · 8レース',
    // Racing one they've done before. Welsh, Spanish, Chinese and Japanese haven't been checked by a speaker.
    against:'Race against|Rasio yn erbyn|Correr contra|对手|対戦相手',mine:'Your best|Dy orau|Tu mejor|你的最佳|あなたのベスト',
    mineTitle:'Race your best|Rasio dy orau|Compite con tu mejor|挑战你的最佳|自分のベストと対決',
    mineWin:'You beat your best!|Rwyt ti wedi curo dy orau!|¡Has superado tu mejor!|你超越了自己的最佳！|自己ベストに勝ちました！',
    mineLoss:'Your best was quicker|Roedd dy orau yn gynt|Tu mejor fue más rápida|你的最佳更快|ベストのほうが速かったです',
    mineFinish:'Your best has finished · keep going!|Mae dy orau wedi gorffen · dal ati!|Tu mejor ha terminado · ¡sigue!|你的最佳已完成，继续！|ベストが終了。続けよう！',
    mineRoute:'Your turns that time|Dy droadau y tro hwnnw|Tus giros de aquella vez|你那次的步骤|そのときの手順',
    sameTurns:'The same scramble. It makes the turns you made, when you made them.|Yr un sgrambl. Mae’n gwneud y troadau wnest ti, pan wnest ti nhw.|La misma mezcla. Hace los giros que hiciste, cuando los hiciste.|同样的打乱。它会在同样的时间做出你当时的每一步。|同じスクランブル。あなたの手順を同じタイミングで再現します。',
    evenTurns:'The same scramble. It makes the turns you made, at an even pace.|Yr un sgrambl. Mae’n gwneud y troadau wnest ti, ar gyflymder cyson.|La misma mezcla. Hace los giros que hiciste, a un ritmo constante.|同样的打乱。它会以均匀的速度做出你当时的每一步。|同じスクランブル。あなたの手順を一定の速さで再現します。',
    way:'How you’re racing|Sut rwyt ti’n rasio|Cómo compites|比赛方式|対戦方法',real:'Real cube|Ciwb go iawn|Cubo real|实体魔方|本物のキューブ',screen:'On screen|Ar y sgrin|En pantalla|屏幕上|画面上',
    start:'Start the race|Dechrau’r ras|Empezar la carrera|开始比赛|レース開始',getting:'Getting the race ready…|Paratoi’r ras…|Preparando la carrera…|正在准备比赛…|レースを準備中…',

    goal:'Target seconds|Targed mewn eiliadau|Segundos objetivo|目标秒数|目標秒数',
    pace:'Seconds per turn|Eiliadau fesul tro|Segundos por giro|每步秒数|1手の秒数',
    setup:'Start solved. Green in front, white on top. Follow the scramble on your cube.|Dechreua gyda chiwb wedi’i ddatrys. Gwyrdd o dy flaen, gwyn ar y top. Dilyna’r troeon.|Empieza con el cubo resuelto. Verde delante y blanco arriba. Sigue la mezcla.|从复原状态开始，绿前白上，按步骤打乱。|完成状態から緑を手前、白を上にして手順どおりに崩します。',
    prepare:'Set up my cube|Paratoi fy nghiwb|Preparar mi cubo|准备魔方|準備する',
    done:'Done|Wedi gorffen|Listo|完成|できた',
    ready:'Ready · start countdown|Barod · dechrau cyfrif|Iniciar cuenta atrás|开始倒计时|カウントダウン開始',
    stop:'Solved!|Wedi datrys!|¡Resuelto!|已完成！|完成！',
    newRace:'New race|Ras newydd|Otra carrera|新比赛|次のレース',
    again:'Same scramble|Yr un troeon|Misma mezcla|相同打乱|同じスクランブル',
    player:'You|Ti|Tú|你|あなた',
    bot:'Computer|Cyfrifiadur|Ordenador|电脑|コンピューター',
    win:'You won!|Rwyt ti wedi ennill!|¡Ganaste!|你赢了！|勝ち！',
    loss:'Computer won|Y cyfrifiadur enillodd|Ganó el ordenador|电脑获胜|コンピューターの勝ち',
    saveAsk:'Save this time?|Cadw’r amser hwn?|¿Guardar este tiempo?|保存这次用时吗？|このタイムを保存しますか？',saveYes:'Yes, save it|Ie, cadwa fe|Sí, guárdalo|保存|保存する',saveNo:'Don’t save|Paid â chadw|No guardar|不保存|保存しない',notSaved:'Not saved|Heb ei gadw|No se ha guardado|未保存|保存していません',
    savedTime:'✓ Saved in My Scrambles|✓ Wedi’i gadw yn Fy mhosau|✓ Guardado en Mis mezclas|✓ 已保存到“我的打乱”|✓ スクランブルに保存しました',savedOnly:'Saved in My Scrambles, but not in My Stats yet.|Wedi’i gadw yn Fy mhosau, ond ddim yn Fy ystadegau eto.|Guardado en Mis mezclas, pero aún no en Mis datos.|已保存到“我的打乱”，但尚未保存到“我的统计”。|スクランブルに保存しましたが、マイ記録にはまだ保存できていません。',savedBoth:'✓ Saved in My Scrambles and My Stats|✓ Wedi’i gadw yn Fy mhosau a Fy ystadegau|✓ Guardado en Mis mezclas y Mis datos|✓ 已保存到“我的打乱”和“我的统计”|✓ スクランブルとマイ記録に保存しました',saveAgain:'Try My Stats again|Rho gynnig arall ar Fy ystadegau|Reintentar en Mis datos|重试保存到“我的统计”|マイ記録にもう一度保存',unsaved:'Couldn’t save. This device may be out of space.|Methu cadw. Efallai nad oes lle ar y ddyfais.|No se pudo guardar. Puede que no quede espacio.|无法保存。设备空间可能不足。|保存できませんでした。空き容量が足りないかもしれません。',
    tie:'Draw|Gêm gyfartal|Empate|平局|引き分け',
    finish:'Computer finished · keep going!|Cyfrifiadur wedi gorffen · dal ati!|El ordenador terminó · ¡sigue!|电脑已完成，继续！|コンピューターが終了。続けよう！',
    instruction:'Solve your way. Tap anywhere to stop the clock.|Datrysa yn dy ffordd dy hun. Tapia unrhyw le i stopio’r cloc.|Resuelve a tu manera. Toca en cualquier lugar para parar el reloj.|用自己的方法还原。点按任意位置停止计时。|自分の方法で解き、画面のどこかをタップして計測を止めます。',
    reading:'Setup|Paratoi|Preparación|准备|準備',
    solve:'Solver wait|Aros am ateb|Espera del cálculo|求解等待|計算待ち',
    early:'Head start|Dechrau cynnar|Cálculo anticipado|预计算|先読み',
    saved:'Prepared route|Llwybr parod|Ruta preparada|预设解法|保存済み手順',
    route:'Computer solution|Ateb y cyfrifiadur|Solución del ordenador|电脑解法|コンピューターの解法',
    interrupted:'Race interrupted|Ras wedi’i hatal|Carrera interrumpida|比赛已中断|レース中断',
    fail:'Could not verify the solution|Methwyd gwirio’r ateb|No se pudo verificar la solución|无法验证解法|解法を確認できません',
    wait:'Checking…|Gwirio…|Comprobando…|检查中…|確認中…'
  };
  const colours={U:'#fff',R:'#1869cd',F:'#ed3845',D:'#ffdf29',L:'#22ae64',B:'#ff8314'};
  const style=`
    :host{display:block;color:#15181b;font:16px CSPPoppins,system-ui,sans-serif;letter-spacing:-.02em}
    *{box-sizing:border-box}h1{font-size:clamp(24px,7vw,32px);margin:0;color:#15181b;font-weight:700;letter-spacing:-.05em;line-height:1.15;overflow-wrap:anywhere}p{line-height:1.4;margin:5px 0}
    section{display:grid;grid-template-columns:minmax(0,1fr);gap:14px;background:white;padding:18px;border-radius:19px}
    .row{display:flex;gap:10px;align-items:center;justify-content:space-between}
    button,input,select{border:0;border-radius:50px;background:#f0f2f6;padding:12px 16px;min-height:50px;font:inherit;letter-spacing:inherit;color:inherit;font-weight:700;min-width:0}
    button{cursor:pointer;touch-action:manipulation}
    button:disabled{opacity:.48;cursor:default}.go{min-height:54px;background:#191b20;color:#fff;font-size:18px}button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #195fb7;outline-offset:2px}
    .row button,select{flex:1}input[type=number]{width:28%}input[type=checkbox]{width:20px;height:20px;vertical-align:middle}
    .face{display:grid;grid-template-columns:repeat(3,1fr);gap:3px;background:#191b20;border:2px solid #191b20;width:105px;height:105px;position:absolute;backface-visibility:hidden}
    i{border-radius:14%}.cube{width:105px;height:105px;position:relative;margin:39px auto;transform-style:preserve-3d;transform:rotateX(-26deg) rotateY(-32deg)}
    .face:nth-child(1){transform:rotateX(90deg) translateZ(52.5px)}
    .face:nth-child(2){transform:rotateY(90deg) translateZ(52.5px)}
    .face:nth-child(3){transform:translateZ(52.5px)}
    .moves{display:grid;grid-template-columns:repeat(6,1fr);gap:5px}
    .moves b{padding:5px 0;border-radius:9px;text-align:center;background:#f0f2f6;font-weight:700}
    .moves b.done{background:#ffd9d3}.moves b.now{background:#ffe062;outline:2px solid #191b20}
    .time{font-size:clamp(36px,11vw,60px);letter-spacing:-.04em;text-align:center;font-variant-numeric:tabular-nums;font-weight:700}
    progress{width:100%;height:18px;accent-color:#fe7364}small{color:#545961}.stop{min-height:76px;font-size:26px}
    canvas{display:block;width:min(74%,260px);margin:-8px auto}
    .rival{display:grid;gap:6px;padding:8px 12px 12px;border-radius:16px;background:#f0f2f6}
    .rival canvas{transform-origin:50% 90%;transition:transform var(--lift,0s) ease-out}
    .rival.down canvas{transform:translateY(5%) scale(.86)}
    @media(max-height:480px) and (orientation:landscape){
      section[data-screen=race]{grid-template-columns:1fr 1fr;align-items:center;gap:8px 16px}
      section[data-screen=race]>.rival{grid-column:1;grid-row:1/9}section[data-screen=race]>:not(.rival){grid-column:2}
      .rival canvas{width:min(100%,215px)}
    }
    section[data-screen=setup] h1{font-size:19px;letter-spacing:-.03em;line-height:1.35}
    progress{appearance:none;height:12px;border:0;border-radius:6px;overflow:hidden;background:#fff}progress::-webkit-progress-bar{background:#fff}progress::-webkit-progress-value{background:#fe7364}progress::-moz-progress-bar{background:#fe7364}
    summary{cursor:pointer}details div{margin-top:10px}
    section>h1,section>p{text-align:center}.whose span{text-align:left}
    section>.pair{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:4px;border-radius:30px;background:#f0f2f6;margin:12px 0}section>.pair button{min-height:44px;padding:8px;background:transparent}section>.pair [aria-pressed=true]{background:#191b20;color:#fff}
    .whose{display:flex;align-items:center;justify-content:center;gap:10px;font-weight:700;margin:0}.whose canvas{width:36px;height:36px;margin:0;flex:none}
    .ask{background:#fff;border-radius:19px;padding:14px;margin:12px 0;text-align:center}.ask h2{font-size:18px;margin:0 0 10px}.ask p{margin:0}.ask p:not(:empty){margin-top:8px}.ask .pair{display:grid;grid-template-columns:1fr 1fr;gap:8px}.ask .pair+p:empty{display:none}.ask button{margin:0;width:100%}
  `;
  // The 3×3 is shown with green in front, as in competitions. The solver's own letters have red in front, so they're changed only for show.
  const cubeHeld=m=>({L:'F',F:'R',R:'B',B:'L'}[m[0]]||m[0])+m.slice(1);
  /* `only` keeps to one cube: {seq, result, seen, setUp}. seq is the turns that make it from a solved cube. result({ms, won, target}) hears how each
     race ended, and gives back what saves it, which is only used if they say so. seen() hears that its answer has been looked at. With setUp, a function, there is no race: just the steps for making the cube, then setUp() when they're done. */
  const mounts=new WeakMap(),chosen={screen:false,own:false}; // What they chose last, until the game's closed.
  // Another puzzle brings its own `puzzle`: {solved, replay(cube,turns), solves(cube,turns), mix(), setup, prepare, goal}. Its letters are already the way it's held.
  function mount(element,{solve,language='en',scrambles,depth=15,paint,click,only,puzzle,best,screen:onScreen}={}){
    if(!(element instanceof HTMLElement)||typeof solve!=='function'||!puzzle&&!root.CubeCheck)throw new TypeError('Race needs a host, CubeCheck and a solver');
    mounts.get(element)?.close();
    const solves=puzzle?puzzle.solves:root.CubeCheck.solves,usual={...puzzle||root.CubeCheck,asHeld:puzzle?m=>m:cubeHeld,side:puzzle?0:-Math.PI/2,paint};
    // `best` finds the one of their own that they can race: {scramble,ms,film,rules,draw,title(),keep(ms)}, or null. Its turns are the way it's held, whichever puzzle it is.
    let solved,replay,asHeld,side,shade,mine=null,own=false;
    const against=on=>{own=!!(on&&mine);({solved,replay,asHeld,side,paint:shade}=own?{...mine.rules,asHeld:m=>m,side:0,paint:mine.draw}:usual)};against(false);
    const said=k=>{const theirs='mine'+k[0].toUpperCase()+k.slice(1);return t(own&&words[theirs]?theirs:k)},bot=()=>own?t('mine'):t('bot');
    // A shadow root attached directly to the game host cannot be removed.
    const shell=document.createElement('div');
    const dom=shell.attachShadow({mode:'open'});
    const codes=['en','cy','es','zh-Hans','ja'];
    const index=Math.max(0,codes.indexOf(language==='zh'?'zh-Hans':language));
    shell.lang=codes[index];
    element.append(shell);
    const t=k=>words[k].split('|')[index];
    const sheet=document.createElement('style');sheet.textContent=style;
    const card=document.createElement('section'),heading=document.createElement('h1');
    dom.replaceChildren(sheet,card);
    let version=0,frame,phase,seq,cube,path,info,pace=false,goal=puzzle?.goal||90,seconds=2,lead=0;
    let last=-1,began,setupMs,deadline,duration;
    function el(tag,text='',cls=''){
      const n=document.createElement(tag);n.className=cls;n.textContent=text;return n;
    }
    function row(...nodes){const r=el('div','','row');r.append(...nodes);return r}
    function btn(label,fn,cls=''){
      const n=el('button',label,cls);n.type='button';n.onclick=e=>{if(phase!=='closed')fn(e)};return n;
    }
    // The release can land on a different control after the result replaces the race.
    let releaseGuard;
    function clearGuard(){releaseGuard?.abort();releaseGuard=null}
    // Keep the finish reachable in very short per-turn races.
    const guardMs=()=>Math.min(1000,duration/2);
    let lock=null,wakeAttempt=0;
    function releaseScreen(){
      wakeAttempt++;
      const old=lock;lock=null;
      if(old)old.release().catch(()=>{});
    }
    async function keepScreen(){
      if(phase!=='race'||document.hidden||lock||!navigator.wakeLock)return;
      const request=++wakeAttempt;
      try{
        const held=await navigator.wakeLock.request('screen');
        if(request!==wakeAttempt||phase!=='race'||document.hidden){await held.release();return}
        lock=held;
        held.addEventListener('release',()=>{if(lock===held)lock=null},{once:true});
      }catch{} // Permission, power saving and unsupported devices must not block play.
    }
    function contact(e){
      if(e.button!==0||e.timeStamp<deadline)return;
      e.preventDefault();e.stopImmediatePropagation();
      clearGuard();releaseGuard=new AbortController();
      const options={capture:true,signal:releaseGuard.signal};
      window.addEventListener('pointerdown',clearGuard,options);
      window.addEventListener('keydown',clearGuard,options);
      window.addEventListener('click',event=>{
        if(event.detail){event.preventDefault();event.stopImmediatePropagation()}
        clearGuard();
      },options);
      if(e.timeStamp>=deadline+guardMs())finish(e.timeStamp);
    }
    function screen(name,title){
      window.removeEventListener('pointerdown',contact,true);
      releaseScreen();phase=name;card.dataset.screen=name;cancelAnimationFrame(frame);heading.textContent=title;card.replaceChildren(heading);
    }
    // The game lends its own moving cube. The trial page has none, so it gets a plain picture.
    function draw(s){
      if(!shade)return picture(s);
      const c=el('canvas');c.width=c.height=460;c.setAttribute('aria-hidden','true');shade(c,s,undefined,0,look(0));return c;
    }
    // Where the computer's cube is seen from while it looks it over: the far side, then underneath, then back to the start.
    function look(u){
      const home=[.54,.42],stops=lead<600?[[0,...home],[.5,1.2,.42],[1,...home]]:lead<1200?[[0,...home],[.42,2.3,.42],[.55,2.3,.42],[1,...home]]
        :[[0,...home],[.3,2.4,.42],[.42,2.4,.42],[.66,1.2,-.9],[.78,1.2,-.9],[1,...home]];
      const k=Math.max(1,stops.findIndex(s=>s[0]>=u)),[a,b]=[stops[k-1],stops[k]],p=Math.min(1,Math.max(0,(u-a[0])/(b[0]-a[0]))),e=p*p*(3-2*p);
      return {yaw:side+a[1]+(b[1]-a[1])*e,pitch:a[2]+(b[2]-a[2])*e};
    }
    // The computer takes a moment to pick its cube up and look it over. Then its turns are evenly spaced, and the last ends on the target time.
    function rival(ms){
      if(own)return root.SolveReplay.at(mine.film,ms);
      const n=path.length,turn=Math.min(600,.8*(duration-lead)/n),gap=n>1?(duration-lead-turn)/(n-1):0;
      if(ms>=duration)return {done:n,part:0};
      const at=ms-(n>1?lead:duration-turn);
      if(at<0)return {done:0,part:0};
      const k=n>1?Math.min(n-1,Math.floor(at/gap)):0,part=(at-k*gap)/turn;
      return part<1?{done:k,part}:{done:k+1,part:0};
    }
    // The rival's puzzle on a canvas, or a plain picture's place. Gives back a function: told how long it's been, it draws that and says how many turns it's made
    // (`done`), and whether it's finished (`over`). One with a +2 has made all its turns two seconds before its time is up, and `wait` says so until then.
    // `spot` can be a function that finds the canvas, for a page that may be drawn again with a new one.
    function opponent(spot,beforeTurn){
      const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,states=[cube];for(const m of path)states.push(replay(states.at(-1),[m]));
      const from=own?Math.max(duration,mine.film.end):duration,paints=shade,see=look,frame=own?ms=>root.SolveReplay.at(mine.film,ms):rival;let last=-1,turning=-1,looked=false,hopped=false,spun=false;
      let shown=typeof spot==='function'?null:spot;
      return ms=>{
        if(typeof spot==='function'){const now=spot();if(now!==shown){shown=now;last=-1}}
        const {done:k,part}=frame(ms);
        if(k!==last){
          last=k;
          if(paints)paints(shown,states[k],undefined,0,see(0));else{const next=draw(states[k]);shown.replaceWith(next);shown=next}
        }
        // Solved: a hop and two whole spins, slowing down to face the front again. The clock carries on.
        if(k===path.length&&ms>=from&&paints&&!calm&&!spun){
          const u=Math.min(1,Math.max(0,ms-from)/1600),v=see(0);
          if(!hopped){hopped=true;shown.animate?.([{transform:'none'},{transform:'translateY(-16px) scale(1.08)',offset:.3},{transform:'none',offset:.6},{transform:'translateY(-5px)',offset:.75},{transform:'none'}],{duration:900,easing:'ease-in-out'})}
          paints(shown,states[k],undefined,0,{...v,yaw:v.yaw+4*Math.PI*(1-(1-u)**3)});spun=u===1;
        }
        if(paints&&!calm&&!looked&&!k&&!part){looked=ms>=lead;paints(shown,cube,undefined,0,see(lead?Math.min(1,ms/lead):0))}
        if(part){
          if(turning!==k){turning=k;beforeTurn?.()}
          if(paints&&!calm)paints(shown,states[k],path[k],part*part*(3-2*part),see(0));
        }
        const all=k===path.length;return {done:k,over:all&&ms>=from,wait:all&&ms<from&&from-mine?.film.end>=1000};
      };
    }
    function picture(s){
      const c=el('div','','cube');c.setAttribute('aria-hidden','true');
      // The top, seen from the green side, then green and red.
      const top=[2,5,8,1,4,7,0,3,6].map(i=>s[i]).join('');
      for(const part of [top,s.slice(18,27),s.slice(36,45)]){
        const face=el('div','','face');
        for(const x of part){const i=el('i');i.style.background=colours[x];face.append(i)}
        c.append(face);
      }
      return c;
    }
    function moves(a,step){
      const list=el('div','','moves');
      a.forEach((m,i)=>list.append(el('b',asHeld(m),i===step?'now':i<step?'done':'')));return list;
    }
    function time(ms){
      const c=Math.floor(ms/10);
      return Math.floor(c/6000)+':'+String(Math.floor(c/100)%60).padStart(2,'0')+'.'+String(c%100).padStart(2,'0');
    }
    function home(message){
      version++;screen('home',said('title'));
      if(message)card.append(el('p',message));
      // Two at a time, side by side. The second is only offered once there's one of theirs to race, and nothing else moves while it's being looked for.
      const choice=(label,now,pairs,pick)=>{
        const pair=el('div','','pair');pair.setAttribute('role','group');pair.setAttribute('aria-label',label);pair.dataset.pick=pick;
        for(const [value,text] of pairs){const b=btn(text,()=>{if(now===value)return;chosen[pick]=value;against(chosen.own);home();card.querySelector('[data-pick='+pick+'] [aria-pressed=true]').focus({preventScroll:true})});b.setAttribute('aria-pressed',String(now===value));pair.append(b)}
        card.append(pair);
      };
      if(onScreen)choice(t('way'),chosen.screen,[[false,t('real')],[true,t('screen')]],'screen');
      if(mine&&!only)choice(t('against'),own,[[false,t('bot')],[true,t('mine')]],'own');
      const there=onScreen&&chosen.screen,begin=()=>there?away():prepare(),go=there?t('start'):puzzle?.prepare||t('prepare');
      if(own){
        card.append(draw(mine.film.states[0]),mine.title(),el('div',time(mine.ms),'time'),el('p',t(mine.film.even?'evenTurns':'sameTurns')),
          btn(go,()=>{seq=mine.scramble;begin()},'go'));
        return;
      }
      card.append(draw(only?replay(solved,only.seq):solved));
      if(scrambles)card.append(el('small',t('demo')));
      const kind=el('select'),input=el('input');
      for(const key of ['goal','pace'])kind.add(new Option(t(key),key));
      kind.value=pace?'pace':'goal';input.type='number';input.inputMode='decimal';
      function sync(){
        input.value=pace?seconds:goal;input.min=pace?.1:2;input.max=pace?60:3600;input.step='any';
        input.setAttribute('aria-label',t(kind.value));kind.setAttribute('aria-label',t(kind.value));
      }
      sync();kind.onchange=()=>{pace=kind.value==='pace';sync()};
      
      card.append(row(kind,input),btn(go,()=>{
        if(!input.reportValidity()||!input.valueAsNumber)return;
        if(pace)seconds=input.valueAsNumber;else goal=input.valueAsNumber;
        if(only)seq=only.seq;
        else if(scrambles){
          last=(last+1)%scrambles.length;seq=scrambles[last].split(' ');
        }else if(puzzle)seq=puzzle.mix();
        else{
          seq=[];
          while(seq.length<24){
            const f='URFDLB'[Math.floor(Math.random()*6)];
            if(f!==seq.at(-1)?.[0])seq.push(f+['',"'",'2'][Math.floor(Math.random()*3)]);
          }
        }
        begin();
      },'go'));
      input.required=true;
    }
    function prepare(){
      const id=++version;
      screen('setup',puzzle?.setup||t('setup'));
      began=performance.now();cube=replay(solved,seq);
      let step=0;
      const view=el('div'),list=el('div'),prev=btn('‹',()=>{step--;update()}),next=btn('›',()=>{step++;update(true)});
      const position=el('strong'),ready=btn(t(only?.setUp?'done':'wait'),()=>{if(only?.setUp)return only.setUp();setupMs=performance.now()-began;countdown()},'go');
      ready.disabled=!only?.setUp;
      // Going forward shows the turn being made. Another tap goes straight on to the next one.
      function update(turning){
        cancelAnimationFrame(frame);
        const now=replay(solved,seq.slice(0,step)),shown=draw(now);view.replaceChildren(shown);
        if(turning&&shade&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
          const before=replay(solved,seq.slice(0,step-1)),m=seq[step-1],long=m.endsWith('2')?520:340;let start;
          click?.();
          const go=at=>{
            start??=at;const p=Math.min(1,(at-start)/long);
            if(p<1){shade(shown,before,m,p*p*(3-2*p),look(0));frame=requestAnimationFrame(go)}else shade(shown,now,undefined,0,look(0));
          };
          shade(shown,before,m,0,look(0));frame=requestAnimationFrame(go);
        }
        list.replaceChildren(moves(seq,step));prev.disabled=!step;next.disabled=step===seq.length;
        position.textContent=step+' / '+seq.length;
      }
      update();card.append(view,list,row(prev,position,next),ready);
      if(only?.setUp)return;
      card.append(btn(t('newRace'),()=>home()));
      work(id).then(()=>{if(id===version){ready.textContent=t('ready')+' · '+time(duration);ready.disabled=false}}).catch(()=>{if(id===version)home(t('fail'))});
    }
    // The rival's turns, and how long it'll take. Nothing's kept if they've gone on to something else.
    async function work(id){
      if(own){path=mine.film.steps.map(s=>s.move);info={};lead=0;duration=mine.ms;return}
      // Only the state is supplied. The solver never sees the scramble route.
      await null;if(id!==version)return;
      const result=await solve(cube,{depth});if(id!==version)return;
      if(!Array.isArray(result.entered)||!result.entered.length||!solves(cube,result.entered))throw Error();
      path=result.entered.slice();info=result;
      const whole=1000*(pace?seconds*path.length:goal);
      lead=Math.min(3000,whole*.15);duration=Math.round(whole+(pace?lead:0));
    }
    // On screen it's already mixed up. The page that has the cube to solve is the game's own, and it's given everything about the rival.
    function away(){
      const id=++version;screen('wait',said('title'));cube=replay(solved,seq);const note=el('p',t('getting'));note.setAttribute('role','status');card.append(draw(cube),note);
      work(id).then(()=>{
        if(id!==version)return;
        onScreen({scramble:seq.map(asHeld),title:said('title'),name:bot(),total:path.length,ms:duration,own,start:spot=>opponent(spot,null),say:said,time});
      }).catch(e=>{console.error(e);if(id===version)home(t('fail'))});
    }
    function countdown(){
      screen('race',said('title'));keepScreen();
      const clock=el('div','3','time'),computer=el('strong'),bar=el('progress'),theirs=el('div','','rival down');
      const status=el('p',t('instruction')),stop=btn(t('stop'),e=>{
        // Keyboard and assistive activation. Pointer presses count only at contact.
        if(!e.detail&&!stop.disabled)finish(performance.now());
      },'go stop');
      status.setAttribute('role','status');bar.max=path.length;bar.value=0;
      bar.setAttribute('aria-label',bot());stop.disabled=true;
      const cancel=btn(t('newRace'),()=>home());
      const shown=draw(cube),calm=matchMedia('(prefers-reduced-motion: reduce)').matches,show=opponent(shown,click);
      computer.textContent='0 / '+path.length;
      theirs.append(row(el('b',bot()),computer),shown,bar);
      card.append(clock,theirs,status,stop,cancel);
      const place=card.getBoundingClientRect();
      if(place.bottom>innerHeight||place.top<0)card.scrollIntoView({block:'start'});
      deadline=performance.now()+3000;
      let lastStep=-1,ended=false;
      function tick(){
        if(phase!=='race')return;
        const now=performance.now();
        // A delayed animation frame must not give the computer a head start.
        if(lastStep===-1&&now>=deadline){
          deadline=now;cancel.remove();
          theirs.style.setProperty('--lift',calm?'0s':(own?300:Math.min(450,lead*.4))+'ms');theirs.classList.remove('down');
          window.addEventListener('pointerdown',contact,true);
        }
        const ms=now-deadline;
        if(ms<0)clock.textContent=Math.ceil(-ms/1000);
        else{
          stop.disabled=ms<guardMs();clock.textContent=time(ms);
          const {done:k,over,wait}=show(ms);
          if(k!==lastStep||over!==ended){
            lastStep=k;ended=over;bar.value=k;computer.textContent=k+' / '+path.length+(wait?' · +2':'');
            if(over)status.textContent=said('finish');
          }
        }
        frame=requestAnimationFrame(tick);
      }
      tick();
    }
    function finish(at){
      const ms=at-deadline;
      if(phase!=='race'||ms<guardMs())return;
      const d=Math.floor(ms/10)-Math.floor(duration/10);
      const got=rival(ms).done;
      const whole=Math.floor(ms/10)*10,keep=own?mine.keep&&(()=>mine.keep(whole)):only?.result?.({ms:whole,won:d<0,target:duration});
      screen('done',d===0?t('tie'):said(d<0?'win':'loss'));
      const summary=el('details');
      summary.append(el('summary',said('route')+' · '+path.length),moves(path,path.length));
      summary.addEventListener('toggle',()=>{if(summary.open&&!own)only?.seen?.()});
      card.append(el('div',time(ms),'time'));
      if(typeof keep==='function'){
        const ask=el('div','','ask'),said=el('p'),both=el('div','','pair'),title=el('h2',t('saveAsk'));said.setAttribute('role','status');
        const end=word=>{title.remove();both.remove();said.textContent=t(word)};
        both.append(btn(t('saveYes'),()=>{if(keep())end('savedTime');else said.textContent=t('unsaved')},'go'),btn(t('saveNo'),()=>end('notSaved')));ask.append(title,both,said);card.append(ask);
      }
      // How far the computer had got.
      if(d<0){
        const beside=el('div','','rival');
        beside.append(row(el('b',bot()),el('strong',got+' / '+path.length)),draw(replay(cube,path.slice(0,got))));card.append(beside);
      }
      card.append(row(el('b',t('player')),el('strong',time(ms))),
        row(el('b',bot()),el('strong',time(duration))),
        row(el('span',t('reading')),el('span',time(setupMs))),
        ...own?[]:[row(el('span',t('solve')),el('span',info.demo?t('saved'):Math.round(info.ms)+' ms'))],
        summary,btn(t('again'),prepare,'go'),btn(t('newRace'),()=>home()));
      if(info.early)summary.before(el('small',t('early')));
    }
    function interrupt(){if(phase==='race')home(t('interrupted'))}
    function visibility(){if(document.hidden)interrupt();else keepScreen()}
    window.addEventListener('pagehide',interrupt);
    document.addEventListener('visibilitychange',visibility);
    if(only?.setUp){seq=only.seq;prepare()}else{
      home();
      if(best&&!only&&!scrambles)Promise.resolve().then(best).then(found=>{if(!found||phase==='closed')return;mine=found;if(phase!=='home'||card.contains(dom.activeElement))return;against(chosen.own);home()}).catch(e=>console.error(e));
    }
    function close(){
      if(phase==='closed')return;
      phase='closed';version++;
      cancelAnimationFrame(frame);releaseScreen();clearGuard();
      window.removeEventListener('pointerdown',contact,true);
      window.removeEventListener('pagehide',interrupt);
      document.removeEventListener('visibilitychange',visibility);
      shell.remove();mounts.delete(element);
    }
    const handle=Object.freeze({close,destroy:close});
    mounts.set(element,handle);
    return handle;
  }
  root.CubeRace=Object.freeze({mount});
})(globalThis);

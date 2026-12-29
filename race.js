// Race against a physical cube. Inject the existing solver, never a second worker.
(function(root){
  'use strict';
  const words={
    title:'Race the computer|Rasio’r cyfrifiadur|Carrera contra el ordenador|挑战电脑|コンピューターと対決',
    demo:'Trial · 8 prepared races|Prawf · 8 ras barod|Prueba · 8 carreras preparadas|试用 · 8组预设比赛|体験版 · 8レース',
    goal:'Target seconds|Targed mewn eiliadau|Segundos objetivo|目标秒数|目標秒数',
    pace:'Seconds per turn|Eiliadau fesul tro|Segundos por giro|每步秒数|1手の秒数',
    reveal:'Show computer moves|Dangos troeon y cyfrifiadur|Mostrar giros del ordenador|显示电脑步骤|コンピューターの手順を表示',
    setup:'Start solved. Red in front, white on top. Follow the scramble on your cube.|Dechreua gyda chiwb wedi’i ddatrys. Coch o dy flaen, gwyn ar y top. Dilyna’r troeon.|Empieza con el cubo resuelto. Rojo delante y blanco arriba. Sigue la mezcla.|从复原状态开始，红前白上，按步骤打乱。|完成状態から赤を手前、白を上にして手順どおりに崩します。',
    prepare:'Set up my cube|Paratoi fy nghiwb|Preparar mi cubo|准备魔方|準備する',
    ready:'Ready · start countdown|Barod · dechrau cyfrif|Iniciar cuenta atrás|开始倒计时|カウントダウン開始',
    stop:'Solved!|Wedi datrys!|¡Resuelto!|已完成！|完成！',
    newRace:'New race|Ras newydd|Otra carrera|新比赛|次のレース',
    again:'Same scramble|Yr un troeon|Misma mezcla|相同打乱|同じスクランブル',
    player:'You|Ti|Tú|你|あなた',
    bot:'Computer|Cyfrifiadur|Ordenador|电脑|コンピューター',
    win:'You won!|Rwyt ti wedi ennill!|¡Ganaste!|你赢了！|勝ち！',
    loss:'Computer won|Y cyfrifiadur enillodd|Ganó el ordenador|电脑获胜|コンピューターの勝ち',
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
    :host{display:block;color:#132c49;font:16px system-ui,sans-serif}
    *{box-sizing:border-box}h1{font-size:clamp(24px,7vw,32px);margin:0;color:#132c49;overflow-wrap:anywhere}p{line-height:1.4;margin:5px 0}
    section{display:grid;gap:14px;background:white;padding:16px;border-radius:22px;border:1px solid #a5d8c4}
    .row{display:flex;gap:10px;align-items:center;justify-content:space-between}
    button,input,select{border:2px solid #142d4b;border-radius:14px;background:white;padding:12px;font:inherit;color:inherit;font-weight:750;min-width:0}
    button{cursor:pointer;box-shadow:0 3px #142d4b;touch-action:manipulation}
    button:disabled{opacity:.48;cursor:default}.go{background:#ffe152;font-size:18px}
    .row button,select{flex:1}input[type=number]{width:28%}input[type=checkbox]{width:20px;height:20px;vertical-align:middle}
    .face{display:grid;grid-template-columns:repeat(3,1fr);gap:3px;background:#102641;border:2px solid #102641;width:105px;height:105px;position:absolute;backface-visibility:hidden}
    i{border-radius:3px}.cube{width:105px;height:105px;position:relative;margin:39px auto;transform-style:preserve-3d;transform:rotateX(-26deg) rotateY(-32deg)}
    .face:nth-child(1){transform:rotateX(90deg) translateZ(52.5px)}
    .face:nth-child(2){transform:rotateY(90deg) translateZ(52.5px)}
    .face:nth-child(3){transform:translateZ(52.5px)}
    .moves{display:grid;grid-template-columns:repeat(6,1fr);gap:5px}
    .moves b{padding:5px 0;border-radius:7px;text-align:center;background:#dcf3e9;font:700 16px monospace}
    .moves b.done{background:#ceefdf}.moves b.now{background:#ffe152;outline:2px solid}
    .time{font-size:clamp(36px,11vw,60px);letter-spacing:-.04em;text-align:center;font-variant-numeric:tabular-nums;font-weight:900}
    progress{width:100%;height:24px;accent-color:#0a6f54}small{color:#075540}.stop{min-height:94px;font-size:26px}
    summary{cursor:pointer}details div{margin-top:10px}
  `;
  const mounts=new WeakMap();
  function mount(element,{solve,language='en',scrambles,depth=15}={}){
    if(!(element instanceof HTMLElement)||typeof solve!=='function'||!root.CubeCheck)throw new TypeError('Race needs a host, CubeCheck and a solver');
    mounts.get(element)?.close();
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
    let version=0,frame,phase,seq,cube,path,info,pace=false,goal=90,seconds=2,show=false;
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
      releaseScreen();phase=name;cancelAnimationFrame(frame);heading.textContent=title;card.replaceChildren(heading);
    }
    function draw(s){
      const c=el('div','','cube');c.setAttribute('aria-hidden','true');
      for(const f of [0,1,2]){
        const face=el('div','','face');
        for(const x of s.slice(f*9,f*9+9)){const i=el('i');i.style.background=colours[x];face.append(i)}
        c.append(face);
      }
      return c;
    }
    function moves(a,step){
      const list=el('div','','moves');
      a.forEach((m,i)=>list.append(el('b',m,i===step?'now':i<step?'done':'')));return list;
    }
    function time(ms){
      const c=Math.floor(ms/10);
      return Math.floor(c/6000)+':'+String(Math.floor(c/100)%60).padStart(2,'0')+'.'+String(c%100).padStart(2,'0');
    }
    function home(message){
      version++;screen('home',t('title'));
      if(message)card.append(el('p',message));
      card.append(draw(CubeCheck.solved));
      if(scrambles)card.append(el('small',t('demo')));
      const kind=el('select'),input=el('input');
      for(const key of ['goal','pace'])kind.add(new Option(t(key),key));
      kind.value=pace?'pace':'goal';input.type='number';input.inputMode='decimal';
      function sync(){
        input.value=pace?seconds:goal;input.min=pace?.1:3;input.max=pace?60:3600;input.step='any';
        input.setAttribute('aria-label',t(kind.value));kind.setAttribute('aria-label',t(kind.value));
      }
      sync();kind.onchange=()=>{pace=kind.value==='pace';sync()};
      const label=el('label'),box=el('input');box.type='checkbox';box.checked=show;label.append(box,' '+t('reveal'));
      card.append(row(kind,input),label,btn(t('prepare'),()=>{
        if(!input.reportValidity()||!input.valueAsNumber)return;
        if(pace)seconds=input.valueAsNumber;else goal=input.valueAsNumber;show=box.checked;
        if(scrambles){
          last=(last+1)%scrambles.length;seq=scrambles[last].split(' ');
        }else{
          seq=[];
          while(seq.length<24){
            const f='URFDLB'[Math.floor(Math.random()*6)];
            if(f!==seq.at(-1)?.[0])seq.push(f+['',"'",'2'][Math.floor(Math.random()*3)]);
          }
        }
        prepare();
      },'go'));
      input.required=true;
    }
    function prepare(){
      const id=++version;
      screen('setup',t('setup'));
      began=performance.now();cube=CubeCheck.replay(CubeCheck.solved,seq);
      let step=0;
      const view=el('div'),list=el('div'),prev=btn('‹',()=>{step--;update()}),next=btn('›',()=>{step++;update()});
      const position=el('strong'),ready=btn(t('wait'),()=>{setupMs=performance.now()-began;countdown()},'go');
      ready.disabled=true;
      function update(){
        view.replaceChildren(draw(CubeCheck.replay(CubeCheck.solved,seq.slice(0,step))));
        list.replaceChildren(moves(seq,step));prev.disabled=!step;next.disabled=step===seq.length;
        position.textContent=step+' / '+seq.length;
      }
      update();card.append(view,list,row(prev,position,next),ready,btn(t('newRace'),()=>home()));
      // Only the state is supplied. The solver never sees the scramble route.
      Promise.resolve().then(()=>id===version?solve(cube,{depth}):null).then(result=>{
        if(id!==version)return;
        if(!Array.isArray(result.entered)||!result.entered.length||!CubeCheck.solves(cube,result.entered))throw Error();
        path=result.entered.slice();info=result;duration=Math.round(1000*(pace?seconds*path.length:goal));
        ready.textContent=t('ready')+' · '+time(duration);ready.disabled=false;
      }).catch(()=>{if(id===version)home(t('fail'))});
    }
    function countdown(){
      screen('race',t('title'));keepScreen();
      const clock=el('div','3','time'),computer=el('strong'),bar=el('progress'),view=el('div');
      const status=el('p',t('instruction')),stop=btn(t('stop'),e=>{
        // Keyboard and assistive activation. Pointer presses count only at contact.
        if(!e.detail&&!stop.disabled)finish(performance.now());
      },'go stop');
      status.setAttribute('role','status');bar.max=path.length;bar.value=0;
      bar.setAttribute('aria-label',t('bot'));stop.disabled=true;
      const cancel=btn(t('newRace'),()=>home());
      card.append(status,clock,stop,row(el('b',t('bot')),computer),bar,view,cancel);
      deadline=performance.now()+3000;
      let lastStep=-1;
      function tick(){
        if(phase!=='race')return;
        const now=performance.now();
        // A delayed animation frame must not give the computer a head start.
        if(lastStep===-1&&now>=deadline){
          deadline=now;cancel.remove();
          window.addEventListener('pointerdown',contact,true);
        }
        const ms=now-deadline;
        if(ms<0)clock.textContent=Math.ceil(-ms/1000);
        else{
          stop.disabled=ms<guardMs();clock.textContent=time(ms);
          const k=Math.min(path.length,Math.floor(ms/duration*path.length));
          if(k!==lastStep){
            lastStep=k;bar.value=k;computer.textContent=k+' / '+path.length;
            if(show)view.replaceChildren(draw(CubeCheck.replay(cube,path.slice(0,k))),moves(path.slice(0,k),k));
            if(k===path.length)status.textContent=t('finish');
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
      screen('done',t(d===0?'tie':d<0?'win':'loss'));
      const summary=el('details');
      summary.append(el('summary',t('route')+' · '+path.length),moves(path,path.length));
      card.append(el('div',time(ms),'time'),row(el('b',t('player')),el('strong',time(ms))),
        row(el('b',t('bot')),el('strong',time(duration))),
        row(el('span',t('reading')),el('span',time(setupMs))),
        row(el('span',t('solve')),el('span',info.demo?t('saved'):Math.round(info.ms)+' ms')),
        summary,btn(t('again'),prepare,'go'),btn(t('newRace'),()=>home()));
      if(info.early)summary.before(el('small',t('early')));
    }
    function interrupt(){if(phase==='race')home(t('interrupted'))}
    function visibility(){if(document.hidden)interrupt();else keepScreen()}
    window.addEventListener('pagehide',interrupt);
    document.addEventListener('visibilitychange',visibility);
    home();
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

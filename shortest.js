// Find the shortest. Mount for a saved personal scramble with a verified best.
// The supplied search adapter owns the shared worker and checks the engine
// against entry.search before using any bits. No worker is created here.
(function(root){
'use strict';
const words={
 title:'Find the shortest|Dod o hyd i’r byrraf|Buscar la más corta|寻找最短解|最短手順を探す',
 best:'Best so far|Gorau hyd yma|Mejor hasta ahora|目前最佳|現在の最短',
 turns:'Moves|Troiadau|Movimientos|步数|手数',
 min:'At least|O leiaf|Al menos|至少|最低でも',
 active:'Search time|Amser chwilio|Tiempo de búsqueda|搜索用时|探索時間',
 start:'Loading search…|Yn llwytho’r chwiliad…|Cargando búsqueda…|正在加载搜索…|探索を準備中…',
 running:'Checking solutions of length %|Gwirio atebion o hyd %|Buscando soluciones de % movimientos|正在检查 % 步解法|% 手の解を探索中',
 parts:'Sections checked|Rhannau wedi’u gwirio|Secciones revisadas|已检查的部分|確認済みの区分',
 keep:'Keep this screen open. Switching away pauses the search.|Cadwa’r sgrin hon ar agor. Bydd gadael yn oedi’r chwiliad.|Mantén esta pantalla abierta. Al salir se pausa la búsqueda.|请保持此页面打开。离开会暂停搜索。|この画面を離れると探索は一時停止します。',
 stopping:'Pausing search…|Wrthi’n oedi’r chwiliad…|Pausando la búsqueda…|正在暂停搜索…|探索を一時停止しています…',
 ask18:'Check for an 18-move solution?|Chwilio am ateb mewn 18 tro?|¿Buscar una solución de 18 movimientos?|要搜索 18 步解法吗？|18手の解を探しますか？',
 warning:'This can take 25 minutes or more. Your phone may get hot and use a lot of battery. You can pause at any time.|Gall hyn gymryd 25 munud neu fwy. Gall dy ffôn fynd yn boeth a defnyddio llawer o’r batri. Gelli di oedi’r chwiliad unrhyw bryd.|Puede tardar 25 minutos o más. El teléfono puede calentarse y consumir mucha batería. Puedes pausar la búsqueda en cualquier momento.|搜索可能需要 25 分钟或更长时间。手机可能会发热并消耗较多电量。你可以随时暂停。|25分以上かかることがあります。スマートフォンが熱くなったり、バッテリーを多く消費したりすることがあります。いつでも一時停止できます。',
 proceed:'Keep going|Dal ati|Continuar|继续搜索|続ける',
 later:'Not now|Ddim nawr|Ahora no|暂不搜索|今はしない',
 pause:'Pause|Oedi|Pausar|暂停|一時停止',
 resume:'Resume|Ailddechrau|Reanudar|继续|再開',
 stop:'Stop|Stopio|Detener|停止|停止',
 paused:'Search paused|Chwilio wedi’i oedi|Búsqueda en pausa|搜索已暂停|探索を一時停止しました',
 stopped:'Search stopped|Chwilio wedi dod i ben|Búsqueda detenida|搜索已停止|探索を停止しました',
 found:'Shorter solution saved|Ateb byrrach wedi’i gadw|Solución más corta guardada|已保存更短的解法|より短い手順を保存しました',
 proven:'Proven shortest|Profwyd mai hwn yw’r byrraf|Mínimo demostrado|已证明为最短解|最短と証明済み',
 proof:'All shorter lengths ruled out.|Mae pob hyd byrrach wedi’i ddiystyru.|Se han descartado todas las longitudes menores.|已排除所有更短的解法。|これより短い手順はありません。',
 engine:'Couldn’t load the search engine.|Methu llwytho’r peiriant chwilio.|No se pudo cargar el motor de búsqueda.|无法加载搜索引擎。|探索エンジンを読み込めません。',
 failed:'Search failed. Try again.|Methodd y chwiliad. Rho gynnig arall arni.|La búsqueda falló. Inténtalo de nuevo.|搜索失败，请重试。|探索に失敗しました。もう一度お試しください。',
 changed:'The saved cube changed. Reopen it.|Newidiodd y ciwb sydd wedi’i gadw. Agora ef eto.|El cubo guardado cambió. Vuelve a abrirlo.|保存的魔方已更改，请重新打开。|保存されたキューブが変わりました。開き直してください。',
 storage:'Couldn’t save progress. Check device storage.|Methu cadw cynnydd. Gwiria le storio’r ddyfais.|No se pudo guardar el progreso. Comprueba el almacenamiento.|无法保存进度，请检查存储空间。|進行状況を保存できません。空き容量を確認してください。',
 retry:'Try again|Rho gynnig arall arni|Reintentar|重试|再試行',
 back:'Back to this cube|Yn ôl at y ciwb hwn|Volver a este cubo|返回此魔方|このキューブに戻る'
};
const mounts=new WeakMap(),empty='0'.repeat(81),full='f'.repeat(81);
const wayOK=n=>n===0||n===1;
const engineOK=s=>typeof s==='string'&&s.length>0&&s.length<=128;
function mark(done,piece){
 const k=piece>>2,bit=1<<(piece%4);
 return done.slice(0,k)+(parseInt(done[k],16)|bit).toString(16)+done.slice(k+1);
}
function count(done){
 let n=0;
 for(const digit of done)for(let x=parseInt(digit,16);x;x&=x-1)n++;
 return n;
}
function clock(ms){
 const s=Math.floor(ms/1000);
 return [Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(n=>String(n).padStart(2,'0')).join(':');
}
function mount(host,{entry,search,language='en',onClose=()=>{}}){
 mounts.get(host)?.close();
 const {id,cube}=entry,library=root.CubeLibrary;
 const lang=typeof language==='function'?language():language;
 const column=Math.max(0,['en','cy','es','zh','ja'].indexOf(lang.split('-')[0]));
 const t=(k,n)=>words[k].split('|')[column].replace('%',String(n));
 const shell=document.createElement('div'),view=shell.attachShadow({mode:'open'});
 shell.lang=lang;host.replaceChildren(shell);
 const el=(tag,parent,text='')=>{
   const node=document.createElement(tag);node.textContent=text;parent.append(node);return node;
 };
 el('style',view,`
 :host{display:block;color:#142f48;font:600 16px/1.4 system-ui,sans-serif}
 [hidden]{display:none!important}
 *{box-sizing:border-box;overflow-wrap:anywhere}
 section{margin:auto;max-width:480px;background:#e8f7f1;border-radius:20px;padding:clamp(10px,4vw,18px)}
 h2{font-size:21px;margin:0}h3{font-size:17px;margin:0 0 12px;color:#086753}
 article{border:1px solid #c3deda;background:white;border-radius:16px;padding:14px}
 header,footer{display:grid;grid-template-columns:1fr 1fr;gap:10px}
 header div{display:flex;flex-direction:column;justify-content:space-between}
 strong{display:block;font-size:32px;line-height:1.15;color:#006953}
 small{display:block;color:#486279;font-size:14px}
 p{margin:10px 0 4px}output{display:flex;justify-content:space-between;gap:6px;font-variant-numeric:tabular-nums;margin-top:12px}
 progress{width:100%;height:18px;accent-color:#06775c}
 footer{margin-top:14px}button{min-height:46px;background:white;border:2px solid #142f48;border-radius:14px;color:inherit;font:inherit;padding:8px;cursor:pointer}
 button.primary{background:#ffe252;box-shadow:0 3px #142c44}
 button:only-child,button.back{grid-column:1/-1}
 button.back{background:transparent;border:0;text-decoration:underline}
 `);
 const panel=el('section',view);
 el('h2',panel,t('title'));const name=el('h3',panel);
 const card=el('article',panel);
 el('small',card,t('turns'));
 const stats=el('header',card);
 const metric=k=>{const box=el('div',stats);el('small',box,t(k));return el('strong',box)};
 const best=metric('best'),minimum=metric('min');
 const message=el('p',card);message.setAttribute('role','status');
 const bar=el('progress',card);bar.max=324;bar.setAttribute('aria-label',t('parts'));
 const parts=el('small',card),time=el('output',card,t('active')),elapsed=el('b',time);
 time.setAttribute('aria-live','off');
 const hint=el('small',panel),controls=el('footer',panel);
 const button=(key,fn,cls='')=>{
   const b=el('button',controls,t(key));b.type='button';b.className=cls;b.dataset.action=key;b.onclick=fn;
 };
 let saved,partial=null,ms=0,run=null,stopping=null,state='',closed=false,improved=false;
 // Read the exact local entry, never a mask supplied by the caller.
 function flush(){
   if(!saved)return false;
   if(!library.checkpoint(saved,partial,ms)){
     if(library.lastError==='missing')return false;
     throw Error('storage')
   }
   return true;
 }
 const length=()=>saved.best.entered.length;
 const proven=()=>saved.excluded===length()-1;
 // Long sections can take many seconds. Count active time even before the worker replies.
 const spent=()=>run?Math.max(ms,run.base+Math.floor(performance.now()-run.began)):ms;
 function render(next){
   const active=next==='running'||next==='start';
   if(saved){
     name.textContent=saved.name;best.textContent=length();minimum.textContent=Math.max(cube===CubeCheck.solved?0:1,saved.excluded+1);
   }else best.textContent=minimum.textContent='–';
   const text=(improved&&next==='proven'?t('found')+' · ':'')+t(next,saved?saved.excluded+1:0);
   if(message.textContent!==text)message.textContent=text;
   bar.hidden=parts.hidden=!partial||!['running','paused','stopped','start'].includes(next);
   if(partial){bar.value=count(partial.done);parts.textContent=t('parts')+' · '+bar.value+' / 324'}
   elapsed.textContent=clock(spent());
   hint.textContent=active?t('keep'):next==='proven'?t('proof'):next==='ask18'?t('warning'):'';
   hint.style.marginTop=next==='ask18'?'12px':'';
   if(next===state)return;
   if(state==='start'&&next==='running'){state=next;return}
   state=next;controls.replaceChildren();
   if(next==='ask18'){
     button('proceed',()=>{
       if(closed||state!=='ask18')return;
       if(!library.allow18(saved))return render(library.lastError==='missing'?'changed':'storage');
       start();
     },'primary');
     button('later',back);
     return;
   }
   if(active||next==='paused'){
     if(active)button('pause',()=>halt('paused'),'primary');
     else button('resume',start,'primary');
     button('stop',()=>halt('stopped'));
   }else if(next==='found')button('resume',start,'primary');
   else if(['failed','engine'].includes(next))button('retry',start,'primary');
   button('back',back,'back');
 }
 function back(){
   close();onClose(id);
 }
 function current(){
   const e=library.get(id);
   return e&&e.id===id&&e.cube===cube&&!e.builtIn&&e.best&&Array.isArray(e.best.entered)&&
     CubeCheck.solves(cube,e.best.entered)&&Number.isInteger(e.excluded)&&e.excluded>=-1&&
     e.excluded<e.best.entered.length?e:null;
 }
 // The phone may decline a lock or release it under power pressure.
 // A delayed grant belongs only to the visible run that requested it.
 let lock=null,pending=null;
 function releaseScreen(){
   pending=null;
   const held=lock;lock=null;
   if(held)held.release().catch(()=>{});
 }
 async function keepScreen(){
   if(!run||closed||document.hidden||lock||pending)return;
   const request=pending=run;
   try{
     const held=await navigator.wakeLock.request('screen');
     if(pending!==request||run!==request||closed||document.hidden){
       await held.release();return;
     }
     lock=held;
     held.addEventListener('release',()=>{if(lock===held)lock=null},{once:true});
   }catch{} // Unsupported devices and permission errors must not interrupt a search.
   finally{if(pending===request)pending=null}
 }
 function halt(next){
   releaseScreen();
   const total=spent();
   if(total-ms>=1000)ms=total; // Leaving immediately should not create a resumable search.
   const old=run;
   if(old){old.ending=next;stopping=old}
   try{old?.handle?.stop()}catch{}
   if(run===old&&old)run=null;
   try{if(!flush())next='changed'}catch{next='storage'}
   render(next);
 }
 function save(best,excluded){
   // Update the answer through the library. The first saved set-up stays fixed.
   if(library.add({cube,best,excluded,progress:{source:saved,ms}})!==id)return false;
   const e=current();
   if(!e||e.best.entered.length>best.entered.length||e.excluded<excluded)return false;
   saved=e;partial=null;
   return true;
 }
 function receive(r,m){
   if(closed||!m)return;
   // A stop acknowledgement may arrive after the Pause button has returned.
   // Accept only its time and only until another run starts.
   const finalTime=r===stopping&&['stopped','proven','error'].includes(m.type);
   if(!finalTime&&(r!==run||r.ending))return;
   if(m.id!=null){
     if(r.id!=null&&r.id!==m.id)return;
     r.id=m.id;
   }else if(m.type!=='ready'&&m.type!=='error')return;
   if(Number.isFinite(m.ms)&&m.ms>=0&&Number.isSafeInteger(Math.floor(m.ms)))
     ms=Math.max(ms,r.base+Math.floor(m.ms));
   if(finalTime){
     stopping=null;
     if(!run)render(flush()?(state==='stopping'?'ask18':state):'changed');
     return;
   }
   const type=m.type;
   if(type==='error'||type==='stopped'){
     run=null;halt(type==='stopped'?'paused':m.reason==='engine'?'engine':'failed');return;
   }
   if(type==='ready'){
     if(!engineOK(m.engine)||r.engine&&r.engine!==m.engine)return halt('failed');
     r.engine=m.engine;
     if(partial&&partial.engine!==r.engine){partial=null;if(!flush())return halt('changed')}
     render('running');return;
   }
   if(!r.engine)return halt('failed');
   if(type==='piece'){
     if(m.length>=length()||m.length!==saved.excluded+1||m.length<12||!wayOK(m.way)||
        !Number.isInteger(m.piece)||m.piece<0||m.piece>=324||partial&&partial.way!==m.way)return halt('failed');
     if(!partial)partial={engine:r.engine,length:m.length,way:m.way,done:empty};
     partial.done=mark(partial.done,m.piece);
     if(Date.now()-r.last>=3000){if(!flush())return halt('changed');r.last=Date.now()}
     render('running');return;
   }
   const live=current();
   if(!live||live.date!==saved.date||live.excluded!==saved.excluded||live.best.entered.length!==length())return halt('changed');
   if(type==='excluded'){
     if(m.excluded!==saved.excluded+1||m.excluded>=length()||m.excluded>=12&&partial?.done!==full)return halt('failed');
     if(!save(saved.best,m.excluded))return halt('storage');
     // The shared worker advances automatically. Ignore queued work and
     // wait for its stop acknowledgement before presenting either choice.
     if(askBefore18()){
       releaseScreen();
       run=null;stopping=r;r.ending='stopping';
       render('stopping');
       r.handle.stop();
       return;
     }
     if(!proven())render('running');
     return;
   }
   if(type==='found'){
     if(!Array.isArray(m.entered)||m.entered.length>=length()||m.entered.length<=saved.excluded||
        !CubeCheck.solves(cube,m.entered))return halt('failed');
     if(!save({entered:m.entered,moves:m.moves,hold:m.hold},saved.excluded))return halt('storage');
     improved=true;
   }else if(type!=='proven'||!proven())return halt('failed');
   run=null;releaseScreen();
   if(type==='proven'&&!flush())return render('changed');
   render(proven()?'proven':'found');
 }
 function askBefore18(){
   return saved.excluded===17&&!proven()&&!saved.allow18;
 }
 function start(){
   if(closed||run)return;
   const e=current();
   if(!e||saved&&saved.date!==e.date)return render('changed');
   saved=e;
   partial=e.search?{...e.search}:null;
   ms=e.searchMs||0;
   if(proven()){partial=null;render('proven');return}
   if(askBefore18())return render('ask18');
   if(document.hidden){render('paused');return}
   stopping=null;
   const r=run={base:ms,last:Date.now(),began:performance.now()};
   render('start');keepScreen();
   try{
     const request={...e,search:partial?{...partial}:null};
     r.handle=search(request,m=>{
       try{receive(r,m)}catch{if(run===r||!run&&!closed)halt('storage')}
     });
     if(r.ending)r.handle?.stop();
     else if(run===r&&typeof r.handle?.stop!=='function')halt('failed');
   }catch{if(run===r)halt('engine')}
 }
 const ticking=setInterval(()=>{if(run)elapsed.textContent=clock(spent())},500);
 const pause=()=>{if(run)halt('paused')};
 const visibility=()=>{if(document.hidden)pause();else keepScreen()};
 function close(){
   if(closed)return;
   pause();clearInterval(ticking);closed=true;mounts.delete(host);shell.remove();
   document.removeEventListener('visibilitychange',visibility);
   root.removeEventListener('pagehide',pause);
 }
 const api=Object.freeze({close,matches:e=>saved&&e.id===id&&e.cube===cube&&e.date===saved.date&&
   e.excluded===saved.excluded&&e.best?.entered.length===length()});
 mounts.set(host,api);
 document.addEventListener('visibilitychange',visibility);
 root.addEventListener('pagehide',pause);
 start();
 return api;
}
root.CubeShortest=Object.freeze({mount});
})(globalThis);

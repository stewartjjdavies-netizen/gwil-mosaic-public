// node tests/shortest.mjs — local Chromium, actual CubeLibrary, no solver download.
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
try{
 const p=await browser.newPage({viewport:{width:320,height:568},hasTouch:true});
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.route('**/*',r=>r.fulfill({contentType:'text/html',body:'<!doctype html><meta charset="utf-8"><main></main>'}));
 await p.goto('http://localhost/');
 for(const path of ['cube-check.js','library.js','shortest.js'])await p.addScriptTag({path});
 const passes=await p.evaluate(async()=>{
   const lib=CubeLibrary,host=document.querySelector('main'),runs=[],checks=[];
   const ok=(value,why)=>{if(!value)throw Error(why+' · '+host.firstChild?.shadowRoot?.textContent.slice(-230))};
   const el=s=>host.firstChild.shadowRoot.querySelector(s);
   const click=k=>el('[data-action='+k+']').click();
   const status=()=>el('p').textContent;
   const engine='htm-324-1';
   function search(entry,send){
     const id=runs.length+1;
     const run={entry,stops:0,ms:0,emit(type,fields={}){
       this.ms=fields.ms??this.ms;send({id,type,ms:this.ms,...fields});
     },stop(){this.stops++;this.emit('stopped',{ms:this.ms+100})}};
     runs.push(run);return run;
   }
   const last=()=>runs.at(-1);
   const ready=(version=engine)=>last().emit('ready',{engine:version});
   const piece=(piece,way=1,ms=1000,length=12)=>last().emit('piece',{piece,length,way,ms});
   const open=(entry,opts={})=>CubeShortest.mount(host,{entry,search,...opts});
   // Synthetic depth messages exercise bookkeeping only. No search or timing claims.
   const turns="R U F D2 B' L2 R' U2 F L D B2 R2 U".split(' ');
   const inverse=t=>t.slice().reverse().map(m=>m.endsWith('2')?m:m.length===2?m[0]:m+"'");
   const cube=CubeCheck.replay(CubeCheck.solved,turns);
   const id=lib.add({name:'Test <img> & puzzle',cube,best:{entered:inverse(turns)},excluded:11});
   const get=()=>lib.get(id);
   const locks=[],tick=()=>new Promise(done=>setTimeout(done,0));
   const wake=value=>Object.defineProperty(navigator,'wakeLock',{configurable:true,value});
   function grant(){
     const held=new EventTarget();
     held.releases=0;
     held.release=async()=>{held.releases++;held.dispatchEvent(new Event('release'))};
     locks.push(held);return held;
   }
   const normal={request:async kind=>{ok(kind==='screen','screen request');return grant()}};
   wake(normal);
   const trial=open(get());await tick();
   ok(locks.length===1,'first request');
   click('pause');ok(locks[0].releases===1,'pause releases');
   click('resume');await tick();
   Object.defineProperty(document,'hidden',{value:true,configurable:true});
   document.dispatchEvent(new Event('visibilitychange'));
   ok(locks[1].releases===1&&status()==='Search paused','hidden releases');
   delete document.hidden;
   document.dispatchEvent(new Event('visibilitychange'));await tick();
   ok(locks.length===3&&status()==='Auto resumed'&&!!el('[data-action=pause]'),'coming back carries on by itself, and says so');
   click('pause');ok(locks[2].releases===1&&status()==='Search paused','pausing again releases');
   const away=()=>{Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'));delete document.hidden};
   const home=async()=>{document.dispatchEvent(new Event('visibilitychange'));await tick()};
   away();await home();
   ok(locks.length===3&&status()==='Search paused','a search paused by hand stays paused');
   click('resume');await tick();ok(status()!=='Auto resumed','pressing Resume isn’t called automatic');
   window.dispatchEvent(new Event('pagehide'));away();ok(status()==='Search paused','leaving the page pauses');
   window.dispatchEvent(new Event('pageshow'));await home();
   ok(locks.length===5&&status()==='Auto resumed','it starts once however the page comes back');
   await new Promise(done=>setTimeout(done,4700));ok(/^(Loading|Looking)/.test(status()),'the message goes');
   away();trial.close();await home();ok(locks.length===5,'a closed search doesn’t start again');
   let resolve;
   wake({request:()=>new Promise(done=>{resolve=done})});
   const late=open(get());click('pause');wake(normal);click('resume');await tick();
   const live=locks.at(-1),stale=grant();resolve(stale);await tick();
   ok(stale.releases===1&&!live.releases,'late lock cannot replace current');
   late.close();ok(live.releases===1,'close releases');
   const visible=open(get());await tick();
   await locks.at(-1).release(); // The platform revoked the lock.
   const count=locks.length;
   document.dispatchEvent(new Event('visibilitychange'));await tick();
   ok(locks.length===count+1,'visible active search reacquires');
   last().emit('stopped');ok(locks.at(-1).releases===1,'yield releases');visible.close();
   const fail=open(get());await tick();last().emit('error',{reason:'engine'});
   ok(locks.at(-1).releases===1,'engine error releases');fail.close();
   wake({request:async()=>{throw Error('denied')}});
   const denied=open(get());await tick();ready();ok(status().includes('Looking for'),'permission denied');denied.close();
   wake(undefined);
   const unsupported=open(get());await tick();ready();ok(status().includes('Looking for'),'unsupported');unsupported.close();
   wake(normal);
   checks.push('screen lock lifetime, background, delayed grant, denial and unsupported device');
   const startMs=get().searchMs||0;
   const imported={length:12,engine,done:'f'.repeat(81),way:0};
   let screen=open({...get(),search:imported});
   ok(!last().entry.search&&!el('img'),'ignore caller mask, render names as text');
   ready();piece(0);piece(3);piece(4);piece(323);piece(4,1,2200);
   ok(el('progress').value===4&&el('progress').max===324&&get().excluded===11,'unique pieces');
   const old=last();click('pause');
   ok(old.stops===1&&status()==='Search paused','pause issues one stop');
   const checkpoint=get(),exported=lib.backup().entries.find(e=>e.id===id);
   ok(checkpoint.search?.length===12&&checkpoint.searchMs===startMs+2300,'partial work lives on entry');
   ok(!('search' in exported)&&!('searchMs' in exported),'local work excluded from backup');
   lib.restore({version:1,entries:[{...exported,search:imported,searchMs:999999}]});
   ok(get().search.done===checkpoint.search.done&&get().searchMs===startMs+2300,'import cannot change local work');
   click('resume');
   ok(last().entry.search.done==='91'+'0'.repeat(78)+'8'&&last().entry.search.way===1,'mask order and direction');
   old.emit('excluded',{excluded:12,ms:99999});ready();
   last().emit('error',{id:999,reason:'engine'});
   piece(7,1,1800);
   ok(el('b').textContent==='00:00:'+String(Math.floor((startMs+4100)/1000)).padStart(2,'0')&&get().excluded===11,'run id, stale callbacks, cumulative time');
   window.dispatchEvent(new Event('pagehide'));
   ok(last().stops===1&&status()==='Search paused','pagehide');
   screen.close();screen=open(get());
   ok(last().entry.search.done.startsWith('99'),'persisted across remount');
   ready('htm-324-2');ok(el('progress').hidden,'engine mismatch drops old bits');
   piece(1,0);click('back');
   ok(last().stops===1&&get().search,'leaving stops it and keeps the place');
   screen.close();checks.push('pause, resume, leaving, time, engine change, stale run, local-only bits');

   screen=open(get());ready('htm-324-2');
   last().emit('excluded',{excluded:12});
   ok(get().excluded===11&&status().includes('failed'),'incomplete mask cannot advance');
   click('retry');ready();
   for(let i=0;i<324;i++)piece(i);
   ok(get().excluded===11&&el('progress').value===324,'full mask alone is not proof');
   click('pause');click('resume');ready();
   ok(last().entry.search.done==='f'.repeat(81),'full mask on restart');
   const writesAtDepth=[],set=Storage.prototype.setItem;
   Storage.prototype.setItem=function(k,v){
     if(k==='cubeQuest.scrambles.v1')writesAtDepth.push(JSON.parse(v).entries.find(e=>e.id===id));
     return set.call(this,k,v);
   };
   last().emit('excluded',{excluded:12});
   Storage.prototype.setItem=set;
   ok(writesAtDepth.length===1&&!writesAtDepth[0].search&&writesAtDepth[0].excluded===12,'atomic completion');
   ok(get().excluded===12&&el('progress').hidden,'worker acknowledged exclusion');
   last().emit('proven');
   ok(!status().includes('Proven')&&get().excluded===12,'early proof refused');
   click('retry');ready();last().emit('stopped',{ms:2011});
   ok(status()==='Search paused','shared worker yields');
   click('resume');ready();piece(0,0,500,13);piece(1,1,600,13);
   ok(status().includes('failed')&&get().excluded===12,'direction cannot change');
   screen.close();checks.push('completed length, full mask restart, invalid proof and shared worker yield');

   const one=CubeCheck.replay(CubeCheck.solved,'R');
   const small=lib.add({name:'One',cube:one,best:{entered:['U',"U'","R'"]}});
   const short=()=>lib.get(small);
   let writes=0;
   window.CubeLibrary={...lib,add(data){
     ok(!('scramble' in data)&&!('setup' in data),'no old setup forwarded');
     const result=lib.add(data);writes++;
     return result;
   }};
   screen=open(short());ready();
   last().emit('found',{entered:['F']});
   ok(writes===0&&status().includes('failed'),'bad answer rejected');
   click('retry');ready();last().emit('excluded',{excluded:0});
   await tick();const heldFound=locks.at(-1);
   last().emit('found',{entered:["R'"],moves:["R'"],hold:{U:'U',F:'F'}});
   ok(heldFound.releases===1,'found releases');
   ok(writes===2&&short().best.entered.length===1&&short().excluded===0,'verified shorter saved via add');
   ok(status().includes('Shorter')&&status().includes('Proven'),'shorter and shortest');
   const before=runs.length;screen.close();screen=open(short());
   ok(before===runs.length&&status()==='Proven shortest','no restart after proof');
   screen.close();window.CubeLibrary=lib;
   checks.push('invalid result rejected, shorter answer via real add');

   {
     const c=CubeCheck.replay(CubeCheck.solved,"R U F'");
     const setup="R U F B2 R2 L2 F2 B2 L2 R2";
     const k=lib.add({cube:c,best:{entered:['F',"U'",'D',"D'","R'"]},excluded:2});
     ok(lib.prepared(k,setup)&&lib.get(k).setup===setup,'real setup persisted');
     screen=open(lib.get(k));ready();
     last().emit('found',{entered:['F',"U'","R'"]});
     const e=lib.get(k);
     ok(e.best.entered.length===3&&e.setup===setup&&CubeCheck.replay(CubeCheck.solved,e.setup)===c,'fixed setup after improvement');
     const backup=lib.backup();
     ok(backup.entries.find(x=>x.id===k).setup===setup,'backup keeps original setup');
     screen.close();checks.push('real library keeps identical set-up after 5 to 3 moves');
   }

   // A valid shorter answer can stand on its own without a proof.
   const three=CubeCheck.replay(CubeCheck.solved,'F U L');
   const triple=["L'","U'","F'"];
   const tri=lib.add({cube:three,best:{entered:['D',"D'",...triple]}});
   screen=open(lib.get(tri));ready();
   last().emit('found',{entered:triple});
   ok(status()==='Shorter solution saved'&&lib.get(tri).excluded===-1,'no invented proof');
   screen.close();
   window.CubeLibrary={...lib,add:()=>null};
   screen=open(lib.get(tri));ready();last().emit('excluded',{excluded:0});
   ok(status().includes('save')&&lib.get(tri).excluded===-1,'failed write cannot advance bound');
   screen.close();window.CubeLibrary=lib;

   const two=CubeCheck.replay(CubeCheck.solved,'R U');
   const pair=lib.add({name:'Two',cube:two,best:{entered:["U'","R'"]},excluded:0});
   screen=open(lib.get(pair));ready();await tick();const heldProof=locks.at(-1);
   last().emit('excluded',{excluded:1});last().emit('proven',{ms:1200});
   ok(heldProof.releases===1,'proof releases');
   ok(status()==='Proven shortest'&&lib.get(pair).excluded===1,'existing solution proven');
   screen.close();
   for(const language of ['en','cy','es','zh-Hans','ja']){
     screen=open(get(),{language});ready();
     ok(el('section').scrollWidth<=el('section').clientWidth,'layout '+language);
     last().emit('error',{reason:'engine'});
     ok(el('[data-action=retry]')&&get().excluded===12,'engine error');
     if(language==='en')ok(status().includes('load'),'load message');
     click('retry');ready();last().emit('error',{reason:'failed'});
     ok(el('[data-action=retry]')&&get().excluded===12,'search failure');
     screen.close();
   }
   screen=open(get(),{search(e,send){
     const r=search(e,send);r.stop=()=>{r.stops++};return r;
   }});
   ready();const delayed=last();
   const initial=el('b').textContent;
   click('pause');delayed.emit('stopped',{ms:7000});
   ok(el('b').textContent!==initial,'delayed stop time');
   click('resume');ready();const resumed=el('b').textContent;
   delayed.emit('stopped',{ms:90000});
   ok(el('b').textContent===resumed,'previous time cannot leak into new run');
   screen.close();
   screen=open(get(),{search(){throw Error('load')}});
   ok(status().includes('load'),'synchronous adapter failure');screen.close();
   screen=open(get());ready();
   localStorage.removeItem('cubeQuest.scrambles.v1');
   last().emit('found',{entered:inverse(turns)});
   ok(status().includes('changed')&&!get(),'no resurrection of deleted entry');
   screen.close();
   checks.push('existing proof, load failure, retry, five narrow layouts, deleted entry');
   // Drive the boundary with deterministic worker events, including a
   // delayed acknowledgement and a queued part from the old run.
   const route20="U R2 F B R B2 R U2 L B2 R U' D' R2 F R' L B2 U2 F2".split(' ');
   const fixture=n=>{
     const path=route20.slice(0,n);
     return lib.add({name:'Length '+n,cube:CubeCheck.replay(CubeCheck.solved,path),
       best:{entered:inverse(path)},excluded:16});
   };
   const at18=fixture(18),at19=fixture(19),at20=fixture(20);
   function finish17(){
     for(let i=0;i<324;i++)piece(i,0,1000+i,17);
     last().emit('excluded',{excluded:17,ms:1400});
   }
   screen=open(lib.get(at18));ready();finish17();
   ok(!el('[data-action=proceed]')&&!last().stops,'best 18 needs no question');
   last().emit('proven');ok(status()==='Proven shortest','18 is already proven');
   screen.close();
   screen=open(lib.get(at19),{search(e,send){
     const r=search(e,send);r.stop=()=>{r.stops++};return r;
   }});
   await tick();ready();const held=locks.at(-1),ending=last();
   finish17();
   ok(ending.stops===1&&held.releases===1&&!el('[data-action=proceed]'),'release and wait for real stop');
   ending.emit('piece',{length:18,way:0,piece:0});
   ending.emit('stopped',{ms:1500});
   ok(el('[data-action=proceed]')&&!lib.get(at19).search&&lib.get(at19).excluded===17,'ignore queued work');
   const runCount=runs.length,lockCount=locks.length;
   window.dispatchEvent(new Event('pagehide'));screen.close();
   for(const [language,yes,no] of [
     ['en-GB','Keep going','Not now'],['cy','Dal ati','Ddim nawr'],['es','Continuar','Ahora no'],
     ['zh-Hans','继续搜索','暂不搜索'],['ja','続ける','今はしない']
   ]){
     const ui=lib.mount(host,{open:at19,language,search});
     click('search');await tick();
     const view=el('main').firstChild.shadowRoot;
     const pick=k=>view.querySelector('[data-action='+k+']');
     ok(pick('proceed').textContent===yes&&pick('later').textContent===no,language+' both choices');
     ok(view.querySelector('section>small').innerText.includes('25')&&
       view.querySelector('section').scrollWidth<=320,language+' warning fits');
     ok(runs.length===runCount&&locks.length===lockCount,'no worker or lock while asking');
     pick('later').click();
     ok(!lib.get(at19).allow18&&el('main').dataset.entry===at19,'not now returns to cube');
     if(language==='en-GB')ok(el('.hero').innerText.includes('At least 18')&&
       el('[data-action=search]').textContent==='Resume search','bound and resume visible');
     ui.close();
   }
   screen=open(lib.get(at19));click('proceed');ready();await tick();
   ok(last().entry.excluded===17&&locks.length===lockCount+1,'restart from 18 only on consent');
   piece(3,0,2000,18);click('pause');screen.close();
   screen=open(lib.get(at19));ready();
   ok(last().entry.search.done.startsWith('8')&&!el('[data-action=proceed]'),'continue partial 18 without another prompt');
   screen.close();
   ok(!('allow18' in lib.backup().entries.find(e=>e.id===at19)),'consent stays local');
   screen=open(lib.get(at20));ready();finish17();
   ok(el('[data-action=proceed]')&&!lib.get(at20).allow18,'each cube asks independently');
   screen.close();
   // The saved bound reaches 18 while they're away. Coming back asks, and carrying on by hand isn't called automatic.
   const shifted=route20.slice(1),far={name:'Away',cube:CubeCheck.replay(CubeCheck.solved,shifted),best:{entered:inverse(shifted)}},farId=lib.add({...far,excluded:16});
   screen=open(lib.get(farId));ready();away();lib.add({...far,excluded:17});const before18=runs.length;
   delete document.hidden;document.dispatchEvent(new Event('visibilitychange'));
   ok(el('[data-action=proceed]')&&runs.length===before18,'coming back still asks before 18');
   click('proceed');ok(runs.length===before18+1&&status()!=='Auto resumed','going on by hand isn’t called automatic');screen.close();
   localStorage.removeItem('cubeQuest.scrambles.v1');
   checks.push('17 to 18 boundary, stop handshake, wake release, five languages, defer and per-cube opt-in');
   // Drive the actual saved-cube actions, including both delete taps.
   const key='cubeQuest.scrambles.v1',oldKey='cubeQuest.shortest.v1.'+id;
   lib.restore({version:1,entries:[checkpoint]});
   ok(!get().search&&!get().searchMs&&get().excluded===-1,'fresh restore trusts no search results');
   lib.add({cube,best:get().best,excluded:11});
   for(const [language,label,back] of [
     ['en-GB','Find the fewest moves','Back'],
     ['cy','Dod o hyd i’r ateb byrraf','Yn ôl'],
     ['es','Buscar la solución más corta','Volver'],
     ['zh-Hans','寻找最短解','返回'],
     ['ja','最短手順を探す','戻る']
   ]){
     const ui=lib.mount(host,{open:id,search:()=>({stop(){}}),language});
     ok(el('[data-action=search]').textContent===label&&el('main').scrollWidth<=320,'action '+language);
     click('search');
     const button=el('[data-action=back]');
     ok(button.getAttribute('aria-label')===back&&!el('main').firstChild.shadowRoot.querySelector('[data-action=back]'),'one way back, named in '+language);
     button.click();
     ok(el('main').dataset.entry===id&&el('[data-action=search]'),'same saved cube '+language);
     ui.close();
   }
   checks.push('Back returns to the same saved cube in all five languages');
   const mount=()=>lib.mount(host,{open:id,search});
   const shelf=mount(),inside=()=>el('main').firstChild.shadowRoot;
   click('search');ready();piece(19);piece(323);
   click('back');
   ok(get().search?.done.endsWith('8')&&el('[data-action=search]').textContent==='Resume search','back saves');
   click('search');ready();piece(6);
   const previous=last();shelf.close();
   ok(previous.stops===1&&get().search,'library exit stops and saves');
   const reopened=mount();
   localStorage.setItem(oldKey,'obsolete');
   click('delete');click('delete');
   previous.emit('excluded',{excluded:12});
   ok(!get()&&!localStorage.getItem(oldKey)&&JSON.parse(localStorage.getItem(key)).entries.length===0,'delete clears all progress');
   reopened.close();
   // A second tab deletes this exact entry while the worker is running.
   lib.restore({version:1,entries:[checkpoint]});
   const other=mount();click('search');ready();
   const staleRun=last();
   localStorage.removeItem(key);
   dispatchEvent(new StorageEvent('storage',{key}));
   staleRun.emit('found',{entered:inverse(turns)});
   ok(staleRun.stops===1&&!get()&&!localStorage.getItem(key),'remote deletion stops worker without recreating entry');
   other.close();
   checks.push('delete via library, other-tab deletion, backup isolation, single-write depth change');
   return checks;
 });
 // Silent worker between sections, including a stop with no immediate reply.
 await p.clock.install({time:new Date('2026-01-01T00:00:00Z')});
 await p.clock.pauseAt(new Date('2026-01-01T00:00:01Z'));
 await p.evaluate(()=>{
   const turns="R U F D2 B' L2 R' U2 F L D B2 R2 U".split(' ');
   const cube=CubeCheck.replay(CubeCheck.solved,turns);
   const entered=turns.reverse().map(m=>m.endsWith('2')?m:m.length===2?m[0]:m+"'");
   const id=CubeLibrary.add({cube,best:{entered},excluded:11});
   window.savedTime=()=>CubeLibrary.get(id).searchMs||0;
   window.openSearch=()=>CubeShortest.mount(document.querySelector('main'),{
     entry:CubeLibrary.get(id),search(entry,send){
       send({type:'ready',engine:'htm-324-1'});
       return {stop(){}};
     }
   });
   openSearch();
 });
 const clock=()=>p.locator('output b').textContent();
 const press=action=>p.locator('[data-action='+action+']').evaluate(b=>b.click());
 await p.clock.runFor(6000);
 const beforeExit=await clock();
 await press('back');
 const savedMs=await p.evaluate(()=>window.savedTime());
 await p.clock.runFor(5000);
 await p.evaluate(()=>{openSearch()});
 const onReturn=await clock();
 await p.clock.runFor(2000);
 const afterReturn=await clock();
 await press('pause');
 await p.clock.runFor(3000);
 assert.deepEqual([beforeExit,afterReturn],['00:00:06','00:00:08']);
 passes.push('clock ticks between sections before and after reopening');
 assert.deepEqual([savedMs,onReturn,await clock()],[6000,'00:00:06','00:00:08']);
 passes.push('leaving mid-section saves active time and excludes time away or paused');
 assert.deepEqual(errors,[]);
 for(const pass of passes)console.log('PASS',pass);
}finally{await browser.close()}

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
 const passes=await p.evaluate(()=>{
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
   const imported={length:12,engine,done:'f'.repeat(81),way:0};
   let screen=open({...get(),search:imported});
   ok(!last().entry.search&&!el('img'),'ignore caller mask, render names as text');
   ready();piece(0);piece(3);piece(4);piece(323);piece(4,1,2200);
   ok(el('progress').value===4&&el('progress').max===324&&get().excluded===11,'unique pieces');
   const old=last();click('pause');
   ok(old.stops===1&&status()==='Search paused','pause issues one stop');
   click('resume');
   ok(last().entry.search.done==='91'+'0'.repeat(78)+'8'&&last().entry.search.way===1,'mask order and direction');
   old.emit('excluded',{excluded:12,ms:99999});ready();
   last().emit('error',{id:999,reason:'engine'});
   piece(7,1,1800);
   ok(el('b').textContent==='00:00:04'&&get().excluded===11,'run id, stale callbacks, cumulative time');
   window.dispatchEvent(new Event('pagehide'));
   ok(last().stops===1&&status()==='Search paused','pagehide');
   screen.close();screen=open(get());
   ok(last().entry.search.done.startsWith('99'),'persisted across remount');
   ready('htm-324-2');ok(el('progress').hidden,'engine mismatch drops old bits');
   piece(1,0);click('stop');
   ok(status()==='Search stopped'&&last().stops===1&&!el('[data-action=resume]'),'stop');
   screen.close();checks.push('pause, resume, stop, time, engine change, stale run, local-only bits');

   screen=open(get());ready('htm-324-2');
   last().emit('excluded',{excluded:12});
   ok(get().excluded===11&&status().includes('failed'),'incomplete mask cannot advance');
   click('retry');ready();
   for(let i=0;i<324;i++)piece(i);
   ok(get().excluded===11&&el('progress').value===324,'full mask alone is not proof');
   click('pause');click('resume');ready();
   ok(last().entry.search.done==='f'.repeat(81),'full mask on restart');
   last().emit('excluded',{excluded:12});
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
   // Spy on the single write seam. Model the removal Claude owns in library.js.
   let setup='old',writes=0;
   window.CubeLibrary={...lib,add(data){
     ok(!('scramble' in data)&&!('setup' in data),'no old setup forwarded');
     const before=short().best.entered.length;
     const result=lib.add(data);writes++;
     if(short().best.entered.length<before)setup=null;
     return result;
   }};
   screen=open(short());ready();
   last().emit('found',{entered:['F']});
   ok(writes===0&&status().includes('failed'),'bad answer rejected');
   click('retry');ready();last().emit('excluded',{excluded:0});
   last().emit('found',{entered:["R'"],moves:["R'"],hold:{U:'U',F:'F'}});
   ok(writes===2&&setup===null&&short().best.entered.length===1&&short().excluded===0,'verified shorter saved via add');
   ok(status().includes('Shorter')&&status().includes('Proven'),'shorter and shortest');
   const before=runs.length;screen.close();screen=open(short());
   ok(before===runs.length&&status()==='Proven shortest','no restart after proof');
   screen.close();window.CubeLibrary=lib;
   checks.push('invalid result rejected, shorter answer via real add, simulated setup invalidation');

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
   screen=open(lib.get(pair));ready();
   last().emit('excluded',{excluded:1});last().emit('proven',{ms:1200});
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
   return checks;
 });
 assert.deepEqual(errors,[]);
 for(const pass of passes)console.log('PASS',pass);
}finally{await browser.close()}

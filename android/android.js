// Stands in for the browser features an Android app's web view doesn't have. Loaded before the game. Not used on the website.
(()=>{
 const app=window.CubeAndroid;if(!app)return;
 // The whole game is already inside the app, so there is no offline copy to make and nothing to install.
 delete Navigator.prototype.serviceWorker;
 document.addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='#installSettings,#installArea{display:none!important}';document.head.append(s)});
 const base64=blob=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result.slice(r.result.indexOf(',')+1));r.onerror=()=>no(r.error);r.readAsDataURL(blob)});
 const define=(name,value)=>Object.defineProperty(Navigator.prototype,name,{configurable:true,value});
 define('canShare',data=>!data?.files||data.files.length===1);
 define('share',async({title='',text='',url='',files})=>{
  const file=files?.[0];app.share(title,[text,url].filter(Boolean).join('\n'),file?.name||'',file?.type||'',file?await base64(file):'')
 });
 // Saving: hand the file to Android, which asks where to put it.
 const save=async link=>{const blob=await(await fetch(link.href)).blob();app.save(link.download||'file',blob.type||'application/octet-stream',await base64(blob))};
 const click=HTMLAnchorElement.prototype.click;
 HTMLAnchorElement.prototype.click=function(){if(this.hasAttribute('download'))save(this);else click.call(this)};
 document.addEventListener('click',e=>{const link=e.target.closest?.('a[download]');if(link&&e.isTrusted){e.preventDefault();save(link)}},true);
 // Reading aloud, with voices that are already on the phone.
 if(!window.speechSynthesis){
  window.SpeechSynthesisUtterance=class{constructor(text=''){this.text=text;this.rate=1}};
  Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{
   getVoices:()=>JSON.parse(app.voices()).map(v=>({...v,localService:true})),
   speak:u=>app.speak(u.text,u.voice?.name||'',u.rate),cancel:()=>app.hush()
  }})
 }
 // The strips behind the clock and Android's own buttons take the colour of the page. Patterned pages keep them white.
 const tint=()=>{const s=getComputedStyle(document.body),[r,g,b]=s.backgroundColor.match(/\d+/g).map(Number);app.page(s.backgroundImage==='none'?'#'+[r,g,b].map(n=>n.toString(16).padStart(2,'0')).join(''):'#ffffff')};
 document.addEventListener('DOMContentLoaded',()=>{let due=0;const soon=()=>{due||=requestAnimationFrame(()=>{due=0;tint()})},solo=document.querySelector('#solo');
  if(solo)new MutationObserver(soon).observe(solo,{attributes:true,attributeFilter:['data-phase','data-home','hidden']});
  // Night mode is switched here, and it dresses the page a moment later.
  new MutationObserver(()=>{soon();setTimeout(tint,300)}).observe(document.documentElement,{attributes:true,attributeFilter:['class']});soon()});
 // Android's Back button does what Escape does: it asks the top window to close. With none open it leaves
 // the puzzle, then goes to the home screen. False means we're already home, so Android closes the app.
 window.androidBack=()=>{
  // The new Home keeps its menus to itself, so they have to be looked for there.
  const menu=document.querySelector('.newHome')?.firstElementChild?.shadowRoot?.querySelector('dialog[open]');
  // The newer pages keep everything to themselves too: every open one, the innermost last.
  const inside=node=>[...node.querySelectorAll('*')].filter(e=>e.shadowRoot&&e.checkVisibility()&&!e.closest('.newHome')).flatMap(e=>[e.shadowRoot,...inside(e.shadowRoot)]),pages=inside(document);
  const find=what=>pages.flatMap(r=>[...r.querySelectorAll(what)]).filter(e=>e.checkVisibility()).at(-1);
  const top=[...document.querySelectorAll('dialog[open]')].at(-1)||find('dialog[open]')||menu;if(!top){
   // In My Cube, one screen at a time: a search, its saved cube, the list, My Cube, then Home.
   const list=document.querySelector('.cs-shelf>div')?.shadowRoot,hunt=[...list?.querySelectorAll('main>div')||[]].find(d=>d.shadowRoot)?.shadowRoot;
   const inner=hunt?.querySelector('[data-action=back],[data-action=later]')||list?.querySelector('[data-action=back]')||find('[data-action=back]')||[...document.querySelectorAll('#solveHost button')].find(b=>/^Back to My /.test(b.textContent)&&b.checkVisibility());
   if(inner){inner.click();return true}
   // Every page and game has its own way back first in the bar along its top. Home hasn't got one.
   const key=[...document.querySelectorAll('#solo:not([data-phase=front])>.bar button,#solo:not([data-phase=front]) .bar:first-child button')].find(b=>b.checkVisibility())||[...document.querySelectorAll('#dailyLaunch')].find(b=>b.checkVisibility());key?.click();return !!key}
  if(top.requestClose)top.requestClose();else if(top.dispatchEvent(new Event('cancel',{cancelable:true})))top.close();
  return true
 }
})();

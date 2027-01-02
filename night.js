// Night mode (#167). Day is left exactly as it's written: with Night off, nothing in here touches the page.
// With it on, each style sheet is read and the same rules are added again after it, with every colour changed by the job it does. The colours with a job of
// their own are in night-colours.js; any other gets one the same way. Only on screen, so what's printed is as it always was. Pictures and cubes are drawn by the
// game itself and aren't styles, so their colours stay true.
(root=>{
'use strict';
const {day,night}=root.CubeColours,doc=root.document,hex=s=>s.length===4?'#'+[...s.slice(1)].map(c=>c+c).join(''):s;
const parse=text=>{
 text=text.trim().toLowerCase();if(text==='white')text='#fff';if(text==='black')text='#000';
 if(text[0]==='#'){if(text.length===9||text.length===5){const t=text.length===5?'#'+[...text.slice(1)].map(c=>c+c).join(''):text;return [1,3,5,7].map(i=>parseInt(t.slice(i,i+2),16)/(i===7?255:1))}const t=hex(text);return [1,3,5].map(i=>parseInt(t.slice(i,i+2),16)).concat(1)}
 const n=text.match(/[\d.]+%?/g);if(!n||n.length<3)return null;const v=n.slice(0,3).map(Number);return v.some(Number.isNaN)?null:[...v,n[3]===undefined?1:n[3].endsWith('%')?parseFloat(n[3])/100:+n[3]]
};
const key=([r,g,b])=>'#'+[r,g,b].map(v=>Math.round(v).toString(16).padStart(2,'0')).join(''),out=(c,a=1)=>a>=1?key(c):'rgba('+c.slice(0,3).map(Math.round).join(',')+','+a+')';
const toHsl=([r,g,b])=>{r/=255;g/=255;b/=255;const x=Math.max(r,g,b),n=Math.min(r,g,b),d=x-n,l=(x+n)/2;return [d?(x===r?(g-b)/d+(g<b?6:0):x===g?(b-r)/d+2:(r-g)/d+4)*60:0,d?d/(1-Math.abs(2*l-1)):0,l]};
const fromHsl=(h,s,l)=>{const f=n=>{const k=(n+h/30)%12;return 255*(l-s*Math.min(l,1-l)*Math.max(-1,Math.min(k-3,9-k,1)))};return [f(0),f(8),f(4)]},mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
// The ones with a job of their own, for what's behind things and for what's written.
const grounds=new Map,inks=new Map,pair=(map,a,b)=>{if(typeof a==='string'){const c=parse(a);if(c&&!map.has(key(c)))map.set(key(c),b)}else for(const k in a)pair(map,a[k],b[k])};
for(const k of ['panel','button','action','rightPanel','wrongPanel','aimPanel','lessonMiss'])pair(grounds,day[k],night[k]);
for(const k of ['cube','solve','play'])pair(grounds,day.home[k],night.home[k]);pair(grounds,{p:day.home.picker,s:day.home.selected},{p:night.home.picker,s:night.home.selected});
pair(grounds,day.games,night.games);pair(grounds,day.hubs,night.hubs);pair(grounds,day.shelf,night.shelf);
for(const k of ['text','quiet','secondary','right','wrong','focus'])pair(inks,day[k],night[k]);for(const k of ['cardText','note','pickerText'])pair(inks,day.home[k],night.home[k]);
// The colours of stickers are the player's, wherever they are.
const stickers=new Set(['#16a065','#1a62cf','#ef3340','#ff8a1d','#ffe135','#10a465','#ed343e','#1964cc','#ff871b','#ffdf32']),panel=parse(night.panel).slice(0,3),high=[84,95,113];
const ground=c=>{
 const k=key(c),a=c[3],[h,s,l]=toHsl(c);if(stickers.has(k))return null;
 if(a<1){if(l>.6)return out(mix(panel,high,Math.min(1,(1-l)*2)),a);return null}
 if(grounds.has(k))return grounds.get(k);
 const spread=Math.max(...c.slice(0,3))-Math.min(...c.slice(0,3));
 if(spread<26){if(l>.55)return out(mix(panel,high,Math.min(1,(1-l)*4)));return l<.25?night.action:null}
 return l>.58?out(fromHsl(h,Math.min(.42,s*.45),.15+(1-l)*.38)):null
};
// What's behind the whole page is the darkest thing on it, with a little of the day's colour, so that the panels on it stand out.
const floor=c=>{const k=key(c),[h,s]=toHsl(c);if(k==='#ffffff')return night.page;if(grounds.has(k))return grounds.get(k);return Math.max(...c.slice(0,3))-Math.min(...c.slice(0,3))<8?night.page:out(fromHsl(h,.3,.125))};
const ink=(c,onDark)=>{
 const k=key(c),[h,s,l]=toHsl(c);if(stickers.has(k))return null;if(l>.97)return onDark?night.onAction:null;if(c[3]<1&&l<.5)return out([242,244,248],Math.min(1,c[3]+.15));if(inks.has(k))return inks.get(k);
 const spread=Math.max(...c.slice(0,3))-Math.min(...c.slice(0,3));if(spread<40)return l<.17?night.text:l<.7?night.quiet:null;
 return l<.62?out(fromHsl(h,Math.min(.7,s),.79)):null
};
const line=c=>{const [h,s,l]=toHsl(c),spread=Math.max(...c.slice(0,3))-Math.min(...c.slice(0,3));if(stickers.has(key(c)))return null;if(c[3]<1)return l<.5?out([176,186,201],Math.min(.5,c[3]*1.6)):null;if(key(c)===day.focus)return night.focus;if(spread<30)return l>.72?'#4a5464':night.line;return l<.55?out(fromHsl(h,Math.min(.7,s),.76)):out(fromHsl(h,Math.min(.4,s*.5),.42))};
const colour=/#[0-9a-f]{3,8}\b|rgba?\([^()]+\)|\b(?:white|black)\b/gi,swap=(value,f)=>value.replace(colour,m=>{const c=parse(m);return c&&c[3]>0?f(c)??m:m});
const isGround=/^(background|background-color|background-image)$/,isInk=/^(color|fill|stroke|caret-color|-webkit-text-fill-color|text-decoration-color|accent-color)$/,isLine=/^(border|outline|column-rule)(-|$)/,named=/^--/;
const shorts=['background','border','border-color','border-top','border-bottom','border-left','border-right','outline','fill','stroke'];
// Home was made with a Night side of its own, and a cube that's made of boxes is a picture. Those stay as they're written.
const asWritten=/data-night|data-dark|\.night\b|\.starting/,picture=/\.(face|pocketFace|cs-grid|cs-mini|cs-square|body)\b(?![^,]*\s)/;
// One rule's colours, and every other value those same properties have, so that which rule wins is always what it was.
// A soft shadow can't be seen on dark, so it's a fine edge instead.
const unblurred=v=>v.split(/,(?![^(]*\))/).map(s=>{const [,,blur]=s.replace(/rgba?\([^)]*\)|#\w+/g,'').match(/-?[\d.]+(?=px|\b)/g)||[];return !/inset|var\(/.test(s)&&parseFloat(blur)>0?'0 0 0 1px rgb(176 186 201 / .22)':s}).join(',');
const wholePage=selector=>{let s=selector,t;while((t=s.replace(/\([^()]*\)/g,''))!==s)s=t;return /(^|,)\s*body[^\s,>+~]*\s*(,|$)/.test(s)};
function change(style,plain,art,page){
 const names=new Set,back=style.getPropertyValue('background-color')||style.getPropertyValue('background'),behind=back&&parse((back.match(colour)||[''])[0]||'x'),onDark=!!behind&&behind[3]===1&&grounds.get(key(behind))===night.action||!!behind&&behind[3]===1&&ground(behind)===night.action;let text='';
 for(let i=0;i<style.length;i++)names.add(style[i]);for(const k of shorts)if(style.getPropertyValue(k).includes('var('))names.add(k);
 for(const k of names){
  const v=style.getPropertyValue(k);if(!v)continue;let to;if(plain){if(isGround.test(k)||isInk.test(k)||isLine.test(k)||named.test(k)||k==='box-shadow'||k==='filter')text+=k+':'+v+(style.getPropertyPriority(k)?'!important':'')+';';continue}
  if(isGround.test(k))to=art?v:/url\(/.test(v)?v.replace('brand/wordmark.svg','brand/wordmark-light.svg'):swap(v,page?floor:ground);
  else if(isInk.test(k))to=swap(v,c=>ink(c,onDark));
  else if(k==='box-shadow'||k==='filter'&&v.includes('drop-shadow'))to=swap(k==='box-shadow'?unblurred(v):v,c=>{const [,s,l]=toHsl(c);return l<.3?'rgba(0,0,0,'+Math.min(.45,c[3])+')':line(c)});
  else if(isLine.test(k)&&(k.includes('color')||shorts.includes(k)))to=swap(v,line);
  else if(named.test(k))to=/ink|text|label/.test(k)?swap(v,c=>ink(c)):/line|edge/.test(k)?swap(v,line):swap(v,ground);
  else continue;
  text+=k+':'+to+(style.getPropertyPriority(k)?'!important':'')+';'
 }
 return text
}
function rules(list){
 let text='';
 for(const r of list){
  if(r.selectorText!==undefined&&r.style){const t=change(r.style,asWritten.test(r.selectorText),picture.test(r.selectorText),wholePage(r.selectorText));if(t)text+=r.selectorText+'{'+t+'}'}
  else if(r.type===7){let t='',any=false;for(const k of r.cssRules){const c=change(k.style);if(c)any=true;t+=k.keyText+'{'+k.style.cssText+';'+c+'}'}if(any)text+='@keyframes '+r.name+'{'+t+'}'}
  else if(r.cssRules&&r.type!==5){if(r.media&&/^print$/i.test(r.media.mediaText))continue;const t=rules(r.cssRules),head=r.media?'@media '+r.media.mediaText:r.conditionText!==undefined?(r.type===12?'@supports ':'@container ')+r.conditionText:r.name!==undefined?'@layer '+r.name:'';if(t&&head)text+=head+'{'+t+'}'}
 }
 return text
}
// What no rule of the day's could say.
// Pictures that are there to be looked at are turned down a little. One being solved, or made, keeps its own colours.
const dimmed='.ch-art,.ch-cube,.ch-doorhead>canvas,.ch-tile>canvas,.hubLead>canvas,.mosaicShelf canvas{filter:brightness(.84) saturate(.9)}';
const own=dimmed+'summary i{filter:brightness(2.4) saturate(1.3)}.cs-grid .cs-sq.on{outline-color:'+night.action+'}path.cs-sq.on{stroke:'+night.action+'}.ways .first small{color:'+night.onAction+'}img[src$="brand/wordmark.svg"]{content:url("'+new URL('home-dynamic/brand/wordmark-light.svg',doc.baseURI)+'")}.csp-home[data-night],.csp-home[data-night]>.ch-picker{background:'+night.home.bar+'}.csp-home[data-night]>.ch-picker{background:'+night.home.picker+'}.csp-home[data-night] .ch-pick{color:'+night.home.pickerText+'}.csp-home[data-night] .ch-pick[aria-pressed=true]{background:'+night.home.selected+';color:'+night.home.selectedText+'}';
const modern=(()=>{try{new root.CSSStyleSheet;return 'adoptedStyleSheets' in root.Document.prototype&&!!root.CSSStyleSheet.prototype.replaceSync}catch{return false}})();
let on=false;const roots=new WeakMap;
// Colours a page puts on itself as it goes, like the one each game has, count as well.
const given=()=>{const b=doc.body,t=b&&[...b.style].filter(k=>named.test(k)).map(k=>k+':'+swap(b.style.getPropertyValue(k),ground)+'!important').join(';');return t?'body{'+t+'}':''};
function dress(place){
 const at=roots.get(place);if(!on){at.own?.remove();at.own=null;if(at.sheet&&place.adoptedStyleSheets.includes(at.sheet))place.adoptedStyleSheets=place.adoptedStyleSheets.filter(s=>s!==at.sheet);at.text='';return}
 let text='';for(const s of place.styleSheets){if(s.disabled||s.ownerNode===at.own&&at.own||s.media?.mediaText==='print')continue;try{const t=rules(s.cssRules);text+=s.media?.mediaText?'@media '+s.media.mediaText+'{'+t+'}':t}catch{}}
 text='@media screen{'+text+(place===doc?'html{color-scheme:dark}'+given():'')+own+'}';
 // An older phone has no sheets that are shared like this, so it's one on the page, kept last.
 if(!modern){const e=at.own||=doc.createElement('style'),to=place===doc?doc.documentElement:place;if(at.text!==text)e.textContent=at.text=text;if(e.parentNode!==to||e!==to.lastElementChild)to.append(e);return}
 if(!at.sheet)at.sheet=new root.CSSStyleSheet;if(at.text!==text)at.sheet.replaceSync(at.text=text);if(!place.adoptedStyleSheets.includes(at.sheet))place.adoptedStyleSheets=[...place.adoptedStyleSheets,at.sheet]
}
function follow(place){
 const target=place===doc?doc.documentElement:place,isStyle=n=>n.nodeName==='STYLE'||n.nodeName==='LINK'||n.nodeName==='#text'&&n.parentNode?.nodeName==='STYLE'||n.querySelector?.('style,link[rel=stylesheet]');
 const watch=new root.MutationObserver(list=>{if(!root.WeakRef)for(const m of list)for(const n of m.addedNodes)if(n.nodeType===1)for(const s of [...n.shadowRoot?[n.shadowRoot]:[],...within(n)])if(!roots.get(s)?.watch)begin(s);if(list.some(m=>m.type==='attributes'?m.target===doc.body:[...m.addedNodes,...m.removedNodes].some(isStyle)||m.target.nodeName==='STYLE'))dress(place)});
 watch.observe(target,{childList:true,subtree:true,...place===doc?{attributes:true,attributeFilter:['style']}:{}});const loaded=e=>{if(e.target.nodeName==='LINK')dress(place)};target.addEventListener('load',loaded,true);return {disconnect(){watch.disconnect();target.removeEventListener('load',loaded,true)}}
}
function begin(place){if(!roots.has(place))roots.set(place,{text:'',sheet:null,watch:null});const at=roots.get(place);if(on&&!at.watch)at.watch=follow(place);if(!on){at.watch?.disconnect();at.watch=null}dress(place)}
// A page inside the page has styles of its own, so it's told apart as it's made. Ones that have gone are let go of.
// An older phone can't hold on to one without keeping it for good, so there they're looked for on the page instead.
const within=place=>[...place.querySelectorAll('*')].flatMap(e=>e.shadowRoot?[e.shadowRoot,...within(e.shadowRoot)]:[]);
const attach=root.Element.prototype.attachShadow;let inside=[];
root.Element.prototype.attachShadow=function(o){const s=attach.call(this,o);try{if(root.WeakRef)inside.push(new root.WeakRef(s));if(on)begin(s)}catch(e){console.error(e)}return s};
root.CubeNight=Object.freeze({
 get on(){return on},
 set(v){if(on===!!v)return;on=!!v;doc.documentElement.classList.toggle('isNight',on);begin(doc);inside=inside.filter(r=>r.deref());for(const s of root.WeakRef?inside.map(r=>r.deref()).filter(Boolean):within(doc))begin(s)},
 ground:v=>on?swap(v,ground):v,ink:v=>on?swap(v,c=>ink(c)):v,night,day
});
try{if(JSON.parse(root.localStorage.getItem('studio2.settings'))?.night)root.CubeNight.set(true)}catch{}
})(globalThis);

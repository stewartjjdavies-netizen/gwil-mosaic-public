// Display-only switch and momentary reveal. Never changes a board, counter,
// save slot or timer. No persistent reveal: all cancellation paths re-mask.
(function(root){'use strict';
const W={hidden:'Hidden colours|Lliwiau cudd|Colores ocultos|隐藏颜色|色を隠す',peek:'Hold to peek|Dalia i gael cip|Mantén para mirar|按住查看|長押しで見る',tile:'Hidden tile|Teilsen gudd|Ficha oculta|隐藏拼块|色を隠したタイル'};
const langs=['en','cy','es','zh','ja'],esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CSS='<style>[data-slider-visibility]{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:34px;flex-wrap:wrap;padding:2px 0;color:inherit}[data-slider-visibility] .sv-label{display:flex;gap:7px;align-items:center;font-weight:600;font-size:13px}[data-slider-visibility] button.sv-switch{display:block;position:relative;width:38px;height:22px;min-width:38px;min-height:22px!important;padding:0;border:0;border-radius:20px;background:#a9aeb5!important;margin:0;box-shadow:none}[data-slider-visibility] .sv-switch::after{content:"";position:absolute;left:3px;top:3px;width:16px;height:16px;border-radius:50%;background:#fff;transition:transform .16s}[data-slider-visibility] .sv-switch[aria-checked=true]{background:#191b20!important}[data-slider-visibility] .sv-switch[aria-checked=true]::after{transform:translateX(16px)}[data-slider-visibility] button.sv-peek{font-size:13px;font-weight:700;min-height:34px!important;width:auto;padding:5px 10px;border:0;border-radius:22px;background:#fff;color:#191b20;touch-action:none;user-select:none;margin:0}[data-slider-visibility] .sv-peek[aria-pressed=true]{background:#ffe062!important}[data-slider-visibility] .sv-peek[hidden]{display:none!important}.cs-square,.ts-tile{transition:background-color .16s,filter .16s}@media(prefers-reduced-motion:reduce){.cs-square,.ts-tile,[data-slider-visibility] .sv-switch::after{transition:none}}</style>';
function create(stage,repaint){let hidden=false,peek=false,ctl=null,box=null;const t=k=>W[k].split('|')[Math.max(0,langs.indexOf(String(stage.lang||'en').split('-')[0]))];
 const masked=(outside,colour)=>hidden&&!peek&&outside&&colour!=='.';
 function update(){if(!box)return;const sw=box.querySelector('.sv-switch'),p=box.querySelector('.sv-peek');if(sw)sw.setAttribute('aria-checked',String(hidden));if(p){p.hidden=!hidden;p.setAttribute('aria-pressed',String(peek))}repaint()}
 function release(){if(peek){peek=false;update()}}
 function detach(){release();ctl?.abort();ctl=null;box=null}
 function bind(container){detach();const node=container?.querySelector('[data-slider-visibility]');if(!node)return;box=node;ctl=new AbortController();const opt={signal:ctl.signal},sw=box.querySelector('.sv-switch'),p=box.querySelector('.sv-peek');
  sw.addEventListener('click',()=>{hidden=!hidden;peek=false;update()},opt);
  p.addEventListener('pointerdown',e=>{if(!hidden||e.button!==0||!e.isPrimary)return;e.preventDefault();try{p.setPointerCapture(e.pointerId)}catch{}peek=true;update()},opt);
  for(const ev of ['pointerup','pointercancel','lostpointercapture','blur'])p.addEventListener(ev,release,opt);
  p.addEventListener('keydown',e=>{if(hidden&&[' ','Enter'].includes(e.key)){e.preventDefault();if(!e.repeat){peek=true;update()}}},opt);
  p.addEventListener('keyup',e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();release()}},opt);
  p.addEventListener('click',e=>e.preventDefault(),opt);
  root.addEventListener('blur',release,opt);root.document.addEventListener('visibilitychange',()=>{if(root.document.hidden)release()},opt);root.document.addEventListener('pointerup',release,opt);root.document.addEventListener('pointercancel',release,opt);update();
 }
 function html(){return '<div data-slider-visibility><span class="sv-label"><button type="button" class="sv-switch" role="switch" aria-label="'+esc(t('hidden'))+'" aria-checked="'+hidden+'"></button><span>'+esc(t('hidden'))+'</span></span><button type="button" class="sv-peek" aria-pressed="false" '+(hidden?'':'hidden')+'>'+esc(t('peek'))+'</button></div>'}
 return {html,bind,detach,release,masked,tile:()=>t('tile'),get hidden(){return hidden},get peeking(){return peek}}
}
root.SliderVisibility=Object.freeze({create,CSS});
})(globalThis);

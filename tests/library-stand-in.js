// A tiny CubeLibrary for tests/scrambles.mjs: enough to hand cubes to My Cube and hear back. The real one is library.js.
window.CubeLibrary??=(()=>{
 const key='cubeQuest.scrambles.v1',all=()=>JSON.parse(localStorage.getItem(key)||'[]'),put=list=>localStorage.setItem(key,JSON.stringify(list));
 const change=(id,f)=>{const list=all();f(list.find(e=>e.id===id));put(list)};
 return {
  add({cube,name='My cube',best,excluded}){const list=all(),had=list.find(e=>e.cube===cube);if(had)return had.id;const id='s'+(list.length+1);put([...list,{id,cube,name,best,excluded,attempts:[]}]);return id},
  get:id=>all().find(e=>e.id===id),record:(id,a)=>change(id,e=>e.attempts.push(a)),seen:id=>change(id,e=>{e.seen=true}),
  backup:()=>all().length?all():undefined,validate:Array.isArray,restore:put,
  mount(host,ways){window.opened=ways.open;host.replaceChildren(...all().flatMap(e=>['solve','race','play','setUp'].map(k=>{const b=document.createElement('button');b.textContent=e.id+' '+k;b.onclick=()=>ways[k](CubeLibrary.get(e.id));return b})));return {close(){host.replaceChildren()}}}}
})();

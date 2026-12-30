import {collection} from './saves.mjs';
import {colours} from './board.mjs';

export function shelf(get,load,say){
  const $=id=>document.getElementById(id);
  const dialog=$('shelf'),list=$('list'),name=$('name');
  let db,renaming;
  function fail(e){
    $('saveError').textContent=e.message==='changed'?'This entry changed in another tab. Reopen your list.':
      'Could not use local storage. Check your browser settings and free space.';
  }
  function open(){
    $('saveError').textContent='';
    list.replaceChildren();
    renaming=null;name.value='';$('commit').textContent='Save cube';
    dialog.showModal();
    try{db=collection(localStorage);refresh()}catch(e){db=null;fail(e)}
  }
  function act(parent,text,fn){
    const b=document.createElement('button');
    b.type='button';b.textContent=text;
    b.onclick=()=>{try{fn(b)}catch(e){fail(e)}};
    parent.append(b);
  }
  function refresh(){
    const {rows,skipped}=db.read();
    $('saveError').textContent=skipped?'Some entries could not be read. They have been left untouched.':'';
    list.replaceChildren();
    for(const row of rows){
      const item=document.createElement('article');
      const head=document.createElement('div');head.className='preview';
      const grid=document.createElement('span');
      for(const c of row.cube.slice(8,12)){
        const square=document.createElement('i');
        square.style.background=colours[c];grid.append(square);
      }
      const title=document.createElement('b');title.textContent=row.name;
      const date=document.createElement('small');date.textContent=new Date(row.date).toLocaleDateString('en-GB');
      head.append(grid,title,date);item.append(head);
      if(row.scramble){
        const text=document.createElement('p');text.textContent=row.scramble;item.append(text);
      }
      const actions=document.createElement('div');actions.className='row';item.append(actions);
      act(actions,'Open',()=>{
        const entry=db.fresh(row);
        dialog.close();load(entry.cube,'Opened '+entry.name,entry.scramble);
      });
      act(actions,'Rename',()=>{
        renaming=row;name.value=row.name;
        $('commit').textContent='Rename';name.focus();name.select();
      });
      act(actions,'Delete',()=>{
        actions.replaceChildren();
        act(actions,'Cancel',refresh);
        act(actions,'Confirm delete',()=>{
          db.remove(row);refresh();
          if(renaming?.key===row.key){renaming=null;name.value='';$('commit').textContent='Save cube'}
        });
      });
      list.append(item);
    }
  }
  $('store').onsubmit=e=>{
    e.preventDefault();
    if(!db)return;
    const label=name.value.trim();
    if(!label){$('saveError').textContent='Enter a name for the cube.';return}
    try{
      if(renaming)db.rename(renaming,label);
      else db.save(label,...get());
      dialog.close();say(renaming?'Name changed':'Cube saved on this device');
    }catch(err){fail(err)}
  };
  $('closeList').onclick=()=>dialog.close();
  return open;
}

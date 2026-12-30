import {faces} from './model.mjs';
import {names,colours,sides} from './board.mjs';

// Hidden faces are read directly from outside, using the same hold as
// Enter colours. A whole-cube turn changes the view, not the colour legend.
export function glance(container){
  const previews=[];
  for(const f of 'LBD'){
    const box=document.createElement('div');
    const title=document.createElement('b');title.textContent=sides[f];box.append(title);
    const squares=[];
    for(let i=0;i<4;i++){
      const cell=document.createElement('i');
      box.append(cell);squares.push(cell);
    }
    container.append(box);
    previews.push({squares,start:faces.indexOf(f)*4});
  }
  return s=>{
    for(const {squares,start} of previews){
      squares.forEach((el,i)=>{
        el.style.background=colours[s[start+i]];
        el.title=names[s[start+i]];
      });
    }
  };
}

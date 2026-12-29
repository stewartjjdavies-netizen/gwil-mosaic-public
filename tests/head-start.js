// Opt-in integration probe, not the production scheduler. Load Claude's solver
// directory alongside the trial. No answer is released on partial evidence.
(()=>{
  'use strict';
  const output=document.getElementById('proofTest');
  const worker=new Worker('solver/worker.js');
  let current=null, next=0;
  function show(value){
    output.hidden=false;
    output.textContent=JSON.stringify(value);
  }
  function discard(){
    if(current&&!current.answer&&!current.failed)worker.postMessage({type:'cancel',id:current.id});
    current=null;
  }
  function finish(){
    if(!current?.confirmed||!current.answer)return;
    const {cube,answer,confirmed,id,firstRevision,revision}=current;
    const valid=answer.coverage==='exact'&&CubeCheck.solves(cube,answer.entered)&&
      (answer.proven||answer.excluded>=15);
    show({id,firstRevision,revision,valid,waitMs:Math.max(0,Math.round(current.done-confirmed)),
      ...(valid?{entered:answer.entered,proven:answer.proven,excluded:answer.excluded}:{})});
  }
  worker.onerror=()=>{discard();show({error:'worker'})};
  worker.onmessage=({data:m})=>{
    if(!current||m.id!==current.id)return;
    if(m.type==='error'){current.failed=true;show({error:m.reason});return}
    if(m.type!=='answer')return;
    current.answer=m;
    current.done=performance.now();
    finish();
  };
  function step({detail:{facelets,revision},type}){
    const confirmed=type==='cube-confirmed';
    let cube;
    if(confirmed){
      if(CubeCheck.check(facelets).ok)cube=facelets;
    }else if(facelets.replaceAll('?','').length>=32){
      const result=CubeComplete.fits(facelets);
      if(result.count===1)cube=result.cubes[0];
    }
    if(!cube||current?.cube!==cube||current.failed){
      discard();output.hidden=true;output.textContent='';
    }
    if(!cube)return;
    if(!current){
      current={cube,id:++next,firstRevision:revision};
      worker.postMessage({type:'solve',id:current.id,cube,depth:15,style:'fewest'});
    }
    current.revision=revision;
    if(confirmed){current.confirmed=performance.now();finish()}
  }
  for(const event of ['partial','preview','confirmed'])window.addEventListener('cube-'+event,step);
  for(const id of ['start','manual','two'])document.getElementById(id).addEventListener('click',()=>worker.postMessage({type:'load'}));
  window.headStartTestReady=true;
})();

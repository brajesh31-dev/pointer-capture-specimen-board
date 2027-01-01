import {presets,move,key,finish} from "./model.mjs";
const $=id=>document.getElementById(id),board=$("board"),handle=$("handle");
let applied={...presets.center},draft={...applied},active=null,tracked=null,history=[];
let got=0,lost=0,outside=0,cancelled=0;
const preset=new URL(location.href).searchParams.get("study");
if(Object.hasOwn(presets,preset)){applied={...presets[preset]};draft={...applied}}
function render(){
  for(const [id,p] of [["handle",draft],["mark",applied]]){
    $(id).style.left=p.x+"%";$(id).style.top=p.y+"%";
  }
  $("draft").textContent=draft.x+" / "+draft.y;
  $("applied").textContent=applied.x+" / "+applied.y;
  for(const [id,n] of Object.entries({got,lost,outside,cancelled}))$(id).textContent=n;
  $("apply").disabled=!!active;$("reset").disabled=!!active;
  $("undo").disabled=!!active||!history.length;
}
function update(e,count){
  if(!active||active.id!==e.pointerId)return;
  const r=handle.getBoundingClientRect();
  if(count&&handle.hasPointerCapture(e.pointerId)&&
    (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))outside++;
  draft=move(active.start,e.clientX-active.x,e.clientY-active.y,active.w,active.h);
  render();
}
function end(cancel,message){
  if(!active)return;
  const d=active;active=null;draft=finish(d.start,draft,cancel);
  if(cancel)cancelled++;
  if(handle.hasPointerCapture(d.id))handle.releasePointerCapture(d.id);
  $("status").textContent=message;render();
}
handle.addEventListener("pointerdown",e=>{
  if(active||!e.isPrimary||e.button!==0)return;
  const r=board.getBoundingClientRect();
  active={id:e.pointerId,start:{...draft},x:e.clientX,y:e.clientY,w:r.width,h:r.height};
  try{handle.setPointerCapture(e.pointerId);tracked=e.pointerId}
  catch{active=null;tracked=null;$("status").textContent="Capture unavailable";render();return}
  handle.focus({preventScroll:true});$("status").textContent="Pointer down";render();
});
handle.addEventListener("gotpointercapture",e=>{
  if(e.pointerId!==tracked)return;
  got++;$("status").textContent="Captured";render();
});
handle.addEventListener("pointermove",e=>update(e,true));
handle.addEventListener("pointerup",e=>{
  if(active&&active.id===e.pointerId){update(e,false);end(false,"Released draft")}
});
handle.addEventListener("pointercancel",e=>{
  if(active&&active.id===e.pointerId)end(true,"Cancelled; draft restored");
});
handle.addEventListener("lostpointercapture",e=>{
  if(e.pointerId!==tracked)return;
  tracked=null;lost++;
  if(active&&active.id===e.pointerId)end(true,"Capture lost; draft restored");
  render();
});
handle.addEventListener("keydown",e=>{
  if(e.key==="Escape"&&active){e.preventDefault();end(true,"Cancelled; draft restored")}
  else if(!active&&["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key)){
    e.preventDefault();draft=key(draft,e.key);$("status").textContent="Keyboard draft";render();
  }
});
$("apply").addEventListener("click",()=>{
  if(active)return;
  if(draft.x!==applied.x||draft.y!==applied.y){history.push({...applied});applied={...draft}}
  $("status").textContent="Applied position";render();
});
$("undo").addEventListener("click",()=>{
  if(active||!history.length)return;
  applied=history.pop();draft={...applied};$("status").textContent="Previous position";render();
});
$("reset").addEventListener("click",()=>{
  if(active)return;
  applied={...presets.center};draft={...applied};history=[];
  got=0;lost=0;outside=0;cancelled=0;$("status").textContent="Reset";render();
});
render();

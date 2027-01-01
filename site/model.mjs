export const min=12,max=88;
export const presets={center:{x:50,y:50},corner:{x:25,y:25},edge:{x:80,y:50},lower:{x:40,y:80}};
export function bound(v){return Math.max(min,Math.min(max,Math.floor(v+.5+1e-10)))}
export function move(p,dx,dy,w,h){
  if(![dx,dy,w,h].every(Number.isFinite)||w<=0||h<=0)throw new RangeError("Board dimensions");
  return {x:bound(p.x+100*dx/w),y:bound(p.y+100*dy/h)};
}
export function key(p,k){
  const d={ArrowLeft:[-5,0],ArrowRight:[5,0],ArrowUp:[0,-5],ArrowDown:[0,5]}[k];
  return d?{x:bound(p.x+d[0]),y:bound(p.y+d[1])}:{...p};
}
export const finish=(start,draft,cancel)=>({...cancel?start:draft});

import assert from "node:assert/strict";
import test from "node:test";
import {move,key,finish,presets} from "../site/model.mjs";
test("Independent absolute-coordinate movement and rollback",()=>{
  const clamp=n=>n<12?12:n>88?88:Math.floor(n+.5000000001);
  let cases=0;
  for(const w of [200,320,640,1000])for(const h of [200,300,600])
    for(const x of [12,25,50,75,88])for(const y of [12,25,50,75,88])
      for(const dx of [-w,-w/2,-w/10,0,w/10,w/2,w])
        for(const dy of [-h,-h/2,0,h/2,h]){
          const start={x,y},r=move(start,dx,dy,w,h);
          assert.deepEqual(r,{x:clamp((x*w/100+dx)*100/w),
            y:clamp((y*h/100+dy)*100/h)});
          assert.deepEqual(finish(start,r,true),start);
          assert.deepEqual(finish(start,r,false),r);cases++;
        }
  assert.equal(cases,10500);
});
test("Half-point ties and keyboard",()=>{
  for(let w=200;w<=1000;w+=7)for(let n=-40;n<=40;n++){
    const d=(n+.5)*w/100,v=Math.max(12,Math.min(88,51+n));
    assert.deepEqual(move(presets.center,d,d,w,w),{x:v,y:v});
  }
  assert.deepEqual(key(presets.center,"ArrowRight"),{x:55,y:50});
  assert.deepEqual(key({x:86,y:12},"ArrowRight"),{x:88,y:12});
  assert.throws(()=>move(presets.center,1,1,0,10),RangeError);
});

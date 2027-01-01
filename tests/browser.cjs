const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),http=require("node:http");
const {chromium}=require("playwright");
const root=path.resolve(__dirname,"../site"),prefix="/pointer-capture-specimen-board/";
const known=new Set(fs.readdirSync(root,{recursive:true}).filter(p=>fs.statSync(path.join(root,p)).isFile()));
const mime={".html":"text/html",".mjs":"text/javascript",".css":"text/css",".svg":"image/svg+xml"};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,"http://localhost");
  let file=u.pathname===prefix?"index.html":u.pathname.startsWith(prefix)?
    u.pathname.slice(prefix.length):"";
  const ok=known.has(file);if(!ok)file="404.html";
  res.writeHead(ok?200:404,{"Content-Type":mime[path.extname(file)]||"text/plain"});
  res.end(fs.readFileSync(path.join(root,file)));
});
async function journey(browser,url,width,motion){
  const ctx=await browser.newContext({viewport:{width,height:850},
    hasTouch:width<=390,reducedMotion:motion});
  const page=await ctx.newPage(),errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  const l=id=>page.locator("#"+id),text=async(id,v)=>assert.equal(await l(id).textContent(),String(v));
  async function fit(){
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  }
  for(const route of ["","work.html","method.html","studio.html","privacy.html"]){
    assert.equal((await page.goto(url+route)).status(),200);
    await fit();
    for(const img of await page.locator("main img").all()){
      await img.waitFor({state:"visible"});assert.ok(await img.evaluate(e=>e.complete&&e.naturalWidth>0));
    }
  }
  assert.equal((await page.goto(url+"bench.html")).status(),200);
  async function geometry(draft,applied){
    const q=await l("board").evaluate(e=>{
      const b=e.getBoundingClientRect(),pos=id=>{
        const r=document.getElementById(id).getBoundingClientRect();
        return [(r.left+r.width/2-b.left)*100/b.width,(r.top+r.height/2-b.top)*100/b.height];
      };
      return {draft:pos("handle"),applied:pos("mark")};
    });
    for(const [id,p] of [["draft",draft],["applied",applied]]){
      await text(id,p.join(" / "));
      assert.ok(Math.abs(q[id][0]-p[0])<.1&&Math.abs(q[id][1]-p[1])<.1);
    }
  }
  async function counts(got,lost,cancelled){
    await page.waitForFunction(values=>["got","lost","cancelled"].every((id,i)=>
      Number(document.getElementById(id).textContent)===values[i]),[got,lost,cancelled]);
  }
  async function points(){
    await l("board").scrollIntoViewIfNeeded();
    const b=await l("board").boundingBox(),h=await l("handle").boundingBox();
    return {b,x:Math.round(h.x+h.width/2),y:Math.round(h.y+h.height/2)};
  }
  await geometry([50,50],[50,50]);await counts(0,0,0);
  await l("handle").evaluate(e=>e.addEventListener("gotpointercapture",ev=>{
    e.dataset.testPointer=ev.pointerId;
  }));
  let p=await points();
  const x=Math.round(p.b.x+p.b.width+4),y=Math.round(p.b.y+p.b.height*.65);
  const py=Math.round(50+(y-p.y)*100/p.b.height);
  await page.mouse.move(p.x,p.y);await page.mouse.down();await page.mouse.move(x,y);
  await counts(1,0,0);
  assert.equal(await l("handle").evaluate(e=>e.hasPointerCapture(+e.dataset.testPointer)),true);
  assert.ok(Number(await l("outside").textContent())>0);
  await geometry([88,py],[50,50]);await page.mouse.up();await counts(1,1,0);
  assert.equal(await l("handle").evaluate(e=>e.hasPointerCapture(+e.dataset.testPointer)),false);
  if(width<=390)await l("apply").tap();else await l("apply").click();
  await geometry([88,py],[88,py]);
  p=await points();await page.mouse.move(p.x,p.y);await page.mouse.down();
  await page.mouse.move(Math.round(p.b.x+p.b.width*.4),p.y);
  await counts(2,1,0);await page.keyboard.press("Escape");await page.mouse.up();
  await counts(2,2,1);await geometry([88,py],[88,py]);
  await l("handle").focus();await page.keyboard.press("ArrowLeft");await page.keyboard.press("ArrowUp");
  await geometry([83,py-5],[88,py]);await l("apply").click();
  await geometry([83,py-5],[83,py-5]);await l("undo").click();await geometry([88,py],[88,py]);
  if(width<=390){
    const c=await ctx.newCDPSession(page);p=await points();
    await c.send("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[{x:p.x,y:p.y}]});
    await c.send("Input.dispatchTouchEvent",{type:"touchMove",
      touchPoints:[{x:Math.round(p.b.x+p.b.width*.35),y:p.y}]});
    await counts(3,2,1);await c.send("Input.dispatchTouchEvent",{type:"touchCancel",touchPoints:[]});
    await counts(3,3,2);await geometry([88,py],[88,py]);await c.detach();
  }
  await l("reset").click();await counts(0,0,0);await geometry([50,50],[50,50]);await fit();
  await page.goto(url+"work.html");await page.locator('a[href="bench.html?study=corner"]').click();
  await geometry([25,25],[25,25]);await fit();
  assert.equal((await page.goto(url+"missing")).status(),404);await fit();assert.deepEqual(errors,[]);
  await ctx.close();
}
(async()=>{
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true,
    args:["--no-sandbox"]});
  try{const url="http://127.0.0.1:"+server.address().port+prefix;
    for(const width of [320,390,768,1280])for(const motion of ["reduce","no-preference"])
      await journey(browser,url,width,motion);
    console.log("Eight scoped capture journeys passed");
  }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});

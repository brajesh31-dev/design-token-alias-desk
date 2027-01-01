const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),http=require("node:http");
const {chromium}=require("playwright");
const root=path.resolve(__dirname,"../site"),prefix="/design-token-alias-desk/";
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
  const page=await ctx.newPage(),errors=[],outside=[];
  page.on("pageerror",e=>errors.push(e.message));
  await page.route("**/*",route=>{
    const req=route.request();
    if(req.url().startsWith(url)&&req.method()==="GET")return route.continue();
    outside.push(req.url());return route.abort();
  });
  const l=id=>page.locator("#"+id),eq=async(id,v)=>assert.equal(await l(id).textContent(),v);
  async function fit(){assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)}
  for(const route of ["","work.html","method.html","studio.html","privacy.html"]){
    assert.equal((await page.goto(url+route)).status(),200);await fit();
    for(const image of await page.locator("main img").all()){
      await image.evaluate(e=>e.decode());assert.ok(await image.evaluate(e=>e.naturalWidth>0));
    }
  }
  const keys=["ink","paper","accent","title","panel"],rgb={
    navy:"rgb(33, 52, 76)",gold:"rgb(245, 216, 138)",coral:"rgb(189, 95, 76)",
    fallback:"rgb(212, 213, 205)"
  };
  const computed=(id,prop)=>l(id).evaluate((e,p)=>getComputedStyle(e)[p],prop);
  async function verify(names,unresolved){
    const receipt=unresolved+" unresolved / 5 total";
    await page.waitForFunction(v=>document.getElementById("receipt")?.textContent===v,receipt);
    await eq("receipt",receipt);
    for(const [i,key] of keys.entries()){
      assert.equal(await computed("swatch-"+key,"backgroundColor"),rgb[names[i]]);
      const row=l("rows").locator('tr[data-token="'+key+'"]');
      assert.equal(await row.getAttribute("data-reason"),names[i]==="fallback"?"Cycle":"Resolved");
    }
    assert.equal(await computed("proof-title","color"),rgb[names[3]]);
    assert.equal(await computed("proof-panel","backgroundColor"),rgb[names[4]]);
    await fit();
  }
  await page.goto(url+"bench.html");
  await verify(["navy","gold","coral","navy","gold"],0);
  await l("token").selectOption("title");await l("spec").selectOption("alias:accent");
  await eq("status","Draft not applied");assert.equal(await computed("proof-title","color"),rgb.navy);
  if(width<=390)await l("apply").tap();else await l("apply").click();
  await verify(["navy","gold","coral","coral","gold"],0);
  await l("token").selectOption("accent");await l("spec").selectOption("alias:title");
  await l("apply").focus();await page.keyboard.press("Enter");
  await verify(["navy","gold","fallback","fallback","gold"],2);
  assert.ok((await l("rows").locator('tr[data-token="title"]').textContent()).includes("title → accent → title"));
  await l("token").selectOption("panel");await l("spec").selectOption("alias:title");await l("apply").click();
  await verify(["navy","gold","fallback","fallback","fallback"],3);
  await l("undo").click();await verify(["navy","gold","fallback","fallback","gold"],2);
  await l("undo").click();await verify(["navy","gold","coral","coral","gold"],0);
  await l("reset").click();await verify(["navy","gold","coral","navy","gold"],0);
  await page.goto(url+"work.html");await page.locator('a[href="bench.html?study=self"]').click();
  await page.waitForURL(url+"bench.html?study=self");
  await verify(["navy","gold","fallback","navy","fallback"],2);
  assert.equal((await page.goto(url+"missing")).status(),404);await fit();
  assert.deepEqual(errors,[]);assert.deepEqual(outside,[]);await ctx.close();
}
(async()=>{
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true,
    args:["--no-sandbox"]});
  try{const url="http://127.0.0.1:"+server.address().port+prefix;
    for(const width of [320,390,768,1280])for(const motion of ["reduce","no-preference"])
      await journey(browser,url,width,motion);
    console.log("Eight native token alias journeys passed");
  }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});

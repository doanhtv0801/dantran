import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtemp, readFile, mkdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { chromium } from "playwright";

const port = process.env.LIFE_PLANNER_TEST_PORT ?? "3985";
const base = `http://127.0.0.1:${port}`;
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next","start","--hostname","127.0.0.1","--port",port], {stdio:"ignore"});
let browser;
let passed=0;
const check = async (label, fn)=> { await fn(); passed++; console.log("PASS",label); };
const downloadDir = await mkdtemp(path.join(tmpdir(),"life-planner-"));
try {
  for(let i=0; i<80; i++){
    try { if((await fetch(base+"/lab")).ok) break; } catch {}
    if(i===79) throw Error("Production server never became ready");
    await new Promise(r=>setTimeout(r,250));
  }
  browser=await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH,args:["--no-sandbox"]}:{});
  // 2027 Vietnamese-first round: defaultLocale flipped from "en" to "vi"
  // (src/lib/i18n/index.ts). Every check in this file was written
  // assuming English nav text by default (e.g. the "Lab" nav link,
  // exact-matched) and explicitly switches locale later only where that
  // is the actual point of the check (lines below using
  // localStorage.setItem(...,"en"/"vi") directly). Seeding "en" on every
  // context here preserves that original intent unchanged rather than
  // rewriting assertions throughout the file.
  const _newContext=browser.newContext.bind(browser);
  browser.newContext=async(opts)=>{
    const ctx=await _newContext(opts);
    await ctx.addInitScript(()=>{try{if(!window.localStorage.getItem("dan-tran-portfolio-locale"))window.localStorage.setItem("dan-tran-portfolio-locale","en");}catch{}});
    return ctx;
  };
  const context=await browser.newContext({viewport:{width:1440,height:1000},acceptDownloads:true});
  const page=await context.newPage();
  const errors=[];
  page.on("pageerror",e=>errors.push(page.url()+" "+String(e)));
  await check("Desktop navigation and Lab catalog",async ()=>{
    await page.goto(base);
    await page.getByRole("navigation").getByRole("link",{name:"Lab",exact:true}).click();
    await page.waitForURL(base+"/lab");
    await page.getByRole("link",{name:"Open simulator"}).click();
    await page.waitForURL(base+"/lab/ai-life-planner");
    await page.getByRole("heading",{name:"AI Life Planner",exact:true}).waitFor();
  });
  await check("Changing inputs recalculates exact outputs",async ()=>{
    await page.getByText("Advanced assumptions & life events",{exact:true}).click();
    await page.getByLabel("Annual expense growth (%)",{exact:true}).fill("0");
    const digits = async id => (await page.getByTestId(id).innerText()).replace(/[^\d-]/g,"");
    assert.equal(await digits("final-balance"),"3380000");
    assert.equal(await digits("goal-gap"),"-340000");
    await page.getByLabel("Monthly take-home income",{exact:true}).fill("350000");
    assert.equal(await digits("monthly-cash-flow"),"110000");
    assert.equal(await digits("final-balance"),"4460000");
  });
  await check("Switch scenarios and reset",async()=>{
    await page.getByRole("button",{name:"Stress",exact:true}).click();
    assert.equal(await page.getByRole("button",{name:"Stress",exact:true}).getAttribute("aria-pressed"),"true");
    await page.getByRole("button",{name:"Reset sample",exact:true}).click();
    assert.equal(await page.getByLabel("Monthly take-home income",{exact:true}).inputValue(),"320000");
    assert.equal(await page.getByRole("button",{name:"Base",exact:true}).getAttribute("aria-pressed"),"true");
  });
  await check("Mortgage calculations and apply savings goal",async()=>{
    await page.getByLabel("Annual interest rate (%)",{exact:true}).fill("0");
    assert.equal((await page.getByTestId("mortgage-payment").innerText()).replace(/[^\d]/g,""),"32000");
    await page.getByRole("button",{name:"Use upfront funds as savings goal"}).click();
    assert.equal(await page.getByLabel("Additional savings goal",{exact:true}).inputValue(),"3200000");
    await page.getByRole("button",{name:"Reset sample",exact:true}).click();
  });
  await check("CSV export has model inputs and projection rows",async()=>{
    const [download]=await Promise.all([page.waitForEvent("download"),page.getByRole("button",{name:"Download CSV"}).click()]);
    const dest=path.join(downloadDir,download.suggestedFilename()); await download.saveAs(dest);
    const csv=await readFile(dest,"utf8");
    assert.ok(csv.includes("Year,Base balance,Stress balance,Higher income balance"));
    assert.ok(csv.includes("income,320000"));
    assert.ok(csv.includes("Mortgage results,Value"));
  });
  await check("All four supported locales use translated inputs",async()=>{
    for(const [lang,label] of [["VI","Thu nhập thực nhận hàng tháng"],["JA","毎月の手取り収入"],["中文","每月税后收入"],["EN","Monthly take-home income"]]){
      await page.locator("header").getByRole("button",{name:lang,exact:true}).first().click();
      await page.getByLabel(label,{exact:true}).waitFor();
    }
  });
  await check("Simulation edits issue no network requests",async()=>{
    await page.waitForTimeout(500);
    const reqs=[];
    const listener=r=>reqs.push(r.url());
    page.on("request",listener);
    await page.getByLabel("Monthly take-home income",{exact:true}).fill("345678");
    await page.getByRole("button",{name:"Stress",exact:true}).click();
    await page.waitForTimeout(300);
    page.off("request",listener);
    assert.equal(reqs.length,0,JSON.stringify(reqs));
    await page.getByRole("button",{name:"Reset sample",exact:true}).click();
  });
  await check("Direct loading both Lab pages",async()=>{
    await page.goto(base+"/lab/ai-life-planner");
    await page.getByRole("heading",{name:"AI Life Planner",exact:true}).waitFor();
    await page.waitForTimeout(250);
    await page.goto(base+"/lab");
    await page.getByRole("heading",{name:"Financial AI Solutions Lab",exact:true}).waitFor();
    await page.waitForTimeout(250);
  });
  const screenshotDir=process.env.LIFE_PLANNER_SCREENSHOTS;
  if(screenshotDir){
    await mkdir(screenshotDir,{recursive:true});
    await page.goto(base+"/lab/ai-life-planner");
    await page.screenshot({path:path.join(screenshotDir,"life-planner-desktop.png"),fullPage:true});
    await page.goto(base+"/lab");
    await page.screenshot({path:path.join(screenshotDir,"lab-catalog-desktop.png"),fullPage:true});
  }
  await check("Mobile nav, Vietnamese interface and no horizontal overflow",async()=>{
    const mobile=await browser.newContext({viewport:{width:390,height:844}});
    const mp=await mobile.newPage();
    mp.on("pageerror",e=>errors.push(mp.url()+" "+String(e)));
    await mp.goto(base);
    await mp.getByRole("button",{name:"Toggle menu"}).click();
    await mp.locator("header").getByRole("link",{name:"Lab",exact:true}).filter({visible:true}).click();
    await mp.getByRole("link",{name:"Open simulator"}).click();
    await mp.getByRole("button",{name:"Toggle menu"}).click();
    await mp.locator("header").getByRole("button",{name:"VI",exact:true}).filter({visible:true}).click();
    await mp.getByRole("button",{name:"Toggle menu"}).click();
    await mp.getByLabel("Thu nhập thực nhận hàng tháng",{exact:true}).waitFor();
    for(const width of [390,320,768,1024]){
      await mp.setViewportSize({width,height:844});
      assert.ok(await mp.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),`overflow at ${width}px`);
    }
    await mp.setViewportSize({width:390,height:844});
    if(screenshotDir) await mp.screenshot({path:path.join(screenshotDir,"life-planner-mobile.png"),fullPage:true});
    await mobile.close();
  });
  await check("Vietnamese Insights URL is authoritative with EN site preference",async()=>{
    await page.evaluate(()=>localStorage.setItem("dan-tran-portfolio-locale","en"));
    await page.goto(base+"/vi/blog");
    await page.getByRole("heading",{name:"Góc nhìn Financial AI & FinTech",exact:true}).waitFor();
    assert.equal(await page.locator("header").getByRole("button",{name:"VI",exact:true}).first().getAttribute("aria-pressed"),"true");
    assert.equal(await page.locator("header").getByRole("button",{name:"JA",exact:true}).count(),0);
    const search=page.getByPlaceholder("Tìm kiếm bài viết…");
    await search.fill("Toan canh FinTech Nhat Ban");
    assert.ok(await page.getByText("Toàn cảnh FinTech Nhật Bản 2026",{exact:false}).first().isVisible());
    await search.fill("xyz-khong-ton-tai-123");
    await page.getByText("Không có bài viết phù hợp.",{exact:true}).waitFor();
  });
  await check("English article stays English even with VI site preference; header and page switches work",async()=>{
    await page.evaluate(()=>localStorage.setItem("dan-tran-portfolio-locale","vi"));
    await page.goto(base+"/blog/japan-fintech-landscape");
    const enTitle=page.getByRole("heading",{level:1,name:/Japan FinTech Landscape 2026/});
    await enTitle.waitFor();
    await page.getByRole("link",{name:"Tiếng Việt",exact:true}).click();
    await page.waitForURL(base+"/vi/blog/japan-fintech-landscape");
    await page.getByRole("heading",{level:1,name:/Toàn cảnh FinTech Nhật Bản 2026/}).waitFor();
    assert.equal(await page.locator("header").getByRole("button",{name:"VI",exact:true}).first().getAttribute("aria-pressed"),"true");
    await page.locator("header").getByRole("button",{name:"EN",exact:true}).first().click();
    await page.waitForURL(base+"/blog/japan-fintech-landscape");
    await enTitle.waitFor();
    assert.equal(await page.locator("header").getByRole("button",{name:"EN",exact:true}).first().getAttribute("aria-pressed"),"true");
  });
  await check("Both translated URLs and Lab remain canonical and indexable; drafts stay private",async()=>{
    for(const route of ["/blog/japan-fintech-landscape","/vi/blog/japan-fintech-landscape","/lab","/lab/ai-life-planner"]){
      await page.goto(base+route);
      assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"),"https://dantran.vercel.app"+route);
    }
    const sitemap=await (await fetch(base+"/sitemap.xml")).text();
    for(const route of ["/vi/blog","/vi/blog/japan-fintech-landscape","/lab","/lab/ai-life-planner"])
      assert.ok(sitemap.includes("https://dantran.vercel.app"+route+"</loc>"));
    for(const slug of ["milize-company-deep-dive-ai-engineering","finatext-company-deep-dive-outline","layerx-company-deep-dive-outline"]){
      for(const route of ["/blog/","/vi/blog/"]){
        assert.equal((await fetch(base+route+slug)).status,404);
        assert.ok(!sitemap.includes(route+slug));
      }
    }
  });
  await check("Mobile Vietnamese Insights and directory fit on small screens",async()=>{
    const mobile=await browser.newContext({viewport:{width:390,height:844}});
    const mp=await mobile.newPage();
    mp.on("pageerror",e=>errors.push(mp.url()+" "+String(e)));
    for(const route of ["/vi/blog","/vi/blog/japan-fintech-landscape"]){
      await mp.goto(base+route);
      for(const width of [390,320]){
        await mp.setViewportSize({width,height:844});
        assert.ok(await mp.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),`overflow at ${width}px on ${route}`);
      }
    }
    await mp.setViewportSize({width:390,height:844});
    await mp.getByRole("button",{name:"Toggle menu"}).click();
    assert.equal(await mp.locator("header").getByRole("button",{name:"VI",exact:true}).filter({visible:true}).getAttribute("aria-pressed"),"true");
    await mp.locator("header").getByRole("button",{name:"EN",exact:true}).filter({visible:true}).click();
    await mp.waitForURL(base+"/blog/japan-fintech-landscape");
    await mobile.close();
  });
  await check("No JavaScript page errors",async()=>assert.deepEqual(errors,[]));
  await context.close();
  console.log(`${passed} browser checks passed`);
} finally {
  await browser?.close();
  server.kill();
  await rm(downloadDir,{recursive:true,force:true});
}

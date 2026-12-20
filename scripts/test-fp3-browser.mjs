import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";
import { MODULES, QUESTIONS, FLASHCARDS, ASSET_LESSONS, CHAPTERS, DETAILED_LESSONS, lessonReadId, chapterNumber, assetReadId } from "../src/content/fp3/curriculum.ts";
import { SIMULATORS } from "../src/lib/fp3-simulator.ts";
const port=process.env.FP3_TEST_PORT??"3991";
const base=`http://127.0.0.1:${port}`;
const route="/academy/financial-planning/fp3";
const server=spawn(process.execPath,["node_modules/next/dist/bin/next","start","--hostname","127.0.0.1","--port",port],{stdio:"ignore"});
let browser;let passed=0;
const check=async(label,fn)=>{await fn();console.log("PASS",label);passed++;};
try{
 if(process.env.FP3_SCREENSHOTS)await mkdir(process.env.FP3_SCREENSHOTS,{recursive:true});
 for(let i=0;i<100;i++){if(server.exitCode!==null)throw Error("FP3 test server exited before readiness");try{if((await fetch(base+route)).ok)break;}catch{}if(i===99)throw Error("Server not ready");await new Promise(r=>setTimeout(r,250));}
 browser=await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH,args:["--no-sandbox"]}:{});
 const context=await browser.newContext({viewport:{width:1440,height:1000}});const page=await context.newPage(); const errors=[];
 page.on("pageerror",e=>errors.push(String(e)));
 const stored=()=>page.evaluate(()=>JSON.parse(localStorage.getItem("dan-tran-fp3-progress-v1")||"{}"));
 const chooseMode=label=>page.getByRole("button",{name:label,exact:true}).click();
 await check("Content counts, IDs, correct indices, balanced domains",async()=>{
  assert.equal(MODULES.length,6);assert.equal(ASSET_LESSONS.length,13);
  assert.equal(QUESTIONS.length,301);assert.equal(FLASHCARDS.length,183);assert.equal(DETAILED_LESSONS.length,53);
  assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,QUESTIONS.length);assert.equal(new Set(FLASHCARDS.map(q=>q.id)).size,FLASHCARDS.length);
  for(const m of MODULES){assert.equal(QUESTIONS.filter(q=>q.domain===m.id&&!q.lesson).length,6);assert.equal(FLASHCARDS.filter(f=>f.domain===m.id&&!f.lesson).length,4);}
  for(const l of ASSET_LESSONS){assert.equal(QUESTIONS.filter(q=>q.lesson===l.id).length,5);assert.equal(FLASHCARDS.filter(f=>f.lesson===l.id).length,3);assert.ok(l.example&&l.trap&&l.sources.length&&l.points.length);}
  for(const old of ["assets-1","assets-6"])assert.ok(QUESTIONS.some(q=>q.id===old));
  assert.ok(FLASHCARDS.some(c=>c.id==="assets-term-1"));
  for(const q of QUESTIONS){assert.equal(q.choices.length,3);assert.ok(q.correct>=0&&q.correct<3);assert.ok(q.ja&&q.vi&&q.explanation);}
 });
 await check("Academy entry, existing course entry, reachable FP3",async()=>{
  await page.goto(base+"/academy");await page.getByRole("link",{name:"Start studying FP3"}).click();await page.waitForURL(base+route);
  await page.getByRole("heading",{name:"FP3級 Study Center",exact:true}).waitFor();
  await page.goto(base+"/academy/financial-planning");await page.getByRole("link",{name:"Start studying FP3"}).click();await page.waitForURL(base+route);
 });
 await check("Six modules, learning progress persists",async()=>{
  for(const m of MODULES){await page.getByTestId("module-"+m.id).click();await page.getByRole("heading",{name:m.title,exact:true}).waitFor();}
  await page.getByRole("button",{name:"Đánh dấu đã học tổng quan",exact:true}).click();assert.ok((await stored()).read.includes("inheritance"));
  await page.reload();assert.ok((await stored()).read.includes("inheritance"));
 });
 await check("Module practice, correct and wrong marking, wrong review",async()=>{
  await page.getByTestId("module-life").click();await page.getByRole("button",{name:/^Luyện 51 câu/}).click();assert.equal(await page.getByLabel("Chủ đề").inputValue(),"life");
  await page.getByRole("button",{name:"Bắt đầu luyện tập",exact:true}).click();
  const text=await page.locator("legend").innerText();const q=QUESTIONS.find(q=>q.ja===text);assert.ok(q);
  await page.getByTestId("choice-"+((q.correct+1)%3)).click();await page.getByRole("button",{name:"Kiểm tra đáp án"}).click();assert.equal((await stored()).answers[q.id],false);
  await page.getByRole("button",{name:"Câu tiếp theo"}).click();
  const text2=await page.locator("legend").innerText();const second=QUESTIONS.find(q=>q.ja===text2);assert.ok(second);
  await page.getByTestId("choice-"+second.correct).click();await page.getByRole("button",{name:"Kiểm tra đáp án"}).click();assert.equal((await stored()).answers[second.id],true);
  await page.getByLabel("Chỉ các câu sai gần nhất").check();await page.getByRole("button",{name:"Bắt đầu lại với bộ câu hỏi"}).click();assert.equal(await page.locator("legend").innerText(),q.ja);
  await page.getByTestId("choice-"+q.correct).click();await page.getByRole("button",{name:"Kiểm tra đáp án"}).click();await page.getByRole("button",{name:"Xem kết quả"}).click();assert.equal(await page.getByTestId("practice-score").innerText(),"1/1");
  assert.equal((await stored()).answers[q.id],true);
 });
 await check("Flashcard reveal, mark, navigation, persist",async()=>{
  await chooseMode("Flashcards");await page.getByRole("button",{name:"Lật thẻ"}).click();await page.getByText(FLASHCARDS[0].meaning,{exact:true}).waitFor();
  await page.getByRole("button",{name:"Đã nhớ ✓",exact:true}).click();assert.ok((await stored()).known.includes(FLASHCARDS[0].id));
  await page.getByRole("button",{name:"Tiếp →",exact:true}).click();await page.getByRole("button",{name:"Lật thẻ"}).waitFor();
 });
 await check("Chapter 3 detailed lessons, legacy progress and targeted practice/cards",async()=>{
  await page.evaluate(()=>localStorage.setItem("dan-tran-fp3-progress-v1",JSON.stringify({read:["assets"],known:["assets-term-1"],answers:{"assets-1":true}})));
  await page.reload();await page.getByTestId("module-assets").click();
  for(const l of ASSET_LESSONS){await page.getByTestId("asset-lesson-"+l.id).click();await page.getByTestId("asset-lesson-detail").getByRole("heading",{name:l.title,exact:true}).waitFor();}
  await page.getByTestId("asset-lesson-stock-ratios").click();
  await page.getByRole("button",{name:"Đánh dấu đã học bài này",exact:true}).click();
  assert.ok((await stored()).read.includes(assetReadId("stock-ratios")));
  assert.ok((await stored()).read.includes("assets"));
  assert.ok((await stored()).known.includes("assets-term-1"));
  assert.equal((await stored()).answers["assets-1"],true);
  await page.reload();await page.getByTestId("module-assets").click();
  await page.getByTestId("asset-lesson-stock-ratios").click();
  await page.getByRole("button",{name:"✓ Đã học bài này",exact:true}).waitFor();
  await page.getByRole("button",{name:"Luyện 5 câu bài này"}).click();
  assert.equal(await page.getByLabel("Chủ đề",{exact:true}).inputValue(),"assets");
  assert.equal(await page.getByLabel("Bài học chương 3").inputValue(),"stock-ratios");
  await page.getByRole("button",{name:"Bắt đầu luyện tập",exact:true}).click();
  const stem=await page.locator("legend").innerText();const q=QUESTIONS.find(q=>q.ja===stem);assert.ok(q);
  await page.getByTestId("choice-"+q.correct).click();await page.getByRole("button",{name:"Kiểm tra đáp án"}).click();
  assert.equal(q.lesson,"stock-ratios");assert.equal((await stored()).answers[q.id],true);
  await chooseMode("Học kiến thức");await page.getByTestId("asset-lesson-stock-ratios").click();
  await page.getByRole("button",{name:"Ôn 3 flashcards",exact:true}).click();
  assert.equal(await page.getByLabel("Bài học chương 3").inputValue(),"stock-ratios");
  await page.getByRole("button",{name:"Lật thẻ"}).click();
  await page.getByText(FLASHCARDS.find(f=>f.lesson==="stock-ratios").meaning,{exact:true}).waitFor();
  await page.getByRole("button",{name:"Đã nhớ ✓",exact:true}).click();
  assert.ok((await stored()).known.includes(FLASHCARDS.find(f=>f.lesson==="stock-ratios").id));
 });
 await check("Phase 3: every expanded chapter, every lesson, targeted practice and flashcards",async()=>{
  await chooseMode("Học kiến thức");
  for(const m of MODULES.filter(m=>m.id!=="assets")){
   const prefix=m.id;const lessons=CHAPTERS[m.id];const n=chapterNumber(m.id);
   await page.getByTestId("module-"+m.id).click();
   for(const l of lessons){
    await page.getByTestId(prefix+"-lesson-"+l.id).click();
    await page.getByTestId(prefix+"-lesson-detail").getByRole("heading",{name:l.title,exact:true}).waitFor();
   }
   const l=lessons.at(-1);
   await page.getByRole("button",{name:"Đánh dấu đã học bài này",exact:true}).click();
   assert.ok((await stored()).read.includes(lessonReadId(m.id,l.id)));
   await page.getByRole("button",{name:"Luyện 5 câu bài này"}).click();
   assert.equal(await page.getByLabel("Chủ đề",{exact:true}).inputValue(),m.id);
   assert.equal(await page.getByLabel("Bài học chương "+n).inputValue(),l.id);
   await page.getByRole("button",{name:"Bắt đầu luyện tập",exact:true}).click();
   const stem=await page.locator("legend").innerText();const q=QUESTIONS.find(q=>q.ja===stem);
   assert.ok(q&&q.domain===m.id&&q.lesson===l.id);
   await page.getByTestId("choice-"+q.correct).click();await page.getByRole("button",{name:"Kiểm tra đáp án"}).click();
   assert.equal((await stored()).answers[q.id],true);
   await chooseMode("Học kiến thức");await page.getByTestId(prefix+"-lesson-"+l.id).click();
   await page.getByRole("button",{name:"Ôn 3 flashcards",exact:true}).click();
   assert.equal(await page.getByLabel("Chủ đề",{exact:true}).inputValue(),m.id);
   assert.equal(await page.getByLabel("Bài học chương "+n).inputValue(),l.id);
   const card=FLASHCARDS.find(f=>f.domain===m.id&&f.lesson===l.id);
   await page.getByRole("button",{name:"Lật thẻ"}).click();await page.getByText(card.meaning,{exact:true}).waitFor();
   await page.getByRole("button",{name:"Đã nhớ ✓",exact:true}).click();assert.ok((await stored()).known.includes(card.id));
   await chooseMode("Học kiến thức");

  }
 });
 await check("Financial Simulator: lesson entry, seven tools, validated results and no storage/network writes",async()=>{
  await chooseMode("Học kiến thức");await page.getByTestId("module-assets").click();await page.getByTestId("asset-lesson-deposits").click();
  const before=await stored();const requests=[];const track=r=>requests.push(r.url());page.on("request",track);
  await page.getByRole("button",{name:"Thực hành mô phỏng"}).click();
  assert.equal(await page.getByTestId("sim-pick-interest").getAttribute("aria-pressed"),"true");
  const input=k=>page.getByTestId("sim-input-"+k), output=k=>page.getByTestId("sim-result-"+k);
  await input("principal").fill("100000");await input("rate").fill("5");await input("years").fill("2");
  assert.match(await output("compound").innerText(),/110.250/);
  await page.getByText("Bảng số liệu từng năm",{exact:true}).click();assert.equal(await page.getByRole("row").count(),4);
  await input("years").fill("");await page.getByRole("alert").filter({hasText:"Kiểm tra các ô nhập"}).waitFor();assert.equal(await output("compound").count(),0);
  await page.getByRole("button",{name:"Khôi phục ví dụ mẫu"}).click();assert.equal(await input("years").inputValue(),"10");
  const expected={bond:["maturity",/2,45/],stocks:["per",/15/],fund:["value",/26.400/],fx:["profit",/-5.000/],portfolio:["return",/2,8/],nisa:["principal",/7.200.000/]};
  for(const s of SIMULATORS.slice(1)){
   await page.getByTestId("sim-pick-"+s.id).click();const [key,pattern]=expected[s.id];assert.match(await output(key).innerText(),pattern);
  }
  await input("rate").fill("-10");assert.match(await output("gain").innerText(),/^-/);assert.match(await output("tax").innerText(),/^0/);
  await page.getByTestId("sim-pick-stocks").click();await input("eps").fill("0");assert.equal(await output("per").innerText(),"Không xác định");
  await page.getByTestId("sim-pick-fx").click();await input("ttb").fill("150");assert.match(await output("profit").innerText(),/2.000/);
  await page.getByTestId("sim-pick-stocks").click();assert.equal(await input("eps").inputValue(),"0");
  assert.deepEqual(await stored(),before);assert.deepEqual(requests,[]);page.off("request",track);
  await page.getByRole("button",{name:"Học bài liên quan"}).click();
  await page.getByTestId("asset-lesson-detail").getByRole("heading",{name:ASSET_LESSONS.find(l=>l.id==="stock-ratios").title,exact:true}).waitFor();
  await page.getByRole("button",{name:"Thực hành mô phỏng"}).click();
  await page.getByRole("button",{name:"Luyện 5 câu liên quan"}).click();
  assert.equal(await page.getByLabel("Bài học chương 3").inputValue(),"stock-ratios");
 });
 await check("Mini CBT starts, hides answers, navigation and score",async()=>{
  await chooseMode("Thi thử ngắn");await page.getByRole("button",{name:"Bắt đầu Mini CBT"}).click();
  const text=await page.locator("legend").innerText();const q=QUESTIONS.find(q=>q.ja===text);assert.ok(q);
  await page.getByTestId("choice-"+q.correct).click();
  assert.equal(await page.getByText(q.explanation,{exact:true}).count(),0);
  await page.getByRole("button",{name:"Đến câu 18",exact:true}).click();await page.getByRole("button",{name:"Đến câu 1",exact:true}).click();
  assert.equal(await page.getByTestId("choice-"+q.correct).getAttribute("aria-pressed"),"true");
  await page.getByRole("button",{name:"Nộp bài (1/18)",exact:true}).click();assert.match(await page.getByTestId("exam-score").innerText(),/^1\/18/);
 });
 await check("Mini CBT countdown expires and grades blank answers",async()=>{
  await page.clock.install();await page.getByRole("button",{name:"Thi lại đề ngẫu nhiên"}).click();
  await page.clock.fastForward(27*60*1000+1000);await page.getByTestId("exam-score").waitFor();assert.match(await page.getByTestId("exam-score").innerText(),/^0\/18/);
 });
 await check("Reset progress requires confirmation",async()=>{
  await page.getByRole("button",{name:"Xóa tiến độ trên thiết bị"}).click();await page.getByRole("button",{name:"Hủy",exact:true}).click();assert.ok((await stored()).read.length);
  await page.getByRole("button",{name:"Xóa tiến độ trên thiết bị"}).click();await page.getByRole("button",{name:"Xác nhận xóa tiến độ"}).click();assert.deepEqual(await stored(),{read:[],known:[],answers:{}});
 });
 await check("Sitemap and published Academy remain correct",async()=>{
  const xml=await(await fetch(base+"/sitemap.xml")).text();assert.ok(xml.includes(route));assert.ok(!xml.includes("qa-fixture"));
  const res=await fetch(base+"/academy/financial-ai-fundamentals/what-makes-financial-ai-different");assert.equal(res.status,404);
  assert.equal((await fetch(base+"/academy/ai-solution-architecture/rag-architecture")).status,200);
 });
 await check("Mobile layouts at 320, 390, 768 px in all modes",async()=>{
  const mobile=await browser.newContext({viewport:{width:390,height:844}});const p=await mobile.newPage();p.on("pageerror",e=>errors.push(String(e)));
  await p.goto(base+route);for(const width of [320,390,768]){await p.setViewportSize({width,height:844});for(const label of ["Học kiến thức","Luyện câu hỏi","Flashcards","Thi thử ngắn","Financial Simulator"]){await p.getByRole("button",{name:label,exact:true}).click();assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),`${width}: ${label}`);}}
  if(process.env.FP3_SCREENSHOTS){await p.setViewportSize({width:390,height:844});await p.getByRole("button",{name:"Học kiến thức",exact:true}).click();await p.screenshot({path:path.join(process.env.FP3_SCREENSHOTS,"fp3-mobile.png"),fullPage:true});}
  await p.getByRole("button",{name:"Học kiến thức",exact:true}).click();
  for(const width of [320,390,768]){
   await p.setViewportSize({width,height:844});
   for(const m of MODULES){
    await p.getByTestId("module-"+m.id).click();
    const l=CHAPTERS[m.id].at(-1);const prefix=m.id==="assets"?"asset":m.id;
    if(width<640)await p.getByLabel("Chọn bài chương "+chapterNumber(m.id)).selectOption(l.id);
    else await p.getByTestId(prefix+"-lesson-"+l.id).click();
    await p.getByTestId(prefix+"-lesson-detail").getByRole("heading",{name:l.title,exact:true}).waitFor();
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),m.id+" "+width);
   }
  }
  await p.getByTestId("module-assets").click();
  for(const width of [320,390,768]){await p.setViewportSize({width,height:844});if(width<640){await p.getByLabel("Chọn bài chương 3").selectOption("bond-yield");await p.getByTestId("asset-lesson-detail").getByRole("heading",{name:ASSET_LESSONS.find(l=>l.id==="bond-yield").title,exact:true}).waitFor();}else{await p.getByTestId("asset-lesson-bond-yield").click();}assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),`Chapter 3 at ${width}`);}
  if(process.env.FP3_SCREENSHOTS){await p.setViewportSize({width:390,height:844});await p.locator("#assets-chapter-title").scrollIntoViewIfNeeded();await p.screenshot({path:path.join(process.env.FP3_SCREENSHOTS,"fp3-ch3-mobile.png"),fullPage:true});}
  await p.getByRole("button",{name:"Financial Simulator",exact:true}).click();
  for(const width of [320,390,768]){
   await p.setViewportSize({width,height:844});
   for(const sim of SIMULATORS){
    if(width<640)await p.getByLabel("Chọn công cụ",{exact:true}).selectOption(sim.id);
    else await p.getByTestId("sim-pick-"+sim.id).click();
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),`Simulator ${sim.id} at ${width}`);
   }
  }
  if(process.env.FP3_SCREENSHOTS){await p.setViewportSize({width:390,height:844});await p.getByLabel("Chọn công cụ",{exact:true}).selectOption("interest");await p.screenshot({path:path.join(process.env.FP3_SCREENSHOTS,"fp3-simulator-mobile.png"),fullPage:true});}
  await mobile.close();
 });
 if(process.env.FP3_SCREENSHOTS){const p=await context.newPage();await p.goto(base+route);await p.screenshot({path:path.join(process.env.FP3_SCREENSHOTS,"fp3-desktop.png"),fullPage:true});await p.getByTestId("module-assets").click();await p.getByTestId("asset-lesson-stock-ratios").click();await p.screenshot({path:path.join(process.env.FP3_SCREENSHOTS,"fp3-ch3-desktop.png"),fullPage:true});await p.getByRole("button",{name:"Financial Simulator",exact:true}).click();await p.screenshot({path:path.join(process.env.FP3_SCREENSHOTS,"fp3-simulator-desktop.png"),fullPage:true});await p.getByRole("button",{name:"Học kiến thức",exact:true}).click();await p.getByTestId("module-tax").click();await p.getByTestId("tax-lesson-income-tax-flow").click();await p.screenshot({path:path.join(process.env.FP3_SCREENSHOTS,"fp3-phase3-tax-desktop.png"),fullPage:true});await p.goto(base+"/academy");await p.screenshot({path:path.join(process.env.FP3_SCREENSHOTS,"academy-fp3-desktop.png"),fullPage:true});}
 assert.deepEqual(errors,[]);console.log(`FP3: ${passed} checks passed; no browser JS errors.`);
}finally{await browser?.close();server.kill();}

import { test } from "node:test";
import assert from "node:assert/strict";
import { SIMULATORS, calculate, defaults, simulatorForLesson } from "../src/lib/fp3-simulator.ts";
import { ASSET_LESSONS } from "../src/content/fp3/curriculum.ts";
const run=(id,overrides={})=>{
 const {errors,result}=calculate(id,{...defaults(id),...Object.fromEntries(Object.entries(overrides).map(([k,v])=>[k,String(v)]))});
 assert.deepEqual(errors,{});assert.ok(result);
 return {metrics:Object.fromEntries(result.metrics.map(m=>[m.id,m.value])),timeline:result.timeline};
};
const close=(actual,expected,tolerance=1e-7)=>assert.ok(Math.abs(actual-expected)<=tolerance*Math.max(1,Math.abs(expected)),`${actual} != ${expected}`);
test("seven distinct tools, all lesson IDs valid and linked; defaults finite",()=>{
 assert.equal(SIMULATORS.length,7);assert.equal(new Set(SIMULATORS.map(s=>s.id)).size,7);
 for(const s of SIMULATORS){
  assert.ok(s.lessons.includes(s.lesson));
  for(const l of s.lessons){assert.ok(ASSET_LESSONS.some(a=>a.id===l));assert.equal(simulatorForLesson(l),s.id);}
  for(const val of Object.values(run(s.id).metrics))assert.ok(val===null||Number.isFinite(val));
 }
});
test("simple and compound interest, 100k at 5% over 2 years",()=>{
 const {metrics,timeline}=run("interest",{principal:100000,rate:5,years:2});
 close(metrics.simple,110000);close(metrics.compound,110250);close(metrics.interest,10250);close(metrics.difference,250);
 assert.deepEqual(timeline.years,[0,1,2]);close(timeline.series[1].values[1],105000);
});
test("interest zero and zero principal",()=>{
 const a=run("interest",{rate:0}).metrics;close(a.compound,a.simple);close(a.interest,0);
 const b=run("interest",{principal:0}).metrics;assert.equal(b.compound,0);
});
test("bond coupon, direct and simple maturity yield at discount",()=>{
 const {metrics:m}=run("bond",{face:100000,price:98000,coupon:2,years:5});
 close(m.coupon,2000);close(m.direct,2.0408163265306123);close(m.maturity,2.4489795918367347);close(m.profit,12000);
});
test("bond premium and zero coupon give negative return",()=>{
 const {metrics:m}=run("bond",{face:100,price:110,coupon:0,years:2});close(m.coupon,0);close(m.maturity,-4.545454545454546);close(m.profit,-10);
});
test("stock ratios from original worked example",()=>{
 const {metrics:m}=run("stocks");close(m.per,15);close(m.pbr,1.5);close(m.roe,10);close(m.dividend,2);
});
test("stock ratios with loss, zero denominators and negative equity",()=>{
 const {metrics:m}=run("stocks",{price:0,eps:-20,bps:0,equity:-1});assert.equal(m.per,null);assert.equal(m.pbr,null);assert.equal(m.roe,null);assert.equal(m.dividend,null);
 close(run("stocks",{profit:-90}).metrics.roe,-10);
});
test("fund values units per 10k and separate annual fee",()=>{
 const {metrics:m}=run("fund");close(m.value,26400);close(m.fee,4000);
 close(run("fund",{units:0,fee:0}).metrics.value,0);
});
test("FX round-trip loss and gain, no yield for zero base",()=>{
 const {metrics:m}=run("fx");close(m.cost,148000);close(m.proceeds,143000);close(m.profit,-5000);close(m.return,-5000/148000*100);
 close(run("fx",{tts:140,ttb:150}).metrics.profit,10000);
 assert.equal(run("fx",{amount:0}).metrics.return,null);
});
test("portfolio expected return and covariance",()=>{
 const {metrics:m}=run("portfolio");close(m.return,2.8);close(m.risk,Math.sqrt(55.84));close(m.weightB,40);
});
test("portfolio single asset and perfectly correlated offset",()=>{
 close(run("portfolio",{weight:100}).metrics.risk,12);close(run("portfolio",{weight:0}).metrics.risk,5);
 close(run("portfolio",{weight:50,riskA:10,riskB:10,correlation:-1}).metrics.risk,0);
 close(run("portfolio",{weight:50,riskA:10,riskB:10,correlation:1}).metrics.risk,10);
});
test("zero-rate NISA has contributions only",()=>{
 const {metrics:m,timeline}=run("nisa",{monthly:10000,rate:0,years:1,tax:20});
 close(m.gross,120000);close(m.principal,120000);close(m.gain,0);close(m.tax,0);close(m.taxed,m.gross);
 close(timeline.series[0].values[1],120000);
});
test("positive effective annual rate, end-month contributions agree with annuity formula",()=>{
 const {metrics:m,timeline}=run("nisa",{monthly:30000,rate:3,years:20,tax:20});
 const r=1.03**(1/12)-1, fv=30000*((1+r)**240-1)/r;
 close(m.gross,fv);close(m.principal,7200000);close(m.tax,(fv-7200000)*.2);close(m.taxed,fv-m.tax);
 close(timeline.series[1].values[20],fv);close(timeline.series[2].values[20],m.taxed);
});
test("negative return, no fictitious tax refund",()=>{
 const {metrics:m}=run("nisa",{monthly:10000,rate:-10,years:5,tax:20});
 assert.ok(m.gain<0);close(m.tax,0);close(m.taxed,m.gross);
});
test("zero contributions and zero tax",()=>{
 const a=run("nisa",{monthly:0}).metrics;close(a.gross,0);close(a.tax,0);
 const b=run("nisa",{tax:0}).metrics;close(b.gross,b.taxed);
});
test("missing, non-numeric, blank, exponential and infinity are rejected",()=>{
 for(const str of [""," ","NaN","Infinity","1e3","0xFF","foo"]) {
  const x=calculate("interest",{...defaults("interest"),principal:str});assert.ok(x.errors.principal);assert.equal(x.result,null);
 }
});
test("denominator, range, years and currency limits",()=>{
 for(const [id,key,value] of [["bond","price",0],["fx","tts",0],["portfolio","correlation",1.1],["portfolio","weight",101],["nisa","rate",-100],["interest","years",1.5],["fund","units",-1],["nisa","years",41],["interest","principal",1e15]]){
  const x=calculate(id,{...defaults(id),[key]:String(value)});assert.ok(x.errors[key]);assert.equal(x.result,null);
 }
});
test("maximum supported input ranges remain finite and timelines bounded",()=>{
 for(const s of SIMULATORS){const r=run(s.id,Object.fromEntries(s.fields.map(f=>[f.id,f.max])));assert.ok(Object.values(r.metrics).every(v=>v===null||Number.isFinite(v)));if(r.timeline)assert.ok(r.timeline.years.length<=41);}
});

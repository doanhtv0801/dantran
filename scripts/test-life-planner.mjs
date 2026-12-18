import test from "node:test";
import assert from "node:assert/strict";
import { project, calculateMortgage, mortgagePayment, DEFAULT_PLAN, DEFAULT_MORTGAGE } from "../src/lib/life-planner/engine.ts";

const zero = { ...DEFAULT_PLAN, inflation:0, annualReturn:0, eventCost:0 };
test("zero growth and expense inflation: exact end-of-month flows",()=>{
  const r=project(zero,"base");
  assert.equal(r.monthlyCashFlow,80000);
  assert.equal(r.finalBalance,3380000);
  assert.equal(r.reserve,720000);
  assert.equal(r.available,2660000);
  assert.equal(r.gap,-340000);
  assert.equal(r.points.length,4);
});
test("scenario factors and ordering",()=>{
  const base=project(zero,"base"), stress=project(zero,"stress"), upside=project(zero,"upside");
  assert.equal(stress.monthlyCashFlow,8000);
  assert.equal(upside.monthlyCashFlow,112000);
  assert.ok(stress.finalBalance<base.finalBalance && base.finalBalance<upside.finalBalance);
});
test("annual expense inflation is applied from month 13",()=>{
  const p={...zero,savings:0,income:100,expenses:100,years:2,inflation:10,reserveMonths:2,goal:0};
  const r=project(p,"base");
  assert.deepEqual(r.points.map(x=>x.balance),[0,0,-120]);
  assert.equal(r.reserve,220);
  assert.equal(r.firstNegativeMonth,13);
});
test("effective annual growth only applies to positive balances",()=>{
  const p={...zero,savings:1000000,income:0,expenses:0,annualReturn:12,years:1,goal:0};
  assert.equal(project(p,"base").finalBalance,1120000);
  assert.equal(project({...p,savings:0,expenses:1000},"base").finalBalance,-12000);
});
test("negative assumed growth",()=>{
  const p={...zero,savings:1000000,income:0,expenses:0,annualReturn:-10,years:1,goal:0};
  assert.equal(project(p,"base").finalBalance,900000);
});
test("life event applies at specified year end only",()=>{
  const p={...zero,eventCost:1000000,eventYear:2};
  assert.equal(project(p,"base").finalBalance,2380000);
  assert.equal(project({...p,eventYear:4},"base").finalBalance,3380000);
});
test("first negative month remains visible even if balance recovers",()=>{
  const p={...zero,savings:0,income:100,expenses:0,years:2,eventCost:1300,eventYear:1};
  const r=project(p,"base");
  assert.equal(r.firstNegativeMonth,12);
  assert.equal(r.finalBalance,1100);
});
test("zero goal and zero income handled without division",()=>{
  const r=project({...zero,savings:0,income:0,expenses:0,goal:0,reserveMonths:0},"base");
  assert.equal(r.gap,0); assert.equal(r.firstNegativeMonth,null);
});
test("invalid and extreme input bounded",()=>{
  const r=project({...zero,years:Infinity,expenses:-100,annualReturn:1000,savings:NaN},"base");
  assert.equal(r.points.length,2); assert.ok(Number.isFinite(r.finalBalance));
});
test("zero interest mortgage",()=>{
  assert.equal(mortgagePayment(12000000,0,20),50000);
  const r=calculateMortgage({price:12000000,downPaymentPct:0,fees:800000,annualRate:0,years:20});
  assert.equal(r.payment,50000); assert.equal(r.interest,0); assert.equal(r.upfront,800000);
});
test("fixed-rate amortization and rate sensitivity",()=>{
  const r=calculateMortgage(DEFAULT_MORTGAGE);
  assert.equal(r.principal,9600000); assert.equal(r.upfront,3200000);
  assert.equal(r.payment,38394);
  assert.ok(r.interest>0 && r.stressPayment>r.payment);
});
test("all cash purchase: no loan or interest",()=>{
  const r=calculateMortgage({...DEFAULT_MORTGAGE,downPaymentPct:100});
  assert.equal(r.principal,0); assert.equal(r.payment,0); assert.equal(r.stressPayment,0); assert.equal(r.interest,0);
});

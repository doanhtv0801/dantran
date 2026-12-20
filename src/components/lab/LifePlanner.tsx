"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Breadcrumb, PageContainer, StatusLabel } from "@/components/ui";
import { plannerCopy } from "@/lib/life-planner/copy";
import {
  bounded, calculateMortgage, DEFAULT_MORTGAGE, DEFAULT_PLAN, MORTGAGE_LIMITS,
  PLAN_LIMITS, project, SCENARIOS, type Mortgage, type Plan, type Projection, type Scenario,
} from "@/lib/life-planner/engine";

const colors: Record<Scenario, string> = { base: "#0f766e", stress: "#b45309", upside: "#2563eb" };
const localeFormats = { en: "en-JP", vi: "vi-VN", ja: "ja-JP", zh: "zh-CN" } as const;
const panel = "rounded-2xl border border-border bg-white p-5 sm:p-6 min-w-0";
const secondaryButton = "rounded-lg border border-border bg-white px-3 py-2 text-sm font-semibold text-foreground hover:border-brand hover:text-brand transition-colors cursor-pointer";

function NumberField({ label, value, limits, step = 1, unit, onChange }: {
  label: string; value: number; limits: [number, number]; step?: number; unit?: string; onChange: (value: number) => void;
}) {
  const id = useId();
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="block text-xs font-semibold text-foreground/80 mb-1.5 leading-snug">{label}</label>
      <div className="relative">
        <input
          id={id} type="number" inputMode={step < 1 ? "decimal" : "numeric"}
          min={limits[0]} max={limits[1]} step={step} value={value}
          onChange={(event) => onChange(bounded(event.currentTarget.valueAsNumber, ...limits))}
          className={`w-full min-w-0 rounded-lg border border-border bg-background py-2.5 px-3 text-sm font-medium tabular-nums [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none ${unit ? "pr-12" : ""}`}
        />
        {unit && <span aria-hidden="true" className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted pointer-events-none">{unit}</span>}
      </div>
    </div>
  );
}

function Metric({ label, amount, note, tone = "default", testId }: {
  label: string; amount: string; note?: string; tone?: "default" | "positive" | "negative"; testId?: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-white p-4 min-w-0">
      <p className="text-xs text-muted font-medium leading-snug">{label}</p>
      <p data-testid={testId} className={`font-display mt-2 text-xl sm:text-2xl font-semibold tabular-nums break-words ${tone === "negative" ? "text-amber-800" : tone === "positive" ? "text-brand" : ""}`}>{amount}</p>
      {note && <p className="text-xs text-muted mt-1 leading-snug">{note}</p>}
    </div>
  );
}

function ProjectionChart({ rows, selected, label, yearLabel, nowLabel, compact, scenarioNames }: {
  rows: Projection[]; selected: Scenario; label: string; yearLabel: string; nowLabel: string;
  compact: (n: number) => string; scenarioNames: Record<Scenario, string>;
}) {
  const width = 500; const height = 230; const left = 65; const right = 18; const top = 15; const bottom = 36;
  const values = rows.flatMap((r) => r.points.map((p) => p.balance));
  const lo = Math.min(0, ...values); const hi = Math.max(1, ...values);
  const span = hi - lo || 1;
  const padding = span * .08;
  const min = lo < 0 ? lo - padding : 0;
  const max = hi + padding;
  const years = rows[0].points.length - 1;
  const x = (year: number) => left + year / years * (width - left - right);
  const y = (balance: number) => top + (max - balance) / (max - min) * (height - top - bottom);
  const ticks = Array.from({ length: 5 }, (_, i) => min + (max - min) * i / 4);
  const xTicks = [...new Set([0, Math.round(years / 4), Math.round(years / 2), Math.round(years * .75), years])];
  const ordered = [...rows.filter((r) => r.scenario !== selected), rows.find((r) => r.scenario === selected)!];
  return (
    <svg className="w-full h-auto overflow-visible" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label}>
      {ticks.map((tick, i) => (
        <g key={i}>
          <line x1={left} x2={width-right} y1={y(tick)} y2={y(tick)} stroke="#e2e8f0" strokeDasharray="4 4" />
          <text x={left-9} y={y(tick)+4} textAnchor="end" fontSize="13" fill="#5b6472">{compact(tick)}</text>
        </g>
      ))}
      {min < 0 && <line x1={left} x2={width-right} y1={y(0)} y2={y(0)} stroke="#94a3b8" strokeWidth="1.2"/>}
      {xTicks.map((tick) => (
        <text key={tick} x={x(tick)} y={height-11} textAnchor={tick === 0 ? "start" : tick === years ? "end" : "middle"} fontSize="13" fill="#5b6472">
          {tick === 0 ? nowLabel : `${yearLabel} ${tick}`}
        </text>
      ))}
      {ordered.map((r) => (
        <g key={r.scenario}>
          <title>{`${scenarioNames[r.scenario]}: ${compact(r.finalBalance)}`}</title>
          <polyline points={r.points.map((p) => `${x(p.year)},${y(p.balance)}`).join(" ")}
            stroke={colors[r.scenario]} strokeWidth={r.scenario === selected ? "3" : "2"} strokeLinecap="round" strokeLinejoin="round" fill="none"
            strokeDasharray={r.scenario === "stress" ? "6 4" : r.scenario === "upside" ? "2 3" : undefined}/>
          <circle cx={x(years)} cy={y(r.finalBalance)} r={r.scenario === selected ? 4.5 : 3} fill={colors[r.scenario]}/>
        </g>
      ))}
    </svg>
  );
}

export default function LifePlanner() {
  const { locale, t } = useLanguage();
  const c = plannerCopy[locale];
  const [plan, setPlan] = useState<Plan>({ ...DEFAULT_PLAN });
  const [mortgage, setMortgage] = useState<Mortgage>({ ...DEFAULT_MORTGAGE });
  const [selected, setSelected] = useState<Scenario>("base");
  const rows = useMemo(() => SCENARIOS.map((s) => project(plan, s)), [plan]);
  const loan = useMemo(() => calculateMortgage(mortgage), [mortgage]);
  const current = rows.find((row) => row.scenario === selected)!;
  const currency = new Intl.NumberFormat(localeFormats[locale], { style: "currency", currency: "JPY", maximumFractionDigits: 0 });
  const compact = new Intl.NumberFormat(localeFormats[locale], { notation: "compact", maximumFractionDigits: 1 });
  const money = (n: number) => currency.format(n);
  const names = { base: c.base, stress: c.stress, upside: c.upside };
  const hints = { base: c.baseHint, stress: c.stressHint, upside: c.upsideHint };
  const setField = (key: keyof Plan, value: number) => setPlan((p) => ({ ...p, [key]: key === "annualReturn" || key === "inflation" ? value : Math.round(value) }));
  const setLoanField = (key: keyof Mortgage, value: number) => setMortgage((m) => ({ ...m, [key]: key === "annualRate" || key === "downPaymentPct" ? value : Math.round(value) }));
  const planField = (key: keyof Plan, label: string, unit?: string, step?: number) =>
    <NumberField key={key} label={label} value={plan[key]} limits={PLAN_LIMITS[key]} unit={unit} step={step} onChange={(v) => setField(key, v)}/>;
  const mortgageField = (key: keyof Mortgage, label: string, unit?: string, step?: number) =>
    <NumberField key={key} label={label} value={mortgage[key]} limits={MORTGAGE_LIMITS[key]} unit={unit} step={step} onChange={(v) => setLoanField(key, v)}/>;
  const ratio = plan.goal > 0 ? Math.max(0, current.available / plan.goal * 100) : null;
  const reset = () => { setPlan({ ...DEFAULT_PLAN }); setMortgage({ ...DEFAULT_MORTGAGE }); setSelected("base"); };

  function exportCsv() {
    // Numeric inputs and fixed labels only; no user-provided strings or formulas.
    const lines = [
      "AI Life Planner - Educational simulation (JPY)",
      "Assumptions,Value", ...Object.entries(plan).map(([k,v]) => `${k},${v}`),
      "", "Year,Base balance,Stress balance,Higher income balance",
      ...rows[0].points.map((p, i) => [p.year, ...rows.map((r) => r.points[i].balance)].join(",")),
      "", "Scenario,Final balance,Reserve,Balance after reserve,Gap to goal,First negative month",
      ...rows.map((r) => [r.scenario, r.finalBalance, r.reserve, r.available, r.gap, r.firstNegativeMonth ?? ""].join(",")),
      "", "Mortgage assumptions,Value", ...Object.entries(mortgage).map(([k,v]) => `${k},${v}`),
      "", "Mortgage results,Value", ...Object.entries(loan).map(([k,v]) => `${k},${v}`),
    ];
    const url = URL.createObjectURL(new Blob([lines.join("\r\n")], { type: "text/csv;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url; anchor.download = "ai-life-planner-simulation.csv";
    document.body.appendChild(anchor); anchor.click(); anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <PageContainer className="!pt-24 sm:!pt-28 !pb-16">
      <div lang={locale}>
        <Breadcrumb items={[{label: t.nav.home, href: "/"}, {label: c.back, href: "/lab"}, {label: c.title}]}/>
        <div className="rounded-2xl bg-navy p-6 sm:p-8 text-white mb-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold tracking-wide text-teal-vivid">{c.lab}</span>
            <span className="rounded-full border border-white/25 px-2.5 py-1 text-[11px] font-medium text-white/90">{c.status}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold mt-3">{c.title}</h1>
          <p className="mt-2 text-lg text-white/85">{c.subtitle}</p>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/70">{c.intro}</p>
        </div>
        <p className="text-xs text-muted mb-5 leading-relaxed">{c.privacy}</p>
        <div className="grid gap-5 lg:grid-cols-[minmax(0,335px)_minmax(0,1fr)] items-start">
          <section className={panel} aria-labelledby="assumption-title">
            <div className="flex flex-wrap justify-between gap-2 items-center mb-5">
              <h2 id="assumption-title" className="font-display text-lg font-semibold">{c.assumptions}</h2>
              <button type="button" onClick={reset} className={secondaryButton}>{c.reset}</button>
            </div>
            <div className="space-y-4">
              {planField("savings", c.savings, "JPY")}
              {planField("income", c.income, "JPY")}
              {planField("expenses", c.expenses, "JPY")}
              <div className="grid grid-cols-2 gap-3">
                {planField("years", c.years)}
                {planField("reserveMonths", c.reserveMonths)}
              </div>
              {planField("goal", c.goal, "JPY")}
              <details className="border-t border-border pt-4">
                <summary className="cursor-pointer text-sm font-semibold text-brand">{c.advanced}</summary>
                <div className="mt-4 space-y-4">
                  {planField("inflation", c.inflation, undefined, 0.1)}
                  {planField("annualReturn", c.annualReturn, undefined, 0.1)}
                  {planField("eventCost", c.eventCost, "JPY")}
                  {planField("eventYear", c.eventYear)}
                </div>
              </details>
            </div>
          </section>
          <div className="min-w-0 space-y-5">
            <section className={panel} aria-labelledby="projection-title">
              <div className="flex justify-between flex-wrap gap-3 mb-4 items-start">
                <div>
                  <h2 id="projection-title" className="font-display text-lg font-semibold">{c.projected}</h2>
                  <p className="text-xs text-muted mt-1">{c.chartHint}</p>
                </div>
                <button type="button" onClick={exportCsv} className={secondaryButton}>{c.export}</button>
              </div>
              <div className="flex flex-wrap gap-2 mb-4" aria-label={c.breakdown}>
                {SCENARIOS.map((s) => (
                  <button key={s} type="button" aria-pressed={selected === s} onClick={() => setSelected(s)} title={hints[s]}
                    className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold cursor-pointer ${selected === s ? "border-brand bg-brand-soft text-brand" : "border-border text-muted bg-white hover:border-brand"}`}>
                    <span aria-hidden="true" className="inline-block w-2 h-2 rounded-full" style={{backgroundColor: colors[s]}}/>{names[s]}
                  </button>
                ))}
              </div>
              <ProjectionChart rows={rows} selected={selected} label={c.projected} yearLabel={c.year} nowLabel={c.now} compact={(n) => compact.format(n)} scenarioNames={names}/>
              <p className="text-xs text-muted mt-1">{hints[selected]}</p>
              <div className="grid grid-cols-2 gap-2 sm:gap-3 mt-5">
                <Metric label={c.monthly} amount={money(current.monthlyCashFlow)} tone={current.monthlyCashFlow < 0 ? "negative" : "default"} testId="monthly-cash-flow"/>
                <Metric label={c.finalBalance} amount={money(current.finalBalance)} tone={current.finalBalance < 0 ? "negative" : "default"} testId="final-balance"/>
                <Metric label={c.available} amount={money(current.available)} note={`${c.reserve}: ${money(current.reserve)}`} tone={current.available < 0 ? "negative" : "default"} testId="available"/>
                <Metric label={c.goalGap} amount={money(current.gap)} note={current.gap >= 0 ? c.ahead : c.behind} tone={current.gap >= 0 ? "positive" : "negative"} testId="goal-gap"/>
              </div>
              <div className="mt-5 border-t border-border pt-4">
                <div className="flex justify-between gap-2 text-sm font-medium">
                  <span>{c.ratio}</span>
                  <span data-testid="goal-progress" className="tabular-nums">{ratio === null ? c.noGoal : `${ratio.toFixed(1)}%`}</span>
                </div>
                {ratio !== null && <div role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.min(100, Math.round(ratio))} aria-label={c.ratio} className="mt-2 h-2 rounded-full bg-surface overflow-hidden"><div className="h-full rounded-full bg-brand" style={{width: `${Math.min(100, ratio)}%`}}/></div>}
              </div>
            </section>
            <section className={panel} aria-labelledby="comparison-title">
              <h2 id="comparison-title" className="font-display text-lg font-semibold mb-4">{c.breakdown}</h2>
              <div className="space-y-2">
                {rows.map((r) => (
                  <div key={r.scenario} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-3 rounded-lg bg-background p-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold" style={{color: colors[r.scenario]}}>{names[r.scenario]}</p>
                      <p className="text-xs text-muted mt-1">{hints[r.scenario]}</p>
                    </div>
                    <div className="min-w-0 text-right">
                      <p className="text-sm font-semibold tabular-nums break-words">{money(r.available)}</p>
                      <p className="text-xs text-muted mt-1">{c.available}</p>
                    </div>
                  </div>
                ))}
              </div>
              <details className="mt-4">
                <summary className="cursor-pointer text-sm font-semibold text-brand">{c.details}</summary>
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full text-xs tabular-nums text-right min-w-[340px]">
                    <thead className="bg-surface"><tr><th scope="col" className="p-2 text-left">{c.year}</th>{SCENARIOS.map((s)=><th key={s} scope="col" className="p-2">{names[s]}</th>)}</tr></thead>
                    <tbody>{rows[0].points.map((p,i)=><tr key={p.year} className="border-b border-border"><th scope="row" className="p-2 text-left font-medium">{p.year === 0 ? c.now : p.year}</th>{rows.map((r)=><td key={r.scenario} className="p-2 whitespace-nowrap">{money(r.points[i].balance)}</td>)}</tr>)}</tbody>
                  </table>
                </div>
              </details>
            </section>
            <section className="rounded-2xl bg-brand-soft border border-brand/20 p-5 sm:p-6" aria-labelledby="insight-title">
              <h2 id="insight-title" className="font-display text-lg font-semibold text-brand">{c.insight}</h2>
              <p className="text-xs text-foreground/70 mt-1">{c.insightNote}</p>
              <p className="text-sm font-medium mt-4">{names[selected]} — {current.gap >= 0 ? c.covered : c.notCovered}</p>
              <p className="text-sm mt-2">{current.firstNegativeMonth === null ? c.noDeficit : `${c.shortfall} ${current.firstNegativeMonth}.`}</p>
            </section>
          </div>
        </div>
        <section className={`${panel} mt-5`} aria-labelledby="mortgage-title">
          <h2 id="mortgage-title" className="font-display text-xl font-semibold">{c.mortgage}</h2>
          <p className="text-sm text-muted mt-2 max-w-3xl">{c.mortgageIntro}</p>
          <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,335px)_minmax(0,1fr)] items-start">
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2">{mortgageField("price", c.price, "JPY")}</div>
              {mortgageField("downPaymentPct", c.downPaymentPct, undefined, 0.1)}
              {mortgageField("fees", c.fees, "JPY")}
              {mortgageField("annualRate", c.annualRate, undefined, 0.1)}
              {mortgageField("years", c.mortgageYears)}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
              <Metric label={c.upfront} amount={money(loan.upfront)} testId="mortgage-upfront"/>
              <Metric label={c.principal} amount={money(loan.principal)}/>
              <Metric label={c.payment} amount={money(loan.payment)} testId="mortgage-payment"/>
              <Metric label={c.stressPayment} amount={money(loan.stressPayment)}/>
              <Metric label={c.interest} amount={money(loan.interest)}/>
              <button type="button" onClick={() => { setField("goal", bounded(loan.upfront, ...PLAN_LIMITS.goal)); document.getElementById("assumption-title")?.scrollIntoView({block:"center"}); }} className="rounded-xl bg-brand px-3 py-4 text-sm text-white font-semibold hover:opacity-90 cursor-pointer">{c.useGoal}</button>
            </div>
          </div>
        </section>
        <section className={`${panel} mt-5`}>
          <h2 className="font-display text-lg font-semibold">{c.method}</h2>
          <p className="text-sm leading-relaxed text-muted mt-3">{c.methodBody}</p>
          <p className="text-sm leading-relaxed text-muted mt-3">{c.mortgageMethod}</p>
          <p className="text-xs font-medium mt-4 border-t border-border pt-4">{c.disclaimer}</p>
        </section>
        <div className="mt-5 flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-border p-5 sm:p-6">
          <div className="max-w-2xl min-w-0">
            <StatusLabel status="roadmap">{c.architecture}</StatusLabel>
            <p className="text-sm leading-relaxed text-muted mt-3">{c.architectureBody}</p>
            <p className="text-xs text-muted mt-2">{c.studyNote}</p>
          </div>
          <Link href="/academy" className={secondaryButton}>{c.study} →</Link>
        </div>
      </div>
    </PageContainer>
  );
}

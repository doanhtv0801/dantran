"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { Breadcrumb, PageContainer, StatusLabel } from "@/components/ui";
import { plannerCopy } from "@/lib/life-planner/copy";
import { DEFAULT_PLAN, project } from "@/lib/life-planner/engine";

export default function LabCatalog() {
  const { locale, t } = useLanguage();
  const c = plannerCopy[locale];
  const sample = [{name:c.base,hint:c.baseHint,amount:project(DEFAULT_PLAN,"base").finalBalance,color:"#14b8a6"},{name:c.stress,hint:c.stressHint,amount:project(DEFAULT_PLAN,"stress").finalBalance,color:"#fbbf24"},{name:c.upside,hint:c.upsideHint,amount:project(DEFAULT_PLAN,"upside").finalBalance,color:"#60a5fa"}];
  const maxBalance = Math.max(1, ...sample.map(item=>item.amount));
  return (
    <PageContainer className="!pt-24 sm:!pt-28">
      <div lang={locale}>
        <Breadcrumb items={[{ label: t.nav.home, href: "/" }, {label:c.lab}]}/>
        <h1 className="font-display text-3xl sm:text-5xl font-semibold">{c.lab}</h1>
        <p className="mt-4 text-base text-muted max-w-2xl">{c.labIntro}</p>
        <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-white grid lg:grid-cols-2">
          <div className="p-6 sm:p-9 flex flex-col items-start">
            <StatusLabel status="prototype">{c.status}</StatusLabel>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold mt-4">{c.title}</h2>
            <p className="mt-2 font-medium">{c.subtitle}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">{c.intro}</p>
            <Link href="/lab/ai-life-planner" className="mt-6 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white hover:opacity-90">{c.start} →</Link>
            <p className="mt-4 text-xs text-muted">{c.privacy}</p>
          </div>
          <div className="bg-navy text-white p-6 sm:p-9 flex flex-col justify-center gap-4">
            <p className="text-sm font-medium text-white/80">{c.finalBalance} · {DEFAULT_PLAN.years} {c.year} · JPY</p>
            <div className="space-y-3">
              {sample.map((item)=>(
                <div key={item.name}>
                  <div className="flex flex-wrap justify-between gap-1 text-xs mb-1.5"><span>{item.name}</span><span className="text-white/80 tabular-nums">{new Intl.NumberFormat(locale,{style:"currency",currency:"JPY",maximumFractionDigits:0}).format(item.amount)}</span></div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden"><div className="h-full rounded-full" style={{width:`${Math.max(0,item.amount)/maxBalance*100}%`,backgroundColor:item.color}} aria-hidden="true"/></div>
                </div>
              ))}
            </div>
            <p className="text-xs text-white/65">{c.insightNote}</p>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-white grid lg:grid-cols-2">
          <div className="p-6 sm:p-9 flex flex-col items-start">
            <StatusLabel status="prototype">Rule-Based Prototype</StatusLabel>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold mt-4">
              AI Design Quality Platform
            </h2>
            <p className="mt-2 font-medium">
              Requirements quality, design consistency, traceability, and defect/root-cause
              analysis — four working modules.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Deterministic, rule-based checks you can read and verify — no LLM integrated in this
              round, and nothing you type is sent to a server or stored.
            </p>
            <Link
              href="/lab/design-quality-platform"
              className="mt-6 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white hover:opacity-90"
            >
              Open platform →
            </Link>
            <p className="mt-4 text-xs text-muted">
              Part of the 2027 AI Design Quality Engineering strategic focus — see the{" "}
              <Link href="/design-quality-engineering" className="underline hover:text-brand">
                Hub
              </Link>
              .
            </p>
          </div>
          <div className="bg-navy text-white p-6 sm:p-9 flex flex-col justify-center gap-3">
            <p className="text-sm font-medium text-white/80">4 modules, 0 LLM calls</p>
            <ul className="space-y-2 text-sm text-white/85">
              <li>· Requirements Quality Checker</li>
              <li>· Design Consistency Checker</li>
              <li>· Requirements Traceability Matrix</li>
              <li>· Defect &amp; Root Cause Analysis Dashboard</li>
            </ul>
            <p className="text-xs text-white/65 mt-2">
              Every finding names the exact rule that produced it.
            </p>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}

"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { PageContainer, Breadcrumb, Eyebrow, SectionHeading, StatusLabel } from "@/components/ui";
import {
  parseRequirements,
  checkRequirementsQuality,
  parseDesignDocument,
  checkDesignConsistency,
  parseRTM,
  checkTraceability,
  computeParetoByOrigin,
  type Finding,
  type Severity,
} from "@/lib/design-quality/rules";
import {
  SAMPLE_REQUIREMENTS,
  SAMPLE_DESIGN_DOCUMENT,
  SAMPLE_RTM,
  SAMPLE_KNOWN_DESIGN_ELEMENTS,
  SAMPLE_DEFECTS,
} from "@/lib/design-quality/sample-data";

const SEVERITY_LABEL: Record<Severity, string> = {
  blocker: "Blocker",
  major: "Major",
  minor: "Minor",
  info: "Info",
};

const SEVERITY_STATUS: Record<Severity, "experience" | "project" | "learning" | "goal"> = {
  blocker: "experience",
  major: "project",
  minor: "learning",
  info: "goal",
};

function FindingsList({ findings, emptyLabel }: { findings: Finding[]; emptyLabel: string }) {
  if (findings.length === 0) {
    return (
      <p className="text-sm text-muted rounded-xl border border-dashed border-border bg-surface p-5">
        {emptyLabel}
      </p>
    );
  }
  return (
    <ul className="space-y-3">
      {findings.map((f, i) => (
        <li key={`${f.rule}-${f.subject}-${i}`} className="rounded-xl border border-border bg-white p-4">
          <div className="flex items-center gap-2 flex-wrap">
            <StatusLabel status={SEVERITY_STATUS[f.severity]}>{SEVERITY_LABEL[f.severity]}</StatusLabel>
            <span className="text-xs font-mono text-muted">{f.rule}</span>
            <span className="text-xs font-semibold text-foreground/70">{f.subject}</span>
          </div>
          <p className="text-sm text-foreground/75 leading-relaxed mt-2">{f.message}</p>
        </li>
      ))}
    </ul>
  );
}

function ModuleSection({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-border pt-10 mt-10 first:border-t-0 first:pt-0 first:mt-0">
      <div className="flex items-center gap-3 mb-2 flex-wrap">
        <h2 className="font-display text-xl font-semibold">{title}</h2>
        <StatusLabel status="prototype">Rule-Based Prototype</StatusLabel>
      </div>
      <p className="text-sm text-foreground/70 leading-relaxed mb-6 max-w-2xl">{description}</p>
      {children}
    </section>
  );
}

const textareaClass =
  "w-full rounded-xl border border-border bg-white p-4 text-xs font-mono leading-relaxed text-foreground/85 focus:outline-none focus:ring-2 focus:ring-brand/40 min-h-[140px]";

export default function DesignQualityPlatform() {
  const { t } = useLanguage();

  const [reqText, setReqText] = useState(SAMPLE_REQUIREMENTS);
  const [designText, setDesignText] = useState(SAMPLE_DESIGN_DOCUMENT);
  const [rtmText, setRtmText] = useState(SAMPLE_RTM);
  const [knownElementsText, setKnownElementsText] = useState(SAMPLE_KNOWN_DESIGN_ELEMENTS);
  const [defectsText, setDefectsText] = useState(SAMPLE_DEFECTS);

  const reqFindings = useMemo(() => checkRequirementsQuality(parseRequirements(reqText)), [reqText]);
  const designFindings = useMemo(() => checkDesignConsistency(parseDesignDocument(designText)), [designText]);
  const rtmFindings = useMemo(() => {
    const known = knownElementsText.split("\n").map((l) => l.trim()).filter(Boolean);
    return checkTraceability(parseRTM(rtmText), known);
  }, [rtmText, knownElementsText]);
  const pareto = useMemo(() => {
    const defects = defectsText.split("\n").map((l) => l.trim()).filter(Boolean);
    return computeParetoByOrigin(defects);
  }, [defectsText]);
  const maxParetoCount = Math.max(1, ...pareto.map((p) => p.count));

  return (
    <PageContainer>
      <Breadcrumb
        items={[
          { label: t.nav.home, href: "/" },
          { label: t.nav.lab, href: "/lab" },
          { label: "AI Design Quality Platform" },
        ]}
      />
      <Eyebrow label="Lab" text="AI Design Quality Platform" />
      <div className="flex items-center gap-3 mb-4 flex-wrap">
        <StatusLabel status="prototype">Rule-Based Prototype</StatusLabel>
      </div>
      <SectionHeading className="mb-4">AI Design Quality Platform</SectionHeading>
      <p className="max-w-2xl text-base text-foreground/70 mb-4">
        Four working modules — Requirements Quality, Design Consistency, Requirements
        Traceability, and Defect &amp; Root Cause Analysis — all rule-based, deterministic logic.
        Every finding below names the exact rule that produced it.
      </p>
      <p className="max-w-2xl text-sm text-muted mb-10">
        No LLM is integrated in this round. Nothing is sent to a server or stored — every
        calculation below runs directly in your browser against the sample (synthetic, fictional
        &ldquo;Meridian Bank&rdquo;) text, which you can edit freely. See{" "}
        <Link href="/architecture-library/ai-design-quality-platform-architecture" className="text-brand font-semibold hover:underline">
          ARCH-001
        </Link>{" "}
        for the full reference architecture behind this prototype.
      </p>

      <ModuleSection
        id="requirements-quality"
        title="Requirements Quality Checker"
        description='Flags an unmeasurable qualifier ("fast," "reasonable," "appropriate") with no nearby threshold, a requirement with no modal verb (not a testable obligation), and a duplicate requirement id. One requirement per line; prefix with "REQ-014: " to keep a stable id, otherwise one is assigned automatically.'
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <textarea
            value={reqText}
            onChange={(e) => setReqText(e.target.value)}
            className={textareaClass}
            spellCheck={false}
            aria-label="Requirements text"
          />
          <FindingsList findings={reqFindings} emptyLabel="No findings — every requirement has a measurable threshold (or no vague qualifier), a modal verb, and a unique id." />
        </div>
      </ModuleSection>

      <ModuleSection
        id="design-consistency"
        title="Design Consistency Checker"
        description='Parses a "## Components" bullet list as the declared component set, then flags a declared component never mentioned again (orphan declaration) and an inline-code `Token` span used elsewhere that is not in the declared list (undeclared reference).'
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <textarea
            value={designText}
            onChange={(e) => setDesignText(e.target.value)}
            className={`${textareaClass} min-h-[220px]`}
            spellCheck={false}
            aria-label="Design document text"
          />
          <FindingsList findings={designFindings} emptyLabel="No findings — every declared component is referenced, and no undeclared component is referenced." />
        </div>
      </ModuleSection>

      <ModuleSection
        id="traceability"
        title="Requirements Traceability Matrix"
        description='Checks structural completeness only (per Academy Lesson 2): an orphan requirement (no design element), missing test coverage, a duplicate requirement id, and an orphan design element (exists but no requirement traces to it). Row format: "REQ-ID | design,elements | test,cases" — either column may be left blank.'
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-2">Traceability matrix rows</p>
            <textarea
              value={rtmText}
              onChange={(e) => setRtmText(e.target.value)}
              className={textareaClass}
              spellCheck={false}
              aria-label="Requirements traceability matrix rows"
            />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-2">Known design elements (one per line)</p>
            <textarea
              value={knownElementsText}
              onChange={(e) => setKnownElementsText(e.target.value)}
              className={textareaClass}
              spellCheck={false}
              aria-label="Known design elements"
            />
          </div>
        </div>
        <FindingsList findings={rtmFindings} emptyLabel="No findings — every requirement has design and test coverage, and every known design element is traced to a requirement." />
      </ModuleSection>

      <ModuleSection
        id="defect-rca"
        title="Defect & Root Cause Analysis Dashboard"
        description="Classifies each defect description by lifecycle origin (requirements / design / implementation / environment) via keyword matching — an illustrative heuristic, not state-of-the-art NLP (see ARCH-001 §7) — and ranks root-cause categories by a Pareto chart. One defect description per line."
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <textarea
            value={defectsText}
            onChange={(e) => setDefectsText(e.target.value)}
            className={`${textareaClass} min-h-[180px]`}
            spellCheck={false}
            aria-label="Defect descriptions"
          />
          <div className="rounded-xl border border-border bg-navy text-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-white/60 mb-4">
              Pareto ranking by root-cause category
            </p>
            <div className="space-y-3">
              {pareto.map((p) => (
                <div key={p.origin}>
                  <div className="flex justify-between gap-2 text-xs mb-1.5">
                    <span className="capitalize">{p.origin}</span>
                    <span className="text-white/70 tabular-nums">
                      {p.count} · cumulative {p.cumulativePct}%
                    </span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-teal-vivid"
                      style={{ width: `${(p.count / maxParetoCount) * 100}%` }}
                      aria-hidden="true"
                    />
                  </div>
                </div>
              ))}
            </div>
            {pareto.length === 0 && <p className="text-xs text-white/60">No defects entered yet.</p>}
          </div>
        </div>
      </ModuleSection>

      <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
        <Link
          href="/design-quality-engineering"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:gap-2.5 transition-all"
        >
          AI Design Quality Engineering Hub
          <span aria-hidden>→</span>
        </Link>
        <Link
          href="/academy/design-quality-engineering"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground/70 hover:text-brand hover:gap-2.5 transition-all"
        >
          Academy Track
          <span aria-hidden>→</span>
        </Link>
        <Link
          href="/lab"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground/70 hover:text-brand hover:gap-2.5 transition-all"
        >
          All Lab projects
          <span aria-hidden>→</span>
        </Link>
      </div>
    </PageContainer>
  );
}

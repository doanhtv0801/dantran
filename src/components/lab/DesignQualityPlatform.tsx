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

const SEVERITY_STATUS: Record<Severity, "experience" | "project" | "learning" | "goal"> = {
  blocker: "experience",
  major: "project",
  minor: "learning",
  info: "goal",
};

function FindingsList({
  findings,
  emptyLabel,
  severityLabel,
}: {
  findings: Finding[];
  emptyLabel: string;
  severityLabel: Record<Severity, string>;
}) {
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
            <StatusLabel status={SEVERITY_STATUS[f.severity]}>{severityLabel[f.severity]}</StatusLabel>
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
  statusLabel,
  children,
}: {
  id: string;
  title: string;
  description: string;
  statusLabel: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-border pt-10 mt-10 first:border-t-0 first:pt-0 first:mt-0">
      <div className="flex items-center gap-3 mb-2 flex-wrap">
        <h2 className="font-display text-xl font-semibold">{title}</h2>
        <StatusLabel status="prototype">{statusLabel}</StatusLabel>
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
  const dq = t.labDesignQualityPlatform;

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
          { label: dq.pageTitle },
        ]}
      />
      <Eyebrow label={dq.eyebrowLabel} text={dq.pageTitle} />
      <div className="flex items-center gap-3 mb-4 flex-wrap">
        <StatusLabel status="prototype">{dq.statusLabel}</StatusLabel>
      </div>
      <SectionHeading className="mb-4">{dq.pageTitle}</SectionHeading>
      <p className="max-w-2xl text-base text-foreground/70 mb-4">{dq.intro1}</p>
      <p className="max-w-2xl text-sm text-muted mb-10">
        {dq.intro2Before}{" "}
        <Link href="/architecture-library/ai-design-quality-platform-architecture" className="text-brand font-semibold hover:underline">
          {dq.intro2LinkLabel}
        </Link>{" "}
        {dq.intro2After}
      </p>

      <ModuleSection id="requirements-quality" title={dq.requirementsQuality.title} description={dq.requirementsQuality.description} statusLabel={dq.statusLabel}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <textarea
            value={reqText}
            onChange={(e) => setReqText(e.target.value)}
            className={textareaClass}
            spellCheck={false}
            aria-label={dq.requirementsQuality.textareaAriaLabel}
          />
          <FindingsList findings={reqFindings} emptyLabel={dq.requirementsQuality.emptyLabel} severityLabel={dq.severityLabels} />
        </div>
      </ModuleSection>

      <ModuleSection id="design-consistency" title={dq.designConsistency.title} description={dq.designConsistency.description} statusLabel={dq.statusLabel}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <textarea
            value={designText}
            onChange={(e) => setDesignText(e.target.value)}
            className={`${textareaClass} min-h-[220px]`}
            spellCheck={false}
            aria-label={dq.designConsistency.textareaAriaLabel}
          />
          <FindingsList findings={designFindings} emptyLabel={dq.designConsistency.emptyLabel} severityLabel={dq.severityLabels} />
        </div>
      </ModuleSection>

      <ModuleSection id="traceability" title={dq.traceability.title} description={dq.traceability.description} statusLabel={dq.statusLabel}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-2">{dq.traceability.matrixRowsLabel}</p>
            <textarea
              value={rtmText}
              onChange={(e) => setRtmText(e.target.value)}
              className={textareaClass}
              spellCheck={false}
              aria-label={dq.traceability.matrixAriaLabel}
            />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-2">{dq.traceability.knownElementsLabel}</p>
            <textarea
              value={knownElementsText}
              onChange={(e) => setKnownElementsText(e.target.value)}
              className={textareaClass}
              spellCheck={false}
              aria-label={dq.traceability.knownElementsAriaLabel}
            />
          </div>
        </div>
        <FindingsList findings={rtmFindings} emptyLabel={dq.traceability.emptyLabel} severityLabel={dq.severityLabels} />
      </ModuleSection>

      <ModuleSection id="defect-rca" title={dq.defectRca.title} description={dq.defectRca.description} statusLabel={dq.statusLabel}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <textarea
            value={defectsText}
            onChange={(e) => setDefectsText(e.target.value)}
            className={`${textareaClass} min-h-[180px]`}
            spellCheck={false}
            aria-label={dq.defectRca.defectsAriaLabel}
          />
          <div className="rounded-xl border border-border bg-navy text-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-white/60 mb-4">
              {dq.defectRca.paretoHeading}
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
            {pareto.length === 0 && <p className="text-xs text-white/60">{dq.defectRca.noDefectsLabel}</p>}
          </div>
        </div>
      </ModuleSection>

      <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
        <Link
          href="/design-quality-engineering"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:gap-2.5 transition-all"
        >
          {dq.footer.hubLabel}
          <span aria-hidden>→</span>
        </Link>
        <Link
          href="/academy/design-quality-engineering"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground/70 hover:text-brand hover:gap-2.5 transition-all"
        >
          {dq.footer.academyTrackLabel}
          <span aria-hidden>→</span>
        </Link>
        <Link
          href="/lab"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground/70 hover:text-brand hover:gap-2.5 transition-all"
        >
          {dq.footer.allLabProjectsLabel}
          <span aria-hidden>→</span>
        </Link>
      </div>
    </PageContainer>
  );
}

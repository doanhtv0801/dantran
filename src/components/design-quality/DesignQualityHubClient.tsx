"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { PageContainer, Breadcrumb, Eyebrow, SectionHeading, StatusLabel } from "@/components/ui";
import { KNOWLEDGE_AREAS } from "@/content/design-quality/knowledge-areas";

export default function DesignQualityHubClient() {
  const { t } = useLanguage();

  return (
    <PageContainer>
      <Breadcrumb items={[{ label: t.nav.home, href: "/" }, { label: "AI Design Quality Engineering" }]} />
      <Eyebrow label="Strategic Focus 2027" text="AI Design Quality Engineering" />
      <SectionHeading className="mb-4">AI Design Quality Engineering</SectionHeading>
      <p className="max-w-2xl text-base sm:text-lg text-foreground/70 mb-4">
        Requirements quality, design consistency, traceability, and defect/root-cause analysis —
        applied with rule-based tooling today, and an honest, separately-gated path toward
        AI-assisted review tomorrow.
      </p>
      <p className="max-w-2xl text-sm text-muted mb-12">
        This is a 2027 strategic focus area, not a finished product line. The Academy track,
        the rule-based platform prototype, and the architecture documents linked below are real
        and working; nothing here is a placeholder page describing a capability that doesn&rsquo;t
        exist yet.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-16">
        <Link
          href="/academy/design-quality-engineering"
          className="rounded-2xl border border-border bg-white p-6 hover:border-brand transition-colors"
        >
          <StatusLabel status="available">Available</StatusLabel>
          <h3 className="font-display text-base font-semibold mt-3">Academy Track</h3>
          <p className="text-sm text-foreground/70 leading-relaxed mt-2">
            3 complete lessons across a 5-level curriculum — Foundation level published, the rest
            planned honestly.
          </p>
        </Link>
        <Link
          href="/lab/design-quality-platform"
          className="rounded-2xl border border-border bg-white p-6 hover:border-brand transition-colors"
        >
          <StatusLabel status="prototype">Rule-Based Prototype</StatusLabel>
          <h3 className="font-display text-base font-semibold mt-3">AI Design Quality Platform</h3>
          <p className="text-sm text-foreground/70 leading-relaxed mt-2">
            4 working modules: Requirements Quality, Design Consistency, Traceability, and
            Defect/RCA — all rule-based, zero LLM calls today.
          </p>
        </Link>
        <Link
          href="/architecture-library"
          className="rounded-2xl border border-border bg-white p-6 hover:border-brand transition-colors"
        >
          <StatusLabel status="available">Available</StatusLabel>
          <h3 className="font-display text-base font-semibold mt-3">Architecture Library</h3>
          <p className="text-sm text-foreground/70 leading-relaxed mt-2">
            ARCH-001 and ARCH-003 cover this platform&rsquo;s own reference architecture in full,
            alongside 3 more published Financial AI architecture documents.
          </p>
        </Link>
      </div>

      <h2 className="font-display text-2xl font-semibold mb-6">The 8 Knowledge Areas</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
        {KNOWLEDGE_AREAS.map((area) => (
          <div key={area.title} className="rounded-2xl border border-border bg-white p-6 flex flex-col">
            <div className="flex items-center justify-between gap-2">
              <span className="section-label text-xs font-semibold text-brand">
                {area.title}
                {area.japaneseTerm && <span className="text-muted font-normal"> · {area.japaneseTerm}</span>}
              </span>
              <StatusLabel status={area.status === "available" ? "available" : "in-development"}>
                {area.status === "available" ? "Available" : "In Development"}
              </StatusLabel>
            </div>
            <p className="text-sm text-foreground/70 leading-relaxed mt-3 flex-1">{area.summary}</p>
            <div className="mt-4 flex flex-col gap-1.5">
              {area.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-xs font-semibold text-brand hover:gap-2 inline-flex items-center gap-1 transition-all"
                >
                  {link.label} <span aria-hidden>→</span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-dashed border-border bg-surface p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-3">
          A note on AI in this Hub
        </p>
        <p className="text-sm text-foreground/75 leading-relaxed">
          Every tool linked from this page today is rule-based: deterministic logic a human can
          verify by reading the rule, not a large language model. Where this Hub mentions
          AI-assisted review as a future direction, that is explicitly a future, separately-gated
          extension — not a claim that it exists yet. See each architecture document&rsquo;s final
          section (&ldquo;Status, Open Questions, and Future Improvements&rdquo;) for exactly where
          that line is drawn today.
        </p>
      </div>
    </PageContainer>
  );
}

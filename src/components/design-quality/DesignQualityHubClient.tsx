"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { PageContainer, Breadcrumb, Eyebrow, SectionHeading, StatusLabel } from "@/components/ui";
import { KNOWLEDGE_AREAS } from "@/content/design-quality/knowledge-areas";

export default function DesignQualityHubClient() {
  const { t, locale } = useLanguage();
  const { designQualityHub: hub } = t;

  return (
    <PageContainer>
      <Breadcrumb items={[{ label: t.nav.home, href: "/" }, { label: hub.breadcrumbLabel }]} />
      <Eyebrow label="Strategic Focus 2027" text={hub.eyebrowLabel} />
      <SectionHeading className="mb-4">{hub.heading}</SectionHeading>
      <p className="max-w-2xl text-base sm:text-lg text-foreground/70 mb-4">{hub.intro}</p>
      <p className="max-w-2xl text-sm text-muted mb-12">{hub.note}</p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-16">
        <Link
          href="/academy/design-quality-engineering"
          className="rounded-2xl border border-border bg-white p-6 hover:border-brand transition-colors"
        >
          <StatusLabel status="available">{hub.academyTrackCard.status}</StatusLabel>
          <h3 className="font-display text-base font-semibold mt-3">{hub.academyTrackCard.title}</h3>
          <p className="text-sm text-foreground/70 leading-relaxed mt-2">{hub.academyTrackCard.body}</p>
        </Link>
        <Link
          href="/lab/design-quality-platform"
          className="rounded-2xl border border-border bg-white p-6 hover:border-brand transition-colors"
        >
          <StatusLabel status="prototype">{hub.platformCard.status}</StatusLabel>
          <h3 className="font-display text-base font-semibold mt-3">{hub.platformCard.title}</h3>
          <p className="text-sm text-foreground/70 leading-relaxed mt-2">{hub.platformCard.body}</p>
        </Link>
        <Link
          href="/architecture-library"
          className="rounded-2xl border border-border bg-white p-6 hover:border-brand transition-colors"
        >
          <StatusLabel status="available">{hub.libraryCard.status}</StatusLabel>
          <h3 className="font-display text-base font-semibold mt-3">{hub.libraryCard.title}</h3>
          <p className="text-sm text-foreground/70 leading-relaxed mt-2">{hub.libraryCard.body}</p>
        </Link>
      </div>

      <h2 className="font-display text-2xl font-semibold mb-6">{hub.knowledgeAreasHeading}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
        {KNOWLEDGE_AREAS.map((area) => {
          const areaTitle = locale === "vi" && area.vi ? area.vi.title : area.title;
          const areaSummary = locale === "vi" && area.vi ? area.vi.summary : area.summary;
          return (
            <div key={area.title} className="rounded-2xl border border-border bg-white p-6 flex flex-col">
              <div className="flex items-center justify-between gap-2">
                <span className="section-label text-xs font-semibold text-brand">
                  {areaTitle}
                  {area.japaneseTerm && <span className="text-muted font-normal"> · {area.japaneseTerm}</span>}
                </span>
                <StatusLabel status={area.status === "available" ? "available" : "in-development"}>
                  {area.status === "available" ? hub.availableLabel : hub.inDevelopmentLabel}
                </StatusLabel>
              </div>
              <p className="text-sm text-foreground/70 leading-relaxed mt-3 flex-1">{areaSummary}</p>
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
          );
        })}
      </div>

      <div className="rounded-2xl border border-dashed border-border bg-surface p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-3">
          {hub.aiNoteLabel}
        </p>
        <p className="text-sm text-foreground/75 leading-relaxed">{hub.aiNoteBody}</p>
      </div>
    </PageContainer>
  );
}

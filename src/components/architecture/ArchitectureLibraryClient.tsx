"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { resolveArchitectureEntryText } from "@/lib/architecture-i18n";
import { PageContainer, Breadcrumb, Eyebrow, SectionHeading, StatusLabel } from "@/components/ui";
import type { ArchitectureEntry } from "@/types/architecture";

const CATEGORY_ORDER: ArchitectureEntry["category"][] = [
  "AI Design Quality Engineering",
  "Financial AI Architecture",
  "Governance",
];

export default function ArchitectureLibraryClient({ entries }: { entries: ArchitectureEntry[] }) {
  const { t, locale } = useLanguage();
  const { architectureLibrary: lib } = t;

  return (
    <PageContainer>
      <Breadcrumb items={[{ label: t.nav.home, href: "/" }, { label: lib.breadcrumbLabel }]} />
      <Eyebrow label="Architecture" text={lib.eyebrowLabel} />
      <SectionHeading className="mb-4">{lib.heading}</SectionHeading>
      <p className="max-w-2xl text-base text-foreground/70 mb-4">{lib.intro}</p>
      <p className="max-w-2xl text-sm text-muted mb-12">{lib.fictionalNote}</p>

      {CATEGORY_ORDER.map((category) => {
        const inCategory = entries.filter((e) => e.category === category);
        if (inCategory.length === 0) return null;
        return (
          <div key={category} className="mb-12">
            <h2 className="font-display text-lg font-semibold mb-5">{lib.categoryLabels[category]}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {inCategory.map((entry) => {
                const text = resolveArchitectureEntryText(entry, locale);
                return entry.status === "available" ? (
                  <Link
                    key={entry.id}
                    href={`/architecture-library/${entry.slug}`}
                    className="group flex flex-col rounded-2xl border border-border bg-white p-6 hover:border-brand transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="section-label text-xs font-semibold text-brand">{entry.id}</span>
                      <StatusLabel status="available">{lib.availableLabel}</StatusLabel>
                    </div>
                    <h3 className="font-display text-base font-semibold mt-3 group-hover:text-brand transition-colors">
                      {text.title}
                    </h3>
                    <p className="text-sm text-foreground/75 leading-relaxed mt-2 flex-1">
                      {text.summary}
                    </p>
                  </Link>
                ) : (
                  <div
                    key={entry.id}
                    className="flex flex-col rounded-2xl border border-dashed border-border bg-surface p-6"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="section-label text-xs font-semibold text-muted">{entry.id}</span>
                      <StatusLabel status="planned">{lib.plannedLabel}</StatusLabel>
                    </div>
                    <h3 className="font-display text-base font-semibold mt-3 text-foreground/80">
                      {text.title}
                    </h3>
                    <p className="text-sm text-foreground/60 leading-relaxed mt-2 flex-1">
                      {text.summary}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      <div className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
        <Link
          href="/design-quality-engineering"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:gap-2.5 transition-all"
        >
          {lib.qualityHubLinkLabel}
          <span aria-hidden>→</span>
        </Link>
        <Link
          href="/lab/design-quality-platform"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground/70 hover:text-brand hover:gap-2.5 transition-all"
        >
          {lib.platformLinkLabel}
          <span aria-hidden>→</span>
        </Link>
      </div>
    </PageContainer>
  );
}

"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { resolveArchitectureEntryText } from "@/lib/architecture-i18n";
import { PageContainer, Breadcrumb, Eyebrow, SectionHeading, StatusLabel } from "@/components/ui";
import type { ArchitectureEntry } from "@/types/architecture";

const LESSON_PROSE_CLASS =
  "prose-lesson max-w-2xl text-foreground/85 leading-relaxed [&_h1]:font-display [&_h1]:text-2xl [&_h1]:font-semibold [&_h1]:mt-10 [&_h1]:mb-3 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:mt-10 [&_h2]:mb-3 [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-4 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-4 [&_table]:block [&_table]:w-full [&_table]:max-w-full [&_table]:overflow-x-auto [&_table]:border-collapse [&_table]:mb-4 [&_th]:border [&_th]:border-border [&_th]:p-2 [&_th]:text-left [&_th]:whitespace-nowrap [&_td]:border [&_td]:border-border [&_td]:p-2 [&_blockquote]:border-l-2 [&_blockquote]:border-brand [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-foreground/70 [&_pre]:max-w-full [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:border [&_pre]:border-border [&_pre]:bg-surface [&_pre]:p-4 [&_pre]:text-xs [&_pre]:leading-relaxed [&_code]:font-mono";

export default function ArchitectureDetailClient({
  entry,
  htmlEn,
  htmlVi,
  hasViTranslation,
}: {
  entry: ArchitectureEntry;
  htmlEn: string;
  htmlVi?: string;
  hasViTranslation: boolean;
}) {
  const { t, locale } = useLanguage();
  const { architectureLibrary: lib } = t;
  const showFallbackNotice = locale === "vi" && !hasViTranslation;
  const html = locale === "vi" && htmlVi ? htmlVi : htmlEn;
  const text = resolveArchitectureEntryText(entry, locale);

  return (
    <PageContainer>
      <Breadcrumb
        items={[
          { label: t.nav.home, href: "/" },
          { label: lib.breadcrumbLabel, href: "/architecture-library" },
          { label: entry.id },
        ]}
      />
      <Eyebrow label={entry.id} text={entry.category} />
      <div className="flex items-center gap-3 mb-4">
        <StatusLabel status="available">{lib.availableLabel}</StatusLabel>
      </div>
      <SectionHeading className="mb-4">{text.title}</SectionHeading>
      <p className="max-w-2xl text-base text-foreground/70 mb-10">{text.summary}</p>

      {showFallbackNotice && (
        <div className="mb-8 rounded-xl border border-dashed border-border bg-surface p-4 text-sm text-muted max-w-2xl">
          {lib.fallbackLanguageNotice}
        </div>
      )}

      {text.originNote && (
        <div className="max-w-2xl mb-10 rounded-xl border border-dashed border-border bg-surface p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-2">{lib.provenanceLabel}</p>
          <p className="text-sm text-foreground/70 leading-relaxed">{text.originNote}</p>
        </div>
      )}

      <div className={LESSON_PROSE_CLASS} dangerouslySetInnerHTML={{ __html: html }} />

      <Link
        href="/architecture-library"
        className="mt-10 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:gap-2.5 transition-all"
      >
        ← {lib.backToLibraryLabel}
      </Link>
    </PageContainer>
  );
}

"use client";

import { useLanguage } from "@/context/LanguageContext";
import { PageContainer, Breadcrumb, SectionHeading, Eyebrow } from "./ui";

export default function AboutPageContent() {
  const { t } = useLanguage();
  const { about } = t;

  return (
    <PageContainer>
      <Breadcrumb items={[{ label: t.nav.home, href: "/" }, { label: t.nav.about }]} />
      <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-10 md:gap-16">
        <div>
          <Eyebrow label={about.label} text={t.nav.about} />
          <SectionHeading>{about.heading}</SectionHeading>
        </div>
        <div className="max-w-2xl space-y-5">
          {about.paragraphs.map((p, i) => (
            <p key={i} className="text-base sm:text-lg text-foreground/80 leading-relaxed">
              {p}
            </p>
          ))}
          <div className="mt-8 rounded-2xl border border-border bg-white p-6 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-muted mb-3">
              {about.growthLabel}
            </p>
            <p className="font-display text-xl sm:text-2xl font-semibold">{about.growthLine}</p>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}

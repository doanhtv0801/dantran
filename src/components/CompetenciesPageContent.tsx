"use client";

import { useLanguage } from "@/context/LanguageContext";
import { PageContainer, Breadcrumb, Eyebrow, SectionHeading, CompetencyCard } from "./ui";

export default function CompetenciesPageContent() {
  const { t } = useLanguage();
  const { competencies } = t;

  return (
    <PageContainer>
      <Breadcrumb items={[{ label: t.nav.home, href: "/" }, { label: t.nav.competencies }]} />
      <Eyebrow label={competencies.label} text={competencies.heading} />
      <SectionHeading className="mb-4">{competencies.heading}</SectionHeading>
      <p className="max-w-2xl text-base text-foreground/70 mb-12">{competencies.subtitle}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {competencies.items.map((item) => (
          <CompetencyCard
            key={item.code}
            code={item.code}
            title={item.title}
            note={item.note}
            groups={item.statusGroups.map((g) => ({
              status: g.status,
              statusLabel: competencies.statusLabels[g.status],
              items: g.items,
            }))}
          />
        ))}
      </div>
    </PageContainer>
  );
}

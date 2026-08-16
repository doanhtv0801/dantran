"use client";

import { useLanguage } from "@/context/LanguageContext";
import { CaseStudy } from "@/types/content";
import { Card, Container, Eyebrow, SectionHeading, TechLine, Tag } from "./ui";

function CaseStudyCard({ item }: { item: CaseStudy }) {
  return (
    <Card className="flex flex-col h-full">
      <div className="flex items-start justify-between gap-4">
        <span className="section-label text-xs font-semibold text-muted">{item.number}</span>
      </div>
      <h3 className="font-display text-xl sm:text-2xl font-semibold mt-3">{item.title}</h3>
      <p className="text-sm font-medium text-muted mt-1">{item.role}</p>
      <p className="text-base text-foreground/80 leading-relaxed mt-4">{item.description}</p>

      {item.contributions && item.contributions.length > 0 && (
        <ul className="mt-4 space-y-1.5">
          {item.contributions.map((c, i) => (
            <li key={i} className="flex gap-2 text-sm text-foreground/70">
              <span className="text-muted mt-[3px]">—</span>
              <span>{c}</span>
            </li>
          ))}
        </ul>
      )}

      {item.keyAreas && item.keyAreas.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-4">
          {item.keyAreas.map((k) => (
            <Tag key={k}>{k}</Tag>
          ))}
        </div>
      )}

      <TechLine tech={item.tech} />

      {item.note && <p className="mt-5 text-xs text-muted italic">{item.note}</p>}
    </Card>
  );
}

export default function CaseStudies() {
  const { t } = useLanguage();
  const { caseStudies } = t;

  return (
    <section id="case-studies" className="py-20 sm:py-28">
      <Container>
        <Eyebrow label={caseStudies.label} text={t.nav.caseStudies} />
        <SectionHeading className="mb-12">{caseStudies.heading}</SectionHeading>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {caseStudies.items.map((item, i) => (
            <CaseStudyCard key={i} item={item} />
          ))}
        </div>
      </Container>
    </section>
  );
}

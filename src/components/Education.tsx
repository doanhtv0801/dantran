"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Container, Eyebrow, SectionHeading, Tag } from "./ui";

export default function Education() {
  const { t } = useLanguage();
  const { education } = t;

  return (
    <section id="education" className="py-20 sm:py-28">
      <Container>
        <Eyebrow label={education.label} text={t.nav.education} />
        <SectionHeading className="mb-12">{education.heading}</SectionHeading>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {education.items.map((item, i) => (
            <div key={i} className="rounded-2xl border border-border p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold">{item.school}</h3>
              <p className="text-sm font-medium text-muted mt-1">{item.degree}</p>
              <p className="text-xs text-muted mt-1">
                {item.location}
                {item.period ? ` · ${item.period}` : ""}
              </p>
              <p className="text-base text-foreground/80 leading-relaxed mt-4">
                {item.description}
              </p>
              {item.focus && item.focus.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {item.focus.map((f) => (
                    <Tag key={f}>{f}</Tag>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

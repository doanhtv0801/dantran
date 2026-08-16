"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Container, Eyebrow, SectionHeading } from "./ui";

export default function Languages() {
  const { t } = useLanguage();
  const { languages, certifications } = t;

  return (
    <section id="languages" className="py-20 sm:py-28 bg-surface">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-12 lg:gap-16">
          <div>
            <Eyebrow label={languages.label} text={t.nav.languages} />
            <SectionHeading className="mb-10">{languages.heading}</SectionHeading>

            <div className="space-y-6">
              {languages.items.map((item) => (
                <div key={item.name} className="border-t border-border pt-5 first:border-t-0 first:pt-0">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <span className="text-xl" aria-hidden>
                        {item.flag}
                      </span>
                      <span className="font-display text-lg font-semibold">{item.name}</span>
                    </div>
                    <span className="text-sm font-medium text-muted">{item.level}</span>
                  </div>
                  {item.detail && (
                    <p className="text-sm text-foreground/70 leading-relaxed mt-2">
                      {item.detail}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-6">
              {certifications.heading}
            </p>
            <div className="space-y-4">
              {certifications.items.map((item, i) => (
                <div key={i} className="rounded-xl border border-border bg-white p-5">
                  <div className="font-semibold text-sm">{item.title}</div>
                  <div className="text-sm text-muted mt-1">{item.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

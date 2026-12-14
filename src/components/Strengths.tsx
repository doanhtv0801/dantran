"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Container, Eyebrow, SectionHeading } from "./ui";

export default function Strengths() {
  const { t } = useLanguage();
  const { strengths, industries } = t;

  return (
    <section id="strengths" className="py-20 sm:py-28">
      <Container>
        <Eyebrow label={strengths.label} text={strengths.heading} />
        <SectionHeading className="mb-12 sm:mb-16">{strengths.heading}</SectionHeading>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {strengths.items.map((item) => (
            <div key={item.number}>
              <span className="section-label text-xs font-semibold text-brand">
                {item.number}
              </span>
              <h3 className="font-display text-lg font-semibold mt-2">{item.title}</h3>
              <p className="text-sm text-muted leading-relaxed mt-2">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-10 border-t border-border">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-5">
            {industries.heading}
          </p>
          <div className="flex flex-wrap gap-2">
            {industries.items.map((item) => (
              <span
                key={item}
                className="inline-flex items-center rounded-full border border-border bg-brand-soft px-3 py-1 text-xs font-medium text-brand"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

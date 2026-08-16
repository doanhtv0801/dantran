"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Container, Eyebrow, SectionHeading } from "./ui";

export default function Strengths() {
  const { t } = useLanguage();
  const { strengths, industries } = t;

  return (
    <section className="py-20 sm:py-28 bg-foreground text-background">
      <Container>
        <Eyebrow label={strengths.label} text={strengths.heading} dark />
        <SectionHeading dark className="mb-12 sm:mb-16">
          {strengths.heading}
        </SectionHeading>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {strengths.items.map((item) => (
            <div key={item.number}>
              <span className="section-label text-xs font-semibold text-white/40">
                {item.number}
              </span>
              <h3 className="font-display text-lg font-semibold mt-2">{item.title}</h3>
              <p className="text-sm text-white/60 leading-relaxed mt-2">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-10 border-t border-white/15">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50 mb-5">
            {industries.heading}
          </p>
          <div className="flex flex-wrap gap-2">
            {industries.items.map((item) => (
              <span
                key={item}
                className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/80"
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

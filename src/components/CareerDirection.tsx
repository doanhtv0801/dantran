"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Container, Eyebrow, SectionHeading } from "./ui";

export default function CareerDirection() {
  const { t } = useLanguage();
  const { careerDirection } = t;

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <Eyebrow label={careerDirection.label} text={careerDirection.heading} />
        <SectionHeading className="mb-6">{careerDirection.heading}</SectionHeading>
        <p className="max-w-3xl text-base sm:text-lg text-foreground/80 leading-relaxed mb-12">
          {careerDirection.intro}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {careerDirection.areas.map((area) => (
            <div key={area.title} className="rounded-2xl border border-border p-6 bg-surface">
              <h3 className="font-display text-lg font-semibold">{area.title}</h3>
              <p className="text-sm text-foreground/70 leading-relaxed mt-2">
                {area.description}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-foreground text-background p-8 sm:p-10 text-center mb-14">
          <p className="font-display text-xl sm:text-2xl md:text-3xl font-semibold">
            {careerDirection.tagline}
          </p>
        </div>

        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-4">
            {careerDirection.positioningHeading}
          </p>
          <div className="space-y-4">
            {careerDirection.positioningText.map((p, i) => (
              <p key={i} className="text-base text-foreground/80 leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

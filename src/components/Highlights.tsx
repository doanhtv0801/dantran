"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Container, Eyebrow, SectionHeading } from "./ui";

export default function Highlights() {
  const { t } = useLanguage();
  const { highlights } = t;

  return (
    <section id="highlights" className="py-20 sm:py-28 bg-foreground text-background">
      <Container>
        <Eyebrow label={highlights.label} text={t.nav.highlights} dark />
        <SectionHeading dark className="mb-12 sm:mb-16">
          {highlights.heading}
        </SectionHeading>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-6">
          {highlights.items.map((item, i) => (
            <div key={i} className="border-t border-white/15 pt-6">
              <div className="font-display text-3xl sm:text-4xl font-semibold">{item.value}</div>
              <div className="text-sm text-white/60 mt-2 leading-relaxed">{item.label}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

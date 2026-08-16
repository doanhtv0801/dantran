"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Card, Container, Eyebrow, SectionHeading, TechLine } from "./ui";

export default function AIProjects() {
  const { t } = useLanguage();
  const { aiProjects } = t;

  return (
    <section id="ai-projects" className="py-20 sm:py-28 bg-surface">
      <Container>
        <Eyebrow label={aiProjects.label} text={t.nav.aiProjects} />
        <SectionHeading className="mb-12">{aiProjects.heading}</SectionHeading>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
          {aiProjects.items.map((item, i) => (
            <Card key={i} className="bg-white">
              <h3 className="font-display text-xl font-semibold">{item.title}</h3>
              <p className="text-base text-foreground/80 leading-relaxed mt-3">
                {item.description}
              </p>
              <TechLine tech={item.tech} />
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

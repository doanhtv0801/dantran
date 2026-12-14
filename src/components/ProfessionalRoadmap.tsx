"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Container, Eyebrow, SectionHeading, StatusLabel } from "./ui";

// Replaces the orphaned CareerDirection component in the actual site (see
// src/types/content.ts for why). Every phase here is a development goal,
// never an achieved title — the disclaimer line and the "Goal" badge on
// each phase both say so, so this can't be misread as a resume of past
// roles.
export default function ProfessionalRoadmap() {
  const { t } = useLanguage();
  const { professionalRoadmap: pr, competencies } = t;

  return (
    <section id="roadmap" className="py-20 sm:py-28">
      <Container>
        <Eyebrow label={pr.label} text={pr.heading} />
        <SectionHeading className="mb-4">{pr.heading}</SectionHeading>
        <p className="max-w-2xl text-base text-foreground/70 mb-4">{pr.intro}</p>
        <p className="max-w-2xl text-sm text-muted mb-12 italic">{pr.disclaimer}</p>

        <div className="relative space-y-6 border-l border-border pl-6 sm:pl-8">
          {pr.phases.map((phase) => (
            <div key={phase.years} className="relative">
              <span
                aria-hidden
                className="absolute -left-[31px] sm:-left-[41px] top-1 h-3 w-3 rounded-full bg-brand"
              />
              <div className="rounded-2xl border border-border bg-surface p-6">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <span className="font-display text-sm font-bold text-brand">{phase.years}</span>
                  <StatusLabel status="goal">{competencies.statusLabels.goal}</StatusLabel>
                </div>
                <h3 className="font-display text-lg font-semibold">{phase.title}</h3>
                <p className="text-sm text-foreground/70 leading-relaxed mt-2">
                  {phase.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

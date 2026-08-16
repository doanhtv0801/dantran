"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Job } from "@/types/content";
import { Container, Eyebrow, SectionHeading, TechLine } from "./ui";

function Responsibilities({ items }: { items: string[] }) {
  if (!items || items.length === 0) return null;
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 mt-4">
      {items.map((item, i) => (
        <li key={i} className="flex gap-2 text-sm text-foreground/75 leading-relaxed">
          <span className="text-muted mt-[3px]">—</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function JobCard({ job }: { job: Job }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-4 md:gap-10 py-10 border-t border-border first:border-t-0 first:pt-0">
      <div>
        <div className="text-sm font-semibold text-muted">{job.period}</div>
        <div className="font-display text-xl font-semibold mt-1">{job.company}</div>
        <div className="text-sm text-foreground/70 mt-1">{job.role}</div>
        <div className="text-xs text-muted mt-1">{job.location}</div>
      </div>

      <div>
        <p className="text-base text-foreground/80 leading-relaxed">{job.summary}</p>

        {job.industry && (
          <p className="text-xs uppercase tracking-wide text-muted mt-3 font-medium">
            {job.industry}
          </p>
        )}

        {job.responsibilities && <Responsibilities items={job.responsibilities} />}
        {job.tech && <TechLine tech={job.tech} />}

        {job.achievement && (
          <p className="mt-4 text-sm text-foreground/70 italic border-l-2 border-border pl-4">
            {job.achievement}
          </p>
        )}

        {job.subsections?.map((sub, i) => (
          <div key={i} className="mt-8 pt-6 border-t border-dashed border-border">
            <div className="font-semibold text-base">{sub.title}</div>
            {sub.role && <div className="text-sm text-muted mt-0.5">{sub.role}</div>}
            {sub.summary && (
              <p className="text-sm text-foreground/75 leading-relaxed mt-2">{sub.summary}</p>
            )}
            <Responsibilities items={sub.responsibilities} />
            <TechLine tech={sub.tech} />
          </div>
        ))}

        {job.note && (
          <p className="mt-5 text-xs text-muted italic">{job.note}</p>
        )}
      </div>
    </div>
  );
}

export default function Experience() {
  const { t } = useLanguage();
  const { experience } = t;

  return (
    <section id="experience" className="py-20 sm:py-28">
      <Container>
        <Eyebrow label={experience.label} text={t.nav.experience} />
        <SectionHeading className="mb-4">{experience.heading}</SectionHeading>

        <div className="mt-8">
          {experience.jobs.map((job, i) => (
            <JobCard key={i} job={job} />
          ))}
        </div>
      </Container>
    </section>
  );
}

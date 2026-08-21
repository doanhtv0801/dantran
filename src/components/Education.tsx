"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Container, Eyebrow, SectionHeading, Tag } from "./ui";

function UniversityIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 3L2 8l10 5 10-5-10-5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M6 10.5V16c0 1 2.5 2.5 6 2.5s6-1.5 6-2.5v-5.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M21 9v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function LanguageIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M3 12h18M12 3c2.2 2.4 3.4 5.6 3.4 9s-1.2 6.6-3.4 9c-2.2-2.4-3.4-5.6-3.4-9s1.2-6.6 3.4-9Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function EducationIcon({ icon }: { icon?: "university" | "language" }) {
  return (
    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-soft text-brand">
      {icon === "language" ? <LanguageIcon /> : <UniversityIcon />}
    </div>
  );
}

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
              <EducationIcon icon={item.icon} />
              <h3 className="font-display text-xl font-semibold mt-4">{item.school}</h3>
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

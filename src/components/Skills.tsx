"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Container, Eyebrow, SectionHeading, Tag } from "./ui";

export default function Skills() {
  const { t } = useLanguage();
  const { skills } = t;

  return (
    <section id="skills" className="py-20 sm:py-28 bg-surface">
      <Container>
        <Eyebrow label={skills.label} text={t.nav.skills} />
        <SectionHeading className="mb-12">{skills.heading}</SectionHeading>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.groups.map((group, i) => (
            <div key={i} className="rounded-2xl border border-border bg-white p-6 sm:p-7">
              <h3 className="font-display text-lg font-semibold mb-4">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

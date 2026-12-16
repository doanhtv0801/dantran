"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import type { CourseWithStats } from "@/types/academy";
import {
  Section,
  Eyebrow,
  SectionHeading,
  Card,
  StatusLabel,
  CourseCard,
  Status,
} from "@/components/ui";

/**
 * Homepage sections 3–9 and 11 of the Phase 1 redesign (see
 * DAN_TRAN_ECOSYSTEM_PHASE1_IMPLEMENTATION_REPORT.md §5 for the full
 * section order). Kept in one file to avoid a long tail of near-identical
 * single-section component files; each export is still self-contained and
 * reusable on its own.
 */

/** Section 3: Professional foundation (short About teaser, id="about") +
 * Professional Highlights (unchanged stats, id="highlights") — rendered as
 * two adjacent sections so both legacy anchors (#about, #highlights)
 * keep resolving on the homepage with no redirect needed. */
export function ProfileTeaser() {
  const { t } = useLanguage();
  return (
    <>
      <Section id="about" tone="white">
        <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-10 md:gap-16">
          <div>
            <Eyebrow label={t.about.label} text={t.nav.about} />
            <SectionHeading>{t.about.homeTeaserHeading}</SectionHeading>
          </div>
          <div className="max-w-2xl">
            <p className="text-base sm:text-lg text-foreground/80 leading-relaxed">
              {t.about.homeTeaserText}
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:gap-2.5 transition-all"
            >
              {t.about.readFullProfileLabel}
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </Section>
      <Section id="highlights" tone="surface">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-6">
          {t.highlights.items.map((item, i) => (
            <div key={i} className="border-t border-border pt-6">
              <div className="font-display text-3xl sm:text-4xl font-semibold text-brand">
                {item.value}
              </div>
              <div className="text-sm text-muted mt-2 leading-relaxed">{item.label}</div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}

/** Section 4: Mission statement. */
export function MissionVisionSection() {
  const { t } = useLanguage();
  const { missionVision: mv } = t;
  return (
    <Section tone="navy">
      <Eyebrow label={mv.label} text={mv.heading} dark />
      <SectionHeading dark className="mb-10">
        {mv.heading}
      </SectionHeading>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50 mb-3">
            {mv.missionLabel}
          </p>
          <p className="text-lg sm:text-xl leading-relaxed">{mv.mission}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50 mb-3">
            {mv.visionLabel}
          </p>
          <p className="text-lg sm:text-xl leading-relaxed text-white/85">{mv.vision}</p>
        </div>
      </div>
      <div className="border-t border-white/10 pt-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50 mb-4">
          {mv.valuesLabel}
        </p>
        <div className="flex flex-wrap gap-2">
          {mv.values.map((v) => (
            <span
              key={v}
              className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-sm text-white/85"
            >
              {v}
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
}

/** Section 5: Five Core Competencies — compact summary, full detail on /competencies. */
export function CompetenciesTeaser() {
  const { t } = useLanguage();
  const { competencies } = t;
  return (
    <Section tone="white">
      <Eyebrow label={competencies.label} text={competencies.heading} />
      <SectionHeading className="mb-4">{competencies.heading}</SectionHeading>
      <p className="max-w-2xl text-base text-foreground/70 mb-12">{competencies.subtitle}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {competencies.items.map((item) => (
          <Card key={item.code} className="p-5">
            <span className="section-label text-xs font-semibold text-brand">{item.code}</span>
            <h3 className="font-display text-base font-semibold mt-2">{item.title}</h3>
          </Card>
        ))}
      </div>
      <Link
        href="/competencies"
        className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:gap-2.5 transition-all"
      >
        {competencies.homeCtaLabel}
        <span aria-hidden>→</span>
      </Link>
    </Section>
  );
}

/** Section 6: the Financial Intelligence Ecosystem overview — all 9
 * pillars, each honestly marked Available or Roadmap. Only Available
 * pillars link anywhere; Roadmap pillars render as plain (non-clickable)
 * cards, per the brief's "only show navigation links to available,
 * functional routes" instruction. */
export function EcosystemOverview() {
  const { t } = useLanguage();
  const { ecosystem } = t;
  const available = ecosystem.pillars.filter((p) => p.status === "available");
  const roadmap = ecosystem.pillars.filter((p) => p.status !== "available");

  return (
    <Section tone="surface">
      <Eyebrow label={ecosystem.label} text={ecosystem.heading} />
      <SectionHeading className="mb-4">{ecosystem.heading}</SectionHeading>
      <p className="max-w-2xl text-base text-foreground/70 mb-10">{ecosystem.intro}</p>

      {/* Available pillars get full cards — they're real, functional
          pages worth a proper description. */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
        {available.map((pillar) => (
          <Link
            key={pillar.title}
            href={pillar.href!}
            className="rounded-2xl border border-border bg-white p-6 hover:border-brand transition-colors"
          >
            <StatusLabel status={pillar.status}>{ecosystem.availableLabel}</StatusLabel>
            <h3 className="font-display text-lg font-semibold mt-4">{pillar.title}</h3>
            <p className="text-sm text-foreground/70 leading-relaxed mt-2">{pillar.description}</p>
          </Link>
        ))}
      </div>

      {/* Everything still on the roadmap is collapsed into one compact
          strip of labeled chips (title only) instead of a full
          description card each — this is what previously made the
          homepage, especially on mobile, scroll through 7 near-identical
          stacked cards for pages that don't exist yet. Nothing is
          hidden: every pillar name is still shown, just without the
          repeated "Roadmap" badge and paragraph nine times over. */}
      {roadmap.length > 0 && (
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-3">
            {ecosystem.roadmapSectionLabel}
          </p>
          <div className="flex flex-wrap gap-2">
            {roadmap.map((pillar) => (
              <span
                key={pillar.title}
                title={pillar.description}
                className="inline-flex items-center rounded-full border border-dashed border-border bg-white/60 px-3.5 py-1.5 text-sm text-foreground/70"
              >
                {pillar.title}
              </span>
            ))}
          </div>
        </div>
      )}
    </Section>
  );
}

/** Section 7: Featured Academy content — the 3 prioritized tracks.
 * `courses` is fetched server-side (see app/page.tsx) and passed in,
 * because reading the Markdown lesson files uses Node's `fs` module,
 * which can't run in this client component. */
export function AcademyTeaser({ courses }: { courses: CourseWithStats[] }) {
  const { t } = useLanguage();
  const { academy, masterclasses } = t;
  const prioritized = courses.filter((c) => c.prioritized);

  return (
    <Section tone="white">
      <Eyebrow label={academy.label} text={academy.heading} />
      <SectionHeading className="mb-4">{academy.heading}</SectionHeading>
      <p className="max-w-2xl text-base text-foreground/70 mb-4">{academy.slogan}</p>
      <p className="max-w-2xl text-sm text-muted mb-10">{academy.intro}</p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {prioritized.map((course) => {
          const status: Status = course.status === "published" ? "published" : "planned";
          return (
            <CourseCard
              key={course.slug}
              course={{
                slug: course.slug,
                title: course.title,
                description: course.description,
                status,
                prioritized: course.prioritized,
                publishedLessonCount: course.publishedLessonCount,
                plannedLessonCount: course.plannedTopics.length,
              }}
              statusLabel={status === "published" ? academy.availableLabel : academy.comingSoonLabel}
              // Phase 1.2 §9: as in the Academy catalog card, omit this
              // when it would just repeat the status badge above
              // ("Coming soon" / "Coming soon") instead of adding a
              // truthful published-lesson count.
              lessonsLabel={
                course.publishedLessonCount > 0
                  ? academy.lessonsPublishedLabel.replace("{n}", String(course.publishedLessonCount))
                  : undefined
              }
              prioritizedLabel={academy.prioritizedLabel}
            />
          );
        })}
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
        <Link
          href="/academy"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:gap-2.5 transition-all"
        >
          {academy.heading}
          <span aria-hidden>→</span>
        </Link>
        <Link
          href="/masterclasses"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground/70 hover:text-brand hover:gap-2.5 transition-all"
        >
          {masterclasses.ctaLabel}
          <span aria-hidden>→</span>
        </Link>
      </div>
    </Section>
  );
}

/** Section 8: featured case studies — compact cards, full version on /case-studies. */
export function CaseStudiesTeaser() {
  const { t } = useLanguage();
  const { caseStudies } = t;
  return (
    <Section id="case-studies" tone="surface">
      <Eyebrow label={caseStudies.label} text={caseStudies.heading} />
      <SectionHeading className="mb-4">{caseStudies.heading}</SectionHeading>
      <p className="max-w-2xl text-base text-foreground/70 mb-12">{caseStudies.homeIntro}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {caseStudies.items.map((item) => (
          <Card key={item.number}>
            <span className="section-label text-xs font-semibold text-muted">{item.number}</span>
            <h3 className="font-display text-lg font-semibold mt-2">{item.title}</h3>
            <p className="text-sm font-medium text-muted mt-1">{item.role}</p>
          </Card>
        ))}
      </div>
      <Link
        href="/case-studies"
        className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:gap-2.5 transition-all"
      >
        {caseStudies.viewAllLabel}
        <span aria-hidden>→</span>
      </Link>
    </Section>
  );
}

/** Section 9: Financial AI research & project roadmap. */
export function RoadmapTeaser() {
  const { t } = useLanguage();
  const { roadmap } = t;
  return (
    <Section tone="white">
      <Eyebrow label={roadmap.label} text={roadmap.heading} />
      <SectionHeading className="mb-4">{roadmap.heading}</SectionHeading>
      <p className="max-w-2xl text-base text-foreground/70 mb-12">{roadmap.intro}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {roadmap.items.map((item) => (
          <Card key={item.title}>
            {/* The intro line above already states every item defaults to
                "Planned" — repeating that badge on all 6 identical cards
                is noise, so it's only shown when a status actually
                deviates from the default. */}
            {item.status !== "planned" && (
              <StatusLabel status={item.status}>{roadmap.statusLabels[item.status]}</StatusLabel>
            )}
            <h3 className={`font-display text-base font-semibold ${item.status !== "planned" ? "mt-3" : ""}`}>
              {item.title}
            </h3>
            <p className="text-sm text-foreground/70 leading-relaxed mt-2">{item.description}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}

/** Section 11: contact teaser — full form lives at /contact. */
export function ContactTeaser() {
  const { t } = useLanguage();
  const { contact } = t;
  return (
    <Section id="contact" tone="surface">
      <div className="max-w-2xl">
        <Eyebrow label={contact.label} text={contact.homeTeaserHeading} />
        <SectionHeading className="mb-4">{contact.homeTeaserHeading}</SectionHeading>
        <p className="text-base sm:text-lg text-foreground/70 leading-relaxed mb-8">
          {contact.homeTeaserText}
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center rounded-full bg-brand text-white px-6 py-3 text-sm font-semibold hover:opacity-85 transition-opacity"
        >
          {contact.homeCtaLabel}
        </Link>
      </div>
    </Section>
  );
}

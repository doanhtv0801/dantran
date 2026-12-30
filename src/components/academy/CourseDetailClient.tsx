"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import {
  PageContainer,
  Breadcrumb,
  Eyebrow,
  SectionHeading,
  StatusLabel,
  Status,
  Tag,
} from "@/components/ui";
import { getCourseBySlug } from "@/content/academy/courses";
import FP3Entry from "@/components/fp3/FP3Entry";
import GolfEntry from "@/components/golf/GolfEntry";
import { resolveCourseText, resolveLessonText } from "@/lib/academy-i18n";
import type { CourseWithStats } from "@/types/academy";

// Course categories map onto the 5 Core Competencies for the "Related
// Competencies" section. A simple category -> competency lookup (rather
// than hand-curating a list per course) keeps this honest and avoids
// drifting out of sync with the catalog as courses are added.
//
// "Sports & Life Skills" (Golf Techniques Academy) deliberately maps to an
// empty list, not a real Core Competency: this track is an explicitly
// scoped personal-interest/parallel track, independent of the site's
// professional competency system (see CourseMeta["category"]'s doc
// comment) — tagging it with e.g. "System & Solution Architecture" would
// misleadingly imply it counts toward a professional competency it has
// nothing to do with.
const CATEGORY_COMPETENCIES: Record<CourseWithStats["category"], string[]> = {
  "Finance Foundations": ["Financial Domain Expertise"],
  "System Architecture": ["System & Solution Architecture"],
  "Artificial Intelligence": ["Artificial Intelligence"],
  "Governance & Consulting": ["Financial AI Governance", "Business Consulting"],
  "Quality Engineering": ["System & Solution Architecture"],
  "Sports & Life Skills": [],
};

function learnerStatus(status: CourseWithStats["status"]): Status {
  return status === "published" ? "published" : "planned";
}

export default function CourseDetailClient({ course }: { course: CourseWithStats }) {
  const { t, locale } = useLanguage();
  const { academy } = t;
  const status = learnerStatus(course.status);
  const text = resolveCourseText(course, locale);

  // Aggregate learning objectives from published lessons only — never
  // fabricated for a course that has no published content yet.
  const objectives = Array.from(
    new Set(course.lessons.flatMap((l) => resolveLessonText(l, locale).learningObjectives))
  ).slice(0, 6);

  const prerequisiteCourses = (course.prerequisites ?? [])
    .map((slug) => getCourseBySlug(slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const relatedCompetencies = CATEGORY_COMPETENCIES[course.category] ?? [];

  return (
    <PageContainer>
      <Breadcrumb
        items={[
          { label: t.nav.home, href: "/" },
          { label: t.nav.academy, href: "/academy" },
          { label: text.title },
        ]}
      />
      <Eyebrow label={academy.label} text={academy.categoryLabels[course.category]} />
      <div className="flex items-center gap-3 mb-4">
        <StatusLabel status={status}>
          {status === "published" ? academy.availableLabel : academy.comingSoonLabel}
        </StatusLabel>
        {course.prioritized && (
          <StatusLabel status="available">{academy.prioritizedLabel}</StatusLabel>
        )}
      </div>
      <SectionHeading className="mb-4">{text.title}</SectionHeading>
      <p className="max-w-2xl text-base text-foreground/70 mb-10">{text.description}</p>

      {course.slug === "financial-planning" && <FP3Entry />}
      {course.slug === "golf-techniques" && <GolfEntry />}

      {prerequisiteCourses.length > 0 && (
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-3">
            {academy.prerequisitesLabel}
          </p>
          <div className="flex flex-wrap gap-2">
            {prerequisiteCourses.map((p) => (
              <Link
                key={p.slug}
                href={`/academy/${p.slug}`}
                className="inline-flex items-center rounded-full border border-border px-3.5 py-1.5 text-xs font-semibold text-foreground/70 hover:border-brand hover:text-brand transition-colors"
              >
                {resolveCourseText(p, locale).title}
              </Link>
            ))}
          </div>
        </div>
      )}

      {relatedCompetencies.length > 0 && (
        <div className="mb-10 flex flex-wrap gap-2">
          {relatedCompetencies.map((c) => (
            <Tag key={c}>{c}</Tag>
          ))}
        </div>
      )}

      {objectives.length > 0 && (
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-3">
            {academy.learningObjectivesLabel}
          </p>
          <ul className="space-y-2">
            {objectives.map((obj) => (
              <li key={obj} className="flex gap-2 text-sm text-foreground/75">
                <span className="text-brand mt-[3px]">✓</span>
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {course.lessons.length > 0 ? (
        <div className="space-y-3">
          {course.lessons.map((lesson) => (
            <Link
              key={lesson.slug}
              href={`/academy/${course.slug}/${lesson.slug}`}
              className="flex items-center justify-between gap-4 rounded-xl border border-border bg-white p-5 hover:border-brand transition-colors"
            >
              <div>
                <span className="text-xs text-muted">
                  {t.nav.academy} {lesson.lessonNumber} · {lesson.difficulty} · {lesson.estimatedMinutes} min
                </span>
                <h3 className="font-display text-base font-semibold mt-0.5">
                  {resolveLessonText(lesson, locale).title}
                </h3>
              </div>
              <span className="text-sm font-semibold text-brand shrink-0">
                {academy.viewCourseLabel}
              </span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-border bg-surface p-8">
          <p className="text-sm font-semibold text-muted mb-4">{academy.comingSoonBody}</p>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-4">
            {academy.curriculumPreviewLabel}
          </p>
          <ul className="space-y-2">
            {text.plannedTopics.map((topic) => (
              <li key={topic} className="flex gap-2 text-sm text-foreground/75">
                <span className="text-muted mt-[3px]">—</span>
                <span>{topic}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* A course can have published lessons AND more curriculum still to
          come (e.g. a 5-level track where only level 1 is written yet) —
          shown as a lighter secondary block so it reads as "what's next",
          never confused with the lessons already available above. */}
      {course.lessons.length > 0 && course.plannedTopics.length > 0 && (
        <div className="mt-6 rounded-2xl border border-dashed border-border bg-surface p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-3">
            {academy.comingNextLabel}
          </p>
          <ul className="space-y-2">
            {text.plannedTopics.map((topic) => (
              <li key={topic} className="flex gap-2 text-sm text-foreground/70">
                <span className="text-muted mt-[3px]">—</span>
                <span>{topic}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <Link
        href="/academy"
        className="mt-10 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:gap-2.5 transition-all"
      >
        {academy.backToAcademyLabel}
      </Link>
    </PageContainer>
  );
}

"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { PageContainer, Breadcrumb, Eyebrow, SectionHeading, StatusLabel, Status } from "@/components/ui";
import type { CourseWithStats } from "@/types/academy";

export default function CourseDetailClient({ course }: { course: CourseWithStats }) {
  const { t } = useLanguage();
  const { academy } = t;

  return (
    <PageContainer>
      <Breadcrumb
        items={[
          { label: t.nav.home, href: "/" },
          { label: t.nav.academy, href: "/academy" },
          { label: course.title },
        ]}
      />
      <Eyebrow label={academy.label} text={course.category} />
      <div className="flex items-center gap-3 mb-4">
        <StatusLabel status={course.status as Status}>
          {academy.statusLabels[course.status === "archived" ? "planned" : course.status]}
        </StatusLabel>
        {course.prioritized && (
          <StatusLabel status="available">{academy.prioritizedLabel}</StatusLabel>
        )}
      </div>
      <SectionHeading className="mb-4">{course.title}</SectionHeading>
      <p className="max-w-2xl text-base text-foreground/70 mb-12">{course.description}</p>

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
                  {t.nav.academy} {lesson.lessonNumber}
                </span>
                <h3 className="font-display text-base font-semibold mt-0.5">{lesson.title}</h3>
              </div>
              <span className="text-sm font-semibold text-brand shrink-0">
                {academy.viewCourseLabel}
              </span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-border bg-surface p-8">
          <p className="text-sm font-semibold text-muted mb-4">{academy.noLessonsYet}</p>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-4">
            {academy.curriculumPreviewLabel}
          </p>
          <ul className="space-y-2">
            {course.plannedTopics.map((topic) => (
              <li key={topic} className="flex gap-2 text-sm text-foreground/75">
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

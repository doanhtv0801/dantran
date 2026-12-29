/**
 * 2027 production-localization round: client-safe helpers that pick the
 * right language variant of Academy catalog/lesson text. Deliberately
 * separate from src/lib/academy.ts (which reads the filesystem and must
 * stay server-only) so these can be imported directly by client
 * components like AcademyCatalogClient/CourseDetailClient/
 * LessonDetailClient without pulling `node:fs` into the browser bundle.
 *
 * Only Vietnamese has a real translation today — every other locale
 * (en/ja/zh) always resolves to the English source fields, same as
 * before this round.
 */
import type { CourseMeta, Lesson } from "@/types/academy";
import type { Locale } from "@/lib/i18n";

export function resolveCourseText(
  course: CourseMeta,
  locale: Locale
): { title: string; description: string; plannedTopics: string[] } {
  if (locale === "vi" && course.vi) {
    return {
      title: course.vi.title,
      description: course.vi.description,
      plannedTopics: course.vi.plannedTopics,
    };
  }
  return {
    title: course.title,
    description: course.description,
    plannedTopics: course.plannedTopics,
  };
}

export function resolveLessonText(
  lesson: Lesson,
  locale: Locale
): { title: string; summary: string; learningObjectives: string[]; html: string } {
  if (locale === "vi" && lesson.vi) {
    return {
      title: lesson.vi.title,
      summary: lesson.vi.summary,
      learningObjectives: lesson.vi.learningObjectives,
      html: lesson.vi.html,
    };
  }
  return {
    title: lesson.title,
    summary: lesson.summary,
    learningObjectives: lesson.learningObjectives,
    html: lesson.html,
  };
}

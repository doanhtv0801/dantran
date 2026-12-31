/**
 * 2027 production-localization round: client-safe helpers that pick the
 * right language variant of Academy catalog/lesson text. Deliberately
 * separate from src/lib/academy.ts (which reads the filesystem and must
 * stay server-only) so these can be imported directly by client
 * components like AcademyCatalogClient/CourseDetailClient/
 * LessonDetailClient without pulling `node:fs` into the browser bundle.
 *
 * Only Vietnamese had a real translation at first — every other locale
 * (en/ja/zh) resolved to the English source fields. The Golf Techniques
 * Academy integration added optional per-course `ja`/`zh` fields (see
 * CourseMeta in src/types/academy.ts) for the rare course that has a real
 * translation in those locales too; every pre-existing course still has
 * no `ja`/`zh` field and so still falls back to English exactly as
 * before.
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
  if (locale === "ja" && course.ja) {
    return {
      title: course.ja.title,
      description: course.ja.description,
      plannedTopics: course.ja.plannedTopics,
    };
  }
  if (locale === "zh" && course.zh) {
    return {
      title: course.zh.title,
      description: course.zh.description,
      plannedTopics: course.zh.plannedTopics,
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

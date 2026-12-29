import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import sanitizeHtml from "sanitize-html";
import { COURSES, getCourseBySlug } from "@/content/academy/courses";
import type { ContentStatus, CourseWithStats, Lesson, LessonFrontmatter } from "@/types/academy";

const LESSONS_DIR = path.join(process.cwd(), "src/content/academy/lessons");

// Phase 1.1 security hardening: lesson bodies are rendered via
// dangerouslySetInnerHTML (see LessonDetailClient.tsx), so the HTML
// `marked` produces from a lesson's Markdown MUST be sanitized before it
// ever reaches that component — draft status keeps unpublished content
// off public routes, but it is not a security boundary (lesson files are
// still plain repository content, and this repository may be public), so
// the rendering pipeline itself has to be safe regardless of status.
// This is a strict allowlist, not a denylist: anything not explicitly
// permitted (scripts, inline event handlers, style attributes, iframes,
// forms, javascript:/data: URIs) is stripped rather than merely escaped.
// Keep this allowlist in sync with scripts/test-markdown-security.mjs,
// which exercises it directly against known-malicious fixtures.
export const LESSON_HTML_SANITIZE_OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: [
    "p", "br", "hr",
    "h1", "h2", "h3", "h4",
    "ul", "ol", "li",
    "strong", "b", "em", "i", "code", "pre",
    "a", "blockquote",
    "table", "thead", "tbody", "tr", "th", "td",
    "img",
  ],
  allowedAttributes: {
    a: ["href", "title"],
    img: ["src", "alt", "title"],
  },
  allowedSchemes: ["http", "https", "mailto"],
  allowedSchemesByTag: {
    // Images must be hosted (http/https) — no data: URIs, which could
    // otherwise be used to smuggle an SVG with embedded script content.
    img: ["http", "https"],
  },
  allowProtocolRelative: false,
  // Belt-and-braces: even if a disallowed tag somehow made it through
  // (e.g. a future allowedTags edit), never allow its content to render
  // as live markup — only script/style (already stripped entirely by
  // sanitize-html's default nonTextTags) need this, everything else
  // uses the default "discard" behavior.
  disallowedTagsMode: "discard",
};

function sanitizeLessonHtml(html: string): string {
  return sanitizeHtml(html, LESSON_HTML_SANITIZE_OPTIONS);
}

const VALID_STATUSES: ContentStatus[] = ["planned", "draft", "published", "archived"];
const VALID_DIFFICULTIES = ["beginner", "intermediate", "advanced"];
const VALID_LOCALES = ["en", "vi", "ja", "zh"];

export type ContentValidationIssue = { file: string; message: string };

function listLessonFiles(): string[] {
  if (!fs.existsSync(LESSONS_DIR)) return [];
  return fs
    .readdirSync(LESSONS_DIR)
    // `*.vi.md` files are optional companion translations (see
    // loadLessonTranslation below), not standalone lessons — excluded
    // here so they're never double-counted as their own lesson.
    .filter((f) => f.endsWith(".md") && !f.endsWith(".vi.md"))
    .sort();
}

/**
 * 2027 production-localization round: an optional `<lesson-file>.vi.md`
 * sitting next to the English source provides a complete Vietnamese
 * translation. Only title/summary/learningObjectives can be overridden in
 * its frontmatter (everything else — id, slug, status, relations — stays
 * the English file's single source of truth); the body is the whole
 * translated lesson. Missing frontmatter fields fall back to the English
 * original so a translator only has to restate what actually changed.
 * Returns undefined when no companion file exists — never a fabricated
 * placeholder translation.
 */
function loadLessonTranslation(
  englishFilePath: string,
  fm: Partial<LessonFrontmatter>
): Lesson["vi"] {
  const viPath = englishFilePath.replace(/\.md$/, ".vi.md");
  if (!fs.existsSync(viPath)) return undefined;
  const raw = fs.readFileSync(viPath, "utf-8");
  const { data, content } = matter(raw);
  const html = sanitizeLessonHtml(marked.parse(content, { async: false }) as string);
  return {
    title: (data.title as string | undefined) ?? (fm.title as string),
    summary: (data.summary as string | undefined) ?? (fm.summary as string),
    learningObjectives: (data.learningObjectives as string[] | undefined) ?? (fm.learningObjectives ?? []),
    html,
  };
}

/**
 * Reads and validates every lesson file. Returns both the parsed lessons
 * and any validation issues found (missing required fields, invalid enum
 * values, duplicate ids/slugs, duplicate lesson numbers within a course,
 * a lesson referencing a course slug that doesn't exist in the catalog).
 * Used by both the page routes (which only care about valid, published
 * lessons) and the `npm run validate:content` script (which should fail
 * the build on any issue).
 */
export function loadAllLessons(): { lessons: Lesson[]; issues: ContentValidationIssue[] } {
  const issues: ContentValidationIssue[] = [];
  const lessons: Lesson[] = [];
  const seenIds = new Set<string>();
  const seenSlugsPerCourse = new Map<string, Set<string>>();
  const seenNumbersPerCourse = new Map<string, Set<number>>();

  for (const file of listLessonFiles()) {
    const full = path.join(LESSONS_DIR, file);
    const raw = fs.readFileSync(full, "utf-8");
    const { data, content } = matter(raw);
    const fm = data as Partial<LessonFrontmatter>;

    const required: (keyof LessonFrontmatter)[] = [
      "id",
      "courseSlug",
      "lessonNumber",
      "slug",
      "title",
      "summary",
      "difficulty",
      "estimatedMinutes",
      "status",
      "locale",
    ];
    const missing = required.filter((k) => fm[k] === undefined || fm[k] === null || fm[k] === "");
    if (missing.length > 0) {
      issues.push({ file, message: `Missing required field(s): ${missing.join(", ")}` });
      continue;
    }

    if (!VALID_STATUSES.includes(fm.status as ContentStatus)) {
      issues.push({ file, message: `Invalid status "${fm.status}"` });
      continue;
    }
    if (!VALID_DIFFICULTIES.includes(fm.difficulty as string)) {
      issues.push({ file, message: `Invalid difficulty "${fm.difficulty}"` });
    }
    if (!VALID_LOCALES.includes(fm.locale as string)) {
      issues.push({ file, message: `Invalid locale "${fm.locale}"` });
    }
    if (!getCourseBySlug(fm.courseSlug as string)) {
      issues.push({ file, message: `Unknown courseSlug "${fm.courseSlug}" — not in the course catalog` });
    }
    if (seenIds.has(fm.id as string)) {
      issues.push({ file, message: `Duplicate lesson id "${fm.id}"` });
    }
    seenIds.add(fm.id as string);

    const slugSet = seenSlugsPerCourse.get(fm.courseSlug as string) ?? new Set<string>();
    if (slugSet.has(fm.slug as string)) {
      issues.push({ file, message: `Duplicate slug "${fm.slug}" within course "${fm.courseSlug}"` });
    }
    slugSet.add(fm.slug as string);
    seenSlugsPerCourse.set(fm.courseSlug as string, slugSet);

    const numberSet = seenNumbersPerCourse.get(fm.courseSlug as string) ?? new Set<number>();
    if (numberSet.has(fm.lessonNumber as number)) {
      issues.push({
        file,
        message: `Duplicate lessonNumber ${fm.lessonNumber} within course "${fm.courseSlug}"`,
      });
    }
    numberSet.add(fm.lessonNumber as number);
    seenNumbersPerCourse.set(fm.courseSlug as string, numberSet);

    if (fm.relatedLessonIds?.includes(fm.id as string)) {
      issues.push({ file, message: `relatedLessonIds includes its own id "${fm.id}"` });
    }

    const html = sanitizeLessonHtml(marked.parse(content, { async: false }) as string);
    const vi = loadLessonTranslation(full, fm);
    const declaredTranslations = fm.translationsAvailable ?? [fm.locale as Lesson["locale"]];
    const translationsAvailable = vi
      ? Array.from(new Set([...declaredTranslations, "vi" as const]))
      : declaredTranslations;

    lessons.push({
      id: fm.id as string,
      courseSlug: fm.courseSlug as string,
      lessonNumber: fm.lessonNumber as number,
      slug: fm.slug as string,
      title: fm.title as string,
      summary: fm.summary as string,
      difficulty: fm.difficulty as Lesson["difficulty"],
      estimatedMinutes: fm.estimatedMinutes as number,
      learningObjectives: fm.learningObjectives ?? [],
      youtubeVideoId: fm.youtubeVideoId,
      relatedMasterclassId: fm.relatedMasterclassId,
      relatedLessonIds: fm.relatedLessonIds ?? [],
      status: fm.status as ContentStatus,
      locale: fm.locale as Lesson["locale"],
      translationsAvailable,
      publishedDate: fm.publishedDate,
      updatedDate: fm.updatedDate,
      relatedCompetencies: fm.relatedCompetencies ?? [],
      relatedProjects: fm.relatedProjects ?? [],
      html,
      vi,
    });
  }

  return { lessons, issues };
}

/** Published lessons only — what every public-facing page is allowed to show. */
export function getPublishedLessons(): Lesson[] {
  return loadAllLessons().lessons.filter((l) => l.status === "published");
}

function statusRank(status: ContentStatus): number {
  return { published: 3, draft: 2, planned: 1, archived: 0 }[status];
}

/** Every course in the catalog, with its publication status and lesson
 * count computed from the actual Markdown files — never hardcoded, so the
 * catalog can never claim a lesson count or status that isn't real. A
 * course's status is the highest-ranked status among its own lessons
 * (published > draft > planned), or "planned" if it has none yet. Only
 * published lessons are attached to the `lessons` array (draft/planned
 * lessons stay invisible to every public page, per AC-010). */
export function getAllCoursesWithStats(): CourseWithStats[] {
  const { lessons } = loadAllLessons();
  return COURSES.map((course) => {
    const courseLessons = lessons
      .filter((l) => l.courseSlug === course.slug)
      .sort((a, b) => a.lessonNumber - b.lessonNumber);
    const published = courseLessons.filter((l) => l.status === "published");
    const bestStatus = courseLessons.reduce<ContentStatus>(
      (best, l) => (statusRank(l.status) > statusRank(best) ? l.status : best),
      "planned"
    );
    return {
      ...course,
      status: bestStatus,
      publishedLessonCount: published.length,
      lessons: published,
    };
  }).sort((a, b) => a.order - b.order);
}

export function getCourseWithStats(slug: string): CourseWithStats | undefined {
  return getAllCoursesWithStats().find((c) => c.slug === slug);
}

export function getPublishedLesson(courseSlug: string, lessonSlug: string): Lesson | undefined {
  const course = getCourseWithStats(courseSlug);
  return course?.lessons.find((l) => l.slug === lessonSlug);
}

/** Resolves a lesson's relatedLessonIds to real, published lessons only —
 * an id that doesn't exist or points to a draft/planned lesson is silently
 * dropped rather than rendered as a broken link (same "never link to
 * something a visitor can't reach" rule as prev/next nav). */
export function getRelatedLessons(lesson: Lesson): Lesson[] {
  if (!lesson.relatedLessonIds || lesson.relatedLessonIds.length === 0) return [];
  const published = getPublishedLessons();
  return lesson.relatedLessonIds
    .map((id) => published.find((l) => l.id === id))
    .filter((l): l is Lesson => Boolean(l));
}

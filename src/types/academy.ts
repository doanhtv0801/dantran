/**
 * Phase 1 content architecture for the Financial AI Academy — see
 * ACADEMY_CONTENT_AUTHORING_GUIDE.md for how a human author adds a course
 * or lesson without touching any shared UI component.
 *
 * Course catalog metadata (src/content/academy/courses.ts) is structured
 * TypeScript, the same pattern already used for Experience/Case
 * Studies/etc. Long-form lesson content (src/content/academy/lessons/*.md)
 * is Markdown with YAML frontmatter instead — per the Phase 1 brief's
 * content-architecture decision (§14), new long-form educational content
 * uses a Git-based Markdown pipeline rather than more typed TS, because a
 * non-engineer should eventually be able to hand Claude a single .md file
 * to publish a lesson.
 */

export type ContentStatus = "planned" | "draft" | "published" | "archived";

/** A learning track in the catalog. Was English-first by design (§15 of
 * the Phase 1 brief); the 2027 production-localization round added real
 * Vietnamese translations via the optional `vi` field below rather than
 * reworking this type — every existing English field stays the single
 * source of truth and the one used whenever `vi` is absent.
 */
export type CourseMeta = {
  /** Stable, URL-safe identifier. Doubles as the /academy/[course] slug. */
  slug: string;
  /** Sort position within its category. */
  order: number;
  category:
    | "Finance Foundations"
    | "System Architecture"
    | "Artificial Intelligence"
    | "Governance & Consulting"
    | "Quality Engineering"
    // Added for the Golf Techniques Academy integration — a deliberate,
    // explicitly-scoped personal-interest/parallel track (per the
    // integration brief's own §2 instruction not to change the
    // portfolio's core professional positioning). Kept as its own
    // category rather than folded into an existing one so it's never
    // confused with a professional competency track in the category
    // filter or the "Related Competencies" mapping.
    | "Sports & Life Skills";
  title: string;
  description: string;
  /** One of the three tracks explicitly prioritized to start first. */
  prioritized?: boolean;
  /** Other course slugs that provide useful background for this track.
   * Optional and honest — only set where there's a genuine, obvious
   * sequential relationship between tracks, never fabricated to make the
   * curriculum look more structured than it is. */
  prerequisites?: string[];
  /** Short bullet list shown as the "planned curriculum" preview when the
   * course has no published lessons yet. Honest placeholders, not
   * fabricated lesson titles presented as already written. */
  plannedTopics: string[];
  /** Vietnamese translation of title/description/plannedTopics. These are
   * curriculum-preview strings, not real lesson content, so translating
   * them (even for courses with no published lessons yet) doesn't
   * fabricate anything — it's the same honest placeholder, in Vietnamese. */
  vi?: {
    title: string;
    description: string;
    plannedTopics: string[];
  };
  /** Japanese/Chinese catalog-level translation — added for the Golf
   * Techniques Academy course, whose integration brief explicitly asked
   * for a title in all 4 site locales. Optional and generic (any course
   * can use it going forward); every pre-existing course simply omits it
   * and keeps falling back to the English `title`/`description` for
   * ja/zh, exactly as before this field existed. */
  ja?: { title: string; description: string; plannedTopics: string[] };
  zh?: { title: string; description: string; plannedTopics: string[] };
};

export type LessonFrontmatter = {
  id: string;
  courseSlug: string;
  lessonNumber: number;
  slug: string;
  title: string;
  summary: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  estimatedMinutes: number;
  learningObjectives: string[];
  /** Legacy direct video link — prefer relatedMasterclassId (Phase 2) when
   * a Masterclass registry entry exists for this lesson's video, so the
   * video's metadata (title, duration, thumbnail) has one source of truth
   * instead of being duplicated between the lesson and the registry. Keep
   * this field for a lesson whose video has no corresponding Masterclass
   * entry, or hasn't been migrated yet. */
  youtubeVideoId?: string;
  /** Phase 2 — id of a MasterclassEntry (src/content/masterclasses) whose
   * video and metadata this lesson embeds. Takes priority over
   * youtubeVideoId when both are set. Must reference a real, published
   * masterclass entry — validated by validate-content.mjs. */
  relatedMasterclassId?: string;
  /** Phase 2 — other lesson ids a learner might want to read next, distinct
   * from prevLesson/nextLesson (which are same-course sequential
   * navigation). Optional, cross-course allowed. */
  relatedLessonIds?: string[];
  status: ContentStatus;
  locale: "en" | "vi" | "ja" | "zh";
  /** Locales this lesson has a complete translation for today. English-only
   * until a translation is actually added — never asserted in advance. */
  translationsAvailable: ("en" | "vi" | "ja" | "zh")[];
  publishedDate?: string;
  updatedDate?: string;
  relatedCompetencies?: string[];
  relatedProjects?: string[];
};

/** A complete Vietnamese translation of a lesson's reader-facing text.
 * Loaded from an optional companion `<lesson-file>.vi.md` sitting next to
 * the English source (src/lib/academy.ts). Fields not overridden in the
 * companion file's frontmatter fall back to the English original's value
 * at load time (so a translator only has to restate what actually
 * changes), but by the time this type is populated every field is final. */
export type LessonTranslation = {
  title: string;
  summary: string;
  learningObjectives: string[];
  /** Rendered HTML body of the Vietnamese companion file. */
  html: string;
};

export type Lesson = LessonFrontmatter & {
  /** Rendered HTML body (from Markdown via `marked`). */
  html: string;
  /** Present only once a real, reviewed Vietnamese translation exists —
   * never fabricated or auto-generated as a placeholder. */
  vi?: LessonTranslation;
};

export type CourseWithStats = CourseMeta & {
  status: ContentStatus;
  publishedLessonCount: number;
  lessons: Lesson[];
};

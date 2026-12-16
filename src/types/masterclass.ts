/**
 * Phase 2 content architecture for the Masterclass registry — the single
 * source of truth for verified YouTube video metadata, shared by the
 * Masterclass Library (/masterclasses, video discovery) and the Financial
 * AI Academy (structured learning, which may reference a masterclass from
 * a lesson instead of duplicating video metadata — see
 * ACADEMY_CONTENT_AUTHORING_GUIDE.md).
 *
 * Mirrors the existing Academy content split: a typed TypeScript catalog
 * (src/content/masterclasses/series.ts) for the small set of named series,
 * and a typed TypeScript registry (src/content/masterclasses/entries.ts)
 * for individual video entries. Entries are plain structured metadata, not
 * long-form Markdown content — the actual teaching content lives in the
 * YouTube video itself (and, optionally, in a separate Academy lesson that
 * references this entry).
 */

export type MasterclassStatus = "planned" | "draft" | "published" | "archived";

export type MasterclassSeries = {
  /** Stable, URL-safe identifier. */
  id: string;
  title: string;
  description: string;
  /** Sort position in the Masterclass Library's series filter. */
  order: number;
};

export type MasterclassEntry = {
  /** Stable, unique identifier across ALL entries — never reuse, even if a
   * video is later archived. Convention: `<seriesId>-<3-digit number>`,
   * e.g. "ai-solution-architecture-001". */
  id: string;
  /** Must match a MasterclassSeries.id in series.ts. */
  seriesId: string;
  /** Number within its series — independent from Academy lessonNumber. */
  masterclassNumber: number;
  /** URL-safe, unique within its series. */
  slug: string;
  title: string;
  summary: string;
  /** The YouTube video ID (the part after `v=`). Required and must be a
   * real, verified video for "published" status — never fabricated. May
   * be empty only while status is "planned" (no video exists yet). */
  youtubeVideoId: string;
  /** ISO date ("YYYY-MM-DD"). Required once status is "published". */
  publishedAt?: string;
  /** Optional — only set once actually known (from the real video). */
  durationSeconds?: number;
  language: "en" | "vi" | "ja" | "zh";
  /** Optional override. Defaults to the YouTube-hosted thumbnail derived
   * from youtubeVideoId (https://i.ytimg.com/vi/<id>/hqdefault.jpg). */
  thumbnail?: string;
  /** Optional — a course slug from src/content/academy/courses.ts. */
  relatedCourseId?: string;
  /** Optional — a lesson id from src/content/academy/lessons/*.md. */
  relatedLessonId?: string;
  relatedCompetencies?: string[];
  tags: string[];
  status: MasterclassStatus;
};

export type MasterclassSeriesWithStats = MasterclassSeries & {
  publishedCount: number;
  entries: MasterclassEntry[];
};

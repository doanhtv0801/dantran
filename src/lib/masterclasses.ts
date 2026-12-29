import fs from "node:fs";
import path from "node:path";
import { MASTERCLASS_SERIES, getSeriesById } from "@/content/masterclasses/series";
import { MASTERCLASS_ENTRIES } from "@/content/masterclasses/entries";
import { LEARNING_ROADMAP } from "@/content/masterclasses/roadmap";
import type {
  LearningRoadmapTopic,
  MasterclassEntry,
  MasterclassSeriesWithStats,
  MasterclassStatus,
} from "@/types/masterclass";
import { getCourseBySlug } from "@/content/academy/courses";
import { loadAllLessons, getPublishedLessons } from "@/lib/academy";

// This module is only ever imported from Server Components / scripts (see
// its call sites), never from a "use client" file, so node:fs/path are
// always safe here — never import this module from a client component.
const OWNER_THUMBNAILS_DIR = path.join(process.cwd(), "public/images/masterclasses");

/**
 * The public URL path for an owner-provided local thumbnail for this
 * entry id (e.g. "/images/masterclasses/ai-solution-architecture-001.webp"),
 * ONLY when that exact file actually exists on disk — never a fabricated
 * path to a file that doesn't exist (brief: "Only register local paths
 * when the actual owner-provided files exist. Do not ... create broken
 * references to nonexistent files."). Checked by filename convention
 * (`<entry.id>.webp`) so dropping in a correctly-named file is all a real
 * owner asset needs; no registry edit required.
 */
function getOwnerThumbnailPath(entryId: string): string | undefined {
  const filename = `${entryId}.webp`;
  try {
    if (fs.existsSync(path.join(OWNER_THUMBNAILS_DIR, filename))) {
      return `/images/masterclasses/${filename}`;
    }
  } catch {
    // Filesystem access failing for any reason (permissions, an unusual
    // runtime) fails safe to "no owner thumbnail" rather than throwing —
    // this is a nice-to-have enhancement, not a page-breaking dependency.
  }
  return undefined;
}

export type MasterclassValidationIssue = { entryId: string; message: string };

const VALID_STATUSES: MasterclassStatus[] = ["planned", "draft", "published", "archived"];
const VALID_LOCALES = ["en", "vi", "ja", "zh"];

/**
 * Validates the Masterclass registry: duplicate ids, duplicate (seriesId,
 * slug) pairs, duplicate youtubeVideoId (AC: "Do not create duplicate
 * video records"), unknown seriesId/relatedCourseId/relatedLessonId
 * references, and missing fields a "published" entry must have (a real
 * youtubeVideoId and publishedAt — never fabricated).
 */
export function validateMasterclassRegistry(): MasterclassValidationIssue[] {
  const issues: MasterclassValidationIssue[] = [];
  const seenIds = new Set<string>();
  const seenSlugsPerSeries = new Map<string, Set<string>>();
  const seenVideoIds = new Map<string, string>(); // videoId -> first entry id that used it
  const { lessons } = loadAllLessons();
  const lessonIds = new Set(lessons.map((l) => l.id));

  for (const entry of MASTERCLASS_ENTRIES) {
    if (seenIds.has(entry.id)) {
      issues.push({ entryId: entry.id, message: `Duplicate masterclass id "${entry.id}"` });
    }
    seenIds.add(entry.id);

    if (!getSeriesById(entry.seriesId)) {
      issues.push({ entryId: entry.id, message: `Unknown seriesId "${entry.seriesId}" — not in series.ts` });
    }

    const slugSet = seenSlugsPerSeries.get(entry.seriesId) ?? new Set<string>();
    if (slugSet.has(entry.slug)) {
      issues.push({ entryId: entry.id, message: `Duplicate slug "${entry.slug}" within series "${entry.seriesId}"` });
    }
    slugSet.add(entry.slug);
    seenSlugsPerSeries.set(entry.seriesId, slugSet);

    if (!VALID_STATUSES.includes(entry.status)) {
      issues.push({ entryId: entry.id, message: `Invalid status "${entry.status}"` });
    }
    if (!VALID_LOCALES.includes(entry.language)) {
      issues.push({ entryId: entry.id, message: `Invalid language "${entry.language}"` });
    }

    if (entry.status === "published") {
      if (!entry.youtubeVideoId) {
        issues.push({ entryId: entry.id, message: `"published" entry is missing a youtubeVideoId` });
      }
      if (!entry.publishedAt) {
        issues.push({ entryId: entry.id, message: `"published" entry is missing publishedAt` });
      }
    }

    if (entry.youtubeVideoId) {
      const existing = seenVideoIds.get(entry.youtubeVideoId);
      if (existing) {
        issues.push({
          entryId: entry.id,
          message: `Duplicate youtubeVideoId "${entry.youtubeVideoId}" (already used by "${existing}")`,
        });
      } else {
        seenVideoIds.set(entry.youtubeVideoId, entry.id);
      }
    }

    if (entry.relatedCourseId && !getCourseBySlug(entry.relatedCourseId)) {
      issues.push({
        entryId: entry.id,
        message: `Unknown relatedCourseId "${entry.relatedCourseId}" — not in the course catalog`,
      });
    }

    if (entry.relatedLessonId && !lessonIds.has(entry.relatedLessonId)) {
      issues.push({
        entryId: entry.id,
        message: `Unknown relatedLessonId "${entry.relatedLessonId}" — no lesson file with that id`,
      });
    }
  }

  return issues;
}

/** Published entries only — what every public-facing page is allowed to
 * show (AC-007: published and draft content stay correctly separated).
 *
 * `thumbnail` is left as a genuine override ONLY — either an explicit
 * manual value in entries.ts, or a real, detected owner-provided asset
 * (getOwnerThumbnailPath) — and otherwise left undefined. It is
 * deliberately NOT backfilled with the mechanical YouTube-derived default
 * URL here: the UI's own thumbnail fallback chain
 * (useThumbnailFallback, shared by MasterclassThumbnail and the Academy
 * video poster) computes that default itself and needs to tell "a real
 * override exists" apart from "no override, use the YouTube thumbnail" —
 * collapsing both into the same populated field would hide that
 * distinction. */
export function getPublishedMasterclasses(): MasterclassEntry[] {
  return MASTERCLASS_ENTRIES.filter((e) => e.status === "published").map((e) => ({
    ...e,
    thumbnail: e.thumbnail ?? getOwnerThumbnailPath(e.id),
  }));
}

export function getMasterclassById(id: string): MasterclassEntry | undefined {
  return getPublishedMasterclasses().find((e) => e.id === id);
}

/** Finds a published masterclass entry by its YouTube video id — used to
 * check whether the homepage's RSS-sourced "latest video" (src/lib/youtube.ts)
 * also exists as a curated registry entry, so the two dual sources (brief
 * §11) are reconciled into one enriched card instead of ever being shown
 * as two disconnected, duplicate-looking items for the same video. */
export function getMasterclassByVideoId(videoId: string): MasterclassEntry | undefined {
  return getPublishedMasterclasses().find((e) => e.youtubeVideoId === videoId);
}

export function getMasterclassBySlug(seriesId: string, slug: string): MasterclassEntry | undefined {
  return getPublishedMasterclasses().find((e) => e.seriesId === seriesId && e.slug === slug);
}

/** Every series with its published entries attached and sorted, for the
 * Masterclass Library's series filter — computed live, same pattern as
 * getAllCoursesWithStats() in src/lib/academy.ts. */
export function getAllSeriesWithStats(): MasterclassSeriesWithStats[] {
  const published = getPublishedMasterclasses();
  return MASTERCLASS_SERIES.map((series) => {
    const entries = published
      .filter((e) => e.seriesId === series.id)
      .sort((a, b) => a.masterclassNumber - b.masterclassNumber);
    return { ...series, publishedCount: entries.length, entries };
  }).sort((a, b) => a.order - b.order);
}

/** Latest N published masterclasses, most recent first — for the
 * homepage "Latest Masterclasses" section and the library's default sort.
 * Entries without a publishedAt (shouldn't happen for "published" status,
 * but defends against bad data) sort last. */
export function getLatestMasterclasses(limit?: number): MasterclassEntry[] {
  const sorted = [...getPublishedMasterclasses()].sort((a, b) =>
    (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "")
  );
  return limit ? sorted.slice(0, limit) : sorted;
}

/** The single most-recently-published masterclass, for the Library's
 * "Featured Masterclass" section — never an empty placeholder (brief
 * §7-B: "Do not render an empty placeholder or fabricated video"). The
 * section itself is simply omitted by the UI when this returns
 * undefined. */
export function getFeaturedMasterclass(): MasterclassEntry | undefined {
  return getLatestMasterclasses(1)[0];
}

export type RoadmapTopicWithStatus = LearningRoadmapTopic & {
  /** The real, published MasterclassEntry that already covers this exact
   * curriculum slot, if any — found by matching the real entry's
   * masterclassNumber to the topic's position within the same series.
   * A real video whose own number doesn't line up with any topic
   * position (see roadmap.ts's doc comment) simply isn't matched to one
   * here; it still appears in the series' own published entries list,
   * just not flagged against a specific roadmap row. */
  publishedEntry?: MasterclassEntry;
  /** The real, published Academy lesson that already covers this exact
   * curriculum slot, if any — resolved from the topic's relatedLessonId
   * ONLY when that lesson is genuinely published (a draft lesson id never
   * resolves here, so the roadmap never claims a draft is available). A
   * three-way distinction follows for the UI: a video (publishedEntry)
   * available, a written lesson (this field) available with no video yet,
   * or still planned — never collapsed into a single "available" bit. */
  relatedLesson?: { courseSlug: string; slug: string; title: string; vi?: string };
};

/** Each series' Learning Roadmap, with every topic cross-referenced
 * against the real, published registry (for a video) and the real,
 * published lesson catalog (for written content) so the UI can show
 * three distinct states — video available, lesson available, still
 * planned — never labeling a planned topic as available, and never
 * mislabeling a topic that already has real written content as plain
 * "Planned" (brief §9 / §10). */
export function getLearningRoadmapWithStatus(seriesId: string): RoadmapTopicWithStatus[] {
  const roadmap = LEARNING_ROADMAP.find((s) => s.seriesId === seriesId);
  if (!roadmap) return [];
  const published = getPublishedMasterclasses().filter((e) => e.seriesId === seriesId);
  const publishedLessons = getPublishedLessons();
  return roadmap.topics.map((topic) => {
    const lesson = topic.relatedLessonId
      ? publishedLessons.find((l) => l.id === topic.relatedLessonId)
      : undefined;
    return {
      ...topic,
      // Deliberately matched on roadmapTopicPosition, never
      // masterclassNumber — see that field's doc comment in
      // src/types/masterclass.ts for a real case where the two diverge.
      publishedEntry: published.find((e) => e.roadmapTopicPosition === topic.position),
      relatedLesson: lesson
        ? { courseSlug: lesson.courseSlug, slug: lesson.slug, title: lesson.title, vi: lesson.vi?.title }
        : undefined,
    };
  });
}

export type MasterclassFilter = {
  query?: string;
  seriesId?: string;
  courseId?: string;
};

/** Search by title/summary/tags and filter by series or related course —
 * powers the Masterclass Library's client-side search+filter UI. Runs
 * entirely over already-published entries. */
export function searchMasterclasses(filter: MasterclassFilter, entries: MasterclassEntry[]): MasterclassEntry[] {
  const q = filter.query?.trim().toLowerCase();
  return entries.filter((e) => {
    if (filter.seriesId && e.seriesId !== filter.seriesId) return false;
    if (filter.courseId && e.relatedCourseId !== filter.courseId) return false;
    if (q) {
      const haystack = `${e.title} ${e.summary} ${e.tags.join(" ")}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

import { MasterclassEntry } from "@/types/masterclass";

/**
 * The Masterclass registry — one entry per verified YouTube video.
 *
 * IMPORT TEMPLATE (Phase 2 brief §5 fallback — YouTube channel data could
 * not be retrieved automatically in this phase: the public RSS feed is
 * disallowed for automated fetching, and the channel's /videos and
 * /playlists pages render their listings client-side). Add a new verified
 * video by copying the shape below. NEVER invent a youtubeVideoId,
 * publishedAt date, or title — every field must come from the real video.
 *
 * {
 *   id: "<seriesId>-<3-digit number>",       // e.g. "system-design-001"
 *   seriesId: "system-design",                // must match series.ts
 *   masterclassNumber: 1,
 *   slug: "screen-design-fundamentals",        // URL-safe, unique in series
 *   title: "Exact title from YouTube",
 *   summary: "One- to two-sentence summary for the library card.",
 *   youtubeVideoId: "REPLACE_WITH_REAL_ID",     // the part after v= in the URL
 *   publishedAt: "2026-01-01",                  // real upload date, ISO format
 *   durationSeconds: 900,                       // optional, only if known
 *   language: "en",
 *   relatedCourseId: "system-design",           // optional — a courses.ts slug
 *   relatedLessonId: undefined,                 // optional — a lesson id
 *   relatedCompetencies: ["System & Solution Architecture"],
 *   tags: ["system-design", "screen-design"],
 *   status: "published",                        // only once the video is real and public
 * },
 *
 * Run `npm run validate:content` after adding entries — it checks for
 * duplicate ids/slugs/video IDs, unknown series/course/lesson references,
 * and missing required fields for "published" status.
 */
export const MASTERCLASS_ENTRIES: MasterclassEntry[] = [];

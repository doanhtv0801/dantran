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
 * IDENTITY — two different id formats are used here and are easy to
 * confuse (a Phase 2.1 content review flagged this ambiguity):
 *   - A `MasterclassEntry.id` (this file) follows the series/3-digit
 *     convention, e.g. "ai-solution-architecture-001".
 *   - A `relatedLessonId` must be an Academy LESSON's `id` field (from
 *     that lesson's own frontmatter in src/content/academy/lessons/*.md),
 *     e.g. "ai-solution-architecture-01" — NOT the lesson's filename
 *     (filenames like "ai-solution-architecture-01-fundamentals.md" are
 *     just human-readable file names and are never a valid id anywhere in
 *     this content model). Always copy the id from the frontmatter `id:`
 *     field itself, never derive one from a filename.
 *
 * "Unverified" is not the same thing as "unpublished." A video can
 * already be live and public on the actual YouTube channel while still
 * being "unverified" from this registry's point of view — meaning nobody
 * has yet confirmed its real video ID, title, and publish date and
 * entered them here. Until that happens, no entry should exist for it (an
 * absent entry, not a fabricated placeholder one). Once added with real,
 * confirmed data, `status: "published"` reflects that it's both real and
 * live; `status: "planned"` or `"draft"` reflect earlier states (announced
 * but not recorded, or recorded but not yet public) — none of these
 * statuses should ever be set from a guess.
 *
 * EXTRACTING THE VIDEO ID (`youtubeVideoId`) — a real YouTube URL can
 * take several shapes; the id is never the whole URL, only the part
 * identified below:
 *   - Ordinary watch URL:
 *     https://www.youtube.com/watch?v=dQw4w9WgXcQ[&...]
 *     → id is the `v` query parameter: "dQw4w9WgXcQ"
 *     (ignore any other query params, e.g. `&t=30s`, `&list=...`)
 *   - Short link: https://youtu.be/dQw4w9WgXcQ[?t=30]
 *     → id is the path segment right after the domain: "dQw4w9WgXcQ"
 *   - Shorts URL: https://www.youtube.com/shorts/dQw4w9WgXcQ
 *     → id is the path segment right after "/shorts/": "dQw4w9WgXcQ"
 *   In every shape the id itself is an 11-character alphanumeric token
 *   (may include `-`/`_`); copy exactly that token, never the surrounding
 *   URL, and never truncate or re-type it by hand where copy/paste from
 *   the actual video page is possible.
 *
 * CONFIRMING `publishedAt` AND `language` — both must come from the real
 * video, not be assumed or defaulted:
 *   - `publishedAt`: read the actual upload/publish date shown on the
 *     video's own YouTube page (not the date someone mentioned it, not
 *     today's date, not the date this entry was added here), converted
 *     to ISO `"YYYY-MM-DD"`. Required once `status` is `"published"`.
 *   - `language`: the video's actual spoken/primary language, confirmed
 *     by watching or by YouTube's own language metadata for that upload —
 *     not inferred from the channel's usual language or the lesson it
 *     will be linked to. Must be one of the four values this registry's
 *     type supports: `"en" | "vi" | "ja" | "zh"`; a video in any other
 *     language has no valid value here and should not be entered until
 *     that's resolved (do not force it into the nearest supported code).
 *
 * {
 *   id: "<seriesId>-<3-digit number>",       // e.g. "ai-solution-architecture-001"
 *   seriesId: "ai-solution-architecture",     // must match series.ts
 *   masterclassNumber: 1,
 *   slug: "ai-solution-architecture-fundamentals", // URL-safe, unique in series
 *   title: "Exact title from YouTube",
 *   summary: "One- to two-sentence summary for the library card.",
 *   youtubeVideoId: "REPLACE_WITH_REAL_ID",     // the part after v= in the URL
 *   publishedAt: "2026-01-01",                  // real upload date, ISO format
 *   durationSeconds: 900,                       // optional, only if known
 *   language: "en",
 *   relatedCourseId: "ai-solution-architecture", // optional — a courses.ts slug
 *   relatedLessonId: "ai-solution-architecture-01", // optional — a LESSON id (frontmatter `id`, not a filename)
 *   relatedCompetencies: ["System & Solution Architecture"],
 *   tags: ["ai-solution-architecture", "fundamentals"],
 *   status: "published",                        // only once the video is real and public
 * },
 *
 * Run `npm run validate:content` after adding entries — it checks for
 * duplicate ids/slugs/video IDs, unknown series/course/lesson references,
 * and missing required fields for "published" status.
 */
export const MASTERCLASS_ENTRIES: MasterclassEntry[] = [];

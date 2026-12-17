import { MasterclassEntry } from "@/types/masterclass";

/**
 * The Masterclass registry — one entry per verified YouTube video.
 *
 * VERIFICATION UPDATE (Masterclass Library Content Integration phase,
 * 2026-12-17): the 5 entries below were verified directly against the
 * live, public @brse_master channel using real browser automation (not
 * the automated text-fetch tool, which this project has repeatedly
 * confirmed cannot read youtube.com at all — both the RSS feed, which
 * robots.txt disallows, and watch pages, which the fetch tool refuses
 * site-wide). For each entry, the title, video ID, duration, and series/
 * masterclass-number labeling were read directly off the channel's
 * videos listing and each video's own watch page (title, on-screen
 * thumbnail text, and description, which each explicitly states its own
 * "<SERIES> MASTERCLASS <NNN> — <TOPIC>" labeling). YouTube Studio was
 * not accessed, per the brief's explicit restriction.
 *
 * ONE HONEST LIMITATION: exact publish dates below are resolved from
 * YouTube's own displayed relative-time labels ("2 days ago" etc.),
 * observed directly on the live page at research time (2026-12-17 UTC) —
 * not from an exact timestamp, since neither the text-fetch tool nor the
 * rendered page exposes one (YouTube does not show an absolute date for
 * recent uploads in its current UI, and the underlying page metadata
 * that normally would is inside the parts of the page the fetch tool is
 * blocked from reading). Each date below is therefore accurate to within
 * about a day, not independently confirmed to the exact calendar day.
 * Please correct any of these from YouTube Studio if a different exact
 * date applies — flagged in the integration report as well.
 *
 * IMPORT TEMPLATE (fallback for any future video this registry doesn't
 * yet cover). Add a new verified video by copying the shape below. NEVER
 * invent a youtubeVideoId, publishedAt date, or title — every field must
 * come from the real video.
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
export const MASTERCLASS_ENTRIES: MasterclassEntry[] = [
  {
    id: "ai-solution-architecture-001",
    seriesId: "ai-solution-architecture",
    masterclassNumber: 1,
    slug: "ai-solution-architecture-fundamentals-60s",
    title: "What Is AI Solution Architecture? Explained in 60 Seconds | AI Architecture Masterclass 001",
    summary: "A 60-second introduction to AI Solution Architecture — why an AI model by itself is not a complete AI solution.",
    youtubeVideoId: "85MGkrtkbz0",
    publishedAt: "2026-12-15",
    durationSeconds: 51,
    language: "en",
    relatedCourseId: "ai-solution-architecture",
    relatedLessonId: "ai-solution-architecture-01",
    relatedCompetencies: ["System & Solution Architecture"],
    tags: ["ai-solution-architecture", "fundamentals", "shorts"],
    status: "published",
    roadmapTopicPosition: 1,
  },
  {
    id: "ai-solution-architecture-002",
    seriesId: "ai-solution-architecture",
    masterclassNumber: 2,
    slug: "rag-architecture-explained-60s",
    title: "RAG Architecture Explained in 60 Seconds | How RAG Works in Banking",
    summary: "A 60-second walkthrough of how Retrieval-Augmented Generation lets an AI model answer questions using knowledge it was never trained on.",
    youtubeVideoId: "0EG9W0kIZuk",
    publishedAt: "2026-12-16",
    durationSeconds: 61,
    language: "en",
    relatedCourseId: "ai-solution-architecture",
    relatedLessonId: "ai-solution-architecture-02",
    relatedCompetencies: ["System & Solution Architecture"],
    tags: ["ai-solution-architecture", "rag", "banking", "shorts"],
    status: "published",
    roadmapTopicPosition: 2,
  },
  {
    id: "system-design-001",
    seriesId: "system-design",
    masterclassNumber: 1,
    slug: "system-design-fundamentals-60s",
    title: "SYSTEM DESIGN FUNDAMENTALS | Hiểu thiết kế hệ thống trong 60 giây",
    summary: "A 60-second introduction to why software projects need multiple kinds of design documentation, and what system design actually covers.",
    youtubeVideoId: "0P9uRpEquy4",
    publishedAt: "2026-12-13",
    durationSeconds: 61,
    language: "vi",
    relatedCourseId: "system-design",
    tags: ["system-design", "fundamentals", "shorts"],
    status: "published",
    roadmapTopicPosition: 1,
  },
  {
    id: "financial-ai-001",
    seriesId: "financial-ai",
    masterclassNumber: 1,
    slug: "ai-agent-fundamentals-60s",
    title: "FINANCIAL AI MASTERCLASS 001 | AI Agent là gì? – Tương lai của AI trong ngành ngân hàng",
    summary: "A 60-second introduction to what an AI agent is, and why it matters for digital transformation in banking and finance.",
    youtubeVideoId: "rQ4NxDRRuFg",
    publishedAt: "2026-12-12",
    durationSeconds: 61,
    language: "vi",
    relatedCourseId: "ai-agent-architecture",
    tags: ["financial-ai", "ai-agent", "banking", "shorts"],
    status: "published",
  },
  {
    id: "financial-ai-002",
    seriesId: "financial-ai",
    masterclassNumber: 2,
    slug: "generative-ai-fundamentals-60s",
    title: "FINANCIAL AI MASTERCLASS 002 | Generative AI là gì? Hiểu AI tạo sinh chỉ trong 60 giây!",
    summary: "A 60-second explanation of how generative AI learns from data and creates new content.",
    youtubeVideoId: "KqEYj43C5wE",
    publishedAt: "2026-12-12",
    durationSeconds: 61,
    language: "vi",
    relatedCourseId: "financial-ai-fundamentals",
    tags: ["financial-ai", "generative-ai", "shorts"],
    status: "published",
    roadmapTopicPosition: 2,
  },
];

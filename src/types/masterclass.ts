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
  /** A deliberately chosen Academy course (src/content/academy/courses.ts
   * slug) this series points learners to — set once, by editorial
   * judgment, here on the series itself. NEVER derive a series' Academy
   * destination from whichever of its videos happens to have a
   * relatedCourseId first: a real bug this caused is that the "Financial
   * AI Masterclass" series' first published video (an "AI Agent" video)
   * happened to point at the ai-agent-architecture course, which would
   * have silently become the whole series' Academy link even though the
   * series is really about src/content/academy/courses.ts's
   * "financial-ai-fundamentals" course. */
  relatedCourseId?: string;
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
  /** Set ONLY when this real video has been deliberately confirmed to
   * cover the exact curriculum topic at this position in its series'
   * Learning Roadmap (src/content/masterclasses/roadmap.ts) — a manual,
   * reviewed judgment call, never derived automatically from
   * masterclassNumber. The two numbers often coincide but are NOT the
   * same thing: masterclassNumber is this creator's own real publish
   * sequence, while a roadmap position is this site's own proposed
   * curriculum slot. A real video can have masterclassNumber 1 while
   * covering a topic that isn't in the roadmap list at all (this
   * happened for real — see financial-ai-001 in entries.ts, whose
   * masterclassNumber is 1 but which has no roadmapTopicPosition,
   * because its actual topic, AI agents, isn't one of the Financial AI
   * series' 10 listed topics). Leave unset whenever that confirmation
   * hasn't genuinely been made — an incorrect guess here would mislabel
   * a still-planned topic as already available. */
  roadmapTopicPosition?: number;
  /** Whether `publishedAt` has been confirmed to the exact calendar date
   * from an authoritative source (e.g. YouTube Studio), as opposed to
   * estimated from YouTube's own rounded relative-time labels (see this
   * file's header comment in entries.ts on how today's 5 entries were
   * actually determined). Tracked per entry, not as one global flag, so
   * individual videos can become eligible for VideoObject structured
   * data's required uploadDate field (src/app/masterclasses/page.tsx) as
   * soon as each one is actually confirmed — never set true on a guess. */
  dateVerifiedExact?: boolean;
  /** Whether `language` has been confirmed as the video's actual spoken
   * language (e.g. by watching it, or from YouTube's own language
   * metadata), as opposed to inferred from the video's own description
   * text. `language` itself is still shown in the UI either way (a
   * disclosed best-effort value), but only a confirmed one should ever be
   * asserted as fact in a context implying certainty — never set true on
   * an inference alone. */
  languageVerifiedExact?: boolean;
};

export type MasterclassSeriesWithStats = MasterclassSeries & {
  publishedCount: number;
  entries: MasterclassEntry[];
};

/**
 * A single planned curriculum topic in a series' Learning Roadmap — not a
 * MasterclassEntry, deliberately. The Masterclass Library Content
 * Integration brief asks for 10 planned topics per priority series as a
 * curriculum preview ("these are curriculum topics, not verified published
 * videos"), the same way src/content/academy/courses.ts's plannedTopics
 * previews a course's future shape without pretending those lessons
 * already exist. Giving each of these a fake MasterclassEntry (a fake id,
 * slug, masterclassNumber, and an empty youtubeVideoId) would itself risk
 * looking like fabricated inventory — the type's own doc comment already
 * warns against exactly that. A roadmap topic becomes a real
 * MasterclassEntry only once an actual verified video exists for it.
 */
export type LearningRoadmapTopic = {
  /** The topic's position in this series' planned curriculum (1-indexed) — independent of any MasterclassEntry.masterclassNumber, since a real published video's actual number doesn't always land on the same topic this roadmap position describes (see the integration report for where that happened). */
  position: number;
  /** Topic title, exactly as written in the curriculum brief (English). */
  title: string;
  /** Vietnamese translation of `title`, added in the 2027 Vietnamese
   * localization round (reversing this file's earlier English-only
   * stance for this field, per that round's explicit scope decision —
   * see src/content/masterclasses/roadmap.ts). Optional and falls back to
   * `title` when absent; as of that round every topic in every priority
   * series has one. A professional, reviewed translation, never a
   * machine-fabricated placeholder. */
  vi?: string;
  /** Set ONLY when a genuine, reviewed Academy lesson (its frontmatter
   * `id`) already covers this exact curriculum topic, independent of
   * whether a Masterclass video exists for it yet. A real case this
   * matters for: "LLM Application Architecture" (AI Solution
   * Architecture, position 3) has a published written lesson
   * (ai-solution-architecture-03) even though no verified video for that
   * topic has been registered — labeling that topic plain "Planned"
   * would be misleading, since real learning content already exists.
   * Resolved against the live published-lesson list at render time
   * (getLearningRoadmapWithStatus), so a draft lesson here never shows as
   * available. */
  relatedLessonId?: string;
};

export type LearningRoadmapSeries = {
  seriesId: string;
  topics: LearningRoadmapTopic[];
};

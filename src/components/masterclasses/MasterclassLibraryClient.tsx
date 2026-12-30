"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { PageContainer, Breadcrumb, Eyebrow, SectionHeading, Card, Tag } from "@/components/ui";
import { MasterclassThumbnail } from "@/components/masterclasses/MasterclassThumbnail";
import type { MasterclassEntry, MasterclassSeriesWithStats } from "@/types/masterclass";
import type { RoadmapTopicWithStatus } from "@/lib/masterclasses";
import { SOCIAL_LINKS } from "@/lib/social";

export type MasterclassCourseOption = { slug: string; title: string };
export type MasterclassLessonLink = { courseSlug: string; slug: string; title: string };

const LANGUAGE_LABEL: Record<string, string> = { en: "English", vi: "Tiếng Việt", ja: "日本語", zh: "中文" };

/** The 3 priority series this page spotlights (brief §1/§8). Kept as a
 * single constant so the Series, Browse-filter, and Roadmap sections can
 * never silently drift out of sync with each other. */
const PRIORITY_SERIES_ORDER = ["system-design", "financial-ai", "ai-solution-architecture"];

/** "Latest Masterclasses" repeats the same cards already shown in Featured
 * and Browse All — harmless once there's enough real content that "latest"
 * means something different from "everything", but actively redundant
 * (and page-length-inflating on mobile) at low volume (brief §7). Rather
 * than hardcode "today there are exactly 5, so hide it", this is a
 * threshold the section re-appears past automatically as the registry
 * grows — picked so the section only shows once it can offer a genuinely
 * different, shorter view than Browse All's own default (unfiltered) list. */
const LATEST_SECTION_MIN_ENTRIES = 9;

function formatDuration(seconds?: number): string | null {
  if (!seconds || seconds <= 0) return null;
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

function MasterclassCard({
  entry,
  seriesTitle,
  lessonLink,
  watchLabel,
  readLessonLabel,
  anchorId,
}: {
  entry: MasterclassEntry;
  seriesTitle: string;
  lessonLink?: MasterclassLessonLink;
  watchLabel: string;
  readLessonLabel: string;
  /** Only set this in ONE section per page render (Browse All, the
   * canonical full list) — the same entry can appear in more than one
   * section (e.g. once Latest Masterclasses re-appears past
   * LATEST_SECTION_MIN_ENTRIES), and a duplicate DOM id is invalid HTML. */
  anchorId?: string;
}) {
  const duration = formatDuration(entry.durationSeconds);
  return (
    <Card id={anchorId} className="flex flex-col gap-3 scroll-mt-28">
      <div className="aspect-video w-full overflow-hidden rounded-xl bg-background border border-border">
        <MasterclassThumbnail
          thumbnail={entry.thumbnail}
          youtubeVideoId={entry.youtubeVideoId}
          alt=""
        />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Tag>{seriesTitle}</Tag>
        {duration && <Tag>{duration}</Tag>}
        {LANGUAGE_LABEL[entry.language] && <Tag>{LANGUAGE_LABEL[entry.language]}</Tag>}
      </div>
      <h3 className="font-display text-lg font-semibold leading-snug break-words">{entry.title}</h3>
      <p className="text-sm text-foreground/70 flex-1">{entry.summary}</p>
      <div className="flex flex-wrap gap-3 pt-1 text-sm font-semibold">
        <a
          href={`https://www.youtube.com/watch?v=${entry.youtubeVideoId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand hover:underline"
        >
          {watchLabel} →
        </a>
        {lessonLink && (
          <Link
            href={`/academy/${lessonLink.courseSlug}/${lessonLink.slug}`}
            className="text-foreground/70 hover:text-brand hover:underline"
          >
            {readLessonLabel} →
          </Link>
        )}
      </div>
    </Card>
  );
}

export default function MasterclassLibraryClient({
  series,
  entries,
  featured,
  roadmaps,
  courseOptions,
  lessonLinks,
}: {
  series: MasterclassSeriesWithStats[];
  entries: MasterclassEntry[];
  featured?: MasterclassEntry;
  roadmaps: Record<string, RoadmapTopicWithStatus[]>;
  courseOptions: MasterclassCourseOption[];
  lessonLinks: Record<string, MasterclassLessonLink>;
}) {
  const { t, locale } = useLanguage();
  const { masterclasses: mc } = t;
  const [query, setQuery] = useState("");
  const [seriesId, setSeriesId] = useState<string>("all");
  const [courseId, setCourseId] = useState<string>("all");

  const prioritySeries = PRIORITY_SERIES_ORDER
    .map((id) => series.find((s) => s.id === id))
    .filter((s): s is MasterclassSeriesWithStats => Boolean(s));

  // Only series with at least one real published entry are offered as a
  // Browse filter — an empty filter option that always yields zero results
  // is confusing, not helpful (brief §8: "Only display video-browsing
  // filter options that have published entries").
  const filterableSeries = series.filter((s) => s.publishedCount > 0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((e) => {
      if (seriesId !== "all" && e.seriesId !== seriesId) return false;
      if (courseId !== "all" && e.relatedCourseId !== courseId) return false;
      if (q) {
        const haystack = `${e.title} ${e.summary} ${e.tags.join(" ")}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [entries, query, seriesId, courseId]);

  function lessonLinkFor(entry: MasterclassEntry) {
    return entry.relatedLessonId ? lessonLinks[entry.relatedLessonId] : undefined;
  }
  function seriesTitleFor(entry: MasterclassEntry) {
    return series.find((s) => s.id === entry.seriesId)?.title ?? entry.seriesId;
  }

  // "View Learning Roadmap" both narrows Browse All to that series (so the
  // two stay consistent) AND actually scrolls to that series' roadmap card
  // — previously it only changed the filter and never moved the viewport
  // at all, which didn't match its own label (brief §8).
  function viewRoadmap(id: string) {
    setSeriesId(id);
    document.getElementById(`roadmap-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <PageContainer>
      <Breadcrumb items={[{ label: t.nav.home, href: "/" }, { label: t.nav.masterclasses }]} />

      {/* A. Hero */}
      <Eyebrow label={mc.label} text={mc.heading} />
      <SectionHeading className="mb-3">{mc.heading}</SectionHeading>
      <p className="max-w-2xl text-lg font-semibold text-foreground/90 mb-3">{mc.subtitle}</p>
      <p className="max-w-2xl text-base text-foreground/70 mb-8">{mc.intro}</p>
      <div className="flex flex-wrap gap-4 mb-14 text-sm font-semibold">
        <a
          href={SOCIAL_LINKS.youtube}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-brand text-white px-5 py-2.5 hover:opacity-90 transition-opacity"
        >
          {mc.visitChannelLabel} →
        </a>
        <Link
          href="/academy"
          className="rounded-full border border-border px-5 py-2.5 text-foreground/80 hover:border-brand hover:text-brand transition-colors"
        >
          {mc.exploreAcademyLabel} →
        </Link>
      </div>

      {/* B. Featured Masterclass — only when a real, verified video exists. */}
      {featured && (
        <section className="mb-14">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-brand mb-4">
            {mc.featuredLabel}
          </h2>
          <Card className="grid sm:grid-cols-2 gap-6 p-6 sm:p-8">
            <div className="aspect-video w-full overflow-hidden rounded-xl bg-background border border-border">
              <MasterclassThumbnail
                thumbnail={featured.thumbnail}
                youtubeVideoId={featured.youtubeVideoId}
                alt=""
              />
            </div>
            <div className="flex flex-col justify-center gap-3">
              <div className="flex flex-wrap gap-2">
                <Tag>{seriesTitleFor(featured)}</Tag>
                {formatDuration(featured.durationSeconds) && <Tag>{formatDuration(featured.durationSeconds)}</Tag>}
              </div>
              <h3 className="font-display text-2xl font-semibold leading-snug break-words">{featured.title}</h3>
              <p className="text-base text-foreground/70">{featured.summary}</p>
              <div className="flex flex-wrap gap-4 pt-1 text-sm font-semibold">
                <a
                  href={`https://www.youtube.com/watch?v=${featured.youtubeVideoId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand hover:underline"
                >
                  {mc.watchOnYouTubeLabel} →
                </a>
                {lessonLinkFor(featured) && (
                  <Link
                    href={`/academy/${lessonLinkFor(featured)!.courseSlug}/${lessonLinkFor(featured)!.slug}`}
                    className="text-foreground/70 hover:text-brand hover:underline"
                  >
                    {mc.readLessonLabel} →
                  </Link>
                )}
              </div>
            </div>
          </Card>
        </section>
      )}

      {/* C. Masterclass Series — the 3 priority series. Each series' Academy
          destination is a deliberate editorial choice (series.relatedCourseId
          in content), never derived from whichever of its videos happens to
          have a relatedCourseId first (brief §8 — a real bug this caused:
          Financial AI's own first published video pointed at a different
          course than the series itself is about). */}
      <section className="mb-14">
        <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-brand mb-4">
          {mc.seriesSectionLabel}
        </h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {prioritySeries.map((s) => (
            <Card key={s.id} className="flex flex-col gap-3">
              <h3 className="font-display text-lg font-semibold">{s.title}</h3>
              <p className="text-sm text-foreground/70 flex-1">{s.description}</p>
              <p className="text-sm font-semibold text-brand">
                {mc.publishedCountLabel.replace("{n}", String(s.publishedCount))}
              </p>
              <div className="flex flex-wrap gap-3 text-sm font-semibold pt-1">
                <button type="button" onClick={() => viewRoadmap(s.id)} className="text-brand hover:underline">
                  {mc.viewRoadmapLabel} →
                </button>
                {s.relatedCourseId && (
                  <Link
                    href={`/academy/${s.relatedCourseId}`}
                    className="text-foreground/70 hover:text-brand hover:underline"
                  >
                    {mc.exploreAcademyLabel} →
                  </Link>
                )}
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* D. Latest Masterclasses — hidden both when there's nothing verified
          yet, and (brief §7) while the registry is still small enough that
          this would just repeat the Featured card and most of Browse All on
          the same page load. See LATEST_SECTION_MIN_ENTRIES above. */}
      {entries.length >= LATEST_SECTION_MIN_ENTRIES && (
        <section className="mb-14">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-brand mb-4">
            {mc.latestSectionLabel}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {entries.slice(0, 3).map((entry) => (
              <MasterclassCard
                key={entry.id}
                entry={entry}
                seriesTitle={seriesTitleFor(entry)}
                lessonLink={lessonLinkFor(entry)}
                watchLabel={mc.watchOnYouTubeLabel}
                readLessonLabel={mc.readLessonLabel}
              />
            ))}
          </div>
        </section>
      )}

      {/* E. Browse All Masterclasses — search + series/track filters. */}
      <section className="mb-14">
        <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-brand mb-4">
          {mc.browseSectionLabel}
        </h2>

        {entries.length > 0 && (
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={mc.searchPlaceholder}
              aria-label={mc.searchPlaceholder}
              className="w-full sm:max-w-xs rounded-xl bg-white border border-border px-4 py-2.5 text-sm text-foreground placeholder-muted focus:outline-none focus:border-brand"
            />
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSeriesId("all")}
                aria-pressed={seriesId === "all"}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors ${
                  seriesId === "all" ? "bg-brand text-white border-brand" : "border-border text-foreground/70"
                }`}
              >
                {mc.allSeriesLabel}
              </button>
              {filterableSeries.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSeriesId(s.id)}
                  aria-pressed={seriesId === s.id}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors ${
                    seriesId === s.id ? "bg-brand text-white border-brand" : "border-border text-foreground/70"
                  }`}
                >
                  {s.title}
                </button>
              ))}
            </div>
          </div>
        )}

        {courseOptions.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            <button
              onClick={() => setCourseId("all")}
              aria-pressed={courseId === "all"}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors ${
                courseId === "all" ? "bg-brand text-white border-brand" : "border-border text-foreground/70"
              }`}
            >
              {mc.allTracksLabel}
            </button>
            {courseOptions.map((c) => (
              <button
                key={c.slug}
                onClick={() => setCourseId(c.slug)}
                aria-pressed={courseId === c.slug}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors ${
                  courseId === c.slug ? "bg-brand text-white border-brand" : "border-border text-foreground/70"
                }`}
              >
                {c.title}
              </button>
            ))}
          </div>
        )}

        {entries.length === 0 ? (
          <Card className="text-center py-14">
            <h3 className="font-display text-xl font-semibold mb-2">{mc.emptyStateTitle}</h3>
            <p className="text-sm text-foreground/60 max-w-md mx-auto mb-6">{mc.emptyStateBody}</p>
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm font-semibold">
              <Link href="/academy" className="text-brand hover:underline">
                {mc.exploreAcademyLabel} →
              </Link>
              <a
                href={SOCIAL_LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/70 hover:text-brand hover:underline"
              >
                {mc.visitChannelLabel} →
              </a>
            </div>
          </Card>
        ) : filtered.length === 0 ? (
          <p className="text-sm text-foreground/60">{mc.noResultsLabel}</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((entry) => (
              <MasterclassCard
                key={entry.id}
                entry={entry}
                seriesTitle={seriesTitleFor(entry)}
                lessonLink={lessonLinkFor(entry)}
                watchLabel={mc.watchOnYouTubeLabel}
                readLessonLabel={mc.readLessonLabel}
                anchorId={`masterclass-${entry.id}`}
              />
            ))}
          </div>
        )}
      </section>

      {/* F. Learning Roadmap — planned curriculum topics, shown separately
          from published videos, for the 3 priority series. Each topic is
          one of three distinct states, never collapsed into a single
          available/planned bit (brief §9): a real published video
          (links straight to that video), a real published written Academy
          lesson with no video yet (links to that lesson — e.g. "LLM
          Application Architecture" has a real lesson but no registered
          video), or still planned (no link). */}
      <section className="mb-14">
        <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-brand mb-4">
          {mc.roadmapSectionLabel}
        </h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {prioritySeries.map((s) => {
            const topics = roadmaps[s.id] ?? [];
            return (
              <Card key={s.id} id={`roadmap-${s.id}`} className="flex flex-col gap-3 scroll-mt-28">
                <h3 className="font-display text-base font-semibold">{s.title}</h3>
                <ul className="flex flex-col gap-2 text-sm">
                  {topics.map((topic) => {
                    const state = topic.publishedEntry ? "video" : topic.relatedLesson ? "lesson" : "planned";
                    const label =
                      state === "video"
                        ? mc.roadmapAvailableLabel
                        : state === "lesson"
                          ? mc.roadmapLessonAvailableLabel
                          : mc.roadmapPlannedLabel;
                    const rowClass = state === "planned" ? "text-foreground/60" : "text-foreground";
                    const badgeClass = state === "planned" ? "text-foreground/40" : "text-brand";
                    const displayTitle =
                      locale === "vi"
                        ? (state === "lesson" ? topic.relatedLesson?.vi : undefined) ?? topic.vi ?? topic.title
                        : topic.title;
                    const title = (
                      <span className={rowClass}>
                        {topic.position}. {displayTitle}
                      </span>
                    );
                    return (
                      <li key={topic.position} className="flex items-center justify-between gap-2">
                        {state === "video" ? (
                          <a
                            href={`https://www.youtube.com/watch?v=${topic.publishedEntry!.youtubeVideoId}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-brand hover:underline"
                            aria-label={`${mc.watchVideoLabel}: ${displayTitle}`}
                          >
                            {title}
                          </a>
                        ) : state === "lesson" ? (
                          <Link
                            href={`/academy/${topic.relatedLesson!.courseSlug}/${topic.relatedLesson!.slug}`}
                            className="hover:text-brand hover:underline"
                          >
                            {title}
                          </Link>
                        ) : (
                          title
                        )}
                        <span className={`text-xs font-semibold shrink-0 ${badgeClass}`}>{label}</span>
                      </li>
                    );
                  })}
                </ul>
              </Card>
            );
          })}
        </div>
      </section>

      {/* G. Continue Learning + H. YouTube Channel */}
      <div className="grid sm:grid-cols-2 gap-6 mb-4">
        <Card className="flex flex-col gap-3">
          <h2 className="font-display text-lg font-semibold">{mc.continueLearningLabel}</h2>
          <p className="text-sm text-foreground/70 flex-1">{mc.continueLearningBody}</p>
          <Link href="/academy" className="text-sm font-semibold text-brand hover:underline w-fit">
            {mc.exploreAcademyLabel} →
          </Link>
        </Card>
        <Card className="flex flex-col gap-3">
          <h2 className="font-display text-lg font-semibold">{mc.youtubeSectionLabel}</h2>
          <p className="text-sm text-foreground/70 flex-1">{mc.youtubeSectionBody}</p>
          <a
            href={SOCIAL_LINKS.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-brand hover:underline w-fit"
          >
            {mc.visitChannelLabel} →
          </a>
        </Card>
      </div>
    </PageContainer>
  );
}

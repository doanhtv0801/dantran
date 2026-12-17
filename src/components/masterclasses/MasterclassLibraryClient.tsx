"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { PageContainer, Breadcrumb, Eyebrow, SectionHeading, Card, Tag } from "@/components/ui";
import type { MasterclassEntry, MasterclassSeriesWithStats } from "@/types/masterclass";
import type { RoadmapTopicWithStatus } from "@/lib/masterclasses";
import { SOCIAL_LINKS } from "@/lib/social";

export type MasterclassCourseOption = { slug: string; title: string };
export type MasterclassLessonLink = { courseSlug: string; slug: string; title: string };

const LANGUAGE_LABEL: Record<string, string> = { en: "English", vi: "Tiếng Việt", ja: "日本語", zh: "中文" };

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
}: {
  entry: MasterclassEntry;
  seriesTitle: string;
  lessonLink?: MasterclassLessonLink;
  watchLabel: string;
  readLessonLabel: string;
}) {
  const duration = formatDuration(entry.durationSeconds);
  return (
    <Card className="flex flex-col gap-3">
      <div className="aspect-video w-full overflow-hidden rounded-xl bg-background border border-border">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={entry.thumbnail ?? `https://i.ytimg.com/vi/${entry.youtubeVideoId}/hqdefault.jpg`}
          alt=""
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Tag>{seriesTitle}</Tag>
        {duration && <Tag>{duration}</Tag>}
        {LANGUAGE_LABEL[entry.language] && <Tag>{LANGUAGE_LABEL[entry.language]}</Tag>}
      </div>
      <h3 className="font-display text-lg font-semibold leading-snug">{entry.title}</h3>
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
  const { t } = useLanguage();
  const { masterclasses: mc } = t;
  const [query, setQuery] = useState("");
  const [seriesId, setSeriesId] = useState<string>("all");
  const [courseId, setCourseId] = useState<string>("all");

  const priorityOrder = ["system-design", "financial-ai", "ai-solution-architecture"];
  const prioritySeries = priorityOrder
    .map((id) => series.find((s) => s.id === id))
    .filter((s): s is MasterclassSeriesWithStats => Boolean(s));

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
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={featured.thumbnail ?? `https://i.ytimg.com/vi/${featured.youtubeVideoId}/hqdefault.jpg`}
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center gap-3">
              <div className="flex flex-wrap gap-2">
                <Tag>{seriesTitleFor(featured)}</Tag>
                {formatDuration(featured.durationSeconds) && <Tag>{formatDuration(featured.durationSeconds)}</Tag>}
              </div>
              <h3 className="font-display text-2xl font-semibold leading-snug">{featured.title}</h3>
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

      {/* C. Masterclass Series — the 3 priority series. */}
      <section className="mb-14">
        <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-brand mb-4">
          {mc.seriesSectionLabel}
        </h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {prioritySeries.map((s) => {
            const relatedCourse = s.entries.find((e) => e.relatedCourseId)?.relatedCourseId;
            return (
              <Card key={s.id} className="flex flex-col gap-3">
                <h3 className="font-display text-lg font-semibold">{s.title}</h3>
                <p className="text-sm text-foreground/70 flex-1">{s.description}</p>
                <p className="text-sm font-semibold text-brand">
                  {mc.publishedCountLabel.replace("{n}", String(s.publishedCount))}
                </p>
                <div className="flex flex-wrap gap-3 text-sm font-semibold pt-1">
                  <button
                    type="button"
                    onClick={() => setSeriesId(s.id)}
                    className="text-brand hover:underline"
                  >
                    {mc.viewRoadmapLabel} →
                  </button>
                  {relatedCourse && (
                    <Link href={`/academy/${relatedCourse}`} className="text-foreground/70 hover:text-brand hover:underline">
                      {mc.exploreAcademyLabel} →
                    </Link>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* D. Latest Masterclasses — hidden entirely when there's nothing
          verified yet (brief §7-D: "Hide this section if no video is
          available"). */}
      {entries.length > 0 && (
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
              {series.map((s) => (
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
              />
            ))}
          </div>
        )}
      </section>

      {/* F. Learning Roadmap — planned curriculum topics, shown separately
          from published videos, for the 3 priority series. Only the
          series the user is currently focused on (via the series filter
          above) expands its full roadmap list, to keep the page from
          being overwhelming with 30 rows at once; "all" shows every
          series' roadmap heading with its available/planned counts. */}
      <section className="mb-14">
        <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-brand mb-4">
          {mc.roadmapSectionLabel}
        </h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {prioritySeries.map((s) => {
            const topics = roadmaps[s.id] ?? [];
            return (
              <Card key={s.id} className="flex flex-col gap-3">
                <h3 className="font-display text-base font-semibold">{s.title}</h3>
                <ul className="flex flex-col gap-2 text-sm">
                  {topics.map((topic) => (
                    <li key={topic.position} className="flex items-center justify-between gap-2">
                      <span className={topic.publishedEntry ? "text-foreground" : "text-foreground/60"}>
                        {topic.position}. {topic.title}
                      </span>
                      <span
                        className={`text-xs font-semibold shrink-0 ${
                          topic.publishedEntry ? "text-brand" : "text-foreground/40"
                        }`}
                      >
                        {topic.publishedEntry ? mc.roadmapAvailableLabel : mc.roadmapPlannedLabel}
                      </span>
                    </li>
                  ))}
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

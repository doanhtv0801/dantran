"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { PageContainer, Breadcrumb, Eyebrow, SectionHeading, Card, Tag } from "@/components/ui";
import type { MasterclassEntry, MasterclassSeriesWithStats } from "@/types/masterclass";
import { SOCIAL_LINKS } from "@/lib/social";

export type MasterclassCourseOption = { slug: string; title: string };
export type MasterclassLessonLink = { courseSlug: string; slug: string; title: string };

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
          src={entry.thumbnail}
          alt=""
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Tag>{seriesTitle}</Tag>
        {duration && <Tag>{duration}</Tag>}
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
  courseOptions,
  lessonLinks,
}: {
  series: MasterclassSeriesWithStats[];
  entries: MasterclassEntry[];
  courseOptions: MasterclassCourseOption[];
  lessonLinks: Record<string, MasterclassLessonLink>;
}) {
  const { t } = useLanguage();
  const { masterclasses: mc } = t;
  const [query, setQuery] = useState("");
  const [seriesId, setSeriesId] = useState<string>("all");
  const [courseId, setCourseId] = useState<string>("all");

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

  return (
    <PageContainer>
      <Breadcrumb items={[{ label: t.nav.home, href: "/" }, { label: t.nav.masterclasses }]} />
      <Eyebrow label={mc.label} text={mc.heading} />
      <SectionHeading className="mb-3">{mc.heading}</SectionHeading>
      <p className="max-w-2xl text-base text-foreground/70 mb-10">{mc.intro}</p>

      <div className="flex flex-col sm:flex-row gap-3 mb-10">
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
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors ${
                seriesId === s.id ? "bg-brand text-white border-brand" : "border-border text-foreground/70"
              }`}
            >
              {s.title}
            </button>
          ))}
        </div>
      </div>

      {courseOptions.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-10">
          <button
            onClick={() => setCourseId("all")}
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
          <h2 className="font-display text-xl font-semibold mb-2">{mc.emptyStateTitle}</h2>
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
          {filtered.map((entry) => {
            const seriesTitle = series.find((s) => s.id === entry.seriesId)?.title ?? entry.seriesId;
            const lessonLink = entry.relatedLessonId ? lessonLinks[entry.relatedLessonId] : undefined;
            return (
              <MasterclassCard
                key={entry.id}
                entry={entry}
                seriesTitle={seriesTitle}
                lessonLink={lessonLink}
                watchLabel={mc.watchOnYouTubeLabel}
                readLessonLabel={mc.readLessonLabel}
              />
            );
          })}
        </div>
      )}
    </PageContainer>
  );
}

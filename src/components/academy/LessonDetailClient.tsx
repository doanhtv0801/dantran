"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { PageContainer, Breadcrumb, SectionHeading, Tag, StatusLabel } from "@/components/ui";
import { useThumbnailFallback } from "@/components/video/useThumbnailFallback";
import { resolveLessonText } from "@/lib/academy-i18n";
import type { Lesson, CourseMeta } from "@/types/academy";
import type { LessonVideo } from "@/lib/lessonVideo";

function formatDuration(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

/**
 * Academy lesson video section. Uses the same owner → YouTube → branded
 * fallback chain as the Masterclass Library's cards (useThumbnailFallback),
 * so a broken/blocked remote thumbnail never shows a broken-image icon
 * here either. The "Watch on YouTube" link and title stay visible in both
 * the pre-click (poster) and post-click (embedded iframe) states — unlike
 * the iframe, it never requires the embed to have loaded.
 *
 * The iframe itself is never rendered until the user clicks play: we can't
 * verify from here whether playback actually succeeds (this environment's
 * own network restrictions block youtube-nocookie.com in some contexts),
 * so the iframe's presence in the DOM is treated as "wired up", not as
 * proof of working playback.
 */
function YouTubeEmbed({
  videoId,
  title,
  thumbnail,
  durationSeconds,
  watchOnYouTubeLabel,
  videoPrivacyNote,
}: {
  videoId: string;
  title: string;
  thumbnail?: string;
  durationSeconds?: number;
  watchOnYouTubeLabel: string;
  videoPrivacyNote: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const { src, stage, imgRef, onError } = useThumbnailFallback(thumbnail, videoId);
  const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;

  return (
    <div className="mb-2">
      {loaded ? (
        <div className="aspect-video w-full overflow-hidden rounded-2xl border border-border">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
            title={title}
            className="h-full w-full"
            allow="accelerated-video-decode; autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : (
        <button
          onClick={() => setLoaded(true)}
          className="group relative block aspect-video w-full overflow-hidden rounded-2xl border border-border bg-black"
          aria-label={`Play: ${title}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={imgRef}
            src={src}
            alt={title}
            loading="lazy"
            onError={onError}
            data-thumbnail-state={stage}
            className={`absolute inset-0 h-full w-full transition-opacity group-hover:opacity-100 ${
              stage === "fallback" ? "object-contain p-6 bg-navy opacity-100" : "object-cover opacity-80"
            }`}
          />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-black/60">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M9.5 8.5v7l6-3.5-6-3.5Z" fill="white" />
              </svg>
            </span>
          </span>
        </button>
      )}

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-foreground">{title}</p>
          {typeof durationSeconds === "number" && (
            <p className="text-xs text-muted">{formatDuration(durationSeconds)}</p>
          )}
        </div>
        <a
          href={watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 text-sm font-semibold text-brand hover:text-foreground transition-colors"
        >
          {watchOnYouTubeLabel} ↗
        </a>
      </div>
      <p className="mt-1 text-xs text-muted">{videoPrivacyNote}</p>
    </div>
  );
}

type AdjacentLesson = { slug: string; title: string; titleVi?: string; courseSlug?: string };

export default function LessonDetailClient({
  lesson,
  course,
  prevLesson,
  nextLesson,
  video,
  relatedLessons,
}: {
  lesson: Lesson;
  course: CourseMeta;
  prevLesson?: AdjacentLesson;
  nextLesson?: AdjacentLesson;
  /** Resolved via resolveLessonVideo() server-side — may come from a
   * Masterclass registry entry (relatedMasterclassId) or the lesson's own
   * legacy youtubeVideoId. Null when the lesson has no video yet. */
  video?: LessonVideo | null;
  /** Other lessons this one points to via relatedLessonIds, already
   * resolved to real published lessons (unresolved ids are silently
   * dropped server-side — never shown as a broken link). */
  relatedLessons?: AdjacentLesson[];
}) {
  const { t, locale } = useLanguage();
  const { academy } = t;
  const showFallbackNotice = !lesson.translationsAvailable.includes(locale);
  const content = resolveLessonText(lesson, locale);
  const courseTitle = locale === "vi" && course.vi ? course.vi.title : course.title;
  const adjacentTitle = (adjacent?: AdjacentLesson) =>
    locale === "vi" && adjacent?.titleVi ? adjacent.titleVi : adjacent?.title;

  return (
    <PageContainer>
      <Breadcrumb
        items={[
          { label: t.nav.home, href: "/" },
          { label: t.nav.academy, href: "/academy" },
          { label: courseTitle, href: `/academy/${course.slug}` },
          { label: content.title },
        ]}
      />

      {showFallbackNotice && (
        <div className="mb-8 rounded-xl border border-dashed border-border bg-surface p-4 text-sm text-muted">
          {academy.fallbackLanguageNotice}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <StatusLabel status={lesson.difficulty === "beginner" ? "learning" : "experience"}>
          {lesson.difficulty}
        </StatusLabel>
        <span className="text-xs text-muted">{lesson.estimatedMinutes} min</span>
      </div>
      <SectionHeading className="mb-4">{content.title}</SectionHeading>
      <p className="max-w-2xl text-base text-foreground/70 mb-10">{content.summary}</p>

      {content.learningObjectives.length > 0 && (
        <div className="mb-10 rounded-2xl border border-border bg-surface p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-3">
            {academy.learningObjectivesLabel}
          </p>
          <ul className="space-y-1.5">
            {content.learningObjectives.map((obj) => (
              <li key={obj} className="flex gap-2 text-sm text-foreground/80">
                <span className="text-muted mt-[3px]">—</span>
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {video && (
        <div className="mb-10">
          <YouTubeEmbed
            videoId={video.videoId}
            title={video.title}
            thumbnail={video.thumbnail}
            durationSeconds={video.durationSeconds}
            watchOnYouTubeLabel={academy.watchOnYouTubeLabel}
            videoPrivacyNote={academy.videoPrivacyNote}
          />
        </div>
      )}

      <article
        className="prose-lesson max-w-2xl text-foreground/85 leading-relaxed [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:mt-10 [&_h2]:mb-3 [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-4 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-4 [&_table]:block [&_table]:w-full [&_table]:max-w-full [&_table]:overflow-x-auto [&_table]:border-collapse [&_table]:mb-4 [&_th]:border [&_th]:border-border [&_th]:p-2 [&_th]:text-left [&_th]:whitespace-nowrap [&_td]:border [&_td]:border-border [&_td]:p-2 [&_blockquote]:border-l-2 [&_blockquote]:border-brand [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-foreground/70 [&_pre]:max-w-full [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:border [&_pre]:border-border [&_pre]:bg-surface [&_pre]:p-4 [&_pre]:text-xs [&_pre]:leading-relaxed [&_code]:font-mono"
        dangerouslySetInnerHTML={{ __html: content.html }}
      />

      {(lesson.relatedCompetencies?.length ?? 0) > 0 && (
        <div className="mt-10 border-t border-border pt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-4">
            {academy.relatedCompetenciesLabel}
          </p>
          <div className="flex flex-wrap gap-2">
            {lesson.relatedCompetencies!.map((c) => (
              <Tag key={c}>{c}</Tag>
            ))}
          </div>
        </div>
      )}

      {relatedLessons && relatedLessons.length > 0 && (
        <div className="mt-10 border-t border-border pt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-4">
            {academy.relatedLessonsLabel}
          </p>
          <ul className="space-y-2">
            {relatedLessons.map((rl) => (
              <li key={`${rl.courseSlug}-${rl.slug}`}>
                <Link
                  href={`/academy/${rl.courseSlug}/${rl.slug}`}
                  className="text-sm font-semibold text-brand hover:text-foreground transition-colors"
                >
                  {adjacentTitle(rl)} →
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {(prevLesson || nextLesson) && (
        <nav
          aria-label="Lesson navigation"
          className="mt-10 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-stretch sm:justify-between sm:gap-4"
        >
          {prevLesson ? (
            <Link
              href={`/academy/${course.slug}/${prevLesson.slug}`}
              className="group flex flex-1 flex-col gap-1 rounded-2xl border border-border bg-surface p-4 text-left transition-colors hover:border-brand sm:max-w-[48%]"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                {academy.prevLessonLabel}
              </span>
              <span className="text-sm font-semibold text-foreground group-hover:text-brand">
                ← {adjacentTitle(prevLesson)}
              </span>
            </Link>
          ) : (
            <span className="flex-1 sm:max-w-[48%]" aria-hidden />
          )}

          {nextLesson ? (
            <Link
              href={`/academy/${course.slug}/${nextLesson.slug}`}
              className="group flex flex-1 flex-col gap-1 rounded-2xl border border-border bg-surface p-4 text-right transition-colors hover:border-brand sm:max-w-[48%] sm:items-end"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                {academy.nextLessonLabel}
              </span>
              <span className="text-sm font-semibold text-foreground group-hover:text-brand">
                {adjacentTitle(nextLesson)} →
              </span>
            </Link>
          ) : (
            <span className="flex-1 sm:max-w-[48%]" aria-hidden />
          )}
        </nav>
      )}

      <Link
        href={`/academy/${course.slug}`}
        className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:gap-2.5 transition-all"
      >
        {academy.backToAcademyLabel}
      </Link>
    </PageContainer>
  );
}

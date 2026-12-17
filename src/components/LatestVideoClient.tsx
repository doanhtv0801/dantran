"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { SOCIAL_LINKS } from "@/lib/social";
import type { LatestVideo } from "@/lib/youtube";
import type { BlogPostEntry } from "@/types/blog";
import { Container, Eyebrow, SectionHeading, Tag } from "./ui";

function PlayIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="11" fill="rgba(0,0,0,0.55)" />
      <path d="M9.5 8.5v7l6-3.5-6-3.5Z" fill="white" />
    </svg>
  );
}

// This section always renders — it never disappears, even when the
// YouTube feed is unreachable (see src/lib/youtube.ts's getLatestVideo(),
// which returns null on any fetch/parse failure rather than throwing). A
// section that silently vanishes when a third-party feed hiccups looks
// like a bug, not graceful degradation, so the "no video" case renders an
// honest, visible fallback instead of nothing. The latest blog post (a
// local, always-available data source — no network dependency) is shown
// alongside it so "Insights" has a real presence on the homepage, not
// just a nav link.
export default function LatestVideoClient({
  video,
  relatedLesson,
  latestPost,
}: {
  video: LatestVideo | null;
  relatedLesson?: { courseSlug: string; slug: string };
  // Resolved server-side by LatestVideo.tsx (@/lib/blog is server-only —
  // this component must never import it directly). Already filtered to
  // published posts only.
  latestPost?: BlogPostEntry;
}) {
  const { t, locale } = useLanguage();
  const { latestVideo, masterclasses } = t;
  const postTranslation = latestPost?.translations[locale] ?? latestPost?.translations.en;

  return (
    <section id="latest-video" className="py-20 sm:py-28 bg-surface">
      <Container>
        <Eyebrow label={latestVideo.label} text={latestVideo.heading} />
        <SectionHeading className="mb-4">{latestVideo.heading}</SectionHeading>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <p className="text-base text-foreground/70 max-w-md">{latestVideo.subtitle}</p>
          <Link
            href="/masterclasses"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:gap-2.5 transition-all shrink-0"
          >
            {masterclasses.ctaLabel}
            <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {/* Video card — real video, or an honest unavailable state */}
          {video ? (
            <div className="flex flex-col gap-5">
              <a
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-video w-full overflow-hidden rounded-2xl border border-border bg-black"
              >
                <Image
                  src={video.thumbnail}
                  alt={video.title}
                  fill
                  sizes="(min-width: 768px) 480px, 100vw"
                  className="object-cover transition-transform group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-center justify-center transition-transform group-hover:scale-110">
                  <PlayIcon />
                </span>
              </a>
              <div>
                <h3 className="font-display text-lg sm:text-xl font-semibold leading-snug">
                  {video.title}
                </h3>
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <a
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-full bg-brand text-white px-5 py-2.5 text-sm font-semibold hover:opacity-85 transition-opacity"
                  >
                    {latestVideo.watchLabel}
                  </a>
                  <a
                    href={SOCIAL_LINKS.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-brand hover:text-foreground underline underline-offset-4"
                  >
                    {latestVideo.viewChannelLabel}
                  </a>
                  {relatedLesson && (
                    <Link
                      href={`/academy/${relatedLesson.courseSlug}/${relatedLesson.slug}`}
                      className="text-sm font-semibold text-foreground/70 hover:text-brand underline underline-offset-4"
                    >
                      {masterclasses.readLessonLabel}
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col justify-center gap-3 rounded-2xl border border-dashed border-border bg-white p-8">
              <h3 className="font-display text-lg font-semibold leading-snug">
                {latestVideo.videoUnavailableTitle}
              </h3>
              <p className="text-sm text-foreground/60">{latestVideo.videoUnavailableText}</p>
              <a
                href={SOCIAL_LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 text-sm font-semibold text-brand hover:text-foreground underline underline-offset-4 w-fit"
              >
                {latestVideo.viewChannelLabel}
              </a>
            </div>
          )}

          {/* Insights card — always available, no network dependency */}
          {latestPost && postTranslation ? (
            <Link
              href={`/blog/${latestPost.slug}`}
              className="group flex flex-col justify-between gap-5 rounded-2xl border border-border bg-white p-8 hover:border-brand transition-colors"
            >
              <div>
                <Tag>{latestVideo.insightsCardLabel}</Tag>
                <h3 className="font-display text-lg sm:text-xl font-semibold leading-snug mt-4">
                  {postTranslation.title}
                </h3>
                <p className="text-sm text-foreground/60 mt-3 line-clamp-3">
                  {postTranslation.excerpt}
                </p>
              </div>
              <span className="text-sm font-semibold text-brand group-hover:text-foreground">
                {latestVideo.readArticleLabel} →
              </span>
            </Link>
          ) : null}
        </div>
      </Container>
    </section>
  );
}

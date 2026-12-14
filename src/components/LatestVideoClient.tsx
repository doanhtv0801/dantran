"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { SOCIAL_LINKS } from "@/lib/social";
import type { LatestVideo } from "@/lib/youtube";
import { Container, Eyebrow, SectionHeading } from "./ui";

function PlayIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="11" fill="rgba(0,0,0,0.55)" />
      <path d="M9.5 8.5v7l6-3.5-6-3.5Z" fill="white" />
    </svg>
  );
}

export default function LatestVideoClient({ video }: { video: LatestVideo | null }) {
  const { t } = useLanguage();
  const { latestVideo } = t;

  if (!video) return null;

  return (
    <section id="latest-video" className="py-20 sm:py-28 bg-surface">
      <Container>
        <Eyebrow label={latestVideo.label} text={latestVideo.heading} />
        <SectionHeading className="mb-4">{latestVideo.heading}</SectionHeading>
        <p className="text-base text-foreground/70 mb-10 max-w-md">{latestVideo.subtitle}</p>

        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,480px)_1fr] gap-8 sm:gap-10 items-center">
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
            <h3 className="font-display text-xl sm:text-2xl font-semibold leading-snug">
              {video.title}
            </h3>
            <div className="mt-6 flex flex-wrap items-center gap-4">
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
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

"use client";

import { useThumbnailFallback } from "@/components/video/useThumbnailFallback";

/**
 * Shared thumbnail renderer for the Masterclass Library's Featured video
 * and ordinary video cards. The actual fallback chain (owner image →
 * real YouTube thumbnail → local branded fallback, never a broken-image
 * icon) lives in useThumbnailFallback, shared with the Academy lesson
 * video poster (LessonDetailClient's YouTubeEmbed) so the two components
 * can't drift apart on the same logic.
 */
export function MasterclassThumbnail({
  thumbnail,
  youtubeVideoId,
  alt,
  className = "",
}: {
  /** An owner-provided override, e.g. a real file detected under
   * /public/images/masterclasses/ (see getOwnerThumbnailPath in
   * src/lib/masterclasses.ts) — never a fabricated path. */
  thumbnail?: string;
  youtubeVideoId: string;
  alt: string;
  className?: string;
}) {
  const { src, stage, imgRef, onError } = useThumbnailFallback(thumbnail, youtubeVideoId);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading="lazy"
      onError={onError}
      data-thumbnail-state={stage}
      className={`h-full w-full ${stage === "fallback" ? "object-contain p-6 bg-navy" : "object-cover"} ${className}`}
    />
  );
}

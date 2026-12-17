"use client";

import { useEffect, useRef, useState } from "react";

export type ThumbnailFallbackStage = "owner" | "remote" | "fallback";

/** Local, branded fallback — a generic Dan Tran / Masterclass Library
 * placeholder, not a fabricated per-video image. The last resort in the
 * chain below. */
export const VIDEO_FALLBACK_THUMBNAIL = "/images/masterclasses/fallback-thumbnail.svg";

/**
 * Shared video-thumbnail fallback chain, used by both the Masterclass
 * Library's cards (MasterclassThumbnail) and the Academy lesson video
 * poster (LessonDetailClient's YouTubeEmbed) — extracted here so the two
 * don't duplicate (and risk diverging on) the same logic.
 *
 * Priority order:
 *   1. An owner-provided local thumbnail (`ownerThumbnail`), when set.
 *   2. The real YouTube thumbnail, derived from `youtubeVideoId`.
 *   3. The local branded fallback.
 *
 * A failure at any stage advances to the next one — an owner image that
 * 404s tries the real YouTube thumbnail before falling all the way back
 * to the generic placeholder, never straight to it.
 *
 * A server-rendered `<img>` can start loading — and fail — before React
 * hydrates and attaches the `onError` handler this hook returns: the
 * "error" event doesn't bubble, so React can't reach it through its usual
 * root-level event delegation, and a fast-failing request (a blocked
 * host, a deleted video, a missing local file) can resolve before
 * hydration ever attaches a direct listener, silently losing the error.
 * Checking `.complete`/`naturalWidth` right after mount catches exactly
 * that race, in addition to the ordinary `onError` prop for a failure
 * that happens later (after hydration).
 */
export function useThumbnailFallback(ownerThumbnail: string | undefined, youtubeVideoId: string) {
  const remoteSrc = `https://i.ytimg.com/vi/${youtubeVideoId}/hqdefault.jpg`;
  const [stage, setStage] = useState<ThumbnailFallbackStage>(ownerThumbnail ? "owner" : "remote");
  const [src, setSrc] = useState(ownerThumbnail ?? remoteSrc);
  const imgRef = useRef<HTMLImageElement>(null);

  function advance() {
    setStage((current) => {
      if (current === "owner") {
        setSrc(remoteSrc);
        return "remote";
      }
      if (current === "remote") {
        setSrc(VIDEO_FALLBACK_THUMBNAIL);
        return "fallback";
      }
      return current;
    });
  }

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth === 0) {
      advance();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { src, stage, imgRef, onError: advance };
}

"use client";

import { useEffect, useRef, useState } from "react";

/** Local, branded fallback — a generic Dan Tran / Masterclass Library
 * placeholder, not a fabricated per-video image. Used only when no real
 * thumbnail is available or the remote request fails. */
export const MASTERCLASS_FALLBACK_THUMBNAIL = "/images/masterclasses/fallback-thumbnail.svg";

/**
 * Shared thumbnail renderer for the Masterclass Library's Featured video
 * and ordinary video cards.
 *
 * Priority order (brief: "Fix Broken Thumbnail Rendering — P0"):
 *   1. An owner-provided local thumbnail override (MasterclassEntry.thumbnail).
 *   2. The verified YouTube thumbnail derived from the real youtubeVideoId.
 *   3. A local branded fallback image.
 *
 * A failed remote request (a network restriction in this build
 * environment, a deleted/private video, a transient YouTube outage) swaps
 * to the local fallback via onError, so a broken-image icon or empty
 * thumbnail rectangle is never shown to a visitor. This was confirmed to
 * matter in practice: this project's own sandbox cannot reach
 * i.ytimg.com (outbound network allowlist), while a real, independent
 * browser session loaded the same real thumbnail correctly — so the
 * fallback here is defense-in-depth for any visitor on a restricted
 * network or a transient YouTube hiccup, not a sign the thumbnails
 * themselves are wrong.
 */
export function MasterclassThumbnail({
  thumbnail,
  youtubeVideoId,
  alt,
  className = "",
}: {
  /** An explicit override (brief's "owner-provided local thumbnail"), e.g.
   * a file under /public/images/masterclasses/. */
  thumbnail?: string;
  youtubeVideoId: string;
  alt: string;
  className?: string;
}) {
  const initialSrc = thumbnail ?? `https://i.ytimg.com/vi/${youtubeVideoId}/hqdefault.jpg`;
  const [src, setSrc] = useState(initialSrc);
  const [usingFallback, setUsingFallback] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  function handleError() {
    setUsingFallback((already) => {
      if (!already) setSrc(MASTERCLASS_FALLBACK_THUMBNAIL);
      return true;
    });
  }

  // A server-rendered <img> can start loading — and fail — before React
  // hydrates and attaches the onError handler below: the "error" event
  // doesn't bubble, so React can't reach it through its usual root-level
  // event delegation, and a fast-failing request (blocked host, deleted
  // video) can finish before hydration ever attaches a direct listener,
  // silently losing the error. Checking `.complete` right after mount
  // catches exactly that race: a load that finished with naturalWidth 0
  // never painted real pixels, whether or not a React handler was
  // listening when it happened.
  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth === 0) {
      handleError();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading="lazy"
      onError={handleError}
      data-thumbnail-state={usingFallback ? "fallback" : "remote"}
      className={`h-full w-full ${usingFallback ? "object-contain p-6 bg-navy" : "object-cover"} ${className}`}
    />
  );
}

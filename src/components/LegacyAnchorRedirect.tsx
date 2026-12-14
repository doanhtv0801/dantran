"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/**
 * Compatibility layer for the pre-Phase-1 homepage anchors (see the Phase
 * 1 brief §7: "existing homepage anchors must remain functional"). Most
 * old anchors still resolve natively because their section still exists
 * on the homepage with the same id (#top, #about, #highlights,
 * #case-studies, #latest-video, #contact). The five below moved to a
 * dedicated page entirely, so a client-side redirect sends a visitor who
 * still has an old bookmark or external link to the right place.
 */
const LEGACY_ANCHOR_MAP: Record<string, string> = {
  "#experience": "/experience",
  "#skills": "/competencies",
  "#ai-projects": "/ventures",
  "#education": "/about#education",
  "#languages": "/about#languages",
};

export default function LegacyAnchorRedirect() {
  const router = useRouter();

  useEffect(() => {
    const hash = window.location.hash;
    const target = LEGACY_ANCHOR_MAP[hash];
    if (target) {
      router.replace(target);
    }
    // Intentionally run once on mount only — this is a one-time legacy
    // redirect, not a live hash watcher.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}

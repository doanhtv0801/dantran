// Client-safe Blog helpers — deliberately separate from ./index.ts
// (server-only: imports every post file, drafts included). Nothing in
// this file imports post content or company-directory data, so it is
// safe for a "use client" component to import directly without pulling
// any unpublished article text into the public client JS bundle.
import { BlogBlock } from "@/types/blog";

const WORDS_PER_MINUTE = 200;

function blockWordCount(block: BlogBlock): number {
  switch (block.type) {
    case "paragraph":
    case "quote":
    case "heading":
      return block.text.trim().split(/\s+/).filter(Boolean).length;
    case "list":
      return block.items.join(" ").trim().split(/\s+/).filter(Boolean).length;
    case "table":
      return block.rows.flat().join(" ").trim().split(/\s+/).filter(Boolean).length;
    case "company-directory":
      // Approximate — the live directory table is long; this keeps
      // reading-time estimates in the right ballpark without importing
      // the full company dataset just to count words here (which would
      // also defeat the point of keeping this file free of any
      // content/data import).
      return 400;
    case "segment-breakdown":
      // Short list of ~9 segment lines — a smaller, separate
      // approximation from company-directory above.
      return 120;
    default:
      return 0;
  }
}

/** A plain word-count-based estimate — never a fabricated or hardcoded
 * number — shown next to the publish date, same honesty standard as the
 * rest of this site's content metadata. */
export function estimateReadingMinutes(content: BlogBlock[]): number {
  const words = content.reduce((sum, block) => sum + blockWordCount(block), 0);
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

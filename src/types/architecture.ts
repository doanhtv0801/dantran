/**
 * The Architecture Library (2027 Strategic Development, P0 item #6) —
 * reference architecture documents cataloged publicly for the first
 * time this round. See src/content/architecture/README.md for the full
 * history: ARC-001/002/003 were written in an earlier phase as draft,
 * unreviewed, not-public content; this round's brief is the explicit
 * approval to publish them (relabeled into this catalog's ARCH-00N
 * numbering) alongside two newly written entries (ARCH-001, ARCH-003).
 *
 * Same honesty rule as every other status field in this codebase: status
 * is never asserted by prose alone, only by this typed field, and a
 * "planned" entry has no detail route — only a catalog-card placeholder.
 */
export type ArchitectureStatus = "available" | "planned";

export type ArchitectureEntry = {
  /** Catalog ID, e.g. "ARCH-001". Stable; not renumbered once published. */
  id: string;
  /** URL-safe identifier — doubles as the /architecture-library/[slug] route. */
  slug: string;
  title: string;
  summary: string;
  status: ArchitectureStatus;
  category: "AI Design Quality Engineering" | "Financial AI Architecture" | "Governance";
  /** Only set for "available" entries — the Markdown filename under
   * src/content/architecture/, rendered via src/lib/architecture.ts. */
  contentFile?: string;
  /** Honest provenance note shown on the detail page for a document that
   * was drafted in an earlier phase and is being published this round,
   * rather than written from scratch — never hidden. */
  originNote?: string;
  /** Vietnamese catalog-card/detail-header overrides. Present only once a
   * real, reviewed Vietnamese translation exists — never fabricated or
   * auto-generated as a placeholder. Mirrors CourseMeta.vi in
   * src/types/academy.ts. The document body itself (for "available"
   * entries) is translated separately via an optional `<contentFile
   * base>.vi.md` companion file, resolved by
   * getArchitectureEntryHtml(locale) in src/lib/architecture.ts. */
  vi?: {
    title: string;
    summary: string;
    originNote?: string;
  };
};

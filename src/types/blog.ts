import { Locale } from "@/lib/i18n";

export type BlogBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string }
  // Added for Phase: FinTech Market Intelligence — the Japan FinTech
  // Landscape pillar article needs a readable company directory table.
  // Rendered as a horizontally-scrollable table (same mobile-safe pattern
  // already used for Academy lesson diagrams/tables) rather than forcing
  // a table into paragraph/list blocks.
  | { type: "table"; headers: string[]; rows: string[][] }
  // A marker block rendered by BlogPostClient as the live Japan FinTech
  // company directory (src/content/fintech-directory/companies.ts), so
  // the directory has one source of truth instead of being duplicated
  // as static prose inside an article's content array.
  | { type: "company-directory" }
  // A marker block rendered as a live per-segment company-count
  // breakdown, computed from FINTECH_COMPANIES at render time — added
  // after the Research Quality Review found the pillar article's
  // hardcoded segment-count prose had drifted out of sync with the
  // actual dataset. Never hardcode a count in article prose again;
  // use this block instead.
  | { type: "segment-breakdown" };

export type BlogPostContent = {
  title: string;
  excerpt: string;
  tags: string[];
  content: BlogBlock[];
};

/**
 * The 7 editorial categories introduced for the FinTech Market
 * Intelligence phase. Classifies articles (not companies — see
 * CompanySegment in src/content/fintech-directory/companies.ts for the
 * separate company-classification taxonomy).
 */
export type BlogCategoryKey =
  | "japan-fintech-ecosystem"
  | "company-deep-dive"
  | "financial-ai-research"
  | "banking-technology"
  | "solution-architecture"
  | "market-trends"
  | "professional-growth";

export const BLOG_CATEGORIES: BlogCategoryKey[] = [
  "japan-fintech-ecosystem",
  "company-deep-dive",
  "financial-ai-research",
  "banking-technology",
  "solution-architecture",
  "market-trends",
  "professional-growth",
];

export type BlogPostEntry = {
  slug: string;
  date: string; // ISO date, e.g. "2026-08-21" — locale-independent
  /** Set when a living/research document has been substantively revised
   * after its original publish date. Drives the displayed "Updated"
   * date and the sitemap's lastModified, same pattern as Academy lessons. */
  updatedDate?: string;
  /** "draft" posts are excluded from blogPosts/blogSlugs, the sitemap,
   * and their route 404s — same gating pattern as Academy lessons.
   * Omitted is treated as "published" for backward compatibility with
   * posts written before this field existed. */
  status?: "draft" | "published";
  category: BlogCategoryKey;
  /** Optional Japanese-language title shown under the main title when
   * the article itself is English-primary (see translations below) but
   * the author wants a Japanese title displayed, e.g. for the Japan
   * FinTech Landscape pillar article. */
  japaneseTitle?: string;
  coverImage?: string;
  /** Other post slugs to show as "Related articles" — resolved only to
   * published posts, same silent-drop-if-unreachable rule as Academy's
   * relatedLessonIds. */
  relatedSlugs?: string[];
  /** Cross-links to actually-published Academy routes (never a draft
   * lesson's route, which 404s) — per the ecosystem-integration
   * requirement to connect research articles with relevant Academy
   * content, but only where that content is real and reachable today. */
  relatedAcademyLinks?: { title: string; href: string }[];
  /** Shown as a distinct featured card at the top of the Blog listing. */
  featured?: boolean;
  /**
   * English is required; other locales are optional. New long-form
   * research articles are English-primary by design (per the FinTech
   * Market Intelligence brief) — a missing locale falls back to the
   * English content rather than fabricating a translation. Interface
   * labels (nav, category names, buttons) remain fully translated in
   * all 4 languages via src/lib/i18n regardless of this.
   */
  translations: { en: BlogPostContent } & Partial<Record<Exclude<Locale, "en">, BlogPostContent>>;
};

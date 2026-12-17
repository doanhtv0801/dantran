import { BlogPostEntry, BlogBlock } from "@/types/blog";
import deepPracticeMasterAnySkill from "./posts/deep-practice-master-any-skill";
import japanFintechLandscape from "./posts/japan-fintech-landscape";
import milizeCompanyDeepDive from "./posts/milize-company-deep-dive";
import finatextCompanyDeepDiveOutline from "./posts/finatext-company-deep-dive-outline";
import layerxCompanyDeepDiveOutline from "./posts/layerx-company-deep-dive-outline";

// Add new posts here as they're written — each post lives in its own file
// under src/lib/blog/posts/ with all 4 language translations included
// (English required; other locales optional for English-primary research
// articles — see BlogPostEntry's doc comment in src/types/blog.ts).
//
// Every post listed here exists in the repo regardless of status — a
// "draft" post is excluded from the public-facing exports below
// (blogPosts, blogSlugs) and its route 404s, same gating pattern as
// Academy lessons. Flip `status` to "published" only with explicit
// editorial approval.
const allPosts: BlogPostEntry[] = [
  deepPracticeMasterAnySkill,
  japanFintechLandscape,
  milizeCompanyDeepDive,
  finatextCompanyDeepDiveOutline,
  layerxCompanyDeepDiveOutline,
];

function isPublished(p: BlogPostEntry): boolean {
  return (p.status ?? "published") === "published";
}

/** Published posts only — what every public-facing page is allowed to show. */
export const blogPosts: BlogPostEntry[] = allPosts
  .filter(isPublished)
  .sort((a, b) => b.date.localeCompare(a.date));

export const blogSlugs: string[] = blogPosts.map((p) => p.slug);

/** Returns a post only if it's published — a draft post's slug resolves
 * to undefined here, so its route 404s, exactly like a draft Academy
 * lesson. */
export function getPostBySlug(slug: string): BlogPostEntry | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

/** For internal/editorial use only (e.g. a future admin preview) — never
 * wire this into a public page, since it includes drafts. */
export function getAllPostsIncludingDrafts(): BlogPostEntry[] {
  return allPosts;
}

/** Resolves a post's relatedSlugs to real, published posts only — an id
 * that doesn't exist or points to a draft is silently dropped rather than
 * rendered as a broken link (same rule as Academy's getRelatedLessons). */
export function getRelatedPosts(post: BlogPostEntry): BlogPostEntry[] {
  if (!post.relatedSlugs || post.relatedSlugs.length === 0) return [];
  return post.relatedSlugs
    .map((slug) => blogPosts.find((p) => p.slug === slug))
    .filter((p): p is BlogPostEntry => Boolean(p));
}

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
      // the full company dataset just to count words here.
      return 400;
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

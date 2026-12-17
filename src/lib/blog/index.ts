// SERVER-ONLY — enforced at build time, not just by convention. This
// module imports every post file, including unpublished drafts' full
// article text, so it must never reach a client bundle: the Research
// Quality Review found that BlogListClient/BlogPostClient (both "use
// client") previously imported this module directly, which pulled every
// draft's complete text into the public, statically-served client JS
// chunk for the Blog pages — confirmed by grepping the built
// .next/static/chunks/*.js output for draft-only strings, which were
// present. Client components must now receive already-filtered,
// already-published data as plain props from a Server Component (see
// src/app/blog/page.tsx and src/app/blog/[slug]/page.tsx) — never import
// this module themselves. Pure helpers with no post-file dependency
// (estimateReadingMinutes) live in ./utils, which IS safe to import from
// a client component.
import "server-only";
import { BlogPostEntry } from "@/types/blog";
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

// estimateReadingMinutes moved to ./utils.ts — it's a pure function with
// no post-file import, so it's safe for a client component to import
// directly, unlike everything else in this file.
export { estimateReadingMinutes } from "./utils";

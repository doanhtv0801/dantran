import { BlogPostEntry } from "@/types/blog";
import deepPracticeMasterAnySkill from "./posts/deep-practice-master-any-skill";

// Add new posts here as they're written — each post lives in its own file
// under src/lib/blog/posts/ with all 4 language translations included.
const allPosts: BlogPostEntry[] = [deepPracticeMasterAnySkill];

export const blogPosts: BlogPostEntry[] = [...allPosts].sort((a, b) =>
  b.date.localeCompare(a.date)
);

export const blogSlugs: string[] = blogPosts.map((p) => p.slug);

export function getPostBySlug(slug: string): BlogPostEntry | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

import type { MetadataRoute } from "next";
import { COURSES } from "@/content/academy/courses";
import { getAllCoursesWithStats } from "@/lib/academy";
import { blogPosts } from "@/lib/blog";
import { getAvailableArchitectureEntries } from "@/lib/architecture";

const BASE_URL = "https://dantran.vercel.app";

/**
 * Only real, publicly reachable routes are listed here — per the Phase 1
 * brief's instruction to include "only real public routes and published
 * content". Every /academy/[course] page is real and reachable (it shows
 * either lessons or an honest curriculum preview), so all of them (13 as
 * of the 2027 Strategic Development round) are listed.
 * /academy/[course]/[lesson] pages are listed only for lessons that are
 * actually published — a draft lesson has no public route and so is
 * correctly absent here too. Same rule for /architecture-library/[slug]:
 * only "available" catalog entries (ones with a real content file) get a
 * route; a "planned" entry has no detail page to list.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/competencies",
    "/experience",
    "/case-studies",
    "/ventures",
    "/academy",
    "/academy/financial-planning/fp3",
    "/academy/golf-techniques/practice-tracker",
    "/academy/golf-techniques/coaching-roadmap",
    "/masterclasses",
    "/contact",
    "/blog",
    "/lab",
    "/lab/ai-life-planner",
    "/lab/design-quality-platform",
    "/design-quality-engineering",
    "/architecture-library",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
  }));

  const courseRoutes = COURSES.map((c) => ({
    url: `${BASE_URL}/academy/${c.slug}`,
    lastModified: new Date(),
  }));

  const architectureRoutes = getAvailableArchitectureEntries().map((e) => ({
    url: `${BASE_URL}/architecture-library/${e.slug}`,
    lastModified: new Date(),
  }));

  const lessonRoutes = getAllCoursesWithStats().flatMap((course) =>
    course.lessons.map((lesson) => ({
      url: `${BASE_URL}/academy/${course.slug}/${lesson.slug}`,
      lastModified: lesson.updatedDate ?? lesson.publishedDate ?? new Date(),
    }))
  );

  const blogRoutes = blogPosts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: post.updatedDate ?? post.date,
  }));

  // Vietnamese blog routes — only for posts that are both published
  // (blogPosts is already published-only) and have a real Vietnamese
  // translation, so an untranslated article's /vi/blog/[slug] "not yet
  // translated" notice is never submitted to search engines as if it
  // were real, unique indexable content.
  const viBlogPostsWithTranslation = blogPosts.filter((post) => Boolean(post.translations.vi));
  const viBlogRoutes =
    viBlogPostsWithTranslation.length > 0
      ? [
          { url: `${BASE_URL}/vi/blog`, lastModified: new Date() },
          ...viBlogPostsWithTranslation.map((post) => ({
            url: `${BASE_URL}/vi/blog/${post.slug}`,
            lastModified: post.updatedDate ?? post.date,
          })),
        ]
      : [];

  return [
    ...staticRoutes,
    ...courseRoutes,
    ...lessonRoutes,
    ...architectureRoutes,
    ...blogRoutes,
    ...viBlogRoutes,
  ];
}

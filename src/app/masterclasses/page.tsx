import type { Metadata } from "next";
import {
  getAllSeriesWithStats,
  getLatestMasterclasses,
  getFeaturedMasterclass,
  getLearningRoadmapWithStatus,
} from "@/lib/masterclasses";
import { getCourseBySlug } from "@/content/academy/courses";
import { getPublishedLessons } from "@/lib/academy";
import { safeJsonLdString } from "@/lib/json-ld";
import MasterclassLibraryClient, {
  type MasterclassCourseOption,
  type MasterclassLessonLink,
} from "@/components/masterclasses/MasterclassLibraryClient";

const SITE_URL = "https://dantran.vercel.app";

export const metadata: Metadata = {
  title: "Financial AI Masterclass Library | Dan Tran",
  description:
    "Explore short educational videos on financial AI, banking system design, and AI solution architecture, connected to structured Financial AI Academy lessons.",
  alternates: { canonical: "/masterclasses" },
  openGraph: {
    type: "website",
    siteName: "Dan Tran",
    title: "Financial AI Masterclass Library | Dan Tran",
    description:
      "Explore short educational videos on financial AI, banking system design, and AI solution architecture, connected to structured Financial AI Academy lessons.",
    url: `${SITE_URL}/masterclasses`,
    images: [`${SITE_URL}/opengraph-image`],
  },
  twitter: {
    card: "summary_large_image",
    title: "Financial AI Masterclass Library | Dan Tran",
    description:
      "Explore short educational videos on financial AI, banking system design, and AI solution architecture, connected to structured Financial AI Academy lessons.",
  },
};

export default function MasterclassesPage() {
  const series = getAllSeriesWithStats();
  const entries = getLatestMasterclasses();
  const featured = getFeaturedMasterclass();

  // Only offer a "track" filter for courses that are actually referenced by
  // at least one published masterclass — never show an empty filter option.
  const courseSlugs = Array.from(
    new Set(entries.map((e) => e.relatedCourseId).filter((slug): slug is string => Boolean(slug)))
  );
  const courseOptions: MasterclassCourseOption[] = courseSlugs
    .map((slug) => {
      const course = getCourseBySlug(slug);
      return course ? { slug, title: course.title } : null;
    })
    .filter((c): c is MasterclassCourseOption => c !== null);

  // Resolve relatedLessonId -> a real, published lesson's route. An id that
  // doesn't resolve to a published lesson is simply absent here, so the
  // card never renders a broken or draft link (same rule as prev/next nav
  // and getRelatedLessons in src/lib/academy.ts).
  const publishedLessons = getPublishedLessons();
  const lessonLinks: Record<string, MasterclassLessonLink> = {};
  for (const lesson of publishedLessons) {
    lessonLinks[lesson.id] = { courseSlug: lesson.courseSlug, slug: lesson.slug, title: lesson.title };
  }

  // The 3 priority series' learning roadmaps, each cross-referenced
  // against the real published registry (see getLearningRoadmapWithStatus).
  const roadmaps = Object.fromEntries(
    ["system-design", "financial-ai", "ai-solution-architecture"].map((seriesId) => [
      seriesId,
      getLearningRoadmapWithStatus(seriesId),
    ])
  );

  // VideoObject structured data — only for real, published entries with
  // every field VideoObject requires (name, description, thumbnailUrl,
  // uploadDate, contentUrl/embedUrl); never for planned/draft content
  // (brief §12: "Do not generate structured video data for planned
  // topics").
  const videoJsonLd =
    entries.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: entries.map((e, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "VideoObject",
              name: e.title,
              description: e.summary,
              thumbnailUrl: e.thumbnail ?? `https://i.ytimg.com/vi/${e.youtubeVideoId}/hqdefault.jpg`,
              uploadDate: e.publishedAt,
              ...(e.durationSeconds ? { duration: `PT${e.durationSeconds}S` } : {}),
              contentUrl: `https://www.youtube.com/watch?v=${e.youtubeVideoId}`,
              embedUrl: `https://www.youtube.com/embed/${e.youtubeVideoId}`,
            },
          })),
        }
      : null;

  return (
    <>
      {videoJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLdString(videoJsonLd) }}
        />
      )}
      <MasterclassLibraryClient
        series={series}
        entries={entries}
        featured={featured}
        roadmaps={roadmaps}
        courseOptions={courseOptions}
        lessonLinks={lessonLinks}
      />
    </>
  );
}

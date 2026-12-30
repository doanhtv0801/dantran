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
  // No manual "| Dan Tran" on `title` — the root layout's title template
  // already appends it; the manual suffix double-branded this page's
  // <title> tag in production (see stripBrandPrefix's doc comment in
  // src/lib/i18n/index.ts for the general fix across the site).
  title: "Financial AI Masterclass Library",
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

  // VideoObject structured data — never for planned/draft content (brief
  // §12: "Do not generate structured video data for planned topics").
  //
  // Masterclass Final Quality round correction: per Google's current
  // structured-data guidance (developers.google.com/search/docs/appearance
  // /structured-data/video), `uploadDate` is a REQUIRED VideoObject field,
  // and `embedUrl` (a player URL), not `contentUrl` (meant for the raw
  // video file's own bytes), is the right property for a YouTube video —
  // a watch-page URL was never a valid contentUrl value. This project's
  // own publish dates are only approximate (resolved from YouTube's
  // rounded relative-time labels, not an exact confirmed timestamp — see
  // entries.ts's header comment), so emitting an uploadDate for an entry
  // whose date isn't confirmed exact would assert a precision this
  // registry doesn't actually have.
  //
  // Final Video Experience Fix round correction: rather than gate the
  // *entire* block behind one page-level flag (which meant zero entries
  // ever got structured data until literally every one was confirmed),
  // eligibility is now tracked per entry via MasterclassEntry.dateVerifiedExact
  // — an entry is included only once its own date is confirmed, so videos
  // don't wait on each other. Only entries with dateVerifiedExact true
  // contribute a VideoObject; the rest are silently omitted from the list
  // (not emitted with a fabricated or rounded date). `inLanguage` is
  // likewise only emitted for an entry whose languageVerifiedExact is
  // true — the UI still shows `language` either way (useful to a human
  // reader even unconfirmed), but structured data read by crawlers only
  // asserts what's actually been verified. (This also means: even once
  // dates are confirmed, a listing page with several videos is not
  // guaranteed the same video-rich-result eligibility as a page dedicated
  // to one video — Google's documentation describes markup added "to a
  // page where users can watch the video" and doesn't separately address
  // multi-video gallery pages, so that's not assumed either.)
  const dateVerifiedEntries = entries.filter((e) => e.dateVerifiedExact);
  const videoJsonLd =
    dateVerifiedEntries.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: dateVerifiedEntries.map((e, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "VideoObject",
              name: e.title,
              description: e.summary,
              thumbnailUrl: e.thumbnail ?? `https://i.ytimg.com/vi/${e.youtubeVideoId}/hqdefault.jpg`,
              uploadDate: e.publishedAt,
              ...(e.durationSeconds ? { duration: `PT${e.durationSeconds}S` } : {}),
              ...(e.languageVerifiedExact ? { inLanguage: e.language } : {}),
              embedUrl: `https://www.youtube-nocookie.com/embed/${e.youtubeVideoId}`,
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

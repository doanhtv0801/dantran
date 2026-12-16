import type { Metadata } from "next";
import { translations, defaultLocale } from "@/lib/i18n";
import { getAllSeriesWithStats, getLatestMasterclasses } from "@/lib/masterclasses";
import { getCourseBySlug } from "@/content/academy/courses";
import { getPublishedLessons } from "@/lib/academy";
import MasterclassLibraryClient, {
  type MasterclassCourseOption,
  type MasterclassLessonLink,
} from "@/components/masterclasses/MasterclassLibraryClient";

const t = translations[defaultLocale];

export const metadata: Metadata = {
  title: t.masterclasses.heading,
  description: t.masterclasses.intro,
  alternates: { canonical: "/masterclasses" },
  openGraph: {
    type: "website",
    siteName: "Dan Tran",
    title: t.masterclasses.heading,
    description: t.masterclasses.intro,
    url: "https://dantran.vercel.app/masterclasses",
  },
  twitter: {
    card: "summary_large_image",
    title: t.masterclasses.heading,
    description: t.masterclasses.intro,
  },
};

export default function MasterclassesPage() {
  const series = getAllSeriesWithStats();
  const entries = getLatestMasterclasses();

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

  return (
    <MasterclassLibraryClient
      series={series}
      entries={entries}
      courseOptions={courseOptions}
      lessonLinks={lessonLinks}
    />
  );
}

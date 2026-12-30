import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { translations, defaultLocale, stripBrandPrefix } from "@/lib/i18n";
import { getCourseBySlug } from "@/content/academy/courses";
import { getAllCoursesWithStats, getCourseWithStats, getPublishedLesson, getRelatedLessons } from "@/lib/academy";
import { resolveLessonText } from "@/lib/academy-i18n";
import { resolveLessonVideo } from "@/lib/lessonVideo";
import LessonDetailClient from "@/components/academy/LessonDetailClient";

const t = translations[defaultLocale];

export function generateStaticParams() {
  return getAllCoursesWithStats().flatMap((course) =>
    course.lessons.map((lesson) => ({ course: course.slug, lesson: lesson.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ course: string; lesson: string }>;
}): Promise<Metadata> {
  const { course: courseSlug, lesson: lessonSlug } = await params;
  const lesson = getPublishedLesson(courseSlug, lessonSlug);
  if (!lesson) return { title: t.academy.lessonNotFoundTitle };
  // Static metadata follows the site-wide defaultLocale, same trade-off
  // already accepted for every other page this round — a visitor with a
  // stored non-Vietnamese preference still gets Vietnamese metadata, same
  // as they get Vietnamese body text before hydration corrects it.
  const { title: lessonTitle, summary } = resolveLessonText(lesson, defaultLocale);
  // stripBrandPrefix for the <title> tag only — see that helper's doc
  // comment in src/lib/i18n/index.ts for the double-branding bug this
  // fixes (the root layout's title template already appends "| Dan
  // Tran"). openGraph/twitter below intentionally keep the full heading.
  const title = `${lessonTitle} | ${stripBrandPrefix(t.academy.heading)}`;
  const ogTitle = `${lessonTitle} | ${t.academy.heading}`;
  const url = `https://dantran.vercel.app/academy/${courseSlug}/${lessonSlug}`;
  return {
    title,
    description: summary,
    alternates: { canonical: `/academy/${courseSlug}/${lessonSlug}` },
    openGraph: {
      type: "article",
      siteName: "Dan Tran",
      title: ogTitle,
      description: summary,
      url,
      images: [
        {
          url: "https://dantran.vercel.app/opengraph-image",
          width: 1200,
          height: 630,
          alt: "Dan Tran — Building Financial Intelligence",
        },
      ],
      ...(lesson.publishedDate ? { publishedTime: lesson.publishedDate } : {}),
      ...(lesson.updatedDate ? { modifiedTime: lesson.updatedDate } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: summary,
    },
  };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ course: string; lesson: string }>;
}) {
  const { course: courseSlug, lesson: lessonSlug } = await params;
  const course = getCourseBySlug(courseSlug);
  const lesson = getPublishedLesson(courseSlug, lessonSlug);
  if (!course || !lesson) notFound();

  // Prev/next nav among this course's PUBLISHED lessons only, in
  // lessonNumber order (getCourseWithStats already sorts them) — never
  // links to a draft/planned lesson a visitor can't actually reach.
  const published = getCourseWithStats(courseSlug)?.lessons ?? [];
  const index = published.findIndex((l) => l.slug === lessonSlug);
  const prevLesson = index > 0 ? published[index - 1] : undefined;
  const nextLesson =
    index >= 0 && index < published.length - 1 ? published[index + 1] : undefined;

  const video = resolveLessonVideo(lesson);
  const relatedLessons = getRelatedLessons(lesson).map((l) => ({
    slug: l.slug,
    title: l.title,
    titleVi: l.vi?.title,
    courseSlug: l.courseSlug,
  }));

  return (
    <LessonDetailClient
      lesson={lesson}
      course={course}
      prevLesson={
        prevLesson ? { slug: prevLesson.slug, title: prevLesson.title, titleVi: prevLesson.vi?.title } : undefined
      }
      nextLesson={
        nextLesson ? { slug: nextLesson.slug, title: nextLesson.title, titleVi: nextLesson.vi?.title } : undefined
      }
      video={video}
      relatedLessons={relatedLessons}
    />
  );
}

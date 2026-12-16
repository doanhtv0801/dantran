import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { translations, defaultLocale } from "@/lib/i18n";
import { getCourseBySlug } from "@/content/academy/courses";
import { getAllCoursesWithStats, getCourseWithStats, getPublishedLesson, getRelatedLessons } from "@/lib/academy";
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
  const title = `${lesson.title} | ${t.academy.heading}`;
  const url = `https://dantran.vercel.app/academy/${courseSlug}/${lessonSlug}`;
  return {
    title,
    description: lesson.summary,
    alternates: { canonical: `/academy/${courseSlug}/${lessonSlug}` },
    openGraph: {
      type: "article",
      siteName: "Dan Tran",
      title,
      description: lesson.summary,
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
      title,
      description: lesson.summary,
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
    courseSlug: l.courseSlug,
  }));

  return (
    <LessonDetailClient
      lesson={lesson}
      course={course}
      prevLesson={prevLesson ? { slug: prevLesson.slug, title: prevLesson.title } : undefined}
      nextLesson={nextLesson ? { slug: nextLesson.slug, title: nextLesson.title } : undefined}
      video={video}
      relatedLessons={relatedLessons}
    />
  );
}

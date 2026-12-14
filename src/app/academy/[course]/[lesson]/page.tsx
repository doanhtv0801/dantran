import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { translations, defaultLocale } from "@/lib/i18n";
import { getCourseBySlug } from "@/content/academy/courses";
import { getAllCoursesWithStats, getPublishedLesson } from "@/lib/academy";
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
  return {
    title: `${lesson.title} | ${t.academy.heading}`,
    description: lesson.summary,
    alternates: { canonical: `/academy/${courseSlug}/${lessonSlug}` },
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
  return <LessonDetailClient lesson={lesson} course={course} />;
}

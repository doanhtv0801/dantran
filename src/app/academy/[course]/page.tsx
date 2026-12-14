import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { translations, defaultLocale } from "@/lib/i18n";
import { COURSES } from "@/content/academy/courses";
import { getCourseWithStats } from "@/lib/academy";
import CourseDetailClient from "@/components/academy/CourseDetailClient";

const t = translations[defaultLocale];

export function generateStaticParams() {
  return COURSES.map((c) => ({ course: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ course: string }>;
}): Promise<Metadata> {
  const { course: slug } = await params;
  const course = getCourseWithStats(slug);
  if (!course) return { title: t.academy.courseNotFoundTitle };
  return {
    title: `${course.title} | ${t.academy.heading}`,
    description: course.description,
    alternates: { canonical: `/academy/${slug}` },
  };
}

export default async function CoursePage({ params }: { params: Promise<{ course: string }> }) {
  const { course: slug } = await params;
  const course = getCourseWithStats(slug);
  if (!course) notFound();
  return <CourseDetailClient course={course} />;
}

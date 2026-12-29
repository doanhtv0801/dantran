import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { translations, defaultLocale, stripBrandPrefix } from "@/lib/i18n";
import { COURSES } from "@/content/academy/courses";
import { getCourseWithStats } from "@/lib/academy";
import { resolveCourseText } from "@/lib/academy-i18n";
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
  const { title: courseTitle, description } = resolveCourseText(course, defaultLocale);
  // stripBrandPrefix for the <title> tag only — see that helper's doc
  // comment in src/lib/i18n/index.ts for the double-branding bug this
  // fixes. openGraph/twitter below intentionally keep the full heading.
  const title = `${courseTitle} | ${stripBrandPrefix(t.academy.heading)}`;
  const ogTitle = `${courseTitle} | ${t.academy.heading}`;
  const url = `https://dantran.vercel.app/academy/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: `/academy/${slug}` },
    openGraph: {
      type: "website",
      siteName: "Dan Tran",
      title: ogTitle,
      description,
      url,
      images: [
        {
          url: "https://dantran.vercel.app/opengraph-image",
          width: 1200,
          height: 630,
          alt: "Dan Tran — Building Financial Intelligence",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
    },
  };
}

export default async function CoursePage({ params }: { params: Promise<{ course: string }> }) {
  const { course: slug } = await params;
  const course = getCourseWithStats(slug);
  if (!course) notFound();
  return <CourseDetailClient course={course} />;
}

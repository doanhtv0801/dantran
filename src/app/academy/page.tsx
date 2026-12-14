import type { Metadata } from "next";
import { translations, defaultLocale } from "@/lib/i18n";
import { getAllCoursesWithStats } from "@/lib/academy";
import AcademyCatalogClient from "@/components/academy/AcademyCatalogClient";

const t = translations[defaultLocale];

export const metadata: Metadata = {
  title: t.academy.heading,
  description: t.academy.intro,
  alternates: { canonical: "/academy" },
  openGraph: {
    type: "website",
    siteName: "Dan Tran",
    title: t.academy.heading,
    description: t.academy.intro,
    url: "https://dantran.vercel.app/academy",
  },
  twitter: {
    card: "summary_large_image",
    title: t.academy.heading,
    description: t.academy.intro,
  },
};

export default function AcademyPage() {
  const courses = getAllCoursesWithStats();
  return <AcademyCatalogClient courses={courses} />;
}

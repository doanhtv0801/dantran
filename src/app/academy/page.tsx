import type { Metadata } from "next";
import { translations, defaultLocale, stripBrandPrefix } from "@/lib/i18n";
import { getAllCoursesWithStats } from "@/lib/academy";
import AcademyCatalogClient from "@/components/academy/AcademyCatalogClient";

const t = translations[defaultLocale];

export const metadata: Metadata = {
  // stripBrandPrefix avoids double-branding the <title> tag — the root
  // layout's title template already appends "| Dan Tran" (see that
  // helper's doc comment in src/lib/i18n/index.ts for the production
  // bug this fixes). openGraph/twitter below intentionally keep the
  // full, unstripped heading — those aren't run through the template.
  title: stripBrandPrefix(t.academy.heading),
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

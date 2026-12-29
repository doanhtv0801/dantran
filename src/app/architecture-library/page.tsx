import type { Metadata } from "next";
import { translations, defaultLocale } from "@/lib/i18n";
import ArchitectureLibraryClient from "@/components/architecture/ArchitectureLibraryClient";
import { getAllArchitectureEntries } from "@/lib/architecture";

const OG_IMAGE = "https://dantran.vercel.app/opengraph-image";
const t = translations[defaultLocale];

export const metadata: Metadata = {
  // No manual "| Dan Tran" here — the root layout's title template
  // already appends it; the manual suffix double-branded this page's
  // <title> tag in production (see stripBrandPrefix's doc comment in
  // src/lib/i18n/index.ts for the general fix across the site).
  // openGraph/twitter below intentionally keep the manual suffix since
  // those aren't run through the root template.
  title: t.architectureLibrary.heading,
  description: t.architectureLibrary.intro,
  alternates: { canonical: "/architecture-library" },
  openGraph: {
    type: "website",
    siteName: "Dan Tran",
    title: `${t.architectureLibrary.heading} | Dan Tran`,
    description: t.architectureLibrary.intro,
    url: "https://dantran.vercel.app/architecture-library",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Dan Tran — Architecture Library" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${t.architectureLibrary.heading} | Dan Tran`,
    description: t.architectureLibrary.intro,
    images: [OG_IMAGE],
  },
};

export default function ArchitectureLibraryPage() {
  return <ArchitectureLibraryClient entries={getAllArchitectureEntries()} />;
}

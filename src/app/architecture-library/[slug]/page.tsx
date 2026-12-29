import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArchitectureDetailClient from "@/components/architecture/ArchitectureDetailClient";
import { resolveArchitectureEntryText } from "@/lib/architecture-i18n";
import { defaultLocale } from "@/lib/i18n";
import {
  getAvailableArchitectureEntries,
  getArchitectureEntryBySlug,
  getArchitectureEntryHtml,
  hasArchitectureEntryTranslation,
} from "@/lib/architecture";

const OG_IMAGE = "https://dantran.vercel.app/opengraph-image";

export function generateStaticParams() {
  return getAvailableArchitectureEntries().map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getArchitectureEntryBySlug(slug);
  if (!entry || entry.status !== "available") return { title: "Not found" };
  // Metadata is static per route (no runtime locale), so it resolves
  // against defaultLocale — same trade-off as every other static-metadata
  // page in this codebase (see src/app/academy/[course]/[lesson]/page.tsx).
  const { title: entryTitle, summary } = resolveArchitectureEntryText(entry, defaultLocale);
  // No manual "| Dan Tran" on `title` — the root layout's title template
  // already appends it; the manual suffix double-branded this page's
  // <title> tag in production (see stripBrandPrefix's doc comment in
  // src/lib/i18n/index.ts for the general fix across the site).
  // openGraph/twitter intentionally keep the manual suffix (ogTitle).
  const title = `${entry.id} — ${entryTitle}`;
  const ogTitle = `${title} | Dan Tran`;
  const url = `https://dantran.vercel.app/architecture-library/${slug}`;
  return {
    title,
    description: summary,
    alternates: { canonical: `/architecture-library/${slug}` },
    openGraph: {
      type: "website",
      siteName: "Dan Tran",
      title: ogTitle,
      description: summary,
      url,
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Dan Tran — Architecture Library" }],
    },
    twitter: { card: "summary_large_image", title: ogTitle, description: summary },
  };
}

export default async function ArchitectureDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getArchitectureEntryBySlug(slug);
  if (!entry || entry.status !== "available") notFound();
  const htmlEn = getArchitectureEntryHtml(entry, "en");
  const htmlVi = getArchitectureEntryHtml(entry, "vi");
  if (!htmlEn) notFound();
  return (
    <ArchitectureDetailClient
      entry={entry}
      htmlEn={htmlEn}
      htmlVi={htmlVi}
      hasViTranslation={hasArchitectureEntryTranslation(entry)}
    />
  );
}

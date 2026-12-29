import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArchitectureDetailClient from "@/components/architecture/ArchitectureDetailClient";
import {
  getAvailableArchitectureEntries,
  getArchitectureEntryBySlug,
  getArchitectureEntryHtml,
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
  if (!entry || entry.status !== "available") return { title: "Not found | Dan Tran" };
  const title = `${entry.id} — ${entry.title} | Dan Tran`;
  const url = `https://dantran.vercel.app/architecture-library/${slug}`;
  return {
    title,
    description: entry.summary,
    alternates: { canonical: `/architecture-library/${slug}` },
    openGraph: {
      type: "website",
      siteName: "Dan Tran",
      title,
      description: entry.summary,
      url,
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Dan Tran — Architecture Library" }],
    },
    twitter: { card: "summary_large_image", title, description: entry.summary },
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
  const html = getArchitectureEntryHtml(entry);
  if (!html) notFound();
  return <ArchitectureDetailClient entry={entry} html={html} />;
}

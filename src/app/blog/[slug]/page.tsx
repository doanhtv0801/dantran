import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { translations } from "@/lib/i18n";
import BlogPostClient from "@/components/blog/BlogPostClient";
import CompanyDirectoryTable from "@/components/blog/CompanyDirectoryTable";
import SegmentBreakdownList from "@/components/blog/SegmentBreakdownList";
import { blogSlugs, getPostBySlug, getRelatedPosts } from "@/lib/blog";
import { safeJsonLdString } from "@/lib/json-ld";

const DEFAULT_OG_IMAGE = "https://dantran.vercel.app/opengraph-image";

export function generateStaticParams() {
  return blogSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  // This route is the fixed-English canonical article page (its
  // Vietnamese counterpart is /vi/blog/[slug]), so it must always read
  // the English translation regardless of the site-wide default locale
  // — see the matching fix/comment in ../page.tsx.
  const tr = post.translations.en;
  const url = `https://dantran.vercel.app/blog/${slug}`;
  const ogImage = post.coverImage ?? DEFAULT_OG_IMAGE;

  return {
    title: tr.title,
    description: tr.excerpt,
    alternates: {
      canonical: `/blog/${slug}`,
      // Reciprocal hreflang only when a real Vietnamese translation
      // exists for this slug — an untranslated article has no indexable
      // VI counterpart to point to yet.
      ...(post.translations.vi ? { languages: { en: `/blog/${slug}`, vi: `/vi/blog/${slug}` } } : {}),
    },
    openGraph: {
      type: "article",
      siteName: "Dan Tran",
      title: tr.title,
      description: tr.excerpt,
      url,
      publishedTime: post.date,
      // Fixes the site-wide gap: an openGraph object without an explicit
      // images field loses Next.js's automatic opengraph-image.tsx
      // fallback entirely (logged in the project's open-followups doc).
      ...(post.updatedDate ? { modifiedTime: post.updatedDate } : {}),
      images: [{ url: ogImage, width: 1200, height: 630, alt: tr.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: tr.title,
      description: tr.excerpt,
      images: [ogImage],
    },
  };
}

function articleJsonLd(post: NonNullable<ReturnType<typeof getPostBySlug>>, title: string, excerpt: string, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description: excerpt,
    datePublished: post.date,
    dateModified: post.updatedDate ?? post.date,
    author: { "@type": "Person", name: "Dan Tran" },
    image: post.coverImage ?? DEFAULT_OG_IMAGE,
    mainEntityOfPage: url,
    inLanguage: "en",
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const tr = post.translations.en;
  const url = `https://dantran.vercel.app/blog/${slug}`;
  const jsonLd = articleJsonLd(post, tr.title, tr.excerpt, url);

  // Resolved here, server-side, with access to the full (server-only)
  // post index — BlogPostClient itself must never import @/lib/blog, so
  // this already-published-only data is passed down as a plain prop.
  const relatedPosts = getRelatedPosts(post);

  // These two block types need the company-directory dataset, which
  // (like the post index above) must stay out of the client bundle. Each
  // is pre-rendered here as a Server Component and passed down as a
  // React-element slot, only when this post's own content actually uses
  // that block — so a post without either one doesn't pay for them.
  const usesCompanyDirectory = tr.content.some((b) => b.type === "company-directory");
  const usesSegmentBreakdown = tr.content.some((b) => b.type === "segment-breakdown");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLdString(jsonLd) }}
      />
      <BlogPostClient
        post={post}
        localeOverride={{ locale: "en", t: translations.en }}
        relatedPosts={relatedPosts}
        companyDirectorySlot={usesCompanyDirectory ? <CompanyDirectoryTable /> : undefined}
        segmentBreakdownSlot={usesSegmentBreakdown ? <SegmentBreakdownList /> : undefined}
        alternateLanguageHref={post.translations.vi ? `/vi/blog/${slug}` : undefined}
      />
    </>
  );
}

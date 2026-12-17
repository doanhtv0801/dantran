import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { defaultLocale } from "@/lib/i18n";
import BlogPostClient from "@/components/blog/BlogPostClient";
import { blogSlugs, getPostBySlug } from "@/lib/blog";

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

  const tr = post.translations[defaultLocale] ?? post.translations.en;
  const url = `https://dantran.vercel.app/blog/${slug}`;
  const ogImage = post.coverImage ?? DEFAULT_OG_IMAGE;

  return {
    title: tr.title,
    description: tr.excerpt,
    alternates: { canonical: `/blog/${slug}` },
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

  const tr = post.translations[defaultLocale] ?? post.translations.en;
  const url = `https://dantran.vercel.app/blog/${slug}`;
  const jsonLd = articleJsonLd(post, tr.title, tr.excerpt, url);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogPostClient post={post} />
    </>
  );
}

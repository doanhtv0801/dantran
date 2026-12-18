import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { translations } from "@/lib/i18n";
import BlogPostClient from "@/components/blog/BlogPostClient";
import CompanyDirectoryTable from "@/components/blog/CompanyDirectoryTable";
import SegmentBreakdownList from "@/components/blog/SegmentBreakdownList";
import { blogSlugs, getPostBySlug, getRelatedPosts } from "@/lib/blog";
import { safeJsonLdString } from "@/lib/json-ld";
import { Container } from "@/components/ui";

const DEFAULT_OG_IMAGE = "https://dantran.vercel.app/opengraph-image";
const t = translations.vi;

// Generated for every published English slug (not only the ones with a
// Vietnamese translation yet) so a direct link or bookmark to
// /vi/blog/<slug> for an existing-but-untranslated article renders the
// "not yet translated" notice below (brief §7) instead of a bare 404 —
// the article genuinely exists, it just isn't in Vietnamese yet.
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

  const viTr = post.translations.vi;

  // No Vietnamese translation yet: a thin, honest notice page — kept out
  // of search indexing (nothing here is unique, translated content) and
  // canonicalized to the real English article rather than claiming to be
  // its own indexable page.
  if (!viTr) {
    return {
      title: `${t.blog.notYetTranslatedLabel ?? "Not yet translated"} — ${post.translations.en.title}`,
      description: t.blog.notYetTranslatedBody,
      alternates: { canonical: `/blog/${slug}` },
      robots: { index: false, follow: true },
    };
  }

  const url = `https://dantran.vercel.app/vi/blog/${slug}`;
  const ogImage = post.coverImage ?? DEFAULT_OG_IMAGE;

  return {
    title: viTr.title,
    description: viTr.excerpt,
    alternates: {
      canonical: `/vi/blog/${slug}`,
      languages: { en: `/blog/${slug}`, vi: `/vi/blog/${slug}` },
    },
    openGraph: {
      type: "article",
      siteName: "Dan Tran",
      title: viTr.title,
      description: viTr.excerpt,
      url,
      publishedTime: post.date,
      ...(post.updatedDate ? { modifiedTime: post.updatedDate } : {}),
      images: [{ url: ogImage, width: 1200, height: 630, alt: viTr.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: viTr.title,
      description: viTr.excerpt,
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
    inLanguage: "vi",
  };
}

export default async function VietnameseBlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const viTr = post.translations.vi;

  // Article exists and is published, but has no Vietnamese translation
  // yet — per brief §7, communicate that plainly rather than silently
  // falling back to English content under a /vi/ URL, and rather than a
  // bare 404 (the article is real; it just isn't translated yet).
  if (!viTr) {
    const enTr = post.translations.en;
    return (
      <section className="pt-36 pb-20 sm:pt-44 sm:pb-28">
        <Container className="max-w-2xl">
          <Link href="/vi/blog" className="text-sm font-semibold text-brand hover:text-foreground transition-colors">
            {t.blog.backLabel}
          </Link>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold mt-6">
            {t.blog.notYetTranslatedLabel ?? "Chưa có bản dịch tiếng Việt"}
          </h1>
          <p className="text-base text-foreground/80 leading-relaxed mt-4">
            {t.blog.notYetTranslatedBody}
          </p>
          <Link
            href={`/blog/${slug}`}
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
          >
            {enTr.title} ({t.blog.viewInEnglishLabel ?? "English"})
          </Link>
        </Container>
      </section>
    );
  }

  const url = `https://dantran.vercel.app/vi/blog/${slug}`;
  const jsonLd = articleJsonLd(post, viTr.title, viTr.excerpt, url);
  const relatedPosts = getRelatedPosts(post);

  const usesCompanyDirectory = viTr.content.some((b) => b.type === "company-directory");
  const usesSegmentBreakdown = viTr.content.some((b) => b.type === "segment-breakdown");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLdString(jsonLd) }}
      />
      <BlogPostClient
        post={post}
        relatedPosts={relatedPosts}
        companyDirectorySlot={usesCompanyDirectory ? <CompanyDirectoryTable locale="vi" /> : undefined}
        segmentBreakdownSlot={usesSegmentBreakdown ? <SegmentBreakdownList locale="vi" /> : undefined}
        localeOverride={{ locale: "vi", t }}
        basePath="/vi/blog"
        backHref="/vi/blog"
        alternateLanguageHref={`/blog/${slug}`}
      />
    </>
  );
}

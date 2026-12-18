import type { Metadata } from "next";
import { translations } from "@/lib/i18n";
import BlogListClient from "@/components/blog/BlogListClient";
import { blogPosts } from "@/lib/blog";

const t = translations.vi;

// Only posts that are both published (blogPosts is already published-only
// — see src/lib/blog/index.ts) AND have a real Vietnamese translation are
// ever listed here — per the brief's safeguard that an EN-only article
// should never appear to have Vietnamese content it doesn't have. A
// reader following a direct link to an untranslated slug under /vi/blog
// still gets a clear "not yet translated" notice from the [slug] route,
// rather than this list silently omitting it with no explanation.
const viPosts = blogPosts.filter((p) => Boolean(p.translations.vi));

export const metadata: Metadata = {
  title: t.blog.heading,
  description: t.blog.subtitle,
  alternates: {
    canonical: "/vi/blog",
    languages: { en: "/blog", vi: "/vi/blog" },
  },
  openGraph: {
    type: "website",
    siteName: "Dan Tran",
    title: t.blog.heading,
    description: t.blog.subtitle,
    url: "https://dantran.vercel.app/vi/blog",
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
    title: t.blog.heading,
    description: t.blog.subtitle,
    images: ["https://dantran.vercel.app/opengraph-image"],
  },
};

export default function VietnameseBlogPage() {
  return (
    <BlogListClient
      posts={viPosts}
      localeOverride={{ locale: "vi", t }}
      basePath="/vi/blog"
      alternateLanguageHref="/blog"
    />
  );
}

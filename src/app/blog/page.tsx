import type { Metadata } from "next";
import { translations, defaultLocale } from "@/lib/i18n";
import BlogListClient from "@/components/blog/BlogListClient";
import { blogPosts } from "@/lib/blog";

const t = translations[defaultLocale];

export const metadata: Metadata = {
  title: t.blog.heading,
  description: t.blog.subtitle,
  alternates: {
    canonical: "/blog",
    languages: { en: "/blog", vi: "/vi/blog" },
  },
  openGraph: {
    type: "website",
    siteName: "Dan Tran",
    title: t.blog.heading,
    description: t.blog.subtitle,
    url: "https://dantran.vercel.app/blog",
    // Fixes the site-wide gap: an openGraph object without an explicit
    // images field loses Next.js's automatic opengraph-image.tsx
    // fallback entirely (logged in the project's open-followups doc).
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

export default function BlogPage() {
  return <BlogListClient posts={blogPosts} localeOverride={{ locale: "en", t }} alternateLanguageHref="/vi/blog" />;
}

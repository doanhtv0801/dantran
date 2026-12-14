import type { Metadata } from "next";
import { translations, defaultLocale } from "@/lib/i18n";
import BlogListClient from "@/components/blog/BlogListClient";

const t = translations[defaultLocale];

export const metadata: Metadata = {
  title: t.blog.heading,
  description: t.blog.subtitle,
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    siteName: "Dan Tran",
    title: t.blog.heading,
    description: t.blog.subtitle,
    url: "https://dantran.vercel.app/blog",
  },
  twitter: {
    card: "summary_large_image",
    title: t.blog.heading,
    description: t.blog.subtitle,
  },
};

export default function BlogPage() {
  return <BlogListClient />;
}

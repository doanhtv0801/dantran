import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { defaultLocale } from "@/lib/i18n";
import BlogPostClient from "@/components/blog/BlogPostClient";
import { blogSlugs, getPostBySlug } from "@/lib/blog";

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

  const tr = post.translations[defaultLocale];
  const url = `https://dantran.vercel.app/blog/${slug}`;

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
      ...(post.coverImage ? { images: [post.coverImage] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: tr.title,
      description: tr.excerpt,
    },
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

  return <BlogPostClient post={post} />;
}

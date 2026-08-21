import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BlogPostClient from "@/components/blog/BlogPostClient";
import { blogSlugs, getPostBySlug } from "@/lib/blog";

export function generateStaticParams() {
  return blogSlugs.map((slug) => ({ slug }));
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

  return (
    <div className="flex flex-col flex-1">
      <Header />
      <main className="flex-1">
        <BlogPostClient post={post} />
      </main>
      <Footer />
    </div>
  );
}

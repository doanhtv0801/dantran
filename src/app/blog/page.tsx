import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BlogListClient from "@/components/blog/BlogListClient";

export default function BlogPage() {
  return (
    <div className="flex flex-col flex-1">
      <Header />
      <main className="flex-1">
        <BlogListClient />
      </main>
      <Footer />
    </div>
  );
}

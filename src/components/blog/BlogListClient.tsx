"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { blogPosts } from "@/lib/blog";
import { Container, Eyebrow, SectionHeading, Tag } from "../ui";

const INTL_LOCALE: Record<string, string> = {
  en: "en-US",
  vi: "vi-VN",
  ja: "ja-JP",
  zh: "zh-CN",
};

export default function BlogListClient() {
  const { t, locale } = useLanguage();
  const { blog } = t;

  return (
    <section className="pt-36 pb-20 sm:pt-44 sm:pb-28">
      <Container>
        <Eyebrow label={blog.label} text={blog.heading} />
        <SectionHeading className="mb-4">{blog.heading}</SectionHeading>
        <p className="text-base sm:text-lg text-foreground/70 mb-14 max-w-2xl">{blog.subtitle}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
          {blogPosts.map((post) => {
            const tr = post.translations[locale];
            const dateLabel = new Intl.DateTimeFormat(INTL_LOCALE[locale] ?? "en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            }).format(new Date(post.date));

            return (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col rounded-2xl border border-border bg-white p-6 sm:p-8 hover:border-brand transition-colors"
              >
                <span className="text-xs text-muted">{dateLabel}</span>
                <h3 className="font-display text-xl font-semibold mt-3">{tr.title}</h3>
                <p className="text-base text-foreground/80 leading-relaxed mt-3 flex-1">
                  {tr.excerpt}
                </p>
                <div className="flex flex-wrap gap-2 mt-5">
                  {tr.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand group-hover:gap-2.5 transition-all">
                  {blog.readMoreLabel}
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                    <path
                      d="M3 11L11 3M11 3H5M11 3V9"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { BlogPostEntry } from "@/types/blog";
import { Container, Tag } from "../ui";

const INTL_LOCALE: Record<string, string> = {
  en: "en-US",
  vi: "vi-VN",
  ja: "ja-JP",
  zh: "zh-CN",
};

export default function BlogPostClient({ post }: { post: BlogPostEntry }) {
  const { t, locale } = useLanguage();
  const tr = post.translations[locale];

  const dateLabel = new Intl.DateTimeFormat(INTL_LOCALE[locale] ?? "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(post.date));

  return (
    <article className="pt-36 pb-20 sm:pt-44 sm:pb-28">
      <Container className="max-w-3xl">
        <Link
          href="/blog"
          className="text-sm font-semibold text-brand hover:text-foreground transition-colors"
        >
          {t.blog.backLabel}
        </Link>

        <p className="text-sm text-muted mt-8">{dateLabel}</p>
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight mt-3">
          {tr.title}
        </h1>

        <div className="flex flex-wrap gap-2 mt-6">
          {tr.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>

        <div className="mt-10 space-y-6">
          {tr.content.map((block, i) => {
            if (block.type === "paragraph") {
              return (
                <p key={i} className="text-base sm:text-lg text-foreground/80 leading-relaxed">
                  {block.text}
                </p>
              );
            }
            if (block.type === "heading") {
              return (
                <h2 key={i} className="font-display text-xl sm:text-2xl font-semibold pt-4">
                  {block.text}
                </h2>
              );
            }
            if (block.type === "list") {
              return (
                <ul key={i} className="space-y-2 list-disc pl-5">
                  {block.items.map((item, j) => (
                    <li key={j} className="text-base sm:text-lg text-foreground/80 leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              );
            }
            if (block.type === "quote") {
              return (
                <blockquote
                  key={i}
                  className="border-l-2 border-brand pl-5 text-base sm:text-lg italic text-foreground/70"
                >
                  {block.text}
                </blockquote>
              );
            }
            return null;
          })}
        </div>
      </Container>
    </article>
  );
}

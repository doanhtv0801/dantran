"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { BlogPostEntry } from "@/types/blog";
import { getRelatedPosts, estimateReadingMinutes } from "@/lib/blog";
import { Container, Tag, RelatedContent } from "../ui";
import CompanyDirectoryTable from "./CompanyDirectoryTable";

const INTL_LOCALE: Record<string, string> = {
  en: "en-US",
  vi: "vi-VN",
  ja: "ja-JP",
  zh: "zh-CN",
};

export default function BlogPostClient({ post }: { post: BlogPostEntry }) {
  const { t, locale } = useLanguage();
  const { blog } = t;
  const tr = post.translations[locale] ?? post.translations.en;
  const readingMinutes = estimateReadingMinutes(tr.content);
  const relatedPosts = getRelatedPosts(post);

  const formatDate = (iso: string) =>
    new Intl.DateTimeFormat(INTL_LOCALE[locale] ?? "en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(new Date(iso));

  return (
    <article className="pt-36 pb-20 sm:pt-44 sm:pb-28">
      <Container className="max-w-3xl">
        <Link
          href="/blog"
          className="text-sm font-semibold text-brand hover:text-foreground transition-colors"
        >
          {t.blog.backLabel}
        </Link>

        <div className="flex flex-wrap items-center gap-2 text-sm text-muted mt-8">
          <span>{formatDate(post.date)}</span>
          {post.updatedDate && (
            <>
              <span aria-hidden>·</span>
              <span>{blog.updatedLabel.replace("{date}", formatDate(post.updatedDate))}</span>
            </>
          )}
          <span aria-hidden>·</span>
          <span>{blog.readingMinutesLabel.replace("{n}", String(readingMinutes))}</span>
        </div>

        <span className="mt-3 inline-block text-xs font-semibold uppercase tracking-wide text-brand">
          {blog.categories[post.category]}
        </span>

        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight mt-2">
          {tr.title}
        </h1>
        {post.japaneseTitle && (
          <p className="text-base text-muted mt-2">{post.japaneseTitle}</p>
        )}

        <div className="flex flex-wrap gap-2 mt-6">
          {tr.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>

        <div className="mt-10 space-y-6 break-words">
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
            if (block.type === "table") {
              return (
                <div key={i} className="rounded-xl border border-border">
                  <table className="block max-w-full overflow-x-auto text-sm">
                    <thead>
                      <tr className="bg-surface text-left">
                        {block.headers.map((h, hi) => (
                          <th key={hi} className="px-4 py-3 font-semibold whitespace-nowrap">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {block.rows.map((row, ri) => (
                        <tr key={ri} className="border-t border-border align-top">
                          {row.map((cell, ci) => (
                            <td key={ci} className="px-4 py-3 text-foreground/80">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            }
            if (block.type === "company-directory") {
              return <CompanyDirectoryTable key={i} />;
            }
            return null;
          })}
        </div>

        {post.relatedAcademyLinks && post.relatedAcademyLinks.length > 0 && (
          <RelatedContent
            heading={blog.relatedAcademyLabel}
            items={post.relatedAcademyLinks.map((l) => ({ title: l.title, href: l.href }))}
          />
        )}

        {relatedPosts.length > 0 && (
          <RelatedContent
            heading={blog.relatedArticlesLabel}
            items={relatedPosts.map((p) => ({
              title: (p.translations[locale] ?? p.translations.en).title,
              href: `/blog/${p.slug}`,
            }))}
          />
        )}
      </Container>
    </article>
  );
}

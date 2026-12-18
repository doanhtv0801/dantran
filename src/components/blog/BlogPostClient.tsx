"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { BlogPostEntry } from "@/types/blog";
import { estimateReadingMinutes } from "@/lib/blog/utils";
import { Locale } from "@/lib/i18n";
import { Content } from "@/types/content";
import { Container, Tag, RelatedContent } from "../ui";

const INTL_LOCALE: Record<string, string> = {
  en: "en-US",
  vi: "vi-VN",
  ja: "ja-JP",
  zh: "zh-CN",
};

export default function BlogPostClient({
  post,
  relatedPosts,
  companyDirectorySlot,
  segmentBreakdownSlot,
  localeOverride,
  basePath = "/blog",
  backHref = "/blog",
  alternateLanguageHref,
}: {
  post: BlogPostEntry;
  // Resolved server-side (getRelatedPosts touches the server-only post
  // index) and passed down as plain, already-published data — this
  // component must never import @/lib/blog itself. See the SERVER-ONLY
  // note at the top of src/lib/blog/index.ts.
  relatedPosts: BlogPostEntry[];
  // Pre-rendered server-side (CompanyDirectoryTable/SegmentBreakdownList
  // read the company dataset) and passed down as React elements, so that
  // data never needs to ship as client JavaScript either. Only present
  // when the post's content actually uses that block type.
  companyDirectorySlot?: ReactNode;
  segmentBreakdownSlot?: ReactNode;
  // `localeOverride` lets a Server Component (src/app/vi/blog/[slug]/page.tsx)
  // force deterministic Vietnamese SSR — chrome strings and content
  // selection — independent of the visitor's client-side stored locale.
  // Additive and optional: /blog/[slug]/page.tsx omits it entirely and
  // keeps its exact original behavior. `basePath`/`backHref` let related-
  // article and back links point within the /vi/blog subtree instead.
  // `alternateLanguageHref`, when present, renders a small EN/VI switcher
  // link to this same article's equivalent URL in the other language.
  localeOverride?: { locale: Locale; t: Content };
  basePath?: string;
  backHref?: string;
  alternateLanguageHref?: string;
}) {
  const clientLanguage = useLanguage();
  const locale = localeOverride?.locale ?? clientLanguage.locale;
  const t = localeOverride?.t ?? clientLanguage.t;
  const { blog } = t;
  const tr = post.translations[locale] ?? post.translations.en;
  // estimateReadingMinutes is a pure function with no post-file import —
  // safe to call here client-side, since tr.content is already this
  // specific published post's own data, already present as a prop.
  const readingMinutes = estimateReadingMinutes(tr.content);

  const formatDate = (iso: string) =>
    new Intl.DateTimeFormat(INTL_LOCALE[locale] ?? "en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(new Date(iso));

  return (
    <article className="pt-36 pb-20 sm:pt-44 sm:pb-28">
      <Container className="max-w-3xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href={backHref}
            className="text-sm font-semibold text-brand hover:text-foreground transition-colors"
          >
            {blog.backLabel}
          </Link>
          {alternateLanguageHref && (
            <Link
              href={alternateLanguageHref}
              className="text-sm font-semibold text-foreground/60 hover:text-brand transition-colors"
            >
              {locale === "vi" ? blog.viewInEnglishLabel ?? "English" : blog.viewInVietnameseLabel ?? "Tiếng Việt"}
            </Link>
          )}
        </div>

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
              return <div key={i}>{companyDirectorySlot}</div>;
            }
            if (block.type === "segment-breakdown") {
              return <div key={i}>{segmentBreakdownSlot}</div>;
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
              href: `${basePath}/${p.slug}`,
            }))}
          />
        )}
      </Container>
    </article>
  );
}

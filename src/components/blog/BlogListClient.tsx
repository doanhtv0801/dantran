"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { normalizeBlogSearch } from "@/lib/blog/route-locale";
import { useLanguage } from "@/context/LanguageContext";
import { estimateReadingMinutes } from "@/lib/blog/utils";
import { BLOG_CATEGORIES, BlogPostEntry } from "@/types/blog";
import { Locale } from "@/lib/i18n";
import { Content } from "@/types/content";
import { Container, Eyebrow, SectionHeading, Tag, StatusLabel } from "../ui";

const INTL_LOCALE: Record<string, string> = {
  en: "en-US",
  vi: "vi-VN",
  ja: "ja-JP",
  zh: "zh-CN",
};

// Receives already-filtered, already-published posts as a prop from
// src/app/blog/page.tsx (a Server Component) — this component must never
// import @/lib/blog itself, which would pull every draft's full text
// into the public client JS bundle. See the SERVER-ONLY note at the top
// of src/lib/blog/index.ts.
//
// `localeOverride` lets a Server Component (src/app/vi/blog/page.tsx)
// force deterministic Vietnamese SSR — chrome strings and content
// selection — independent of the visitor's client-side stored locale
// preference from useLanguage(). Both public EN/VI routes provide an
// explicit override so the content always agrees with its canonical URL.
// `basePath` (default "/blog")
// lets article links point at "/vi/blog" instead when overridden.
export default function BlogListClient({
  posts,
  localeOverride,
  basePath = "/blog",
  alternateLanguageHref,
}: {
  posts: BlogPostEntry[];
  localeOverride?: { locale: Locale; t: Content };
  basePath?: string;
  // When present, renders a small, visible EN/VI switcher link to the
  // other language's blog listing (e.g. "/blog" <-> "/vi/blog").
  alternateLanguageHref?: string;
}) {
  const clientLanguage = useLanguage();
  const locale = localeOverride?.locale ?? clientLanguage.locale;
  const t = localeOverride?.t ?? clientLanguage.t;
  const { blog } = t;
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  const featuredPost = posts.find((p) => p.featured);

  // The featured post stays reachable through category filtering and
  // search too (not hidden the moment a filter/query is active) — the
  // Research Quality Review found it was previously excluded from
  // regularPosts entirely, making it undiscoverable by category or
  // search once a reader moved past the always-visible featured card.
  const regularPosts = useMemo(
    () => (activeCategory || query.trim() ? posts : posts.filter((p) => p.slug !== featuredPost?.slug)),
    [posts, activeCategory, query, featuredPost]
  );

  // Only show category filters for categories that actually have at
  // least one published post — an empty filter button is noise, not a
  // feature.
  const availableCategories = useMemo(
    () => BLOG_CATEGORIES.filter((cat) => posts.some((p) => p.category === cat)),
    [posts]
  );

  const filteredPosts = useMemo(() => {
    const q = normalizeBlogSearch(query);
    return regularPosts.filter((post) => {
      if (activeCategory && post.category !== activeCategory) return false;
      if (!q) return true;
      const tr = post.translations[locale] ?? post.translations.en;
      const haystack = normalizeBlogSearch([tr.title, tr.excerpt, ...tr.tags].join(" "));
      return haystack.includes(q);
    });
  }, [regularPosts, activeCategory, query, locale]);

  function formatDate(dateStr: string) {
    return new Intl.DateTimeFormat(INTL_LOCALE[locale] ?? "en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(new Date(dateStr));
  }

  return (
    <section className="pt-36 pb-20 sm:pt-44 sm:pb-28">
      <Container>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <Eyebrow label={blog.label} text={blog.heading} />
            <SectionHeading className="mb-4">{blog.heading}</SectionHeading>
          </div>
          {alternateLanguageHref && (
            <Link
              href={alternateLanguageHref}
              className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3.5 py-1.5 text-sm font-semibold text-foreground/70 hover:border-brand hover:text-brand transition-colors"
            >
              {locale === "vi" ? blog.viewInEnglishLabel ?? "English" : blog.viewInVietnameseLabel ?? "Tiếng Việt"}
            </Link>
          )}
        </div>
        <p className="text-base sm:text-lg text-foreground/70 mb-10 max-w-2xl">{blog.subtitle}</p>

        {/* The pinned featured card is shown only in the default,
            unfiltered view — the same condition regularPosts itself uses
            to decide whether to exclude the featured post from the grid.
            Once a category filter or search query is active, the
            featured post (now included in regularPosts so it stays
            discoverable) appears only as an ordinary card in the grid
            below, never pinned here too, so it's never shown twice at
            once. */}
        {featuredPost && !activeCategory && !query.trim() && (
          <Link
            href={`${basePath}/${featuredPost.slug}`}
            className="group block rounded-2xl border border-brand/30 bg-brand-soft/40 p-6 sm:p-8 mb-12 hover:border-brand transition-colors"
          >
            <StatusLabel status="available">{blog.featuredLabel}</StatusLabel>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold mt-4 group-hover:text-brand transition-colors">
              {(featuredPost.translations[locale] ?? featuredPost.translations.en).title}
            </h3>
            <p className="text-base text-foreground/80 leading-relaxed mt-3 max-w-2xl">
              {(featuredPost.translations[locale] ?? featuredPost.translations.en).excerpt}
            </p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
              {blog.readMoreLabel}
            </span>
          </Link>
        )}

        {availableCategories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            <button
              type="button"
              onClick={() => setActiveCategory(null)}
              aria-pressed={activeCategory === null}
              className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                activeCategory === null
                  ? "border-brand bg-brand-soft text-brand ring-2 ring-brand/40 ring-offset-1"
                  : "border-border text-foreground/70 bg-white hover:border-brand"
              }`}
            >
              {blog.allCategoriesLabel}
            </button>
            {availableCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                aria-pressed={activeCategory === cat}
                className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? "border-brand bg-brand-soft text-brand ring-2 ring-brand/40 ring-offset-1"
                    : "border-border text-foreground/70 bg-white hover:border-brand"
                }`}
              >
                {blog.categories[cat]}
              </button>
            ))}
          </div>
        )}

        <div className="mb-10 max-w-md">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={blog.searchPlaceholder}
            className="w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm text-foreground placeholder:text-muted focus:border-brand focus:outline-none"
            aria-label={blog.searchPlaceholder}
          />
        </div>

        {/* An empty filteredPosts can mean two different things: a real
            search/filter that matched nothing (show the honest no-results
            message), or simply that the only published post is already
            shown above as the pinned featured card, with nothing left for
            the regular grid (show neither a message nor an empty grid). */}
        {filteredPosts.length === 0 ? (
          (activeCategory || query.trim()) && (
            <p className="text-base text-muted">{blog.noResultsLabel}</p>
          )
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {filteredPosts.map((post) => {
              const tr = post.translations[locale] ?? post.translations.en;
              const readingMinutes = estimateReadingMinutes(tr.content);

              return (
                <Link
                  key={post.slug}
                  href={`${basePath}/${post.slug}`}
                  className="group flex flex-col rounded-2xl border border-border bg-white p-6 sm:p-8 hover:border-brand transition-colors"
                >
                  <div className="flex items-center gap-2 text-xs text-muted">
                    <span>{formatDate(post.date)}</span>
                    <span aria-hidden>·</span>
                    <span>{blog.readingMinutesLabel.replace("{n}", String(readingMinutes))}</span>
                  </div>
                  <span className="mt-2 inline-block w-fit text-[11px] font-semibold uppercase tracking-wide text-brand">
                    {blog.categories[post.category]}
                  </span>
                  <h3 className="font-display text-xl font-semibold mt-2">{tr.title}</h3>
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
        )}
      </Container>
    </section>
  );
}

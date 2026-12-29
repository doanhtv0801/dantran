import en from "./en";
import vi from "./vi";
import ja from "./ja";
import zh from "./zh";
import type { Content } from "@/types/content";

export type Locale = "en" | "vi" | "ja" | "zh";

export const locales: Locale[] = ["en", "vi", "ja", "zh"];

export const localeLabels: Record<Locale, string> = {
  en: "EN",
  vi: "VI",
  ja: "JA",
  zh: "中文",
};

export const translations: Record<Locale, Content> = { en, vi, ja, zh };

// 2027 Vietnamese-first round: Vietnamese is now the site's default
// language for any visitor with no explicit stored preference, per the
// "PORTFOLIO 2027" brief's explicit requirement. Browser Accept-Language
// is deliberately never consulted anywhere in this codebase, so this
// constant alone — not detected browser settings — decides the default.
// See docs/I18N_ARCHITECTURE.md for the full design and its trade-offs.
export const defaultLocale: Locale = "vi";

/**
 * Strips the literal "Dan Tran — " (or "Dan Tran - ") prefix that a
 * section heading like `academy.heading` includes for on-page display
 * (all 4 locales use this exact format — see e.g. vi.ts's
 * "Dan Tran — Học Viện Financial AI"), for use ONLY when composing a
 * `<title>` METADATA value for a sub-page.
 *
 * Production audit finding (2027 Vietnamese localization round): the
 * root layout (src/app/layout.tsx) applies a title template
 * (`"%s | Dan Tran"`) to every page's `metadata.title`. Composing a
 * sub-page's title with the raw, already-branded heading double-branded
 * the live site's <title> tag across ~20 routes — e.g. a lesson page
 * rendered "Lesson | Dan Tran — Học Viện Financial AI | Dan Tran" in
 * production. Use this helper for `metadata.title` specifically; leave
 * `openGraph.title` / `twitter.title` using the raw, unstripped heading
 * — those are NOT run through the root template, so showing the full
 * brand there once is correct and matches this site's existing
 * convention for its already-correct static pages.
 */
export function stripBrandPrefix(heading: string): string {
  return heading.replace(/^Dan Tran\s*[—-]\s*/, "");
}

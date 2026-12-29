import en from "./en";
import vi from "./vi";
import ja from "./ja";
import zh from "./zh";
import { Content } from "@/types/content";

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

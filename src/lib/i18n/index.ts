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

export const defaultLocale: Locale = "en";

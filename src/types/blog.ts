import { Locale } from "@/lib/i18n";

export type BlogBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string };

export type BlogPostContent = {
  title: string;
  excerpt: string;
  tags: string[];
  content: BlogBlock[];
};

export type BlogPostEntry = {
  slug: string;
  date: string; // ISO date, e.g. "2026-08-21" — locale-independent
  coverImage?: string;
  translations: Record<Locale, BlogPostContent>;
};

import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import sanitizeHtml from "sanitize-html";
import { ARCHITECTURE_CATALOG, getArchitectureEntryBySlug } from "@/content/architecture/catalog";
import { LESSON_HTML_SANITIZE_OPTIONS } from "@/lib/academy";
import type { ArchitectureEntry } from "@/types/architecture";
import type { Locale } from "@/lib/i18n";

const ARCHITECTURE_DIR = path.join(process.cwd(), "src/content/architecture");

/**
 * Renders a published Architecture Library entry's Markdown to sanitized
 * HTML. Reuses the exact same sanitize-html allowlist as the Academy
 * lesson pipeline (src/lib/academy.ts's LESSON_HTML_SANITIZE_OPTIONS) —
 * not a parallel copy — so this content is covered by the same
 * scripts/test-markdown-security.mjs regression test without needing a
 * second fixture suite, and any future tightening of the allowlist
 * protects both pipelines at once.
 *
 * 2027 production-localization round: when `locale` is `"vi"` and an
 * optional `<contentFile>.vi.md` companion exists next to the English
 * source, that Vietnamese translation is rendered instead — same
 * optional-companion-file pattern as Academy lessons
 * (loadLessonTranslation() in src/lib/academy.ts). Falls back to the
 * English body when no translation exists yet, never a fabricated
 * placeholder.
 */
export function getArchitectureEntryHtml(
  entry: ArchitectureEntry,
  locale: Locale = "en"
): string | undefined {
  if (entry.status !== "available" || !entry.contentFile) return undefined;
  const englishPath = path.join(ARCHITECTURE_DIR, entry.contentFile);
  const viPath = englishPath.replace(/\.md$/, ".vi.md");
  const full = locale === "vi" && fs.existsSync(viPath) ? viPath : englishPath;
  if (!fs.existsSync(full)) return undefined;
  const raw = fs.readFileSync(full, "utf-8");
  return sanitizeHtml(marked.parse(raw, { async: false }) as string, LESSON_HTML_SANITIZE_OPTIONS);
}

/** True when a reviewed Vietnamese translation of this entry's document
 * body exists on disk (an `.vi.md` companion file next to the English
 * source) — used to decide whether to show the fallback-language notice
 * on the detail page, the same honesty mechanism Academy lessons use via
 * `translationsAvailable`. */
export function hasArchitectureEntryTranslation(entry: ArchitectureEntry): boolean {
  if (!entry.contentFile) return false;
  const viPath = path.join(ARCHITECTURE_DIR, entry.contentFile).replace(/\.md$/, ".vi.md");
  return fs.existsSync(viPath);
}

export function getAllArchitectureEntries(): ArchitectureEntry[] {
  return ARCHITECTURE_CATALOG;
}

export function getAvailableArchitectureEntries(): ArchitectureEntry[] {
  return ARCHITECTURE_CATALOG.filter((e) => e.status === "available");
}

export { getArchitectureEntryBySlug };

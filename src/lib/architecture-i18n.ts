/**
 * 2027 production-localization round: client-safe helper that picks the
 * right language variant of an Architecture Library catalog entry's
 * title/summary/originNote. Deliberately separate from
 * src/lib/architecture.ts (which reads the filesystem for the document
 * body and must stay server-only) so this can be imported directly by
 * client components like ArchitectureLibraryClient/
 * ArchitectureDetailClient without pulling `node:fs` into the browser
 * bundle. Mirrors resolveCourseText() in src/lib/academy-i18n.ts.
 *
 * Only Vietnamese has a real translation today — every other locale
 * (en/ja/zh) always resolves to the English source fields.
 */
import type { ArchitectureEntry } from "@/types/architecture";
import type { Locale } from "@/lib/i18n";

export function resolveArchitectureEntryText(
  entry: ArchitectureEntry,
  locale: Locale
): { title: string; summary: string; originNote?: string } {
  if (locale === "vi" && entry.vi) {
    return {
      title: entry.vi.title,
      summary: entry.vi.summary,
      originNote: entry.vi.originNote ?? entry.originNote,
    };
  }
  return {
    title: entry.title,
    summary: entry.summary,
    originNote: entry.originNote,
  };
}

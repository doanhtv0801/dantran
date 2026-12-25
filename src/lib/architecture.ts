import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import sanitizeHtml from "sanitize-html";
import { ARCHITECTURE_CATALOG, getArchitectureEntryBySlug } from "@/content/architecture/catalog";
import { LESSON_HTML_SANITIZE_OPTIONS } from "@/lib/academy";
import type { ArchitectureEntry } from "@/types/architecture";

const ARCHITECTURE_DIR = path.join(process.cwd(), "src/content/architecture");

/**
 * Renders a published Architecture Library entry's Markdown to sanitized
 * HTML. Reuses the exact same sanitize-html allowlist as the Academy
 * lesson pipeline (src/lib/academy.ts's LESSON_HTML_SANITIZE_OPTIONS) —
 * not a parallel copy — so this content is covered by the same
 * scripts/test-markdown-security.mjs regression test without needing a
 * second fixture suite, and any future tightening of the allowlist
 * protects both pipelines at once.
 */
export function getArchitectureEntryHtml(entry: ArchitectureEntry): string | undefined {
  if (entry.status !== "available" || !entry.contentFile) return undefined;
  const full = path.join(ARCHITECTURE_DIR, entry.contentFile);
  if (!fs.existsSync(full)) return undefined;
  const raw = fs.readFileSync(full, "utf-8");
  return sanitizeHtml(marked.parse(raw, { async: false }) as string, LESSON_HTML_SANITIZE_OPTIONS);
}

export function getAllArchitectureEntries(): ArchitectureEntry[] {
  return ARCHITECTURE_CATALOG;
}

export function getAvailableArchitectureEntries(): ArchitectureEntry[] {
  return ARCHITECTURE_CATALOG.filter((e) => e.status === "available");
}

export { getArchitectureEntryBySlug };

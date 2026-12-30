// Phase 6 quality gate (2027 Vietnamese localization round): a true
// structural key-diff across all four locale dictionaries
// (src/lib/i18n/{en,vi,ja,zh}.ts), so a new page/feature that adds a key
// to one locale's Content object but forgets the other three fails CI
// instead of silently shipping an untranslated string (which is exactly
// the shape of bug this round found twice already — the Architecture
// Library and Design Quality Hub pages, and the Lab Design Quality
// Platform page/card — all added as fully English-hardcoded JSX with no
// dictionary entries at all). This script does not catch that shape of
// bug (hardcoded JSX bypasses the dictionary entirely) — it only catches
// a key present in some locales and missing in others. The hardcoded-JSX
// shape has to be caught by code review / the broader audit instead; see
// docs/VIETNAMESE_LOCALIZATION_AUDIT.md.
//
// Deliberately NOT checking "is this value a real translation, not just
// a copy of the English string" — see src/lib/i18n/ja.ts / zh.ts, which
// intentionally keep a handful of brand names, proper nouns, and ARCH-00x
// IDs identical to the English across locales (per this round's brief:
// "proper nouns/brand/tech terms are NOT automatically errors"). A naive
// equality check would flag every one of those as a false positive.

import en from "../src/lib/i18n/en.ts";
import vi from "../src/lib/i18n/vi.ts";
import ja from "../src/lib/i18n/ja.ts";
import zh from "../src/lib/i18n/zh.ts";

const LOCALES = { en, vi, ja, zh };

/** Recursively collects every leaf key path in an object, e.g.
 * "architectureLibrary.categoryLabels.Governance". Arrays are treated as
 * leaves (their own length/contents are not further key-diffed — see
 * catalogCard.modules, a fixed-size tuple of translated strings, not a
 * set of keys), and so is any non-plain-object value. */
function collectKeyPaths(value, prefix = "", out = new Set()) {
  if (Array.isArray(value) || value === null || typeof value !== "object") {
    out.add(prefix);
    return out;
  }
  for (const [key, child] of Object.entries(value)) {
    const path = prefix ? `${prefix}.${key}` : key;
    collectKeyPaths(child, path, out);
  }
  return out;
}

const keysByLocale = Object.fromEntries(
  Object.entries(LOCALES).map(([locale, dict]) => [locale, collectKeyPaths(dict)])
);

const allKeys = new Set(Object.values(keysByLocale).flatMap((s) => [...s]));

/** Keys that src/types/content.ts marks optional (`?:`) BY DESIGN, not by
 * oversight — so their absence from some locale is correct, not a gap.
 * Currently just the four bilingual-only (en/vi) Blog UI strings: the
 * Insights blog is deliberately English/Vietnamese-only (see
 * docs/I18N_ARCHITECTURE.md's SEO section on the blog's real per-locale
 * URLs), so these have no Japanese/Chinese translation to be missing.
 * Each call site already guards with `?? "<fallback>"` for ja/zh (see
 * BlogListClient.tsx / BlogPostClient.tsx) — add a key here ONLY when
 * its Content type field is genuinely `?:` AND every read site already
 * has its own fallback; otherwise a real gap should fail this check. */
const KNOWN_OPTIONAL_KEYS = new Set([
  "blog.viewInEnglishLabel",
  "blog.viewInVietnameseLabel",
  "blog.notYetTranslatedLabel",
  "blog.notYetTranslatedBody",
]);

let issues = 0;
const missingReport = [];
for (const key of [...allKeys].sort()) {
  if (KNOWN_OPTIONAL_KEYS.has(key)) continue;
  const missingFrom = Object.keys(LOCALES).filter((locale) => !keysByLocale[locale].has(key));
  if (missingFrom.length > 0) {
    issues += 1;
    missingReport.push(`  ${key} — missing from: ${missingFrom.join(", ")}`);
  }
}

if (issues > 0) {
  console.error(`i18n key-diff FAILED — ${issues} key path(s) not present in all 4 locales:\n${missingReport.join("\n")}`);
  process.exit(1);
}

console.log(
  `i18n key-diff passed — ${allKeys.size} leaf key path(s) checked across ${Object.keys(LOCALES).length} locales (en, vi, ja, zh), 0 issues.`
);

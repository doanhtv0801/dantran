#!/usr/bin/env node
/**
 * Content metadata validation for the Academy Markdown lesson pipeline,
 * plus (added for the FinTech Market Intelligence Research Quality
 * Review) the Blog post registry and the Japan FinTech company
 * directory. Run via `npm run validate:content`. Exits non-zero (failing
 * CI / the build pipeline) if any lesson/post/company record has a
 * missing/invalid field, a duplicate id/slug, a dangling reference, or
 * (new) a hardcoded segment-count regression in article prose.
 *
 * This is a plain Node script (no ts-node/tsx needed) so it can run
 * standalone in CI. It intentionally re-implements the same checks as
 * the equivalent TypeScript modules (src/lib/academy.ts's
 * loadAllLessons(), src/lib/blog/index.ts, src/content/fintech-directory
 * /companies.ts) rather than importing them, since those are TypeScript
 * and this needs to run with zero build step.
 */
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const ROOT = process.cwd();
const LESSONS_DIR = path.join(ROOT, "src/content/academy/lessons");
const COURSES_FILE = path.join(ROOT, "src/content/academy/courses.ts");
const MASTERCLASS_ENTRIES_FILE = path.join(ROOT, "src/content/masterclasses/entries.ts");
const MASTERCLASS_SERIES_FILE = path.join(ROOT, "src/content/masterclasses/series.ts");
const MASTERCLASS_ROADMAP_FILE = path.join(ROOT, "src/content/masterclasses/roadmap.ts");
const BLOG_POSTS_DIR = path.join(ROOT, "src/lib/blog/posts");
const COMPANIES_FILE = path.join(ROOT, "src/content/fintech-directory/companies.ts");
const BLOG_TYPES_FILE = path.join(ROOT, "src/types/blog.ts");

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const URL_RE = /^https?:\/\/[^\s"]+$/;

const VALID_STATUSES = ["planned", "draft", "published", "archived"];
const VALID_DIFFICULTIES = ["beginner", "intermediate", "advanced"];
const VALID_LOCALES = ["en", "vi", "ja", "zh"];
const REQUIRED_FIELDS = [
  "id",
  "courseSlug",
  "lessonNumber",
  "slug",
  "title",
  "summary",
  "difficulty",
  "estimatedMinutes",
  "status",
  "locale",
];

function getCourseSlugs() {
  const src = fs.readFileSync(COURSES_FILE, "utf-8");
  const matches = [...src.matchAll(/slug:\s*"([^"]+)"/g)];
  return new Set(matches.map((m) => m[1]));
}

function getSeriesIds() {
  const src = fs.readFileSync(MASTERCLASS_SERIES_FILE, "utf-8");
  const matches = [...src.matchAll(/id:\s*"([^"]+)"/g)];
  return new Set(matches.map((m) => m[1]));
}

/**
 * Parses the MASTERCLASS_ENTRIES array out of entries.ts with simple
 * brace-depth tracking (not a real TS parser — same deliberate trade-off
 * as getCourseSlugs() above: this script runs standalone in CI with zero
 * build step, so it can't just `import` the TypeScript module). Only looks
 * at the array literal itself, so the IMPORT TEMPLATE example inside the
 * file's leading comment is never mistaken for a real entry.
 */
function getMasterclassEntries() {
  const src = fs.readFileSync(MASTERCLASS_ENTRIES_FILE, "utf-8");
  const marker = "MASTERCLASS_ENTRIES: MasterclassEntry[] = [";
  const start = src.indexOf(marker);
  if (start === -1) return [];
  const arrayBody = src.slice(start + marker.length);

  // depth counts { and [ together, relative to just inside the array's own
  // opening "[" (already consumed by `marker` above) — so depth === 0 means
  // "at the array's top level", where each entry object's "{" begins and
  // ends, and where the array's own closing "]" is found.
  const objectBlocks = [];
  let depth = 0;
  let current = "";
  for (const ch of arrayBody) {
    if (ch === "]" && depth === 0) break; // the array's own closing bracket
    if (ch === "{" && depth === 0) current = ""; // start of a new top-level entry
    if (ch === "{" || ch === "[") depth++;
    current += ch;
    if (ch === "}" || ch === "]") {
      depth--;
      if (ch === "}" && depth === 0) objectBlocks.push(current);
    }
  }

  const field = (block, name) => {
    const m = block.match(new RegExp(`${name}:\\s*"([^"]*)"`));
    return m ? m[1] : undefined;
  };
  const numberField = (block, name) => {
    const m = block.match(new RegExp(`${name}:\\s*(\\d+)`));
    return m ? Number(m[1]) : undefined;
  };

  return objectBlocks.map((block) => ({
    id: field(block, "id"),
    seriesId: field(block, "seriesId"),
    slug: field(block, "slug"),
    youtubeVideoId: field(block, "youtubeVideoId"),
    publishedAt: field(block, "publishedAt"),
    relatedCourseId: field(block, "relatedCourseId"),
    relatedLessonId: field(block, "relatedLessonId"),
    status: field(block, "status"),
    masterclassNumber: numberField(block, "masterclassNumber"),
  }));
}

/**
 * Parses every `relatedLessonId: "..."` occurrence out of
 * src/content/masterclasses/roadmap.ts's LEARNING_ROADMAP topics (a
 * Learning Roadmap topic's manual, reviewed pointer to a real Academy
 * lesson — see that field's doc comment in src/types/masterclass.ts).
 * Simple regex scan, same zero-build-step trade-off as the other
 * parsers in this file — good enough since the only thing this checks
 * is "does this id reference a real lesson", not the full topic shape.
 */
function getRoadmapRelatedLessonIds() {
  if (!fs.existsSync(MASTERCLASS_ROADMAP_FILE)) return [];
  const src = fs.readFileSync(MASTERCLASS_ROADMAP_FILE, "utf-8");
  return [...src.matchAll(/relatedLessonId:\s*"([^"]+)"/g)].map((m) => m[1]);
}

/**
 * Splits a TS array literal's source into its top-level object-literal
 * blocks, using simple brace/bracket-depth tracking (not a real TS
 * parser — same deliberate zero-build-step trade-off as
 * getMasterclassEntries() above). `arrayBody` is everything after the
 * array's own opening "[".
 */
function splitTopLevelObjects(arrayBody) {
  const objectBlocks = [];
  let depth = 0;
  let current = "";
  for (const ch of arrayBody) {
    if (ch === "]" && depth === 0) break;
    if (ch === "{" && depth === 0) current = "";
    if (ch === "{" || ch === "[") depth++;
    current += ch;
    if (ch === "}" || ch === "]") {
      depth--;
      if (ch === "}" && depth === 0) objectBlocks.push(current);
    }
  }
  return objectBlocks;
}

/** Extracts a quoted string array field, e.g. sources: ["a", "b"]. */
function stringArrayField(block, name) {
  const m = block.match(new RegExp(`${name}:\\s*\\[([^\\]]*)\\]`));
  if (!m) return [];
  return [...m[1].matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((mm) => mm[1]);
}

function field(block, name) {
  const m = block.match(new RegExp(`${name}:\\s*"((?:[^"\\\\]|\\\\.)*)"`));
  return m ? m[1] : undefined;
}

/**
 * Parses src/content/fintech-directory/companies.ts's FINTECH_COMPANIES
 * array into plain records, extracting just the fields this script
 * validates. Added for the Research Quality Review's instruction to
 * extend content validation beyond Academy to the Blog's company
 * directory.
 */
function getCompanyRecords() {
  if (!fs.existsSync(COMPANIES_FILE)) return [];
  const src = fs.readFileSync(COMPANIES_FILE, "utf-8");
  const marker = "FINTECH_COMPANIES: CompanyRecord[] = [";
  const start = src.indexOf(marker);
  if (start === -1) return [];
  const blocks = splitTopLevelObjects(src.slice(start + marker.length));
  return blocks.map((block) => ({
    id: field(block, "id"),
    primarySegment: field(block, "primarySegment"),
    website: field(block, "website"),
    sources: stringArrayField(block, "sources"),
    verifiedDate: field(block, "verifiedDate"),
  }));
}

/** Extracts the CompanySegment union's string literal members from
 * src/types/content... — actually defined in companies.ts itself. */
function getValidCompanySegments() {
  const src = fs.readFileSync(COMPANIES_FILE, "utf-8");
  const m = src.match(/export type CompanySegment =\s*([\s\S]*?);/);
  if (!m) return new Set();
  return new Set([...m[1].matchAll(/"([^"]+)"/g)].map((mm) => mm[1]));
}

/** Extracts the BlogCategoryKey union's string literal members from
 * src/types/blog.ts. */
function getValidBlogCategories() {
  if (!fs.existsSync(BLOG_TYPES_FILE)) return new Set();
  const src = fs.readFileSync(BLOG_TYPES_FILE, "utf-8");
  const m = src.match(/export type BlogCategoryKey =\s*([\s\S]*?);/);
  if (!m) return new Set();
  return new Set([...m[1].matchAll(/"([^"]+)"/g)].map((mm) => mm[1]));
}

/**
 * Parses each file under src/lib/blog/posts/*.ts into a plain record of
 * the top-level BlogPostEntry fields this script validates. Each file
 * exports exactly one `const post: BlogPostEntry = {...}` object (not an
 * array), so this looks for that single top-level object literal rather
 * than reusing splitTopLevelObjects, which expects an array body.
 */
function getBlogPostRecords() {
  if (!fs.existsSync(BLOG_POSTS_DIR)) return [];
  const files = fs.readdirSync(BLOG_POSTS_DIR).filter((f) => f.endsWith(".ts"));
  return files.map((file) => {
    const src = fs.readFileSync(path.join(BLOG_POSTS_DIR, file), "utf-8");
    const slug = field(src, "slug");
    const status = field(src, "status");
    const category = field(src, "category");
    const relatedSlugs = stringArrayField(src, "relatedSlugs");
    // Guards against a hardcoded "(N companies)"-style count ever
    // creeping back into article prose instead of being computed live
    // from FINTECH_COMPANIES — the exact regression the Research
    // Quality Review found and fixed in the pillar article.
    const hasHardcodedSegmentCount = /\(\s*\d+\s+compan(?:y|ies)\s*\)/.test(src);
    return { file, slug, status, category, relatedSlugs, hasHardcodedSegmentCount };
  });
}

function main() {
  const courseSlugs = getCourseSlugs();
  const issues = [];

  if (!fs.existsSync(LESSONS_DIR)) {
    console.log("No lessons directory found — nothing to validate.");
    return 0;
  }

  // Parsed up front (not just for its own validation loop below) so the
  // lesson loop can check relatedMasterclassId references against real ids.
  const masterclassEntries = getMasterclassEntries();
  const masterclassIds = new Set(masterclassEntries.map((e) => e.id).filter(Boolean));

  // *.vi.md companion files carry only optional title/summary/
  // learningObjectives overrides (see loadLessonTranslation() in
  // src/lib/academy.ts) — they are deliberately not full lesson records,
  // so they're excluded from the required-field loop below and checked
  // separately instead, mirroring src/lib/academy.ts's listLessonFiles().
  const files = fs
    .readdirSync(LESSONS_DIR)
    .filter((f) => f.endsWith(".md") && !f.endsWith(".vi.md"));
  const translationFiles = fs
    .readdirSync(LESSONS_DIR)
    .filter((f) => f.endsWith(".vi.md"));
  const seenIds = new Set();
  const seenSlugsPerCourse = new Map();
  const seenNumbersPerCourse = new Map();
  const lessonRelatedLessonChecks = []; // deferred: relatedLessonIds may point forward to a lesson not yet seen

  for (const file of files) {
    const raw = fs.readFileSync(path.join(LESSONS_DIR, file), "utf-8");
    const { data } = matter(raw);

    const missing = REQUIRED_FIELDS.filter(
      (k) => data[k] === undefined || data[k] === null || data[k] === ""
    );
    if (missing.length > 0) {
      issues.push(`${file}: missing required field(s): ${missing.join(", ")}`);
      continue;
    }
    if (!VALID_STATUSES.includes(data.status)) {
      issues.push(`${file}: invalid status "${data.status}"`);
    }
    if (!VALID_DIFFICULTIES.includes(data.difficulty)) {
      issues.push(`${file}: invalid difficulty "${data.difficulty}"`);
    }
    if (!VALID_LOCALES.includes(data.locale)) {
      issues.push(`${file}: invalid locale "${data.locale}"`);
    }
    if (!courseSlugs.has(data.courseSlug)) {
      issues.push(`${file}: unknown courseSlug "${data.courseSlug}" (not in course catalog)`);
    }
    if (seenIds.has(data.id)) {
      issues.push(`${file}: duplicate lesson id "${data.id}"`);
    }
    seenIds.add(data.id);

    const slugSet = seenSlugsPerCourse.get(data.courseSlug) ?? new Set();
    if (slugSet.has(data.slug)) {
      issues.push(`${file}: duplicate slug "${data.slug}" within course "${data.courseSlug}"`);
    }
    slugSet.add(data.slug);
    seenSlugsPerCourse.set(data.courseSlug, slugSet);

    const numberSet = seenNumbersPerCourse.get(data.courseSlug) ?? new Set();
    if (numberSet.has(data.lessonNumber)) {
      issues.push(
        `${file}: duplicate lessonNumber ${data.lessonNumber} within course "${data.courseSlug}"`
      );
    }
    numberSet.add(data.lessonNumber);
    seenNumbersPerCourse.set(data.courseSlug, numberSet);

    if (data.relatedMasterclassId && !masterclassIds.has(data.relatedMasterclassId)) {
      issues.push(
        `${file}: unknown relatedMasterclassId "${data.relatedMasterclassId}" (no masterclass entry with that id)`
      );
    }
    if (Array.isArray(data.relatedLessonIds) && data.relatedLessonIds.length > 0) {
      lessonRelatedLessonChecks.push({ file, id: data.id, relatedLessonIds: data.relatedLessonIds });
    }
  }

  // relatedLessonIds may reference a lesson defined in a file processed
  // later (or itself, which is never valid) — checked after the loop once
  // every lesson id is known.
  for (const { file, id, relatedLessonIds } of lessonRelatedLessonChecks) {
    for (const relatedId of relatedLessonIds) {
      if (relatedId === id) {
        issues.push(`${file}: relatedLessonIds includes its own id "${relatedId}"`);
      } else if (!seenIds.has(relatedId)) {
        issues.push(`${file}: unknown relatedLessonIds entry "${relatedId}" (no lesson with that id)`);
      }
    }
  }

  // *.vi.md companion translation files — each must have a matching
  // English source file (no orphan translation of a lesson that doesn't
  // exist), and any optional frontmatter overrides it does declare must
  // be well-formed (matches the shape loadLessonTranslation() in
  // src/lib/academy.ts expects to merge over the English frontmatter).
  for (const file of translationFiles) {
    const englishFile = file.replace(/\.vi\.md$/, ".md");
    if (!files.includes(englishFile)) {
      issues.push(`${file}: no matching English lesson file "${englishFile}" found`);
    }
    const raw = fs.readFileSync(path.join(LESSONS_DIR, file), "utf-8");
    const { data, content } = matter(raw);
    if (data.title !== undefined && (typeof data.title !== "string" || data.title.trim() === "")) {
      issues.push(`${file}: "title" override must be a non-empty string if present`);
    }
    if (data.summary !== undefined && (typeof data.summary !== "string" || data.summary.trim() === "")) {
      issues.push(`${file}: "summary" override must be a non-empty string if present`);
    }
    if (
      data.learningObjectives !== undefined &&
      (!Array.isArray(data.learningObjectives) ||
        data.learningObjectives.some((o) => typeof o !== "string" || o.trim() === ""))
    ) {
      issues.push(`${file}: "learningObjectives" override must be an array of non-empty strings if present`);
    }
    if (content.trim() === "") {
      issues.push(`${file}: has no Markdown body content`);
    }
  }

  // Learning Roadmap (Masterclass Final Quality round) — each topic's
  // relatedLessonId must reference a real lesson id, same reference-
  // integrity rule as every other id cross-check in this file.
  for (const relatedId of getRoadmapRelatedLessonIds()) {
    if (!seenIds.has(relatedId)) {
      issues.push(`roadmap.ts: unknown relatedLessonId "${relatedId}" (no lesson with that id)`);
    }
  }

  // Masterclass registry (Phase 2) — same required-field/duplicate checks
  // as src/lib/masterclasses.ts's validateMasterclassRegistry(), reimplemented
  // here in plain JS for the same zero-build-step reason as the lesson
  // checks above. See that module for the authoritative field semantics.
  const seriesIds = getSeriesIds();
  const seenMasterclassIds = new Set();
  const seenSlugsPerSeries = new Map();
  const seenVideoIds = new Map();

  for (const entry of masterclassEntries) {
    const label = entry.id || "(entry with no id)";
    if (!entry.id) issues.push(`masterclasses: entry missing required field "id"`);
    if (seenMasterclassIds.has(entry.id)) {
      issues.push(`masterclasses/${label}: duplicate masterclass id`);
    }
    seenMasterclassIds.add(entry.id);

    if (!entry.seriesId || !seriesIds.has(entry.seriesId)) {
      issues.push(`masterclasses/${label}: unknown seriesId "${entry.seriesId}" (not in series.ts)`);
    }

    const slugSet = seenSlugsPerSeries.get(entry.seriesId) ?? new Set();
    if (entry.slug && slugSet.has(entry.slug)) {
      issues.push(`masterclasses/${label}: duplicate slug "${entry.slug}" within series "${entry.seriesId}"`);
    }
    if (entry.slug) slugSet.add(entry.slug);
    seenSlugsPerSeries.set(entry.seriesId, slugSet);

    if (entry.status === "published") {
      if (!entry.youtubeVideoId) issues.push(`masterclasses/${label}: "published" entry is missing youtubeVideoId`);
      if (!entry.publishedAt) issues.push(`masterclasses/${label}: "published" entry is missing publishedAt`);
    }

    if (entry.youtubeVideoId) {
      const existing = seenVideoIds.get(entry.youtubeVideoId);
      if (existing) {
        issues.push(`masterclasses/${label}: duplicate youtubeVideoId "${entry.youtubeVideoId}" (already used by "${existing}")`);
      } else {
        seenVideoIds.set(entry.youtubeVideoId, label);
      }
    }

    if (entry.relatedCourseId && !courseSlugs.has(entry.relatedCourseId)) {
      issues.push(`masterclasses/${label}: unknown relatedCourseId "${entry.relatedCourseId}"`);
    }
    if (entry.relatedLessonId && !seenIds.has(entry.relatedLessonId)) {
      issues.push(`masterclasses/${label}: unknown relatedLessonId "${entry.relatedLessonId}" (no lesson with that id)`);
    }
  }

  // Japan FinTech company directory (Research Quality Review) — unique
  // ids, valid segment values, well-formed source URLs, valid
  // verification dates. See src/content/fintech-directory/companies.ts
  // for the authoritative field semantics.
  const companies = getCompanyRecords();
  const validSegments = getValidCompanySegments();
  const seenCompanyIds = new Set();

  for (const c of companies) {
    const label = c.id || "(company entry with no id)";
    if (!c.id) issues.push(`companies.ts: entry missing required field "id"`);
    if (seenCompanyIds.has(c.id)) {
      issues.push(`companies.ts/${label}: duplicate company id`);
    }
    seenCompanyIds.add(c.id);

    if (!c.primarySegment || (validSegments.size > 0 && !validSegments.has(c.primarySegment))) {
      issues.push(`companies.ts/${label}: invalid primarySegment "${c.primarySegment}"`);
    }
    if (!c.website || !URL_RE.test(c.website)) {
      issues.push(`companies.ts/${label}: website is missing or not a well-formed http(s) URL ("${c.website}")`);
    }
    if (!c.verifiedDate || !DATE_RE.test(c.verifiedDate)) {
      issues.push(`companies.ts/${label}: verifiedDate is missing or not in YYYY-MM-DD format ("${c.verifiedDate}")`);
    }
    if (!c.sources || c.sources.length === 0) {
      issues.push(`companies.ts/${label}: has no entries in "sources"`);
    } else {
      for (const url of c.sources) {
        if (!URL_RE.test(url)) {
          issues.push(`companies.ts/${label}: source "${url}" is not a well-formed http(s) URL`);
        }
      }
    }
  }

  // Blog post registry (Research Quality Review) — unique slugs, valid
  // category/status values, related-article integrity, and a regression
  // guard against a hardcoded segment count ever reappearing in article
  // prose instead of being computed live from FINTECH_COMPANIES. See
  // src/lib/blog/index.ts and src/types/blog.ts for the authoritative
  // field semantics.
  const blogPosts = getBlogPostRecords();
  const validBlogCategories = getValidBlogCategories();
  const seenBlogSlugs = new Set();
  const VALID_BLOG_STATUSES = new Set(["draft", "published", undefined]);

  for (const p of blogPosts) {
    const label = p.slug || p.file;
    if (!p.slug) issues.push(`${p.file}: missing required field "slug"`);
    if (seenBlogSlugs.has(p.slug)) {
      issues.push(`${p.file}: duplicate blog post slug "${p.slug}"`);
    }
    seenBlogSlugs.add(p.slug);

    if (!VALID_BLOG_STATUSES.has(p.status)) {
      issues.push(`${p.file}/${label}: invalid status "${p.status}"`);
    }
    if (!p.category || (validBlogCategories.size > 0 && !validBlogCategories.has(p.category))) {
      issues.push(`${p.file}/${label}: invalid category "${p.category}"`);
    }
    if (p.hasHardcodedSegmentCount) {
      issues.push(
        `${p.file}/${label}: contains a hardcoded "(N companies)"-style count in prose — segment counts must be computed live from FINTECH_COMPANIES via the "segment-breakdown" block, never hardcoded in article text (this exact drift is what the Research Quality Review found and fixed).`
      );
    }
  }
  for (const p of blogPosts) {
    for (const relatedSlug of p.relatedSlugs) {
      if (!seenBlogSlugs.has(relatedSlug)) {
        issues.push(`${p.file}/${p.slug}: relatedSlugs references unknown slug "${relatedSlug}" (no blog post with that slug)`);
      }
    }
  }

  if (issues.length > 0) {
    console.error(`Content validation FAILED (${issues.length} issue(s)):\n`);
    for (const issue of issues) console.error(`  - ${issue}`);
    return 1;
  }

  console.log(
    `Content validation passed — ${files.length} lesson file(s) (${translationFiles.length} with a .vi.md companion translation), ${masterclassEntries.length} masterclass entr${masterclassEntries.length === 1 ? "y" : "ies"}, ${companies.length} company directory record(s), and ${blogPosts.length} blog post(s) checked, 0 issues.`
  );
  return 0;
}

process.exit(main());

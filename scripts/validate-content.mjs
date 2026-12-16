#!/usr/bin/env node
/**
 * Content metadata validation for the Academy Markdown lesson pipeline.
 * Run via `npm run validate:content`. Exits non-zero (failing CI / the
 * build pipeline) if any lesson file has a missing/invalid field, a
 * duplicate id or slug, a duplicate lesson number within a course, or
 * references a course slug that isn't in the catalog.
 *
 * This is a plain Node script (no ts-node/tsx needed) so it can run
 * standalone in CI. It intentionally re-implements the same checks as
 * src/lib/academy.ts's loadAllLessons() rather than importing it, since
 * that module is TypeScript and this needs to run with zero build step.
 */
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const ROOT = process.cwd();
const LESSONS_DIR = path.join(ROOT, "src/content/academy/lessons");
const COURSES_FILE = path.join(ROOT, "src/content/academy/courses.ts");
const MASTERCLASS_ENTRIES_FILE = path.join(ROOT, "src/content/masterclasses/entries.ts");
const MASTERCLASS_SERIES_FILE = path.join(ROOT, "src/content/masterclasses/series.ts");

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

  const files = fs.readdirSync(LESSONS_DIR).filter((f) => f.endsWith(".md"));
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

  if (issues.length > 0) {
    console.error(`Content validation FAILED (${issues.length} issue(s)):\n`);
    for (const issue of issues) console.error(`  - ${issue}`);
    return 1;
  }

  console.log(
    `Content validation passed — ${files.length} lesson file(s) and ${masterclassEntries.length} masterclass entr${masterclassEntries.length === 1 ? "y" : "ies"} checked, 0 issues.`
  );
  return 0;
}

process.exit(main());

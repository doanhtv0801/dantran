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

function main() {
  const courseSlugs = getCourseSlugs();
  const issues = [];

  if (!fs.existsSync(LESSONS_DIR)) {
    console.log("No lessons directory found — nothing to validate.");
    return 0;
  }

  const files = fs.readdirSync(LESSONS_DIR).filter((f) => f.endsWith(".md"));
  const seenIds = new Set();
  const seenSlugsPerCourse = new Map();
  const seenNumbersPerCourse = new Map();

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
  }

  if (issues.length > 0) {
    console.error(`Content validation FAILED (${issues.length} issue(s)):\n`);
    for (const issue of issues) console.error(`  - ${issue}`);
    return 1;
  }

  console.log(`Content validation passed — ${files.length} lesson file(s) checked, 0 issues.`);
  return 0;
}

process.exit(main());

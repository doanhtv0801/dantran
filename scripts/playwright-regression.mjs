#!/usr/bin/env node
/**
 * Minimal Playwright browser regression suite (brief §11 in Phase 1.1,
 * made reproducible from a fresh clone in Phase 1.2 §7).
 *
 * Run via `npm run test:e2e`. Not a replacement for a real CI-wired test
 * runner (there is still no @playwright/test / Jest / Vitest harness in
 * this repo — see the release report's Known Limitations), but it
 * exercises real rendered pages in a real Chromium instance rather than
 * just fetching HTML, which the existing `test:smoke` script already does.
 *
 * REPRODUCIBILITY (Phase 1.2): `playwright` is a declared devDependency
 * (see package.json) — `npm ci` installs the exact library version this
 * script was tested against, the same as every other dependency. Node's
 * normal ESM resolution finds it directly. The one extra one-time step a
 * fresh clone (or CI) needs, that `npm ci` alone does not do, is
 * installing the actual browser binary:
 *
 *     npx playwright install --with-deps chromium
 *
 * ("--with-deps" additionally installs the OS-level libraries Chromium
 * needs on a bare Linux CI image; omit it on a dev machine that already
 * has them, e.g. via a previous `playwright install`.) This is a one-time
 * per-environment step, not run automatically on every `npm install`,
 * since it downloads a real browser binary (tens of MB) — see this
 * repo's README "Testing" section and the CI workflow
 * (.github/workflows/quality-checks.yml) for where it's actually invoked.
 *
 * Why a hand-rolled runner instead of `@playwright/test`: this project
 * has no test-runner dependency, and adding one (with its own config,
 * reporters, parallelism model) is a bigger call than this task needs —
 * the `playwright` *library* alone drives a real browser just fine, and
 * this script reports pass/fail itself, the same pattern
 * `scripts/smoke-test.mjs` already established.
 *
 * TEST FIXTURES: four temporary lesson Markdown files are written to
 * src/content/academy/lessons/ for the duration of this run only (needed
 * because published-lesson routes are statically generated at build time
 * — see generateStaticParams in src/app/academy/[course]/[lesson]/page.tsx
 * — so a "published lesson" has to exist on disk before `next build`
 * runs). They are clearly labeled as QA fixtures in their own title text,
 * are excluded from every other validation script via the normal
 * draft/archived status rules where applicable, and are deleted again at
 * the end of this script's run (success, failure, OR a crash before the
 * browser even launches — see the `finally` blocks and the top-level
 * `.catch()` below) so they never reach a git commit. Per the brief:
 * "Test fixtures must not become publicly published content." After
 * removing the fixtures, this script also performs one more clean
 * `next build` so the `.next` output left on disk when the script exits
 * is guaranteed fixture-free — without this, a stale build could still
 * statically serve the now-deleted fixture lesson pages via `next start`
 * even though their source files are gone.
 */
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { chromium } from "playwright";

const ROOT = process.cwd();
const LESSONS_DIR = path.join(ROOT, "src/content/academy/lessons");
const SCREENSHOTS_DIR = path.join(ROOT, "screenshots");
const PORT = 3980;
const BASE = `http://localhost:${PORT}`;
const MASTERCLASS_ENTRIES_FILE = path.join(ROOT, "src/content/masterclasses/entries.ts");
// A separate port from the main suite's PORT/BASE — this test runs its own
// short-lived build+server cycle before the main one starts (see
// testEmptyMasterclassRegistry below), so the two must never collide.
const EMPTY_REGISTRY_PORT = 3981;
const EMPTY_REGISTRY_BASE = `http://localhost:${EMPTY_REGISTRY_PORT}`;

// ---------------------------------------------------------------------
// Fixture lessons (temporary, deleted in the `finally` block below)
// ---------------------------------------------------------------------
const FIXTURE_FILES = [
  {
    name: "_qa-fixture-financial-ai-fundamentals-90.md",
    frontmatter: {
      id: "qa-fixture-90",
      courseSlug: "financial-ai-fundamentals",
      lessonNumber: 90,
      slug: "qa-fixture-one",
      title: "Lesson Template Preview — Part 1 (QA Fixture, not public content)",
      summary: "Temporary QA fixture used only to exercise the published-lesson template end-to-end during Phase 1.1 verification.",
      difficulty: "beginner",
      estimatedMinutes: 5,
      learningObjectives: ["Confirm the published lesson template renders correctly"],
      status: "published",
      locale: "en",
      translationsAvailable: ["en"],
      relatedCompetencies: [],
      relatedProjects: [],
    },
    body: "## QA Fixture\n\nThis is temporary verification content, not a real Academy lesson. It exists only for the duration of the Phase 1.1 Playwright regression run and is deleted immediately afterward.\n",
  },
  {
    name: "_qa-fixture-financial-ai-fundamentals-91.md",
    frontmatter: {
      id: "qa-fixture-91",
      courseSlug: "financial-ai-fundamentals",
      lessonNumber: 91,
      slug: "qa-fixture-two",
      title: "Lesson Template Preview — Part 2 (QA Fixture, not public content)",
      summary: "Temporary QA fixture used to exercise previous/next lesson navigation and the published-lesson layout.",
      difficulty: "intermediate",
      estimatedMinutes: 8,
      learningObjectives: [
        "Confirm previous/next lesson navigation links to the correct adjacent lessons",
        "Confirm the lesson template's learning-objectives block renders",
      ],
      // Phase 1.2 §8: a deliberately fake, clearly-non-real test value (16
      // characters — real YouTube IDs are always exactly 11 — so it can
      // never be mistaken for or collide with an actual video) used ONLY
      // to exercise the click-to-load embed UI mechanics (thumbnail
      // rendering, click-to-load, no-iframe-before-interaction). This is
      // NOT a claim that this video exists or that any YouTube channel
      // verification happened — see the release report's YouTube
      // Integration Verification section for what was and wasn't actually
      // verified against the real channel.
      youtubeVideoId: "QAFixtureNotReal",
      status: "published",
      locale: "en",
      translationsAvailable: ["en"],
      relatedCompetencies: ["Artificial Intelligence"],
      relatedProjects: [],
    },
    body: "## QA Fixture\n\nThis is the middle fixture lesson, used to verify that both a Previous link (back to Part 1) and a Next link (forward to Part 3) render correctly, and (via its fake `youtubeVideoId`) that the click-to-load video embed UI mechanics work correctly.\n",
  },
  {
    name: "_qa-fixture-financial-ai-fundamentals-92.md",
    frontmatter: {
      id: "qa-fixture-92",
      courseSlug: "financial-ai-fundamentals",
      lessonNumber: 92,
      slug: "qa-fixture-three",
      title: "Lesson Template Preview — Part 3 (QA Fixture, not public content)",
      summary: "Temporary QA fixture — final lesson in the fixture sequence (no Next link should render here).",
      difficulty: "advanced",
      estimatedMinutes: 10,
      learningObjectives: ["Confirm the last published lesson in a course shows no Next link"],
      status: "published",
      locale: "en",
      translationsAvailable: ["en"],
      relatedCompetencies: [],
      relatedProjects: [],
    },
    body: "## QA Fixture\n\nThis is the last fixture lesson in the sequence.\n",
  },
  {
    name: "_qa-fixture-financial-ai-fundamentals-93.md",
    frontmatter: {
      id: "qa-fixture-93",
      courseSlug: "financial-ai-fundamentals",
      lessonNumber: 93,
      slug: "qa-fixture-archived",
      title: "Archived Fixture (QA Fixture, not public content)",
      summary: "Temporary QA fixture with status archived — used to verify archived lessons are excluded from public routes and counts.",
      difficulty: "beginner",
      estimatedMinutes: 5,
      learningObjectives: [],
      status: "archived",
      locale: "en",
      translationsAvailable: ["en"],
      relatedCompetencies: [],
      relatedProjects: [],
    },
    body: "## QA Fixture\n\nThis lesson is archived and must never be reachable on a public route.\n",
  },
];

function toFrontmatterYaml(fm) {
  const lines = ["---"];
  for (const [key, value] of Object.entries(fm)) {
    if (Array.isArray(value)) {
      if (value.length === 0) {
        lines.push(`${key}: []`);
      } else {
        lines.push(`${key}:`);
        for (const item of value) lines.push(`  - ${JSON.stringify(item)}`);
      }
    } else if (typeof value === "number") {
      lines.push(`${key}: ${value}`);
    } else {
      lines.push(`${key}: ${JSON.stringify(value)}`);
    }
  }
  lines.push("---", "");
  return lines.join("\n");
}

function writeFixtures() {
  for (const f of FIXTURE_FILES) {
    const full = path.join(LESSONS_DIR, f.name);
    fs.writeFileSync(full, toFrontmatterYaml(f.frontmatter) + f.body, "utf-8");
  }
  console.log(`Wrote ${FIXTURE_FILES.length} temporary QA fixture lesson(s).`);
}

function removeFixtures() {
  for (const f of FIXTURE_FILES) {
    const full = path.join(LESSONS_DIR, f.name);
    if (fs.existsSync(full)) fs.rmSync(full);
  }
  console.log(`Removed ${FIXTURE_FILES.length} temporary QA fixture lesson(s).`);
}

// --- Owner-provided thumbnail fixture (Final Video Experience Fix round:
// brief §5/§8 — exercise the real owner → remote → fallback chain against
// an actual file on disk, not just a mocked prop) ---
//
// A minimal, verified-valid 4x4 WebP (62 bytes) — generated once via the
// `sharp` package as a one-time local step (not a runtime dependency of
// this script, consistent with its zero-extra-dependency philosophy — see
// the file header), then embedded here as a literal base64 constant.
// Written to the real path getOwnerThumbnailPath() checks for the
// "ai-solution-architecture-001" entry just before the one `next build`
// below (the registry's thumbnail resolution runs at build time), and
// removed again in the same cleanup paths as the lesson fixtures above —
// both the `finally` block and the top-level `.catch()` — so it never
// reaches a git commit or survives into a real production build. Only
// this one entry gets an owner-thumbnail fixture; the other 4 registered
// videos are deliberately left without one so the pre-existing
// remote-success/remote-fallback checks (which target a different entry,
// system-design-001, precisely to avoid this fixture) keep exercising the
// "no owner override" path unchanged.
const OWNER_THUMBNAIL_FIXTURE_PATH = path.join(
  ROOT,
  "public/images/masterclasses/ai-solution-architecture-001.webp"
);
const OWNER_THUMBNAIL_FIXTURE_BASE64 =
  "UklGRjYAAABXRUJQVlA4ICoAAACQAQCdASoEAAQAAUAmJaACdLoAA5gA/vDEC5FIsZW/+jD/8MP/ww/vCAA=";

function writeOwnerThumbnailFixture() {
  fs.mkdirSync(path.dirname(OWNER_THUMBNAIL_FIXTURE_PATH), { recursive: true });
  fs.writeFileSync(OWNER_THUMBNAIL_FIXTURE_PATH, Buffer.from(OWNER_THUMBNAIL_FIXTURE_BASE64, "base64"));
  console.log("Wrote 1 temporary owner-thumbnail fixture (ai-solution-architecture-001.webp).");
}

function removeOwnerThumbnailFixture() {
  if (fs.existsSync(OWNER_THUMBNAIL_FIXTURE_PATH)) fs.rmSync(OWNER_THUMBNAIL_FIXTURE_PATH);
  console.log("Removed the temporary owner-thumbnail fixture.");
}

// --- Blog draft preview (Research Quality Review §10; lifecycle fixed
// for the Final Release Execution brief §2) ---
// The Japan FinTech Landscape pillar article and the MILIZE Company Deep
// Dive are the two articles prepared for owner review; this makes sure
// both are actually statically generated for this single test build
// (alongside the lesson fixtures above), so their real, rendered pages
// (segment counts, the expandable company directory, the affiliation
// disclosure, mobile layout) can actually be checked — a "draft" post's
// route 404s and isn't statically generated, so there is no other way to
// exercise the real page.
//
// This has to handle THREE states per file, not just one, because the
// owner may independently approve either article (the brief's §5 notes
// the pillar article "may be approved independently" of the MILIZE
// piece) and flip its real `status` to "published" in a real commit
// *before* this script is next run — at which point re-flipping it for
// "preview" would be wrong (it's not a preview anymore, it's the real
// thing) and reverting it back to "draft" after the test would be a bug
// that un-publishes a real article:
//
//   1. Still `status: "draft"` on disk — flip it to a temporary,
//      clearly-marked preview-published state for this one test run,
//      and revert it back to draft in cleanup. (The common case today.)
//   2. Already genuinely `status: "published"` on disk (no preview
//      marker) — the owner has actually approved and published it for
//      real. Test it exactly as it is — do not modify it, and do not
//      touch it in cleanup. This is "already-published articles are
//      tested without modification."
//   3. Still carrying the temporary preview marker from a previous run
//      that crashed before its own cleanup — recover by treating it as
//      flipped-by-this-run too, so cleanup still restores it to draft
//      rather than leaving the marker on disk indefinitely.
//
// Cleanup (restoreBlogPostsToDraft) only ever reverts files this run
// itself recorded as flipped (filesFlippedForPreviewThisRun) — a
// genuinely-published file is never touched, so "originally published
// articles remain published after testing" and "originally draft
// articles remain draft after testing" both hold regardless of which
// mix of the two is on disk when the script runs. The Finatext and
// LayerX outlines are deliberately NOT included in this list at all and
// stay in draft status throughout every run, per the brief's explicit
// instruction not to expose unfinished outlines in public listings even
// for testing.
const BLOG_DRAFT_PREVIEW_FILES = [
  path.join(ROOT, "src/lib/blog/posts/japan-fintech-landscape.ts"),
  path.join(ROOT, "src/lib/blog/posts/milize-company-deep-dive.ts"),
];
const BLOG_DRAFT_LINE = '  status: "draft",';
const BLOG_PREVIEW_LINE = '  status: "published", // TEMP-FOR-E2E-PREVIEW';
const BLOG_REAL_PUBLISHED_LINE = '  status: "published",';

// Populated by flipBlogPostsToPublishedForPreview(), consumed by
// restoreBlogPostsToDraft() — the ONLY files cleanup will touch.
let filesFlippedForPreviewThisRun = [];

function flipBlogPostsToPublishedForPreview() {
  filesFlippedForPreviewThisRun = [];
  let alreadyPublishedCount = 0;
  for (const file of BLOG_DRAFT_PREVIEW_FILES) {
    const src = fs.readFileSync(file, "utf-8");
    if (src.includes(BLOG_DRAFT_LINE)) {
      // State 1: still draft — flip it for this run only.
      fs.writeFileSync(file, src.replace(BLOG_DRAFT_LINE, BLOG_PREVIEW_LINE), "utf-8");
      filesFlippedForPreviewThisRun.push(file);
    } else if (src.includes(BLOG_PREVIEW_LINE)) {
      // State 3: a previous run's preview marker survived a crash —
      // recover it under this run's tracking so cleanup still reverts it.
      filesFlippedForPreviewThisRun.push(file);
    } else if (src.includes(BLOG_REAL_PUBLISHED_LINE)) {
      // State 2: genuinely published already — leave it alone entirely.
      alreadyPublishedCount += 1;
      console.log(`${file} is already published — testing as-is, not modifying.`);
    } else {
      throw new Error(
        `${file}: found neither the draft line ${JSON.stringify(BLOG_DRAFT_LINE)}, a real ` +
          `${JSON.stringify(BLOG_REAL_PUBLISHED_LINE)} line, nor a leftover preview marker — its status field may have changed shape.`
      );
    }
  }
  console.log(
    `Temporarily published ${filesFlippedForPreviewThisRun.length} blog post(s) for e2e preview` +
      (alreadyPublishedCount > 0 ? ` (${alreadyPublishedCount} already published for real, left untouched).` : ".")
  );
}

function restoreBlogPostsToDraft() {
  for (const file of filesFlippedForPreviewThisRun) {
    if (!fs.existsSync(file)) continue;
    const src = fs.readFileSync(file, "utf-8");
    if (src.includes(BLOG_PREVIEW_LINE)) {
      fs.writeFileSync(file, src.replace(BLOG_PREVIEW_LINE, BLOG_DRAFT_LINE), "utf-8");
    }
  }
  console.log(`Restored ${filesFlippedForPreviewThisRun.length} blog post(s) to draft status.`);
  filesFlippedForPreviewThisRun = [];
}

// --- Masterclass Library: genuine empty-registry state (Masterclass
// Library Content Integration brief §14: "Empty Masterclass Registry" is
// its own required QA scenario, distinct from "Registry populated with
// verified test fixtures" below) ---
//
// The registry (src/content/masterclasses/entries.ts) now genuinely holds
// 5 real, verified entries, so there is no other way to exercise the
// honest empty-state copy/behavior than to temporarily and reversibly
// empty it for one short-lived build+server cycle of its own, run BEFORE
// the main suite's build — never reusing or mutating the main suite's own
// server/build, so a crash here can't affect it. The original file
// content is restored immediately after these checks, success or failure,
// via a try/finally, before the main suite's own build ever starts.
async function testEmptyMasterclassRegistry() {
  const originalSrc = fs.readFileSync(MASTERCLASS_ENTRIES_FILE, "utf-8");
  const marker = "export const MASTERCLASS_ENTRIES: MasterclassEntry[] = [";
  const start = originalSrc.indexOf(marker);
  if (start === -1) {
    throw new Error(
      `${MASTERCLASS_ENTRIES_FILE}: could not find "${marker}" — the registry's export shape may have changed.`
    );
  }
  const emptySrc =
    originalSrc.slice(0, start) +
    "export const MASTERCLASS_ENTRIES: MasterclassEntry[] = []; // TEMP-FOR-E2E-EMPTY-STATE-TEST\n";

  console.log("\nTemporarily emptying the Masterclass registry to test the genuine empty-registry state...");
  fs.writeFileSync(MASTERCLASS_ENTRIES_FILE, emptySrc, "utf-8");

  let server;
  try {
    await run("npx", ["next", "build"]);

    server = spawn("npx", ["next", "start", "-p", String(EMPTY_REGISTRY_PORT)], {
      stdio: ["ignore", "pipe", "pipe"],
      detached: true,
    });
    let serverLog = "";
    server.stdout.on("data", (d) => (serverLog += d.toString()));
    server.stderr.on("data", (d) => (serverLog += d.toString()));

    await new Promise((resolve, reject) => {
      const startedAt = Date.now();
      let settled = false;
      const onExit = (code, signal) => {
        if (settled) return;
        settled = true;
        reject(new Error(`Empty-registry server exited (code ${code}, signal ${signal}) before becoming ready`));
      };
      server.once("exit", onExit);
      const tick = async () => {
        if (settled) return;
        try {
          const res = await fetch(EMPTY_REGISTRY_BASE);
          if (res.status) {
            settled = true;
            server.removeListener("exit", onExit);
            return resolve();
          }
        } catch {
          // not up yet
        }
        if (Date.now() - startedAt > 30000) {
          settled = true;
          server.removeListener("exit", onExit);
          return reject(new Error(`Empty-registry server did not start in time\n${serverLog.split("\n").slice(-40).join("\n")}`));
        }
        setTimeout(tick, 500);
      };
      tick();
    });

    const browser = await chromium.launch();
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    // This check asserts specific English empty-state copy — seed an "en"
    // stored locale preference before navigating so it keeps testing what
    // it always has, independent of the site-wide default locale (flipped
    // to "vi" in the 2027 Vietnamese-first round — see src/lib/i18n/index.ts).
    await page.addInitScript(() => {
      try {
        window.localStorage.setItem("dan-tran-portfolio-locale", "en");
      } catch {
        // ignore storage access issues
      }
    });
    await page.goto(`${EMPTY_REGISTRY_BASE}/masterclasses`, { waitUntil: "load" });

    await check("Empty Masterclass registry: honest empty-state copy renders, no fabricated cards", async () => {
      const empty = page.locator("text=/Video lessons are being organized into structured Masterclass series/i");
      await empty.waitFor({ state: "visible", timeout: 5000 });
      const academyLink = page.locator('a[href="/academy"]', { hasText: /Explore the Academy/i });
      await academyLink.first().waitFor({ state: "visible", timeout: 5000 });
      const channelLink = page.locator('a[href*="youtube.com"]', { hasText: /Visit the YouTube channel/i });
      await channelLink.first().waitFor({ state: "visible", timeout: 5000 });
      // The roadmap must still render (planned topics are independent of
      // the registry), but every topic must read "Planned" — none can be
      // mislabeled "Available now" when the registry is empty.
      const roadmapHeading = page.locator("text=/Learning Roadmap/i");
      await roadmapHeading.first().waitFor({ state: "visible", timeout: 5000 });
      const availableCount = await page.locator("text=/Available now/i").count();
      assert(availableCount === 0, `expected 0 "Available now" roadmap rows with an empty registry, found ${availableCount}`);
      // No video card (a YouTube watch link) should render anywhere.
      const watchLinks = await page.locator('a[href*="youtube.com/watch"]').count();
      assert(watchLinks === 0, `expected 0 YouTube watch links with an empty registry, found ${watchLinks}`);
    });

    await browser.close();
  } finally {
    if (server) {
      try {
        process.kill(-server.pid, "SIGTERM");
      } catch {
        // already exited
      }
    }
    fs.writeFileSync(MASTERCLASS_ENTRIES_FILE, originalSrc, "utf-8");
    console.log("Restored the Masterclass registry to its real content.");
  }
}

// Phase 1.2 bugfix: this previously resolved as soon as ANY HTTP response
// came back from BASE, without checking whether it was our own spawned
// `next start` child that answered it. If the port was already occupied by
// an unrelated leftover process (e.g. an orphaned server from a prior,
// interrupted run), our own `next start` fails immediately with
// EADDRINUSE and exits non-zero — but the stale process on the port keeps
// answering fetches, so this function resolved "successfully" anyway and
// every check below silently ran against stale, pre-existing content
// instead of the build we just produced. Passing the child process in lets
// us race readiness against its own exit: if it exits before the app comes
// up, we reject immediately with the captured log instead of masking the
// failure.
function waitForServer(timeoutMs, serverProcess, getLog) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    let settled = false;
    const onExit = (code, signal) => {
      if (settled) return;
      settled = true;
      reject(
        new Error(
          `Server process exited (code ${code}, signal ${signal}) before becoming ready — ` +
            `is port ${PORT} already in use by another process?\n--- server log ---\n${getLog()}`
        )
      );
    };
    serverProcess.once("exit", onExit);

    const tick = async () => {
      if (settled) return;
      try {
        const res = await fetch(BASE);
        if (res.status) {
          settled = true;
          serverProcess.removeListener("exit", onExit);
          return resolve();
        }
      } catch {
        // not up yet
      }
      if (Date.now() - start > timeoutMs) {
        settled = true;
        serverProcess.removeListener("exit", onExit);
        return reject(new Error(`Server did not start in time\n--- server log ---\n${getLog()}`));
      }
      setTimeout(tick, 500);
    };
    tick();
  });
}

function run(cmd, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { stdio: "inherit" });
    child.on("exit", (code) => (code === 0 ? resolve() : reject(new Error(`${cmd} exited ${code}`))));
  });
}

// ---------------------------------------------------------------------
// Test scenarios
// ---------------------------------------------------------------------
const results = [];

async function check(name, fn) {
  try {
    await fn();
    results.push({ name, pass: true });
    console.log(`PASS  ${name}`);
  } catch (err) {
    results.push({ name, pass: false, error: err instanceof Error ? err.message : String(err) });
    console.log(`FAIL  ${name}\n      ${err instanceof Error ? err.message : String(err)}`);
  }
}

function assert(cond, message) {
  if (!cond) throw new Error(message);
}

// Set inside the outer `finally` below so it survives even when the outer
// `try` throws uncaught (e.g. a crash before any `check()` even runs) — the
// rebuild must still be attempted in that case, not skipped.
let rebuildError = null;

async function main() {
  fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });

  // Run first, with its own fully separate build+server cycle, and fully
  // cleaned up (registry restored) before the main suite's own build
  // starts below — see testEmptyMasterclassRegistry's own comment.
  await testEmptyMasterclassRegistry();

  writeFixtures();
  flipBlogPostsToPublishedForPreview();
  writeOwnerThumbnailFixture();

  try {
    console.log("\nBuilding production bundle (includes QA fixtures)...");
    await run("npx", ["next", "build"]);

    console.log(`\nStarting production server on port ${PORT}...`);
    // `detached: true` makes this child the leader of its own process
    // group, so it (and anything npx itself spawns under it, i.e. the
    // real `next-server` process) can be torn down as a whole group below
    // — sending SIGTERM to just the immediate `npx` child does not
    // reliably reach the actual Next.js server process it launches, which
    // was observed in this sandbox to leave an orphaned `next-server`
    // listening on PORT after this script exited, silently serving stale
    // content to the next run (see waitForServer's comment above).
    const server = spawn("npx", ["next", "start", "-p", String(PORT)], {
      stdio: ["ignore", "pipe", "pipe"],
      detached: true,
    });
    let serverLog = "";
    server.stdout.on("data", (d) => (serverLog += d.toString()));
    server.stderr.on("data", (d) => (serverLog += d.toString()));

    try {
      await waitForServer(30000, server, () => serverLog.split("\n").slice(-40).join("\n"));

      const browser = await chromium.launch();

      // 2027 Vietnamese-first round: defaultLocale flipped from "en" to
      // "vi" (src/lib/i18n/index.ts). Every check in sections 1-23 below
      // was written when English was the default and asserts specific
      // English strings or exact-match nav selectors (e.g. section 2's
      // `hasText: /^Academy$/`) — these checks are testing functionality
      // (nav works, search filters, counts are right), not translation
      // correctness, so rewriting all of them to Vietnamese would be a
      // large, error-prone diff for zero added coverage. Instead, every
      // context created via browser.newContext() from here on is seeded
      // with an explicit "en" stored locale preference before first
      // paint, matching exactly how a returning English-preferring
      // visitor would see the site — so sections 1-23 keep testing
      // precisely what they always have, unchanged. `pristineContext` is
      // kept as an escape hatch to the real, unwrapped newContext for
      // section 24, which specifically needs a genuine first-time
      // visitor (no stored preference) to verify the new Vietnamese
      // default itself.
      const pristineContext = browser.newContext.bind(browser);
      browser.newContext = async (opts) => {
        const context = await pristineContext(opts);
        await context.addInitScript(() => {
          try {
            // Seed ONLY if nothing is stored yet — this init script reruns
            // on every navigation in this context, including a `reload()`,
            // so a plain unconditional setItem would permanently clobber a
            // check's own later, explicit switch (e.g. section 5 clicking
            // VI then reloading to verify persistence). Checking first
            // means it still seeds a fresh context's first load, but never
            // overwrites a locale a check set on purpose.
            if (!window.localStorage.getItem("dan-tran-portfolio-locale")) {
              window.localStorage.setItem("dan-tran-portfolio-locale", "en");
            }
          } catch {
            // ignore storage access issues, matches the app's own try/catch
          }
        });
        return context;
      };

      // --- 1. Homepage Hero / portrait -----------------------------------
      {
        const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
        const page = await context.newPage();
        await page.goto(`${BASE}/`, { waitUntil: "load" });

        await check("Homepage Hero renders the name prominently", async () => {
          const heading = page.locator("h1", { hasText: "Dan Tran" });
          await heading.waitFor({ state: "visible", timeout: 5000 });
        });

        await check("Homepage Hero portrait image has visible area (portrait bug fixed)", async () => {
          const img = page.locator('img[alt="Dan Tran"]').first();
          await img.waitFor({ state: "visible", timeout: 5000 });
          const box = await img.boundingBox();
          assert(box !== null, "portrait image has no bounding box");
          assert(box.width > 20 && box.height > 20, `portrait image is too small (${box.width}x${box.height}) — likely the collapsed-div bug`);
        });

        await check("Homepage YouTube/Insights section always renders (no silent disappearance)", async () => {
          const section = page.locator("#latest-video");
          await section.waitFor({ state: "visible", timeout: 5000 });
          const text = await section.innerText();
          assert(text.trim().length > 0, "#latest-video section rendered empty");
        });

        await check("Social links are reachable from the footer on every page", async () => {
          const footerLinkedin = page.locator("footer a[href*='linkedin.com']");
          await footerLinkedin.first().waitFor({ state: "attached", timeout: 5000 });
        });

        await screenshotBoth(context, "/", "homepage");
        await context.close();
      }

      // --- 2. Desktop nav --------------------------------------------------
      {
        const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
        const page = await context.newPage();
        await page.goto(`${BASE}/`, { waitUntil: "load" });

        await check("Desktop nav: Academy link navigates to /academy", async () => {
          await page.locator("nav a", { hasText: /^Academy$/ }).first().click();
          await page.waitForURL(`${BASE}/academy`, { timeout: 5000 });
        });

        await context.close();
      }

      // --- 3. Mobile nav -----------------------------------------------
      {
        const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
        const page = await context.newPage();
        await page.goto(`${BASE}/`, { waitUntil: "load" });

        await check("Mobile nav: hamburger opens menu and a link navigates", async () => {
          await page.locator('button[aria-label="Toggle menu"]').click();
          // The desktop nav's own "Academy" link stays in the DOM (hidden via
          // CSS below the md breakpoint), so scope to the one that is
          // actually visible once the mobile dropdown opens.
          const link = page.locator('a:visible', { hasText: /^Academy$/ });
          await link.waitFor({ state: "visible", timeout: 5000 });
          await link.click();
          await page.waitForURL(`${BASE}/academy`, { timeout: 5000 });
        });

        await context.close();
      }

      // --- 4. Keyboard accessibility -----------------------------------
      {
        const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
        const page = await context.newPage();
        await page.goto(`${BASE}/`, { waitUntil: "load" });

        await check("Keyboard: Tab reaches the Academy nav link and Enter activates it", async () => {
          let reached = false;
          for (let i = 0; i < 20; i++) {
            await page.keyboard.press("Tab");
            const text = await page.evaluate(() => document.activeElement?.textContent?.trim() ?? "");
            if (text === "Academy") {
              reached = true;
              break;
            }
          }
          assert(reached, "could not reach the Academy nav link via Tab within 20 presses");
          await page.keyboard.press("Enter");
          await page.waitForURL(`${BASE}/academy`, { timeout: 5000 });
        });

        await context.close();
      }

      // --- 5. Language switching + persistence --------------------------
      {
        const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
        const page = await context.newPage();
        await page.goto(`${BASE}/`, { waitUntil: "load" });

        await check("Language switch to VI updates visible text and persists on reload", async () => {
          await page.locator('button[aria-pressed]', { hasText: "VI" }).first().click();
          await page.waitForTimeout(300);
          const stored = await page.evaluate(() => window.localStorage.getItem("dan-tran-portfolio-locale"));
          assert(stored === "vi", `expected localStorage locale "vi", got "${stored}"`);
          await page.reload({ waitUntil: "load" });
          const storedAfterReload = await page.evaluate(() =>
            window.localStorage.getItem("dan-tran-portfolio-locale")
          );
          assert(storedAfterReload === "vi", "locale did not persist across reload");
        });

        await context.close();
      }

      // --- 6. Academy search ---------------------------------------------
      {
        const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
        const page = await context.newPage();
        await page.goto(`${BASE}/academy`, { waitUntil: "load" });

        await check("Academy search filters the course grid", async () => {
            const searchBox = page.locator('input[type="search"]');
            await searchBox.fill("Banking");
            await page.waitForTimeout(300);
            const visibleTitles = await page.locator("h3, h2").allInnerTexts();
            assert(
              visibleTitles.some((t) => t.includes("Banking")),
              "expected a course containing 'Banking' to remain visible"
            );
            assert(
              !visibleTitles.some((t) => t.includes("Requirements Engineering")),
              "expected non-matching course to be filtered out"
            );
        });

        await context.close();
      }

      // --- 7. Category filtering ------------------------------------------
      {
        const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
        const page = await context.newPage();
        await page.goto(`${BASE}/academy`, { waitUntil: "load" });

        await check("Category filter buttons narrow the course grid", async () => {
          await page.locator("button", { hasText: "Artificial Intelligence" }).first().click();
          await page.waitForTimeout(300);
          const visibleTitles = await page.locator("h3").allInnerTexts();
          assert(
            visibleTitles.some((t) => t.includes("Financial AI Fundamentals")),
            "expected Financial AI Fundamentals to appear under the Artificial Intelligence filter"
          );
          assert(
            !visibleTitles.some((t) => t.includes("Banking Fundamentals")),
            "expected Banking Fundamentals (Finance Foundations) to be filtered out"
          );
        });

        await screenshotBoth(context, "/academy", "academy-catalog");
        await context.close();
      }

      // --- 8. Course detail nav -------------------------------------------
      {
        const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
        const page = await context.newPage();
        await page.goto(`${BASE}/academy`, { waitUntil: "load" });

        await check("Clicking a course card opens its detail page, and back-link returns", async () => {
          await page.locator("a", { hasText: "Financial AI Fundamentals" }).first().click();
          await page.waitForURL(`${BASE}/academy/financial-ai-fundamentals`, { timeout: 5000 });
          await page.locator("a", { hasText: /Back to Academy/ }).first().click();
          await page.waitForURL(`${BASE}/academy`, { timeout: 5000 });
        });

        await screenshotBoth(context, "/academy/financial-ai-fundamentals", "course-detail");
        await context.close();
      }

      // --- 9. Published lesson route via safe fixture ---------------------
      {
        const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
        const page = await context.newPage();

        await check("A published (fixture) lesson route loads successfully", async () => {
          const res = await page.goto(`${BASE}/academy/financial-ai-fundamentals/qa-fixture-two`, {
            waitUntil: "load",
          });
          assert(res && res.status() === 200, `expected 200, got ${res?.status()}`);
          const heading = page.locator("h1, h2", { hasText: /Lesson Template Preview — Part 2/ });
          await heading.waitFor({ state: "visible", timeout: 5000 });
        });

        await screenshotOne(page, "published-lesson-template-desktop");
        await context.close();

        const mobileContext = await browser.newContext({ viewport: { width: 390, height: 844 } });
        const mobilePage = await mobileContext.newPage();
        await mobilePage.goto(`${BASE}/academy/financial-ai-fundamentals/qa-fixture-two`, {
          waitUntil: "load",
        });
        await screenshotOne(mobilePage, "published-lesson-template-mobile");
        await mobileContext.close();
      }

      // --- 10. Draft / archived exclusion ---------------------------------
      {
        const context = await browser.newContext();
        const page = await context.newPage();

        await check("A draft lesson's route returns 404 (never leaks publicly)", async () => {
          const res = await page.goto(
            `${BASE}/academy/financial-ai-fundamentals/what-makes-financial-ai-different`
          );
          assert(res && res.status() === 404, `expected 404, got ${res?.status()}`);
        });

        await check("An archived (fixture) lesson's route returns 404", async () => {
          const res = await page.goto(`${BASE}/academy/financial-ai-fundamentals/qa-fixture-archived`);
          assert(res && res.status() === 404, `expected 404, got ${res?.status()}`);
        });

        await context.close();
      }

      // --- 11. Published lesson counts ------------------------------------
      {
        const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
        const page = await context.newPage();
        await page.goto(`${BASE}/academy`, { waitUntil: "load" });

        await check("Course card shows the accurate published-lesson count (3, from 3 fixtures)", async () => {
          // 2027 Vietnamese-first round: this text comes from
          // academy.lessonsPublishedLabel (src/lib/i18n), so with "vi" now
          // the default locale the static SSR output this forced-"en"
          // context received first paints in Vietnamese and only shows
          // this exact English count once client hydration corrects it —
          // wait for it rather than reading body text synchronously right
          // after "load" (see the matching comment on the homepage video
          // check above for the full timing explanation).
          await page.locator("body", { hasText: "3 lessons published" }).first().waitFor({ timeout: 5000 });
          const text = await page.innerText("body");
          assert(
            text.includes("3 lessons published"),
            `expected to find "3 lessons published" in the Academy page body`
          );
        });

        await context.close();
      }

      // --- 12. Prev/next lesson navigation ---------------------------------
      {
        const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
        const page = await context.newPage();
        await page.goto(`${BASE}/academy/financial-ai-fundamentals/qa-fixture-two`, {
          waitUntil: "load",
        });

        await check("Previous/Next lesson links point to the correct adjacent lessons", async () => {
          const prevLink = page.locator('a[href="/academy/financial-ai-fundamentals/qa-fixture-one"]');
          const nextLink = page.locator('a[href="/academy/financial-ai-fundamentals/qa-fixture-three"]');
          await prevLink.waitFor({ state: "visible", timeout: 5000 });
          await nextLink.waitFor({ state: "visible", timeout: 5000 });
          await nextLink.click();
          await page.waitForURL(`${BASE}/academy/financial-ai-fundamentals/qa-fixture-three`, {
            timeout: 5000,
          });
        });

        await check("The last published lesson shows a Previous link but no Next link", async () => {
          // Already navigated to qa-fixture-three via the Next click above.
          await page.waitForURL(`${BASE}/academy/financial-ai-fundamentals/qa-fixture-three`, {
            timeout: 5000,
          });
          const prevLink = page.locator('a[href="/academy/financial-ai-fundamentals/qa-fixture-two"]');
          await prevLink.waitFor({ state: "visible", timeout: 5000 });
          const archivedLink = await page
            .locator('a[href="/academy/financial-ai-fundamentals/qa-fixture-archived"]')
            .count();
          assert(archivedLink === 0, "the archived fixture lesson must never appear as a Next link");
        });

        await context.close();
      }

      // --- 13. Lesson video embed: click-to-load mechanics -----------------
      // Phase 1.2 §8: closes the gaps the brief called out specifically —
      // thumbnail rendering for a given video ID, click-to-load iframe
      // behavior, no iframe before interaction, resilience to a thumbnail
      // load failure, and a lesson with no video ID at all rendering no
      // video section. Uses qa-fixture-two's fake, clearly-non-real
      // `youtubeVideoId` (see FIXTURE_FILES above) — this is a MOCKED,
      // locally-controlled check of the embed component's own UI logic,
      // not a real YouTube connectivity test. It proves nothing about
      // whether the real channel/video exists, and claims nothing about
      // that; see the release report's YouTube Integration Verification
      // section for what real external connectivity was and wasn't
      // actually checked.
      {
        const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
        const page = await context.newPage();

        await check("Lesson video: no iframe is present before any user interaction", async () => {
          await page.goto(`${BASE}/academy/financial-ai-fundamentals/qa-fixture-two`, {
            waitUntil: "load",
          });
          const iframeCount = await page.locator("iframe").count();
          assert(iframeCount === 0, `expected 0 iframes before interaction, found ${iframeCount}`);
        });

        await check("Lesson video: click-to-load thumbnail renders for the given video ID", async () => {
          const playButton = page.locator('button[aria-label^="Play:"]');
          await playButton.waitFor({ state: "visible", timeout: 5000 });
          const thumbnail = playButton.locator("img");
          const src = await thumbnail.getAttribute("src");
          // Final Video Experience Fix round: the Academy poster now uses
          // the same shared fallback hook as the Masterclass Library cards
          // (a plain <img>, not next/image), so the src is the real
          // i.ytimg.com URL directly rather than a same-origin
          // /_next/image?url=... proxy — no decodeURIComponent needed.
          assert(
            src && /i\.ytimg\.com.*QAFixtureNotReal/.test(src),
            `expected the thumbnail to reference the fixture's video ID via the direct i.ytimg.com URL, got "${src}"`
          );
        });

        await check("Lesson video: clicking the thumbnail loads the iframe embed", async () => {
          await page.locator('button[aria-label^="Play:"]').click();
          const iframe = page.locator("iframe");
          await iframe.waitFor({ state: "attached", timeout: 5000 });
          const src = await iframe.getAttribute("src");
          assert(
            src && src.includes("youtube-nocookie.com/embed/QAFixtureNotReal"),
            `expected a youtube-nocookie embed src, got "${src}"`
          );
        });

        await check("Academy video thumbnail: a failed remote request falls back to the local branded image (no broken-image icon), and the play control still works", async () => {
          // Deterministically simulate a thumbnail load failure (rather
          // than relying on real network conditions, which differ between
          // this sandbox and a normal CI/dev environment) by intercepting
          // and aborting the direct i.ytimg.com request before navigating
          // — registering the route BEFORE page.goto means the very first
          // request attempt fails immediately, which is also what
          // reproduces the pre-hydration race this registry's shared
          // useThumbnailFallback hook is specifically designed to catch
          // (see its doc comment): a server-rendered <img> can finish
          // failing before React hydrates and attaches onError.
          const thumbnailPattern = "https://i.ytimg.com/**";
          await page.route(thumbnailPattern, (route) => route.abort("failed"));
          await page.goto(`${BASE}/academy/financial-ai-fundamentals/qa-fixture-two`, {
            waitUntil: "load",
          });
          const playButton = page.locator('button[aria-label^="Play:"]');
          await playButton.waitFor({ state: "visible", timeout: 5000 });
          const thumbnail = playButton.locator("img[data-thumbnail-state]");
          // qa-fixture-two has no relatedMasterclassId (it's a raw
          // youtubeVideoId fixture), so there is no owner thumbnail here —
          // the chain goes straight from "remote" (failed) to "fallback".
          await page.waitForFunction(
            () => document.querySelector("img[data-thumbnail-state]")?.getAttribute("data-thumbnail-state") === "fallback",
            { timeout: 8000 }
          );
          const thumbSrc = await thumbnail.getAttribute("src");
          assert(/fallback-thumbnail\.svg$/.test(thumbSrc ?? ""), `expected the fallback image src, got "${thumbSrc}"`);
          const naturalWidth = await thumbnail.evaluate((el) => el.naturalWidth);
          assert(naturalWidth > 0, `expected the fallback image to actually paint (naturalWidth > 0), got ${naturalWidth}`);

          // The control must stay present and clickable even though its
          // thumbnail image failed to load — a broken thumbnail must never
          // take down the whole play affordance.
          await playButton.click();
          const iframe = page.locator("iframe");
          await iframe.waitFor({ state: "attached", timeout: 5000 });
          const src = await iframe.getAttribute("src");
          assert(
            src && src.includes("youtube-nocookie.com/embed/QAFixtureNotReal"),
            "clicking play after a thumbnail failure should still load the real embed"
          );
          await page.unroute(thumbnailPattern);
        });

        await check("Academy video: owner-provided local thumbnail is used first when the registry has one", async () => {
          // ai-solution-architecture-001 has a real (temporary, test-only)
          // owner thumbnail fixture on disk for this run — see
          // writeOwnerThumbnailFixture(). The lesson poster must start at
          // the "owner" stage and request that local file, not the remote
          // YouTube thumbnail, per the fallback order in brief §3.
          await page.goto(`${BASE}/academy/ai-solution-architecture/ai-solution-architecture-fundamentals`, {
            waitUntil: "load",
          });
          const thumbnail = page.locator('button[aria-label^="Play:"] img[data-thumbnail-state]');
          await thumbnail.waitFor({ state: "visible", timeout: 5000 });
          await page.waitForFunction(
            () => (document.querySelector('button[aria-label^="Play:"] img') )?.naturalWidth > 0,
            { timeout: 8000 }
          );
          const state = await thumbnail.getAttribute("data-thumbnail-state");
          const src = await thumbnail.getAttribute("src");
          assert(state === "owner", `expected the owner-thumbnail stage, got data-thumbnail-state="${state}"`);
          assert(
            /\/images\/masterclasses\/ai-solution-architecture-001\.webp$/.test(src ?? ""),
            `expected the real owner thumbnail asset's src, got "${src}"`
          );
        });

        await check("Academy video: an owner-provided thumbnail that fails to load falls through to the real YouTube thumbnail stage, not straight to the generic fallback", async () => {
          // brief §3: "If an owner image fails, try the YouTube thumbnail
          // before the generic fallback (not skip straight to it)." A
          // fresh context+page (the same pattern the Masterclass Library's
          // own remote-success/remote-fallback checks already use below)
          // rather than this block's long-lived, many-times-reused `page`
          // — a page that has already been through many navigations and
          // page.route/unroute cycles in this same run was observed, during
          // this check's own development, to make the two routes below
          // unreliable together (the remote fulfill route silently not
          // intercepting, real traffic hitting this sandbox's blocked
          // i.ytimg.com host instead). A clean context avoids that
          // leftover-state class of flakiness entirely.
          //
          // Only the owner asset's own request is aborted; the real
          // i.ytimg.com request is fulfilled with a fake 1x1 PNG (same
          // technique as the Masterclass Library's own remote-success
          // check), so landing on "remote" here — rather than this
          // sandbox's real network reaching i.ytimg.com — is what's
          // actually being proven: the component correctly tries the
          // YouTube stage and does not skip it.
          const context2 = await browser.newContext({ viewport: { width: 1440, height: 900 } });
          const page2 = await context2.newPage();
          const ownerPattern = "**/images/masterclasses/ai-solution-architecture-001.webp";
          const onePxPng = Buffer.from(
            "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=",
            "base64"
          );
          await page2.route(ownerPattern, (route) => route.abort("failed"));
          await page2.route("https://i.ytimg.com/**", (route) =>
            route.fulfill({ status: 200, contentType: "image/png", body: onePxPng })
          );
          await page2.goto(`${BASE}/academy/ai-solution-architecture/ai-solution-architecture-fundamentals`, {
            waitUntil: "load",
          });
          const thumbnail = page2.locator('button[aria-label^="Play:"] img[data-thumbnail-state]');
          await thumbnail.waitFor({ state: "visible", timeout: 5000 });
          await page2.waitForFunction(
            () => (document.querySelector('button[aria-label^="Play:"] img'))?.naturalWidth > 0,
            { timeout: 8000 }
          );
          const state = await thumbnail.getAttribute("data-thumbnail-state");
          const src = await thumbnail.getAttribute("src");
          const naturalWidth = await thumbnail.evaluate((el) => el.naturalWidth);
          assert(state === "remote", `expected the chain to land on "remote" (not skip to "fallback"), got data-thumbnail-state="${state}"`);
          assert(/i\.ytimg\.com/.test(src ?? ""), `expected the real YouTube thumbnail src after the owner image failed, got "${src}"`);
          assert(naturalWidth === 1, `expected the fake 1x1 fulfilled image to actually load (naturalWidth 1), got ${naturalWidth}`);
          await context2.close();
        });

        await check("Academy video: 'Watch on YouTube' link is present and correct both before and after the embedded player loads", async () => {
          await page.goto(`${BASE}/academy/financial-ai-fundamentals/qa-fixture-two`, { waitUntil: "load" });
          const watchLink = page.locator('a[href="https://www.youtube.com/watch?v=QAFixtureNotReal"]', {
            hasText: /Watch on YouTube/i,
          });
          await watchLink.waitFor({ state: "visible", timeout: 5000 });

          await page.locator('button[aria-label^="Play:"]').click();
          const iframe = page.locator("iframe");
          await iframe.waitFor({ state: "attached", timeout: 5000 });
          // The link must still be there (and still correct) after the
          // iframe has loaded — brief §4: "must remain available even
          // after the embedded player has loaded."
          await watchLink.waitFor({ state: "visible", timeout: 5000 });
        });

        await check("A lesson with no video ID renders no video section at all", async () => {
          // qa-fixture-one has no youtubeVideoId set (see FIXTURE_FILES).
          await page.goto(`${BASE}/academy/financial-ai-fundamentals/qa-fixture-one`, {
            waitUntil: "load",
          });
          const iframeCount = await page.locator("iframe").count();
          const playButtonCount = await page.locator('button[aria-label^="Play:"]').count();
          assert(
            iframeCount === 0 && playButtonCount === 0,
            `expected no video UI at all for a lesson with no youtubeVideoId (iframes=${iframeCount}, playButtons=${playButtonCount})`
          );
        });

        await context.close();
      }

      // --- 14. Legacy anchors ----------------------------------------------
      {
        const context = await browser.newContext();
        const page = await context.newPage();

        await check("Legacy anchor #experience redirects to /experience", async () => {
          await page.goto(`${BASE}/#experience`, { waitUntil: "load" });
          await page.waitForURL(`${BASE}/experience`, { timeout: 5000 });
        });

        await check("Legacy anchor #skills redirects to /competencies", async () => {
          await page.goto(`${BASE}/#skills`, { waitUntil: "load" });
          await page.waitForURL(`${BASE}/competencies`, { timeout: 5000 });
        });

        await context.close();
      }

      // --- 15. Blog route ----------------------------------------------------
      {
        const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
        const page = await context.newPage();

        await check("Blog list route loads and links to an article", async () => {
          await page.goto(`${BASE}/blog`, { waitUntil: "load" });
          const link = page.locator('a[href^="/blog/"]').first();
          await link.waitFor({ state: "visible", timeout: 5000 });
          await link.click();
          await page.waitForURL(/\/blog\/.+/, { timeout: 5000 });
          const url = page.url();
          assert(/\/blog\/.+/.test(url), `expected an article URL, got ${url}`);
        });

        await context.close();
      }

      // --- 16. Homepage YouTube error / fallback state ---------------------
      {
        const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
        const page = await context.newPage();
        await page.goto(`${BASE}/`, { waitUntil: "load" });

        await check("Homepage video section shows either a real video or an honest fallback (never blank)", async () => {
          const section = page.locator("#latest-video");
          // 2027 Vietnamese-first round: with "vi" now the default locale,
          // the server-rendered HTML this context's forced "en" preference
          // seeded first paints in Vietnamese (no stored preference exists
          // yet when the static HTML was generated at build time) and only
          // shows "unavailable" once client hydration reads localStorage
          // and re-renders — a real, brief window that didn't exist when
          // English was the default (the SSR output matched the forced
          // preference immediately, with nothing to wait for). Wait for
          // either outcome instead of checking synchronously right after
          // "load", matching how the rest of this suite already handles
          // anything state-dependent.
          const fallback = section.locator("text=/unavailable|Unavailable/i");
          const realVideo = section.locator('a[href*="youtube.com/watch"]');
          await Promise.race([
            fallback.first().waitFor({ state: "visible", timeout: 5000 }),
            realVideo.first().waitFor({ state: "visible", timeout: 5000 }),
          ]).catch(() => {});
          const hasFallback = await fallback.count();
          const hasRealVideo = await realVideo.count();
          assert(
            hasFallback > 0 || hasRealVideo > 0,
            "neither the fallback message nor a real video link was found — section may be rendering blank"
          );
        });

        await context.close();
      }

      // --- 17. Contact mailto fallback ---------------------------------------
      {
        const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
        const page = await context.newPage();
        await page.goto(`${BASE}/contact`, { waitUntil: "load" });

        await check("Contact form uses the mailto fallback when no Formspree endpoint is configured", async () => {
          const submitButton = page.locator('button[type="submit"]');
          await submitButton.waitFor({ state: "visible", timeout: 5000 });
          const buttonText = await submitButton.innerText();
          assert(
            /email app|Send via email/i.test(buttonText),
            `expected the submit button to read the mailto-fallback label, got "${buttonText}"`
          );
          const hint = page.locator("text=/email app|mail client/i");
          await hint.first().waitFor({ state: "visible", timeout: 5000 });
        });

        await context.close();
      }

      // --- 18. Masterclass Library (Phase 2) --------------------------------
      {
        const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
        const page = await context.newPage();
        await page.goto(`${BASE}/`, { waitUntil: "load" });

        await check("Desktop nav: Masterclasses link navigates to /masterclasses", async () => {
          await page.locator("nav a", { hasText: /^Masterclasses$/ }).first().click();
          await page.waitForURL(`${BASE}/masterclasses`, { timeout: 5000 });
        });

        await check("Masterclass Library heading renders", async () => {
          const heading = page.locator("h2", { hasText: "Financial AI Masterclass Library" });
          await heading.waitFor({ state: "visible", timeout: 5000 });
        });

        await check("Masterclass Library renders real, verified published entries (no fabrication)", async () => {
          // The empty-registry state itself is exercised separately, in its
          // own fully isolated build+server cycle — see
          // testEmptyMasterclassRegistry(). This checks the REAL, current
          // populated state. Deliberately NOT an exact count (brief: "do
          // not hardcode the assumption that the Masterclass Library will
          // always contain exactly five videos") — just a loose,
          // non-zero, not-absurdly-large fabrication guard. Latest
          // Masterclasses is hidden below LATEST_SECTION_MIN_ENTRIES, so at
          // today's volume each real entry appears at most twice (Featured
          // + Browse All), not three times.
          const watchLinks = page.locator('a[href*="youtube.com/watch"]');
          await watchLinks.first().waitFor({ state: "visible", timeout: 5000 });
          const count = await watchLinks.count();
          assert(count > 0 && count < 30, `expected a plausible, bounded number of real YouTube watch links, got ${count}`);
        });

        await check("Latest Masterclasses section is hidden at today's low entry volume (no duplicate-card page bloat)", async () => {
          const heading = page.locator("h2", { hasText: /^Latest Masterclasses$/ });
          assert((await heading.count()) === 0, "expected the Latest Masterclasses section to be hidden below LATEST_SECTION_MIN_ENTRIES");
        });

        await check("Featured masterclass is still discoverable in Browse All's default (unfiltered) view", async () => {
          // With Latest hidden, Browse All is the only place to find
          // every video — the featured one must not have become
          // undiscoverable there.
          const featuredTitle = await page
            .locator("h3.font-display.text-2xl")
            .first()
            .innerText();
          const browseCard = page.locator("h3", { hasText: featuredTitle.slice(0, 20) });
          assert((await browseCard.count()) >= 1, `expected the featured entry ("${featuredTitle}") to also appear in Browse All`);
        });

        await check("Masterclass card for the real 'AI Agent' video shows no broken or fabricated Academy-lesson link", async () => {
          // financial-ai-001 (the real "AI Agent" video) has a
          // relatedCourseId but deliberately NO relatedLessonId, since no
          // published Academy lesson exists for it yet — its card must
          // therefore show no "Read the Academy lesson" link at all,
          // never a broken or draft one.
          const card = page
            .locator("xpath=//h3[contains(., 'AI Agent')]/ancestor::div[contains(@class, 'rounded-2xl')][1]")
            .first();
          await card.waitFor({ state: "visible", timeout: 5000 });
          const lessonLink = card.locator("a", { hasText: /Read the Academy lesson/i });
          assert((await lessonLink.count()) === 0, "expected no 'Read the Academy lesson' link on the AI Agent card");
        });

        await check("Masterclass cards for the 2 real AI Solution Architecture videos link to their real, published Academy lessons", async () => {
          const readLessonLinks = page.locator('a[href^="/academy/ai-solution-architecture/"]', {
            hasText: /Read the Academy lesson/i,
          });
          const count = await readLessonLinks.count();
          assert(count >= 2, `expected at least 2 real Academy-lesson cross-links (one per card instance), found ${count}`);
        });

        await check("Learning Roadmap shows planned topics as Planned, never mislabeling a different real video's topic as available", async () => {
          // Financial AI roadmap position 1 is "Artificial Intelligence" —
          // no real video covers that exact topic (the real
          // financial-ai-001 video is about AI agents, a different topic
          // not in this roadmap list at all), so position 1 must read
          // "Planned", not "Available now", even though a real video DOES
          // exist with masterclassNumber 1 in that series. See
          // roadmapTopicPosition's doc comment in src/types/masterclass.ts.
          const row = page.locator("li", { hasText: /^1\.\s*Artificial Intelligence/ }).first();
          await row.waitFor({ state: "visible", timeout: 5000 });
          const rowText = await row.innerText();
          assert(/Planned/.test(rowText), `expected roadmap row 1 ("Artificial Intelligence") to read "Planned", got: ${rowText}`);
          assert(!/Available now/.test(rowText), `expected roadmap row 1 to NOT read "Available now", got: ${rowText}`);
        });

        await check("Learning Roadmap shows a 3rd, distinct state for a topic with a real written lesson but no video yet", async () => {
          // AI Solution Architecture position 3, "LLM Application
          // Architecture", has a real PUBLISHED Academy lesson
          // (ai-solution-architecture-03) but no registered Masterclass
          // video — it must read "Lesson available", never plain
          // "Planned" (which would hide that real content exists) and
          // never "Available now" (which would imply a video exists).
          const row = page.locator("li", { hasText: /^3\.\s*LLM Application Architecture/ }).first();
          await row.waitFor({ state: "visible", timeout: 5000 });
          const rowText = await row.innerText();
          assert(/Lesson available/.test(rowText), `expected roadmap row 3 ("LLM Application Architecture") to read "Lesson available", got: ${rowText}`);
          assert(!/Available now/.test(rowText), `expected roadmap row 3 to NOT read "Available now", got: ${rowText}`);
          const lessonLink = row.locator('a[href="/academy/ai-solution-architecture/llm-application-architecture"]');
          assert((await lessonLink.count()) === 1, "expected roadmap row 3 to link directly to the real, published LLM Application Architecture lesson");
        });

        await check("Learning Roadmap's 'Available now' topics link directly to their real, matching verified video", async () => {
          // AI Solution Architecture position 1 ("Fundamentals") does have
          // a real matching video (roadmapTopicPosition: 1) — its row
          // must link straight to that real YouTube watch page.
          const row = page.locator("li", { hasText: /^1\.\s*AI Solution Architecture Fundamentals/ }).first();
          await row.waitFor({ state: "visible", timeout: 5000 });
          const videoLink = row.locator('a[href="https://www.youtube.com/watch?v=85MGkrtkbz0"]');
          assert((await videoLink.count()) === 1, "expected roadmap row 1 (AI Solution Architecture) to link directly to the real verified video");
        });

        await check("'View Learning Roadmap' actually navigates to that series' roadmap section, not just a silent filter change", async () => {
          await page.goto(`${BASE}/masterclasses`, { waitUntil: "load" });
          // The button's own text also includes a trailing " →" arrow, so
          // this must be a substring match, not an exact "^...$" one.
          const viewRoadmapButtons = page.locator("button", { hasText: /View learning roadmap/i });
          await viewRoadmapButtons.nth(2).waitFor({ state: "visible", timeout: 5000 });
          // The AI Solution Architecture series card is the 3rd priority
          // series card — click its button and confirm the matching
          // roadmap card scrolls into view.
          const target = page.locator("#roadmap-ai-solution-architecture");
          const beforeBox = await target.boundingBox();
          await viewRoadmapButtons.nth(2).click();
          await page.waitForTimeout(600); // smooth-scroll settle
          const afterBox = await target.boundingBox();
          assert(beforeBox && afterBox, "expected the roadmap target card to be present before and after the click");
          assert(
            afterBox.y < beforeBox.y,
            `expected the page to scroll toward the roadmap card (afterBox.y ${afterBox.y} should be less than beforeBox.y ${beforeBox.y})`
          );
        });

        await check("Browse All Masterclasses: series filter narrows results, and search finds a real video by title", async () => {
          await page.goto(`${BASE}/masterclasses`, { waitUntil: "load" });
          const searchBox = page.getByPlaceholder(/Search masterclasses by title or topic/i);
          await searchBox.fill("zzz_no_such_masterclass_xyz");
          const noResults = page.locator("text=/No masterclasses match your search\\./i");
          await noResults.waitFor({ state: "visible", timeout: 5000 });
          await searchBox.fill("RAG Architecture");
          const match = page.locator("h3", { hasText: /RAG Architecture/i });
          assert((await match.count()) > 0, "expected search to find the real RAG Architecture masterclass by title substring");
        });

        await check("SEO: /masterclasses has the correct canonical URL and OG/Twitter metadata", async () => {
          await page.goto(`${BASE}/masterclasses`, { waitUntil: "load" });
          // Every page's canonical resolves through the app's configured
          // metadataBase (the real production domain), regardless of which
          // host is actually serving this test run — the same reason the
          // existing blog SEO check below only asserts the marker's
          // presence rather than a host-specific URL. Assert the real
          // production domain, not this run's localhost BASE.
          const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
          assert(
            canonical === "https://dantran.vercel.app/masterclasses",
            `expected canonical href to be https://dantran.vercel.app/masterclasses, got ${canonical}`
          );
          const ogTitle = await page.locator('meta[property="og:title"]').getAttribute("content");
          assert(/Financial AI Masterclass Library/.test(ogTitle ?? ""), `expected og:title to mention the new heading, got "${ogTitle}"`);
          const ogImage = await page.locator('meta[property="og:image"]').getAttribute("content");
          assert(Boolean(ogImage), "expected an og:image fallback to be present");
          const twitterCard = await page.locator('meta[name="twitter:card"]').getAttribute("content");
          assert(twitterCard === "summary_large_image", `expected twitter:card to be summary_large_image, got "${twitterCard}"`);
        });

        await check("No VideoObject structured data is emitted while publish dates remain unconfirmed-exact (Google's schema requires uploadDate)", async () => {
          // Masterclass Final Quality round: per Google's current
          // VideoObject guidance, uploadDate is a REQUIRED field. This
          // registry's publish dates are only approximate (resolved from
          // YouTube's rounded relative-time labels — see entries.ts), so
          // emitting a precise-looking uploadDate would assert a precision
          // this data doesn't have.
          //
          // Final Video Experience Fix round correction: eligibility is now
          // tracked per entry (MasterclassEntry.dateVerifiedExact) rather
          // than one page-level flag (src/app/masterclasses/page.tsx), so a
          // future entry with a confirmed date can appear without waiting
          // on every other entry. None of the 5 registered entries has
          // dateVerifiedExact set yet, so the whole ItemList is still
          // correctly absent today — checked here across every JSON-LD
          // script on the page (the root layout's own Person schema is
          // still expected to be present and is not itself an error).
          const scripts = await page.locator('script[type="application/ld+json"]').allInnerTexts();
          assert(scripts.length > 0, "expected at least the root layout's own JSON-LD (e.g. Person schema) to be present");
          const hasVideoItemList = scripts.some((raw) => {
            try {
              const data = JSON.parse(raw);
              return (
                data["@type"] === "ItemList" &&
                Array.isArray(data.itemListElement) &&
                data.itemListElement.some((el) => el.item?.["@type"] === "VideoObject")
              );
            } catch {
              return false;
            }
          });
          assert(!hasVideoItemList, "expected no VideoObject ItemList JSON-LD until every entry's publishedAt is confirmed exact");
        });

        // Both checks below scope to the system-design-001 card specifically
        // (via its watch link, since MasterclassThumbnail's alt text is
        // empty) rather than ".first()" on the page — the Final Video
        // Experience Fix round gave ai-solution-architecture-001 a real
        // owner-thumbnail fixture for this test run (see
        // writeOwnerThumbnailFixture), so whichever card renders first
        // (Featured or otherwise) can no longer be assumed to start at the
        // "remote" stage. system-design-001 deliberately has no owner
        // fixture, so it still exercises the "no override, start at remote"
        // path these two checks are about.
        await check("Masterclass thumbnails fall back to the local branded image on a failed remote request, never a broken-image icon", async () => {
          const context2 = await browser.newContext({ viewport: { width: 1440, height: 900 } });
          const page2 = await context2.newPage();
          await page2.route("https://i.ytimg.com/**", (route) => route.abort("failed"));
          await page2.goto(`${BASE}/masterclasses`, { waitUntil: "load" });
          const card = page2.locator("div.rounded-2xl", {
            has: page2.locator('a[href="https://www.youtube.com/watch?v=0P9uRpEquy4"]'),
          });
          const thumb = card.locator("img[data-thumbnail-state]");
          await thumb.waitFor({ state: "visible", timeout: 5000 });
          // "remote" is this component's default state from first render,
          // before any load attempt has resolved either way — so this
          // polls for the error handler to actually have fired and flipped
          // the attribute, rather than racing a fixed sleep against it.
          await page2.waitForFunction(
            () => {
              const link = document.querySelector('a[href="https://www.youtube.com/watch?v=0P9uRpEquy4"]');
              const thumbCard = link?.closest("div.rounded-2xl");
              return thumbCard?.querySelector("img[data-thumbnail-state]")?.getAttribute("data-thumbnail-state") === "fallback";
            },
            { timeout: 8000 }
          );
          const src = await thumb.getAttribute("src");
          assert(/fallback-thumbnail\.svg$/.test(src ?? ""), `expected the fallback image src, got "${src}"`);
          // naturalWidth > 0 confirms the browser actually painted a real
          // image (the local SVG), not a broken-image icon with 0x0 intrinsic size.
          const naturalWidth = await thumb.evaluate((el) => el.naturalWidth);
          assert(naturalWidth > 0, `expected the fallback image to actually render (naturalWidth > 0), got ${naturalWidth}`);
          await context2.close();
        });

        await check("Masterclass thumbnails render the real remote YouTube image when the request succeeds", async () => {
          const context2 = await browser.newContext({ viewport: { width: 1440, height: 900 } });
          const page2 = await context2.newPage();
          // A 1x1 transparent PNG — enough to prove the success path (no
          // onError fallback) renders the real i.ytimg.com src, without
          // depending on this test environment's own outbound network
          // reaching the real YouTube CDN (see MasterclassThumbnail.tsx's
          // doc comment on why this sandbox itself cannot reach it).
          // naturalWidth === 1 is deliberately checked (not just > 0) —
          // "remote" is also this component's default pre-load state, so
          // merely seeing that attribute proves nothing by itself; a
          // natural width that exactly matches this fake 1x1 image is what
          // actually proves the real (intercepted) remote src loaded,
          // rather than nothing having loaded yet or the fallback (960x540)
          // having silently taken over.
          const onePxPng = Buffer.from(
            "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=",
            "base64"
          );
          await page2.route("https://i.ytimg.com/**", (route) =>
            route.fulfill({ status: 200, contentType: "image/png", body: onePxPng })
          );
          await page2.goto(`${BASE}/masterclasses`, { waitUntil: "load" });
          const card = page2.locator("div.rounded-2xl", {
            has: page2.locator('a[href="https://www.youtube.com/watch?v=0P9uRpEquy4"]'),
          });
          const thumb = card.locator("img[data-thumbnail-state]");
          await thumb.waitFor({ state: "visible", timeout: 5000 });
          await page2.waitForFunction(
            () => {
              const link = document.querySelector('a[href="https://www.youtube.com/watch?v=0P9uRpEquy4"]');
              const card = link?.closest("div.rounded-2xl");
              return (card?.querySelector("img[data-thumbnail-state]"))?.naturalWidth > 0;
            },
            { timeout: 8000 }
          );
          const state = await thumb.getAttribute("data-thumbnail-state");
          const src = await thumb.getAttribute("src");
          const naturalWidth = await thumb.evaluate((el) => el.naturalWidth);
          assert(state === "remote", `expected a successful thumbnail request to stay on the real remote image, got data-thumbnail-state="${state}"`);
          assert(/i\.ytimg\.com/.test(src ?? ""), `expected the real YouTube thumbnail src, got "${src}"`);
          assert(naturalWidth === 1, `expected the fake 1x1 fulfilled image to actually load (naturalWidth 1), got ${naturalWidth}`);
          await context2.close();
        });

        await check("Academy → Masterclass: the AI Solution Architecture Fundamentals lesson embeds its real, verified video", async () => {
          const lessonPage = await context.newPage();
          await lessonPage.goto(`${BASE}/academy/ai-solution-architecture/ai-solution-architecture-fundamentals`, { waitUntil: "load" });
          const playButton = lessonPage.locator('button[aria-label^="Play:"]');
          await playButton.waitFor({ state: "visible", timeout: 5000 });
          await playButton.click();
          const iframe = lessonPage.locator('iframe[src*="85MGkrtkbz0"]');
          await iframe.waitFor({ state: "visible", timeout: 5000 });
          await lessonPage.close();
        });

        await check("Academy → Masterclass: the RAG Architecture lesson embeds ITS OWN real, verified video (not lesson 1's)", async () => {
          // Mirrors the check above for the registry's 2nd Academy-linked
          // entry (ai-solution-architecture-002) — brief §8 asks for
          // "correct video identity for both Academy lessons" explicitly,
          // not just one, since a copy-paste bug could easily make both
          // lessons embed the same video without either check alone
          // catching it.
          const lessonPage = await context.newPage();
          await lessonPage.goto(`${BASE}/academy/ai-solution-architecture/rag-architecture`, { waitUntil: "load" });
          const playButton = lessonPage.locator('button[aria-label^="Play:"]');
          await playButton.waitFor({ state: "visible", timeout: 5000 });
          await playButton.click();
          const iframe = lessonPage.locator('iframe[src*="0EG9W0kIZuk"]');
          await iframe.waitFor({ state: "visible", timeout: 5000 });
          await lessonPage.close();
        });

        await check("Masterclass → Academy: the real AI Solution Architecture cards link to their real, published lessons (bidirectional)", async () => {
          await page.goto(`${BASE}/masterclasses`, { waitUntil: "load" });
          const readLessonLink = page
            .locator('a[href="/academy/ai-solution-architecture/ai-solution-architecture-fundamentals"]', {
              hasText: /Read the Academy lesson/i,
            })
            .first();
          await readLessonLink.waitFor({ state: "visible", timeout: 5000 });
          await readLessonLink.click();
          await page.waitForURL(`${BASE}/academy/ai-solution-architecture/ai-solution-architecture-fundamentals`, { timeout: 5000 });
          await page.goBack();
        });

        await check("/masterclasses has no horizontal overflow on mobile", async () => {
          const mobileContext = await browser.newContext({ viewport: { width: 390, height: 844 } });
          const mobilePage = await mobileContext.newPage();
          await mobilePage.goto(`${BASE}/masterclasses`, { waitUntil: "load" });
          const { scrollWidth, clientWidth } = await mobilePage.evaluate(() => ({
            scrollWidth: document.documentElement.scrollWidth,
            clientWidth: document.documentElement.clientWidth,
          }));
          assert(scrollWidth <= clientWidth + 1, `expected no horizontal overflow, got scrollWidth ${scrollWidth} > clientWidth ${clientWidth}`);
          await mobileContext.close();
        });

        await check("Mobile: every visible Masterclass thumbnail — including cards below the initial viewport — resolves to a real painted image, never a broken-image icon", async () => {
          // Forces every remote YouTube thumbnail request to fail (this
          // sandbox's own network can't reach i.ytimg.com anyway — see the
          // release report), so every card without an owner-thumbnail
          // fixture must reach "fallback", and the one card that does have
          // one (ai-solution-architecture-001) must still load its real
          // local asset — covering brief §5's "verify all visible
          // thumbnails are loaded" for cards a user only reaches by
          // scrolling, which a viewport-only check would miss entirely.
          const mobileContext = await browser.newContext({ viewport: { width: 390, height: 844 } });
          const mobilePage = await mobileContext.newPage();
          await mobilePage.route("https://i.ytimg.com/**", (route) => route.abort("failed"));
          await mobilePage.goto(`${BASE}/masterclasses`, { waitUntil: "load" });
          // Scroll to the bottom in steps so lazy-loaded (loading="lazy")
          // images below the fold actually get a chance to start loading,
          // not just whatever was already in the initial viewport.
          await mobilePage.evaluate(async () => {
            const step = window.innerHeight;
            const total = document.documentElement.scrollHeight;
            for (let y = 0; y < total; y += step) {
              window.scrollTo(0, y);
              await new Promise((r) => setTimeout(r, 120));
            }
            window.scrollTo(0, total);
          });
          await mobilePage.waitForFunction(
            () =>
              Array.from(document.querySelectorAll("img[data-thumbnail-state]")).every(
                (img) => img.getAttribute("data-thumbnail-state") !== "remote" || img.complete
              ),
            { timeout: 10000 }
          );
          const states = await mobilePage.evaluate(() =>
            Array.from(document.querySelectorAll("img[data-thumbnail-state]")).map((img) => ({
              state: img.getAttribute("data-thumbnail-state"),
              naturalWidth: img.naturalWidth,
            }))
          );
          assert(states.length >= 5, `expected at least the 5 registered masterclass thumbnails, found ${states.length}`);
          const broken = states.filter((s) => s.naturalWidth === 0);
          assert(
            broken.length === 0,
            `expected every thumbnail (including below-the-fold ones) to paint a real image, found ${broken.length} unpainted: ${JSON.stringify(states)}`
          );
          await mobileContext.close();
        });

        await screenshotBoth(context, "/masterclasses", "masterclass-library");
        await context.close();
      }

      // --- 19. Masterclass Library mobile nav -------------------------------
      {
        const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
        const page = await context.newPage();
        await page.goto(`${BASE}/`, { waitUntil: "load" });

        await check("Mobile nav: Masterclasses link is present and navigates", async () => {
          await page.locator('button[aria-label="Toggle menu"]').click();
          const link = page.locator('a:visible', { hasText: /^Masterclasses$/ });
          await link.waitFor({ state: "visible", timeout: 5000 });
          await link.click();
          await page.waitForURL(`${BASE}/masterclasses`, { timeout: 5000 });
        });

        await context.close();
      }

      // --- 20. Sitemap includes the Masterclass Library ----------------------
      {
        const context = await browser.newContext();
        const page = await context.newPage();

        await check("sitemap.xml lists /masterclasses", async () => {
          await page.goto(`${BASE}/sitemap.xml`, { waitUntil: "load" });
          const body = await page.content();
          assert(/\/masterclasses<\/loc>/.test(body), "expected <loc>.../masterclasses</loc> in sitemap.xml");
        });

        await context.close();
      }

      // --- 21. Phase 2.2: AI Solution Architecture real-content checks -------
      // Unlike the fixture-based checks above, these exercise the three real,
      // now-published lessons directly — added after a real mobile-rendering
      // defect (a long ASCII diagram blowing out horizontal page width on
      // mobile) was found and fixed during Phase 2.2's own manual
      // verification. Kept here so that regression, not just the one-off
      // manual check that originally caught it.
      const AI_SOLUTION_ARCH_LESSONS = [
        "ai-solution-architecture-fundamentals",
        "rag-architecture",
        "llm-application-architecture",
      ];
      {
        const context = await browser.newContext();
        const page = await context.newPage();

        await check("sitemap.xml lists all 3 published AI Solution Architecture lessons", async () => {
          await page.goto(`${BASE}/sitemap.xml`, { waitUntil: "load" });
          const body = await page.content();
          for (const slug of AI_SOLUTION_ARCH_LESSONS) {
            assert(
              body.includes(`/academy/ai-solution-architecture/${slug}</loc>`),
              `expected <loc>.../academy/ai-solution-architecture/${slug}</loc> in sitemap.xml`
            );
          }
        });

        for (const slug of AI_SOLUTION_ARCH_LESSONS) {
          await check(`Lesson "${slug}" loads, carries no editorial-note leak, and has no horizontal overflow on mobile`, async () => {
            const res = await page.goto(`${BASE}/academy/ai-solution-architecture/${slug}`, {
              waitUntil: "load",
            });
            assert(res && res.status() === 200, `expected 200, got ${res && res.status()}`);

            const body = await page.content();
            for (const marker of [
              "Editorial note (visible only in this draft",
              "CONTENT_EDITORIAL_NOTES.md",
              "not yet verified in the Masterclass registry",
            ]) {
              assert(!body.includes(marker), `found internal marker "${marker}" leaked into the rendered page`);
            }

            const viewport = page.viewportSize();
            await page.setViewportSize({ width: 390, height: 844 });
            await page.goto(`${BASE}/academy/ai-solution-architecture/${slug}`, { waitUntil: "load" });
            const overflow = await page.evaluate(
              () => document.documentElement.scrollWidth > document.documentElement.clientWidth
            );
            if (viewport) await page.setViewportSize(viewport);
            assert(!overflow, "page has horizontal overflow at 390px mobile width (check pre/table content)");
          });
        }

        await screenshotBoth(context, "/academy/ai-solution-architecture/ai-solution-architecture-fundamentals", "aisol-lesson1");
        await screenshotBoth(context, "/academy/ai-solution-architecture/rag-architecture", "aisol-lesson2");
        await screenshotBoth(context, "/academy/ai-solution-architecture/llm-application-architecture", "aisol-lesson3");

        await context.close();
      }

      // --- 22. FinTech Market Intelligence: Blog category/search/SEO/draft-exclusion checks ---
      // Of the 4 new research articles, the Japan FinTech Landscape
      // pillar piece is now genuinely, owner-approved published
      // (status: "published" on disk — no flip needed), and the MILIZE
      // Company Deep Dive is still prepared for a separate owner review:
      // flipBlogPostsToPublishedForPreview() (called in main() before
      // the build) recognizes an already-published file and leaves it
      // untouched, so it only still needs to temporarily flip MILIZE for
      // this one test run. Either way, both slugs' real, statically-
      // generated pages can be checked end-to-end below. The
      // Finatext/LayerX outlines stay in draft status for this entire
      // run and must still 404 and stay out of every public
      // listing/sitemap, exactly like a normal unapproved draft.
      const STILL_DRAFT_SLUGS = ["finatext-company-deep-dive-outline", "layerx-company-deep-dive-outline"];
      const PREVIEW_SLUGS = ["japan-fintech-landscape", "milize-company-deep-dive-ai-engineering"];
      {
        const context = await browser.newContext();
        const page = await context.newPage();

        await check("Blog heading reflects the FinTech Market Intelligence rebrand", async () => {
          await page.goto(`${BASE}/blog`, { waitUntil: "load" });
          const body = await page.content();
          assert(body.includes("FinTech Insights"), "expected the new Blog heading/subtitle text on /blog");
        });

        for (const slug of STILL_DRAFT_SLUGS) {
          await check(`Draft outline "${slug}" is not publicly reachable (404)`, async () => {
            const res = await page.goto(`${BASE}/blog/${slug}`);
            assert(res && res.status() === 404, `expected 404 for draft slug "${slug}", got ${res && res.status()}`);
          });
        }

        await check("sitemap.xml excludes the 2 still-draft outlines", async () => {
          await page.goto(`${BASE}/sitemap.xml`, { waitUntil: "load" });
          const body = await page.content();
          for (const slug of STILL_DRAFT_SLUGS) {
            assert(!body.includes(`/blog/${slug}</loc>`), `draft slug "${slug}" must not appear in sitemap.xml`);
          }
        });

        await check("/blog listing never mentions the still-draft outlines' titles", async () => {
          await page.goto(`${BASE}/blog`, { waitUntil: "load" });
          const body = await page.content();
          for (const marker of ["Finatext: Financial Infrastructure", "LayerX: AI-Native Business Automation"]) {
            assert(!body.includes(marker), `draft outline title "${marker}" leaked onto the public /blog listing`);
          }
        });

        await check("Blog search box shows an honest no-results state and finds matches by title substring", async () => {
          await page.goto(`${BASE}/blog`, { waitUntil: "load" });
          const searchBox = page.getByPlaceholder("Search articles…");
          await searchBox.fill("zzz_no_such_article_xyz");
          assert(
            await page.getByText("No articles match your search.").count() > 0,
            "expected the honest no-results message for a query that matches nothing"
          );
          await searchBox.fill("Japan FinTech Landscape");
          assert(
            (await page.getByText("Japan FinTech Landscape 2026").count()) > 0,
            "expected search to find the real published post by a title substring"
          );
        });

        await check(
          "The featured article is still discoverable through its category filter and through search",
          async () => {
            // Research Quality Review finding: the featured post was
            // previously excluded from regularPosts entirely, making it
            // undiscoverable once a reader filtered by category or
            // searched — this exercises both fixed paths directly.
            await page.goto(`${BASE}/blog`, { waitUntil: "load" });
            const categoryButton = page.getByRole("button", { name: "Japan FinTech Ecosystem" });
            assert(await categoryButton.count() > 0, "expected a Japan FinTech Ecosystem category filter button");
            assert(
              (await categoryButton.getAttribute("aria-pressed")) === "false",
              "expected the category button to start unselected (aria-pressed=false)"
            );
            await categoryButton.click();
            assert(
              (await categoryButton.getAttribute("aria-pressed")) === "true",
              "expected the category button to report aria-pressed=true once selected"
            );
            // Exactly one match, not two: the pinned "Featured" hero card
            // must not also render once a category filter is active,
            // or the article would appear twice on the page at once.
            assert(
              (await page.getByText("Japan FinTech Landscape 2026").count()) === 1,
              "expected the featured pillar article to appear exactly once when filtered by its own category (not duplicated with the featured hero card)"
            );

            await page.goto(`${BASE}/blog`, { waitUntil: "load" });
            const searchBox = page.getByPlaceholder("Search articles…");
            await searchBox.fill("25 Companies Shaping");
            assert(
              (await page.getByText("Japan FinTech Landscape 2026").count()) === 1,
              "expected the featured pillar article to appear exactly once in search results (not duplicated with the featured hero card)"
            );
          }
        );

        await check("Published blog post has OG/Twitter/canonical metadata and Article JSON-LD", async () => {
          await page.goto(`${BASE}/blog/japan-fintech-landscape`, { waitUntil: "load" });
          const body = await page.content();
          for (const marker of [
            'rel="canonical"',
            'property="og:title"',
            'property="og:image"',
            'name="twitter:card"',
            '"@type":"Article"',
          ]) {
            assert(body.includes(marker), `expected "${marker}" in the published post's <head>`);
          }
        });

        await check("/blog has no horizontal overflow on mobile", async () => {
          const viewport = page.viewportSize();
          await page.setViewportSize({ width: 390, height: 844 });
          await page.goto(`${BASE}/blog`, { waitUntil: "load" });
          const overflow = await page.evaluate(
            () => document.documentElement.scrollWidth > document.documentElement.clientWidth
          );
          if (viewport) await page.setViewportSize(viewport);
          assert(!overflow, "the Blog listing has horizontal overflow at 390px mobile width");
        });

        // --- The 2 articles prepared for owner review (temporarily
        // published for this run only — see flipBlogPostsToPublishedForPreview) ---

        await check("Japan FinTech Landscape pillar article is reachable and has valid JSON-LD", async () => {
          const res = await page.goto(`${BASE}/blog/${PREVIEW_SLUGS[0]}`, { waitUntil: "load" });
          assert(res && res.status() === 200, `expected 200 for the preview-published pillar article, got ${res && res.status()}`);
          // The root layout also renders its own site-wide Person
          // JSON-LD script before this page's content, so grab the LAST
          // application/ld+json tag on the page, not the first.
          const jsonLdText = await page.locator('script[type="application/ld+json"]').last().textContent();
          const parsed = JSON.parse(jsonLdText); // throws if malformed — the check itself is the assertion
          assert(parsed["@type"] === "Article", 'expected JSON-LD "@type" to be "Article"');
        });

        await check("Segment Industry breakdown counts are computed live and match the dataset", async () => {
          await page.goto(`${BASE}/blog/${PREVIEW_SLUGS[0]}`, { waitUntil: "load" });
          // These are the real, hand-counted values from
          // FINTECH_COMPANIES at the time this test was written — if the
          // dataset changes, update these alongside it. The point of
          // this check is to catch the article's prose drifting out of
          // sync with the data again, not to re-derive the dataset.
          // Uses getByText (accessible rendered text) rather than raw
          // page.content(): React's server-rendered output splits
          // adjacent JSX text expressions with <!-- --> hydration
          // comment markers, so a plain HTML-string substring search
          // for this text would never match even though it renders
          // correctly on screen.
          for (const expected of [
            "Financial AI & Automation (1 company)",
            "Open Banking & Embedded Finance (3 companies)",
            "Payments (5 companies)",
            "Financial Management & Accounting (4 companies)",
            "WealthTech (3 companies)",
            "Lending & Financing (2 companies)",
            "InsurTech (2 companies)",
            "RegTech & Digital Identity (2 companies)",
            "Digital Banking (3 companies)",
          ]) {
            assert(
              await page.getByText(expected).count() > 0,
              `expected live segment count "${expected}" in the rendered page`
            );
          }
        });

        await check("Company directory renders an expandable detail view with clickable sources", async () => {
          await page.goto(`${BASE}/blog/${PREVIEW_SLUGS[0]}`, { waitUntil: "load" });
          const detailsCount = await page.locator("details").count();
          assert(detailsCount >= 25, `expected at least 25 expandable company <details> entries, found ${detailsCount}`);
          // Expand one real company's row and confirm its sourced detail
          // (a material claim plus a clickable source link) renders.
          // Click the "Details ▾" toggle specifically, not the company
          // name (which is itself a target="_blank" link to the
          // company's website and would open a popup instead of just
          // toggling the row).
          const wealthNaviRow = page.locator("details", { hasText: "WealthNavi" }).first();
          await wealthNaviRow.getByText("Details ▾").click();
          assert(
            await page.getByText(/delisted from the Tokyo Stock Exchange/).count() > 0,
            "expected WealthNavi's claim-level citation to render once expanded"
          );
          assert(
            await page.locator('a[href="https://corp.wealthnavi.com/en/ir/library"]').count() > 0,
            "expected a clickable link to WealthNavi's cited source"
          );
        });

        await check("MILIZE Company Deep Dive is reachable, has no mobile overflow, and shows the affiliation disclosure", async () => {
          const res = await page.goto(`${BASE}/blog/${PREVIEW_SLUGS[1]}`, { waitUntil: "load" });
          assert(res && res.status() === 200, `expected 200 for the preview-published MILIZE article, got ${res && res.status()}`);
          const body = await page.content();
          assert(body.includes("Affiliation Disclosure"), "expected the Affiliation Disclosure heading to render");
          assert(body.includes("MIRAI PLUS"), "expected the affiliation disclosure's employer text to render");

          const viewport = page.viewportSize();
          await page.setViewportSize({ width: 390, height: 844 });
          await page.goto(`${BASE}/blog/${PREVIEW_SLUGS[1]}`, { waitUntil: "load" });
          const overflow = await page.evaluate(
            () => document.documentElement.scrollWidth > document.documentElement.clientWidth
          );
          if (viewport) await page.setViewportSize(viewport);
          assert(!overflow, "the MILIZE deep dive has horizontal overflow at 390px mobile width");
        });

        await screenshotBoth(context, `/blog/${PREVIEW_SLUGS[0]}`, "fintech-pillar-article-v2");
        await screenshotBoth(context, `/blog/${PREVIEW_SLUGS[1]}`, "fintech-milize-deepdive-v2");
        await screenshotBoth(context, "/blog", "fintech-blog-listing-v2");

        await context.close();
      }

      // --- 23. Bilingual Insights Localization (EN/VI) ---
      // Only japan-fintech-landscape has a real `translations.vi` entry.
      // PREVIEW_SLUGS[1] (milize) is flipped to "published" for this test
      // run only (see flipBlogPostsToPublishedForPreview) and has NO
      // Vietnamese translation — it's used below specifically to exercise
      // the "exists in English but not yet translated" notice path.
      {
        const context = await browser.newContext();
        const page = await context.newPage();

        await check("/vi/blog listing is reachable and renders Vietnamese chrome", async () => {
          const res = await page.goto(`${BASE}/vi/blog`, { waitUntil: "load" });
          assert(res && res.status() === 200, `expected 200 for /vi/blog, got ${res && res.status()}`);
          const body = await page.content();
          assert(body.includes("Góc nhìn Financial AI"), 'expected the Vietnamese blog heading "Góc nhìn Financial AI & FinTech"');
          assert(body.includes('lang="vi"'), 'expected a lang="vi" wrapper from src/app/vi/layout.tsx');
        });

        await check("/vi/blog/japan-fintech-landscape renders the real Vietnamese translation", async () => {
          const res = await page.goto(`${BASE}/vi/blog/${PREVIEW_SLUGS[0]}`, { waitUntil: "load" });
          assert(res && res.status() === 200, `expected 200, got ${res && res.status()}`);
          const body = await page.content();
          assert(
            body.includes("Toàn cảnh FinTech Nhật Bản 2026"),
            "expected the Vietnamese article title to render"
          );
          assert(body.includes("Tóm tắt điều hành"), "expected a translated section heading (Executive Summary)");
          assert(body.includes("Phương pháp nghiên cứu"), "expected the translated Methodology heading, per the brief's required terminology");
        });

        await check("EN<->VI hreflang and canonical are reciprocal and consistent on the translated article", async () => {
          // Note: page.content() serializes the live (post-hydration) DOM
          // via CDP, and the browser normalizes HTML attribute names to
          // lowercase when it parses them — so this checks lowercase
          // "hreflang", even though Next.js's raw SSR response text (as a
          // plain HTTP fetch would see it) writes it as "hrefLang".
          await page.goto(`${BASE}/blog/${PREVIEW_SLUGS[0]}`, { waitUntil: "load" });
          let body = await page.content();
          assert(body.includes(`hreflang="vi" href="https://dantran.vercel.app/vi/blog/${PREVIEW_SLUGS[0]}"`), "expected EN page to hreflang to the VI equivalent");
          assert(body.includes(`rel="canonical" href="https://dantran.vercel.app/blog/${PREVIEW_SLUGS[0]}"`), "expected EN page's own canonical to be self-referencing");

          await page.goto(`${BASE}/vi/blog/${PREVIEW_SLUGS[0]}`, { waitUntil: "load" });
          body = await page.content();
          assert(body.includes(`hreflang="en" href="https://dantran.vercel.app/blog/${PREVIEW_SLUGS[0]}"`), "expected VI page to hreflang back to the EN equivalent");
          assert(body.includes(`rel="canonical" href="https://dantran.vercel.app/vi/blog/${PREVIEW_SLUGS[0]}"`), "expected VI page's own canonical to be self-referencing (not pointing at EN)");
        });

        await check("Language switcher links connect the EN and VI equivalents of the same article", async () => {
          await page.goto(`${BASE}/blog/${PREVIEW_SLUGS[0]}`, { waitUntil: "load" });
          assert(
            (await page.locator(`a[href="/vi/blog/${PREVIEW_SLUGS[0]}"]`).count()) > 0,
            "expected a visible switcher link from the EN article to its VI equivalent"
          );
          await page.goto(`${BASE}/vi/blog/${PREVIEW_SLUGS[0]}`, { waitUntil: "load" });
          assert(
            (await page.locator(`a[href="/blog/${PREVIEW_SLUGS[0]}"]`).count()) > 0,
            "expected a visible switcher link from the VI article back to its EN equivalent"
          );
          // Listing pages too.
          await page.goto(`${BASE}/blog`, { waitUntil: "load" });
          assert((await page.locator('a[href="/vi/blog"]').count()) > 0, "expected a switcher link from /blog to /vi/blog");
          await page.goto(`${BASE}/vi/blog`, { waitUntil: "load" });
          assert((await page.locator('a[href="/blog"]').count()) > 0, "expected a switcher link from /vi/blog back to /blog");
        });

        await check("An existing-but-untranslated slug under /vi/blog shows an honest notice, not English content or a 404", async () => {
          const res = await page.goto(`${BASE}/vi/blog/${PREVIEW_SLUGS[1]}`, { waitUntil: "load" });
          assert(res && res.status() === 200, `expected 200 (a real notice page, not a 404) for untranslated slug, got ${res && res.status()}`);
          const body = await page.content();
          assert(body.includes("Chưa có bản dịch tiếng Việt"), "expected the Vietnamese 'not yet translated' notice");
          assert(!body.includes("Affiliation Disclosure"), "must not silently render the English article body under the /vi/ URL");
          assert(body.includes(`href="/blog/${PREVIEW_SLUGS[1]}"`), "expected a link through to the real English article");
          assert(body.includes('name="robots" content="noindex'), "expected the untranslated notice to be marked noindex");
        });

        await check("Draft slugs stay inaccessible under /vi/blog too", async () => {
          for (const slug of STILL_DRAFT_SLUGS) {
            const res = await page.goto(`${BASE}/vi/blog/${slug}`);
            assert(res && res.status() === 404, `expected 404 for draft slug "${slug}" under /vi/blog, got ${res && res.status()}`);
          }
        });

        await check("sitemap.xml includes /vi/blog and the translated article, but not the untranslated preview slug", async () => {
          await page.goto(`${BASE}/sitemap.xml`, { waitUntil: "load" });
          const body = await page.content();
          assert(body.includes(`<loc>https://dantran.vercel.app/vi/blog</loc>`), "expected /vi/blog in the sitemap");
          assert(body.includes(`<loc>https://dantran.vercel.app/vi/blog/${PREVIEW_SLUGS[0]}</loc>`), "expected the translated article's VI URL in the sitemap");
          assert(!body.includes(`/vi/blog/${PREVIEW_SLUGS[1]}</loc>`), "the untranslated preview slug must not appear in the sitemap under /vi/blog");
        });

        await check("Vietnamese search finds the article by its Vietnamese title substring", async () => {
          await page.goto(`${BASE}/vi/blog`, { waitUntil: "load" });
          const searchBox = page.getByPlaceholder("Tìm kiếm bài viết…");
          await searchBox.fill("Toàn cảnh FinTech");
          assert(
            (await page.getByText("Toàn cảnh FinTech Nhật Bản 2026").count()) > 0,
            "expected Vietnamese search to find the article by a Vietnamese title substring"
          );
          await searchBox.fill("zzz_khong_co_bai_nao_xyz");
          assert(
            (await page.getByText("Không có bài viết phù hợp.").count()) > 0,
            "expected the Vietnamese no-results message for a query matching nothing"
          );
        });

        await check("Vietnamese company-directory chrome renders translated labels, not English ones", async () => {
          await page.goto(`${BASE}/vi/blog/${PREVIEW_SLUGS[0]}`, { waitUntil: "load" });
          const body = await page.content();
          assert(body.includes("Loại hình / tình trạng công ty"), "expected the VI 'Company type / status' label");
          assert(body.includes("Chi tiết"), "expected the VI 'Details' toggle label");
          assert(!body.includes(">Company type / status:"), "the VI directory must not show the English chrome label");
        });

        await check("/vi/blog and the translated article have no horizontal overflow on mobile", async () => {
          const viewport = page.viewportSize();
          await page.setViewportSize({ width: 390, height: 844 });
          for (const url of ["/vi/blog", `/vi/blog/${PREVIEW_SLUGS[0]}`]) {
            await page.goto(`${BASE}${url}`, { waitUntil: "load" });
            const overflow = await page.evaluate(
              () => document.documentElement.scrollWidth > document.documentElement.clientWidth
            );
            assert(!overflow, `${url} has horizontal overflow at 390px mobile width`);
          }
          if (viewport) await page.setViewportSize(viewport);
        });

        await check("Academy and Masterclasses are unaffected by the bilingual blog work", async () => {
          const academyRes = await page.goto(`${BASE}/academy`, { waitUntil: "load" });
          assert(academyRes && academyRes.status() === 200, `expected /academy to still return 200, got ${academyRes && academyRes.status()}`);
          const masterclassesRes = await page.goto(`${BASE}/masterclasses`, { waitUntil: "load" });
          assert(masterclassesRes && masterclassesRes.status() === 200, `expected /masterclasses to still return 200, got ${masterclassesRes && masterclassesRes.status()}`);
        });

        await screenshotBoth(context, "/vi/blog", "bilingual-vi-blog-listing");
        await screenshotBoth(context, `/vi/blog/${PREVIEW_SLUGS[0]}`, "bilingual-vi-pillar-article");

        await context.close();
      }

      // --- 24. 2027 Vietnamese-first: default locale on first visit ---------
      // Unlike sections 1-23, these use pristineContext (the real,
      // unwrapped newContext — no "en" stored preference pre-seeded) to
      // verify the new default itself: a genuine first-time visitor with
      // no stored preference and no special browser configuration.
      {
        const context = await pristineContext({ viewport: { width: 1440, height: 900 } });
        const page = await context.newPage();
        const consoleMessages = [];
        page.on("console", (msg) => consoleMessages.push(msg.text()));
        await page.goto(`${BASE}/`, { waitUntil: "load" });

        await check("First-time visitor (no stored preference) sees Vietnamese by default", async () => {
          const htmlLang = await page.locator("html").getAttribute("lang");
          assert(htmlLang === "vi", `expected <html lang="vi">, got "${htmlLang}"`);
          const heading = page.locator("p", { hasText: "Kiến tạo tương lai tài chính thông minh" });
          await heading.waitFor({ state: "visible", timeout: 5000 });
        });

        await check("Vietnamese nav labels render for a first-time visitor", async () => {
          await page.locator("nav a", { hasText: /^Học viện$/ }).first().waitFor({ state: "visible", timeout: 5000 });
          await page.locator("nav a", { hasText: /^Liên hệ$/ }).first().waitFor({ state: "visible", timeout: 5000 });
          await page.locator("nav a", { hasText: /^Phòng thí nghiệm AI$/ }).first().waitFor({ state: "visible", timeout: 5000 });
        });

        await check("No hydration mismatch warnings on first paint in the new default locale", async () => {
          const hydrationWarnings = consoleMessages.filter((m) => /hydrat/i.test(m));
          assert(
            hydrationWarnings.length === 0,
            `found ${hydrationWarnings.length} hydration-related console message(s): ${hydrationWarnings.join(" | ")}`
          );
        });

        await context.close();
      }

      {
        // Browser language set to English — the site must never read
        // Accept-Language/navigator.language to pick a locale, per the
        // brief's explicit "browser settings must not override the
        // Vietnamese default" requirement.
        const context = await pristineContext({ viewport: { width: 1440, height: 900 }, locale: "en-US" });
        const page = await context.newPage();
        await page.goto(`${BASE}/`, { waitUntil: "load" });

        await check("A browser configured for English still gets the Vietnamese default (no Accept-Language override)", async () => {
          await page.locator("nav a", { hasText: /^Học viện$/ }).first().waitFor({ state: "visible", timeout: 5000 });
          const academyLinkCount = await page.locator("nav a", { hasText: /^Academy$/ }).count();
          assert(academyLinkCount === 0, "expected no English nav link for a browser-language-only visitor");
        });

        await context.close();
      }

      {
        const context = await pristineContext({ viewport: { width: 1440, height: 900 } });
        const page = await context.newPage();
        await page.goto(`${BASE}/academy`, { waitUntil: "load" });

        await check("Switching away from the Vietnamese default preserves the current page", async () => {
          await page.locator('button[aria-pressed]', { hasText: "EN" }).first().click();
          await page.waitForTimeout(300);
          assert(page.url() === `${BASE}/academy`, `expected to stay on /academy, got ${page.url()}`);
          await page.locator("nav a", { hasText: /^Academy$/ }).first().waitFor({ state: "visible", timeout: 5000 });
        });

        await context.close();
      }

      await browser.close();
    } finally {
      // Kill the whole process group (negative pid), not just the `npx`
      // child, so the actual `next-server` process launched underneath it
      // is reliably terminated too — see the spawn comment above. Falls
      // back to killing just the direct child if group-kill isn't
      // available (e.g. already exited, or an OS without POSIX process
      // groups), so this never throws and blocks cleanup.
      try {
        process.kill(-server.pid, "SIGTERM");
      } catch {
        server.kill("SIGTERM");
      }
      if (results.some((r) => !r.pass)) {
        console.error("\n--- server log (tail) ---\n" + serverLog.split("\n").slice(-40).join("\n"));
      }
    }
  } finally {
    removeFixtures();
    restoreBlogPostsToDraft();
    removeOwnerThumbnailFixture();

    // Phase 1.2 §7: guarantee the .next output left on disk is fixture-free.
    // Placed INSIDE this `finally` (not after the try/finally statement) so
    // it still runs even when the try above threw uncaught — e.g. a crash
    // before a single `check()` ran — not only on the clean-completion path.
    // A failed or crashed test run must still not leave a stale,
    // fixture-contaminated build sitting on disk.
    console.log("\nRebuilding without QA fixtures (so the final .next output is guaranteed fixture-free)...");
    try {
      await run("npx", ["next", "build"]);
      console.log("Clean, fixture-free production build regenerated.");
    } catch (err) {
      rebuildError = err instanceof Error ? err.message : String(err);
      console.error("Post-cleanup rebuild FAILED:", rebuildError);
    }
  }

  // Reached only if the try block above completed without throwing — an
  // uncaught crash skips straight to the top-level `.catch()` below, after
  // the `finally` above has already removed fixtures and attempted the
  // rebuild.
  const failed = results.filter((r) => !r.pass);
  console.log(`\n${results.length - failed.length}/${results.length} checks passed.`);
  if (failed.length > 0) {
    console.error(`\n${failed.length} FAILURE(S):`);
    for (const f of failed) console.error(`  - ${f.name}: ${f.error}`);
  }
  if (rebuildError) {
    console.error(`\nThe post-cleanup rebuild failed, so the .next output on disk may not be trustworthy: ${rebuildError}`);
  }
  if (failed.length > 0 || rebuildError) {
    process.exit(1);
  }
  process.exit(0);
}

// Final Video Experience Fix round, brief §5: "Verify all visible
// thumbnails are loaded before capturing final screenshots." Polls for
// every currently-rendered thumbnail <img> (Masterclass cards and the
// Academy video poster both carry data-thumbnail-state) to have finished
// its own load attempt one way or another — success, local fallback, or
// still "remote" and genuinely complete — so a screenshot doesn't
// accidentally capture a mid-flight, not-yet-decided image. Best-effort:
// a thumbnail that never resolves within the timeout (e.g. one still
// below the fold that lazy-loading hasn't triggered yet) does not fail
// the screenshot itself — this is a quality aid for what the screenshot
// shows, not a pass/fail assertion (those live in the checks above).
async function waitForThumbnailsSettled(page, timeout = 4000) {
  try {
    await page.waitForFunction(
      () => Array.from(document.querySelectorAll("img[data-thumbnail-state]")).every((img) => img.complete),
      { timeout }
    );
  } catch {
    // Timed out with something still loading — proceed anyway.
  }
}

async function screenshotOne(page, name) {
  await waitForThumbnailsSettled(page);
  await page.waitForTimeout(250);
  await page.screenshot({ path: path.join(SCREENSHOTS_DIR, `${name}.png`), fullPage: true });
  console.log(`  saved screenshot: ${name}.png`);
}

async function screenshotBoth(context, urlPath, name) {
  const page = context.pages()[0] ?? (await context.newPage());
  await page.goto(`${BASE}${urlPath}`, { waitUntil: "load" });
  await waitForThumbnailsSettled(page);
  await page.waitForTimeout(250);
  await page.screenshot({ path: path.join(SCREENSHOTS_DIR, `${name}-desktop.png`), fullPage: true });
  console.log(`  saved screenshot: ${name}-desktop.png`);

  const viewport = page.viewportSize();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${BASE}${urlPath}`, { waitUntil: "load" });
  await waitForThumbnailsSettled(page);
  await page.waitForTimeout(250);
  await page.screenshot({ path: path.join(SCREENSHOTS_DIR, `${name}-mobile.png`), fullPage: true });
  console.log(`  saved screenshot: ${name}-mobile.png`);
  if (viewport) await page.setViewportSize(viewport);
}

main().catch((err) => {
  // Safety net for a crash that happens before writeFixtures() runs, or
  // genuinely outside the try/finally in main() (e.g. a bug in main()
  // itself). In the normal crash path the finally in main() has already
  // called removeFixtures() and attempted the rebuild by the time an
  // exception reaches here — this second removeFixtures() call is a no-op
  // in that case (it checks fs.existsSync first).
  console.error(err);
  removeFixtures();
  restoreBlogPostsToDraft();
  removeOwnerThumbnailFixture();
  process.exit(1);
});

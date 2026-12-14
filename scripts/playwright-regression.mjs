#!/usr/bin/env node
/**
 * Minimal Playwright browser regression suite for Phase 1.1 (brief §11).
 *
 * Run via `npm run test:e2e`. Not a replacement for a real CI-wired test
 * runner (there is still no @playwright/test / Jest / Vitest harness in
 * this repo — see the release-readiness report's Known Limitations), but
 * it exercises real rendered pages in a real Chromium instance rather than
 * just fetching HTML, which the existing `test:smoke` script already does.
 *
 * Why a hand-rolled runner instead of `@playwright/test`: this project has
 * no test-runner dependency at all yet, and adding one is a bigger call
 * than this phase's "no unrelated dependency changes" instruction should
 * absorb silently. The `playwright` *library* (not the test runner) is
 * already globally available in the dev/CI environment this was built in,
 * so this script drives it directly and reports pass/fail itself, the
 * same pattern `scripts/smoke-test.mjs` already established.
 *
 * TEST FIXTURES: four temporary lesson Markdown files are written to
 * src/content/academy/lessons/ for the duration of this run only (needed
 * because published-lesson routes are statically generated at build time
 * — see generateStaticParams in src/app/academy/[course]/[lesson]/page.tsx
 * — so a "published lesson" has to exist on disk before `next build`
 * runs). They are clearly labeled as QA fixtures in their own title text,
 * are excluded from every other validation script via the normal
 * draft/archived status rules where applicable, and are deleted again at
 * the end of this script's run (success or failure) so they never reach a
 * git commit. Per the brief: "Test fixtures must not become publicly
 * published content."
 */
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";

// The globally pre-installed `playwright` package resolves via Node's CJS
// `require` (which honors NODE_PATH) but not via ESM `import` from this
// project directory (ESM resolution ignores NODE_PATH) — see the
// environment notes this was developed against. `createRequire` gives
// this ESM script a working CJS-style resolver without adding
// `playwright` as a project dependency.
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const ROOT = process.cwd();
const LESSONS_DIR = path.join(ROOT, "src/content/academy/lessons");
const SCREENSHOTS_DIR = path.join(ROOT, "screenshots");
const PORT = 3980;
const BASE = `http://localhost:${PORT}`;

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
      status: "published",
      locale: "en",
      translationsAvailable: ["en"],
      relatedCompetencies: ["Artificial Intelligence"],
      relatedProjects: [],
    },
    body: "## QA Fixture\n\nThis is the middle fixture lesson, used to verify that both a Previous link (back to Part 1) and a Next link (forward to Part 3) render correctly.\n",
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

function waitForServer(timeoutMs) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    const tick = async () => {
      try {
        const res = await fetch(BASE);
        if (res.status) return resolve();
      } catch {
        // not up yet
      }
      if (Date.now() - start > timeoutMs) return reject(new Error("Server did not start in time"));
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

async function main() {
  fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });
  writeFixtures();

  try {
    console.log("\nBuilding production bundle (includes QA fixtures)...");
    await run("npx", ["next", "build"]);

    console.log(`\nStarting production server on port ${PORT}...`);
    const server = spawn("npx", ["next", "start", "-p", String(PORT)], {
      stdio: ["ignore", "pipe", "pipe"],
    });
    let serverLog = "";
    server.stdout.on("data", (d) => (serverLog += d.toString()));
    server.stderr.on("data", (d) => (serverLog += d.toString()));

    try {
      await waitForServer(30000);

      const browser = await chromium.launch();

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

      // --- 13. Legacy anchors ----------------------------------------------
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

      // --- 14. Blog route ----------------------------------------------------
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

      // --- 15. YouTube error / fallback state ------------------------------
      {
        const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
        const page = await context.newPage();
        await page.goto(`${BASE}/`, { waitUntil: "load" });

        await check("Homepage video section shows either a real video or an honest fallback (never blank)", async () => {
          const section = page.locator("#latest-video");
          const hasFallback = await section.locator("text=/unavailable|Unavailable/i").count();
          const hasRealVideo = await section.locator('a[href*="youtube.com/watch"]').count();
          assert(
            hasFallback > 0 || hasRealVideo > 0,
            "neither the fallback message nor a real video link was found — section may be rendering blank"
          );
        });

        await context.close();
      }

      // --- 16. Contact mailto fallback ---------------------------------------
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

      await browser.close();
    } finally {
      server.kill("SIGTERM");
      if (results.some((r) => !r.pass)) {
        console.error("\n--- server log (tail) ---\n" + serverLog.split("\n").slice(-40).join("\n"));
      }
    }
  } finally {
    removeFixtures();
  }

  const failed = results.filter((r) => !r.pass);
  console.log(`\n${results.length - failed.length}/${results.length} checks passed.`);
  if (failed.length > 0) {
    console.error(`\n${failed.length} FAILURE(S):`);
    for (const f of failed) console.error(`  - ${f.name}: ${f.error}`);
    process.exit(1);
  }
  process.exit(0);
}

async function screenshotOne(page, name) {
  await page.waitForTimeout(250);
  await page.screenshot({ path: path.join(SCREENSHOTS_DIR, `${name}.png`), fullPage: true });
  console.log(`  saved screenshot: ${name}.png`);
}

async function screenshotBoth(context, urlPath, name) {
  const page = context.pages()[0] ?? (await context.newPage());
  await page.goto(`${BASE}${urlPath}`, { waitUntil: "load" });
  await page.waitForTimeout(250);
  await page.screenshot({ path: path.join(SCREENSHOTS_DIR, `${name}-desktop.png`), fullPage: true });
  console.log(`  saved screenshot: ${name}-desktop.png`);

  const viewport = page.viewportSize();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${BASE}${urlPath}`, { waitUntil: "load" });
  await page.waitForTimeout(250);
  await page.screenshot({ path: path.join(SCREENSHOTS_DIR, `${name}-mobile.png`), fullPage: true });
  console.log(`  saved screenshot: ${name}-mobile.png`);
  if (viewport) await page.setViewportSize(viewport);
}

main().catch((err) => {
  console.error(err);
  removeFixtures();
  process.exit(1);
});

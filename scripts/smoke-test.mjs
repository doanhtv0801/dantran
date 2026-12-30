#!/usr/bin/env node
/**
 * Lightweight navigation/route smoke test. Run via `npm run test:smoke`
 * (requires `npm run build` first — see the `pretest:smoke` script).
 *
 * Starts a production server on a throwaway port, fetches every route
 * this phase is expected to serve, and fails if any of them don't return
 * 200 or are missing an expected marker string. This is not a
 * replacement for real tests (there is still no Jest/Vitest/Playwright
 * suite in this repo — see the implementation report's Known
 * Limitations), but it catches the most basic regression class: a route
 * that 500s, a page that silently renders empty, or a draft/planned
 * lesson that leaked into a public route.
 */
import { spawn } from "node:child_process";

const PORT = 3977;
const BASE = `http://127.0.0.1:${PORT}`;

// Phase 2.2 §10/§11: internal editorial/status notes must never reach a
// published lesson's rendered body — they live in CONTENT_EDITORIAL_NOTES.md
// instead (see src/content/CONTENT_EDITORIAL_NOTES.md). Any of these
// strings showing up in a published lesson's HTML means that boundary
// broke.
const EDITORIAL_LEAK_MARKERS = [
  "Editorial note (visible only in this draft",
  "CONTENT_EDITORIAL_NOTES.md",
  "not yet verified in the Masterclass registry",
];

// 2027 Vietnamese-first round: defaultLocale flipped from "en" to "vi"
// (src/lib/i18n/index.ts), so this fetch-only (no browser JS, no
// localStorage) smoke test now sees the real, static Vietnamese SSR
// output for every chrome-level heading below — these are the correct,
// updated expectations, not a workaround. Course/lesson titles and other
// hardcoded-English content-pipeline strings elsewhere in this list are
// unaffected (that content is English-only by design, independent of
// site locale — see docs/I18N_ARCHITECTURE.md).
const ROUTES = [
  { path: "/", expect: "Kiến tạo tương lai tài chính thông minh" },
  { path: "/about", expect: "Giới Thiệu" },
  { path: "/competencies", expect: "Năm Năng Lực Cốt Lõi" },
  { path: "/experience", expect: "Kinh Nghiệm Làm Việc" },
  { path: "/case-studies", expect: "Dự Án Tiêu Biểu" },
  { path: "/ventures", expect: "Dự Án Trước Đây" },
  { path: "/academy", expect: "Học Viện Financial AI" },
  { path: "/academy/financial-planning/fp3", expect: "FP3級 Study Center" },
  { path: "/academy/financial-ai-fundamentals", expect: "Financial AI Fundamentals" },
  { path: "/academy/does-not-exist-xyz", expect: "Không tìm thấy lộ trình", expectStatus: 404 },
  // Phase 2.2: the first three AI Solution Architecture lessons are now
  // published — real-content regression coverage, not the synthetic
  // fixtures the Playwright suite uses for its draft/published/archived
  // status-handling cases.
  { path: "/academy/ai-solution-architecture", expect: "AI Solution Architecture" },
  {
    path: "/academy/ai-solution-architecture/ai-solution-architecture-fundamentals",
    expect: "AI Solution Architecture Fundamentals",
    rejectIfIncludes: EDITORIAL_LEAK_MARKERS,
  },
  {
    path: "/academy/ai-solution-architecture/rag-architecture",
    expect: "RAG Architecture",
    rejectIfIncludes: EDITORIAL_LEAK_MARKERS,
  },
  {
    path: "/academy/ai-solution-architecture/llm-application-architecture",
    expect: "LLM Application Architecture",
    rejectIfIncludes: EDITORIAL_LEAK_MARKERS,
  },
  // 2027 Strategic Development round — Academy track, Architecture
  // Library, Hub, and Lab MVP real-content regression coverage.
  { path: "/academy/design-quality-engineering", expect: "AI Design Quality Engineering" },
  {
    path: "/academy/design-quality-engineering/introduction-to-design-quality-engineering",
    expect: "Introduction to Design Quality Engineering",
    rejectIfIncludes: EDITORIAL_LEAK_MARKERS,
  },
  {
    path: "/academy/design-quality-engineering/requirements-traceability",
    expect: "Requirements Traceability",
    rejectIfIncludes: EDITORIAL_LEAK_MARKERS,
  },
  {
    path: "/academy/design-quality-engineering/defect-analysis-and-root-cause-analysis",
    expect: "Defect Analysis and Root Cause Analysis",
    rejectIfIncludes: EDITORIAL_LEAK_MARKERS,
  },
  { path: "/design-quality-engineering", expect: "AI Design Quality Engineering" },
  { path: "/architecture-library", expect: "Architecture Library" },
  {
    path: "/architecture-library/ai-design-quality-platform-architecture",
    expect: "AI Design Quality Platform Architecture",
  },
  {
    path: "/architecture-library/ai-design-document-review-architecture",
    expect: "AI Design Document Review Architecture",
  },
  {
    path: "/architecture-library/does-not-exist-xyz",
    expect: "Document not found",
    expectStatus: 404,
  },
  { path: "/lab/design-quality-platform", expect: "AI Design Quality Platform" },
  { path: "/masterclasses", expect: "Thư viện Financial AI Masterclass" },
  { path: "/contact", expect: "Liên Hệ" },
  { path: "/vi/blog", expect: "Góc nhìn Financial AI" },
  { path: "/vi/blog/japan-fintech-landscape", expect: "Toàn cảnh FinTech Nhật Bản 2026" },
  { path: "/lab", expect: "Financial AI Solutions Lab" },
  { path: "/lab/ai-life-planner", expect: "AI Life Planner" },
  { path: "/blog", expect: "FinTech Insights" },
  { path: "/blog/japan-fintech-landscape", expect: "Japan FinTech Landscape" },
  // Golf Techniques Academy — explicitly scoped personal-interest parallel
  // track (see DAN_TRAN_GOLF_ACADEMY_RELEASE_REPORT.md), 14/32 lessons
  // published, Practice Tracker and Coaching Roadmap as dedicated
  // sub-routes (same literal-folder-beside-[course] pattern already used
  // by /academy/financial-planning/fp3).
  { path: "/academy/golf-techniques", expect: "Kỹ thuật chơi Golf" },
  {
    path: "/academy/golf-techniques/grip",
    expect: "Grip",
    rejectIfIncludes: EDITORIAL_LEAK_MARKERS,
  },
  { path: "/academy/golf-techniques/practice-tracker", expect: "Practice Tracker" },
  { path: "/academy/golf-techniques/coaching-roadmap", expect: "Coaching Roadmap" },
  { path: "/robots.txt", expect: "Sitemap" },
  { path: "/sitemap.xml", expect: "<urlset" },
];

// Phase 1.2 bugfix: this previously resolved as soon as ANY HTTP response
// came back from BASE, without checking whether it was our own spawned
// `next start` child that answered it. If PORT was already occupied by a
// leftover process from an earlier, improperly-terminated run (see the
// spawn/kill comments in main() below), our own `next start` fails
// immediately with EADDRINUSE and exits non-zero — but the stale process
// already on the port keeps answering fetches, so this resolved
// "successfully" anyway and every route check below silently ran against
// stale, pre-existing content instead of the build just produced. Racing
// readiness against the spawned process's own exit catches that case
// instead of masking it.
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
        const res = await fetch(BASE, { signal: AbortSignal.timeout(2000) });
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

async function main() {
  console.log(`Starting production server on port ${PORT}...`);
  // Start the installed Next binary directly, on IPv4 loopback. Avoid
  // npx resolution/network and bound readiness/fetch times. Keep the
  // process group cleanup to prevent stale servers on this port.
  const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "-p", String(PORT)], {
    stdio: ["ignore", "pipe", "pipe"],
    detached: true,
  });

  let serverLog = "";
  server.stdout.on("data", (d) => (serverLog += d.toString()));
  server.stderr.on("data", (d) => (serverLog += d.toString()));

  const failures = [];
  try {
    await waitForServer(30000, server, () => serverLog.split("\n").slice(-40).join("\n"));

    for (const route of ROUTES) {
      const res = await fetch(`${BASE}${route.path}`, { signal: AbortSignal.timeout(10000) });
      const body = await res.text();
      const expectedStatus = route.expectStatus ?? 200;
      if (res.status !== expectedStatus) {
        failures.push(`${route.path}: expected status ${expectedStatus}, got ${res.status}`);
        continue;
      }
      if (route.expect && !body.includes(route.expect)) {
        failures.push(`${route.path}: expected to find "${route.expect}" in the response body`);
      }
      if (route.rejectIfIncludes) {
        for (const marker of route.rejectIfIncludes) {
          if (body.includes(marker)) {
            failures.push(
              `${route.path}: found internal marker "${marker}" leaked into the rendered page`
            );
          }
        }
      }
    }

    // A draft lesson must never leak onto a public route.
    const draftRes = await fetch(
      `${BASE}/academy/financial-ai-fundamentals/what-makes-financial-ai-different`, { signal: AbortSignal.timeout(10000) }
    );
    if (draftRes.status !== 404) {
      failures.push(
        `draft lesson route returned ${draftRes.status} instead of 404 — a draft lesson leaked onto a public route`
      );
    }
  } finally {
    // Kill the whole process group (negative pid), not just the `npx`
    // child — see the spawn comment above. Falls back to killing just the
    // direct child if group-kill isn't available (e.g. already exited),
    // so this never throws and blocks cleanup.
    try {
      process.kill(-server.pid, "SIGTERM");
    } catch {
      server.kill("SIGTERM");
    }
  }

  if (failures.length > 0) {
    console.error(`Smoke test FAILED (${failures.length} issue(s)):\n`);
    for (const f of failures) console.error(`  - ${f}`);
    console.error("\n--- server log (tail) ---\n" + serverLog.split("\n").slice(-40).join("\n"));
    process.exit(1);
  }

  console.log(`Smoke test passed — ${ROUTES.length + 1} route(s) checked, 0 issues.`);
  process.exit(0);
}

main();

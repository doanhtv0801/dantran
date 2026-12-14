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
const BASE = `http://localhost:${PORT}`;

const ROUTES = [
  { path: "/", expect: "Building Financial Intelligence" },
  { path: "/about", expect: "About Me" },
  { path: "/competencies", expect: "Five Core Competencies" },
  { path: "/experience", expect: "Professional Experience" },
  { path: "/case-studies", expect: "Featured Case Studies" },
  { path: "/ventures", expect: "Previous Ventures" },
  { path: "/academy", expect: "Financial AI Academy" },
  { path: "/academy/financial-ai-fundamentals", expect: "Financial AI Fundamentals" },
  { path: "/academy/does-not-exist-xyz", expect: "Track not found", expectStatus: 404 },
  { path: "/contact", expect: "Contact" },
  { path: "/blog", expect: "Blog" },
  { path: "/blog/deep-practice-master-any-skill", expect: "Deep Practice" },
  { path: "/robots.txt", expect: "Sitemap" },
  { path: "/sitemap.xml", expect: "<urlset" },
];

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

async function main() {
  console.log(`Starting production server on port ${PORT}...`);
  const server = spawn("npx", ["next", "start", "-p", String(PORT)], {
    stdio: ["ignore", "pipe", "pipe"],
  });

  let serverLog = "";
  server.stdout.on("data", (d) => (serverLog += d.toString()));
  server.stderr.on("data", (d) => (serverLog += d.toString()));

  const failures = [];
  try {
    await waitForServer(30000);

    for (const route of ROUTES) {
      const res = await fetch(`${BASE}${route.path}`);
      const body = await res.text();
      const expectedStatus = route.expectStatus ?? 200;
      if (res.status !== expectedStatus) {
        failures.push(`${route.path}: expected status ${expectedStatus}, got ${res.status}`);
        continue;
      }
      if (route.expect && !body.includes(route.expect)) {
        failures.push(`${route.path}: expected to find "${route.expect}" in the response body`);
      }
    }

    // A draft lesson must never leak onto a public route.
    const draftRes = await fetch(
      `${BASE}/academy/financial-ai-fundamentals/what-makes-financial-ai-different`
    );
    if (draftRes.status !== 404) {
      failures.push(
        `draft lesson route returned ${draftRes.status} instead of 404 — a draft lesson leaked onto a public route`
      );
    }
  } finally {
    server.kill("SIGTERM");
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

#!/usr/bin/env node
/**
 * Resolves AC-013 ("YouTube RSS failure handled gracefully") by actually
 * exercising src/lib/youtube.ts's getLatestVideo() — the real production
 * function, not a reimplementation — against mocked fetch responses
 * covering every failure mode the Phase 1.1 brief asked for. Run via
 * `npm run test:youtube`.
 *
 * This mocks globalThis.fetch for the duration of each case and restores
 * it afterward; no real network call is made.
 */
import { getLatestVideo } from "../src/lib/youtube.ts";

function mockFetch(impl) {
  const original = globalThis.fetch;
  globalThis.fetch = impl;
  return () => {
    globalThis.fetch = original;
  };
}

function textResponse(body, ok = true, status = ok ? 200 : 500) {
  return { ok, status, text: async () => body };
}

const VALID_ENTRY_XML = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns:yt="http://www.youtube.com/xml/schemas/2015">
  <entry>
    <yt:videoId>dQw4w9WgXcQ</yt:videoId>
    <title>Financial AI &amp; You: An Introduction</title>
    <published>2026-01-15T10:00:00+00:00</published>
  </entry>
  <entry>
    <yt:videoId>olderVideo01</yt:videoId>
    <title>An Older Video</title>
    <published>2025-06-01T10:00:00+00:00</published>
  </entry>
</feed>`;

const EMPTY_FEED_XML = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns:yt="http://www.youtube.com/xml/schemas/2015">
</feed>`;

const MALFORMED_RESPONSE = `<html><body>502 Bad Gateway</body></html>`;

const ENTRY_MISSING_VIDEO_ID = `<feed><entry><title>No video id here</title></entry></feed>`;

let failures = 0;

async function runCase(name, setup, assertFn) {
  const restore = setup();
  try {
    const result = await getLatestVideo();
    const problem = assertFn(result);
    if (problem) {
      failures++;
      console.error(`FAIL  [${name}]: ${problem}`);
      console.error(`      got: ${JSON.stringify(result)}`);
    } else {
      console.log(`PASS  [${name}]`);
    }
  } catch (e) {
    failures++;
    console.error(`FAIL  [${name}]: getLatestVideo() threw instead of returning null — ${e.message}`);
  } finally {
    restore();
  }
}

await runCase(
  "1. Successful RSS response",
  () => mockFetch(async () => textResponse(VALID_ENTRY_XML)),
  (result) => {
    if (!result) return "expected a video object, got null";
    if (result.videoId !== "dQw4w9WgXcQ") return `expected the FIRST entry's videoId, got ${result.videoId}`;
    if (result.title !== "Financial AI & You: An Introduction")
      return `HTML entity decoding failed, got title: "${result.title}"`;
    if (result.thumbnail !== "https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg")
      return `unexpected thumbnail URL: ${result.thumbnail}`;
    if (result.url !== "https://www.youtube.com/watch?v=dQw4w9WgXcQ")
      return `unexpected watch URL: ${result.url}`;
    return null;
  }
);

await runCase(
  "2. Empty RSS response (no entries)",
  () => mockFetch(async () => textResponse(EMPTY_FEED_XML)),
  (result) => (result === null ? null : "expected null for a feed with no <entry> elements")
);

await runCase(
  "3. Network failure (fetch rejects)",
  () => mockFetch(async () => { throw new Error("getaddrinfo ENOTFOUND www.youtube.com"); }),
  (result) => (result === null ? null : "expected null when the network request itself fails")
);

await runCase(
  "4. Malformed response (not XML at all)",
  () => mockFetch(async () => textResponse(MALFORMED_RESPONSE)),
  (result) => (result === null ? null : "expected null for a non-XML response body")
);

await runCase(
  "5. Non-OK HTTP status (e.g. 500)",
  () => mockFetch(async () => textResponse("Internal Server Error", false, 500)),
  (result) => (result === null ? null : "expected null when res.ok is false")
);

await runCase(
  "6. Entry present but missing <yt:videoId>",
  () => mockFetch(async () => textResponse(ENTRY_MISSING_VIDEO_ID)),
  (result) => (result === null ? null : "expected null when an entry has no yt:videoId")
);

if (failures > 0) {
  console.error(`\nYouTube integration test FAILED — ${failures} case(s) did not hold.`);
  process.exit(1);
}

console.log(`\nYouTube integration test passed — 6 case(s) checked, 0 issues.`);
console.log(
  "Note: cases 1-6 cover getLatestVideo() in isolation. The homepage's graceful " +
  "degradation when getLatestVideo() returns null (no silent disappearance, an " +
  "honest 'unavailable' message instead) is covered by LatestVideoClient.tsx's " +
  "logic directly and by the Playwright suite's 'YouTube error state' case."
);

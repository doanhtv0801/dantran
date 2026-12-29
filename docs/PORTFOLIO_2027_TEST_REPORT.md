# Portfolio 2027 — Vietnamese-First Test Report

All numbers below were run fresh in this sandbox, on the final commit, after every fix described — none are carried over from an earlier, different commit.

## Results table

| Suite | Result |
|---|---|
| `tsc --noEmit` | Clean |
| `npm run lint` | Clean |
| `npm run validate:content` | 7 lesson files, 5 masterclass entries, 25 company records, 4 blog posts — 0 issues |
| `npm run build` | 49 routes, all static, unchanged count |
| `npm run test:security` | 10/10 |
| `npm run test:youtube` | 6/6 |
| `npm run test:life-planner` (unit) | 12/12 |
| `npm run test:fp3:content` | 3/3 |
| `npm run test:fp3:simulator` | 18/18 |
| `npm run test:design-quality-platform` | 20/20 |
| `npm run test:smoke` | 35/35 routes |
| `npm run test:fp3:browser` | 13/13 |
| `npm run test:life-planner:browser` | 14/14 |
| `npm run test:e2e` (Playwright regression) | 87/87 (82 pre-existing + 5 new), run twice consecutively for stability, both clean |

## Responsive/accessibility spot checks (brief §13)

Manually verified zero horizontal overflow on the homepage at exactly the brief's four required widths — 375px, 768px, 1024px, 1440px — via a throwaway script measuring `document.documentElement.scrollWidth` against `clientWidth`, plus full-page screenshots at each width visually reviewed. The existing Playwright suite's own mobile-overflow checks (320/390px, across dozens of routes) continue to pass unchanged. Keyboard navigation (existing "Tab reaches the Academy nav link" check) and the language-switcher's `aria-pressed` state both continue to pass; no new accessibility regression was introduced, and the `document.documentElement.lang` fix (see `I18N_ARCHITECTURE.md`) is a net accessibility improvement.

## Flakiness found and fixed during this round (not pre-existing — introduced by the locale-default flip's timing characteristics)

Two checks in the ~2,000-line Playwright regression script failed intermittently across repeated runs (once each, different ones each time) before stabilizing. Root cause, confirmed by direct investigation rather than assumed: both checks read `page.innerText("body")` or `.count()` **immediately** after `page.goto(..., { waitUntil: "load" })`, with no wait for any specific element first. This was always structurally fragile, but it never actually mattered while English was the default locale — the server-rendered static HTML already matched the expected English text on first paint, so there was nothing to wait for. Now that Vietnamese is the default, a context forced to "en" (to keep testing pre-existing English-language assertions unchanged — see below) genuinely needs client-side hydration to complete and correct the mismatch before the expected English text appears; checking immediately sometimes raced ahead of that correction, especially later in a long, resource-contended test run. Fixed by making both checks wait for the expected content (`waitFor`/`Promise.race` against either valid outcome) instead of reading synchronously — the same pattern every other state-dependent check in the suite already used. Re-ran the full 87-check suite twice more after the fix: clean both times.

## How pre-existing English-language test assertions were preserved rather than rewritten

`scripts/playwright-regression.mjs`, `scripts/test-life-planner-browser.mjs`, and the one direct `browser.newPage()` call in `testEmptyMasterclassRegistry()` each wrap `browser.newContext()` to seed an `"en"` stored locale preference via `addInitScript()` **only when no preference is already stored** (not unconditionally — an earlier version of this fix unconditionally overwrote `localStorage` on every navigation, which broke a pre-existing "locale persists across reload" check by clobbering its own deliberate switch to `"vi"` on reload; found and fixed before being reported here). This means all ~82 pre-existing checks — written when English was the default and asserting specific English strings or exact-match nav selectors — continue to test exactly what they always have, completely unchanged, rather than being rewritten to Vietnamese for zero added coverage. A small number of checks that explicitly test language-switching itself (clicking the VI/EN toggle, reloading to verify persistence) are deliberately unaffected by the wrapper and continue to work via their own explicit `localStorage` calls, exactly as before.

5 new checks were added (Playwright regression section 24) specifically to verify the new default itself, using the real, unwrapped `newContext` (no seeded preference — a genuine first-time visitor):

1. A first-time visitor with no stored preference sees Vietnamese by default, including a correct `<html lang="vi">`.
2. Vietnamese nav labels render for that visitor (Học viện / Liên hệ / Phòng thí nghiệm AI).
3. No hydration-mismatch warnings appear in the browser console on first paint in the new default locale.
4. A browser configured for English (`locale: "en-US"` at the Playwright context level, which sets `navigator.language`/`Accept-Language`) still gets the Vietnamese default — proving the "no browser-language override" requirement, not just assuming it from the absence of such code.
5. Switching away from the Vietnamese default (clicking "EN" on `/academy`) preserves the current page — no navigation/redirect occurs.

`scripts/smoke-test.mjs` (a raw-HTTP, no-browser fetch check of the static build output) had 9 of its marker strings updated from English to their real Vietnamese equivalents, since that is what the static HTML now correctly, deliberately contains by default. Markers for hardcoded, locale-independent deep content (course/lesson titles, FP3 content, Architecture Library documents) were left untouched, having been confirmed unaffected by checking each one's actual source.

`scripts/test-fp3-browser.mjs` needed exactly one string updated (`"Start studying FP3"` → `"Bắt đầu ôn thi FP3"`, the new Vietnamese-default text for the one locale-reactive string in the FP3 entry card) — every other string in that file was already confirmed, by reading `FP3Center.tsx` directly, to be fixed/hardcoded regardless of site locale (the FP3 Study Center's own internal UI is a deliberately independent, always-Vietnamese-and-Japanese-mixed design from an earlier round, unrelated to the sitewide switcher), so it needed no further changes.

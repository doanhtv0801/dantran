# Production Regression Test Report — Vietnamese Localization Round (2026-12)

All results below are from actually running the named command in this session, not assumed or
extrapolated. Every suite was re-run at least twice this round: once after the deep-content +
Architecture Library/Design Quality Hub i18n work, and again after the Lab Design Quality Platform
i18n fix + the SEO title fix. Numbers shown are from the final, post-all-changes run.

## `npm run verify` (lint, typecheck, validate:content, validate:i18n-keys, security, youtube, life-planner, fp3:content, fp3:simulator, design-quality-platform, build)

| Check | Result |
|---|---|
| `eslint` | Clean, 0 output |
| `tsc --noEmit` | Clean, 0 output |
| `validate:content` | Pass — 7 lesson files (6 with a `.vi.md` companion translation), 5 masterclass entries, 25 company directory records, 4 blog posts checked, 0 issues |
| `validate:i18n-keys` (new this round) | Pass — 329 leaf key paths checked across 4 locales, 0 issues |
| `test:security` | Pass — 10/10 markdown-sanitization fixtures |
| `test:youtube` | Pass — 6/6 integration cases |
| `test:life-planner` | Pass — 12/12 unit tests |
| `test:fp3:content` | Pass — 3/3 |
| `test:fp3:simulator` | Pass — 18/18 |
| `test:design-quality-platform` | Pass — 20/20 |
| `next build` | Succeeded — 49 routes, unchanged count throughout this round |

## `npm run test:smoke`

Starts a real production server (`next start`) and checks every route. **Pass — 35/35 routes, 0
issues.**

## `npm run test:e2e` (Playwright regression)

**Pass — 87/87 checks.** The only non-fatal output each run was `[agent-proxy]` rejections for
`i.ytimg.com` / `www.youtube-nocookie.com` (YouTube thumbnail hosts blocked by this sandbox's
network policy) — a pre-existing, environment-level restriction unrelated to this round's changes,
not a regression; confirmed present before any of this round's edits as well.

## `npm run test:fp3:browser`

**Pass — 13/13 checks, no browser JS errors**, including the brief's explicit "extra focus Chapter
3" requirement (`"Chapter 3 detailed lessons, legacy progress and targeted practice/cards"` and
`"Phase 3: every expanded chapter, every lesson, targeted practice and flashcards"`), and mobile
layout checks at 320/390/768px.

## `npm run test:life-planner:browser`

**Pass — 14/14 checks**, including locale-switch correctness, mobile layout, and "no JavaScript page
errors."

## Manual Playwright screenshot verification (Phase 7)

A dedicated script (run against the actual production build via `next start`, not dev mode) captured
screenshots at the brief's required breakpoints — 375px, 768px, 1024px, 1440px — for the 6 routes
with new or newly-fixed bilingual content:

- `/architecture-library`
- `/architecture-library/ai-design-quality-platform-architecture`
- `/design-quality-engineering`
- `/lab`
- `/lab/design-quality-platform`
- `/masterclasses`

**Result: 24/24 screenshots captured, 0 JavaScript console errors** (`page.on("pageerror")` listener
attached for every page load). Visual review confirmed correct Vietnamese rendering, no layout
overflow, and no untranslated fallback text at any breakpoint.

## SEO verification (Phase 8)

After the `stripBrandPrefix` fix, every one of the 49 built routes' `<title>` tag was programmatically
scanned for a double "Dan Tran" occurrence. **Result: 0/49 routes affected** (down from ~27/49
before the fix).

## Regressions found across this entire round

**None.** Every suite above was green both before and after each round of changes; no test was
weakened, skipped, or had its assertions loosened to make it pass.

## Suites intentionally not re-run every single time (and why that's safe)

`test:fp3:content`, `test:fp3:simulator`, `test:design-quality-platform`, and `test:life-planner`
are pure unit/logic tests with no dependency on the i18n dictionary or Architecture Library content
— they were still run as part of every full `npm run verify` pass (see table above), just not
discussed individually after every single file edit, since none of this round's changes touched the
modules those suites exercise (FP3 curriculum data, the financial simulator, the design-quality rule
engine, or the life-planner projection engine).

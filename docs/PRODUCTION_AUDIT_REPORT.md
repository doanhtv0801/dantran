# Production Audit Report — Vietnamese Localization Round (2026-12)

Branch: `fix/production-vietnamese-localization` — commit `05cbd431532ae3356d0a1762ad33181e7d14e883`
Base: `origin/main` at `3572a4b` (PR #11, merged)

## Scope and operative decisions

This round executed a full production audit + fix + test cycle against the live site at
`https://dantran.vercel.app/`, per the "PRODUCTION AUDIT — DAN TRAN PORTFOLIO" brief. Two scope
decisions were made explicitly before work began:

1. **One combined round** — audit, fix, test, and prepare for deployment together, rather than
   split into separate passes.
2. **Translate deep content into Vietnamese** — this explicitly reverses the prior round's
   "English-only by design" decision for Academy lesson bodies and Architecture Library documents.
   Course/lesson *titles and metadata* already had Vietnamese from the prior round; this round adds
   full-body Vietnamese translations as optional `.vi.md` companion files, never replacing the
   English originals.

## Phase 1 — Production crawl

Confirmed via the `web-fetch` agent (direct `curl` to the production host is blocked by this
sandbox's network policy): `sitemap.xml` lists exactly 43 URLs; `robots.txt` is correct; the
homepage renders in Vietnamese by default (`<title>Dan Tran | Công Nghệ Ngân Hàng, Financial AI &
Kiến Trúc Giải Pháp</title>`). The 43 sitemap URLs vs. 49 local build routes gap is fully accounted
for by `/_not-found`, `/robots.txt`, `/sitemap.xml`, and `/opengraph-image` (none of which belong in
a sitemap) — no orphan or missing route.

## Phase 2/3 — Vietnamese localization audit and gap fixes

Two genuine, sitewide localization gaps were found and fixed — both from the prior "2027 Strategic
Development" round, which added these pages before this engagement's i18n conventions were fully
applied to them:

- **Architecture Library** (`/architecture-library`, `/architecture-library/[slug]`) — the page
  chrome (`ArchitectureLibraryClient.tsx`, `ArchitectureDetailClient.tsx`) was entirely hardcoded
  English JSX despite calling `useLanguage()`. Fixed by adding an `architectureLibrary` dictionary
  section (all 4 locales) and resolving every string through it.
- **Design Quality Hub** (`/design-quality-engineering`) — same defect, same fix
  (`designQualityHub` dictionary section, `DesignQualityHubClient.tsx`).
- **Lab / AI Design Quality Platform** (`/lab`, `/lab/design-quality-platform`) — same defect,
  found independently during this round's audit: `DesignQualityPlatform.tsx` (the interactive tool)
  and the second card on `LabCatalog.tsx` were hardcoded English. Fixed by adding a
  `labDesignQualityPlatform` dictionary section (all 4 locales). The tool's own sample
  requirements/design/RTM/defect *input text* is deliberately left in English — it is illustrative
  data a rule engine pattern-matches against, not UI chrome, and translating it would silently
  change what the English-pattern rules actually match (documented in `content.ts`).

Every other page/component audited (About, Contact, Experience, Competencies, Case Studies,
Ventures, Blog, FP3 Study Center, AI Life Planner, Header/Footer, Hero, masterclasses) was already
correctly localized from earlier rounds — no further hardcoded-English gaps were found in this
round's spot checks.

See `docs/VIETNAMESE_LOCALIZATION_AUDIT.md` for the itemized issue table.

## Phase 3/4 — Deep content translation

| Content | Count | Where |
|---|---|---|
| Published Academy lessons | 6 | `ai-solution-architecture-{01,02,03}`, `design-quality-engineering-{01,02,03}` → `.vi.md` companions |
| Academy course catalog entries | 12 | `src/content/academy/courses.ts` — title/description/plannedTopics |
| Architecture Library documents | 5 | ARC-001, ARC-002, ARC-003, ARCH-001, ARCH-003 → `.vi.md` companions |
| Design Quality knowledge areas | 8 | `src/content/design-quality/knowledge-areas.ts` |
| Masterclass Learning Roadmap topics | 30 | 3 series × 10 topics, `src/content/masterclasses/roadmap.ts` |

Deliberately **not** translated, with reasons: `financial-ai-fundamentals-01` lesson (still
draft/unpublished — never translate unpublished content); the design-quality-platform tool's sample
input text (see above); ASCII architecture diagrams (kept in English with an explanatory Vietnamese
note, to preserve box-drawing alignment — consistent across all 8 translated lesson/document files).

New bilingual content architecture built to support this: `src/lib/academy-i18n.ts` and
`src/lib/architecture-i18n.ts` (locale-aware text resolvers), `.vi.md` companion-file loading in
`src/lib/academy.ts` / `src/lib/architecture.ts`, and type additions in `src/types/academy.ts` /
`src/types/architecture.ts` / `src/types/masterclass.ts`.

## Phase 6 — i18n architecture / quality gate

Added `scripts/validate-i18n-keys.mjs`: a structural key-diff across all four locale dictionaries
(`en`/`vi`/`ja`/`zh`), checking 329 leaf key paths. Wired into `npm run verify`. This would have
caught the Architecture Library / Design Quality Hub gap at the dictionary level (though not the
Lab page's hardcoded-JSX gap — that bypassed the dictionary entirely, which is a known limitation
documented in the script itself; catching that class of bug requires code review, not a key-diff).

Also fixed `scripts/validate-content.mjs`, which was false-positive-failing on `.vi.md` companion
files (treating them as full lesson files requiring complete frontmatter).

## Phase 7 — Functional/UI testing

Full regression suite re-run after every round of changes (see
`docs/PRODUCTION_REGRESSION_TEST_REPORT.md` for exact numbers) — zero regressions throughout.
Manual Playwright screenshot verification at 375/768/1024/1440px for the 6 pages with new or
newly-fixed bilingual content (`/architecture-library`, an architecture detail page,
`/design-quality-engineering`, `/lab`, `/lab/design-quality-platform`, `/masterclasses`) — 24
screenshots, 0 JavaScript console errors.

## Phase 8 — SEO audit

**Finding:** the root layout's title template (`"%s | Dan Tran"`) was double-branding ~27 of 49
routes' `<title>` tags in production — every Academy course/lesson page, the Architecture Library
catalog and its 5 detail pages, Design Quality Hub, Masterclasses, Lab Design Quality Platform, and
the FP3 Study Center all manually appended `"| Dan Tran"` (or, for Academy, an already-branded
`"Dan Tran — ..."` heading) in their own `metadata.title`, which the template then branded a second
time — e.g. production rendered `"Kiến trúc ứng dụng LLM | Dan Tran — Học Viện Financial AI | Dan
Tran"`.

**Fix:** added `stripBrandPrefix()` (`src/lib/i18n/index.ts`) and removed the redundant manual
suffix from 8 source files' `metadata.title` field (the `<title>` tag is templated;
`openGraph.title`/`twitter.title` are not, so those intentionally keep full branding). Verified by
scanning every route's built `<title>` tag after rebuild: 0/49 routes still contain "Dan Tran" more
than once.

No `hreflang` changes were needed — the existing documented policy (`docs/I18N_ARCHITECTURE.md`)
remains correct: the site's global locale switch is client-stored, not URL-based, so `hreflang`
(which requires distinct URLs) would assert something false; the one place it's genuinely
applicable (the bilingual `/blog` ↔ `/vi/blog` Insights routes) already has it from an earlier
round and was untouched.

## Phase 9/10 — Implementation, testing, deployment

All work committed to `fix/production-vietnamese-localization` (commit `05cbd43`, 51 files changed,
5701 insertions, 326 deletions). `npm run verify` (lint, typecheck, `validate:content`,
`validate:i18n-keys`, security, YouTube, Life Planner, FP3 content + simulator, design-quality-
platform, build) plus `test:smoke` (35 routes) and `test:e2e` (87 Playwright checks) all pass, 0
regressions — see the regression report for full detail.

**This sandbox has no valid GitHub credentials** (`gh auth status` reports an invalid `GH_TOKEN`),
confirmed blocked in every prior round of this engagement as well — the branch could not be pushed
or opened as a PR directly from here. A git bundle (`dantran-production-vn-localization-audit.bundle`)
containing the one new commit, plus a short release-commands script
(`RELEASE_COMMANDS_production_vn_localization.sh`), were delivered to the user to apply to their
local clone, push, open the PR, and merge once CI/Vercel Preview checks pass.

## Phase 11 — Final production verification

**Not yet performed** — this is contingent on the user pushing the branch and merging the PR (Phase
10), which this sandbox cannot do directly. Once deployed, a fresh crawl of the production URLs
affected by this round (Architecture Library, Design Quality Hub, Lab, Masterclasses, Academy) is
recommended to confirm the live site matches what was verified locally in this round's production
build.

## Known remaining items (not fixed this round, documented rather than silently skipped)

- `scripts/validate-content.mjs` does not validate Architecture Library content at all (no
  frontmatter/structure checks for `src/content/architecture/*.md` — a pre-existing gap, not
  introduced this round).
- No automated check currently verifies that a *hardcoded-JSX* localization gap (as opposed to a
  missing dictionary key) doesn't recur — `validate-i18n-keys.mjs` only catches the latter. This
  requires code review to catch reliably.

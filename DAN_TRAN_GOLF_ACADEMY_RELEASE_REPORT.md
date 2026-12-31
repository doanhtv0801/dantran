# Dan Tran Academy — Golf Techniques Course Integration: Release Report

**Branch:** `feature/golf-techniques-academy` (based on `origin/main` post-PR #12)
**Date:** 2026-12-30
**Scope:** New "Golf Techniques Academy" course integrated into the existing Academy section, per the brief "DAN TRAN ACADEMY – GOLF TECHNIQUES COURSE INTEGRATION."

## 1. Honest completion status

This release ships a **high-quality subset first** (the option the user explicitly chose over attempting all 32 lessons at once), per the two clarifying questions answered before this work began:

- Lesson volume: **"Một tập con chất lượng cao trước"** (a high-quality subset first) — not all 32 at once.
- Illustrations: **"Sơ đồ SVG/vector tự thiết kế"** (self-designed SVG/vector diagrams) — not placeholder photos.

**14 of 32 lessons are fully written and published.** The other 18 are honest `status: "draft"` stubs — structurally valid frontmatter with real learning objectives, but **no lesson body**, and a short note that they're still in development. Per the existing course architecture (`src/lib/academy.ts`, `getAllCoursesWithStats()`), only `status: "published"` lessons are ever attached to a course's public lesson list — a `draft` lesson is **completely invisible on every public route** (catalog, course detail, sitemap, lesson pages). This is not a "coming soon" placeholder page shown to visitors; it is the same mechanism every other course on this site already uses to avoid publishing content before it's ready. The course detail page does show an honest, non-clickable "Sắp tới trong lộ trình này" (Coming up in this roadmap) list naming the 6 remaining topic groups, so visitors know more is planned without any fake/broken links.

Published (14):

| # | Chapter | Lesson | Slug |
|---|---------|--------|------|
| 1 | 1. Golf Fundamentals | Grip | `grip` |
| 2 | 1. Golf Fundamentals | Stance | `stance` |
| 3 | 1. Golf Fundamentals | Alignment | `alignment` |
| 4 | 1. Golf Fundamentals | Ball Position | `ball-position` |
| 5 | 2. Swing Mechanics | Backswing | `backswing` |
| 6 | 2. Swing Mechanics | Downswing | `downswing` |
| 7 | 2. Swing Mechanics | Impact Position | `impact-position` |
| 8 | 2. Swing Mechanics | Follow-through | `follow-through` |
| 9 | 3. Long Game | Driver Technique | `driver-technique` |
| 13 | 4. Short Game | Chipping Fundamentals | `chipping-fundamentals` |
| 17 | 5. Putting | Putting Setup | `putting-setup` |
| 21 | 6. Swing Analysis | Fixing the Slice | `fixing-the-slice` |
| 25 | 7. Course Management | Shot Strategy Fundamentals | `shot-strategy-fundamentals` |
| 29 | 8. Coaching Fundamentals | Player Assessment Fundamentals | `player-assessment-fundamentals` |

Draft stubs, invisible to the public, scaffolded for future rounds (18): Fairway Wood, Hybrid, Iron Play, Pitching, Bunker Shot, Wedge Distance Control, Putting Stroke, Green Reading, Putting Distance Control, Fixing the Hook, Fat/Thin Shots, Video & Launch Monitor Analysis, Club Selection, Risk Management on Course, Mental Game Basics, Error Diagnosis, Practice Planning, Coaching Communication.

Every one of the 14 published lessons includes all 12 required sections: a safety note, a Vietnamese overview explanation, an EN/JA/VI terminology table, a hand-authored SVG diagram, step-by-step instructions, a common-errors-and-causes table, correction methods, practice drills, self-assessment criteria, 2 explained quiz questions, a summary, and a references section citing real public instruction sources (Titleist, GolfWRX, PGA Tour Superstore Learning Center, Golf Digest, MyGolfSpy, TPI/mytpi.com, HackMotion, Keiser University/Journal of Sports Science and Medicine for biomechanics, among others — no verbatim copied text, no fabricated video IDs, no outcome guarantees).

## 2. What was built

- **New course**, `golf-techniques`, under a new catalog category **"Thể thao & Kỹ năng sống" / "Sports & Life Skills"** — deliberately separate from the professional categories (Financial AI, Architecture, Design Quality), so it's clearly a personal-development track and not implied to be part of Dan Tran's professional positioning. Catalog title/description support all 4 locales (VI/EN/JA/ZH); `CourseMeta` and `resolveCourseText()` were extended generically (backward-compatible) to support this.
- **32 lesson Markdown files** under `src/content/academy/lessons/`, authored directly in Vietnamese (this course's body text is VI-only for now — EN/JA/ZH site visitors see the Vietnamese lesson body, same documented trade-off the Blog section already has for its bilingual-only articles).
- **15 hand-designed SVG diagrams** (`public/images/academy/golf/`) — schematic vector illustrations (grip cross-section, stance alignment, swing-plane arcs, etc.), each labeled `role="img"` with an `aria-label` stating it's a diagram, not a photo. No stock photography or AI-generated images were used.
- **Golf Practice Tracker** (`/academy/golf-techniques/practice-tracker`) — a client-only tool (date, club, technique, ball count, carry/total distance, target hit rate, technical errors, improvement method, coach notes) persisted in the browser's `localStorage` (first such tool on this site — the Life Planner and FP3 Simulator are pure in-memory calculators). Includes a history table, an inline SVG trend chart of hit rate over time, and CSV export. All data stays on the visitor's own device; nothing is sent to any server.
- **Golf Coaching Roadmap** (`/academy/golf-techniques/coaching-roadmap`) — a 5-level personal learning roadmap (Beginner → Intermediate → Advanced → Swing Analysis → Coaching Fundamentals) linking only to real, published lessons. Carries a prominent, explicit disclaimer in all 4 locales: this is **not** a certification, and does not claim Dan Tran is a certified PGA/R&A coach — it documents a personal long-term learning path and recommends learning alongside a qualified coach, prioritizing safety.
- Full integration with the existing Academy catalog (search/filter/category), course detail page, breadcrumb navigation, lesson-to-lesson next/prev navigation, sitemap, and the i18n key-sync system — no existing course, page, or route was altered in behavior.

## 3. Verification performed

All commands run from a clean `npm ci`-equivalent state on this branch:

| Check | Result |
|---|---|
| `npm run validate:content` | Pass — 39 lesson files checked (32 golf + 7 pre-existing), 0 issues |
| `npm run lint` | Pass — 0 errors (1 found-and-fixed during this work, see §4) |
| `npx tsc --noEmit` | Pass — 0 errors |
| `npm run validate:i18n-keys` | Pass — 330 leaf keys across 4 locales, 0 issues |
| `npm run test:security` | Pass — 10/10 markdown-sanitization cases |
| `npm run test:youtube` | Pass — 6/6 |
| `npm run test:life-planner` | Pass — 12/12 |
| `npm run test:fp3:content` | Pass — 3/3 |
| `npm run test:fp3:simulator` | Pass — 18/18 |
| `npm run test:design-quality-platform` | Pass — 20/20 |
| `npm run build` (production) | Pass — 66/66 routes generated, including all 14 golf lesson pages via the dynamic `[course]/[lesson]` route and the 2 literal `practice-tracker`/`coaching-roadmap` routes coexisting correctly |
| `npm run test:smoke` | Pass — 39 routes checked, 0 issues (4 new golf routes added) |
| `npm run test:e2e` (Playwright regression) | Pass — 87/87 checks, zero regressions to any existing page/feature |

**Additional manual verification performed in this session** (beyond the standard `verify` chain):

- Screenshots captured at desktop (1440px), tablet (820px), and mobile (390px) for the Academy catalog, Golf course detail, a full lesson (`grip`), the Practice Tracker, and the Coaching Roadmap — **zero horizontal overflow** at any breakpoint, zero console/page errors.
- End-to-end functional test of the Practice Tracker via a scripted browser session: filled and saved a practice entry, confirmed it appears in the stats cards, history table, and trend chart; confirmed the entry is written correctly to `localStorage` (`dantran-golf-practice-tracker-v1`); confirmed CSV export downloads a correctly-formatted file; confirmed the entry **persists across a full page reload**; confirmed switching to the English locale re-renders the tool's UI in English without losing data.
- Confirmed `sitemap.xml` lists exactly the 16 real golf routes (course + 14 lessons + 2 tools) and none of the 18 draft-stub lesson slugs.
- Confirmed `<title>` tags for all new routes carry "Dan Tran" exactly once (no duplication), consistent with the SEO fix from the prior production-audit round.

## 4. Issues found and fixed during this work

- **YAML frontmatter crash:** `golf-techniques-01-grip.md`'s `summary` field contained an unescaped literal `"` inside an already double-quoted YAML string (`chữ "V"`), which crashed the frontmatter parser. Fixed by switching the inner quote marks to single quotes (`chữ 'V'`). Re-ran `validate:content` across all 32 new files afterward with 0 further issues.
- **React lint error (`react-hooks/set-state-in-effect`):** the Practice Tracker's original hydration approach (read `localStorage` in a `useEffect`, then call `setState`) tripped a lint rule against synchronous `setState` inside an effect. Fixed by rendering `PracticeTrackerClient` through `next/dynamic(..., { ssr: false })` (via a small client-only `PracticeTrackerLoader` wrapper, since `ssr: false` is only valid inside a Client Component) so the component never has a server-rendered version to reconcile against, then reading `localStorage` directly in a `useState` lazy initializer. This also simplified the component (no more "hydrated" flag workaround).
- **Breadcrumb i18n leak:** both the Practice Tracker and Coaching Roadmap pages had their middle breadcrumb crumb hardcoded to the literal English string `"Golf Techniques Academy"` regardless of site locale. Fixed by reusing each page's already-localized `copy[locale].eyebrow` value (which already correctly read "Kỹ thuật chơi Golf" / "ゴルフ技術講座" / "高尔夫技术课程" / "Golf Techniques Academy" per locale) for the breadcrumb label instead of a hardcoded string. Verified visually and via the scripted browser test above — the Vietnamese-locale breadcrumb no longer shows an English course name.
- Confirmed, by inspecting the production build output directly, that the literal `src/app/academy/golf-techniques/{practice-tracker,coaching-roadmap}/` route folders correctly coexist with the dynamic `[course]/[lesson]` route — all 14 published lesson slugs (e.g. `/academy/golf-techniques/grip`) still resolve through the dynamic route, exactly as the `financial-planning`/`fp3` precedent established in an earlier round.

## 5. What's deliberately out of scope for this release

- 18 of 32 lessons remain `draft` stubs (invisible to the public) pending a future round, per the user's own "high-quality subset first" decision.
- Lesson bodies are Vietnamese-only; no `.vi` companion-translation layer was built for EN/JA/ZH site locales viewing lesson text (catalog-level title/description and all UI chrome are fully localized in all 4 languages).
- No video content — the Coaching Roadmap and lessons link only to real written lessons, never to any video (fabricated or otherwise).

## 6. Release steps (to run on your machine — this sandbox has no push access)

See `DANTRAN_GOLF_RELEASE_COMMANDS.sh` (sent alongside this report) for the exact commands: fetch the bundle, check out the branch, run `npm run verify` locally if desired (CI on GitHub Actions is the authoritative gate), push, open the PR, confirm CI + Vercel preview, merge, and verify production.

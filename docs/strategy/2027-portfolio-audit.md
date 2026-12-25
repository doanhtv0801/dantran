# Dan Tran Portfolio — 2027 Strategic Development: Repository & Website Audit

**Audit date:** 2026-12-25. **Scope:** `doanhtv0801/dantran`, as of local
branch `review/fp3-phase3` (commit `cfb6b85`), which contains the FP3
Phase 3 content merged via PR #10 pending the site owner's own review and
merge. This audit precedes the 2027 Strategic Development implementation
work in this same round, per the brief's own Phase 0 instruction.

## 1. Current State

**Stack:** Next.js 16.5.2 (App Router, Turbopack), React 19.2.8,
TypeScript 5, Tailwind CSS 4. No database — all content is either
structured TypeScript (course catalogs, case studies, competencies,
roadmap items) or Markdown with YAML frontmatter (Academy lessons, blog
posts), loaded via Node's `fs` at build/request time. No CMS, no backend
API beyond Next.js route handlers (sitemap, robots, OG image). Deployed
to Vercel from GitHub, with CI via `.github/workflows/quality-checks.yml`
(lint, typecheck, content validation, security test, build, smoke test,
and a Playwright regression suite).

**Routes (pre-2027-round):** homepage; `/about`, `/competencies`,
`/experience`, `/case-studies`, `/ventures`, `/contact` (static
professional-profile pages); `/academy` and `/academy/[course]` (12
learning tracks, 4 lessons published across 2 tracks pre-round);
`/academy/financial-planning/fp3` (a fully-featured, 53-lesson/301-
question/183-flashcard FP3級 study tool with a spaced-practice engine and
localStorage progress persistence); `/masterclasses` (a YouTube-video
registry with structured series/roadmap metadata); `/blog` and
`/vi/blog` (bilingual EN/VI FinTech Insights articles, including a Japan
FinTech company directory); `/lab` and `/lab/ai-life-planner` (an
interactive JPY financial-planning simulator with a transparent,
client-side calculation engine).

**Content architecture conventions already established** (followed
throughout this round rather than reinvented): a typed `Content` object
per locale (`src/types/content.ts`, `src/lib/i18n/{en,vi,ja,zh}.ts`) for
site chrome and marketing copy; Markdown+frontmatter with a shared
sanitize-html allowlist for long-form educational content
(`src/lib/academy.ts`); an honest `ContentStatus` enum
(`planned | draft | published | archived`) enforced by
`npm run validate:content`; a `StatusLabel` UI component used everywhere
a capability's maturity needs to be shown truthfully rather than implied.

## 2. Strengths

- **Content honesty is enforced structurally, not just by convention.**
  `getAllCoursesWithStats()` computes a course's status and lesson count
  from real Markdown files — it is structurally impossible for the
  catalog to claim a lesson exists that doesn't. The same pattern (typed
  status, computed not asserted) now extends to the Architecture Library
  and the Academy's new Design Quality Engineering track.
- **A real automated test surface**, unusual for a personal portfolio
  site: content validation, a markdown-sanitization security regression
  suite, a YouTube-integration test, a financial-calculation unit-test
  suite, and an 82-check Playwright regression suite covering bilingual
  routing, mobile layouts, and JSON-LD — all run in CI before merge.
- **A working, non-trivial interactive tool already shipped** (the AI
  Life Planner) proves the "Lab" concept isn't just a page title — it's
  a real pattern this round's AI Design Quality Platform MVP could follow
  directly (client-side calculation, no server round-trip, explicit
  "Simulation MVP" / "Rule-Based Prototype" labeling).
- **A deliberate, repeatedly-applied anti-fabrication discipline**: every
  prior phase's brief explicitly forbids fake metrics, fake clients, and
  overstated status, and the codebase's own `StatusLabel`/`ContentStatus`
  machinery is the structural enforcement of that discipline, not just a
  stated intention.

## 3. Weaknesses

- **Deep, specialized content (Academy lessons, and now the Architecture
  Library and Hub) is English-only**, with no per-section translation
  infrastructure — acceptable per this round's own brief ("prioritize
  English... don't build a full new i18n system if not already in
  scope"), but a real limitation for a bilingual-market positioning.
- **No analytics, no visitor data of any kind.** Every claim this
  portfolio could make about engagement is necessarily qualitative — this
  is a known, accepted trade-off (no third-party tracking script),
  surfaced here for completeness rather than as a recommendation to add
  one.
- **The Academy's 12 pre-existing tracks are mostly curriculum previews**
  (`plannedTopics`, no lessons yet) — only `financial-ai-fundamentals`
  (1 lesson), `ai-solution-architecture` (3 lessons), and now
  `design-quality-engineering` (3 lessons, added this round) have real
  content. This is disclosed honestly on every course card, but it means
  the Academy's apparent breadth (12 tracks) is wider than its current
  depth (3 tracks with real lessons).
- **`CourseDetailClient.tsx` previously hid a course's remaining
  `plannedTopics` entirely once any lesson was published** (an
  either/or, not both) — fixed this round (see §5) since the new 5-level
  Design Quality Engineering track needed to show both its 3 published
  lessons and its remaining planned levels honestly.

## 4. Missing Capabilities (relative to the 2027 brief, before this round)

No AI Design Quality Engineering content of any kind existed before this
round: no Hub page, no dedicated Academy track, no rule-based or
AI-assisted tooling, and the Architecture Library's three existing
documents (then ARC-001/002/003) were explicitly gated as draft,
not-public content pending exactly this kind of review-and-approve
decision. No public Architecture Library route existed at all. No
`/lab` project besides the AI Life Planner existed.

## 5. Technical Debt

- `CourseDetailClient.tsx`'s lessons-vs-plannedTopics either/or rendering
  (see §3) — fixed this round by adding a secondary "coming next" block
  that renders alongside published lessons when a course still has
  remaining planned topics (`academy.comingNextLabel`).
- The Architecture Library's three pre-existing documents used an
  `ARC-00N` numbering that doesn't match the new public catalog's
  `ARCH-00N` numbering (deliberately — see
  `src/content/architecture/README.md`'s "Publication history" section
  for why the original numbering and files were kept rather than
  renamed). A reader following an internal cross-reference like "see
  ARC-001 §13" inside one of those three documents is referencing that
  same document under its original internal name — this is disclosed in
  each promoted document's own status line, not hidden, but is worth
  flagging as a residual inconsistency rather than a clean renumbering.
- No pre-existing issue was found and left unaddressed in the scope this
  round touched. (Per the brief's own testing requirement: "if a
  pre-existing bug outside scope is found, report it, don't silently
  fix or ignore it" — none was found this round; the FP3 mobile-overflow
  bug found in the prior round was already fixed and verified before this
  round began.)

## 6. Strategic Opportunities

The portfolio's existing content-honesty machinery (typed status,
computed-not-asserted counts, a real CI suite) is unusually well-suited
to a "AI Design Quality Engineering" positioning specifically *because*
quality-engineering credibility depends on the same discipline the site
already practices on itself: don't claim more than is built, make status
computed rather than hand-asserted where possible, and test the claims.
This round's Hub, Academy track, rule-based Platform MVP, and
Architecture Library entries are built to extend that same discipline
into new subject matter, not to introduce a different, more marketing-
oriented register for the new flagship focus.

## 7. Proposed Architecture (this round's additions)

- **Academy:** a new `design-quality-engineering` course entry
  (`src/content/academy/courses.ts`) in a new `"Quality Engineering"`
  category, with 3 new Markdown lessons under the existing
  Markdown+frontmatter pipeline — no new infrastructure needed.
- **Architecture Library:** new `src/types/architecture.ts`,
  `src/content/architecture/catalog.ts`, and `src/lib/architecture.ts`
  (reusing `src/lib/academy.ts`'s sanitize-html allowlist directly, not a
  parallel copy), plus `/architecture-library` and
  `/architecture-library/[slug]` routes.
- **Hub:** `/design-quality-engineering`, a static content page over a
  small typed catalog (`src/content/design-quality/knowledge-areas.ts`)
  of the 8 knowledge areas, each linking only to real, reachable content.
- **Platform MVP:** `src/lib/design-quality/rules.ts` — four pure,
  deterministic, unit-tested rule modules (see
  `scripts/test-design-quality-platform.mjs`, 20 cases) with zero
  network calls and zero persistence, rendered by a client component at
  `/lab/design-quality-platform` that recomputes findings locally as the
  user edits sample text.

## 8. Implementation Plan (this round, P0 only)

1. Academy track + 3 lessons (done).
2. Architecture Library: catalog, loader, 2 new documents (ARCH-001,
   ARCH-003), publication of 3 pre-existing documents (ARCH-002/004/005),
   catalog/detail routes (done).
3. Hub page (done).
4. Platform MVP: rule modules, unit tests, UI (done).
5. Homepage: Ecosystem pillar promoted from "roadmap" to "available" +
   new "AI Design Quality Engineering" pillar; Roadmap item promoted from
   "planned" to "prototype"; nav links added (done).
6. Case Study Framework (done — see `CASE_STUDY_FRAMEWORK.md`; no new
   case study content, per that document's own rule 3).
7. SEO: per-route metadata (title/description/OG/Twitter/canonical) for
   every new route, `sitemap.ts` updated, no keyword stuffing (done).
8. Full verification suite, including new tests, plus a full regression
   of pre-existing suites (FP3, Life Planner, Playwright e2e) to confirm
   no regression (done — see the final report's verification section).
9. This audit, the final strategic development report, git branch and
   release bundle preparation (this document + the final report).

P1/P2 items from the brief (an LLM-assisted review layer, enterprise
governance tooling, paid products/consulting, the remaining 2 Academy
levels per track, the remaining 3 Architecture Library documents) are
intentionally not built this round — see the final report's "Not Done
This Round, and Why" section and the roadmap entries already in place for
them.

## 9. Acceptance Criteria

- `npm run verify` passes (lint, typecheck, content validation, security/
  youtube/life-planner/fp3-content/fp3-simulator/design-quality-platform
  unit tests, production build).
- `npm run test:smoke` passes with every new route added to its route
  list (35 routes total, up from 25).
- `npm run test:fp3:browser`, `npm run test:life-planner:browser`, and
  `npm run test:e2e` all pass unchanged — the existing FP3 Academy and
  Financial Simulator are confirmed not regressed by this round's work,
  per the brief's own explicit requirement.
- Zero horizontal overflow at 320px/390px/1440px on every new route
  (verified via a throwaway Playwright script; see the final report).
- Every new or promoted status label (`Available`, `Planned`,
  `Rule-Based Prototype`, `In Development`) reflects what is actually
  built, checked by direct inspection of the pages this audit describes.

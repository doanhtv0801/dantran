# Dan Tran Portfolio — 2027 Strategic Development Report

**Round:** 2027 Strategic Development — "AI Design Quality Engineering"
as the flagship 2027 strategic focus. **Date:** 2026-12-25. **Branch:**
`feature/2027-ai-design-quality-engineering`, based on local
`review/fp3-phase3` (commit `cfb6b85`) — see §15 for why this base was
chosen over `origin/main`. **Scope executed:** the full P0 package in
one round, per the site owner's explicit choice when asked to scope this
work ("Làm trọn gói P0 trong 1 đợt lớn").

## 1. Executive Summary

This round built the full P0 scope of the 2027 Strategic Development
brief: a repository/website audit, a new Academy track (3 fully-written
lessons on a 5-level curriculum), a working rule-based product MVP (4
modules, zero LLM calls), an Architecture Library (5 of 8 catalog
entries published, including 2 written fresh for this round), a
dedicated Hub page tying all of it together, a Case Study Framework
document, homepage/navigation/SEO updates, and a full verification pass
confirming nothing from prior rounds (the FP3 Study Center, Financial
Simulator, Academy, Masterclasses, Insights) regressed. Everything
described as "available" or "working" in this report is real, built,
and tested this round — nowhere does this report, or the shipped pages
themselves, present a planned capability as already delivered.

## 2. Scope and Methodology

The brief's own 9-item P0 list was treated as the specification; each
item below maps to one of this round's 6 commits on
`feature/2027-ai-design-quality-engineering`. Work proceeded in this
order: audit (§3) → Academy track → Architecture Library → Hub page →
Platform MVP → homepage/nav/SEO → full verification → this report. The
order matters because the Hub page and homepage both link to Academy
lessons, Architecture documents, and the Platform MVP — building content
before the pages that link to it meant every link in the Hub page could
be checked against something that actually existed, rather than guessed
at in advance.

## 3. Phase 0 Audit Summary

See `docs/strategy/2027-portfolio-audit.md` for the full audit (current
state, strengths, weaknesses, missing capabilities, technical debt,
strategic opportunities, proposed architecture, implementation plan, and
acceptance criteria). Headline finding: the existing codebase's content-
honesty machinery (typed `ContentStatus`, status computed from real
files rather than hand-asserted, a `StatusLabel` component used
everywhere) was already well-suited to extend into this round's new
subject matter — no new honesty infrastructure needed inventing, only
applying consistently.

## 4. Homepage Changes

- Hero: left unchanged. Its existing headline ("Building Financial
  Intelligence") and supporting copy already matched the brief's
  intended framing closely enough that rewriting it risked losing
  already-considered, honest copy for no real gain — see §16 for why
  this is flagged as a deliberate choice, not an oversight.
- Ecosystem section: "Financial AI Architecture Library" pillar promoted
  `roadmap` → `available` (links to `/architecture-library`); new "AI
  Design Quality Engineering" pillar added, `available`, linking to the
  Hub.
- Roadmap section: "AI Design Document Consistency Checker" (`planned`)
  renamed "AI Design Quality Platform" and promoted to `prototype`,
  description updated to describe all 4 real modules.
- Academy teaser section: automatically picks up the new
  `design-quality-engineering` course (marked `prioritized: true`) with
  no code change needed — an existing mechanism, not new work.
- Translated across all 4 locales (en/vi/ja/zh) — not left English-only,
  matching the rest of the homepage's translation coverage.

## 5. AI Design Quality Engineering Hub

New route: `/design-quality-engineering`. Covers the 8 required
knowledge areas (Requirements Quality, Design Quality, Requirements
Traceability, Defect Analysis — 不具合分析, Root Cause Analysis — 根本
原因分析, Defect Prevention — 再発防止, Change Impact Analysis — 影響
分析, AI-Powered Quality Engineering), each linking only to real,
reachable content. One area (Defect Prevention) is marked
`in-development` — the concept is taught in Academy Lesson 3, but no
dedicated tracking tool exists yet, and the Hub says so rather than
implying one. English-primary by design, per the brief's own "don't
build a full new i18n system" instruction; Japanese terms are included
inline as glossary annotations.

## 6. Academy Track: AI Design Quality Engineering

New course, new `"Quality Engineering"` category, `prioritized: true`.
3 lessons fully written on a 5-level curriculum (Foundation level
complete; Practitioner/Advanced/AI Engineering/Expert are honest
`plannedTopics`, not fabricated titles):

- *Introduction to Design Quality Engineering* — the four-discipline
  framework, the cost-of-change-by-phase argument, and the rule-based
  vs. AI-assisted distinction this whole round is built around.
- *Requirements Traceability* — the RTM, its three link directions, and
  the explicit split between what a rule-based checker can verify
  (structural completeness) and can't (semantic correctness).
- *Defect Analysis and Root Cause Analysis* — lifecycle-origin
  classification, the 5 Whys, the fishbone diagram, corrective vs.
  preventive action, and Pareto prioritization.

Each lesson follows the existing lesson template exactly (Learning
Objectives in frontmatter; Business Problem, Feynman Explanation, Core
Concept, a fictional "Meridian Bank" worked example, a Practical
Example/Exercise, a Quiz with answers, Key Takeaways, References,
Related Content) and uses the same sanitize-html pipeline as every other
published lesson.

**Fix made along the way:** `CourseDetailClient.tsx` previously showed
either a course's published lessons *or* its remaining `plannedTopics`,
never both. This 5-level track needed both shown honestly (3 lessons
published, 4 levels still ahead), so a secondary "what's coming next"
block was added — verified to not affect any other existing course's
rendering (every other course still has either lessons or planned
topics, never both, so the new block simply never renders for them).

## 7. Product MVP: AI Design Quality Platform (Rule-Based Prototype)

New route: `/lab/design-quality-platform`. Four working, deterministic,
unit-tested modules, implemented in `src/lib/design-quality/rules.ts`:

1. **Requirements Quality Checker** — unmeasurable-qualifier detection
   (a vague word with no nearby measurable threshold), missing-modal-verb
   detection, duplicate-id detection.
2. **Design Consistency Checker** — parses a `## Components` section as
   the declared component list; flags an orphan declaration (never
   mentioned again) and an undeclared reference (an inline-code span not
   in the declared list).
3. **Requirements Traceability Matrix** — structural-completeness checks
   only (orphan requirement, missing test coverage, orphan design
   element, duplicate id) — never claims to verify semantic correctness,
   per Academy Lesson 2's own explicit distinction.
4. **Defect & Root Cause Analysis Dashboard** — keyword-based lifecycle-
   origin classification (requirements/design/implementation/
   environment) and a Pareto ranking by root-cause category, rendered as
   a bar chart.

**Zero LLM calls, zero persistence, zero server round-trips** — every
calculation runs client-side in the browser against editable sample
(synthetic, "Meridian Bank") text. Every finding names its exact
triggering rule. This is explicitly labeled "Rule-Based Prototype"
throughout the UI, the Hub, and the Architecture Library — nowhere is it
described as AI-powered, since it isn't.

20 new unit tests (`scripts/test-design-quality-platform.mjs`) cover
each rule directly, including edge cases (a vague word next to a real
threshold is *not* flagged; a requirements-keyword match takes priority
over a coincidental implementation keyword) and the platform's own
sample data, cross-checked against the exact findings worked through in
Academy Lessons 2 and 3.

## 8. Architecture Library

New routes: `/architecture-library` (catalog) and
`/architecture-library/[slug]` (detail, for published entries only).
8-entry catalog, 5 published:

- **ARCH-001** *AI Design Quality Platform Architecture* — new, written
  fresh this round, 15 sections.
- **ARCH-003** *AI Design Document Review Architecture* — new, written
  fresh this round, 15 sections.
- **ARCH-002, ARCH-004, ARCH-005** — the three reference architectures
  previously drafted in Phase 2 (`ARC-002`, `ARC-001`, `ARC-003`) as
  explicitly gated, not-public draft content. This round's brief is the
  approval that content was waiting for; published unchanged except each
  file's status line (see `src/content/architecture/README.md`'s
  publication history for the full reasoning).
- **ARCH-006, ARCH-007, ARCH-008** — honestly marked `planned`, no
  content file, no detail route generated for them.

The Markdown-to-HTML rendering path reuses `src/lib/academy.ts`'s
sanitize-html allowlist directly (not a parallel copy), so it is already
covered by the existing `test:security` regression suite rather than
needing its own.

## 9. Case Study Framework

See `docs/strategy/CASE_STUDY_FRAMEWORK.md`. Defines the 11-part
template (and its simulated-scenario variant) and the non-negotiable
rules (no real client data without authorization; a simulated scenario
must be labeled as such in its own text; no fabricated metrics) plus a
new "Design Quality Engineering Case Studies" topic group for future
use. **No new case study content was published** — none of this round's
work is a real client engagement, and fabricating one to fill out the
framework would violate the framework's own first rule.

## 10. SEO & Technical Quality

Every new route has its own `generateMetadata`/`metadata` export
(title, description, canonical, OpenGraph, Twitter card), matching the
existing site's per-route pattern exactly — no shared boilerplate
copied without adjustment. `sitemap.ts` extended with the new static
routes plus a loop over published Architecture Library entries,
mirroring the existing Academy lesson-route pattern (only reachable
content gets a sitemap entry; a "planned" catalog entry does not).
Target keywords from the brief (including the Japanese terms 不具合分析,
根本原因分析, 影響分析) appear naturally where the content actually
discusses them — in lesson prose, Hub knowledge-area labels, and
architecture-document section headers — never stuffed into metadata
disconnected from the page's real content.

## 11. Security & Responsible AI

- No API keys or secrets were added or touched this round.
- All example data across the Academy lessons, Architecture documents,
  and Platform MVP sample data is synthetic ("Meridian Bank" and its
  systems are fictional, stated explicitly in every document that uses
  them) — no real client, employer, or confidential system data appears
  anywhere.
- The Platform MVP makes zero external network calls and persists
  nothing — see ARCH-001 §11 for the explicit security posture this
  implements.
- Every finding the Platform MVP produces is a proposal for a human
  reviewer, never a self-applied edit — enforced architecturally (the
  platform has no write path back into any document at all this round),
  not just as a stated policy. See ARCH-001 §12 and ARCH-003 §12.
- No LLM is integrated anywhere in this round's new work. Every place
  this report, the Hub, or an architecture document mentions an
  "AI-assisted" or "LLM-assisted" future layer, it is explicitly
  described as not yet built, with its own open questions (confidence-
  scoring UI, data-handling policy for an external model call) flagged
  rather than glossed over.

## 12. Testing & Verification Results

| Check | Result |
|---|---|
| `npm run lint` | Pass |
| `npm run typecheck` | Pass |
| `npm run validate:content` | Pass — 7 lesson files, 5 masterclass entries, 25 company records, 4 blog posts, 0 issues |
| `npm run test:security` | Pass — 10/10 (unchanged; Architecture Library reuses the same sanitize allowlist) |
| `npm run test:youtube` | Pass — 6/6 |
| `npm run test:life-planner` | Pass — 12/12 |
| `npm run test:fp3:content` | Pass — 3/3 |
| `npm run test:fp3:simulator` | Pass — 18/18 |
| `npm run test:design-quality-platform` (new) | Pass — 20/20 |
| `npm run build` | Pass — 49 routes, including every new route, generated cleanly |
| `npm run test:smoke` | Pass — 35/35 routes (10 new routes added to the check list) |
| `npm run test:fp3:browser` | Pass — 13/13, including the mobile-overflow and Financial Simulator "no network writes" checks from the prior round, confirming those stay fixed |
| `npm run test:life-planner:browser` | Pass — 14/14 |
| `npm run test:e2e` (full Playwright regression) | Pass — 82/82, final rebuild confirmed fixture-free |
| Manual horizontal-overflow check at 320/390/1440px on every new route | 0px overflow on all 6 new pages at all 3 widths |

**The existing FP3 Study Center and Financial Simulator are confirmed
not regressed** — this was an explicit requirement of the brief, and the
unchanged 13/13 and 18/18 results above (identical to the prior round's
own verification) are the evidence for that, not merely an assertion.

No pre-existing, out-of-scope bug was found during this round's testing.

## 13. What Was NOT Done This Round, and Why (P1/P2 Backlog)

Per the brief's own instruction, P1 and P2 items are documented here as
backlog, not built:

- **P1 (next):** an LLM-assisted review layer for the Platform MVP (see
  ARCH-001 §15 and ARCH-003 §15 for the open questions it would need to
  resolve first — confidence-scoring UI, data-handling policy for an
  external model call); Academy levels 2-5 for the Design Quality
  Engineering track (Practitioner, Advanced, AI Engineering, Expert);
  ARCH-006/007/008's full content; a Defect Prevention tracking tool
  (today covered only conceptually in Academy Lesson 3).
- **P2 (future):** an expanded Knowledge Hub beyond this round's 8
  knowledge-area overview pages; enterprise governance tooling;
  paid products, consulting services, or any monetization — explicitly
  out of scope per the brief's own "no payment system without real
  need, no fake pricing" instruction, and nothing of the sort was added.

## 14. Known Limitations

- The Platform MVP's rule-based checks are intentionally limited — a
  pattern-matching heuristic, not full NLP understanding. This is
  disclosed in the UI itself (each module's description names the
  specific rule, and the Defect/RCA module's description explicitly
  calls its classification "an illustrative heuristic, not state-of-the-
  art NLP"), not just in this report.
- Deep content (Academy lessons, Architecture documents, Hub page body)
  is English-only this round, per the brief's own "prioritize English"
  instruction — homepage/nav chrome is fully translated across all 4
  locales, but a visitor switching to VI/JA/ZH on a lesson or
  architecture-document page will see the same English body text, same
  as every other Academy lesson on this site today.
- The Architecture Library's 3 promoted documents (ARCH-002/004/005)
  retain internal cross-references to their original `ARC-00N` names
  (e.g., "see ARC-001 §13") — each document's own status line discloses
  this, but a reader unaware of the renumbering could be briefly
  confused by it. See the audit's §5 for the full reasoning on why this
  wasn't renamed outright.

## 15. Git & Deployment Status

Branch `feature/2027-ai-design-quality-engineering`, based on local
`review/fp3-phase3` (tip `cfb6b85`) — **not** `origin/main` (still at
`a8261d8`, pre-FP3-Phase-3). This was a deliberate choice: the brief
explicitly requires that "the existing FP3 Academy and Financial
Simulator must still work," and `review/fp3-phase3` already contains
that (not-yet-merged) work, verified clean in the prior round. Basing on
`origin/main` instead would have meant either losing that verification
or re-doing it on a branch that doesn't yet contain what it's meant to
verify. **This means this branch currently contains both the not-yet-
merged FP3 Phase 3 work (PR #10, open, CI-green, awaiting the site
owner's own merge decision) and this round's new work** — when PR #10
merges to `main` first, this branch should be rebased onto the new
`main` tip before its own PR is opened, to avoid presenting FP3 Phase 3
as part of this round's diff. This is flagged explicitly here rather
than silently handled, since it's a sequencing decision for the site
owner, not something to resolve unilaterally.

This sandbox has no GitHub push/PR access (confirmed again this round,
identical to every prior round) — a release bundle and updated release
script are provided for the site owner to run locally, exactly as in
every prior round.

## 16. Rollback Plan

Every commit on `feature/2027-ai-design-quality-engineering` is
independently revertable in reverse order (Architecture Library →
Academy track → Hub page → Platform MVP → homepage/nav/sitemap) without
breaking the others, since each adds new routes/files rather than
rewriting shared ones, except the single shared edit to
`CourseDetailClient.tsx` (§6) and the shared i18n files (§4) — both
changes are additive (a new conditional block; new object keys) and
verified not to alter any existing course's or locale's prior rendering.
If a full rollback is needed, resetting to `cfb6b85` removes all of this
round's work cleanly and returns to the last verified state from the
prior round.

## 17. How to Test and Review This Round's Work

1. Run `npm run verify` (lint, typecheck, content validation, all unit
   test suites including the new `test:design-quality-platform`, and a
   production build).
2. Run `npm run test:smoke` (35 routes, including every new one).
3. Run `npm run test:fp3:browser` and `npm run test:life-planner:browser`
   to confirm the existing FP3 Study Center and Financial Simulator are
   unaffected.
4. Run `npm run test:e2e` for the full 82-check Playwright regression.
5. Manually visit `/design-quality-engineering`, `/academy/design-
   quality-engineering`, `/lab/design-quality-platform`, and
   `/architecture-library` (and two of its detail pages) on both desktop
   and a phone — specifically try editing the Platform MVP's sample text
   to confirm findings update live and no network request fires (check
   the browser's Network tab).
6. Review the Architecture Library's publication history in
   `src/content/architecture/README.md` and confirm the status-line
   changes on the 3 promoted documents are acceptable before this
   branch's own PR is opened.

## 18. Recommended Next Steps

1. Decide and communicate the merge sequencing between PR #10 (FP3
   Phase 3, already open) and this round's work (see §15) — merge PR #10
   first, then rebase this branch, is the recommended order.
2. Review the 3 promoted Architecture Library documents
   (ARCH-002/004/005) specifically — they were drafted in an earlier
   round and are being made public for the first time this round; a
   fresh read before merge is worth the time given they're now visitor-
   facing.
3. Decide whether to begin P1 backlog items (§13) in a future round, and
   if so, in what order — the Academy's remaining 4 levels and the
   Platform's potential LLM-assisted layer are the two most-referenced
   "coming next" items across this round's own pages, so visitors will
   likely ask about them first.
4. As with every prior round: run the provided release script locally,
   review the live preview (especially the new pages on an actual
   phone), then merge via the GitHub web UI or `gh pr merge` once
   satisfied.

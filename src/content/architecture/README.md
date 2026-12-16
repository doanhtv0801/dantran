# Reference Architecture Library — draft content (Phase 2, brief §13)

**Status: draft, not wired to any public route.** These three documents are
the initial Reference Architecture Library content packages, kept
deliberately lightweight (prose outlines, not implementation guides) and
sitting in the repository purely as reviewable source material. Per the
brief: *"Draft-only; do not activate public routes/nav until
reviewed/approved. Keep lightweight; prioritize Academy and Masterclass
Library first."* Nothing in `src/app/`, `src/components/`, or the sitemap
references this directory — there is currently no `/architecture` route,
and none should be added until Dan has reviewed and approved this content.

## Files

| ID | File | Topic |
|---|---|---|
| ARC-001 | `arc-001-financial-ai-solution-architecture.md` | Financial AI Solution Architecture (the general reference shape) |
| ARC-002 | `arc-002-banking-rag-reference-architecture.md` | Banking RAG Reference Architecture (a concrete RAG application of ARC-001) |
| ARC-003 | `arc-003-llm-application-architecture.md` | LLM Application Architecture (guardrails, orchestration, evaluation — the application layer around any LLM call) |

Each document shares the same 14-section structure below (a standard
reference-architecture-document shape, not a literal transcription of any
single external source):

1. Summary
2. Problem statement / business context
3. Scope and non-goals
4. Architecture overview
5. Component breakdown
6. Data flow
7. Key design decisions and trade-offs
8. Technology choices and why
9. Security and compliance considerations
10. Scalability and reliability considerations
11. Failure modes and mitigations
12. Governance and human-in-the-loop checkpoints
13. Related Academy lessons and Masterclasses
14. Status and open questions

## What these are and aren't

- **Fictional/illustrative examples only** — the same "Meridian Bank"
  placeholder used in the Academy draft lessons (§9) is used here too. No
  real client, employer, confidential system, or proprietary architecture
  is described.
- **Draft, unreviewed, AI-assisted content** — same rule as Academy
  lessons (Authoring Guide §3): nothing here should be presented as
  Dan's shipped or production architecture work until he's reviewed it
  and it's been promoted somewhere public and explicitly approved.
- **Not an implementation guide.** These are reference *shapes* — the
  kind of document that explains how the pieces fit together and why —
  not step-by-step build instructions, and they intentionally don't
  include real code, infrastructure-as-code, or deployment configuration.
- **"Related Academy lessons and Masterclasses" (§13 of each doc)** only
  references content that already exists in this repository (the three
  AI Solution Architecture draft lessons — see
  `src/content/academy/lessons/ai-solution-architecture-0{1,2,3}-*.md`)
  — never a lesson or masterclass that doesn't exist yet.

## If/when this gets promoted to a public route

Per the brief, that's a future, separately-approved step — not part of
this draft. At a high level it would look like the same pattern already
used for the Academy and Masterclass Library: a typed loader (possibly
re-using the Markdown+frontmatter pattern from `src/lib/academy.ts`), a
`status: draft | published` gate so nothing here is public until
explicitly promoted, and a route added to `src/app/sitemap.ts` only once
real published entries exist.

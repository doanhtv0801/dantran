# Reference Architecture Library

**Status: published.** As of the 2027 Strategic Development round, this
directory's content is live at `/architecture-library`, cataloged in
`src/content/architecture/catalog.ts` under the `ARCH-00N` numbering used
by that public catalog (not the `ARC-00N` numbering these files were
originally authored under — see "Publication history" below). Two new
documents (ARCH-001, ARCH-003) were written fresh for the 2027 brief; the
three documents originally drafted here in Phase 2 are published
unchanged except for each file's leading status line.

## Files

| Catalog ID | File | Topic |
|---|---|---|
| ARCH-001 | `arch-001-ai-design-quality-platform-architecture.md` | AI Design Quality Platform Architecture (new, 2027) |
| ARCH-002 | `arc-002-banking-rag-reference-architecture.md` | Banking RAG Reference Architecture (originally ARC-002, Phase 2) |
| ARCH-003 | `arch-003-ai-design-document-review-architecture.md` | AI Design Document Review Architecture (new, 2027) |
| ARCH-004 | `arc-001-financial-ai-solution-architecture.md` | Financial AI Solution Architecture (originally ARC-001, Phase 2) |
| ARCH-005 | `arc-003-llm-application-architecture.md` | LLM Application Architecture (originally ARC-003, Phase 2) |

ARCH-006, ARCH-007, and ARCH-008 are catalog entries only (status
"planned" in `catalog.ts`) — no content file exists for them yet, and
none should be fabricated; the public catalog page shows them as planned,
with no detail route.

## Publication history

Phase 2 originally produced ARC-001/002/003 as deliberately lightweight
draft content, explicitly gated: *"Draft-only; do not activate public
routes/nav until reviewed/approved."* The 2027 Strategic Development
brief is that approval — it explicitly asked for an Architecture Library
at a public route, cataloging 8 entries. Publishing these three documents
unchanged (content-wise) under the new catalog's ARCH-002/004/005 numbers
avoided redoing work that was already complete and reviewable, while the
brief's two specifically-named new entries (ARCH-001, ARCH-003) were
written fresh for this round.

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

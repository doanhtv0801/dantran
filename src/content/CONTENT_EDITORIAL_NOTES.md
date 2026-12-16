# Content Editorial Notes

**Internal publishing/editorial record. Not learner-facing. Not loaded by
any lesson or architecture-document loader, not linked from any public
route, and not part of any published page.**

This file exists so that editorial and review history for in-progress
Academy lessons and architecture reference documents lives in one place,
separate from the learner-facing Markdown bodies themselves. Earlier
drafts of these lessons carried an in-body "Editorial note" blockquote;
that approach relied on the note being visually de-emphasized (a
blockquote) rather than on it being structurally excluded from what
could ever render to a visitor, which is a weaker guarantee once a
`status` field changes. As of Phase 2.1.1, each lesson instead carries
only a short, permanent, public-safe fictional-data disclaimer in its
body, and points here for the rest of the history. This file is the
"rest of the history."

---

## Academy Lesson 1 — AI Solution Architecture Fundamentals
(`ai-solution-architecture-01`, file:
`src/content/academy/lessons/ai-solution-architecture-01-fundamentals.md`)

- Revised in Phase 2.1 following a structured content-quality review.
  This is one of three Masterclass-aligned lesson packages drafted for
  Phase 2 (AI Solution Architecture Masterclasses 001–003).
- Revised again in Phase 2.1.1 for publication-readiness corrections:
  redrew the architecture diagram and processing flow so a consequential
  action cannot appear to execute before risk classification and human
  authorization (explicit chain: Model Proposal → Policy and
  Authorization Checks → Risk Classification → Required Human Approval →
  Tool Execution → Audit Outcome, with fail-closed behavior on rejection
  or reviewer unavailability); clarified the five-layer model is
  illustrative, not every system needs a dedicated retrieval store or all
  five layers; fixed a cross-reference (ARC-001 §9, not §13 alone, for
  where audit-before-completion is described; see ARC-001 §9/§13 as
  revised).
- `status: draft` — excluded from every public listing, course page,
  sitemap entry, and direct route until reviewed and approved.
- It intentionally has no `relatedMasterclassId` or `youtubeVideoId` —
  the corresponding Masterclass video has not yet been recorded or
  verified, and fabricating either would violate the "never invent a
  video ID" rule.
- All examples use a fictional institution ("Meridian Bank") and a
  fictional product ("Meridian Planning Assistant") — no real client,
  employer, or confidential information is referenced. Any numbers given
  (time savings, adoption figures, etc.) are explicitly labeled
  illustrative, not measured.

## Academy Lesson 2 — RAG Architecture
(`ai-solution-architecture-02`, file:
`src/content/academy/lessons/ai-solution-architecture-02-rag-architecture.md`)

- Revised in Phase 2.1 following a structured content-quality review.
- Revised again in Phase 2.1.1: aligned the processing flow/diagram with
  ARC-002 by adding an explicit Answer & Citation Validation step before
  the answer reaches the employee, with abstention/escalation branches
  for unsupported citations, stale source versions, unauthorized sources,
  and conflicting policy documents; added a second fictional example
  ("Meridian Mortgage Document Checklist") alongside the existing
  underwriting example, without removing it; noted that permission
  filtering at index time is necessary but not sufficient alone.
- `status: draft` — excluded from every public route until reviewed and
  approved. No `relatedMasterclassId`/`youtubeVideoId` is set — the
  corresponding video has not yet been recorded or verified.
- All examples use a fictional institution ("Meridian Bank") and
  fictional, clearly labeled documents (including the fictional
  "Meridian Underwriting Handbook v4.2" and "Meridian Mortgage Document
  Checklist v2.1" / "Meridian Jumbo Lending Addendum v1.0") — no real
  client, employer, or confidential information is referenced.

## Academy Lesson 3 — LLM Application Architecture
(`ai-solution-architecture-03`, file:
`src/content/academy/lessons/ai-solution-architecture-03-llm-application-architecture.md`)

- Revised in Phase 2.1 following a structured content-quality review.
- Revised again in Phase 2.1.1: distinguished schema validation,
  numerical validation, semantic correctness, and business-policy
  validation as four separate checks (a valid schema does not imply a
  correct answer); rewrote the Financial Planner example so a repayment
  calculation alone is not presented as a complete affordability
  assessment, and added a "reproducible is necessary, not sufficient"
  explanation covering input-data quality, formula correctness, explicit
  assumptions, currency precision, applicable business rules, and
  testing.
- Masterclass 003 ("LLM Application Architecture") remains **planned**
  and unverified — no video exists yet, and this lesson's `status` is
  `draft` for the same reason as the other two: excluded from every
  public route until reviewed and approved, with no
  `relatedMasterclassId`/`youtubeVideoId` set.
- All examples use a fictional institution ("Meridian Bank") and a
  fictional product ("Meridian AI Personal Financial Planner") — no real
  client, employer, or confidential information is referenced.

## Architecture reference documents (ARC-001, ARC-002, ARC-003)

All three documents (`src/content/architecture/arc-00{1,2,3}-*.md`)
remain **draft, unreviewed, not public** — the Architecture Library route
is not active and these files are not loaded by any page. Each document's
own `## 17. Implementation status` section carries its revision history
(Phase 2.1 restructuring from 14 to 19 numbered sections; Phase 2.1.1
corrections to governance/audit consistency, document-lifecycle and
query-time authorization, and human-approval enforcement respectively),
since that section is itself a structural, numbered part of each
document's content rather than an informal aside — it is kept in place
rather than duplicated here. This file's architecture-related entry is
limited to confirming draft/unpublished status and pointing to §17 of
each document for specifics.

## General publication-readiness notes

- A technically complete lesson or architecture document may be approved
  for publication without a verified Masterclass video attached — an
  unverified video is not, by itself, a blocking condition. See the
  publication-readiness checklist (`DAN_TRAN_PHASE2_1_1_PUBLICATION_READINESS_REPORT.md`)
  for the full per-lesson checklist.
- No video ID, recording date, or publication claim should ever be
  invented for a Masterclass entry. Until a real video is reviewed and
  its ID confirmed by the owner, lesson text should describe it as "not
  yet verified in the Masterclass registry," not as "not yet recorded" —
  the latter asserts something about recording status that hasn't
  actually been confirmed either way.

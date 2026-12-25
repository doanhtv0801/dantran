---
id: "design-quality-engineering-02"
courseSlug: "design-quality-engineering"
lessonNumber: 2
slug: "requirements-traceability"
title: "Requirements Traceability"
summary: "Building and reading a Requirements Traceability Matrix (RTM) — how to prove every requirement has somewhere to go and every design/test element has a reason to exist, and what a rule-based traceability checker can and can't automate."
difficulty: "intermediate"
estimatedMinutes: 24
learningObjectives:
  - "Explain what a Requirements Traceability Matrix (RTM) is and the three link types it records: requirement→design, requirement→test, and (upward) design→requirement"
  - "Identify the two failure modes an RTM is built to catch — an orphan requirement and an orphan design/test element — and why each is a genuine risk, not a paperwork exercise"
  - "Describe what a rule-based traceability checker can verify automatically (structural completeness of links) versus what still requires a human reviewer (whether a link is semantically correct)"
status: "published"
locale: "en"
translationsAvailable: ["en"]
publishedDate: "2026-12-25"
relatedCompetencies: ["System & Solution Architecture"]
relatedLessonIds: ["design-quality-engineering-01", "design-quality-engineering-03"]
relatedProjects: []
---

*Fictional example only: Meridian Bank and the Meridian Loan Origination
system are used for illustration, not a real engagement. Any figures
given are illustrative.*

## Business Problem

A project can have a complete requirements document, a complete design
document, and a complete test plan — and still ship a gap, because
nothing ever checked that the three documents actually agree on what
exists. A requirement can be written and simply never picked up by any
design element (it falls through silently — nobody decided to drop it,
it just never got linked to anything). A design element can exist that
no requirement asked for (scope crept in without anyone noticing it
wasn't justified by anything). **Requirements traceability** is the
practice — and the artifact — that makes both of those failure modes
visible instead of silent.

## Feynman Explanation

Think of a wedding seating chart cross-referenced against the guest
list. The guest list says who was invited. The seating chart says who
has a seat. If you only ever look at one of the two documents, you can't
tell whether everyone invited has a seat, or whether there's an extra
seat for someone who was never invited. The moment you line the two
documents up side by side — a two-column table, invited name next to
assigned seat — any mismatch becomes visible immediately: a blank seat
column next to a name (an orphan requirement, invited but un-seated), or
a seat with a name the guest list doesn't have (an orphan design element,
seated but never invited). A Requirements Traceability Matrix is exactly
that side-by-side table, for requirements and the design/test elements
meant to satisfy them.

## Core Concept: the Requirements Traceability Matrix (RTM)

An RTM is a table with (at minimum) these columns:

| Requirement ID | Requirement summary | Design element(s) | Test case(s) | Status |
|---|---|---|---|---|

Three distinct link directions matter, and each catches a different gap:

1. **Forward trace (requirement → design):** every requirement should
   link to at least one design element that implements it. A requirement
   with an empty design-element cell is an **orphan requirement** — it
   was written down and then silently never designed for.
2. **Forward trace (requirement → test):** every requirement should link
   to at least one test case that verifies it. A requirement with design
   coverage but no test coverage can be built and still ship unverified.
3. **Backward trace (design → requirement):** every design element should
   link back to at least one requirement that justifies it. A design
   element with no requirement pointing to it is an **orphan design
   element** — scope that exists without anyone having decided, on the
   record, that it should.

A healthy RTM has **zero orphans in either direction** — not because
every project is bug-free, but because every piece of scope, in both
directions, is accounted for and traceable to a decision someone made.

## What a Rule-Based Checker Can and Can't Verify

This is the honest, important distinction this lesson exists to make:

**A rule-based traceability checker CAN verify, mechanically and
reliably:**
- Every requirement ID referenced in the design document actually exists
  in the requirements document (no dangling reference to a requirement
  that was deleted or renamed).
- Every requirement has at least one non-empty entry in the design-
  element and test-case columns (structural completeness — nothing is
  blank).
- Every design element ID referenced anywhere traces back to at least one
  real requirement ID (no orphan design element).
- No requirement or design element ID is duplicated where it shouldn't
  be (data-integrity, not meaning).

**A rule-based checker CANNOT verify** — and this is exactly where a
human reviewer's judgment is still required:
- Whether a given design element *actually, correctly* implements the
  requirement it's linked to, versus linked to it by mistake or
  superficially.
- Whether a test case *actually* exercises the behavior the requirement
  describes, versus merely sharing a keyword with it.
- Whether a requirement that traces cleanly to a design element is
  *itself* still correct — traceability proves linkage exists, not that
  the linked things are right.

In other words: a rule-based traceability checker proves the matrix is
**structurally complete** (nothing is missing a link). It cannot prove
the matrix is **semantically correct** (every link means what it claims
to mean). Both matter; only the first can be checked by a machine today
without a human in the loop.

## Illustrative RTM: Meridian Loan Origination (excerpt)

**Fictional example**, for illustration only:

| Req. ID | Requirement summary | Design element(s) | Test case(s) | Status |
|---|---|---|---|---|
| REQ-014 | Calculate DTI and flag >43% for manual review | DES-Loan-07 (DTI calculator), DES-Loan-09 (review queue) | TC-114, TC-115 | Traced |
| REQ-015 | Store applicant income source for audit | DES-Loan-07 | *(none)* | **Orphan — no test case** |
| REQ-016 | *(none — deleted in v2 of requirements)* | DES-Loan-12 (legacy fee waiver screen) | TC-130 | **Orphan design element** |

Reading this excerpt the way a rule-based checker would: REQ-014 is fully
traced (passes). REQ-015 has a design element but an empty test-case
column — flagged as a forward-trace gap: it can be built, but nothing in
the test plan would catch a regression in it. DES-Loan-12 references a
requirement ID (REQ-016) that the checker cannot find in the current
requirements document — flagged as an orphan design element, the kind of
undocumented scope that commonly survives from an earlier requirements
version after the requirement itself was removed or renumbered.

A human reviewer's job on these two flags is different in each case: for
REQ-015, decide what test case is actually needed and add it. For
DES-Loan-12, decide — this is a judgment call a rule cannot make —
whether the fee waiver screen is actually still needed (and should be
re-linked to whatever requirement now covers it) or whether it's genuine
leftover scope that should be removed.

## Change Impact Analysis — traceability's practical payoff

The RTM's real operational value shows up when a requirement changes
mid-project. Without traceability, "what does changing REQ-014's 43%
threshold actually touch?" requires someone to remember or re-search the
whole design and test suite. With traceability, the answer is a direct
lookup: DES-Loan-07, DES-Loan-09, TC-114, and TC-115 — and nothing else,
with confidence, because the matrix is what asserts that completeness.
This is **change impact analysis** (影響分析): using the traceability
links already on record to scope exactly what a change touches, rather
than re-discovering it from scratch each time. A rule-based tool can
compute this lookup instantly; a human still decides what to actually do
about each touched element.

## Practical Example / Exercise

Given this two-row fragment of a fictional RTM:

| Req. ID | Requirement summary | Design element(s) | Test case(s) |
|---|---|---|---|
| REQ-022 | System must log every manual override with reviewer ID and timestamp | DES-Audit-03 | *(blank)* |
| REQ-023 | *(blank — no such requirement exists)* | DES-Audit-04 | TC-201 |

(1) Name the specific traceability gap in each row. (2) For REQ-022's
gap, write one test-case description that would close it. (3) For
DES-Audit-04's gap, name the one thing a rule-based checker can tell you
about it, and the one thing it cannot.

## Quiz

**1. A requirement traces to a design element and a test case with no
gaps shown anywhere in the matrix. Does that prove the requirement is
correctly implemented? Why or why not?**

*Answer:* No. The matrix proves the links exist (structural
completeness), not that the design element correctly implements the
requirement's actual intent, or that the test case actually exercises
the right behavior (semantic correctness). A human reviewer still has to
check that the content of each linked item genuinely satisfies what it's
linked to.

**2. Why is an orphan design element (one with no requirement tracing
back to it) treated as a genuine finding rather than a harmless
formality?**

*Answer:* It represents scope that exists in the system without any
recorded decision that it should — it could be legitimate but
undocumented (a missed linking step), leftover from a removed
requirement (dead scope nobody decided to delete), or in the worst case
unauthorized functionality nobody reviewed. Traceability makes it visible
so a human can decide which of those it actually is, instead of it
staying invisible.

## Key Takeaways

- An RTM records three link directions — requirement→design,
  requirement→test, and design→requirement — and a healthy matrix has no
  unexplained gaps (orphans) in any of them.
- A rule-based checker reliably verifies structural completeness (every
  link present, every referenced ID real) but cannot verify semantic
  correctness (every link means what it claims) — that split is the
  central honest claim of this lesson.
- Traceability's practical payoff is fast, reliable change impact
  analysis: knowing exactly what a requirement change touches, without
  re-discovering it by memory or manual search each time.

## References

- IEEE 830 / IEEE 29148 — requirements specification standards referencing
  traceability as a core quality characteristic of a requirements
  document.
- INCOSE Systems Engineering Handbook — traceability as a systems
  engineering practice, including bidirectional (forward and backward)
  trace verification.
- Gotel, O. & Finkelstein, A. (1994). *An Analysis of the Requirements
  Traceability Problem.* Proceedings of IEEE International Conference on
  Requirements Engineering — a foundational academic treatment of why
  traceability is harder in practice than the table above makes it look.

## Related Content

- Lesson 1 — *Introduction to Design Quality Engineering*
  (`design-quality-engineering-01`): the four-discipline framework this
  lesson's traceability discipline is part of.
- Lesson 3 — *Defect Analysis and Root Cause Analysis*
  (`design-quality-engineering-03`): what to do when a gap like the ones
  above is found *after* something shipped instead of during review.
- The **Requirements Traceability Matrix module** on the AI Design
  Quality Platform (`/lab/design-quality-platform`): a working rule-based
  implementation of the structural checks described in this lesson.

## Related Competencies

System & Solution Architecture

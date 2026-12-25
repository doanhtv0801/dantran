# ARCH-003 — AI Design Document Review Architecture

**Status: Available — published to the Architecture Library as ARCH-003**
(2027 Strategic Development round, written fresh for this round).
Fictional/illustrative examples only ("Meridian Bank" is not a real
institution). Any numeric target in this document is explicitly labeled
**illustrative**. This document specifically expands ARCH-001 §7's
"Design Consistency rule module" into its own full reference shape, since
design-document review is a large enough topic to warrant its own
architecture document rather than remaining a single bullet.

## 1. Summary

A reference architecture for reviewing a system design document for
**internal consistency** and **requirements coverage** — not for
aesthetic or stylistic quality. The central question this architecture
answers mechanically: does every component this document *references*
also appear in its own component list, and does every claim the document
makes about data flow stay consistent with itself from section to
section? A human reviewer still judges whether the design is *good*;
this architecture only judges whether the design document is
*self-consistent and traceable*.

## 2. Business Context & Problem Statement

A design document is usually written incrementally — a component gets
added in one section's diagram and never backfilled into the document's
own component list; a data-flow description in §6 quietly diverges from
what §8's sequence description says about the same flow after an edit to
one section wasn't mirrored in the other. These are not subtle design
flaws requiring expert judgment — they're internal inconsistencies a
careful human reviewer could in principle always catch, but reliably
does catch less often than a systematic, tireless, mechanical check
would.

## 3. Scope and Non-Goals

**In scope:** structural parsing of a design document's declared
component list, cross-references to those components elsewhere in the
document, and consistency of a requirement-ID's description across every
place it's mentioned. **Out of scope:** judging whether the design
itself is architecturally sound, performant, or well-chosen — those are
exactly the judgment calls Academy Lesson 1 reserves for a human
reviewer, and this architecture makes no attempt to automate them.

## 4. Functional Requirements

- The system must extract a design document's declared component list
  from a structured section (e.g., a "Component Breakdown" heading,
  matching this very document's own §7 convention) and compare it against
  every component name referenced in prose elsewhere in the document.
- The system must flag a component referenced in prose but absent from
  the declared list (an **undeclared reference**) and a component
  declared but never referenced elsewhere (an **orphan declaration** —
  possibly dead scope, possibly just not yet elaborated on).
- The system must flag two sections that reference the same requirement
  ID with descriptions that use materially different thresholds or
  conditions for it (a **consistency conflict**), using simple pattern
  matching (e.g., two different numeric thresholds attached to the same
  requirement ID), not semantic understanding of prose meaning.
- The system must never alter the source document — every output is a
  finding with a location, never an edit (same non-negotiable rule as
  ARCH-001 §12).

## 5. Non-Functional Requirements (illustrative)

- **Explainability:** every finding names the exact section/line pattern
  that triggered it.
- **Determinism:** identical document text always produces identical
  findings.
- **No false claim of semantic understanding:** the system's own output
  must never phrase a finding as "this design is wrong" — only as "this
  specific cross-reference could not be resolved," keeping the system
  honest about what it actually checked.

## 6. Architecture Overview

A **document parser** turns raw design-document text into a structured
form: a declared-component list, a set of prose component mentions (with
location), and a set of requirement-ID mentions (with the surrounding
text treated as that mention's "claim"). A **consistency engine** then
runs the three checks from §4 against that structured form and emits
findings. No LLM is involved — see §15 for why that's a deliberate
choice for this round, not an oversight.

## 7. Component Breakdown

- **Document parser** — a heading-aware, pattern-based text parser (not
  a general NLP system) that recognizes a document's own declared
  structure (headings like "Component Breakdown," bullet-list component
  names) to build the structured form the consistency engine needs.
- **Component cross-reference checker** — compares the declared
  component list against every other mention of a similarly-named token
  in the document body.
- **Requirement-ID consistency checker** — groups every mention of the
  same requirement ID token (e.g., "REQ-014") across the document and
  flags a numeric/threshold mismatch between any two mentions.
- **Finding renderer** — formats every finding with its rule name,
  location, and the specific conflicting text spans side by side, so a
  human reviewer can judge the actual conflict directly rather than
  trusting the tool's summary of it.

## 8. Data Flow

Design-document text is submitted (pasted, in the MVP) → parsed into
structured form → both checkers run independently against that structured
form → findings merge into one list, each carrying its triggering rule
and the exact text spans involved → rendered to the reviewer with the
conflicting spans shown together so the reviewer's own reading, not the
tool's interpretation, is what resolves the finding.

## 9. Architecture Diagram

```
  Design document text (pasted)
            │
            ▼
   ┌─────────────────┐
   │  Document Parser  │  →  declared component list
   │  (heading/pattern │  →  prose component mentions (+location)
   │   aware, no LLM)  │  →  requirement-ID mentions (+surrounding text)
   └────────┬──────────┘
            │
    ┌───────┴────────┐
    ▼                ▼
Component        Requirement-ID
cross-reference   consistency
checker           checker
    │                │
    └───────┬────────┘
            ▼
     Finding Renderer (rule name + location +
     conflicting spans shown side by side —
     never a bare "inconsistent" verdict)
            │
            ▼
     Human reviewer judges the actual conflict
     (the tool shows; it does not decide)
```

## 10. Key Design Decisions and Trade-offs

- **Pattern-based parsing instead of a full NLP/LLM document
  understanding model** — costs the ability to catch a conflict phrased
  in two very different sentence structures that a human would obviously
  recognize as the same claim; buys full determinism, zero external
  dependency, and a system whose limitations are easy to state precisely
  (§4's scope list) rather than hard to characterize.
- **Showing conflicting spans side-by-side rather than a generated
  natural-language explanation of the conflict** — costs a slightly less
  polished presentation; buys removing an entire class of risk (a
  generated explanation subtly misrepresenting what the spans actually
  say) by construction.

## 11. Security and Compliance Considerations

Same posture as ARCH-001 §11: no design-document text is persisted or
sent to a third-party API in this round; all processing is local
pattern-matching. Because design documents can contain genuinely
sensitive architectural detail for a real organization, this is a
meaningful property to keep, not an incidental one — any future addition
of an external model call (§15) would need its own explicit data-handling
review before any real design document should be pasted into it.

## 12. Governance and Human-in-the-Loop Checkpoints

Identical non-negotiable rule to ARCH-001 §12: every finding is a
proposal for a human reviewer. This architecture adds one further
constraint specific to design-document review: a finding must always
show the actual conflicting text, never only a paraphrased summary of
it — so the reviewer's judgment is applied to the real source material,
not to the tool's potentially-lossy restatement of it.

## 13. Scalability and Reliability Considerations

The parser and both checkers are stateless pure functions over a single
document's text, so processing one document has no dependency on any
other — multiple documents can be checked concurrently with no shared
state to coordinate, and a failure on one document cannot affect another.

## 14. Failure Modes and Mitigations

- **The parser fails to recognize a document's heading structure**
  (e.g., it doesn't use "Component Breakdown" as a heading) — mitigated
  by failing visibly ("could not locate a declared component list — this
  check was skipped") rather than silently proceeding with an empty
  component list, which would produce a flood of false "undeclared
  reference" findings.
- **A genuine false positive** (two mentions of the same requirement ID
  flagged as inconsistent when they're actually describing two different
  aspects, not a real conflict) — mitigated by always showing both full
  spans together, so a reviewer can dismiss it in seconds with the actual
  context visible.

## 15. Status, Open Questions, and Future Improvements

**Status:** the document parser and both checkers described in §7 are
implemented and shipped this round as the Design Consistency Checker
module of the AI Design Quality Platform MVP
(`/lab/design-quality-platform`). **Open questions:** whether a future
LLM-assisted layer should attempt genuine semantic-conflict detection
(catching the same claim phrased two different ways) — and if so, how its
confidence would be surfaced distinctly from this document's deterministic
findings, so the two are never visually conflated (the same open question
ARCH-001 §15 raises for its own future adapter). **Future improvements:**
support for a document's existing heading conventions beyond the current
pattern set; a configurable list of "known synonym" component names to
reduce false undeclared-reference flags for documents with inconsistent
but intentional naming.

## Related Academy Lessons

- *Introduction to Design Quality Engineering*
  (`design-quality-engineering-01`) — the rule-based/AI-assisted
  distinction this document applies throughout.
- *Requirements Traceability* (`design-quality-engineering-02`) — the
  companion discipline to design consistency; ARCH-001's Traceability
  module implements that lesson directly.

## Related Architecture

- ARCH-001 *AI Design Quality Platform Architecture* — the parent
  platform architecture this document's module sits inside.

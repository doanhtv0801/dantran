# ARCH-001 — AI Design Quality Platform Architecture

**Status: Available — published to the Architecture Library as ARCH-001**
(2027 Strategic Development round, written fresh for this round).
Fictional/illustrative examples only ("Meridian Bank" is not a real
institution). Any numeric target in this document is explicitly labeled
**illustrative** — a value chosen to make a trade-off concrete, not a
measured result. This is the reference shape behind the working MVP at
`/lab/design-quality-platform`; every component named "implemented"
below corresponds to code that actually ships this round, and every
component named "future" is explicitly not built yet.

## 1. Summary

A reference architecture for a platform that checks requirements
documents, design documents, and recorded defects for quality issues —
implemented today as **deterministic, rule-based validation**, with an
explicit, separately-gated extension point for an optional future
LLM-assisted layer. The central architectural discipline of this document
is keeping those two layers honestly distinct: a rule's output is fully
explainable and reproducible; an LLM's output, if ever added, would carry
uncertainty and require the same human-review gate this document
specifies for any consequential finding today.

## 2. Business Context & Problem Statement

Manually reviewing a requirements document, a design document, and a
defect log for completeness and consistency doesn't scale past a small
team or a small number of documents, and manual review quality varies
with reviewer attention and experience. The four disciplines covered in
Academy's *AI Design Quality Engineering* course (requirements quality,
design quality, traceability, defect/root-cause analysis) each have a
mechanical, checkable core that a rule-based tool can apply consistently,
freeing a human reviewer's attention for the judgment calls a rule
cannot make (see §12 for exactly where that line is drawn).

## 3. Scope and Non-Goals

**In scope:** rule-based validation of requirements text, design-document
structure, a traceability matrix, and a defect log; a Pareto-style
prioritization view over classified defects. **Out of scope, this
round:** any LLM call of any kind (the platform makes zero external AI
API calls today — see §15), persistent storage of real organizational
documents (the MVP operates on sample/synthetic data and user-pasted
text processed in-browser or in a stateless request, never persisted),
and any claim that this has been deployed inside a real organization's
review process.

## 4. Functional Requirements

- The platform must classify a requirements-document finding by a
  specific, named rule (e.g., "unmeasurable qualifier," "missing
  acceptance threshold"), never an unexplained generic flag.
- The platform must verify a Requirements Traceability Matrix's
  structural completeness (every requirement has a non-empty design/test
  link; every design/test reference resolves to a real requirement ID) —
  per Academy Lesson 2's distinction, it must not claim to verify
  semantic correctness of any link.
- The platform must classify a submitted defect by lifecycle origin
  (requirements / design / implementation / environment) using the rules
  in §7, and compute a Pareto ranking of root-cause categories by
  frequency.
- Every finding the platform produces must be traceable to the specific
  rule that produced it; no finding may be presented without its
  triggering rule visible to the reviewer.

## 5. Non-Functional Requirements (illustrative)

- **Explainability:** 100% of findings traceable to a named rule (a
  structural property of the rule-based design, not a target to miss).
- **Latency:** illustrative target of sub-second validation for a
  document under 10,000 words, since all processing is local
  pattern-matching with no network call.
- **Determinism:** identical input must always produce identical
  findings — a property a rule-based design gets "for free" and an
  LLM-based design would have to work to approximate.

## 6. Architecture Overview

Four independent **rule modules** (Requirements Quality, Design
Consistency, Traceability, Defect/RCA) sit behind one **validation
orchestrator** that routes a document to the relevant module(s), collects
findings, and returns them in one typed shape the UI renders
consistently. There is no shared mutable state between modules — each is
a pure function from (document text or structured input) to (findings
list), which is what makes the whole engine's output reproducible and
unit-testable in isolation.

## 7. Component Breakdown

- **Requirements Quality rule module** — pattern-matches requirements
  text against a fixed rule set: unmeasurable qualifiers ("fast,"
  "reasonable," "appropriate" with no defined threshold nearby),
  missing acceptance criteria markers, passive-voice ambiguity flags, and
  duplicate-requirement-ID detection.
- **Design Consistency rule module** — parses a design document's
  declared component list against every component name referenced
  elsewhere in the same document, flagging a referenced-but-undeclared
  component and a declared-but-unreferenced (orphan) component.
- **Traceability rule module** — given a requirements ID list and a
  design/test ID list with declared links, computes the three checks
  from Academy Lesson 2 (§ "What a Rule-Based Checker Can and Can't
  Verify"): orphan requirements, orphan design/test elements, and
  dangling ID references.
- **Defect/RCA module** — classifies a submitted defect description by
  lifecycle-origin keyword patterns (illustrative, not a claim of
  state-of-the-art NLP), accumulates classified defects, and computes a
  Pareto ranking by root-cause category.
- **Validation orchestrator** — the thin coordination layer the UI calls;
  owns no business rules itself, only routing and result aggregation.
- **(Future, not built) LLM-assisted review adapter** — see §15.

## 8. Data Flow

User pastes or selects sample text/structured input in the browser → the
relevant rule module runs entirely client-side or in a stateless server
function (no database write, no external network call) → findings are
returned with each finding's triggering rule, severity, and the
specific text span or ID it concerns → the UI renders findings grouped
by severity, with the rule name always visible next to each finding.

## 9. Architecture Diagram

```
                    ┌────────────────────────┐
  User input ──────►│  Validation Orchestrator│
  (pasted text /     │  (routes by module,     │
   sample data)      │   aggregates findings)  │
                    └───────────┬────────────┘
                                │
        ┌───────────┬──────────┼──────────┬───────────┐
        ▼           ▼          ▼          ▼           ▼
  Requirements   Design     Traceability  Defect/RCA  (Future, gated:
  Quality        Consistency  rule module  module      LLM-assisted
  rule module    rule module                           adapter — §15,
        │           │          │          │            NOT built)
        └───────────┴──────────┴──────────┘
                                │
                                ▼
                   Findings (rule name + severity +
                   location, always attached — never
                   an unexplained generic flag)
                                │
                                ▼
                     Human reviewer decides what,
                     if anything, changes as a result
                     (§12 — no finding is self-executing)
```

## 10. Key Design Decisions and Trade-offs

- **Four independent pure-function modules rather than one monolithic
  validator** — costs some duplication of parsing logic across modules,
  buys independent testability and the ability to add/remove a module
  without risk to the others.
- **Zero external network calls in this round** — costs the platform any
  capability an LLM could add (e.g., semantic ambiguity detection a
  keyword rule can't express), buys full determinism, zero data-exposure
  risk for whatever text a user pastes in, and zero added infrastructure.
- **Findings as proposals, never auto-applied edits** — costs the
  convenience of one-click "fix it" automation, buys the non-negotiable
  property from §12: nothing the platform finds changes a document
  without a human choosing to act on it.

## 11. Security and Compliance Considerations

No user-pasted document text is persisted server-side or sent to a
third-party API — processing is either fully client-side or a stateless
request/response with no logging of document contents. No real
organizational data is used anywhere in the MVP; all sample data is
synthetic (the Meridian Bank fictional examples used throughout the
Academy course and this document). Because this round adds no LLM call,
there is no prompt-injection or data-exfiltration-via-model surface to
secure yet — that surface is exactly what §15's future, separately-gated
LLM adapter would have to address before it could ship.

## 12. Governance and Human-in-the-Loop Checkpoints

**Every finding is a proposal for a human reviewer, never a self-applied
edit.** This is enforced architecturally, not just as a policy: the
platform has no write path back into a source document at all in this
round — it only ever renders findings for a person to read and act on
elsewhere. This removes an entire class of risk (a wrong automated edit)
by construction rather than by a rule someone could disable. If a future
version ever adds an "apply suggested fix" feature, this section's
non-negotiable requirement is that the apply action remains an explicit,
reviewed, human click — never automatic — for the same reason Academy
Lesson 1 gives for AI-generated findings generally.

## 13. Scalability and Reliability Considerations

Each rule module is a stateless pure function, so horizontal scaling is
trivial (no shared state to coordinate) if this ever moved beyond a
single-page MVP. Reliability is correspondingly simple: a rule module
that throws on malformed input fails that module's findings only — the
orchestrator is designed to isolate a module failure rather than let one
bad input take down the whole validation run.

## 14. Failure Modes and Mitigations

- **A rule module crashes on malformed input** — mitigated by the
  orchestrator catching per-module errors and reporting "this check
  could not run" explicitly, rather than silently returning zero findings
  (which would be indistinguishable from "this document passed every
  check").
- **A rule's pattern-match produces a false positive** (flags a
  requirement that is actually fine) — mitigated by always showing the
  exact triggering rule and text span, so a human reviewer can dismiss it
  in seconds rather than needing to guess why it was flagged.
- **A rule's pattern-match produces a false negative** (misses a real
  issue) — an inherent limitation of any rule-based system, explicitly
  disclosed in the MVP's own UI (see the product's "Rule-Based Prototype"
  labeling) rather than implied away.

## 15. Status, Open Questions, and Future Improvements

**Status:** the four rule modules described in §7 are implemented and
shipped this round as the working MVP at `/lab/design-quality-platform`.
No LLM-assisted adapter exists; this document's references to one
describe a possible future extension point, not a current capability.
**Open questions:** what specific confidence-scoring UI an LLM-assisted
finding would need (so a probabilistic finding is never visually
confused with a deterministic rule's finding); what data-handling policy
would govern sending a user's pasted document text to an external model
API (this document takes no position — it would need its own security
review before any such call is added, per OWASP's LLM application
security guidance referenced in Academy's AI Solution Architecture
track). **Future improvements:** a configurable rule severity threshold
per project; an "apply suggested fix" human-reviewed action (§12); a
persisted traceability matrix (today's MVP accepts structured input per
session, with no database).

## Related Academy Lessons

- *Introduction to Design Quality Engineering*
  (`design-quality-engineering-01`) — the four-discipline framework this
  architecture implements one of.
- *Requirements Traceability* (`design-quality-engineering-02`) — the
  exact rule-based/semantic distinction this document's Traceability
  module (§7) implements.
- *Defect Analysis and Root Cause Analysis*
  (`design-quality-engineering-03`) — the classification scheme this
  document's Defect/RCA module (§7) implements.

---
id: "design-quality-engineering-01"
courseSlug: "design-quality-engineering"
lessonNumber: 1
slug: "introduction-to-design-quality-engineering"
title: "Introduction to Design Quality Engineering"
summary: "What design quality engineering actually is — the discipline that sits between requirements engineering and defect analysis — and why 2027's AI-assisted version is a rule-based assistant for a reviewer, not a replacement for one."
difficulty: "beginner"
estimatedMinutes: 20
learningObjectives:
  - "Define design quality engineering and place it relative to requirements engineering, system design, and defect/root-cause analysis"
  - "Explain why a defect caught at the design-review stage is cheaper to fix than the same defect caught in production, with a concrete cost-of-change argument"
  - "Distinguish a rule-based quality check from an AI-assisted one, and state why both still require a human reviewer for any consequential finding"
status: "published"
locale: "en"
translationsAvailable: ["en"]
publishedDate: "2026-12-25"
relatedCompetencies: ["System & Solution Architecture", "Artificial Intelligence"]
relatedLessonIds: ["design-quality-engineering-02", "design-quality-engineering-03"]
relatedProjects: []
---

*All institutions, documents, and figures in this lesson — including
Meridian Bank and the Meridian Loan Origination system — are fictional,
for illustration only. Any number given (defect counts, rework hours,
etc.) is explicitly illustrative, not a measured result from a real
engagement.*

## Business Problem

A requirement gets written down. A design gets drawn from it. Code gets
written from the design. By the time a mismatch between what the business
actually needed and what got built reaches a tester — or worse, a
production incident — nobody can point to a single moment where it went
wrong. It usually didn't go wrong in the code. It went wrong earlier, in a
requirement that was ambiguous enough to be read two ways, or a design
that quietly dropped a constraint the requirement stated plainly.

**Design quality engineering** is the discipline of catching that class of
error before it reaches code: checking that a requirement is clear and
testable, that a design document is internally consistent and actually
satisfies the requirements it claims to satisfy, that every requirement
traces to something that implements it, and — when something does slip
through — analyzing *why* it slipped through so the same gap doesn't
reopen next quarter. None of that is new; it is ordinary, disciplined
systems engineering practice. What is new in 2027 is using rule-based
tooling — and, carefully, AI — to make that checking faster and more
consistent, without pretending a tool can replace the judgment of the
engineer who actually understands the business.

## Feynman Explanation

Think of a building's blueprints before any concrete is poured. A
structural reviewer doesn't wait for the building to be built to check
whether the blueprint is self-consistent — whether a load-bearing wall
shown on page 3 has actually disappeared by page 7, or whether the stated
maximum floor load matches what the foundation design can carry. They
check the blueprint itself, against itself and against the brief the
client gave. Design quality engineering is that same review, applied to
software requirements and design documents instead of blueprints. The
"blueprint review" doesn't replace testing the finished building — it
exists because finding an error on paper is incomparably cheaper than
finding it after the concrete sets.

## Core Concept: four disciplines, one goal

Design quality engineering isn't one activity — it's four disciplines
that each catch a different kind of gap, applied in a loop rather than a
strict one-way pipeline:

1. **Requirements quality** — is a requirement clear, unambiguous,
   testable, and free of silent assumptions? ("The system should respond
   quickly" is not testable; "the system must return a loan quote within
   2 seconds for 95% of requests under normal load" is.)
2. **Design quality** — does the design actually satisfy the requirements
   it claims to, and is it internally consistent (no component referenced
   in one section that's absent from the component diagram; no two
   sections that contradict each other about who owns a piece of data)?
3. **Requirements traceability** — does every requirement trace forward
   to at least one design element and test case, and does every design
   element trace back to a requirement that justifies its existence? A
   requirement with no downstream trace is a silent gap; a design element
   with no upstream trace is unexplained scope (Lesson 2 covers this in
   full).
4. **Defect analysis and root cause analysis** — when something is found
   wrong anyway (in review, in testing, or in production), what actually
   caused it, and at which of the three disciplines above did the gap
   first open? A defect "fixed" by patching its symptom without answering
   that question reopens in a different form later (Lesson 3 covers this
   in full).

These four feed each other: a root cause analysis that keeps finding
"the requirement was ambiguous" is evidence the requirements-quality
discipline needs to tighten its own checks — not a one-off coincidence.

## Why earlier is cheaper

The illustrative relative-cost argument behind this whole discipline,
often attributed loosely to Barry Boehm's software-economics research: a
defect caught at the requirements stage might cost "1" unit of effort to
fix (rewrite a sentence); the same defect caught at design costs
noticeably more (redraw a component boundary, re-check what else
referenced it); caught in code review, more still (rewrite and re-review);
caught in testing, more again (diagnose which of several components
introduced it); caught in production, the most by a wide and well-
documented margin (incident response, rollback, customer impact, a
post-mortem, and *then* the fix). These exact multipliers vary by study
and are not load-bearing for this lesson — what's load-bearing, and
consistently replicated, is the direction: the earlier a defect is
caught, the cheaper it is to fix. Design quality engineering exists to
move the catching earlier.

## Rule-Based vs. AI-Assisted: an honest distinction

This course and its companion platform (see the AI Design Quality
Engineering Hub) draw a hard line between two different things that are
easy to conflate:

- **Rule-based checking** — deterministic, explainable logic: "this
  requirement contains the word 'should' without a measurable threshold,
  flag it," or "this design document references component X in its data
  flow section but X does not appear in the component list, flag it."
  Every flag has a traceable reason a human can verify in seconds. This
  is what the AI Design Quality Platform (Lesson 2's companion tool)
  actually implements today.
- **AI-assisted review** — a large language model reading a document and
  proposing findings a rule can't easily express (e.g., "this acceptance
  criterion seems to contradict a business rule stated two sections
  earlier"). This is more powerful and also less deterministic: an LLM
  can miss something, flag something incorrectly, or be confidently wrong
  in a way that *sounds* authoritative — the same risk covered in the AI
  Solution Architecture track's lessons on human review.

**Neither replaces a human reviewer for a consequential finding** — a
requirement or design flaw that would actually change what gets built.
A rule-based tool's job is to make the *obvious*, *mechanical* checks
fast and consistent so the human reviewer's limited attention goes to the
judgment calls a rule cannot make. An AI-assisted tool's job, where one
exists, is the same, with an explicit confidence/uncertainty signal and a
mandatory human sign-off step before any finding changes what ships. A
tool that silently "auto-fixes" a requirement or a design document — with
no human reviewing the change — is not a quality tool; it's a new,
unreviewed source of defects.

## Illustrative Example: the Meridian Loan Origination review

**Fictional example.** Meridian Bank (a fictional institution, used for
illustration only) is building a loan origination system. A requirements
document states: *"The system must calculate a debt-to-income ratio and
flag applications above the threshold for manual review."* A rule-based
requirements-quality check flags this sentence for one mechanical reason:
it names a "threshold" without stating what the threshold's actual value
is, or where it comes from. That's not a nitpick — it's a genuine gap: a
developer reading only this sentence cannot implement it, and a tester
cannot write a test case against it, because the number that decides
pass/fail doesn't exist yet in the document.

The requirement is revised to: *"The system must calculate a debt-to-
income ratio (DTI) and flag any application with DTI above 43% for manual
underwriter review, per Meridian's internal lending policy §4.2."* Now a
rule-based check passes it (contains a measurable threshold, cites a
source), a designer can design the exact comparison, and a tester can
write "DTI = 44% → flagged" and "DTI = 42% → not flagged" as concrete
test cases. The fix cost almost nothing — a sentence rewritten before any
design work started. Left uncaught, the ambiguity would have forced a
designer to guess a threshold, and that guess might not have matched
underwriting policy at all — a defect that, if caught only after loans
were already being originated, would be a genuine, costly compliance
problem, not just an awkward bug report.

## Illustrative Finding Categories

| Illustrative severity | Example | Typical handling |
|---|---|---|
| Blocker | A requirement with no measurable acceptance criterion at all | Must be resolved before design starts |
| Major | A design element with no requirement tracing to it (unexplained scope) | Resolved before implementation, or the scope is explicitly approved |
| Minor | Inconsistent terminology between two sections describing the same field | Usually resolved in the same review pass, low risk if missed |
| Informational | A style or formatting inconsistency with no functional impact | Optional, non-blocking |

Real severity thresholds depend on the project and its risk profile —
this table illustrates the *shape* of a triage scheme, not a fixed
standard to apply as-is.

## Practical Example / Exercise

Take this requirement sentence (fictional, for the exercise only):
*"The system should handle a reasonable number of concurrent users."*
Using only the four-discipline framework above, (1) name the specific,
mechanical reason a rule-based requirements-quality check would flag this
sentence; (2) rewrite it so it would pass that same check; (3) state one
design-quality question this requirement's *design* would need to answer
once the requirement itself is fixed (hint: "reasonable" being fixed
doesn't mean the design automatically satisfies the new, specific number).

## Quiz

**1. Why does design quality engineering treat requirements quality,
design quality, traceability, and root cause analysis as one connected
loop rather than four separate, independent activities?**

*Answer:* Because they feed each other diagnostically — a design flaw
often originates in an upstream requirements gap, and a recurring root
cause often reveals which upstream discipline's checks need to tighten.
Treating them as unconnected would mean fixing the same symptom
repeatedly without ever addressing where it keeps originating.

**2. A rule-based checker and an LLM-based reviewer both flag the exact
same requirement as ambiguous. What is the one thing that must be true
before that flag changes anything about what gets built, regardless of
which kind of tool raised it?**

*Answer:* A human reviewer with the relevant business/technical context
must review the finding and decide whether and how to act on it. Neither
tool's output is self-executing — a flag is a proposal for review, not an
automatic edit, and this is true whether the proposal came from a
deterministic rule or a probabilistic model.

## Key Takeaways

- Design quality engineering is four connected disciplines — requirements
  quality, design quality, traceability, and defect/root-cause analysis —
  not one activity, and each exists to catch a different kind of gap as
  early as possible.
- The earlier a defect is caught relative to requirements → design → code
  → test → production, the cheaper it is to fix — the economic argument
  underlying the whole discipline.
- A rule-based check is deterministic and fully explainable; an
  AI-assisted check is more flexible and less certain. Both require a
  human reviewer before a consequential finding changes anything that
  ships — this course and its companion platform treat that as a hard
  rule, not a recommendation.

## References

- Boehm, B. (1981). *Software Engineering Economics.* Prentice-Hall —
  origin of the widely-cited (and widely-varied in exact figures)
  relative cost-of-change-by-phase argument referenced above.
- IEEE 29148:2018 — *Systems and software engineering — Life cycle
  processes — Requirements engineering* — general background on
  requirements-quality characteristics (unambiguous, verifiable,
  necessary) referenced throughout this lesson.
- ISO/IEC/IEEE 15288:2023 — *Systems and software engineering — System
  life cycle processes* — general background on the systems-engineering
  context this discipline sits inside.

## Related Content

- Lesson 2 — *Requirements Traceability* (`design-quality-engineering-02`):
  expands the traceability discipline introduced here into a full matrix
  method.
- Lesson 3 — *Defect Analysis and Root Cause Analysis*
  (`design-quality-engineering-03`): expands the fourth discipline
  introduced here.
- The **AI Design Quality Engineering Hub** (`/design-quality-engineering`):
  the eight knowledge areas this course draws from.
- The **AI Design Quality Platform** (`/lab/design-quality-platform`): the
  rule-based prototype referenced in this lesson's "Rule-Based vs.
  AI-Assisted" section.

## Related Competencies

System & Solution Architecture · Artificial Intelligence

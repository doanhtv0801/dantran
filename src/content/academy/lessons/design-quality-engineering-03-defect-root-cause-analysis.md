---
id: "design-quality-engineering-03"
courseSlug: "design-quality-engineering"
lessonNumber: 3
slug: "defect-analysis-and-root-cause-analysis"
title: "Defect Analysis and Root Cause Analysis"
summary: "Classifying defects by origin (不具合分析) and finding what actually caused them with the 5 Whys and a fishbone diagram (根本原因分析) — and turning a root cause into a prevention action, not just a one-off fix."
difficulty: "intermediate"
estimatedMinutes: 24
learningObjectives:
  - "Classify a defect by the lifecycle phase where it originated (requirements, design, implementation, or environment) rather than only where it was found"
  - "Apply the 5 Whys technique to a concrete defect and recognize when it has reached a genuine root cause versus stopped too early at a symptom"
  - "Explain the difference between a corrective action (fixes this instance) and a preventive action (reduces recurrence), and read a Pareto chart to prioritize which recurring root cause to address first"
status: "published"
locale: "en"
translationsAvailable: ["en"]
publishedDate: "2026-12-25"
relatedCompetencies: ["System & Solution Architecture", "Artificial Intelligence"]
relatedLessonIds: ["design-quality-engineering-01", "design-quality-engineering-02"]
relatedProjects: []
---

*Fictional example only: Meridian Bank and the Meridian Loan Origination
system are used for illustration, not a real engagement. Any figures
given are illustrative.*

## Business Problem

A defect gets reported, a developer patches the specific symptom, the
ticket is closed, and three months later a defect that looks suspiciously
similar shows up in a different part of the same system. Patching a
symptom without asking *why it happened* doesn't just risk a recurrence
— it guarantees that whatever upstream gap produced the first defect is
still sitting there, ready to produce the next one. **Defect analysis**
(不具合分析) is classifying what actually went wrong and where it
originated. **Root cause analysis** (根本原因分析) is the deeper
question: not "what broke," but "what *allowed* it to break," answered
rigorously enough that a real preventive action follows from it.

## Feynman Explanation

A doctor treating a patient's fever has two jobs that are easy to
conflate: bring the fever down (the symptom), and find out what's
actually causing it — an infection, an autoimmune reaction, a reaction to
a medication (the root cause). Giving the patient fever-reducing
medication and sending them home *feels* like treating the problem, and
it does relieve the symptom — but if the underlying infection is never
identified and treated, the fever (or something worse) comes back.
Defect analysis is "what's the actual diagnosis, not just the symptom
I'm seeing." Root cause analysis is "now trace that diagnosis back to
what *allowed* the infection to take hold in the first place" — contaminated
water, a weakened immune system from something else, exposure at a known
source — so that *that* can be addressed too, not only this one episode
of it.

## Core Concept: classify by origin, not just by symptom

A defect report usually describes a symptom ("the loan approval screen
shows the wrong interest rate"). Defect analysis's first job is
classifying *where in the lifecycle* the defect actually originated,
which is a different question than where it was *found*:

- **Requirements-origin defect** — the requirement itself was wrong,
  ambiguous, or missing (e.g., the requirement never specified which
  interest-rate table applies to a refinance vs. a new loan).
- **Design-origin defect** — the requirement was correct and clear, but
  the design misinterpreted or incompletely implemented it (e.g., the
  design's component diagram only accounts for the new-loan rate table).
- **Implementation-origin defect** — the design was correct, but the code
  doesn't match the design (e.g., a developer hardcoded the wrong table
  reference despite the design specifying the right one).
- **Environment/data-origin defect** — the requirement, design, and code
  were all correct, but a configuration or data issue in a specific
  environment caused the failure (e.g., a rate table that was correctly
  designed and coded, but never loaded into the staging environment).

This classification matters because the fix, and the preventive action,
are completely different for each. "The interest rate is wrong" could be
any of the four — and the corrective action (fix this one instance) looks
similar in the short term for all four, while the preventive action
(stop it recurring) is entirely different depending on which it actually
was.

## The 5 Whys

The 5 Whys is a simple, disciplined way to walk from a symptom to a root
cause by repeatedly asking "why" — the number five is a guideline, not a
hard rule; stop when you reach a cause that's actually actionable, keep
going if you haven't yet.

**Illustrative example (fictional):**

1. *Why* did the loan approval screen show the wrong interest rate? —
   Because it read from the "new loan" rate table for a refinance
   application.
2. *Why* did it read from the wrong table for a refinance? — Because the
   screen's logic has no branch for application type; it always reads the
   same table.
3. *Why* does the logic have no branch for application type? — Because
   the design document's data-flow diagram only shows one rate-table
   lookup, with no mention of application type as an input to it.
4. *Why* does the design not account for application type? — Because the
   requirement that introduced refinance-specific rates (added in a later
   revision) was never linked to this design element in the traceability
   matrix (see Lesson 2) — so the designer updating the requirements
   document had no signal that this screen needed revisiting.
5. *Why* was the new requirement never linked to the existing design
   element? — Because the project's traceability matrix was only
   maintained at initial design time, with no process for re-checking
   impacted design elements when a requirement changes afterward.

That fifth "why" is a genuine root cause: not "a developer made a
mistake" (a symptom-level, blame-oriented stopping point that teaches
nothing reusable), but "the traceability process has no re-check step
triggered by requirement changes" — a process gap with a concrete,
implementable preventive action: add a mandatory impact-analysis step
(see Lesson 2) whenever a requirement changes, using the existing
traceability matrix to identify every design element that might need
revisiting.

**A common failure mode:** stopping at why #2 or #3 and writing "add a
branch for application type" as the fix. That's a valid *corrective*
action for this one defect — and it ships without ever addressing *why*
this kind of gap keeps being possible, which is the actual point of doing
root cause analysis at all instead of just patching the code.

## The Fishbone (Ishikawa) Diagram

Where the 5 Whys follows one causal chain, a **fishbone diagram** is used
when a defect plausibly has several independent contributing factors
worth examining side by side, typically grouped into standard categories
(adapted here for a software context): **Process** (was there a missing
review step?), **People** (was there a skills or communication gap?),
**Tools** (did the tooling fail to catch something it should have?),
**Requirements/Design** (was the specification itself at fault?), and
**Environment** (was this specific to one environment's configuration or
data?). Each category becomes a branch off a central spine pointing at
the defect, with specific contributing factors as smaller bones off each
branch. The value isn't the diagram's shape — it's the discipline of
checking every category *before* settling on a single cause, so an
obvious-looking explanation doesn't crowd out a less obvious contributing
factor in a different category.

## Corrective vs. Preventive Action, and Pareto Prioritization

- **Corrective action** fixes the specific instance: add the missing
  branch, release a patch, close the ticket.
- **Preventive action** changes the process, design practice, or tooling
  so the *class* of defect this instance belongs to is less likely to
  recur: in the example above, adding a mandatory traceability re-check
  triggered by requirement changes.

Every defect gets a corrective action. Not every defect justifies
building a new preventive action from scratch — that's where a **Pareto
chart** earns its place: plot defect root causes by frequency (or cost),
sorted descending, with a cumulative-percentage line overlaid. The classic
"80/20" pattern this often reveals (illustrative, not a law of nature): a
small number of root-cause categories account for a disproportionate share
of all defects. Prioritizing preventive-action investment against the
tallest bars — the root causes actually recurring most, not whichever
defect is freshest in memory — is the direct, practical payoff of
plotting one.

## Practical Example / Exercise

A fictional defect report: *"The manual review queue sometimes shows an
application twice."* Run the 5 Whys yourself, writing out each step, and
stop only once you reach something a process or design change could
actually prevent (not "a developer made a mistake somewhere"). Then
classify the defect's origin (requirements / design / implementation /
environment) based on where your chain of "whys" actually bottomed out —
not based on where the duplicate row was *first noticed*.

## Quiz

**1. A ticket is closed with the fix "added a null check before the
duplicate-detection logic ran." Is this a corrective action, a preventive
action, or both? Justify your answer.**

*Answer:* This is a corrective action only — it fixes the specific
instance (the crash/duplication this null value caused) but says nothing
about why a null value reached that logic in the first place, or whether
other code paths could produce the same condition. A preventive action
would address the upstream cause of the null value (e.g., a validation
gap earlier in the pipeline) so the same class of defect can't recur
through a different code path.

**2. Why does the 5 Whys technique risk stopping too early at "a
developer made a mistake," and what makes a stopping point a genuine
root cause instead?**

*Answer:* "A developer made a mistake" is almost always true of any
defect and explains nothing reusable — it doesn't say why the system
allowed that mistake to reach production undetected. A genuine root cause
identifies a specific, actionable gap in process, design, or tooling that
a concrete preventive action could close — if the answer to "why" could
describe nearly any defect in the codebase, it hasn't gone deep enough
yet.

## Key Takeaways

- Classify a defect by where it *originated* in the lifecycle
  (requirements / design / implementation / environment) — not only by
  where it was found — because the fix and the prevention differ by
  origin.
- The 5 Whys traces a symptom to a genuine, actionable root cause; a
  fishbone diagram checks several independent contributing-factor
  categories side by side when more than one plausible cause exists.
  Stopping at "a developer made a mistake" is a common failure mode of
  the 5 Whys, not a real root cause.
- Every defect gets a corrective action; a Pareto chart of recurring root
  causes tells you which ones justify the larger investment of a
  preventive action, prioritized by actual frequency, not recency.

## References

- Ishikawa, K. (1985). *What Is Total Quality Control? The Japanese Way.*
  Prentice-Hall — origin of the fishbone (Ishikawa) diagram referenced
  above.
- Ohno, T. — the Toyota Production System's "5 Whys" technique, widely
  documented as a root-cause-analysis method adapted here to a software
  defect context.
- Juran, J.M. — the Pareto principle's application to quality
  management, referenced for the frequency-prioritization argument above.

## Related Content

- Lesson 1 — *Introduction to Design Quality Engineering*
  (`design-quality-engineering-01`): the four-discipline framework this
  lesson's defect/root-cause discipline is part of.
- Lesson 2 — *Requirements Traceability* (`design-quality-engineering-02`):
  the traceability gap that the worked 5 Whys example above traces back
  to — the two lessons connect directly.
- The **Defect & Root Cause Analysis Dashboard** on the AI Design Quality
  Platform (`/lab/design-quality-platform`): a working rule-based
  classification and Pareto-chart tool using the categories described in
  this lesson.

## Related Competencies

System & Solution Architecture · Artificial Intelligence

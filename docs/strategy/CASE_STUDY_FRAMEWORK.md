# Case Study Framework

**Status: framework defined this round (2027 Strategic Development); no
new case studies published.** The 2027 brief asked for a case study
framework update as one of its P0 items. This document is that update —
a template and a set of rules for any future case study, including a
new "Design Quality Engineering Case Studies" topic group. It
deliberately does **not** add any new case study content to the public
`/case-studies` page, because none of this round's work (the Academy
track, the rule-based platform prototype, the architecture documents)
is a real client engagement — there is nothing yet to honestly describe
as one, and inventing one to fill out this framework would violate the
exact rule the framework itself exists to enforce.

## The non-negotiable rules (apply to every case study, old or new)

1. **Never use a real client's name, internal function/project ID,
   design documents, business data, or security architecture details
   without that client's explicit authorization.** The four existing
   case studies on `/case-studies` already follow this — they describe
   Dan's own role, responsibilities, and technologies used, never a
   client's proprietary systems or data in identifying detail.
2. **Only two kinds of material may appear in a case study:** (a)
   information already permitted for public disclosure (role, duration,
   general technology stack, general scope of responsibility — the
   existing pattern), or (b) a clearly-labeled **independent, simulated
   scenario** — fictional, illustrative, built to demonstrate a method,
   never presented as a real engagement.
3. **A simulated scenario must never be presented as a real
   professional achievement.** It must be labeled as simulated/fictional
   in its own text, not only in a separate document a reader might not
   see (the same standard already applied throughout the Academy course,
   the Architecture Library, and the Lab MVP's "Meridian Bank" examples
   this round — see each for the exact disclosure wording used).
4. **No fabricated metrics.** A simulated scenario may use illustrative
   numbers to make a trade-off concrete (as the Architecture Library
   documents do), but must label them explicitly as illustrative, never
   as a measured outcome.

## Template (11 parts) for a real, authorized case study

1. **Context** — organization type (anonymized unless authorized to
   name), industry, and timeframe.
2. **Role** — Dan's specific role and scope of responsibility.
3. **Business Problem** — what needed to be solved, in business terms.
4. **Constraints** — technical, regulatory, or organizational constraints
   that shaped the approach.
5. **Approach** — the method or architecture used, at a level of detail
   that doesn't expose proprietary implementation specifics.
6. **Technology** — general stack/tools (already the existing pattern's
   "tech" field).
7. **Collaboration** — how the work involved other teams/stakeholders
   (reflects the bridge-engineering and cross-cultural coordination
   experience already described in Experience).
8. **Outcome** — what changed, described honestly; no invented metric.
9. **Lessons Learned** — what this engagement taught, connected to a
   Core Competency where genuinely relevant.
10. **Related Academy/Architecture Content** — a link to an Academy
    lesson or Architecture Library document the engagement's pattern
    relates to, only when a real, published link exists (same "never
    link to something that doesn't exist yet" rule used throughout this
    codebase).
11. **Authorization Note** — a one-line record of what was and wasn't
    cleared for public disclosure, for Dan's own reference (not
    necessarily shown to site visitors, but kept in the source content
    file as an editorial note — following the same `CONTENT_EDITORIAL_
    NOTES.md` pattern already used for Academy content).

## Template (adapted, same 11 parts) for a simulated scenario

Identical structure, with two differences: part 1 ("Context") must open
with an explicit fictional-scenario disclosure (matching the "All
institutions... are fictional, for illustration only" wording already
used throughout the Academy course, Architecture Library, and Lab MVP
this round), and part 11 ("Authorization Note") is replaced with a
**Fictional Scenario Note** confirming no real client, employer, or
confidential system is described.

## New topic group: Design Quality Engineering Case Studies

A future case study under this group would describe a real engagement
applying requirements quality, design consistency, traceability, or
defect/root-cause analysis — using the template above. None exists yet.
When one does, it should also link to the relevant Academy lesson(s) and
Architecture Library document(s) this round produced (`design-quality-
engineering-01/02/03`, `ARCH-001`, `ARCH-003`), per template part 10.

## What this round did NOT do, and why

- Did not add a "status" field (real vs. simulated) to the `CaseStudy`
  type in `src/types/content.ts`. The four existing case studies are all
  real, authorized professional experience, so no ambiguity exists yet
  to resolve with a new field — adding one now with no simulated entry to
  apply it to would be speculative schema churn. When a first simulated
  scenario is actually written, add the field then, alongside that
  content, so the type change and its first real use land together.
- Did not publish any new case study. See the framework's own rule 3
  above for why.

---
id: "ai-solution-architecture-01"
courseSlug: "ai-solution-architecture"
lessonNumber: 1
slug: "ai-solution-architecture-fundamentals"
title: "AI Solution Architecture Fundamentals"
summary: "Why a model is not a solution — the layers and cross-cutting concerns (security, governance, observability) that turn a capable model into something a bank can actually run, and where human review fits as a risk-based decision, not a blanket rule."
difficulty: "intermediate"
estimatedMinutes: 22
learningObjectives:
  - "Explain the difference between an AI model and a complete AI solution, and name the building blocks that close that gap"
  - "Describe why security, governance, and observability are cross-cutting concerns rather than a single layer in the stack"
  - "Explain how risk classification — not a blanket rule — determines whether a given AI output needs human review before it reaches a decision"
status: "published"
locale: "en"
translationsAvailable: ["en"]
publishedDate: "2026-12-16"
relatedCompetencies: ["Artificial Intelligence", "System & Solution Architecture"]
relatedLessonIds: ["ai-solution-architecture-02", "ai-solution-architecture-03"]
relatedProjects: []
relatedMasterclassId: "ai-solution-architecture-001"
---

*All institutions, products, and figures in this lesson — including
Meridian Bank and the Meridian Planning Assistant — are fictional, for
illustration only. Any number given (time savings, adoption, etc.) is
explicitly illustrative, not a measured result.*

## Business Problem

A capable model is easy to get excited about and hard to ship. A team
builds a demo that answers questions well, shows it to stakeholders, and
then stalls — not because the model got worse, but because nobody
designed the system *around* the model: who is allowed to see its output,
what happens when it's wrong, how an auditor would reconstruct what it did
six months later, and who is accountable if it causes harm. None of that
is a model problem. It's an architecture problem.

This lesson's measurable goal is narrow and honest: by the end, you should
be able to look at any "we added AI to X" proposal and name, specifically,
which architectural pieces are missing before it could run in a regulated
environment — not with a vague "needs more testing," but with concrete
gaps (no human-review gate, no audit trail, no fallback for a timeout, no
separation between what the model *says* and what the system is *allowed
to do*). That's a more useful skill than being able to describe the model
itself.

## Feynman Explanation

Think of a production AI system like a restaurant kitchen, not a single
chef. A chef who can cook brilliantly (the model) still needs someone
taking orders accurately (the application layer), a pantry stocked with
the right ingredients (the data layer), a line between stations so food
moves in the right order (orchestration), and a manager tasting dishes
before they go out and watching for complaints (observability and human
review). A brilliant chef working alone in a kitchen with no system around
them still produces an inconsistent, unsafe restaurant. The chef is
necessary. The chef is not the restaurant.

## Core Concept: a model is not a solution

An **AI model** is a function: input in, output out. An **AI solution** is
everything a business needs wrapped around that function before its output
can be trusted, acted on, or shown to a customer. Six building blocks
typically make up that wrapper:

1. **Application interfaces** — how a human or another system actually
   interacts with the solution (a chat UI, an internal dashboard, an API
   endpoint).
2. **Orchestration** — the logic deciding what to ask the model, in what
   order, and what to do with the answer.
3. **AI models** — the model call itself (hosted, self-managed, or a
   third-party API), plus what wraps a single call: retries, timeouts,
   version pinning.
4. **Knowledge** — the information the system reasons over: a document
   index, a feature store, or an existing database the system reads from.
5. **Business tools and APIs** — the existing systems the solution actually
   *does* things through (a core banking API, a CRM, a calculation engine)
   — never the model itself acting directly on a production system.
6. **Cross-cutting concerns** — security, governance, and observability.
   These are not block #7 sitting at the top of a diagram; they apply
   *inside* every one of the five blocks above. Access control constrains
   who can query the knowledge layer. Governance decides which outputs
   need a human. Observability instruments every layer, not just the
   model call.

A production system is usually easier to reason about once you group
those six blocks into five cooperating **layers** — data, inference,
orchestration, application, and observability — each with a distinct job.
That's one useful decomposition, **not a universal mandatory
architecture that every AI system must implement identically**: a simple
internal tool might collapse orchestration into the application layer, a
system with no retrieval step has no meaningful data layer at all, and —
worth stating plainly, since it's a common misreading of diagrams like
this one — **not every AI system needs a dedicated retrieval store** (a
vector database or document index). A system that only reasons over
numbers already in a transaction record, for example, may have no
retrieval component at all. Use the layers that earn their place for the
system you're actually building, and skip the ones that don't.

## Technical Architecture

1. **Data / knowledge layer** — where the information the system reasons
   over lives: a feature store, a document index, a vector store, or
   simply an existing database the system reads from. This layer's job is
   freshness and correctness, not intelligence.
2. **Inference / AI model layer** — the model itself and whatever wraps a
   single call to it: retries, timeouts, model-version pinning.
3. **Orchestration layer** — the logic that decides *what* to ask the
   model, *in what order*, and *what to do with the answer*: prompt
   assembly, multi-step chains, routing between a cheap model and an
   expensive one depending on query complexity.
4. **Application layer** — the actual product surface (an API endpoint, a
   chat UI, an internal tool) plus the business logic deciding what the
   system is and isn't allowed to do on its own, and the integrations into
   business tools and APIs that execute real actions.
5. **Observability layer** — logging, evaluation, and monitoring: the only
   way anyone finds out the system started behaving differently after a
   model or prompt change.

Security and governance are not a sixth layer added on top — they are
enforced *inside* each of the five above: access control in the data
layer, model-version tracking in the inference layer, input/output
validation in the orchestration and application layers, and audit logging
as part of what observability actually captures.

## Component Breakdown

- **API gateway** — authentication, authorization, rate limiting; the
  entry point every request passes through.
- **Orchestrator** — assembles context, calls the model, interprets the
  result, decides the next step.
- **Model adapter** — the thin, swappable layer that calls a specific
  model provider, so the orchestrator never depends on one vendor's API
  shape directly.
- **Knowledge store** — whatever the data layer actually is for this
  system (document index, feature store, database).
- **Business tool connectors** — the integrations that let the solution
  read from or act on real systems, each scoped to the minimum it needs.
- **Human review queue** — where outputs requiring approval land before
  they take effect.
- **Audit/observability pipeline** — captures what happened at each stage,
  separately from ordinary application debug logs (see ARC-001 §12 for why
  these are different things).

## Processing Flow

Request arrives at the application layer → orchestration assembles
context from the knowledge layer (a read-only lookup, not a business
action) → the model is called through the model adapter → the
orchestrator interprets the response as a **model proposal**, which is
one of two kinds. An **informational or read-only** proposal (an
explanation, a summary of already-visible data) still passes through
output validation — schema/content checks that apply regardless of
risk category — before it returns as the response. A proposal for a
**consequential action** (anything beyond reading data the user is
already authorized to see — a transfer, an account change) never reaches
a business tool directly: it goes through policy and authorization
checks, then risk classification, then — if the classification requires
it — a human-approval step. Only an authorized, (where required)
approved proposal reaches **audit intent recording** — the proposed
action and its authorization/approval decision written durably to the
audit store — and only after that write succeeds does it reach tool
execution; execution's actual outcome (succeeded, failed, or uncertain)
is then recorded as a separate, later audit event, not an edit to the
first one. Either way, review and authorization cannot be shortcut: see
"Security and Governance" below for the full chain, and ARC-001 §13 for
the formal version (including reconciliation and idempotency).

## Architecture Diagram

```
Client → API Gateway (auth) → Orchestration Layer ──► Knowledge / Data
                                     │                   Layer (read-only
                                     ▼                    lookup — this is
                               AI Model Layer               retrieval, NOT
                                     │                       a business
                                     ▼                        action)
                              Model Proposal
                                     │
                 ┌───────────────────┴────────────────────────┐
                 ▼                                              ▼
       Informational / read-only                    Proposes a consequential
       (e.g. an explanation)                         action (transfer, account
                 │                                   change — NOT executed yet)
                 ▼                                              │
       Output Validation (schema/content                        ▼
       checks — applies here too, not                Policy and Authorization
       only to consequential actions)                  Checks (identity, permissions,
                 │                                    resource ownership, policy —
                 ▼                                    independent of the model)
       Response to Client                                        │
                                                                   ▼
                                                           Risk Classification
                                                                   │
                                                                   ▼
                                                       Requires human approval?
                                                        │                    │
                                                       No                   Yes
                                                        │                    ▼
                                                        │          Human Review Queue
                                                        │             │    │     │
                                                        │        Approved │  Unavailable
                                                        │             │ Rejected  │
                                                        │             │   │       ▼
                                                        │             │   ▼   FAIL CLOSED
                                                        │             │  Refused   (no
                                                        │             │  response  execution)
                                                        ▼             ▼
                                                  Audit Intent Recorded (proposed
                                                  action + authorization/approval
                                                  decision written durably — the
                                                  ONLY gate into execution; see
                                                  ARC-001 §13)
                                                        │
                                                        ▼
                                              Tool Execution (business tools &
                                              APIs — carries an idempotency key
                                              for safe retry; the ONLY path
                                              that can reach them; never
                                              invoked directly from the
                                              model's output)
                                                        │
                                                        ▼
                                              Execution Outcome Recorded (a
                                              separate, appended audit event —
                                              succeeded / failed / uncertain;
                                              an uncertain outcome enters
                                              reconciliation rather than being
                                              guessed at — see ARC-001 §13)
                                                        │
                                                        ▼
                                              Response to Client

   (Cross-cutting: security, governance, observability apply inside
    every step above — not a separate box bolted on top.)
```

## Banking / FinTech Use Case

**Fictional example — Meridian Planning Assistant.** Meridian Bank (a
fictional institution used for illustration only) gives financial
advisors an internal assistant: an advisor asks "what would a 2%
additional monthly contribution do to this client's retirement
timeline?" and gets a clear explanation back.

The architecture deliberately separates two things that are easy to
conflate: **the arithmetic and the explanation.**

- A **deterministic calculation engine** — ordinary, tested code, not a
  model — computes the actual retirement-timeline numbers from the
  client's real account data (via a business-tool connector into
  Meridian's existing systems). This code is unit-tested and produces the
  same answer every time for the same inputs.
- The **AI model layer** is given the calculation engine's output and
  asked only to explain it in plain language for the advisor to relay to
  the client — never to compute the numbers itself.

This isn't a stylistic choice. A language model can be a fluent explainer
and still be a statistically unreliable calculator; routing financial math
through a model invites exactly the kind of error that's hardest to catch
because the wrong answer still *sounds* confident. Illustrative success
criteria for a system shaped this way: every number shown to the client
traces to the deterministic engine (not the model), and every AI-generated
sentence is an explanation of an already-computed result, never the
source of one. (These are architectural goals stated for illustration —
not measured outcomes from a deployed system.)

## Design Decisions and Trade-offs

- **Cross-cutting concerns over a single "observability box"** — harder to
  draw as one clean layer, but avoids the common mistake of treating
  security/governance as something bolted on after the "real" architecture
  is done.
- **Deterministic engine for numbers, model for explanation** — costs
  engineering effort to build and maintain a real calculation service
  instead of just prompting a model to "do the math," but removes an
  entire class of silent numerical error from the system.
- **Risk-classified review rather than a single human-in-the-loop rule for
  everything** — adds a classification step, but avoids the opposite
  failure mode of a review queue so broad that reviewers rubber-stamp
  routine informational output without really checking it.

## Security and Governance

A human-in-the-loop (HITL) gate is a concrete fork in the application
layer's control flow: does an output go straight out, or land in a review
queue first? **This is not automatic for every informational response.**
Whether review is required depends on the use case, its risk, and any
applicable legal or regulatory obligations — not a blanket "AI touched
this, so a human must check it" rule, which would make review so routine
it stops catching anything.

For anything beyond a read-only, informational response, the control
flow is a specific chain, not a single yes/no check: **Model Proposal →
Policy and Authorization Checks → Risk Classification → Required Human
Approval → Audit Intent Recorded → Tool Execution → Execution Outcome
Recorded.** Each stage can end the chain early — an unauthorized proposal
is refused before risk classification even runs; a rejected or unapproved
consequential action never reaches tool execution; and if the
human-review queue itself is unavailable, the system fails closed (no
execution), rather than treating "no reviewer available" as equivalent to
"approved." There is no path from "proposed" to "executed" that skips
authorization or, where required, human approval — audit intent recording
sits between approval and execution specifically so that what was
authorized is durably on record before anything happens, not only
afterward. See the Architecture Diagram above for the full branching,
including these fallback paths.

Recording that an action is authorized and recording what actually
happened when it ran are kept as two separate events, not one record
edited in place (ARC-001 §13) — the first makes "what was approved"
answerable even if execution never completes; the second captures the
real outcome, including "uncertain" as its own state (e.g. a timed-out
execution call) rather than being guessed at and forced into
success/failure. An uncertain outcome is resolved later by a
reconciliation process, not by assuming the best case. Execution calls
also carry an idempotency key, so that resolving an uncertain outcome
with a retry can't itself cause the same action to run twice.

A useful way to think about it, illustrative rather than a fixed standard:

| Illustrative category | Example | Typical review need |
|---|---|---|
| Informational | Explaining a fee already shown on a statement | Usually none — low consequence, easily verified by the reader |
| Assistive | Drafting a summary a human will read and act on themselves | Depends on context — the human reading it *is* a form of review |
| Consequential | Anything feeding directly into an approval, transfer, or account change | Review (or an equivalent control) is generally warranted |

The actual categories, thresholds, and obligations for a real system
depend on the institution's own risk framework and applicable
regulation — this table illustrates the *shape* of the reasoning, not a
ruleset to apply as-is. What matters architecturally is that the decision
is made deliberately, in code, rather than left as an unstated assumption.

## Practical Example / Exercise

Take the Meridian Planning Assistant diagram above. Sketch where you'd add
a **response cache** for repeated, identical queries. Then classify these
three outputs into the illustrative risk table above, and justify each
placement in one sentence: (1) "Here's what a Roth IRA is"; (2) "Based on
your current contributions, your projected balance at 65 is $X"; (3)
"I've updated your contribution percentage to 8%." There's no single
correct answer for every institution — the point is practicing the
reasoning, not memorizing a fixed mapping.

## Quiz

**1. Why is "the human reviews the AI's output" better expressed as an
architectural control-flow decision than as an instruction inside the
model's prompt?**

*Answer:* A prompt instruction is a strong influence on a probabilistic
model, not a guarantee — the model can be wrong, inconsistent, or
(in an adversarial case) manipulated into ignoring it. A control-flow
decision enforced in ordinary code — does this response's path include a
review step, yes or no — doesn't depend on the model behaving as asked;
it's true regardless of what the model outputs.

**2. Give one concrete reason a system should separate a deterministic
calculation engine from the model that explains its results, rather than
asking the model to compute the numbers directly.**

*Answer:* A model's numerical output isn't guaranteed to be correct or
reproducible, and a wrong number from a model can sound exactly as
confident as a right one — making the error harder to catch than an
obviously-broken calculator. A deterministic engine is testable (same
input, same output, verifiable against known cases) in a way a model's
arithmetic is not.

## Key Takeaways

- An AI model is a function; an AI solution is the application interfaces,
  orchestration, models, knowledge, business tools/APIs, and cross-cutting
  security/governance/observability built around it.
- The five-layer decomposition (data, inference, orchestration,
  application, observability) is one useful way to organize those pieces
  — not a mandatory template every system must follow exactly.
- Human review requirements follow from risk classification, not a
  blanket rule — and a deterministic calculation engine, not the model
  itself, should own anything that must be numerically exact.

## References

- Lewis, P. et al. (2020). *Retrieval-Augmented Generation for
  Knowledge-Intensive NLP Tasks.* NeurIPS 2020. [arXiv:2005.11401](https://arxiv.org/abs/2005.11401)
  — background for the knowledge/retrieval layer referenced here and
  covered in full in Lesson 2.
- NIST (2023). *AI Risk Management Framework (AI RMF 1.0)*, NIST AI
  100-1. [nist.gov/itl/ai-risk-management-framework](https://www.nist.gov/itl/ai-risk-management-framework)
  — a general framework for reasoning about AI risk categories and
  governance; referenced for the risk-classification framing above, not
  as a claim of compliance with it.
- OWASP GenAI Security Project — *OWASP Top 10 for LLM Applications*.
  [owasp.org/www-project-top-10-for-large-language-model-applications](https://owasp.org/www-project-top-10-for-large-language-model-applications/)
  — general background on LLM application security concerns, expanded on
  in Lesson 3.

## Related Content

- Lesson 2 — *RAG Architecture* (`ai-solution-architecture-02`):
  expands the knowledge/data layer introduced here.
- Lesson 3 — *LLM Application Architecture* (`ai-solution-architecture-03`):
  expands the application layer's guardrails, authorization, and
  failure handling introduced here.
- Reference Architecture ARC-001 *Financial AI Solution Architecture*
  (`src/content/architecture/`, draft, not public): the formal reference
  version of the pattern in this lesson.

## Related Competencies

Artificial Intelligence · System & Solution Architecture

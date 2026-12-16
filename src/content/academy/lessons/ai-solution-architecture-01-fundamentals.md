---
id: "ai-solution-architecture-01"
courseSlug: "ai-solution-architecture"
lessonNumber: 1
slug: "ai-solution-architecture-fundamentals"
title: "AI Solution Architecture Fundamentals"
summary: "The layered architecture every production AI system shares — data, inference, orchestration, application, and observability — and the decisions that separate a demo from something a bank can actually run."
difficulty: "intermediate"
estimatedMinutes: 16
learningObjectives:
  - "Name the five layers a production AI system's architecture typically separates, and what each one is responsible for"
  - "Explain why a human-in-the-loop gate is an architectural decision, not just a policy choice"
  - "Identify where latency, cost, and auditability trade-offs show up when designing an AI-powered system"
status: "draft"
locale: "en"
translationsAvailable: ["en"]
relatedCompetencies: ["Artificial Intelligence", "System & Solution Architecture"]
relatedProjects: []
---

> **Editorial note (visible only in this draft, not shown to site visitors):**
> This is one of three initial Masterclass-aligned lesson packages drafted
> for Phase 2 (brief §9: AI Solution Architecture Masterclasses 001–003).
> Its `status` is `draft`, so it is excluded from every public listing,
> course page, sitemap entry, and direct route (§3 of the Authoring
> Guide) until reviewed and approved. It intentionally has no
> `relatedMasterclassId` or `youtubeVideoId` — the corresponding
> masterclass video has not yet been recorded/verified, and fabricating
> either would violate the "never invent a video ID" rule (Authoring
> Guide §4). All examples below use a fictional institution ("Meridian
> Bank") — no real client, employer, or confidential information is
> referenced.

## Feynman Explanation

Think of a production AI system like a restaurant kitchen, not a single
chef. A chef who can cook brilliantly (the model) still needs someone
taking orders accurately (the application layer), a pantry stocked with
the right ingredients (the data layer), a line between stations so food
moves in the right order (orchestration), and a manager tasting dishes
before they go out and watching for complaints (observability and
human review). A brilliant chef working alone in a kitchen with no
system around them still produces an inconsistent, unsafe restaurant.
Most "AI projects" that stall after an impressive demo stalled because
they only built the chef — not the kitchen.

## Technical Explanation

A production AI system's architecture is usually easier to reason about
once you separate it into five layers, each with a distinct job:

1. **Data layer** — where the information the system reasons over
   actually lives: a feature store, a document index, a vector store, or
   simply an existing database the system reads from. This layer's job is
   freshness and correctness, not intelligence.
2. **Inference/model layer** — the model itself (hosted, self-managed, or
   a third-party API) and whatever wraps a single call to it: retries,
   timeouts, model-version pinning.
3. **Orchestration layer** — the logic that decides *what* to ask the
   model, *in what order*, and *what to do with the answer*: prompt
   assembly, multi-step chains, routing between a cheap model and an
   expensive one depending on query complexity.
4. **Application layer** — the actual product surface: an API endpoint, a
   chat UI, an internal tool — plus the business logic that decides what
   the system is and isn't allowed to do on its own.
5. **Observability layer** — logging, evaluation, and monitoring: not a
   nice-to-have bolted on later, but the only way anyone finds out the
   system started behaving differently after a model or prompt change.

Two architectural decisions tend to matter more than any specific
technology choice:

- **Where does a human-in-the-loop (HITL) gate sit?** This is not a
  policy memo — it's a concrete fork in the application layer's control
  flow: does the system's output go straight to the end user, or does it
  land in a review queue first? For anything with financial or legal
  consequence, that fork should be a deliberate, visible part of the
  architecture diagram, not an assumption left implicit.
- **What's the fallback when the model layer fails or is unsure?** A
  model API can time out, return a low-confidence or malformed answer, or
  simply be wrong. A system with no defined fallback silently ships
  whatever comes back. A well-architected one has an explicit path: retry
  once, fall back to a simpler deterministic rule, or route to a human —
  chosen for that specific failure, not generically "try again."

## Architecture Diagram

A minimal reference shape most of these systems converge on:

```
Client
  │
  ▼
API Gateway (auth, rate limiting)
  │
  ▼
Orchestration Layer ──► Data Layer (vector store / feature store / DB)
  │                            ▲
  ▼                            │
Inference Layer (model call) ──┘
  │
  ▼
Application Logic ──► Human-in-the-loop review (for high-stakes actions)
  │                            │
  ▼                            ▼
Response to Client      Approved action taken

     (Observability layer taps every stage above: requests,
      model outputs, latency, and human-review decisions are
      all logged for monitoring and evaluation.)
```

## Banking / FinTech Use Case

**Fictional example.** Meridian Bank — a fictional institution used for
illustration only — wants to help loan officers review applications
faster. Instead of an AI that approves or denies loans directly, the
architecture puts the model in an *assistive* role: the inference layer
summarizes an applicant's financial history from Meridian's existing case
file (data layer), the orchestration layer formats that summary with
clear citations back to the source documents, and the application layer
presents it to the loan officer as a draft summary to review — never as a
decision. The actual approve/deny action stays entirely with the human
loan officer; the architecture enforces this by simply never giving the
model layer a code path that can trigger an approval. That's a human-in-
the-loop gate expressed as an architectural constraint, not a prompt
instruction asking the model to "always let a human decide."

## Terminology

- **Inference** — the act of running input through a trained model to get
  an output; "calling the model."
- **Orchestration layer** — the logic that sequences model calls, assembles
  prompts, and routes between different models or tools.
- **Human-in-the-loop (HITL)** — a design where a human reviews or approves
  an AI-generated output before it takes effect.
- **Observability** — the combination of logging, metrics, and evaluation
  that lets a team see how the system is actually behaving in production.
- **Model drift** — when a model's real-world performance degrades over
  time as the data it sees diverges from what it was built/tuned against.

## Practical Example / Exercise

Sketch (on paper or in a text file — no need to submit anything) where in
the diagram above you'd add a **response cache** for repeated, identical
queries, and separately, what the system should do if the inference layer
times out for a request that's part of a longer multi-step orchestration
chain. There's no single right answer — the point is noticing that both
are architecture decisions, not model-tuning problems.

## Quiz

1. Why is "the human reviews the AI's output" better expressed as an
   architectural control-flow decision than as an instruction inside the
   model's prompt?
2. Name one consequence of having no defined fallback behavior when the
   inference layer returns a low-confidence or malformed response.

## Key Takeaways

- A production AI system is five cooperating layers (data, inference,
  orchestration, application, observability) — not just a model.
- Human-in-the-loop review and failure fallbacks are architectural
  decisions, enforced in code, not policies left to the model to honor.
- Observability isn't optional tooling added later — without it, nobody
  can tell when the system's real-world behavior has changed.

## References

No external sources cited — this lesson describes general, widely-used
software and AI-architecture practice rather than summarizing any single
proprietary source.

## Related Competencies

Artificial Intelligence · System & Solution Architecture

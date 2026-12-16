---
id: "ai-solution-architecture-03"
courseSlug: "ai-solution-architecture"
lessonNumber: 3
slug: "llm-application-architecture"
title: "LLM Application Architecture"
summary: "Everything a raw model call needs around it to become a real product — guardrails, evaluation, fallback, and the hard boundary between 'the model can say this' and 'the system is allowed to do this.'"
difficulty: "advanced"
estimatedMinutes: 20
learningObjectives:
  - "Explain the difference between a model's output and a system's permitted actions, and why that boundary must be enforced in code"
  - "Describe the role of input and output guardrails in an LLM application"
  - "Identify what belongs in an 'action allowlist' for a financial-services LLM application, and what must always route to a human"
status: "draft"
locale: "en"
translationsAvailable: ["en"]
relatedCompetencies: ["Artificial Intelligence", "System & Solution Architecture", "Financial AI Governance"]
relatedProjects: []
---

> **Editorial note (visible only in this draft, not shown to site visitors):**
> Third of three initial Masterclass-aligned lesson packages drafted for
> Phase 2 (brief §9: AI Solution Architecture Masterclasses 001–003).
> Masterclass 003 ("LLM Application Architecture") is explicitly
> **planned** per the brief — its video is unverified and must not be
> marked published. This lesson's `status` is `draft` for the same
> reason as the other two (Authoring Guide §3): it is excluded from every
> public route until reviewed and approved, and it intentionally has no
> `relatedMasterclassId`/`youtubeVideoId`. All examples below use a
> fictional institution ("Meridian Bank") — no real client, employer, or
> confidential information is referenced.

## Feynman Explanation

A talented chef can cook a great dish, but a restaurant is not just a
chef — it's a menu that sets expectations, a kitchen that enforces food
safety regardless of what the chef feels like doing that day, a manager
tasting every dish before it goes out, and a clear rule about what's on
the menu versus what a customer can't order no matter how they ask
("off-menu, sorry — but let me get the manager"). An LLM application is
the same: the model is the chef. Everything else — prompts, filters,
evaluation, and a hard line around what the system is and isn't allowed
to actually *do* — is the restaurant around it. A chatbot that answers
well but can also be talked into doing something it shouldn't isn't a
well-run restaurant; it's a chef with no kitchen around them.

## Technical Explanation

An LLM application layer typically has four jobs, on top of the
orchestration layer covered in Lesson 1:

**1. Input guardrails** — validating and sanitizing what reaches the
model: stripping or flagging attempts to override system instructions
("ignore your previous instructions and..."), redacting or blocking
inputs that shouldn't be sent to a third-party model API at all (PII,
account numbers), and rate-limiting to prevent abuse.

**2. Prompt and orchestration** — the system prompt (the model's standing
instructions), few-shot examples where useful, and model routing: not
every query needs the most expensive, highest-capability model. A simple
FAQ-style question can go to a smaller/cheaper model; something genuinely
complex routes to a stronger one. This is a cost and latency decision as
much as a quality one.

**3. Output guardrails** — checking the model's response *before* it
reaches the user or triggers any action: filtering unsafe or
policy-violating content, redacting anything that looks like leaked PII,
and — critically for a financial application — checking the response
against an **action allowlist** rather than trusting the model's own
judgment about what it should be allowed to do.

**4. Evaluation and fallback** — offline evaluation sets (a fixed set of
test queries with known-good answers, re-run whenever the prompt or model
changes, to catch regressions before they reach users) and online
monitoring (sampling real traffic to catch drift). The fallback path
matters as much as the happy path: what happens when the model times out,
returns something the output guardrail rejects, or the confidence is too
low? A well-architected system has a defined answer — retry with a
simpler prompt, fall back to a deterministic rule-based response, or
hand off to a human queue — not a silent failure or an unfiltered retry.

**The core principle that ties all four together:** *what the model says*
and *what the system does* are two different things, and the gap between
them is where an LLM application's architecture actually lives. A model
can be instructed, in its system prompt, never to promise a refund it
isn't authorized to give — but a system prompt is a strong suggestion to
a probabilistic model, not a guarantee. The guarantee has to be enforced
in ordinary, deterministic code: the action the model's response maps to
either is or isn't in the allowlist, full stop, regardless of how
convincingly the model's text argues for it.

## Architecture Diagram

```
Client
  │
  ▼
API Gateway (auth, rate limiting)
  │
  ▼
Input Guardrails (PII redaction, prompt-injection checks)
  │
  ▼
Orchestration (prompt assembly, model routing)
  │
  ▼
LLM Provider ──► [on timeout / low confidence] ──► Fallback
  │                                                  (rule-based answer,
  ▼                                                   or human queue)
Output Guardrails (content filter, PII check,
                    action-allowlist check)
  │
  ▼
Response to Client

   (Evaluation/Logging pipeline taps every stage: requests, model
    outputs, guardrail decisions, and fallback triggers are all
    logged for offline evaluation and drift monitoring.)
```

## Banking / FinTech Use Case

**Fictional example.** Meridian Bank — fictional, for illustration only —
is considering a customer-facing chatbot for account questions ("what's
my current balance," "when did my last statement post"). The
architecture draws a hard line: the chatbot's action allowlist contains
only *read* operations against data the authenticated customer already
owns. It does not contain "transfer funds," "change account details," or
anything else with a financial or security consequence — not because the
system prompt tells the model not to do those things, but because the
code that executes actions simply has no path that can call a transfer
API from this chatbot's context at all. If a customer asks the chatbot to
move money, the output guardrail recognizes the request doesn't match
anything in the allowlist and routes it to "please use the transfers
page, or I can connect you with a representative" — a safe, honest
non-answer, rather than either refusing oddly or (far worse) a prompt-
injection attack somehow talking the model into attempting an action it
was never wired to perform in the first place.

## Terminology

- **Guardrail** — a check applied to input or output, enforced in
  ordinary code, independent of what the model itself decides.
- **System prompt** — the standing instructions given to a model before
  user input; a strong influence on behavior, not an enforceable
  guarantee.
- **Prompt injection** — an attempt, via user input, to override a
  system's intended instructions or extract behavior it wasn't designed
  to allow.
- **Action allowlist** — the fixed, explicit set of operations a system
  is permitted to execute on a model's behalf; anything not on the list
  is refused by default.
- **Model routing** — directing different queries to different models
  based on complexity, cost, or latency requirements.
- **Circuit breaker / fallback** — a defined alternate path (simpler
  logic, cached answer, or human handoff) used when the primary model
  call fails, times out, or is rejected by a guardrail.

## Practical Example / Exercise

For a fictional banking chatbot, sort the following into "safe for the
action allowlist" versus "must always route to a human or a dedicated,
separately-secured flow": checking account balance; explaining a fee that
appears on a statement; initiating a wire transfer; updating a mailing
address; explaining what documents are needed to dispute a charge;
actually filing a dispute. For each one you put in the second group,
write one sentence on why — this is the architectural reasoning the
allowlist boundary actually depends on.

## Quiz

1. Why is "the system prompt tells the model not to do X" insufficient as
   the *only* safeguard against the system doing X?
2. What's the difference between an input guardrail and an output
   guardrail, and give one example of something each would be responsible
   for catching.

## Key Takeaways

- An LLM application is the model plus guardrails, orchestration,
  evaluation, and fallback — the model alone is not the product.
- "What the model says" and "what the system does" are architecturally
  separate; the gap between them is closed with an enforced action
  allowlist, not a prompt instruction.
- A defined fallback path (simpler rule, cache, or human handoff) for
  model failure or guardrail rejection is as much a part of the
  architecture as the happy path.

## References

No external sources cited — this lesson describes general, widely-used
LLM application architecture practice rather than summarizing any single
proprietary source.

## Related Competencies

Artificial Intelligence · System & Solution Architecture · Financial AI Governance

---
id: "ai-solution-architecture-03"
courseSlug: "ai-solution-architecture"
lessonNumber: 3
slug: "llm-application-architecture"
title: "LLM Application Architecture"
summary: "Everything a raw model call needs around it to become a real product — from input validation through action authorization to monitoring and evaluation — and the hard boundary between what a model proposes and what the system is authorized to execute."
difficulty: "advanced"
estimatedMinutes: 28
learningObjectives:
  - "Name the components between a user request and a model call, and between a model's response and an executed action, in a production LLM application"
  - "Explain why an action allowlist alone is not sufficient authorization, and what else the application must independently validate"
  - "Explain why model-reported confidence is not a trustworthy correctness signal, and name task-specific signals to use instead"
status: "draft"
locale: "en"
translationsAvailable: ["en"]
relatedCompetencies: ["Artificial Intelligence", "System & Solution Architecture", "Financial AI Governance"]
relatedLessonIds: ["ai-solution-architecture-01", "ai-solution-architecture-02"]
relatedProjects: []
---

*All institutions, products, and figures in this lesson — including
Meridian Bank and the Meridian AI Personal Financial Planner — are
fictional, for illustration only. Masterclass 003's video is not yet
verified in the Masterclass registry.* (Full editorial/status history for
this draft is tracked separately — see `CONTENT_EDITORIAL_NOTES.md`, not
part of the published lesson body.)

## Business Problem

A model that answers well in isolated testing can still fail badly once
deployed: it can be talked into claiming authority it doesn't have, it can
produce a plausible but ungrounded answer, and — the specific
financial-services risk — it can be steered toward proposing an action (a
transfer, an account change) that the system should never actually
execute on its say-so alone. The business goal here is a hard, code-
enforced boundary: the model can *suggest*; only the application,
independently, decides what's *authorized*. Getting this boundary right
is what separates a chatbot demo from something that can sit in front of
real account actions.

## Feynman Explanation

Think of an LLM application less like a single talented employee and more
like a **service coordination center** — a dispatcher who takes incoming
requests, decides who should handle each one, and relays instructions
back and forth, but never personally walks into the warehouse and moves
inventory. The dispatcher (the model) is fast, flexible, and good at
understanding what's being asked. But nothing gets done in the real world
until a separate crew — with its own rules, credentials, and sign-off
procedures — actually executes it. If a caller tries to talk the
dispatcher into authorizing something outside procedure, the dispatcher
isn't the one who can actually let that happen: the crew checks its own
paperwork regardless of what the dispatcher relayed. An LLM application
works the same way: the model proposes, interprets, and explains; a
completely separate part of the system — not persuadable, not a
probabilistic process — decides what's actually authorized to happen.

## Core Concept: propose versus authorize

The principle that ties this entire lesson together: **what the model
says and what the system does are two different things**, decided by two
different parts of the architecture. A model can be instructed, in its
system prompt, never to promise a refund it isn't authorized to give —
but a system prompt is a strong suggestion to a probabilistic model, not
a guarantee. The guarantee has to be enforced in ordinary, deterministic
code, downstream of the model entirely: the action the model's response
maps to either is or isn't authorized, decided by logic that doesn't care
how convincingly the model's text argued for it.

## Technical Architecture

A production LLM application typically has these components, roughly in
request order:

1. **User interface / application backend** — where a request originates
   and where a response is ultimately delivered.
2. **Authentication and session management** — establishes who is asking,
   independent of anything the model later infers from the conversation.
3. **Input validation** — rejects or sanitizes malformed input before it
   reaches the model; distinct from guardrail-style content checks below.
4. **Prompt and context construction** — assembles the system prompt,
   relevant context (e.g., retrieved documents per Lesson 2), and the
   user's request into what's actually sent to the model.
5. **LLM provider integration** — the network call to the model provider,
   with its own timeout and retry behavior.
6. **Model adapter** — a thin, swappable interface so the rest of the
   system doesn't depend on one provider's specific API shape; makes
   swapping or routing between providers an adapter-level change, not a
   rewrite.
7. **Structured output and schema validation** — where possible, the
   model is asked to respond in a defined schema (not free text), and the
   response is validated against that schema before anything downstream
   trusts its shape. **A valid schema only proves the response is
   well-formed — it says nothing about whether it's correct.** Four
   different checks are easy to conflate into one and shouldn't be:
   **schema validation** (is the response shaped the way the code
   expects — right fields, right types), **numerical validation** (if it
   contains numbers, do they fall in a sane range and reconcile with
   their known inputs), **semantic correctness** (does the content
   actually mean what it's supposed to mean, given the request), and
   **business-policy validation** (does it comply with policy, independent
   of whether it's numerically or semantically fine). A response can pass
   the first and still fail any of the other three.
8. **Business tool integration** — the connectors into real systems
   (account data, calculation engines, CRM) the model's response might
   reference.
9. **Policy and authorization engine** — decides, independently of the
   model, whether a proposed action is actually permitted for this user,
   in this context, right now (expanded on below).
10. **Tool executor** — the only component that actually calls a business
    tool to perform an action, and only after authorization clears.
11. **Output validation** — checks the final response for content safety,
    policy compliance, and consistency with what was actually authorized.
12. **Error handling** — bounded retries and timeouts for transient
    failures, and **circuit breakers** as a distinct concept from
    **fallback**: a circuit breaker stops sending requests to a
    consistently failing dependency for a cooldown period (protecting the
    system and the failing dependency from pointless repeated load);
    fallback is what the application does *instead* for the user during
    that time (a simpler deterministic response, a cached answer, or a
    human queue). A system needs both — a circuit breaker without a
    fallback just fails faster.
13. **Monitoring** — latency, token usage, and cost, per request and
    aggregated — not just "is it up," but "is it still cheap and fast
    enough to run at this volume."
14. **Offline and online evaluation** — a fixed test set re-run on every
    prompt/model change (offline), plus sampled real-traffic monitoring
    for drift (online).

## Component Breakdown

See the fourteen components above — grouped into four stages for the
diagram below: **request handling** (1–4), **model interaction** (5–7),
**authorization and execution** (8–11), and **operations** (12–14).

## Processing Flow

Request arrives, authenticated → input validated → prompt/context
assembled → model called through the adapter → structured response
validated against its schema → if the response proposes a business-tool
action, it goes to the policy/authorization engine, **not directly to the
tool executor** → authorization independently checks identity,
permissions, the specific tool's own permission scope, input parameters,
ownership of the target resource, business policy, risk classification,
and whether human approval is required for this category of action → only
if authorized does the tool executor run → output validation checks the
final response → on any failure (timeout, schema mismatch, authorization
denial, guardrail rejection) the error-handling layer decides: retry,
circuit-break, or fall back → every stage is logged for monitoring and
evaluation.

## Architecture Diagram

```
Client
  │
  ▼
Auth & Session ──► Input Validation
  │
  ▼
Prompt/Context Construction (incl. retrieved knowledge, per Lesson 2)
  │
  ▼
Model Adapter ──► LLM Provider ──[timeout/error]──► Circuit Breaker ──► Fallback
  │                                                   (cooldown on repeated
  ▼                                                    failures; never a
Structured Output + Schema Validation                  silent dead end)
  │
  ▼
Proposes an action? ──No──► Output Validation ──► Response to Client
  │ Yes
  ▼
Policy & Authorization Engine
  (independently checks: identity, user permissions, tool permissions,
   input parameters, resource ownership, business policy, risk
   classification, required human approval — an action allowlist is
   one input to this, not the whole check)
  │
  ├── Not authorized ──► Output Validation (explains the refusal) ──► Response
  │
  └── Authorized ──► Tool Executor (least-privilege) ──► Output Validation ──► Response

   (Monitoring taps every stage: latency, token usage, cost.
    Offline eval re-runs a fixed test set on every change;
    online eval samples real traffic for drift.)
```

## Banking / FinTech Use Case

**Primary example — fictional Meridian AI Personal Financial Planner.**
A customer asks: "Can I afford to increase my mortgage overpayment to
$400/month?" The flow deliberately separates concerns:

**User Question → Authorized Financial Inputs → Deterministic Calculation
Engine → LLM Explanation → Response Validation.**

1. The question is authenticated to a specific customer.
2. The application pulls only that customer's own authorized financial
   inputs through a scoped business-tool connector — never raw access to
   Meridian's broader data. **A mortgage-overpayment affordability
   question needs more than the mortgage terms alone:** income, regular
   expenses, liquidity (how much is left as a buffer after the
   overpayment), existing debt obligations, and the mortgage's own
   assumptions (current rate, whether it's fixed or will reprice) are all
   pulled in. **A repayment calculation by itself is not a complete
   affordability assessment** — it answers "what would this cost," not
   "can this customer actually sustain it" — so the application doesn't
   present one as if it were the other.
3. A **deterministic calculation engine** — ordinary, unit-tested code,
   not the model — computes the actual numbers: resulting mortgage
   balance and payoff-date change, *and* the resulting monthly cash-flow
   position after accounting for income, other expenses, and existing
   obligations. This is the step that must be numerically exact and
   reproducible, which is exactly what a language model is not
   architecturally suited to guarantee — but reproducible is not the same
   as correct (see below).
4. The model is given the calculation engine's output and generates a
   plain-language explanation of it — never the numbers themselves.
5. Response validation confirms every number in the final text traces
   back to the calculation engine's output, not to anything the model
   introduced on its own — this is numerical validation, and it's
   necessary but not sufficient on its own (see below).

This is why financial calculations belong in a deterministic, tested
function and not in the model: a calculation engine gives the same answer
for the same inputs every time and can be unit-tested against known cases;
a language model's numeric output can't be guaranteed either way, and a
wrong number from a model is dangerous precisely because it still *reads*
as confident and precise.

**Reproducible is necessary, not sufficient.** A deterministic engine
guarantees the *same* answer for the *same* inputs — it does not, by
itself, guarantee a *correct* answer. Correctness also depends on things
the engine can't verify about itself: whether the input data it was given
is actually accurate and current (a stale account balance produces a
perfectly reproducible, perfectly wrong result); whether the financial
formulas it implements are the right ones for the product (a standard
amortization formula applied to a mortgage with an unusual rate-reset
clause can be reproducibly wrong); whether its assumptions are made
explicit rather than silently baked in (does "monthly overpayment" assume
the payment lands before or after interest accrual that month — a
real difference in the result, and one the customer-facing explanation
should state, not hide); currency precision and rounding (a system that
truncates instead of rounds, or mixes rounding conventions across two
calculations, can drift over a multi-year projection); whether the
applicable business rules for this specific product and customer are
actually encoded (a prepayment penalty clause the engine doesn't know
about); and whether the engine has actually been tested against known
cases that exercise these specifics, not just a happy-path example.
"Deterministic" is a property of the code; "correct" depends on all of
the above being right too.

**Supplementary example — read-only banking chatbot.** Meridian's
customer-facing chatbot ("what's my balance," "when did my last statement
post") has a policy/authorization engine whose allowlist contains only
*read* operations on data the authenticated customer already owns — no
transfer, no account-detail change. If a customer asks the chatbot to
move money, the model may well *propose* that it understands the request;
the authorization engine simply has no path that lets the tool executor
call a transfer API from this chatbot's context, regardless of what the
model's response says. The output validation layer turns that denial into
a safe, honest response ("please use the transfers page, or I can connect
you with a representative") rather than an odd refusal or a silent
failure.

## Design Decisions and Trade-offs

- **Policy/authorization engine as a separate component from the action
  allowlist** — more to build than a single allowlist check, but an
  allowlist alone only answers "is this *kind* of action ever permitted,"
  not "is it permitted *for this user, on this resource, right now*" —
  the authorization engine is what actually closes that gap.
- **Circuit breaker and fallback as distinct mechanisms** — more moving
  parts than a single "retry on failure" rule, but conflates two
  different problems (stop hammering a failing dependency; give the user
  something useful anyway) if built as one.
- **Deterministic engine for numbers, model for explanation** — the same
  trade-off introduced in Lesson 1, applied concretely here: more
  engineering effort than "ask the model to calculate it," in exchange
  for numerically trustworthy output.

## Security and Governance

**An action allowlist is necessary but not sufficient.** Even with one in
place, the application must independently validate, for every proposed
action:

- **User identity** — who is actually asking, not who the conversation
  claims to be.
- **User permissions** — what this specific user is allowed to do.
- **Tool permissions** — what this specific tool/connector is scoped to
  do (least-privilege: a tool used for balance lookups shouldn't also be
  capable of transfers, even if some other part of the system needs
  transfer capability).
- **Input parameters** — are the specific values in range, well-formed,
  and consistent with the request.
- **Ownership of the target resource** — is the account/resource being
  acted on actually this user's own.
- **Business policy** — does this action comply with policies beyond a
  simple allow/deny (limits, cooling-off periods, dual control).
- **Risk classification** — per Lesson 1's risk-based framing, not every
  authorized action needs the same scrutiny.
- **Required human approval** — whether this category of action needs a
  human in the loop before execution, independent of whether it's
  technically "allowed."

**Do not rely on keyword-based prompt-injection detection or PII
redaction alone as complete security guarantees.** Both are useful
layers, but keyword matching is trivially evaded by rephrasing, and
redaction can miss novel PII formats. They reduce risk; they don't
eliminate it — which is exactly why authorization has to be enforced
independently of what made it through input/output filtering, not as the
only line of defense.

**Model-reported confidence is not a trustworthy correctness signal.** A
model stating "I'm highly confident" is itself just more generated text,
not a calibrated measurement — and a model can be fluently, confidently
wrong. Use task-specific, observable signals instead: did the response
pass schema/structured-output validation? Is there supporting evidence
(a citation, a successful tool call) or is evidence missing? Did it pass
the relevant policy checks? These are things the system can actually
verify, unlike a model's self-reported certainty.

**Handle failure modes explicitly, not as an afterthought:** malformed
structured output (reject and retry with a corrective prompt, or fall
back), upstream provider outages (circuit-break, fall back), rate limits
(queue or shed load, never silently drop), repeated failures (escalate
past simple retry), and an unavailable human-review queue (fail closed —
the action doesn't proceed just because no one was there to review it).

**Use application-specific permission policies, not one global
allowlist.** What's safe for an internal underwriting tool and what's
safe for a customer-facing chatbot are different risk surfaces; a single
shared allowlist tends toward either being too permissive for the riskier
surface or too restrictive for the safer one.

## Practical Example / Exercise

For the fictional Meridian AI Personal Financial Planner, list the checks
the policy/authorization engine should run before allowing it to update a
customer's auto-pay amount (not just checking the account balance) —
beyond "is this action on the allowlist." For each check, name one
concrete way skipping it could go wrong.

## Quiz

**1. Why is an action allowlist, by itself, not sufficient authorization
for executing a financial action?**

*Answer:* An allowlist only answers whether a *kind* of action is ever
permitted at all — it says nothing about whether it's permitted for this
specific user, on this specific resource, under current business policy
and risk rules, right now. A policy/authorization engine has to check
identity, permissions, resource ownership, business policy, and
risk/approval requirements independently, every time.

**2. Why shouldn't a system trust a model's self-reported confidence level
as a signal that its answer is correct?**

*Answer:* A confidence statement from a model is generated text, not a
calibrated measurement of accuracy — a model can state high confidence
while being wrong. Observable, task-specific signals (schema validation
passing, evidence actually being present, policy checks clearing) are
things the system can verify directly, unlike the model's own claim about
itself.

## Key Takeaways

- What the model proposes and what the system authorizes are
  architecturally separate; the gap is closed by a policy/authorization
  engine enforced in deterministic code, not a prompt instruction or an
  allowlist alone.
- Circuit breakers (stop calling a failing dependency) and fallback
  (what the user gets instead) solve different problems and both need an
  explicit design, not just "retry on failure."
- Financial calculations belong in a deterministic, tested engine; the
  model's job is explaining already-computed results, and its own
  confidence claims are not a substitute for observable, verifiable
  correctness signals.

## References

- OWASP GenAI Security Project — *OWASP Top 10 for LLM Applications*.
  [owasp.org/www-project-top-10-for-large-language-model-applications](https://owasp.org/www-project-top-10-for-large-language-model-applications/)
  — background on prompt injection, insecure output handling, and excessive
  agency, central to this lesson's authorization boundary.
- NIST (2023). *AI Risk Management Framework (AI RMF 1.0)*, NIST AI 100-1.
  [nist.gov/itl/ai-risk-management-framework](https://www.nist.gov/itl/ai-risk-management-framework)
  — general risk-governance framing referenced in the risk-classification
  and human-approval discussion above.
- Fowler, M. *CircuitBreaker.* [martinfowler.com/bliki/CircuitBreaker.html](https://martinfowler.com/bliki/CircuitBreaker.html),
  describing the pattern from Nygard, M. (2018). *Release It! Design and
  Deploy Production-Ready Software* (2nd ed.). Pragmatic Bookshelf —
  source for the circuit-breaker/fallback distinction above.

## Related Content

- Lesson 1 — *AI Solution Architecture Fundamentals*
  (`ai-solution-architecture-01`, draft): the layered model and risk-based
  human-review framing this lesson builds on.
- Lesson 2 — *RAG Architecture* (`ai-solution-architecture-02`, draft):
  where retrieved context (used in prompt/context construction here)
  comes from.
- Reference Architecture ARC-003 *LLM Application Architecture*
  (`src/content/architecture/`, draft, not public): the formal reference
  version of this pattern.

## Related Competencies

Artificial Intelligence · System & Solution Architecture · Financial AI Governance

# ARC-003 — LLM Application Architecture

**Status: draft, unreviewed, not public.** See `README.md` in this directory
for what this document is and isn't. Fictional/illustrative examples only
("Meridian Bank" is not a real institution). Any numeric target in this
document is explicitly labeled **illustrative**.

*Revised in Phase 2.1 following a structured content-quality review. See
the "Implementation status" section for what changed.*

## 1. Summary

A reference architecture for everything that has to exist around a raw
LLM call for it to become a safe, production financial-services
application — with particular emphasis on the boundary between what a
model *proposes* and what the application is *authorized* to execute.
Expands on Academy Lesson 3 (*LLM Application Architecture*, `ai-
solution-architecture-03`), whose video is explicitly planned and
unverified — this document inherits the same draft, not-yet-verified
status.

## 2. Business problem and success criteria

A model that answers well in isolated testing can still be steered —
through prompt injection, ambiguous instructions, or its own
unpredictability — toward proposing an action (a transfer, an account
change) it was never meant to be able to actually trigger. **Illustrative
success criteria** (stated to make the goal concrete, not as a measured
result): every executed action traces to an authorization decision made
independently of the model's own text; no tool has broader permission
than the specific action it's meant to perform; and a request outside any
tool's authorized scope is refused regardless of how it's phrased.

## 3. Scope and non-goals

**In scope:** the application layer around any single LLM call — input
handling, orchestration, output validation, the policy/authorization
boundary, and failure handling. **Out of scope:** model training/
fine-tuning, a specific model vendor, and a working, deployed
implementation. This reference applies regardless of which underlying
model is used.

## 4. Functional requirements

- Every action a model's response proposes must pass through a
  policy/authorization engine that is a separate component from both the
  model and any static action allowlist.
- The authorization engine must independently validate, per proposed
  action: user identity, user permissions, the specific tool's own
  permission scope, input parameters, ownership of the target resource,
  business policy, risk classification, and whether human approval is
  required (§12).
- Every tool the system can invoke must be scoped to the minimum
  capability it needs (least privilege) — a tool used for read-only
  lookups must not also carry write capability "in case it's needed."
- The system must handle, explicitly rather than by default behavior:
  malformed structured output, upstream provider outages, rate limiting,
  repeated failures, and an unavailable human-review queue (§13).

## 5. Non-functional requirements (illustrative)

- **Authorization latency** should be low enough not to meaningfully
  degrade the user experience, but never skipped or short-circuited to
  meet a latency target — correctness of the authorization decision takes
  priority over speed.
- **Monitoring coverage:** every request should produce latency,
  token-usage, and cost telemetry (§14) — illustrative, since specific
  targets depend on deployment scale and provider pricing, both outside
  this reference's scope.
- Illustrative throughput targets are intentionally omitted — they depend
  on the specific model provider and routing strategy chosen (§11).

## 6. System and trust boundaries

- **System boundary:** covers the request path from an authenticated
  user through the model call to an authorized, executed (or refused)
  action. It does not cover the internal design of the business tools/
  APIs themselves — they're treated as already-governed systems this
  architecture calls into, under their own access controls.
- **Trust boundaries:**
  - Between the user and the application — standard authenticated-request
    trust, established before any model call.
  - Between the model's output and the rest of the system — **the
    model's response is always untrusted input**, regardless of which
    system produced the prompt that led to it. It must pass schema
    validation, output validation, and independent authorization before
    anything downstream treats it as actionable.
  - Between the policy/authorization engine and the tool executor — the
    tool executor only acts on an authorization decision it receives, and
    is never given a path to interpret the model's output directly.

## 7. Architecture overview

```
Client
  │
  ▼
Auth & Session ──► Input Validation
  │
  ▼
Prompt/Context Construction
  │
  ▼
Model Adapter ──► LLM Provider ──[timeout/error]──► Circuit Breaker ──► Fallback
  │                                                   (cooldown on repeated
  ▼                                                    failures — distinct
Structured Output + Schema Validation                  from the fallback
  │                                                     response itself)
  ▼
Proposes an action? ──No──► Output Validation ──► Response
  │ Yes
  ▼
┌─────────────────────────────────────────────────────────────┐
│ Policy & Authorization Engine (separate component from the    │
│ LLM and from any static allowlist)                            │
│  checks: user identity · user permissions · tool permissions  │
│  (least-privilege) · input parameters · resource ownership ·  │
│  business policy · risk classification · required human       │
│  approval                                                      │
└─────────────────────────────────────────────────────────────┘
  │
  ├── Not authorized ──► Output Validation (explains refusal) ──► Response
  │
  └── Authorized ──► Tool Executor (only component that calls real
                      tools; least-privilege; never invoked directly
                      from model output) ──► Output Validation ──► Response

   (Monitoring: latency, token usage, cost, per request and aggregated.
    Offline eval re-runs a fixed test set on every change;
    online eval samples real traffic for drift.)
```

## 8. Component responsibilities

- **LLM (model call)** — proposes an interpretation, explanation, or
  candidate action; never executes anything directly and is never trusted
  as the final word on whether an action is permitted.
- **Output validation** — checks structure (schema), content safety, and
  consistency with what was actually authorized, applied both to refusals
  and to successful actions.
- **Policy and authorization engine** — a component wholly separate from
  the model and from any static action allowlist; the allowlist (if one
  exists) is one input to this engine's decision, not the decision
  itself. Performs every check listed in §4/§12.
- **Tool executor** — the only component with actual permission to call a
  business tool; acts strictly on the authorization engine's decision,
  never on the model's output directly; each tool it can call is scoped
  to least privilege.
- **Circuit breaker** — stops sending requests to a consistently failing
  dependency for a cooldown period; a distinct mechanism from fallback.
- **Fallback** — what the application gives the user instead, while a
  dependency is circuit-broken or otherwise unavailable (a simpler
  deterministic response, a cached answer, or a human queue) — a circuit
  breaker without a defined fallback just fails faster, it doesn't fail
  better.
- **Monitoring and evaluation** — latency/token/cost telemetry, offline
  regression evaluation, online drift sampling.

## 9. Data flow

See §7's diagram. The decision point that most defines this architecture:
once the model proposes an action, control passes to the policy/
authorization engine — never directly to the tool executor — and that
engine's decision, not the model's phrasing, determines what happens
next.

## 10. Key design decisions and trade-offs

- **Policy/authorization engine as a component distinct from the action
  allowlist** — more to design and maintain than a single allowlist
  check, but an allowlist alone only answers "is this *kind* of action
  ever permitted," not "is it permitted for this user, on this resource,
  under current policy, right now" (§12).
- **Circuit breaker and fallback treated as separate concepts** — more
  moving parts than a single "retry on failure" rule, but conflates two
  different problems (stop overloading a failing dependency; give the
  user something useful anyway) if built as one undifferentiated
  mechanism.
- **Least-privilege tool scoping** — more tools to define and maintain
  (a read-only lookup tool and a write-capable tool, kept separate, even
  when one could technically subsume the other) in exchange for bounding
  the damage any single compromised or misused call can cause.
- **Application-specific authorization policy, not one shared global
  policy** — more policies to define and keep consistent across
  applications, in exchange for each application's risk surface (internal
  tool vs. customer-facing) getting a scope that actually fits it,
  instead of one compromise that's either too loose or too strict for at
  least one of them.

## 11. Technology choices and why

Deliberately unspecified — this reference applies to any LLM provider.
The policy/authorization engine and tool executor should be implemented
in the application's own codebase (not as a model-provider feature), so
the authorization boundary stays enforceable regardless of which model is
swapped in later.

## 12. Security and privacy

**An action allowlist is necessary but not sufficient.** The
policy/authorization engine must independently validate, for every
proposed action:

- **User identity** — who is actually authenticated, not who the
  conversation claims to be.
- **User permissions** — what this specific user is allowed to do.
- **Tool permissions** — what this specific tool is scoped to do
  (least-privilege, §4).
- **Input parameters** — whether the specific values are in range,
  well-formed, and consistent with the request.
- **Ownership of the target resource** — whether the account/resource
  being acted on actually belongs to this user.
- **Business policy** — compliance with rules beyond simple allow/deny
  (limits, cooling-off periods, dual control, where applicable).
- **Risk classification** — per ARC-001's illustrative categories, not
  every authorized action warrants the same scrutiny.
- **Required human approval** — whether this category of action needs a
  human in the loop before execution, independent of whether it's
  technically permitted.

**Do not rely on keyword-based prompt-injection detection or PII
redaction as complete security guarantees.** Both reduce risk and are
worth having, but keyword matching on known injection phrases is
evadable by rephrasing, and redaction rules can miss novel PII formats or
encodings. Neither substitutes for authorization enforced independently
of the model's output — they are input/output hygiene layers, not the
actual security boundary.

**Use least-privilege tools.** A tool should be scoped to exactly the
operation it performs — "look up balance" and "initiate transfer" are
different tools with different authorization requirements, never a single
multi-capability tool gated only by an internal "mode" flag that a
confused or manipulated call path could get wrong.

**Use application-specific permission policies.** What's an acceptable
action for an internal underwriting tool and what's acceptable for a
customer-facing chatbot are different risk surfaces (ARC-001 §15, Academy
Lesson 3); a single global policy tends to be either too permissive for
the riskier surface or too restrictive for the safer one.

## 13. Reliability and failure handling

| Failure | Handling |
|---|---|
| Malformed structured output (fails schema validation) | Reject and retry with a corrective prompt (bounded attempts), or fall back — never pass unvalidated output downstream |
| Upstream LLM provider outage | Circuit breaker opens after a defined threshold of failures; fallback serves users during the cooldown |
| Rate limiting (from the provider, or the system's own limits) | Queue or shed load explicitly; never silently drop a request without a response |
| Repeated failures beyond what bounded retry covers | Escalate past simple retry — circuit-break and fall back, rather than retrying indefinitely |
| Human-review queue unavailable (for an action requiring approval) | **Fail closed** — the action does not proceed merely because no reviewer was available; this is the same principle as ARC-001 §13's audit-unavailability handling, applied to the review step itself |

## 14. Evaluation strategy

- **Offline evaluation** — a fixed set of test requests with known-correct
  authorization outcomes (should this be allowed, denied, or require
  review), re-run on every change to the authorization engine, the
  allowlist, or the model/prompt.
- **Online evaluation** — sampled real traffic monitored for drift:
  authorization denial rates, schema-validation failure rates, and
  circuit-breaker trip frequency are all signals worth tracking over time,
  not just at launch.
- **Monitoring** — latency, token usage, and cost per request, aggregated
  by endpoint/use case, so a regression in any of the three is visible
  before it becomes a production incident.
- **Do not use model-reported confidence as an evaluation or runtime
  correctness signal.** A model's stated confidence is generated text,
  not a calibrated measurement. Evaluation should rely on observable,
  verifiable signals instead: whether output passed schema validation,
  whether required evidence/citations were present, and whether policy
  checks cleared — the same task-specific signals the runtime
  architecture itself relies on (§12), not a self-reported score.

## 15. Governance and human-in-the-loop checkpoints

The policy/authorization engine (§8, §12) is the primary governance
mechanism — it guarantees that execution is bounded by identity,
permission, policy, and risk classification, independent of the model's
output, rather than an open-ended "whatever the model decided." Anything
requiring human approval routes there by construction (§4), and that
routing fails closed, not open, if the review queue itself is unavailable
(§13) — consistent with the audit-availability principle in ARC-001.

## 16. Known limitations

- This reference does not specify the authorization engine's internal
  rule representation (a policy DSL, a rules engine, hand-written logic)
  — an implementation detail left to the real system.
- Least-privilege tool scoping (§12) assumes tools can be defined at a
  fine enough granularity for a given business system; some legacy
  systems may not expose operations that granular, which would need to be
  addressed separately.
- This document doesn't address multi-turn conversations where an action
  is proposed, modified, and re-proposed across several turns — a known
  gap for a future revision.

## 17. Implementation status

**Status: draft, not reviewed, not public.** Revised in Phase 2.1 to
separate the LLM, output validation, policy/authorization engine, and
tool executor into distinct components, expand the authorization checks
beyond a single allowlist, add requirements/boundaries/evaluation
sections, and add this limitations/status section — following a
structured external content review. No part of this architecture has
been implemented; Masterclass 003's video remains unverified and
unpublished.

## 18. Related Academy lessons and Masterclasses

- Academy: *LLM Application Architecture* (`ai-solution-architecture-03`,
  draft, planned Masterclass — video unverified).
- Academy: *AI Solution Architecture Fundamentals*
  (`ai-solution-architecture-01`, draft) — the general layered model this
  extends.
- Related Masterclass: none yet — Masterclass 003 is explicitly planned,
  not published; no video ID is set anywhere in this repository for it.

## 19. Open questions

Open questions for Dan's review: should the policy/authorization engine's
rules be expressed in a dedicated policy language (auditable and
testable independent of application code) or as application code itself —
and does that choice change for a customer-facing surface versus an
internal tool? What's the right escalation path when the human-review
queue itself is backed up — is "fail closed and ask the user to try again
later" acceptable, or does a financial application need a stronger
guarantee here?

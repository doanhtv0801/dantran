# ARC-003 — LLM Application Architecture

**Status: Available — published to the Architecture Library as ARCH-005**
(2027 Strategic Development round; see
`src/content/architecture/README.md` for the full publication history).
Originally authored as ARC-003 in an earlier phase as draft, unreviewed
content; the content below is unchanged except this status line.
Fictional/illustrative examples only ("Meridian Bank" is not a real
institution). Any numeric target in this document is explicitly labeled
**illustrative**.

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
Model Adapter ──► LLM Provider ──[failures past a defined threshold —
  │                                NOT necessarily the first timeout]──►
  │                                Circuit Breaker ──► Fallback (cooldown
  ▼                                                     response — see
Structured Output + Schema Validation                   note below: this
  │                                                      NEVER bypasses
  ▼                                                      authorization)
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
  ├── Not authorized ──────────► Output Validation (explains refusal) ──► Response
  │
  ├── Authorized, no human approval required ────────────────────┐
  │                                                                │
  └── Authorized, human approval required:                        │
         │                                                         │
         ▼                                                         │
   Human Review Queue — approval is bound to the EXACT operation,  │
   parameters, resource, and user context proposed, not a generic  │
   yes reusable for a different request                            │
         │                                                         │
    ┌─────┼──────────────┐                                         │
    ▼     ▼               ▼                                        │
 Approved Rejected    Unavailable                                  │
    │      │               │                                       │
    │      ▼               ▼                                       │
    │   Refused       FAIL CLOSED                                  │
    │   response      (no execution —                               │
    │                  never proceeds just                          │
    │                  because no reviewer                          │
    │                  was available)                                │
    └──────────────────────────────────┬────────────────────────────┘
                                        ▼
                    Immediate Revalidation — permissions and relevant
                    business conditions are re-checked right before
                    execution (time may have passed since the original
                    check or approval; stale authorization is refused)
                                        │
                           ┌─────────────┴─────────────┐
                           ▼ still valid                 ▼ no longer valid
                    Tool Executor                  Refused response —
                    (carries an idempotency         re-authorize from the
                    key for safe retry;              top, never silently
                    least-privilege; the              retried against the
                    ONLY path that can reach           original approval
                    a business tool — never
                    directly from model output,
                    and never from a fallback path)
                           │
                           ▼
                    Output Validation (final response validation)
                           │
                           ▼
                        Response

   (Monitoring: latency, token usage, cost, per request and aggregated.
    Offline eval re-runs a fixed test set on every change; online eval
    samples real traffic for drift. The fallback path shown above (during
    a circuit-break) applies to informational/non-actionable responses
    only — it is never a path that executes, or substitutes for,
    authorization or human approval on a consequential action; an action
    requiring approval that can't get a timely decision fails closed,
    the same as "Unavailable" above, rather than falling back to some
    other way of proceeding.)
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
  itself. Performs every check listed in §4/§12, and determines whether
  human approval is required.
- **Human review queue** — where a proposed action requiring approval
  waits. Approval granted here is bound to the exact operation,
  parameters, resource, and user context that were proposed — it is not
  a generic "yes" that could be reused for a different or modified
  request. An action requiring approval **never reaches the tool
  executor** until a matching, valid approval has been recorded; if the
  queue is unavailable, the action fails closed (§13), the same as an
  explicit rejection in terms of what happens next (it does not execute).
- **Revalidation step** — immediately before execution, re-checks
  permissions and the relevant business conditions one more time, since
  time may have passed between the original authorization/approval
  decision and the moment of execution; anything no longer valid is
  refused rather than executed on stale authorization.
- **Tool executor** — the only component with actual permission to call a
  business tool; acts strictly on the authorization engine's (and, where
  applicable, the human reviewer's) decision, never on the model's output
  directly and never reachable from a fallback path; each tool it can
  call is scoped to least privilege, and each call carries an idempotency
  key so a safe retry (e.g., after an uncertain outcome) doesn't risk
  double execution.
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
next. For an action requiring human approval, control passes again, to
the human review queue, and the tool executor is reachable only after a
valid, matching approval is recorded there; immediately before execution,
permissions and relevant business conditions are revalidated one more
time, since the authorization or approval decision may no longer reflect
current conditions by the time execution actually happens. A circuit
breaker opening (after repeated failures, not a single timeout) can
trigger a fallback response, but only for the informational/non-
actionable path — it is never a way for a consequential action to bypass
the authorization/approval chain; an action still awaiting approval when
its dependency circuit-breaks fails closed, the same as if the review
queue itself were unavailable.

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
- **A distinct revalidation step immediately before execution, not just a
  single authorization check earlier in the flow** — adds latency and a
  second query against current permissions/business conditions, in
  exchange for not executing on authorization that was valid when granted
  but may have gone stale by the time execution actually happens
  (especially relevant when human approval introduces a real wait).
- **Idempotency keys on every tool-executor call** — extra bookkeeping
  (generating, propagating, and checking a key per action) in exchange
  for a safe way to retry an action whose outcome was uncertain (§13)
  without risking it being performed twice.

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

**An action requiring human approval must never reach the tool executor
without a valid, matching approval.** "Matching" means bound to the
exact operation, parameters, resource, and user context that were
actually approved — an approval for "transfer up to $500 to account X"
does not authorize a transfer of $600, or to account Y, or requested by a
different session, even if a human approved something that superficially
looks similar. Treating approval as a loose yes/no rather than a binding
on specifics would let a race condition or a manipulated follow-up
request slip an unapproved action through on the back of someone else's
approval.

**Revalidate immediately before execution, not only at the start of the
authorization chain.** Permissions and relevant business conditions can
change in the time between the original check (or a human approval, which
may involve a real wait) and the moment of actual execution. Executing
on a decision that was valid when made but is no longer valid when acted
on is a real gap; the revalidation step (§8, §9) exists specifically to
close it.

**Fallback paths must never bypass authorization or human approval.** A
circuit-breaker fallback response exists for when a dependency is failing
— it is a *substitute response*, not a *substitute execution path*. An
action still waiting on authorization or approval when its dependency
circuit-breaks does not fall back to some simpler way of still performing
the action; it fails closed, exactly as if the authorization engine had
denied it or the review queue were unavailable.

## 13. Reliability and failure handling

| Failure | Handling |
|---|---|
| Malformed structured output (fails schema validation) | Reject and retry with a corrective prompt (bounded attempts), or fall back — never pass unvalidated output downstream |
| Upstream LLM provider outage | Circuit breaker opens after a defined threshold of failures; fallback serves users during the cooldown |
| Rate limiting (from the provider, or the system's own limits) | Queue or shed load explicitly; never silently drop a request without a response |
| Repeated failures beyond what bounded retry covers | Escalate past simple retry — circuit-break and fall back, rather than retrying indefinitely |
| Human-review queue unavailable (for an action requiring approval) | **Fail closed** — the action does not proceed merely because no reviewer was available; this is the same principle as ARC-001 §13's audit-unavailability handling, applied to the review step itself |
| Revalidation immediately before execution finds permissions/conditions no longer match the original authorization or approval | Refused — re-authorize (and, if required, re-approve) from the top rather than executing on stale authorization or silently retrying against the original decision |
| A dependency circuit-breaks while an action is still awaiting authorization or approval | Fails closed — the fallback response is never used as a substitute execution path for a consequential action (§12) |
| Tool execution's outcome is uncertain (e.g., the response to the execution call timed out, not the request itself) | Not assumed to be either success or failure; the idempotency key (§8) allows a safe retry or a downstream reconciliation check, rather than guessing or blindly retrying |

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
requiring human approval routes to the dedicated human review queue
(§7, §8) by construction (§4), and that routing fails closed, not open,
if the review queue itself is unavailable (§13) — consistent with the
audit-availability principle in ARC-001.

Two components carry the actual human-in-the-loop guarantee, and they are
deliberately kept distinct rather than folded into the policy engine
itself. The **human review queue** is where a person makes the approval
decision; it binds that decision to the exact operation, parameters,
resource, and user context proposed (§8, §12), so a stale or mismatched
approval cannot be reused for a different request. The **revalidation
step** (§7, §8) is a separate, automated checkpoint immediately before
execution that re-confirms permissions and business conditions still
hold — it is not a second human checkpoint, but it exists precisely
because a human approval and the moment of execution are not the same
instant, and conditions can change in between. Neither component
substitutes for the other: a valid human approval does not skip
revalidation, and revalidation passing does not substitute for a required
human approval.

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
- The revalidation step (§7, §8, §12) is described conceptually; it does
  not specify how "immediately before execution" is enforced against a
  genuinely concurrent request for the same resource, or what storage
  backs the idempotency-key check at scale — both are implementation
  concerns for the real system, not resolved here.

## 17. Implementation status

**Status: draft, not reviewed, not public.** Revised in Phase 2.1 to
separate the LLM, output validation, policy/authorization engine, and
tool executor into distinct components, expand the authorization checks
beyond a single allowlist, add requirements/boundaries/evaluation
sections, and add this limitations/status section — following a
structured external content review. Revised again in Phase 2.1.1 to make
the human-approval branch explicit in the architecture diagram (an action
requiring approval was previously described in prose but not shown as a
distinct path before this revision), bind approval to the exact
operation/parameters/resource/user context, add an immediate
revalidation step before execution, add idempotency-key and safe-retry
handling, state explicitly that fallback paths cannot bypass
authorization or approval, and clarify that circuit breakers open after a
defined failure threshold, not necessarily the first timeout. No part of
this architecture has been implemented; Masterclass 003's video remains
unverified in the Masterclass registry.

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
guarantee here? How much time is "immediately before execution" allowed
to span for the revalidation step (§7, §12) before a system is expected
to re-run authorization from the top rather than treat the original
approval as still current — and should that window be fixed or
risk-dependent?

## References

- Fowler, M. *CircuitBreaker.*
  [martinfowler.com/bliki/CircuitBreaker.html](https://martinfowler.com/bliki/CircuitBreaker.html) —
  cites Nygard, M. *Release It!* (Pragmatic Bookshelf) for the
  circuit-breaker pattern and the distinction between a fallback response
  and a substitute execution path, informing this document's threshold-based
  trip condition and the limits on what a fallback may do (§7, §12).
- National Institute of Standards and Technology. *Artificial Intelligence
  Risk Management Framework (AI RMF 1.0),* NIST.AI.100-1, January 2023.
  [nist.gov/itl/ai-risk-management-framework](https://www.nist.gov/itl/ai-risk-management-framework) —
  general framing for the governance, accountability, and human-oversight
  considerations referenced throughout this document (§12, §15).
- OWASP GenAI Security Project — *OWASP Top 10 for LLM Applications*.
  [owasp.org/www-project-top-10-for-large-language-model-applications](https://owasp.org/www-project-top-10-for-large-language-model-applications/)
  — general reference for LLM-application security risks relevant to the
  authorization, tool-use, and output-validation boundaries this document
  describes (§8, §12, §13). Cited by project name rather than a specific
  numbered risk, since the ranking has changed between editions.

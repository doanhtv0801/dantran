# ARC-001 — Financial AI Solution Architecture

**Status: Available — published to the Architecture Library as ARCH-004**
(2027 Strategic Development round; see
`src/content/architecture/README.md` for the full publication history).
Originally authored as ARC-001 in an earlier phase as draft, unreviewed
content; the content below is unchanged except this status line.
Fictional/illustrative examples only ("Meridian Bank" is not a real
institution). Any numeric target in this document is explicitly labeled
**illustrative** — a value chosen to make a trade-off concrete, not a
measured result or a claim that this architecture has been built or
deployed anywhere.

*Revised in Phase 2.1 following a structured content-quality review. See
the "Implementation status" section for what changed.*

## 1. Summary

A reference shape for how an AI-powered system should be architected
inside a financial-services context specifically — the general pattern
that ARC-002 (RAG) and ARC-003 (LLM application layer) are both concrete
applications of. It generalizes the layered model introduced in Academy
Lesson 1 (*AI Solution Architecture Fundamentals*, `ai-solution-
architecture-01`) into a reusable reference, with the constraints specific
to banking/FinTech — auditability, risk-based human review, identity and
access control — made architectural rather than left as an assumption.

## 2. Business problem and success criteria

Generic AI-system reference architectures don't make regulatory
auditability, human review, and model-risk accountability first-class
concerns — they treat them as add-ons layered on afterward. In a
financial context those concerns usually decide whether a system can ship
at all. **Illustrative success criteria** for an implementation of this
reference (stated to make the goal concrete, not as a measured outcome):
every consequential action taken by the system is traceable to an audit
record; every output classified as requiring human review actually goes
through review before taking effect; and no component holds broader data
access than its function requires.

## 3. Scope and non-goals

**In scope:** the architectural pattern — layers, control-flow
boundaries, where human review sits, how failures and audit are handled.
**Out of scope:** specific vendor/product choices, infrastructure-as-code,
a working implementation, and any claim that this has been built and
deployed at a real institution. This is a reference shape, not a product,
and not a full infrastructure implementation guide.

## 4. Functional requirements

- The system must classify every AI-generated output by risk category
  before it can take effect (§9).
- The system must route any output classified as requiring human review
  to a review step, and must not allow that output to take effect without
  it.
- The system must record an audit event for every consequential action,
  including the model/prompt version that produced the proposal, the
  authorization decision, and (where applicable) the human reviewer's
  decision.
- The system must support access revocation and data deletion
  propagating to every component that holds a copy of affected data.

## 5. Non-functional requirements (illustrative)

- **Auditability:** every consequential action must be reconstructable
  from audit records alone, without needing to inspect application debug
  logs.
- **Availability of the review path:** the human-review queue is itself a
  dependency with its own availability target; when it's unavailable, the
  system fails closed (§13) rather than skipping review.
- **Data minimization:** each component's data access is scoped to the
  minimum needed for its function (§9), evaluated at design time, not
  just as an operational goal.
- Illustrative latency/throughput targets are deliberately omitted here —
  they depend entirely on the specific implementation and should be set
  (and measured) against that implementation, not inherited from this
  reference.

## 6. System and trust boundaries

- **System boundary:** this reference covers the AI-specific components
  (orchestration, inference, application logic, audit pipeline) and their
  immediate interfaces to existing systems of record. It does not cover
  the internal design of those existing systems (core banking, CRM,
  identity provider) — they're treated as already-governed dependencies.
- **Trust boundaries:**
  - Between the client and the API gateway — untrusted until
    authenticated.
  - Between the orchestration/inference layer and the data layer — the
    model layer is treated as a consumer of data, never as a trusted
    writer back into systems of record without going through
    authorization (ARC-003 covers this in depth).
  - Between the model's output and the application's control flow — the
    model's response is always untrusted input to the authorization logic
    that follows it, regardless of which layer produced it (see ARC-003
    §12 for the full treatment).

## 7. Architecture overview

```
                 ┌──────────────────────────────────────────┐
                 │  Cross-cutting: identity & access control, │
                 │  data minimization, audit, observability    │
                 │  (apply inside every layer below)           │
                 └──────────────────────────────────────────┘
Client → API Gateway → Orchestration → Inference → Application Logic
                            │                            │
                            ▼                            ▼
                      Data Layer                 Risk Classification
                  (access-scoped,                        │
                   minimized)                 ┌───────────┴───────────┐
                                               ▼                       ▼
                                      Informational/            Consequential
                                      Assistive (no gate   Human Review Gate
                                      required by default)         │
                                               │                   ▼
                                               │          Reviewed action taken
                                               ▼                   │
                                        Response to Client          │
                                               │                   │
                                               └─────────┬─────────┘
                                                          ▼
                                              Audit Log (tamper-evident,
                                              separate from app logs —
                                              written before the action
                                              is considered complete)
```

## 8. Component responsibilities

- **API Gateway** — authentication, authorization of the request itself,
  rate limiting; the only public entry point.
- **Orchestration** — prompt/query assembly, model routing.
- **Inference** — the model call itself, versioned and pinned (§9).
- **Data layer** — existing systems of record the AI system reads from,
  accessed under the same controls as any other consumer (never a shadow
  copy with looser access controls).
- **Application logic** — decides what the system is allowed to *do*,
  independent of what the model *says* (see ARC-003 for this boundary in
  full).
- **Risk classification** — assigns an output to an illustrative category
  that determines whether human review is required; this is a distinct,
  inspectable step, not an implicit judgment buried in a prompt. Three
  illustrative categories (the same framing as Academy Lesson 1, not an
  institutional risk policy):

  | Illustrative category | Typical review need |
  |---|---|
  | Informational | Usually none — low consequence, easily verified by the reader |
  | Assistive | Depends on context — a human reading and acting on it themselves is a form of review |
  | Consequential | Review (or an equivalent control) is generally warranted |

  **This classification is about what the action *would do* if executed
  — not about how the output was produced.** A malformed response or one
  the model itself expresses low confidence in is an output-*quality*
  problem, handled by output validation and retry/fallback (§13); it does
  not, by itself, make an otherwise-informational output consequential,
  and it does not excuse a genuinely consequential action from
  classification and review just because the response happened to be
  well-formed and confident-sounding. The two are independent concerns.
- **Human review gate** — where a reviewer approves or rejects a
  consequential action before it takes effect.
- **Audit pipeline** — produces tamper-evident, access-controlled
  compliance records, distinct from ordinary application logs (§12).

## 9. Data flow

Request → gateway authenticates and authorizes the request → orchestration
assembles context from the data layer (scoped to what this request
actually needs — data minimization, not "fetch everything available") →
inference produces a candidate output, tagged with the model/prompt
version that produced it → risk classification assigns a category → an
informational or assistive output with no further action attached returns
directly; a consequential one routes to the human review gate → the
outcome — proposed, reviewed, approved/rejected — is written to the audit
log *before* the action is considered complete (§13 covers why "before,"
not "after," matters).

## 10. Key design decisions and trade-offs

- **Risk classification as an explicit step, not a blanket human-review
  rule** — adds a classification component to build and maintain, but
  avoids a review queue so broad for every informational output that
  reviewers stop meaningfully checking anything (see Academy Lesson 1).
- **Separate audit pipeline from application logs** — adds operational
  overhead (two logging paths) in exchange for an audit trail that
  survives even if application-log retention policy changes, and that
  isn't bloated with routine debug noise.
- **Data layer never duplicates regulated data under looser access
  controls** — a deliberate constraint that makes some caching strategies
  unavailable; accepted because consistency with existing access controls
  matters more than a marginal latency win.
- **Data minimization evaluated at design time** — requires deciding, per
  component, exactly what data it needs before building it, rather than
  granting broad access "in case it's needed later" and narrowing after
  the fact (which rarely happens in practice).

## 11. Technology choices and why

Deliberately unspecified. This reference describes the *shape*, not a
vendor stack — a real implementation should choose technology based on
what Meridian Bank (fictional) already operates and is permitted to use,
not based on this document.

## 12. Security and privacy

- **Identity and authorization boundaries.** Every component that acts on
  behalf of a user does so under that user's actual authenticated
  identity and permissions — the AI layer does not get an elevated
  service identity that bypasses the access controls a human user of the
  same system would be subject to.
- **Controlled data access and data minimization.** Each component is
  scoped to the specific data it needs for its function, not given broad
  read access "to be safe." The orchestration layer, for example,
  requests the specific records relevant to the current query rather than
  an unrestricted feed.
- **Model and prompt version tracking.** Every inference call is tagged
  with the exact model version and prompt/template version that produced
  it. This matters for compliance, not just reliability: if a decision is
  challenged later, the system needs to know exactly which version
  produced it, and whether that version has since been changed or
  retired.
- **Audit events vs. diagnostic logs — these are different things.**
  **Diagnostic/application logs** exist for engineers to debug the
  system: they can be more verbose, are typically retained for a shorter
  operational window, and should still avoid storing raw sensitive
  content unnecessarily (see below). **Compliance audit records** exist
  to answer a specific, narrower question later — "what did the system
  propose, who or what approved it, and what action was actually taken" —
  and need their own retention policy, access policy, and integrity
  guarantee, independent of how application logs are managed.
- **Do not log sensitive prompts, financial data, or full model responses
  without restriction.** An audit record should capture what's needed to
  answer a compliance question — the action proposed, the risk
  classification, the model/prompt version, the authorization/review
  outcome, relevant identifiers — not an unrestricted plaintext dump of
  every prompt and response. Where content itself must be retained for
  audit purposes, it should be access-controlled and retained under an
  explicit policy, the same way any other sensitive compliance record
  would be, rather than accumulating by default in a general-purpose log
  store.
- **Tamper-evident audit storage.** The audit log is append-only as a
  baseline expectation — a given entry is never edited in place, and an
  outcome is recorded by appending a new, linked event rather than
  mutating the original (§13) — strengthened further where justified by
  cryptographic chaining or a dedicated compliance-logging service, so a
  later question "was this record altered" has a defensible answer. The
  specific strengthening mechanism is an implementation decision outside
  this reference's scope; the append-only baseline and the requirement
  that integrity be verifiable are not.
- **Retention and access policies** for audit records should be set
  deliberately (how long, who can read them, what triggers an access
  review) rather than inherited by default from whatever the surrounding
  infrastructure happens to retain.

## 13. Reliability and failure handling

| Failure | Handling |
|---|---|
| Inference layer times out | Defined fallback (retry once, or route to human) — never a silent failure |
| Model returns a malformed output (fails schema/output validation) | Handled as an output-*quality* failure — reject, retry, or fall back (ARC-003 §13) — independent of, and not a substitute for, the output's own risk classification (§8) |
| Model expresses low confidence in its own output | Not treated as automatically consequential by itself (§8) — confidence is not a verified signal (ARC-003 §14); the output still goes through ordinary risk classification based on what it proposes, and through output validation based on its quality |
| Data layer serves stale data | Explicit freshness/staleness check before use in any consequential path |
| **Mandatory audit recording is unavailable** (the audit pipeline itself is down) | The action does not proceed. A consequential action must not be allowed to complete on the basis that "the audit write will catch up later" — if the record can't be written, the system fails closed on the action, not just on the logging |
| **Human review queue is unavailable** for an action requiring approval | Fail closed, the same principle as the row above — the action does not proceed merely because no reviewer was available (see ARC-003 §13 for the equivalent handling at the application layer) |
| **Execution outcome is uncertain** (the tool call's own success/failure couldn't be confirmed — e.g. a timeout on the response, not the request) | Treated as a distinct state from both "succeeded" and "failed," entering reconciliation (below) rather than being guessed at or silently retried as if it had definitely failed |

**Three distinct things, easy to conflate into one, that this reference
keeps separate:**

1. **Mandatory audit recording *before* consequential execution** — the
   proposed action, its risk classification, and its authorization/
   approval decision are written to the audit store *before* the tool
   executor is invoked (§9). This is what the failure row above protects.
2. **Recording the actual execution outcome** — a separate audit event,
   written *after* the action attempt, capturing what actually happened
   (succeeded, failed, or outcome unknown) — not an edit to the record
   from step 1, but a new, linked event appended after it. Audit storage
   is append-only (§12): an outcome is never recorded by mutating the
   original pending entry in place, only by appending a further event
   that references it.
3. **Recovery and reconciliation when execution status is uncertain** —
   a process, run separately from the request path, that finds audit
   entries stuck in "pending" or "unknown outcome" longer than expected
   and resolves them: checking the downstream system's own record of
   whether the action actually happened, and appending the resolved
   outcome event once it's known.

**On consistency between a consequential action and its audit trail —
without claiming a simple sequential write is atomic.** Writing a
pending audit entry, then attempting the action, then appending an
outcome event (per the three steps above) does not, by itself, guarantee
all three stay perfectly consistent: a crash between any two steps can
leave a pending entry with no outcome event yet, and when the action and
the audit store are different systems (very likely, since the audit
store is intentionally separate per §8), there is no single database
transaction that covers both. Two further conceptual design
considerations for a real implementation to work out in detail (not
prescribed infrastructure patterns):

- **Idempotency keys** — each proposed action carries a unique key so
  that a retried execution attempt (e.g., after an uncertain-outcome
  reconciliation) can be recognized by the downstream system as "the same
  action," not accidentally performed twice.
- **Duplicate-action prevention** — the tool executor checks for an
  existing pending/completed audit entry with the same idempotency key
  before invoking a downstream system, so a reconciliation process
  retrying an uncertain outcome doesn't itself cause a double execution.

This narrows, but does not eliminate, the inconsistency window, and a
real implementation still needs reconciliation (step 3 above) for entries
left unresolved longer than expected. This document does not claim any
specific mechanism *guarantees* atomicity across two separate systems —
that would overstate what a reference architecture at this level of
abstraction can promise.

## 14. Evaluation strategy

- **Risk-classification accuracy** — a fixed set of test outputs with a
  known-correct category assignment (informational / assistive /
  consequential), re-run whenever the classification logic changes, to
  catch regressions where something consequential gets under-classified.
- **Audit completeness** — a periodic check that every consequential
  action in the application's own records has a corresponding audit
  entry, and vice versa (surfacing exactly the kind of inconsistency
  window described in §13).
- **Access-control review** — periodic verification that each
  component's actual data access still matches its documented minimum
  (§12), since access tends to accumulate over time if not actively
  checked.

## 15. Governance and human-in-the-loop checkpoints

Human review is required for outputs classified as consequential (§8),
not for every AI-generated output by default. The classification step
(§8) is what makes this a deliberate, auditable decision rather than an
implicit judgment call left to whoever built a given feature. See Academy
Lesson 3 (*LLM Application Architecture*) for why enforcing this in code,
rather than in a system prompt, is the only version of this control that
actually holds under adversarial input.

## 16. Known limitations

- This reference does not specify how risk categories are actually
  assigned (what signals, what thresholds) — that's institution- and
  use-case-specific, and any specific thresholds here would be arbitrary
  rather than derived from real risk data.
- The audit-consistency approach in §13 is a design direction, not a
  proven mechanism — a real implementation needs its own analysis of
  failure modes for its specific audit storage technology.
- This document does not address multi-region data residency, which a
  real financial institution would likely need to layer on top.

## 17. Implementation status

**Status: draft, not reviewed, not public.** Revised in Phase 2.1 to add
requirements, boundaries, an explicit security/privacy section separating
diagnostic logs from compliance audit records, an evaluation strategy, and
this limitations/status section — following a structured external content
review. Revised again in Phase 2.1.1 to add the illustrative risk-category
table (previously referenced but not defined in this document), separate
malformed-output/low-confidence handling from risk classification, add
idempotency/duplicate-action-prevention/reconciliation as explicit design
considerations, clarify audit storage as append-only rather than
in-place-updated, and add this document's References section. No part of
this architecture has been implemented or deployed; nothing here
describes an existing system.

## 18. Related Academy lessons and Masterclasses

- Academy: *AI Solution Architecture Fundamentals* (`ai-solution-
  architecture-01`, draft) — the general layered model and risk-based
  review framing this reference formalizes.
- Academy: *RAG Architecture* (`ai-solution-architecture-02`, draft) —
  ARC-002 is this pattern applied concretely to retrieval.
- Academy: *LLM Application Architecture* (`ai-solution-architecture-03`,
  draft) — ARC-003 is this pattern applied concretely to the
  propose/authorize boundary.
- Related Masterclass: none yet — no verified video exists for this
  topic (see the Masterclass registry's import template).

## 19. Open questions

Open questions for Dan's review before any promotion: should the
illustrative risk categories (informational/assistive/consequential) be
replaced with categories drawn from an actual institutional risk
framework before this is used as a real reference? Is "mandatory audit
recording unavailable → fail closed on the action" always the right
default, or are there consequential-but-time-sensitive actions where that
trade-off needs institution-specific judgment? Is the three-step
audit-consistency model (§13) — pending entry, appended outcome event,
reconciliation — realistic given the audit storage technology a real
implementation would actually use, or does it assume capabilities (e.g.,
efficient append-and-link) that not every storage choice provides?

## References

- NIST (2023). *AI Risk Management Framework (AI RMF 1.0)*, NIST AI
  100-1. [nist.gov/itl/ai-risk-management-framework](https://www.nist.gov/itl/ai-risk-management-framework)
  — general framework for reasoning about AI risk categories and
  governance, referenced for this document's risk-classification framing;
  not a claim of compliance with it.
- OWASP GenAI Security Project — *OWASP Top 10 for LLM Applications*.
  [owasp.org/www-project-top-10-for-large-language-model-applications](https://owasp.org/www-project-top-10-for-large-language-model-applications/)
  — background on LLM application security concerns relevant to the
  identity/authorization boundaries in §12.

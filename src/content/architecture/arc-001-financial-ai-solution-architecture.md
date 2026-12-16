# ARC-001 — Financial AI Solution Architecture

**Status: draft, unreviewed, not public.** See `README.md` in this directory
for what this document is and isn't. Fictional/illustrative examples only
("Meridian Bank" is not a real institution).

## 1. Summary

A reference shape for how an AI-powered system should be architected
inside a financial-services context specifically — the general pattern
that ARC-002 (RAG) and ARC-003 (LLM application layer) are both concrete
applications of. It generalizes the five-layer model introduced in the
Academy lesson "AI Solution Architecture Fundamentals"
(`src/content/academy/lessons/ai-solution-architecture-01-fundamentals.md`)
into a reusable reference, with the constraints specific to banking/FinTech
made explicit rather than left implicit.

## 2. Problem statement / business context

Generic AI-system reference architectures (the kind found in general
software-engineering literature) don't make regulatory auditability,
human-in-the-loop review, and model-risk accountability first-class
architectural concerns — they treat them as add-ons. In a financial
context, those three concerns usually decide whether a system can ship at
all, so this reference puts them in the architecture diagram itself, not
in a separate compliance document that engineering doesn't read.

## 3. Scope and non-goals

**In scope:** the architectural pattern — layers, control-flow boundaries,
where human review sits, how failures are handled. **Out of scope:**
specific vendor/product choices, infrastructure-as-code, a working
implementation, and anything claiming this has been built and deployed at
a real institution. This is a reference shape, not a product.

## 4. Architecture overview

Five layers (data, inference, orchestration, application, observability —
see Academy Lesson 1 for the full explanation), with two additions that
are financial-services-specific:

```
                 ┌─────────────────────────┐
                 │   Observability Layer    │  (logs every stage below)
                 └─────────────────────────┘
Client → API Gateway → Orchestration → Inference → Application Logic
                            │                            │
                            ▼                            ▼
                      Data Layer                 Human Review Gate
                                                  (high-stakes actions only)
                                                          │
                                                          ▼
                                                   Audit Log (immutable,
                                                   separate from app logs)
```

## 5. Component breakdown

- **API Gateway** — authn/authz, rate limiting; the only public entry point.
- **Orchestration** — prompt/query assembly, model routing.
- **Inference** — the model call itself, versioned and pinned.
- **Data layer** — existing systems of record the AI system reads from
  (never a shadow copy of regulated data with looser access controls).
- **Application logic** — decides what the system is allowed to *do*,
  independent of what the model *says* (see ARC-003 for this boundary in
  detail).
- **Human review gate** — a deliberate, visible fork for any output with
  financial or legal consequence.
- **Audit log** — append-only, stored separately from general application
  logs, specifically to answer "what did the system show, to whom, based
  on what inputs, and did a human review it" after the fact.

## 6. Data flow

Request → gateway → orchestration assembles context from the data layer →
inference produces a candidate output → application logic checks it
against what it's allowed to do → either returned directly (low-stakes,
e.g. an informational summary) or routed to the human review gate
(high-stakes, e.g. anything feeding into an approval decision) → the
outcome, human-reviewed or not, is written to the audit log before (not
after) it's considered final.

## 7. Key design decisions and trade-offs

- **Human review gate as an architectural fork, not a prompt
  instruction** — trades some latency/throughput for auditability; the
  right trade-off whenever the output has financial consequence.
- **Separate audit log from application logs** — adds operational
  overhead (two logging paths to maintain) in exchange for an audit trail
  that survives even if application-log retention policy changes.
- **Data layer never duplicates regulated data under looser access
  controls** — a deliberate constraint that makes some caching strategies
  unavailable; accepted because consistency with existing access controls
  matters more than a marginal latency win.

## 8. Technology choices and why

Deliberately unspecified. This reference describes the *shape*, not a
vendor stack — a real implementation should choose technology based on
what Meridian Bank (fictional) already operates and is permitted to use,
not based on this document.

## 9. Security and compliance considerations

- Every component that touches regulated data inherits that data's
  existing access-control and encryption requirements — the AI layer is
  not a loophole around them.
- The audit log itself needs the same protection as any other compliance
  record (tamper-evidence, retention policy, access logging on the log
  itself).
- Model-version pinning matters for compliance, not just reliability: if
  a decision is challenged later, you need to know exactly which model
  version produced it.

## 10. Scalability and reliability considerations

The human review gate is a deliberate bottleneck for high-stakes actions
— it should not be "optimized away" under load. For low-stakes,
non-consequential paths (e.g., an informational summary with no action
attached), normal horizontal scaling of the inference/orchestration
layers applies.

## 11. Failure modes and mitigations

| Failure | Mitigation |
|---|---|
| Inference layer times out | Defined fallback (retry once, or route to human) — never a silent failure |
| Model returns low-confidence output | Routes to human review regardless of stakes level |
| Audit log write fails | The action itself must not be considered complete until the audit write succeeds — fail closed, not open |
| Data layer serves stale data | Explicit freshness/staleness check before use in any high-stakes path |

## 12. Governance and human-in-the-loop checkpoints

Every path that can result in a financial or legal consequence has an
explicit human review checkpoint, enforced in the application logic layer
— never left to a system prompt instructing the model to "defer to a
human." See Academy Lesson 3 ("LLM Application Architecture") for why a
system prompt alone isn't a sufficient control.

## 13. Related Academy lessons and Masterclasses

- Academy: *AI Solution Architecture Fundamentals*
  (`ai-solution-architecture-01-fundamentals`, draft)
- Academy: *RAG Architecture* (`ai-solution-architecture-02-rag-architecture`, draft) — ARC-002 is this pattern applied concretely
- Academy: *LLM Application Architecture* (`ai-solution-architecture-03-llm-application-architecture`, draft) — ARC-003 is this pattern applied concretely
- Related Masterclass: none yet — no verified video exists for this topic (see the Masterclass registry's import template)

## 14. Status and open questions

**Status: draft, not reviewed, not public.** Open questions for Dan's
review before any promotion: should the audit-log requirement differ for
systems with no human-review gate at all (i.e., fully informational, no
action)? Is "financial or legal consequence" specific enough as the
human-review trigger, or does it need a more precise, auditable
definition before this could inform a real system?

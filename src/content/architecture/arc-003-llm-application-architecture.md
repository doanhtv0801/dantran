# ARC-003 — LLM Application Architecture

**Status: draft, unreviewed, not public.** See `README.md` in this directory
for what this document is and isn't. Fictional/illustrative examples only
("Meridian Bank" is not a real institution).

## 1. Summary

A reference architecture for everything that has to exist around a raw
LLM call for it to become a safe, production financial-services
application — guardrails, orchestration, evaluation, and fallback.
Expands on the Academy lesson "LLM Application Architecture"
(`src/content/academy/lessons/ai-solution-architecture-03-llm-application-architecture.md`),
whose video is explicitly planned/unverified per brief §9 — this document
inherits the same draft, not-yet-verified status.

## 2. Problem statement / business context

A model that answers well in isolated testing can still fail badly once
deployed: it can be talked into claiming authority it doesn't have
(prompt injection), it can produce a plausible-sounding but ungrounded
answer, and — the specific financial-services risk — it can be steered
toward attempting an action (a transfer, an account change) that it was
never meant to be able to perform. This reference exists to put a hard,
code-enforced boundary around what an LLM-backed application can actually
*do*, independent of what the model's output *says*.

## 3. Scope and non-goals

**In scope:** the application layer around any single LLM call —
guardrails, the action-allowlist boundary, evaluation, and fallback.
**Out of scope:** model training/fine-tuning, a specific model vendor,
and a working, deployed implementation. This reference applies regardless
of which underlying model is used.

## 4. Architecture overview

(Same diagram as Academy Lesson 3 — reproduced here as the formal
reference version.)

```
Client → API Gateway → Input Guardrails → Orchestration (prompt +
routing) → LLM Provider → Output Guardrails (incl. action-allowlist
check) → Response

   On timeout / guardrail rejection: → Fallback (rule-based answer
   or human queue), never a silent failure or an unfiltered retry.

   Evaluation/Logging taps every stage: requests, model outputs,
   guardrail decisions, fallback triggers.
```

## 5. Component breakdown

- **Input guardrails** — prompt-injection detection, PII/account-number
  redaction before anything reaches a third-party model API, rate
  limiting.
- **Orchestration** — system prompt, few-shot examples, model routing
  (cheap model for simple queries, stronger model for complex ones).
- **Output guardrails** — content/safety filtering, PII-leak check, and
  — the component specific to financial services — the **action
  allowlist check**: the model's response is mapped to a fixed,
  explicit set of permitted operations; anything outside that set is
  refused by default, regardless of how the model's text argues for it.
- **Evaluation** — a fixed offline test set (known queries, known-good
  answers) re-run on every prompt/model change, plus online monitoring
  of sampled real traffic for drift.
- **Fallback** — a defined alternate path (simpler deterministic
  response, or human handoff) for any timeout, low-confidence response,
  or guardrail rejection.

## 6. Data flow

Request → input guardrails (reject/sanitize before the model ever sees
it) → orchestration assembles the prompt and picks a model → model call
→ output guardrails check content safety, PII, and — critically — check
whether the response maps to an allowlisted action → if allowlisted,
proceed; if not, or if any guardrail rejects it, fall back → every stage
(including guardrail rejections and fallback triggers) is logged for
evaluation.

## 7. Key design decisions and trade-offs

- **Action allowlist enforced in ordinary code, not in the prompt** — the
  central decision of this whole reference. A system prompt instructing
  "never initiate a transfer" is a strong influence on a probabilistic
  model, not a guarantee; the allowlist check is deterministic and
  doesn't depend on the model behaving as instructed.
- **Model routing by complexity** — adds orchestration complexity in
  exchange for meaningful cost/latency savings; the trade-off is worth it
  once query volume is large enough that routing logic pays for itself.
- **Fallback to human queue, not silent retry, on guardrail rejection** —
  slower for the end user in the rejected case, but avoids the failure
  mode of silently retrying with a loosened guardrail just to get *an*
  answer out.

## 8. Technology choices and why

Deliberately unspecified — this reference applies to any LLM provider.
The allowlist-check mechanism should be implemented in the application's
own codebase (not as a model-provider feature), so it stays enforceable
regardless of which model is swapped in later.

## 9. Security and compliance considerations

- Prompt-injection resistance is necessary but not sufficient — the
  action-allowlist check is what actually bounds the damage of a
  successful injection, since even a fully "jailbroken" model still
  can't trigger an action outside the allowlist.
- PII redaction on both input (before it reaches a third-party model API)
  and output (before anything reaches the user or a log) — two separate
  checks, not one shared implementation, since a leak can originate from
  either direction.
- Evaluation logs (§5) are themselves sensitive — they contain real query
  content — and need the same access controls as the production data
  they're drawn from.

## 10. Scalability and reliability considerations

Model routing (§7) is also a scalability lever: the cheap-model path
should handle the large majority of simple queries, keeping the
expensive-model path's load — and cost — proportional to genuinely
complex requests. The fallback path (§5) must be resourced to handle a
real failure spike (e.g., an upstream model-provider outage), not sized
only for occasional individual timeouts.

## 11. Failure modes and mitigations

| Failure | Mitigation |
|---|---|
| Prompt injection attempts to request a non-allowlisted action | Output guardrail's allowlist check refuses it regardless of how the model responded |
| Model API outage | Fallback to a deterministic rule-based response or human queue, never a blank/broken response |
| Guardrail false-positive (legitimate request rejected) | Logged and reviewable via the evaluation pipeline, with a human-queue fallback so the user isn't just stuck |
| Evaluation set goes stale (new query patterns not covered) | Online monitoring (§5) is the catch for drift the offline set misses — both are needed, not one alone |

## 12. Governance and human-in-the-loop checkpoints

The action-allowlist check (§5, §7) is itself the primary governance
mechanism — it's what guarantees a financial-services LLM application
can be audited against a fixed, known set of permitted actions rather
than an open-ended "whatever the model decided." Anything not on the
allowlist routes to a human by construction, consistent with the
human-review-gate pattern in ARC-001.

## 13. Related Academy lessons and Masterclasses

- Academy: *LLM Application Architecture* (`ai-solution-architecture-03-llm-application-architecture`, draft, planned Masterclass — video unverified)
- Academy: *AI Solution Architecture Fundamentals* (`ai-solution-architecture-01-fundamentals`, draft) — the general five-layer model this extends
- Related Masterclass: none yet — Masterclass 003 is explicitly planned, not published (brief §9); no video ID is set anywhere in this repository for it

## 14. Status and open questions

**Status: draft, not reviewed, not public.** Open questions for Dan's
review: should the action allowlist be a single global list, or scoped
per application/channel (e.g., a stricter list for a customer-facing
chatbot than an internal tool)? What's the right escalation path when the
human queue itself is backed up — is a "please try again later" honest
fallback acceptable, or does a financial application need a stronger
guarantee here?

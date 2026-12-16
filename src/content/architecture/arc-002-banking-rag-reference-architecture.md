# ARC-002 — Banking RAG Reference Architecture

**Status: draft, unreviewed, not public.** See `README.md` in this directory
for what this document is and isn't. Fictional/illustrative examples only
("Meridian Bank" is not a real institution; no real policy documents are
described).

## 1. Summary

A concrete application of ARC-001 (Financial AI Solution Architecture) to
the specific case of a Retrieval-Augmented Generation system answering
questions from a bank's own internal documents. Expands on the Academy
lesson "RAG Architecture"
(`src/content/academy/lessons/ai-solution-architecture-02-rag-architecture.md`)
into a reference shape, with banking-specific grounding/citation and
access-control requirements made explicit.

## 2. Problem statement / business context

A bank accumulates large amounts of internal, slowly-changing text —
underwriting handbooks, compliance policy, product documentation — that
staff currently search manually. A general-purpose RAG reference
architecture (per Academy Lesson 2) covers the retrieval mechanics; this
document adds what's specific to doing that *inside a bank*: access
control per document (not every employee should retrieve every policy),
mandatory citation (an answer without a citation is unauditable), and a
content-freshness guarantee (policy changes must propagate, not be
silently served from a stale index).

## 3. Scope and non-goals

**In scope:** the reference architecture for an internal, employee-facing
RAG assistant over the bank's own documents. **Out of scope:** a
customer-facing RAG system (different trust/access model — not addressed
here), any specific vector database or embedding model vendor, and a
production deployment. Fictional example only.

## 4. Architecture overview

```
Ingestion (offline / scheduled, document-owner-triggered on policy change):
Source Documents (access-controlled)
        │
        ▼
   Chunking + Metadata tagging (source doc, section, access group)
        │
        ▼
   Embedding ──► Vector Store (per-document access group preserved)

Retrieval (per query, authenticated employee):
Employee Query ──► Access-filtered Vector Search (top-k, access-group-scoped)
                             │
                             ▼
                    Context Assembly + Prompt
                    (instructs: answer only from context, cite source)
                             │
                             ▼
                      Generation Model
                             │
                             ▼
              Grounded Answer + Citations (doc + section)
                             │
                             ▼
                 Audit Log (query, retrieved chunks, answer, citations)
```

## 5. Component breakdown

- **Source documents** — the bank's existing, access-controlled document
  stores; the RAG system reads from them, never duplicates them into a
  separately-governed copy.
- **Ingestion pipeline** — chunking + embedding, re-triggered whenever a
  source document changes (not on a fixed schedule alone — staleness on a
  policy change is a real risk, not a theoretical one).
- **Access-filtered retrieval** — vector search is scoped to the
  requesting employee's access group *before* ranking, not filtered
  afterward (filtering afterward can leak the existence/content of a
  restricted document via the ranking itself).
- **Context assembly + generation** — per the general RAG pattern
  (Academy Lesson 2), with an explicit "cite your source" instruction.
- **Audit log** — every query, the chunks retrieved, the generated
  answer, and its citations — the record that makes the system usable
  for anything an employee might act on.

## 6. Data flow

Employee authenticates → query is embedded → vector search is filtered to
that employee's access group → top-*k* chunks retrieved → context
assembled with explicit citation instructions → model generates an
answer grounded in and citing the retrieved chunks → answer, retrieved
chunks, and citations are logged → answer is returned to the employee
with citations visible (not hidden metadata — the employee needs to see
"handbook §4.2" directly, not just trust the answer).

## 7. Key design decisions and trade-offs

- **Access filtering happens before ranking, not after** — slightly more
  complex to implement (the vector store or its wrapper needs to support
  pre-filtering), but closes a real leakage path that post-filtering
  doesn't.
- **Re-index on document change, not on a fixed schedule alone** —
  trades ingestion-pipeline simplicity for correctness; a schedule-only
  approach risks serving outdated policy as if current.
- **Citations are mandatory, not optional** — a design choice that
  sometimes produces a less fluent-sounding answer (one that explicitly
  says "per §4.2...") in exchange for auditability. In a banking context,
  this trade favors auditability every time.

## 8. Technology choices and why

Deliberately unspecified — vector store, embedding model, and generation
model should be chosen based on what Meridian Bank (fictional) is
permitted to operate (data residency, vendor approval) rather than
prescribed by this reference.

## 9. Security and compliance considerations

- Per-document access control must be preserved through chunking and
  embedding — a chunk's metadata needs to carry its source document's
  access group, not just its text.
- The embedding model and vector store should be evaluated for whether
  they're permitted to process the document classification involved
  (e.g., can an embedding model that's a third-party API process
  confidential internal policy text, or does it need to be self-hosted?)
  — a real decision for Meridian Bank's security team, not assumed here.
- The audit log (query + retrieved chunks + answer) is itself a
  compliance record and needs the same protections as any other.

## 10. Scalability and reliability considerations

Retrieval latency scales with vector-store size and top-*k*; a reranking
step (optional, per Academy Lesson 2) adds latency but can improve
answer quality enough to be worth it for a slower-but-higher-stakes
internal tool. Ingestion-on-change (§7) needs to handle a burst of
document updates (e.g., an annual policy refresh) without falling behind.

## 11. Failure modes and mitigations

| Failure | Mitigation |
|---|---|
| Retrieval returns no relevant chunks | Answer explicitly says so ("I couldn't find this in the handbook") rather than the model guessing from general knowledge |
| Embedding/vector-store outage | System degrades to "temporarily unavailable," never silently falls back to ungrounded generation |
| Stale index after a policy change | Ingestion is change-triggered (§7), plus a visible "last updated" timestamp on every answer |
| Access-group metadata missing on a chunk | Chunk is excluded from retrieval by default (fail closed, not open) |

## 12. Governance and human-in-the-loop checkpoints

This system is explicitly assistive, not decision-making — it never
auto-executes anything, only surfaces grounded information for an
employee to use in their own judgment (consistent with ARC-001 §12). No
human-review gate is needed on the retrieval/answer path itself *because*
the system takes no action — it only informs. If a future version were
extended to take any action based on retrieved content, that would
require the human-review-gate pattern from ARC-001.

## 13. Related Academy lessons and Masterclasses

- Academy: *RAG Architecture* (`ai-solution-architecture-02-rag-architecture`, draft) — this document is that lesson's pattern applied concretely
- Academy: *AI Solution Architecture Fundamentals* (`ai-solution-architecture-01-fundamentals`, draft) — the general five-layer model this extends
- Related Masterclass: none yet — no verified video exists for this topic

## 14. Status and open questions

**Status: draft, not reviewed, not public.** Open questions for Dan's
review: is "re-index on document change" realistic for Meridian Bank's
(fictional) actual document-management system, or does it assume
change-notification capability that may not exist? Should access-group
scoping be modeled as a single flat group per document, or does it need
to support multiple overlapping groups (e.g., "underwriting" AND
"compliance")?

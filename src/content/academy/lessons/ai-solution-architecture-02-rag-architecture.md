---
id: "ai-solution-architecture-02"
courseSlug: "ai-solution-architecture"
lessonNumber: 2
slug: "rag-architecture"
title: "RAG Architecture"
summary: "How Retrieval-Augmented Generation lets a model answer from your own documents instead of its training data — the ingestion pipeline, the retrieval pipeline, and why retrieval quality decides everything downstream."
difficulty: "intermediate"
estimatedMinutes: 18
learningObjectives:
  - "Describe the two separate pipelines a RAG system needs: ingestion and retrieval"
  - "Explain why retrieval quality is usually the real bottleneck, not the generation model"
  - "Identify why citations/grounding matter more in a banking context than in a general-purpose chatbot"
status: "draft"
locale: "en"
translationsAvailable: ["en"]
relatedCompetencies: ["Artificial Intelligence", "System & Solution Architecture"]
relatedProjects: []
---

> **Editorial note (visible only in this draft, not shown to site visitors):**
> Second of three initial Masterclass-aligned lesson packages drafted for
> Phase 2 (brief §9: AI Solution Architecture Masterclasses 001–003).
> `status: draft` — excluded from every public route until reviewed and
> approved (Authoring Guide §3). No `relatedMasterclassId`/
> `youtubeVideoId` is set — the corresponding video has not yet been
> recorded or verified, so nothing is linked rather than linking to a
> fabricated placeholder. All examples below use a fictional institution
> ("Meridian Bank") and a fictional document set — no real client,
> employer, or confidential information is referenced.

## Feynman Explanation

A language model's training data is like a brilliant colleague who read
an enormous amount a while ago but has never seen your company's actual
filing cabinet. If you ask them a question about your bank's internal
underwriting policy, they'll either admit they don't know, or — worse —
guess confidently and sound just as sure as when they're right.
Retrieval-Augmented Generation (RAG) is the fix: before the colleague
answers, a librarian hands them the three or four most relevant pages
from the actual filing cabinet, and they're asked to answer *using those
pages*, citing which one each claim came from. The model's reasoning
ability is still doing the work — it just isn't reasoning from memory
alone anymore.

## Technical Explanation

RAG is really two separate pipelines that happen to share a vector store:

**1. Ingestion pipeline** (runs ahead of time, re-run on a schedule or
when source documents change):

- **Chunking** — splitting source documents into pieces small enough to
  fit usefully into a model's context window, but large enough to still
  make sense on their own. Chunk size is a real trade-off: too small and
  a chunk loses surrounding context (a table row with no header); too
  large and irrelevant text dilutes what's retrieved.
- **Embedding** — converting each chunk into a vector (a list of numbers)
  that represents its meaning, via an embedding model. Chunks with
  similar meaning end up with vectors that are close together
  mathematically.
- **Indexing** — storing those vectors in a vector store, alongside the
  original text and metadata (source document, section, date) needed to
  cite it later.

**2. Retrieval pipeline** (runs on every user query):

- **Query embedding** — the user's question is embedded the same way the
  chunks were.
- **Similarity search** — the vector store returns the top-*k* chunks
  whose vectors are closest to the query's vector.
- **Reranking (optional)** — a second, more precise (and more expensive)
  model re-scores those top-*k* candidates, since fast vector search
  alone sometimes surfaces chunks that are topically similar but not
  actually the best answer.
- **Context assembly** — the selected chunks are formatted into the
  prompt sent to the generation model, usually with explicit instructions
  to answer only from the provided context and to cite which chunk
  supports each claim.
- **Generation** — the model produces the final answer, grounded in (and
  ideally citing) the retrieved chunks.

**The bottleneck is almost always retrieval, not generation.** A capable
model given the wrong three chunks will confidently answer the wrong
question. Teams that only tune prompts and never evaluate retrieval
quality on its own tend to plateau — retrieval needs its own evaluation
(does the right chunk even show up in the top-*k*?), separate from
whether the final answer "sounds good."

## Architecture Diagram

```
Ingestion (offline / scheduled):
Source Documents ──► Chunking ──► Embedding ──► Vector Store

Retrieval (per query):
User Query ──► Query Embedding ──► Vector Store Search (top-k)
                                          │
                                          ▼
                                 Reranker (optional)
                                          │
                                          ▼
                              Context Assembly + Prompt
                                          │
                                          ▼
                               Generation Model (LLM)
                                          │
                                          ▼
                         Grounded Answer + Source Citations
```

## Banking / FinTech Use Case

**Fictional example.** Meridian Bank — fictional, for illustration only —
has an internal underwriting handbook that loan officers currently search
manually. A RAG-based internal assistant lets an officer ask "what's the
debt-to-income threshold for a secondary-residence mortgage?" and get an
answer grounded in the actual handbook text, with a citation back to the
specific section. This matters more in banking than in a general-purpose
chatbot for a concrete reason: **an answer with no citation is
unauditable.** If a loan officer acts on an AI-generated summary of
policy, Meridian needs to be able to show, after the fact, exactly which
document and section that summary came from — not just trust that the
model "probably" got it right. Grounding and citation aren't a nice UX
touch here; they're what makes the system usable in a regulated
environment at all.

## Terminology

- **Chunking** — splitting a document into smaller pieces for embedding
  and retrieval.
- **Embedding** — a numeric vector representation of text's meaning,
  produced by an embedding model.
- **Vector store** — a database optimized for finding the stored vectors
  closest to a given query vector.
- **Top-*k* retrieval** — returning the *k* most similar chunks to a query.
- **Reranker** — a second-pass model that re-scores retrieved candidates
  for relevance, more precisely (and expensively) than vector search alone.
- **Grounding** — generating an answer that's explicitly tied to, and
  verifiable against, retrieved source content, rather than the model's
  general training data.

## Practical Example / Exercise

Imagine a fictional policy document has a table listing interest-rate
tiers by credit-score band, where the column headers are on one page and
the data rows continue onto the next. If your chunking splits strictly by
page length, what could go wrong when a chunk containing only the data
rows (no header row) is retrieved on its own? What's one chunking
strategy that would avoid this specific failure?

## Quiz

1. Why can a RAG system still produce a wrong answer even when the
   generation model itself is highly capable?
2. What's the practical difference between evaluating "does the final
   answer sound right" versus evaluating "did the retriever return the
   right chunk" — and why does a mature RAG system need both?

## Key Takeaways

- RAG is two pipelines (ingestion and retrieval), not one — and they fail
  independently.
- Retrieval quality usually matters more than which generation model you
  use; a great model with the wrong context still gives a wrong answer.
- In a regulated context like banking, grounding and citation are what
  make an AI-generated answer auditable, not just plausible-sounding.

## References

No external sources cited — this lesson describes general, widely-used
RAG architecture practice rather than summarizing any single proprietary
source.

## Related Competencies

Artificial Intelligence · System & Solution Architecture

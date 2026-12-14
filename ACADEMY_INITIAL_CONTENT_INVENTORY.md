# Academy Initial Content Inventory

This is an inventory and numbering plan only — **no new lesson content was created or published** as part of this document, per the Phase 1.1 brief's explicit instruction ("ChatGPT will prepare the educational content separately using the Academy Authoring Guide" / "Do not generate or publish new educational content without my approval"). It exists so Dan (and ChatGPT, when it prepares the actual Markdown files) can see exactly where each proposed lesson would slot into the existing content model, and so any numbering conflicts are caught before new files are created.

## 1. YouTube verification — not completed, flagged honestly

The brief asked for "a verified matching YouTube video URL, if available" for each proposed lesson, based on the actual public videos at `https://www.youtube.com/@brse_master`.

**This could not be done in this pass.** Two attempts to fetch the channel (its public RSS feed, and its `/videos` page) were both blocked before reaching YouTube, with the fetch tool reporting a `PROVENANCE_REQUIRED` policy refusal — a permission request for that external URL was not answered in time, so the fetch was never actually sent. A web search for the channel also returned nothing relevant (the handle is too small/obscure to be indexed by general search).

**Every row below marks YouTube verification as "Not verified."** No video ID, title match, or URL is asserted for any lesson — inventing one would violate the brief's explicit "do not fabricate... video IDs" instruction. To fill this in, either:
- Approve the external fetch and ask for this inventory to be regenerated with the channel actually checked, or
- Share the specific video URLs directly (e.g., "the Generative AI lesson should use `https://www.youtube.com/watch?v=XXXXXXXXXXX`"), which can be dropped straight into the relevant lesson's `youtubeVideoId` frontmatter field per the Authoring Guide.

## 2. Existing content — investigated

Only one lesson file exists in the repository today:

| Field | Value |
|---|---|
| File | `src/content/academy/lessons/financial-ai-fundamentals-01-what-makes-financial-ai-different.md` |
| `id` | `financial-ai-fundamentals-01` |
| `courseSlug` | `financial-ai-fundamentals` |
| `lessonNumber` | `1` |
| `slug` | `what-makes-financial-ai-different` |
| `title` | "What Makes Financial AI Different From General AI" |
| `status` | `draft` (correctly excluded from every public route — confirmed by the smoke test in the Release Readiness Report) |
| `youtubeVideoId` | none set |

Per the brief's explicit instruction ("Preserve the existing draft lesson and its ID unless a content migration is explicitly approved"), **this lesson is left exactly as-is.** It is not renumbered, not renamed, not migrated. It is the reason the Financial AI Fundamentals course already occupies `lessonNumber: 1` — which is directly relevant to the conflict flagged below.

## 3. Numbering conflict — found and resolved by proposal

The brief's proposed lesson list for **Financial AI Fundamentals** starts at "Lesson 001 — Artificial Intelligence." The existing draft lesson above **already occupies `lessonNumber: 1`** in that same course, with an unrelated topic ("What Makes Financial AI Different From General AI"). If a new lesson file were created with `lessonNumber: 1` in the same course, `scripts/validate-content.mjs` / `src/lib/academy.ts` would correctly reject it as a duplicate lesson number within a course (this validation was verified working in the Release Readiness Report).

**Proposed resolution (pending approval, not yet acted on):** keep the existing draft lesson at `lessonNumber: 1`, and number the three new Financial AI Fundamentals lessons starting at `2` instead of `1`. This preserves the existing lesson's identity exactly as instructed, while still giving the three new lessons a clean, conflict-free sequence. No other proposed course has an existing lesson, so System Design and AI Solution Architecture can both start at `lessonNumber: 1` with no conflict.

## 4. Proposed lesson inventory

| Course slug | Proposed lesson ID | # | Proposed slug | Existing file? | YouTube | Content availability | Recommended next action |
|---|---|---|---|---|---|---|---|
| `financial-ai-fundamentals` | `financial-ai-fundamentals-01` | 1 | `what-makes-financial-ai-different` | **Yes** — already exists, `status: draft` | Not verified | Draft content exists, unpublished | No action — preserve as-is per brief |
| `financial-ai-fundamentals` | `financial-ai-fundamentals-02` | 2 *(renumbered from the brief's "001" to avoid the conflict in §3)* | `artificial-intelligence` | No | Not verified | Not started | ChatGPT drafts lesson Markdown per the Authoring Guide; Dan reviews before `status: published` |
| `financial-ai-fundamentals` | `financial-ai-fundamentals-03` | 3 *(renumbered from "002")* | `generative-ai` | No | Not verified | Not started | Same as above |
| `financial-ai-fundamentals` | `financial-ai-fundamentals-04` | 4 *(renumbered from "003")* | `large-language-model` | No | Not verified | Not started | Same as above |
| `system-design` | `system-design-01` | 1 | `system-design-fundamentals` | No | Not verified | Not started | No conflict — ChatGPT can draft directly at lesson 1 |
| `system-design` | `system-design-02` | 2 | `screen-design` | No | Not verified | Not started | No conflict |
| `ai-solution-architecture` | `ai-solution-architecture-01` | 1 | `ai-solution-architecture-fundamentals` *(not the bare course slug, to keep the resulting URL `/academy/ai-solution-architecture/ai-solution-architecture-fundamentals` unambiguous rather than repeating the same word twice)* | No | Not verified | Not started | No conflict |
| `ai-solution-architecture` | `ai-solution-architecture-02` | 2 | `rag-architecture` | No | Not verified | Not started | No conflict |

All seven proposed IDs, slugs, and lesson numbers were checked against `src/content/academy/courses.ts` (all three `courseSlug` values exist in the catalog) and against the one existing lesson file (no other ID/slug/number collisions beyond the one flagged in §3).

## 5. Alignment with existing planned-curriculum preview text

For reference, each affected course's existing `plannedTopics` (the honest "coming soon" bullets already shown on the course page, written during Phase 1) already anticipates roughly this content, so these proposed lessons are a natural fit rather than a new direction:

- **Financial AI Fundamentals** already lists "What makes Financial AI different from general AI" (the existing draft lesson), "Common Financial AI use cases," and "Data considerations specific to finance." The three newly proposed lessons (Artificial Intelligence, Generative AI, Large Language Model) read as foundational building blocks underneath those topics rather than a departure from them.
- **System Design** already lists "Screen and API design fundamentals" among its planned topics — directly consistent with the proposed "System Design Fundamentals" and "Screen Design" lessons.
- **AI Solution Architecture** already lists "Architecture patterns for AI-powered systems" and "RAG system design basics" — directly consistent with the proposed "AI Solution Architecture" and "RAG Architecture" lessons.

No change to `courses.ts`'s `plannedTopics` is proposed or needed at this stage.

## 6. What happens next

This inventory does not create any lesson files. Once Dan approves specific lessons (and either supplies real YouTube video URLs or confirms a lesson should ship without one for now), ChatGPT prepares the actual Markdown + frontmatter per `ACADEMY_CONTENT_AUTHORING_GUIDE.md`, using the exact `id` / `courseSlug` / `lessonNumber` / `slug` values proposed above (or an explicitly revised set, if Dan prefers different numbering). Each new file should be created with `status: "draft"` first and only flipped to `"published"` after review, per the existing publishing workflow.

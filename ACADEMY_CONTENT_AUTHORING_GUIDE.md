# Financial AI Academy — Content Authoring Guide

This guide explains how to add or update a course or a lesson in the Dan Tran — Financial AI Academy **without editing any shared UI component**. It covers both pieces of the content architecture: the course catalog (typed TypeScript) and lesson content (Markdown with YAML frontmatter).

It's written so you can either do this yourself directly in the repository, or hand the relevant file(s) to Claude (or another engineer) with the instruction "add/update this lesson following the Academy authoring guide" — nothing else needs to change for it to show up correctly.

---

## 1. The two kinds of Academy content

| | Where it lives | Format | Who edits it |
|---|---|---|---|
| **Course catalog** (the 12 tracks, their titles, descriptions, category, planned-topics preview) | `src/content/academy/courses.ts` | Typed TypeScript | Rare — only when adding/renaming/reordering a track |
| **Lessons** (the actual long-form educational content inside a track) | `src/content/academy/lessons/*.md` | Markdown + YAML frontmatter | Regularly — this is the normal way new content gets added |

You will almost always be adding or editing a **lesson** (a `.md` file). Adding a brand-new **course** is rarer and described in §5.

## 2. Adding a new lesson — step by step

1. **Pick the course it belongs to.** Open `src/content/academy/courses.ts` and find the course's `slug` (e.g. `financial-ai-fundamentals`). Your lesson's `courseSlug` frontmatter field must match this exactly, or the validator will reject it.
2. **Create a new file** in `src/content/academy/lessons/`. Name it descriptively, e.g. `financial-ai-fundamentals-02-common-use-cases.md`. The filename itself doesn't drive any behavior (the `slug` field does), but a consistent `course-NN-short-title.md` pattern keeps the folder readable.
3. **Fill in the frontmatter.** Copy the block below and the example lesson already in the repo (`src/content/academy/lessons/financial-ai-fundamentals-01-what-makes-financial-ai-different.md`) as a working template.

```yaml
---
id: "financial-ai-fundamentals-02"          # stable, unique across ALL lessons — never reuse
courseSlug: "financial-ai-fundamentals"     # must match a slug in courses.ts
lessonNumber: 2                             # unique within this course; controls lesson order
slug: "common-use-cases"                    # becomes the URL: /academy/financial-ai-fundamentals/common-use-cases
title: "Common Financial AI Use Cases"
summary: "A one- to two-sentence summary shown on course/lesson cards."
difficulty: "beginner"                      # "beginner" | "intermediate" | "advanced"
estimatedMinutes: 15
learningObjectives:
  - "First concrete thing the learner should be able to do after this lesson"
  - "Second objective"
youtubeVideoId: ""                          # optional — see §4. Omit the field entirely if there's no video yet
relatedMasterclassId: ""                    # optional (Phase 2) — see §4a. Takes priority over youtubeVideoId
relatedLessonIds: []                        # optional (Phase 2) — see §4b. Other lesson `id`s worth reading next
status: "draft"                             # "planned" | "draft" | "published" | "archived" — see §3
locale: "en"
translationsAvailable: ["en"]               # only list locales that ACTUALLY have a finished translation
publishedDate: ""                           # optional — fill in only once status becomes "published"
relatedCompetencies: ["Financial Domain Expertise"]   # optional, free-text, matched to Core Competency names
relatedProjects: []                         # optional
---

## Feynman Explanation

Explain the concept the way you'd explain it to a smart non-expert — an
analogy or plain-language framing, no jargon.

## Technical Explanation

The precise, technically accurate version — definitions, mechanisms,
caveats.

## Architecture Diagram

Optional. See §4c for how to include one safely — a hosted image or a
fenced code block, never raw HTML or a `data:` URI.

## Banking / FinTech Use Case

A concrete scenario grounded in actual banking/FinTech practice.

## Terminology

A short list of key terms introduced in this lesson, each with a
one-line plain-language definition.

## Practical Example / Exercise

A worked example, code snippet, table, or hands-on exercise the learner
can try themselves.

## Quiz

1. A question testing the first learning objective.
2. A question testing the second.

## Key Takeaways

- The 2-4 things a learner should remember after this lesson, even if
  they forget everything else.

## References

- Cite your sources, or state this is original content.

## Related Competencies

Comma- or middle-dot-separated list matching the Core Competency names.
```

**This heading structure is a recommended template, not an enforced schema.** The lesson body is rendered as one Markdown→HTML blob (§9) — there is no per-section validation, so any heading you omit simply doesn't appear on the page (graceful degradation, never an empty heading or a "coming soon" placeholder for content that doesn't exist yet). Use whichever of the headings above actually fit the lesson; don't pad one out with filler just to tick a box. Never invent content for a section just because the template suggests it — if there's no real banking use case or no real exercise to include yet, leave that heading out entirely rather than writing a vague placeholder.

4. **Required fields** (the validator rejects the lesson if any are missing): `id`, `courseSlug`, `lessonNumber`, `slug`, `title`, `summary`, `difficulty`, `estimatedMinutes`, `status`, `locale`.

5. **Leave `status: "draft"` until it's actually ready to go live.** A draft lesson is invisible everywhere on the public site — it won't appear in the course's lesson list, won't get its own route generated, won't appear in the sitemap, and visiting its URL directly returns a 404. This is enforced by the code that loads lessons (`src/lib/academy.ts`), not just a convention, so there's no way for a draft to accidentally leak onto the live site.

6. **Validate before publishing.** Run:

   ```
   npm run validate:content
   ```

   This checks every lesson file for missing fields, invalid `status`/`difficulty`/`locale` values, an unknown `courseSlug`, and duplicate `id` / `slug` / `lessonNumber`. Fix anything it flags before moving on.

7. **Preview it.** The published-only filter (`getPublishedLesson` in `src/lib/academy.ts`) applies the same way in `next dev` as it does in production — a lesson's URL returns a 404 while its `status` is `draft`, by design, so there is no "preview mode" that bypasses this. To actually see the rendered page while reviewing, either (a) temporarily change `status` to `"published"` in your local working copy only, run `npm run dev`, open `http://localhost:3000/academy/<courseSlug>/<slug>`, and change it back to `"draft"` before committing/pushing, or (b) review the Markdown body on its own (e.g. in an editor's Markdown preview, or by eye) without needing the full page chrome — sufficient for checking prose, headings, and the table/quiz formatting. Never leave `status: "published"` set after a local preview unless the content has actually been approved to go live.

8. **Publish it.** Once the content is reviewed and approved, change `status: "draft"` to `status: "published"` and fill in `publishedDate` (format: `"YYYY-MM-DD"`). That's it — no other file needs to change. The course catalog page, the course detail page, and the sitemap will all pick it up automatically on the next build, because course status and lesson counts are computed live from the actual lesson files, never hardcoded.

## 3. Content status values, explained

| Status | Meaning | Visible on the public site? |
|---|---|---|
| `planned` | Topic is on the roadmap; no file exists yet (this is really just the absence of a lesson file — there's no `status: planned` lesson file in practice; it's what a course shows when it has zero lesson files at all) | N/A — no file to show |
| `draft` | A lesson file exists and is being written or reviewed | **No** — fully excluded from all public routes and the sitemap |
| `published` | Reviewed, approved, and live | **Yes** |
| `archived` | Was published, now intentionally retired | **No** — same exclusion as draft (not currently surfaced anywhere, reserved for future use) |

**Never set a lesson to `published` without having actually reviewed its content.** The brief this Academy was built under is explicit that AI-generated technical lessons must not be published without the site owner's approval — the `draft` status is exactly the mechanism for holding content back until that approval happens.

## 4. Adding a video to a lesson

Set `youtubeVideoId` to the video's ID (the part after `v=` in a YouTube URL, e.g. `dQw4w9WgXcQ`). The lesson page will render a click-to-load embed: a thumbnail and play button are shown first, and the actual YouTube iframe (using `youtube-nocookie.com`) only loads once the visitor clicks — so no video loads or tracks anything until someone actively chooses to watch it. If a lesson has no video yet, simply omit the `youtubeVideoId` field (or leave it as an empty string) — the lesson page handles a missing video gracefully and shows no video section at all.

**Never fabricate a video ID.** Only add one once a real, verified video exists for that lesson.

### 4a. `relatedMasterclassId` — linking to the Masterclass registry (Phase 2)

As of Phase 2, a lesson's video can instead be set by reference to the central Masterclass registry (`src/content/masterclasses/entries.ts` — see that file's own header comment for the entry format) rather than by repeating a raw `youtubeVideoId` in every lesson that shares a video. Set `relatedMasterclassId` to a real entry's `id` (e.g. `"ai-solution-architecture-001"`); `resolveLessonVideo()` (`src/lib/lessonVideo.ts`) looks it up and **takes it over `youtubeVideoId` whenever both are set**, so there's one source of truth for that video's metadata instead of two that can drift apart. If the referenced masterclass entry doesn't exist (wrong id, or the entry hasn't been added yet), the lesson simply shows no video — it never falls through to a stale or fabricated one.

Use the older `youtubeVideoId` field directly only for a lesson-specific video that isn't (and won't be) part of the Masterclass Library. For anything that is or could become a masterclass, prefer `relatedMasterclassId`.

### 4b. `relatedLessonIds` — cross-course "Related lessons" (Phase 2)

Set `relatedLessonIds` to a list of other lessons' `id` values (not slugs) that are genuinely useful next reading — this is separate from the automatic prev/next sequential navigation within the same course, and is meant for cross-course connections a learner wouldn't otherwise discover. `getRelatedLessons()` (`src/lib/academy.ts`) resolves each id to a real, **published** lesson and silently drops any that don't resolve (wrong id, or a lesson that's still draft/archived) — never a broken link, and never a link to content a visitor can't actually reach. Don't list a lesson's own id in its own `relatedLessonIds` (the validator flags this).

### 4c. Architecture diagrams — what's safe to embed

There's no dedicated diagram component — a diagram is just lesson body content, same as any other Markdown. Two options both pass the sanitizer (§9):

- **A hosted image**: `![Architecture diagram: ...](https://...)` — the `src` must be a real `http(s)` URL (the sanitizer strips `data:` URIs, so a diagram can't be inlined as base64).
- **A fenced code block** for a simple text-based diagram (ASCII art, or a sequence like `Client → API Gateway → Service → Database`) — renders as preformatted text, always safe, no external asset needed.

Raw `<svg>`/`<img onerror=...>`/`<iframe>` or any other inline HTML in the Markdown body is stripped by the sanitizer regardless (§9) — don't rely on it for a diagram.

## 5. Lesson translations — currently deferred (corrected in Phase 1.1)

**An earlier version of this guide suggested creating a second lesson file per translated locale (e.g. a `-ja` suffixed `id`, with its own `locale` field) and wiring it to the English original via `translationsAvailable`. That approach does not actually work with the current site architecture, and the instruction has been removed rather than left to mislead a future author.**

Here's the real constraint: the whole site's locale switching (`useLanguage()` / the EN·VI·JA·ZH buttons in the header) is **client-side only** — the active locale lives in the visitor's browser (`localStorage`), not in the URL and not on the server. Every page, including every lesson page, is server-rendered once in English (`getServerSnapshot()` always returns `"en"`), and only the short UI labels around the content (buttons, headings like "Learning objectives") get swapped client-side after the page loads. The lesson's actual HTML body, by contrast, is rendered server-side from one specific Markdown file chosen by `courseSlug` + `slug` alone — the server has no way to know the visitor's locale preference at that point, because that preference doesn't exist yet until client-side hydration.

So even if you did create a second file with a locale-suffixed slug, it would just become a second, disconnected lesson at its own separate URL — visiting the *original* lesson's URL with the site set to Japanese would still render the English body, because nothing in the routing or rendering path ever looks up a translated sibling. The lesson validator wouldn't catch this (different slugs don't collide), which is exactly why it was easy to miss in Phase 1: it passes `validate:content` and the build, but doesn't do what the instruction implied.

**What actually works today:** author every lesson in English only. Leave `translationsAvailable: ["en"]`. The `fallbackLanguageNotice` banner (already implemented in `LessonDetailClient.tsx`) correctly tells a non-English visitor they're seeing an English fallback — that part of the mechanism is honest and doesn't need to change. What's deferred is any way to actually swap in translated lesson *content*.

**What would need to change to really support this** (a Phase 2+ architecture item, not something to attempt piecemeal per-lesson): locale-aware routing (e.g. `/ja/academy/...` segments, or an equivalent mechanism that lets the server know the visitor's locale before it renders), plus a lookup that can resolve "this course + this slug + this locale" to the right file, falling back to English when no translation exists yet. Until that exists, don't create locale-suffixed lesson files — they won't be reachable through normal navigation and will just be confusing dead routes.

## 6. Adding a Masterclass registry entry (Phase 2)

The Masterclass Library (`/masterclasses`) and the Academy's `relatedMasterclassId` field (§4a) both read from one typed registry, so a video only needs to be entered once no matter how many lessons reference it.

| | Where it lives | Format |
|---|---|---|
| **Series** (the named groupings — System Design, Financial AI, AI Solution Architecture, Requirements Engineering, Cloud Architecture, Other Professional Development) | `src/content/masterclasses/series.ts` | Typed TypeScript |
| **Entries** (individual videos) | `src/content/masterclasses/entries.ts` | Typed TypeScript array |

1. **Confirm the video is real and verified.** Only a video that actually exists and is actually published on the channel gets `status: "published"`. **Never fabricate a `youtubeVideoId`, `publishedAt` date, duration, or title** — this is the same rule as lesson videos (§4), just enforced at the registry level instead of per-lesson. If a masterclass is planned but no video exists yet, use `status: "planned"` and leave `youtubeVideoId` empty.
2. **Copy the import-template comment block at the top of `entries.ts`** — it shows the exact object shape (`id`, `seriesId`, `masterclassNumber`, `slug`, `title`, `summary`, `youtubeVideoId`, `publishedAt`, `durationSeconds`, `language`, `thumbnail`, `relatedCourseId`, `relatedLessonId`, `relatedCompetencies`, `tags`, `status`) and append a real entry to the `MASTERCLASS_ENTRIES` array.
3. **`id` convention**: `<seriesId>-<3-digit number>`, e.g. `"ai-solution-architecture-001"` — stable and never reused, even once a video is archived.
4. **Optional cross-links**: `relatedCourseId` (a course slug from `courses.ts`) and `relatedLessonId` (a lesson `id`) connect the masterclass card to "View course" / "Read the Academy lesson" links — leave either blank rather than guessing a plausible-looking id.
5. **Validate**: `npm run validate:content` now also checks the Masterclass registry — duplicate `id`, duplicate `(seriesId, slug)`, duplicate `youtubeVideoId` (so the same video is never listed twice), an unknown `seriesId`/`relatedCourseId`/`relatedLessonId`, and a `published` entry missing `youtubeVideoId`/`publishedAt`.
6. **Only `published` entries are ever shown publicly** (`/masterclasses`, any `relatedMasterclassId` lookup) — `planned`/`draft`/`archived` entries exist in the registry but are invisible on the live site, the same draft/publish separation lessons already use (§3).

## 7. Adding a brand-new course (rare)

1. Open `src/content/academy/courses.ts`.
2. Add a new entry to the `COURSES` array:

```ts
{
  slug: "new-course-slug",
  order: 13,
  // Phase 1.1: the catalog uses 4 categories, not the original 3. Pick
  // whichever actually fits — don't invent a 5th without updating
  // CATEGORIES in AcademyCatalogClient.tsx and categoryLabels in all 4
  // locale files to match.
  category: "Finance Foundations", // | "System Architecture" | "Artificial Intelligence" | "Governance & Consulting"
  title: "New Course Title",
  description: "One-sentence description shown on the catalog card.",
  plannedTopics: [
    "Honest bullet describing a planned topic — not a lesson title presented as already written",
    "Another planned topic",
  ],
  // Optional: other course slugs that are genuinely sequential prerequisites
  // (e.g. a course that assumes a prior one's concepts). Only set this for
  // real, obvious dependencies — never fabricated to make the curriculum
  // look more structured than it is.
  // prerequisites: ["requirements-engineering"],
}
```

3. That's it — no page, route, or component needs to change. `/academy/new-course-slug` will work automatically (its route is generated from every entry in `COURSES` via `generateStaticParams`), and it will show the honest "no lessons published yet" empty state with your `plannedTopics` as a curriculum preview until you add lesson files for it.
4. Do not mark a new course `prioritized: true` unless the site owner has actually said that track should be built first — this field only affects a visual "Starting First" badge in the "Featured Learning Tracks" section, but it is a real claim about priority.

## 8. What never needs to change when you add content

Adding or editing a lesson or course **never requires touching**: `src/components/academy/*.tsx`, `src/app/academy/**/*.tsx`, `src/lib/academy.ts`, or any shared UI component (`Card`, `StatusLabel`, etc.). If you find yourself needing to edit one of those files just to get a new lesson to show up correctly, something is wrong — check your frontmatter against §2 first, and run `npm run validate:content` to see the exact issue.

Likewise, adding a Masterclass registry entry (§6) never requires touching `src/components/masterclasses/*.tsx`, `src/app/masterclasses/page.tsx`, or `src/lib/masterclasses.ts` — the Masterclass Library page, its series/course filters, and the homepage's latest-masterclasses section (once built) all read live from `entries.ts`/`series.ts`.

## 9. Security assumptions — what the rendering pipeline does and doesn't protect against

A lesson's Markdown body is converted to HTML (`marked`) and then run through a strict allowlist sanitizer (`sanitize-html`, configured in `src/lib/academy.ts`'s `LESSON_HTML_SANITIZE_OPTIONS`) before it's ever rendered on the page. This strips anything not explicitly allowed — scripts, inline event handlers (`onclick`, `onerror`, ...), `<iframe>`/`<form>`/`<style>` tags, `javascript:`/`data:` URIs — regardless of whether it came from genuinely hostile input or an honest copy-paste accident. `scripts/test-markdown-security.mjs` (`npm run test:security`) exercises this against a set of known-hostile fixtures and a "legitimate formatting still works" negative control, and should stay green.

What this does **not** mean: lesson files are still trusted-author content, not a public submission mechanism. There is no workflow in Phase 1 (or planned) for an external visitor to submit lesson content — every `.md` file under `src/content/academy/lessons/` is written by Dan or by Claude/ChatGPT working on Dan's behalf, reviewed, and committed to the repository like any other source file. The sanitizer is defense-in-depth for that trusted-but-not-infallible authoring process (an AI-assisted draft copy-pasting a hostile snippet from somewhere, a typo that happens to look like markup, a future contributor), not a defense against a public attacker submitting lessons directly.

**Draft status is a routing boundary, not a confidentiality boundary.** A `draft` or `archived` lesson is correctly kept off every public route (§3), but the file itself still sits in the repository, which may be public. Never put anything in a lesson file — draft or published — that would be a problem if someone read the raw Markdown source directly (confidential client information, unverified claims, secrets, credentials). This applies to every content file in the repo, not just lessons.

## 10. Quick reference — commands

```
npm run validate:content   # validate every lesson file's frontmatter
npm run test:security       # run the Markdown-rendering security fixtures
npm run test:youtube        # run the YouTube-feed integration fixtures (mocked, no network)
npm run dev                 # local dev server — draft lessons still 404 here too (see §2 step 7)
npm run build                # full production build (also runs TypeScript checking)
npm run test:smoke          # builds + starts a production server + checks key routes, incl. that drafts 404
npm run test:e2e             # builds + starts a production server + runs the Playwright browser
                              # regression suite (see the release-readiness report §9) — slower,
                              # writes and removes its own temporary QA fixture lessons
npm run verify               # lint + typecheck + validate:content + test:security + test:youtube + build
```

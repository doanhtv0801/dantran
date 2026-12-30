# I18N Quality Report — Vietnamese Localization Round (2026-12)

Complements `docs/I18N_ARCHITECTURE.md` (the prior round's architecture decisions, unchanged this
round) with this round's additions: translation quality conventions, the new structural quality
gate, and what it does and doesn't catch.

## Glossary applied (unified terminology)

Per the brief's glossary, applied consistently across all newly-translated content this round:

| English | Vietnamese |
|---|---|
| Requirements Engineering | Kỹ thuật yêu cầu |
| Business Analysis | Phân tích nghiệp vụ |
| Solution Architecture | Kiến trúc giải pháp |
| System Design | Thiết kế hệ thống |
| Design Quality Engineering | Kỹ thuật chất lượng thiết kế |
| Root Cause Analysis | Phân tích nguyên nhân gốc rễ |
| Defect Analysis | Phân tích lỗi |
| Scope Management | Quản lý phạm vi |
| Task Management | Quản lý công việc |
| Project Management | Quản lý dự án |
| Financial Planning | Hoạch định tài chính |
| Financial AI | AI trong tài chính |
| AI Governance | Quản trị AI |
| Case Study | Dự án thực tế |
| Learning Roadmap | Lộ trình học tập |
| Solutions Lab | Phòng thí nghiệm giải pháp |

Deep/technical terms (RAG, LLM, Transformer, Vector Database, Embedding, Token, AI Gateway, etc.)
use bilingual notation on first use where the brief allows it (e.g. "Mô hình ngôn ngữ lớn (LLM)",
"Embedding (vector hóa)"), consistent with how the site's existing Vietnamese content already
handles deep technical vocabulary.

## Translation conventions established this round

- **`.vi.md` companion file pattern**: a Vietnamese translation of a Markdown lesson/document lives
  in a sibling file named `<original>.vi.md`, never by replacing the English original. Frontmatter
  overrides (`title`/`summary`/`learningObjectives`) are optional — an unset field falls back to the
  English original's value. This was already established for Academy lessons in a prior round; this
  round replicates the identical pattern for Architecture Library documents
  (`src/lib/architecture.ts`'s `getArchitectureEntryHtml(entry, locale)`).
- **ASCII diagrams stay in English** with an explanatory Vietnamese note immediately above them, in
  every translated document that contains one (8 of 11 translated Markdown files this round). This
  preserves box-drawing character alignment, which a translated diagram would break.
- **Dictionary sections for page chrome**: a page's surrounding UI text (headings, labels, nav,
  buttons) lives in `src/types/content.ts` + the four `src/lib/i18n/{en,vi,ja,zh}.ts` files, resolved
  via `useLanguage()`'s `t`. This round added three such sections: `architectureLibrary`,
  `designQualityHub`, `labDesignQualityPlatform`.
- **`ja`/`zh` get real translations, not English fallback** — confirmed and maintained for both new
  dictionary sections added this round, matching the codebase's existing convention (verified via
  the `zh.ts` corner-bracket `「」` quoting convention, used instead of nested straight double-quotes
  to avoid a JS string-literal syntax error — one was introduced and caught via `tsc --noEmit` during
  this round, then fixed).

## The new quality gate: `validate:i18n-keys`

`scripts/validate-i18n-keys.mjs`, wired into `npm run verify`, recursively collects every leaf key
path across all four locale `Content` objects and fails if any key exists in fewer than all 4
locales. Current result: **329 leaf key paths checked, 0 issues** (after allowlisting 4 keys that
`src/types/content.ts` marks genuinely optional — `blog.viewInEnglishLabel`,
`blog.viewInVietnameseLabel`, `blog.notYetTranslatedLabel`, `blog.notYetTranslatedBody` — because
the Insights blog is deliberately English/Vietnamese-only by design, not a translation gap).

**What this gate catches**: a future page/feature that adds a dictionary key to one locale's
`Content` object and forgets the other three.

**What this gate does NOT catch** (documented limitation, stated directly in the script's own
header comment): a page that bypasses the dictionary entirely and renders hardcoded English JSX
directly — exactly the shape of bug this round found three times (Architecture Library, Design
Quality Hub, Lab Design Quality Platform). That class of bug can only be caught by code review or a
broader static-analysis rule (e.g. an ESLint rule banning raw string literals in JSX within
components that import `useLanguage`), which was not built this round and is recommended as a
follow-up.

**What this gate deliberately does NOT check**: whether a non-English locale's value is a genuine
translation versus a copy of the English string. Several entries are intentionally identical across
locales (proper nouns, architecture IDs like "ARCH-001", brand names) per the brief's own
instruction that this is not automatically an error.

## Build-time verification

`npx tsc --noEmit` clean after every round of changes this session, including after:
- the Academy translation architecture (prior round, carried forward),
- the Architecture Library bilingual architecture + dictionary additions,
- the Lab Design Quality Platform dictionary addition,
- the `stripBrandPrefix` SEO fix,
- the `import type` fix to all 4 locale files + `src/lib/i18n/index.ts` (made for an unrelated
  reason — unblocking `validate-i18n-keys.mjs`'s direct `.ts` import under
  `node --experimental-strip-types`, which cannot resolve a value-style import of a
  type-only binding through the `@/` path alias).

`npm run build` succeeded after every round, 49 routes, unchanged route count throughout.

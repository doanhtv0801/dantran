# Dan Tran — Portfolio

A personal profile / portfolio site for Dan Tran (Trần Văn Doanh), built with Next.js (App Router) + TypeScript + Tailwind CSS, inspired by https://stevenha.vercel.app/.

## Features

- Single-page layout: Hero, About, Professional Highlights, Experience timeline, Core Expertise, Featured Case Studies, Personal AI Projects, Professional Strengths, Industry Experience, Education, Languages & Certifications, Career Direction, Contact.
- 4-language switcher: English, Vietnamese, Japanese, Chinese (persisted per-visitor in `localStorage`).
- Minimal, professional design with alternating light/dark sections, matching the reference site's style.
- Fully responsive (mobile menu, stacking grids).
- All content lives in `src/lib/i18n/{en,vi,ja,zh}.ts` — edit these files to change any text, no component changes needed.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## Before you deploy — things to double-check

1. **Portrait photo**: `public/portrait.png` is used in the Hero section. Swap the file (keep the same name, or update the path in `src/components/Hero.tsx`) if you want to change it.
2. **LinkedIn / YouTube links**: real URLs live in `src/lib/social.ts` — update them there if they ever change (they're not translated, so they're kept out of the per-language content files).
3. **Contact form**: the form currently opens the visitor's email client via a `mailto:` link (no backend required). If you'd rather receive submissions directly, wire it up to a form service (e.g. Formspree, Resend) or an API route.
4. **Favicon / metadata**: update `public/favicon.ico` and the `metadata` object in `src/app/layout.tsx` if you want custom social-share previews (Open Graph image, etc).

## Editing content

All page copy is centralized in `src/lib/i18n/`:

- `en.ts` — English (source of truth)
- `vi.ts` — Vietnamese
- `ja.ts` — Japanese
- `zh.ts` — Chinese (Simplified)
- `content.ts` (in `src/types/`) — the shared TypeScript type all four files must satisfy

Because everything is typed, editing a field (e.g. adding a new job under `experience.jobs`) in one language file will show a type error in the others until you add the matching field there too — this keeps all four languages in sync.

## Deploying

This is a standard Next.js app — the easiest path is [Vercel](https://vercel.com/new):

```bash
npx vercel
```

Or build and self-host:

```bash
npm run build
npm run start
```

## Confidentiality note

Per the source content, client names, internal system/project names, and other confidential project details have been intentionally omitted from the Experience and Case Studies sections. Please keep it that way when adding new entries.

# Analytics Readiness — Recommendation (Phase 2, brief §17)

**Status: a recommendation only. Nothing described below is active.** No
analytics provider, tracking script, or paid service has been added to
this codebase as part of this document — per the brief, that requires
Dan's explicit, separate approval. This is the "what and why," written so
that approval can be an informed yes/no rather than a blank check.

## What's actually being proposed

Four categories of visitor behavior worth measuring, once approved:

1. **Page visits** — which routes get traffic (homepage, `/academy`,
   `/masterclasses`, individual lessons, blog posts), and roughly how
   that traffic trends over time.
2. **Outbound YouTube clicks** — how often a visitor clicks through to
   watch a video (from the homepage's Latest Video card, a Masterclass
   Library card, or a lesson's embedded video), as a proxy for whether
   the video content is actually landing.
3. **Lesson navigation** — which Academy lessons get opened, and whether
   visitors use the prev/next or "related lessons" links, as a signal for
   which content is worth expanding first.
4. **LinkedIn / Facebook referral** — how much traffic the footer's
   social links and any cross-posted content actually send back to the
   site.

These four were chosen because they answer concrete, useful questions
("is anyone reading the Academy," "does the YouTube integration actually
drive traffic either direction") without needing anything more invasive
than what a privacy-respecting pageview/event tool already provides.

## What this explicitly does NOT include

- **No fabricated baseline.** There is no current traffic data to report
  — this document recommends a *way to start collecting* real numbers,
  it does not claim any numbers exist yet. Any dashboard or report built
  before real data exists must say so explicitly, not show an empty chart
  as if it were zero traffic (they're different claims).
- **No user-level tracking, fingerprinting, or cross-site tracking.** The
  four categories above are aggregate/event-level, not "track this
  specific visitor across sessions."
- **No paid service recommendation without a stated reason.** A simple,
  privacy-respecting, cookieless pageview tool (the general category —
  not naming a specific vendor here, since the right choice depends on
  budget and on what Dan is already comfortable approving) is sufficient
  for all four categories above. Nothing here requires a complex
  marketing-analytics suite.
- **No activation.** Adding the actual tracking script, creating an
  account with a provider, and wiring up event tracking are all
  explicitly **out of scope** for this document and for Phase 2 as a
  whole (brief §17, §23).

## Suggested approach, if/when approved

A privacy-respecting, cookieless analytics script (loaded after the
page's main content, not blocking render) that reports: pageviews per
route, a small set of custom events for outbound YouTube link clicks and
lesson-navigation clicks (prev/next, related lessons, "watch on
YouTube"), and referral source (so LinkedIn/Facebook traffic is visible
without needing UTM parameters hand-added to every post). This keeps the
four categories above measurable with one tool and one small integration,
rather than several separate trackers.

## What would need to happen to activate this

1. Dan picks (or approves a recommended) analytics provider.
2. A small script tag is added to `src/app/layout.tsx` (the same place
   the Person structured-data script already lives), consistent with
   this repo's "no API keys committed, only what the provider's own
   client-side snippet requires" pattern already used for the YouTube RSS
   integration (`src/lib/youtube.ts` — no API key, public feed only).
3. The four event categories above are wired to the specific UI elements
   they correspond to (YouTube links, lesson nav links).
4. This document is updated from "recommendation" to "implemented," with
   a note on what was actually activated and when.

None of step 1–4 has happened. This document exists so that decision can
be made deliberately, not folded into a routine content update.

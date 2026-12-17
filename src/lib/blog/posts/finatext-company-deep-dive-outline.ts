import { BlogPostEntry } from "@/types/blog";

// OUTLINE ONLY — not a full article draft. Status stays "draft" (not
// publicly reachable) until this outline is expanded into a full piece
// and then explicitly approved for publication, per the brief.
const post: BlogPostEntry = {
  slug: "finatext-company-deep-dive-outline",
  date: "2026-12-17",
  status: "draft",
  category: "company-deep-dive",
  relatedSlugs: ["japan-fintech-landscape"],
  relatedAcademyLinks: [
    { title: "Academy: AI Solution Architecture", href: "/academy/ai-solution-architecture" },
  ],
  translations: {
    en: {
      title: "Company Deep Dive 002 — Finatext: Financial Infrastructure (Outline)",
      excerpt:
        "A planned future article covering Finatext Holdings' embedded-finance infrastructure business — outline only, not yet a full draft.",
      tags: ["Company Deep Dive", "Outline", "Finatext", "Japan FinTech"],
      content: [
        {
          type: "quote",
          text: "This is an outline for a planned future article, not a complete draft. Sections below mark what the full piece will cover, with the public facts already verified for the research directory noted inline.",
        },
        {
          type: "list",
          items: [
            "Company overview — Finatext Holdings, Inc. (TSE Growth, ticker 4419), a holding company operating Finatext Ltd., Nowcast, and the Smartplus group of embedded-finance subsidiaries.",
            "Mission and positioning — \"reinventing finance as a service\" per public materials; verify exact phrasing from a primary source before drafting.",
            "Core business areas — embedded securities/brokerage, embedded insurance (Smartplus Short-Term Insurance), embedded credit (Smartplus Credit), market/alternative-data analytics (Nowcast).",
            "Product ecosystem — Smartplus ONE / Digital Wealth Manager (securities BaaS); to be expanded with concrete partner examples where publicly named.",
            "Financial AI angle — none publicly documented as a customer-facing financial AI product as of this research pass; worth re-checking at expansion time rather than assuming this stays true.",
            "Business model analysis — B2B2C infrastructure-as-a-service, distinct from Finatext's own direct-to-consumer footprint (if any is found on expansion).",
            "Architecture considerations (illustrative only) — the embedded-finance / BaaS pattern generally: a partner-facing API layer, an internal ledger/accounting core, and the compliance boundary between the BaaS provider's licensed activities and the partner brand's — framed as a general pattern, not Finatext's actual system.",
            "Connection to Academy content — the published AI Solution Architecture course (specifically the LLM Application Architecture and RAG Architecture lessons) is relevant background for any future AI-layer discussion added to this piece, since embedded-finance platforms increasingly add AI features on top of their core ledger/compliance stack.",
            "References — official site (finatext.com), JPX listing disclosure, HERP careers page; full sourcing in src/content/fintech-directory/companies.ts.",
          ],
        },
      ],
    },
  },
};

export default post;

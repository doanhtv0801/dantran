import { BlogPostEntry } from "@/types/blog";

// OUTLINE ONLY — not a full article draft. Status stays "draft" (not
// publicly reachable) until this outline is expanded into a full piece
// and then explicitly approved for publication, per the brief.
const post: BlogPostEntry = {
  slug: "layerx-company-deep-dive-outline",
  date: "2026-12-17",
  status: "draft",
  category: "company-deep-dive",
  relatedSlugs: ["japan-fintech-landscape"],
  relatedAcademyLinks: [
    { title: "Academy: AI Solution Architecture", href: "/academy/ai-solution-architecture" },
  ],
  translations: {
    en: {
      title: "Company Deep Dive 003 — LayerX: AI-Native Business Automation (Outline)",
      excerpt:
        "A planned future article covering LayerX's AI-agent back-office automation business — outline only, not yet a full draft.",
      tags: ["Company Deep Dive", "Outline", "LayerX", "Japan FinTech"],
      content: [
        {
          type: "quote",
          text: "This is an outline for a planned future article, not a complete draft. Sections below mark what the full piece will cover, with the public facts already verified for the research directory noted inline.",
        },
        {
          type: "list",
          items: [
            "Company overview — LayerX Inc., founded 2018 as a joint venture combining Gunosy's blockchain initiative and AnyPay's blockchain/ICO-consulting business; now an AI SaaS / AI DX company.",
            "Core business areas — back-office automation (Bakuraku: expense, invoicing, payroll, attendance), an enterprise AI-agent platform (Ai Workforce / Shaping Agent), and a fintech business (digital securities/asset management, including the Mitsui & Co. Digital Asset Management joint venture).",
            "Financial AI angle — Bakuraku's AI agents that read, classify, and automate back-office approval workflows; the Ai Workforce/Shaping Agent platform as a more general enterprise AI-agent product — the clearest, most specifically named AI application among the 25 companies researched for the directory.",
            "Business model analysis — SaaS subscription (Bakuraku) plus an enterprise AI-agent platform, with a separate fintech/digital-securities business run partly through the Mitsui & Co. joint venture — worth drawing out how these three lines relate commercially when the full piece is written.",
            "Architecture considerations (illustrative only) — an AI-agent back-office product generally needs a clear boundary between agent-proposed actions (e.g., \"approve this invoice\") and human-authorized ones, plus an audit trail distinguishing the proposal from the eventual outcome — framed as a general pattern worth discussing, not a description of LayerX's actual system, which is not publicly disclosed in that level of detail.",
            "Connection to Academy content — directly relevant to the published AI Solution Architecture course's Lesson 3 (LLM Application Architecture), which covers exactly this proposal-vs-authorization-vs-outcome pattern for an AI agent taking consequential actions.",
            "References — official site (layerx.co.jp), company profile and founding-announcement press coverage; full sourcing in src/content/fintech-directory/companies.ts.",
          ],
        },
      ],
    },
  },
};

export default post;

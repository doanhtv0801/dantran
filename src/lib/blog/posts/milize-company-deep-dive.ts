import { BlogPostEntry } from "@/types/blog";

// DRAFT — status stays "draft" until the owner gives explicit editorial
// approval to publish (per the FinTech Market Intelligence brief §15).
// Built entirely from MILIZE's own public materials (official website,
// public press releases, public job postings). No confidential client,
// employer, project, or banking information is used or implied anywhere
// in this article — see the explicit note in "Architecture
// Considerations" distinguishing verified public facts from illustrative,
// educational reference architecture.
const post: BlogPostEntry = {
  slug: "milize-company-deep-dive-ai-engineering",
  date: "2026-12-17",
  status: "draft",
  category: "company-deep-dive",
  relatedSlugs: ["japan-fintech-landscape"],
  translations: {
    en: {
      title: "Company Deep Dive 001 — MILIZE: Financial AI Engineering",
      excerpt:
        "The first entry in a Company Deep Dive series — a public-source look at MILIZE's financial-AI product ecosystem, business model, and the architecture patterns a platform like it typically needs to get right.",
      tags: ["Company Deep Dive", "Financial AI", "MILIZE", "Japan FinTech"],
      content: [
        {
          type: "quote",
          text: "Built entirely from publicly available sources — MILIZE's own website, public press coverage, and public job postings. No confidential client, employer, project, or banking information is used anywhere in this article.",
        },

        { type: "heading", text: "Company Overview" },
        {
          type: "paragraph",
          text: "MILIZE (株式会社MILIZE) is a Tokyo-based financial AI company, headquartered in Minato-ku, founded in 2009. Its public materials describe a company building AI-driven financial data platforms and advisory tools, with a client base spanning financial institutions (banks, insurers, securities firms), business corporations, and individual consumers. Its listing status was not independently confirmed in this research — treated here as unconfirmed rather than asserted either way. MILIZE operates at least one subsidiary, Mirai Bank Co., Ltd., which runs a banking-agency service.",
        },

        { type: "heading", text: "Mission and Vision" },
        {
          type: "paragraph",
          text: "MILIZE positions itself at the intersection of AI, fintech, and big data — building tools intended to make sophisticated financial analysis and planning accessible both to institutions (via B2B platforms) and to individual consumers (via direct-to-consumer apps). This deep dive does not have access to a formally published mission statement beyond that positioning, so it is described here at the level the public materials actually support, rather than paraphrased into more specific language than the sources warrant.",
        },

        { type: "heading", text: "Core Business Areas" },
        {
          type: "list",
          items: [
            "Financial AI platforms for institutions — AI-agent governance and oversight tooling sold to banks and other financial institutions.",
            "Personal financial planning — consumer-facing financial-planning and advisory applications.",
            "Financial engineering — trading, risk, and portfolio-management tooling aimed at financial-institution clients.",
            "Banking-agency services — via its Mirai Bank subsidiary.",
          ],
        },

        { type: "heading", text: "Product Ecosystem" },
        {
          type: "table",
          headers: ["Product", "Public description"],
          rows: [
            ["milize.ai", "An AI-agent governance platform for financial institutions — publicly announced as deployed at Bank of Yokohama."],
            ["finad", "Named in company materials among its financial-planning/advisory product line (public description of its specific function not independently confirmed in this research pass)."],
            ["milize Forecast", "Named forecasting-related product in the company's public materials."],
            ["milize AlternativeData", "Named alternative-data product in the company's public materials."],
            ["milize Location", "Named location-data-related product in the company's public materials."],
            ["Mirai Bank", "Banking-agency subsidiary app."],
          ],
        },
        {
          type: "paragraph",
          text: "Where this deep dive could not independently confirm the specific function of a named product beyond its name appearing in company materials, that is stated plainly above rather than inferred from the product's name alone.",
        },

        { type: "heading", text: "Financial AI Services" },
        {
          type: "paragraph",
          text: "The clearest, most specifically documented public example of MILIZE's financial-AI work is milize.ai, described in company materials as an AI-agent governance platform — software that oversees and governs how AI agents operate within a financial institution's environment, rather than a customer-facing chatbot or generic AI assistant. Its publicly announced deployment at Bank of Yokohama is the most concrete, named example of MILIZE's financial-AI services in production at a named institution found during this research.",
        },

        { type: "heading", text: "Financial Engineering" },
        {
          type: "paragraph",
          text: "MILIZE's public materials describe financial-engineering tooling for trading, risk, and portfolio management sold to financial institutions, alongside its consumer-facing products. This research did not find further public technical detail (e.g., named quantitative models, specific risk frameworks) beyond that general description, so none is asserted here.",
        },

        { type: "heading", text: "Financial Planning Technology" },
        {
          type: "paragraph",
          text: "On the consumer side, MILIZE's public materials describe personal financial-planning applications as part of its core product line. As with the financial-engineering tooling above, this research did not find enough public technical detail about these specific consumer products to describe their mechanics beyond their stated category.",
        },

        { type: "heading", text: "Publicly Documented AI Applications" },
        {
          type: "list",
          items: [
            "milize.ai — AI-agent governance platform, publicly announced as deployed at Bank of Yokohama (the clearest, most specific public AI application found).",
            "An AI-assisted grant/subsidy-application assistant (described in public materials as in trial with a regional association) — sometimes referred to informally as an \"AI-CFO\" style tool in press coverage.",
            "An AI-assisted video-production workflow in partnership with Jiji Press, per public coverage — a media/operations use case rather than a financial-services one, included here for completeness.",
          ],
        },

        { type: "heading", text: "Business Model Analysis" },
        {
          type: "paragraph",
          text: "Based solely on its public product mix, MILIZE appears to run a dual B2B/B2C model: selling AI-governance and financial-engineering platforms to financial institutions (a sales cycle that typically involves longer procurement, compliance review, and named reference deployments — consistent with the publicly announced Bank of Yokohama deployment functioning as a visible proof point) alongside direct-to-consumer financial-planning tools (a model that depends more on product-led growth and consumer trust). This analysis is inferred from the shape of the public product line, not from any internal business data, and should be read as this author's analytical interpretation rather than a confirmed fact about MILIZE's actual strategy.",
        },

        { type: "heading", text: "Architecture Considerations" },
        {
          type: "quote",
          text: "Important distinction: everything below this point is an illustrative, educational reference pattern for how a platform in this category typically needs to be built — not a description of MILIZE's actual internal systems, which are not publicly disclosed and are not inferred here.",
        },
        {
          type: "paragraph",
          text: "An AI-agent governance platform sold into regulated financial institutions — the category milize.ai publicly describes itself as — generally has to solve a recognizable set of architectural problems regardless of the specific vendor: who or what is allowed to propose an action, how that proposal is reviewed or approved, how the decision and the eventual outcome are both durably recorded (and recorded as two separate events, not conflated), and how a human reviewer is brought into the loop for anything consequential. This is exactly the pattern covered in depth, with a fully worked fictional example, in this site's Academy course on AI Solution Architecture — the three published lessons there (Fundamentals, RAG Architecture, LLM Application Architecture) and the authoring reference architectures behind them use a fictional \"Meridian Bank\" rather than any real institution, specifically so that educational material never gets mistaken for a description of a real company's actual system. The same separation applies here: nothing in this section describes MILIZE's real architecture.",
        },

        { type: "heading", text: "Relevant Professional Competencies" },
        {
          type: "list",
          items: [
            "AI governance and oversight engineering for regulated financial environments.",
            "Financial-domain data engineering (alternative data, forecasting pipelines).",
            "B2B financial-institution sales-cycle awareness (compliance review, named reference deployments).",
            "Consumer financial-product design for a non-specialist retail audience.",
          ],
        },

        { type: "heading", text: "Learning Takeaways" },
        {
          type: "paragraph",
          text: "The clearest lesson from MILIZE's public profile, for anyone building toward Financial AI Solutions Architecture, is the value of a named, verifiable production deployment (Bank of Yokohama) as a trust signal in a B2B financial-AI sales motion — and the architectural discipline that a governance-focused product like milize.ai implies, even without visibility into its actual internals. For a deeper, fully worked treatment of that discipline (proposal → authorization → audit → execution → outcome, with a fictional example throughout), see this site's Academy course on AI Solution Architecture.",
        },

        { type: "heading", text: "References" },
        {
          type: "list",
          items: [
            "MILIZE official website — https://www.milize.co.jp/",
            "MILIZE company page — https://www.milize.co.jp/company",
            "Public investor/press material referencing the Bank of Yokohama deployment (PDF, via minkabu) — https://assets.minkabu.jp/news/article_media_content/urn:newsml:tdnet.info:20230406543631/140120230406543631.pdf",
            "Public press coverage of an AI-assisted workflow partnership — https://www.excite.co.jp/news/article/Prtimes_2025-08-05-34351-242/",
            "Research verification date: 2026-12-17. Full field-level sourcing maintained in src/content/fintech-directory/companies.ts.",
          ],
        },
      ],
    },
  },
};

export default post;

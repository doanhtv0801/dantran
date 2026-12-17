import { BlogPostEntry } from "@/types/blog";

// DRAFT — status stays "draft" until the owner gives explicit editorial
// approval to publish (per the FinTech Market Intelligence brief §15).
// Built entirely from MILIZE's own public materials (official website,
// official news releases, public press coverage, public job postings).
// No confidential client, employer, project, or banking information is
// used or implied anywhere in this article — see the explicit note in
// "Architecture Considerations" distinguishing verified public facts
// from illustrative, educational reference architecture, and the
// "Affiliation Disclosure" section, which is itself a DRAFT pending the
// owner's review of its exact wording before this article is approved
// for publication (see the Research Quality Review brief, §6).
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
          text: "Built entirely from publicly available sources — MILIZE's own website, official news releases, public press coverage, and public job postings. No confidential client, employer, project, or banking information is used anywhere in this article.",
        },

        { type: "heading", text: "Affiliation Disclosure (draft — pending owner approval)" },
        {
          type: "quote",
          text: "This section is a draft for the owner's review, not finished public-facing wording. It must not be treated as approved or published until the owner has explicitly reviewed and approved its exact phrasing.",
        },
        {
          type: "paragraph",
          text: "This site's author works in a professional environment involving MILIZE, while being formally employed by MIRAI PLUS. This article is written using only MILIZE's own public materials — its official website, public news releases, and public press coverage — exactly as any other entry in this Company Deep Dive series would be. It does not draw on, and does not disclose, any non-public information the author may have access to through that professional environment. Where this article distinguishes verified public facts from illustrative, educational architecture (see \"Architecture Considerations\" below), that distinction is especially important given this disclosure, and is treated with particular care throughout.",
        },

        { type: "heading", text: "Company Overview" },
        {
          type: "paragraph",
          text: "MILIZE (株式会社MILIZE) is a Tokyo-based financial AI company, headquartered in Minato-ku, founded in 2009. Its public materials describe a company building AI-driven financial data platforms and advisory tools, with a client base spanning financial institutions (banks, insurers, securities firms), business corporations, and individual consumers. It is not publicly listed; its January 2026 capital-alliance announcement states it still aims for an eventual IPO. Following that January 2026 capital and business alliance, MILIZE became an equity-method affiliate of Yokohama Financial Group, with RIVAMP Co., Ltd. also participating via a third-party share allotment — one outside director each now comes from Yokohama FG and RIVAMP. MILIZE's own public announcements show a long-running, specifically named relationship with Bank of Yokohama: a life-plan simulation feature inside the bank's app since 2023, a bank-branded portfolio-proposal tool it built since late 2025, and — as of December 2026 — the first customer deployment of its newest AI-agent governance product. MILIZE also wholly owns a subsidiary, Mirai Bank Co., Ltd. (a banking-agency service), since September 2026.",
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
            "Bank-branded advisory and planning tools — systems MILIZE builds for a named bank partner to operate under its own brand, rather than selling MILIZE's own consumer-facing product directly (Goal Design Lab and the milizePro-based life-plan feature below are both examples of this pattern).",
            "Consumer and SME AI products built with smaller outside partners — a BNPL credit-scoring platform and an early-stage SME finance-automation concept, both built with named external developers rather than solely in-house.",
            "Financial engineering — trading, risk, and portfolio-management tooling aimed at financial-institution clients.",
            "Banking-agency services — via its wholly-owned Mirai Bank subsidiary.",
          ],
        },

        { type: "heading", text: "Product Ecosystem" },
        {
          type: "table",
          headers: ["Product", "Status (MILIZE's own wording)", "Public description"],
          rows: [
            [
              "Milize.ai",
              "Phase 1 commercially launched, Dec. 2026",
              "An AI-agent governance platform; first deploying customer is Bank of Yokohama. Covers SSO-linked permissions, logs, approval workflows, and governance of AI agents running on the Dify platform. Financial-specific guardrails and standard financial-AI agent apps are explicitly described as \"planned,\" not yet delivered.",
            ],
            [
              "Milize.ai (earlier description)",
              "Beta, Apr. 2026",
              "An April 2026 release described a same-named product as an \"AI統合プラットフォーム\" (AI integration platform) built on SmythOS, integrating Dify/n8n/LangChain, with no named customer. This research could not confirm whether the December governance-platform launch is an evolution of this beta or a distinct product reusing the name — readers should treat the December description as the current one.",
            ],
            [
              "Goal Design Lab",
              "Launched (by the bank), Dec. 2025",
              "A portfolio-proposal system for face-to-face consulting, which MILIZE built for Bank of Yokohama; the bank began operating it at its branches on December 15, 2025.",
            ],
            [
              "milizePro (ミライズプロ)",
              "In use since 2023 (one named deployment)",
              "A life-plan/asset-life simulation product series. Used inside Bank of Yokohama's はまぎん365 app since 2023; separately reported inside Chiba Bank's banking app since October 2025 (headline-level source only, not independently opened in this research pass).",
            ],
            [
              "Atobar.ai",
              "Launched, Nov. 2025",
              "An AI-based credit-scoring platform for buy-now-pay-later, built with Vietnamese developer React Plus. MILIZE's own materials cite a 92.3% accuracy figure for overseas deployments — a company-reported claim, not independently audited by this research.",
            ],
            [
              "AI-CFO",
              "Concept; first product in verification-stage trial, Sept. 2026",
              "An announced concept for AI services supporting SME management and finance work. Its first product, an AI subsidy/grant-application assistant, is explicitly described as a verification trial conducted with a Tokyo-area industry association using real municipal subsidy cases — not a commercial launch.",
            ],
            [
              "finad / milize Forecast / milize AlternativeData / milize Location",
              "Named in older materials; not re-verified",
              "Product-line names referencing MILIZE's financial-planning, forecasting, alternative-data, and location-data offerings. Named on the company's own site, but their specific functions were not independently re-confirmed in this research pass.",
            ],
            [
              "Mirai Bank",
              "Wholly owned, since Sept. 2026",
              "Banking-agency subsidiary app.",
            ],
          ],
        },
        {
          type: "paragraph",
          text: "Where this deep dive could not independently confirm the specific function of a named product beyond its name appearing in company materials, that is stated plainly above rather than inferred from the product's name alone. The status column deliberately uses MILIZE's own stated wording (\"launched,\" \"beta,\" \"verification trial,\" \"concept\") rather than this research's paraphrase — a reader should not assume a product described as a trial or verification stage is in general commercial use, or that a product launched with one named customer is broadly deployed.",
        },

        { type: "heading", text: "Financial AI Services" },
        {
          type: "paragraph",
          text: "The clearest, most specifically documented public example of MILIZE's financial-AI work is Milize.ai, which MILIZE's own December 2026 release describes as an AI-agent governance platform — software that oversees and governs how AI agents operate within a financial institution's environment, rather than a customer-facing chatbot or generic AI assistant. Its publicly announced phase-1 deployment at Bank of Yokohama is the most concrete, named example of MILIZE's financial-AI services in production at a named institution found during this research. Atobar.ai and the AI-CFO subsidy-assistant trial are two further, more narrowly scoped financial-AI products — a consumer-credit model and an SME back-office tool, respectively — each at an earlier stage of deployment than Milize.ai.",
        },

        { type: "heading", text: "Financial Engineering" },
        {
          type: "paragraph",
          text: "MILIZE's public materials describe financial-engineering tooling for trading, risk, and portfolio management sold to financial institutions, alongside its consumer-facing products. This research did not find further public technical detail (e.g., named quantitative models, specific risk frameworks) beyond that general description, so none is asserted here.",
        },

        { type: "heading", text: "Financial Planning Technology" },
        {
          type: "paragraph",
          text: "On the consumer side, MILIZE's milizePro product series — specifically, a life-plan/asset-life simulation feature — has been publicly documented inside Bank of Yokohama's own banking app since 2023, and separately reported (headline-level only) inside Chiba Bank's app since October 2025. Goal Design Lab, launched at Bank of Yokohama branches in December 2025, is a related but distinct product: a portfolio-proposal tool for face-to-face consulting rather than a self-service simulation feature. Both are examples of MILIZE building bank-branded planning technology that the bank itself operates under its own name, rather than MILIZE selling a consumer product directly under its own brand.",
        },

        { type: "heading", text: "Publicly Documented AI Applications" },
        {
          type: "list",
          items: [
            "Milize.ai — AI-agent governance platform, phase 1 commercially launched December 2026 with Bank of Yokohama as first customer (the clearest, most specific public AI application found, and the most recent).",
            "Atobar.ai — AI-based credit-scoring platform for BNPL, launched November 2025 with React Plus; MILIZE's own 92.3% accuracy claim is self-reported, not independently audited here.",
            "AI-CFO's subsidy-application assistant — explicitly a verification-stage trial (September 2026) with a regional industry association, not a shipped commercial product as of this check.",
            "An AI risk-diagnosis tool co-developed with an insurance partner, reported live since July 2026 (headline-level source; not independently opened in this research pass).",
            "An AI legal-consultation tool built for one named corporate client's legal department, reported since April 2026 (headline-level source; not independently opened in this research pass).",
            "An AI-assisted video-production workflow in partnership with a news-media company, per public coverage — a media/operations use case rather than a financial-services one, included here for completeness.",
          ],
        },

        { type: "heading", text: "Business Model Analysis" },
        {
          type: "paragraph",
          text: "Based solely on its public product mix and announcements, MILIZE appears to run a model with at least three distinct motions: selling AI-governance and financial-engineering platforms directly to financial institutions (Milize.ai, with Bank of Yokohama functioning as a visible, named proof point); building bank-branded planning/advisory tools that a partner bank operates under its own name (Goal Design Lab, the milizePro-based app feature); and a smaller set of products built jointly with outside specialist partners rather than solely in-house (Atobar.ai with React Plus). The January 2026 capital alliance with Yokohama Financial Group — which made MILIZE an equity-method affiliate rather than simply a vendor to the bank — suggests a strategic, ownership-linked relationship with at least one of its named bank partners, not solely an arm's-length customer relationship. This analysis is inferred from the shape of MILIZE's public announcements, not from any internal business data, and should be read as this author's analytical interpretation rather than a confirmed fact about MILIZE's actual strategy.",
        },

        { type: "heading", text: "Architecture Considerations" },
        {
          type: "quote",
          text: "Important distinction: everything below this point is an illustrative, educational reference pattern for how a platform in this category typically needs to be built — not a description of MILIZE's actual internal systems, which are not publicly disclosed and are not inferred here, regardless of any professional relationship a reader (including this article's own author, per the Affiliation Disclosure above) may have with the company.",
        },
        {
          type: "paragraph",
          text: "An AI-agent governance platform sold into regulated financial institutions — the category Milize.ai publicly describes itself as — generally has to solve a recognizable set of architectural problems regardless of the specific vendor: who or what is allowed to propose an action, how that proposal is reviewed or approved, how the decision and the eventual outcome are both durably recorded (and recorded as two separate events, not conflated), and how a human reviewer is brought into the loop for anything consequential. This is exactly the pattern covered in depth, with a fully worked fictional example, in this site's Academy course on AI Solution Architecture — the three published lessons there (Fundamentals, RAG Architecture, LLM Application Architecture) and the authoring reference architectures behind them use a fictional \"Meridian Bank\" rather than any real institution, specifically so that educational material never gets mistaken for a description of a real company's actual system. The same separation applies here: nothing in this section describes MILIZE's real architecture.",
        },

        { type: "heading", text: "Relevant Professional Competencies" },
        {
          type: "list",
          items: [
            "AI governance and oversight engineering for regulated financial environments.",
            "Financial-domain data engineering (alternative data, forecasting pipelines, credit-scoring models).",
            "B2B financial-institution sales-cycle awareness (compliance review, named reference deployments, strategic capital alliances as a deeper form of partnership than a simple vendor contract).",
            "Consumer and SME financial-product design built in partnership with outside specialist developers rather than solely in-house.",
          ],
        },

        { type: "heading", text: "Learning Takeaways" },
        {
          type: "paragraph",
          text: "MILIZE's public announcement history is a useful case study in reading an enterprise AI vendor's own status language carefully: the same company, in the same year, has products at four different, explicitly stated stages — a commercially launched governance platform with a named customer (Milize.ai, December 2026), a product already operating at two banks (the milizePro-based life-plan feature, Goal Design Lab), a consumer product launched with an outside partner (Atobar.ai), and a concept whose first product is still in a named verification trial (AI-CFO). Treating all four as equally \"available\" or equally mature would be a mistake a careful reader — or a careful competitor, partner, or investor — should avoid. The second lesson is the value of a named, verifiable production deployment (Bank of Yokohama) and a strategic capital alliance (Yokohama Financial Group) as trust signals in a B2B financial-AI sales motion, and the architectural discipline that a governance-focused product like Milize.ai implies, even without visibility into its actual internals. For a deeper, fully worked treatment of that discipline (proposal → authorization → audit → execution → outcome, with a fictional example throughout), see this site's Academy course on AI Solution Architecture.",
        },

        { type: "heading", text: "References" },
        {
          type: "list",
          items: [
            "MILIZE official website — https://www.milize.co.jp/",
            "MILIZE company page — https://www.milize.co.jp/company",
            "Milize.ai commercial launch, Bank of Yokohama first customer (Dec. 7, 2026) — https://milize.co.jp/news/20261207_7558",
            "Milize.ai beta description, SmythOS-based (Apr. 6, 2026) — https://milize.co.jp/news/20260406_7220",
            "Goal Design Lab launch at Bank of Yokohama (Dec. 15, 2025) — https://milize.co.jp/news/20251215_7076",
            "milizePro-based life-plan feature in Bank of Yokohama's はまぎん365 app (Sep. 19, 2023) — https://milize.co.jp/news/20230919_5692",
            "Capital and business alliance with Yokohama Financial Group and RIVAMP (Jan. 30, 2026) — https://milize.co.jp/news/20260130_7118",
            "Atobar.ai launch with React Plus (Nov. 21, 2025) — https://milize.co.jp/news/20251121_7029",
            "AI-CFO subsidy-assistant verification trial (Sep. 24, 2026) — https://milize.co.jp/news/20260924_7404",
            "Public investor/press material referencing the Bank of Yokohama deployment (PDF, via minkabu) — https://assets.minkabu.jp/news/article_media_content/urn:newsml:tdnet.info:20230406543631/140120230406543631.pdf",
            "Public press coverage of an AI-assisted workflow partnership — https://www.excite.co.jp/news/article/Prtimes_2025-08-05-34351-242/",
            "Research last verified: December 17, 2026 (research-quality correction pass). Full field-level sourcing, including claim-level citations and verification notes, maintained in src/content/fintech-directory/companies.ts and exposed directly to readers in the Japan FinTech Landscape article's expandable company directory.",
          ],
        },
      ],
    },
  },
};

export default post;

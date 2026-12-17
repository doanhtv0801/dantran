/**
 * Japan FinTech company directory — research data for the "Japan FinTech
 * Landscape 2026" pillar article and future Company Deep Dive pieces.
 *
 * Source: public-source verification research conducted 2026-12-17 (web
 * search + official company/regulator pages). Every field traces to a
 * source URL in `sources`. Fields that could not be independently
 * verified are `null` rather than guessed — never fabricate funding,
 * revenue, valuations, employee counts, salaries, or internal technology
 * stacks. `notes` carries any ambiguity, caveat, or reclassification flag
 * surfaced during research so editorial review can see it directly.
 *
 * This is a lightweight, reusable TypeScript data file — no database or
 * external CMS, per the brief's explicit restriction.
 */

export type CompanySegment =
  | "financial-ai-automation"
  | "open-banking-embedded-finance"
  | "payments"
  | "financial-management-accounting"
  | "wealthtech"
  | "lending-financing"
  | "insurtech"
  | "regtech-digital-identity"
  | "digital-banking";

export const COMPANY_SEGMENT_LABELS: Record<CompanySegment, string> = {
  "financial-ai-automation": "Financial AI & Automation",
  "open-banking-embedded-finance": "Open Banking & Embedded Finance",
  payments: "Payments",
  "financial-management-accounting": "Financial Management & Accounting",
  wealthtech: "WealthTech",
  "lending-financing": "Lending & Financing",
  insurtech: "InsurTech",
  "regtech-digital-identity": "RegTech & Digital Identity",
  "digital-banking": "Digital Banking",
};

/**
 * One-line description per segment, shown next to its live company count
 * in the pillar article's "Industry Segmentation" section (rendered by
 * SegmentBreakdownList — the count itself is always computed from
 * FINTECH_COMPANIES below, never hardcoded in article prose, per the
 * Research Quality Review's explicit instruction).
 */
export const COMPANY_SEGMENT_DESCRIPTIONS: Record<CompanySegment, string> = {
  "financial-ai-automation": "AI-native platforms and back-office automation sold to financial institutions and enterprises.",
  "open-banking-embedded-finance": "Data aggregation APIs and embeddable banking/credit infrastructure for other businesses.",
  payments: "Consumer and merchant payment processing, QR/mobile payments, and buy-now-pay-later.",
  "financial-management-accounting": "Cloud accounting, back-office, and personal finance management software.",
  wealthtech: "Robo-advisory and automated investment management.",
  "lending-financing": "Invoice factoring and mortgage-process technology for SMEs and homebuyers.",
  insurtech: "SaaS and AI tooling for insurance agencies and insurers.",
  "regtech-digital-identity": "eKYC, identity verification, and compliance infrastructure.",
  "digital-banking": "Internet-only licensed banks.",
};

/**
 * A claim-level citation for one specific, material fact (listing status,
 * ownership, licensing, a named product, an announced deployment) — not a
 * general company-level source list. Added per the Research Quality
 * Review's explicit instruction that a company-level `sources` array must
 * not be presented as field-level verification unless the source actually
 * supports that specific field. Use this for the handful of claims per
 * company that are time-sensitive, disputable, or otherwise worth a
 * reader clicking through to verify directly — not every field needs one.
 */
export type ClaimCitation = {
  claim: string;
  sourceUrl: string;
  /** The date this specific claim was checked against the cited source —
   * may differ from the company record's own verifiedDate if this claim
   * was re-checked in a later research pass. */
  asOf: string;
};

export type CompanyRecord = {
  id: string;
  name: string;
  nameJa: string | null;
  website: string;
  primarySegment: CompanySegment;
  secondarySegments?: CompanySegment[];
  companyType: string;
  hqCity: string | null;
  foundedYear: number | null;
  description: string;
  targetCustomers: string | null;
  keyProducts: string[];
  financialDomain: string | null;
  aiApplications: string | null;
  technologyFocus: string | null;
  careersUrl: string | null;
  sources: string[];
  /** Claim-level citations for this company's most material/time-sensitive
   * facts — see ClaimCitation above. Optional: most fields are adequately
   * covered by `sources` + `notes`; this is for the subset worth a direct,
   * individually-cited link. */
  claims?: ClaimCitation[];
  verifiedDate: string;
  /** Verification caveats and limitations, shown to readers directly in
   * the directory's expandable detail view — never kept only inside this
   * source file. See the Research Quality Review's explicit instruction
   * that evidence must be exposed to readers, not just to the codebase. */
  notes?: string;
};

export const FINTECH_COMPANIES: CompanyRecord[] = [
  // --- Financial AI & Automation ---
  {
    id: "milize",
    name: "MILIZE",
    nameJa: "株式会社MILIZE（ミライズ）",
    website: "https://www.milize.co.jp/",
    primarySegment: "financial-ai-automation",
    secondarySegments: ["wealthtech", "financial-management-accounting"],
    companyType:
      "Independent private company (not publicly listed; its January 2026 alliance announcement states it still aims for an eventual IPO). Became an equity-method affiliate of Yokohama Financial Group following a capital and business alliance announced January 30, 2026, in which RIVAMP Co., Ltd. also participated via a third-party share allotment; one outside director each now comes from Yokohama FG and RIVAMP. Acquired full ownership of its subsidiary Mirai Bank Co., Ltd. (bank-agency service) in September 2026.",
    hqCity: "Minato-ku, Tokyo",
    foundedYear: 2009,
    description:
      "An AI/fintech company building AI-driven financial data platforms and advisory tools; offerings span generative-AI financial tools, personal financial-planning apps, and financial-engineering/risk tools sold to financial institutions. Public announcements show a long-running, named partnership with Bank of Yokohama specifically (life-plan simulation since 2023, a bank-branded portfolio-proposal tool since late 2025, and the first customer deployment of its AI-agent governance platform in December 2026).",
    targetCustomers:
      "Financial institutions (banks, insurers, securities firms), business corporations, individual consumers",
    keyProducts: [
      "Milize.ai (AI-agent governance platform; phase 1 commercially launched December 2026, first customer Bank of Yokohama — see aiApplications below for an important caveat about an earlier, differently-described April 2026 beta of the same product name)",
      "Goal Design Lab (portfolio-proposal system MILIZE built for Bank of Yokohama's face-to-face consulting branches, launched December 2025)",
      "milizePro (ミライズプロ) — a life-plan/asset-life simulation product series; used inside Bank of Yokohama's はまぎん365 app since 2023 and reported in Chiba Bank's banking app since October 2025",
      "Atobar.ai (AI-based BNPL credit-scoring platform built with Vietnamese developer React Plus, launched November 21, 2025)",
      "AI-CFO (an announced concept for SME back-office/finance AI services; its first product, an AI subsidy-application assistant, is explicitly described as a verification-stage trial with a regional industry association — not a shipped commercial product as of this check)",
      "finad, milize Forecast, milize AlternativeData, milize Location (older product-line names referenced on MILIZE's own site; not independently re-verified against a recent public source in this pass)",
      "Mirai Bank (wholly-owned banking-agency subsidiary app, since September 2026)",
      "Financial-engineering tools for trading/risk/portfolio management",
    ],
    financialDomain: "Financial AI/data platforms, personal financial planning, financial engineering",
    aiApplications:
      "Milize.ai: MILIZE's own public materials describe this product two different ways at two different dates — an April 2026 release called it an \"AI統合プラットフォーム\" (AI integration platform, beta, built on SmythOS, integrating Dify/n8n/LangChain) with no named customer; a December 7, 2026 release calls it an \"AIエージェントの統制基盤\" (AI-agent governance platform) and reports a commercial phase-1 launch with Bank of Yokohama as the first deploying customer, covering SSO-linked permissions, logs, approval workflows, and governance of agents running on Dify — with financial-specific guardrails and standard financial-AI agent apps explicitly described as \"planned,\" not yet delivered. This research did not confirm whether the December product is a renamed/evolved version of the April beta or a distinct offering reusing the same name; readers should treat the December description as the current one. Other confirmed AI applications: Atobar.ai's AI credit-scoring model for BNPL (MILIZE's own published accuracy figure, not independently audited); an AI subsidy-application assistant in a named verification trial with a regional industry association (not yet a commercial product); an AI risk-diagnosis tool co-developed with an insurer, reported as live since July 2026; an AI legal-consultation tool built for one named corporate client's legal department.",
    technologyFocus: null,
    careersUrl: "https://milize.co.jp/recruit",
    sources: [
      "https://www.milize.co.jp/",
      "https://www.milize.co.jp/company",
      "https://assets.minkabu.jp/news/article_media_content/urn:newsml:tdnet.info:20230406543631/140120230406543631.pdf",
      "https://milize.co.jp/news/20261207_7558",
      "https://milize.co.jp/news/20251215_7076",
      "https://milize.co.jp/news/20230919_5692",
      "https://milize.co.jp/news/20260130_7118",
      "https://milize.co.jp/news/20260406_7220",
      "https://milize.co.jp/news/20260924_7404",
      "https://milize.co.jp/news/20251121_7029",
    ],
    claims: [
      {
        claim: "MILIZE launched phase 1 of \"Milize.ai,\" described as an AI-agent governance platform, with Bank of Yokohama as its first deploying customer, in December 2026.",
        sourceUrl: "https://milize.co.jp/news/20261207_7558",
        asOf: "2026-12-17",
      },
      {
        claim: "MILIZE entered a capital and business alliance with Yokohama Financial Group and RIVAMP Co., Ltd. (third-party share allotment) in January 2026, becoming an equity-method affiliate of Yokohama FG.",
        sourceUrl: "https://milize.co.jp/news/20260130_7118",
        asOf: "2026-12-17",
      },
      {
        claim: "MILIZE developed \"Goal Design Lab,\" a portfolio-proposal system for Bank of Yokohama's face-to-face consulting branches, which the bank began operating on December 15, 2025.",
        sourceUrl: "https://milize.co.jp/news/20251215_7076",
        asOf: "2026-12-17",
      },
      {
        claim: "MILIZE released \"Atobar.ai,\" an AI credit-scoring platform for BNPL, on November 21, 2025, with Vietnamese developer React Plus; MILIZE's own materials cite a 92.3% accuracy figure for overseas deployments (not independently audited by this research).",
        sourceUrl: "https://milize.co.jp/news/20251121_7029",
        asOf: "2026-12-17",
      },
      {
        claim: "MILIZE's \"AI-CFO\" concept's first product, an AI subsidy/grant-application assistant, is described as a verification-stage trial conducted with a Tokyo-area industry association, using real municipal subsidy cases — not described as a commercial launch.",
        sourceUrl: "https://milize.co.jp/news/20260924_7404",
        asOf: "2026-12-17",
      },
    ],
    verifiedDate: "2026-12-17",
    notes:
      "Expanded substantially in this research-quality review using MILIZE's own official news releases (not third-party coverage). Every product status above (launched / beta / verification-trial / concept) is MILIZE's own stated wording, not this research's inference — readers should not assume a product described as a trial or verification stage is in general commercial use. This entry describes only what MILIZE has publicly announced; it does not describe, confirm, or infer any internal architecture, financial performance, or non-public information about the company, regardless of any professional relationship a reader of this site may have with it.",
  },
  {
    id: "finatext-holdings",
    name: "Finatext Holdings",
    nameJa: "株式会社Finatextホールディングス",
    website: "https://finatext.com/",
    primarySegment: "open-banking-embedded-finance",
    secondarySegments: ["insurtech", "financial-ai-automation"],
    companyType:
      "Publicly listed holding company — Tokyo Stock Exchange Growth Market, ticker 4419. Operates through subsidiaries Finatext Ltd., Nowcast, Smartplus, Smartplus Short-Term Insurance, Smartplus Credit, Teqnological.",
    hqCity: "Chiyoda-ku, Tokyo",
    foundedYear: 2013,
    description:
      "A holding company whose group builds and operates fintech infrastructure — embedded securities, insurance, and credit platforms, plus big-data/market analytics — for partner businesses and financial institutions.",
    targetCustomers: "Financial institutions and other businesses embedding securities/insurance/credit/data services (B2B2C)",
    keyProducts: [
      "Smartplus ONE / Digital Wealth Manager (securities BaaS)",
      "Smartplus Short-Term Insurance (embedded insurance)",
      "Smartplus Credit (embedded credit)",
      "Nowcast (market/alternative-data analytics)",
    ],
    financialDomain: "Embedded brokerage, embedded insurance, embedded credit, financial data analytics",
    aiApplications: "None publicly documented as a customer-facing financial AI product at the time of this check.",
    technologyFocus: null,
    careersUrl: "https://herp.careers/careers/companies/finatexthd",
    sources: [
      "https://finatext.com/",
      "https://www2.jpx.co.jp/disc/44190/140120211220556586.pdf",
      "https://herp.careers/careers/companies/finatexthd",
    ],
    verifiedDate: "2026-12-17",
    notes: "\"Finatext\" is the brand; the listed/legal entity is Finatext Holdings, Inc.",
  },
  {
    id: "layerx",
    name: "LayerX",
    nameJa: "株式会社LayerX",
    website: "https://layerx.co.jp/",
    primarySegment: "financial-management-accounting",
    secondarySegments: ["financial-ai-automation", "open-banking-embedded-finance"],
    companyType:
      "Independent private company (venture-backed). Operates a joint-venture subsidiary, Mitsui & Co. Digital Asset Management, with trading house Mitsui & Co.",
    hqCity: "Chuo-ku, Tokyo",
    foundedYear: 2018,
    description:
      "Builds AI-powered SaaS and AI-agent products. Its flagship is the Bakuraku back-office automation suite (expense, invoicing, payroll, attendance); it also runs a fintech business focused on digital-securities/asset-management DX and an enterprise AI-agent platform.",
    targetCustomers: "Back-office, finance, and accounting teams at Japanese enterprises; asset-management/real-estate finance institutions via the Mitsui JV",
    keyProducts: [
      "Bakuraku (expense/invoice/payroll/HR automation)",
      "Ai Workforce / Shaping Agent (enterprise AI-agent platform)",
      "Mitsui & Co. Digital Asset Management (digital-securities fund platform)",
      "Alterna (fintech)",
    ],
    financialDomain: "Expense/invoice/payroll automation (financial operations), digital securities/asset management",
    aiApplications:
      "Bakuraku's AI agents that read, classify, and automate back-office approval workflows; Ai Workforce / Shaping Agent enterprise AI-agent platform. LayerX publicly describes itself as an \"AI SaaS / AI DX\" company.",
    technologyFocus: null,
    careersUrl: "https://layerx.co.jp/jobs/",
    sources: ["https://layerx.co.jp/", "https://www.bizreach.jp/companies/13652/", "https://www.itmedia.co.jp/news/article/1808/09/1180809078/"],
    verifiedDate: "2026-12-17",
  },

  // --- Open Banking & Embedded Finance ---
  {
    id: "infcurion",
    name: "Infcurion",
    nameJa: null,
    website: "https://infcurion.com/en/",
    primarySegment: "open-banking-embedded-finance",
    secondarySegments: ["payments"],
    companyType:
      "Publicly listed — Tokyo Stock Exchange Growth Market, ticker 438A, listed 2025-10-24. Group structure: parent company + 3 subsidiaries.",
    hqCity: "Chiyoda-ku, Tokyo",
    foundedYear: 2006,
    description:
      "Provides platforms and consulting support in finance, payments, and related fields — described by its own IR materials as a \"Payment Enabler.\"",
    targetCustomers: "Companies seeking to integrate payment and financial services into their core business (B2B/B2B2C)",
    keyProducts: [
      "Wallet Station (embedded wallet/payments)",
      "Xard (card-issuing platform)",
      "Axios (acquirer cloud platform)",
      "finbee (automatic savings app)",
      "BaaS Solution",
    ],
    financialDomain: "Embedded finance, card issuing/acquiring, Banking-as-a-Service, payments consulting",
    aiApplications: "None publicly documented.",
    technologyFocus: null,
    careersUrl: null,
    sources: [
      "https://infcurion.com/en/company/",
      "https://infcurion.com/en/services/",
      "https://www.jpx.co.jp/english/listing/stocks/new/sjcobq0000025oeq-att/10Infcurion-OutlinetEN.pdf",
    ],
    verifiedDate: "2026-12-17",
    notes: "Japanese legal company name not found/confirmed in English IR materials reviewed. No official careers page found on the infcurion.com domain.",
  },
  {
    id: "moneytree",
    name: "Moneytree",
    nameJa: "マネーツリー株式会社",
    website: "https://getmoneytree.com/jp/app/about",
    primarySegment: "financial-management-accounting",
    secondarySegments: ["open-banking-embedded-finance", "financial-ai-automation"],
    companyType: "Private company (no evidence of public listing found).",
    hqCity: "Minato-ku, Tokyo",
    foundedYear: 2012,
    description:
      "Aggregates bank, credit card, e-money, points/miles, and securities data for consumers and businesses, and provides financial data infrastructure to other institutions.",
    targetCustomers: "Individual consumers; freelancers/businesspeople; enterprises and financial institutions (via LINK/API products)",
    keyProducts: [
      "Moneytree (personal finance app)",
      "Moneytree LINK / LINK API (open banking data aggregation)",
      "Moneytree Work/Business/Corporate (expense management)",
      "Moneytree Verify (lending DX/identity)",
      "Moneytree MCP (AI-assistant integration)",
    ],
    financialDomain: "Personal financial management (PFM), open banking data aggregation, enterprise financial data APIs",
    aiApplications:
      "Moneytree MCP connects financial data to AI assistants — data/API connectivity for AI assistants, not an AI model built by Moneytree itself.",
    technologyFocus: null,
    careersUrl: "https://getmoneytree.com/jp/company/careers",
    sources: ["https://getmoneytree.com/jp/app/about", "https://hrmos.co/pages/moneytree/jobs/0000047"],
    verifiedDate: "2026-12-17",
    notes: "English legal suffix (K.K. vs Co., Ltd.) not independently confirmed from the company's own page text.",
  },
  {
    id: "emerada",
    name: "Emerada",
    nameJa: "エメラダ株式会社",
    website: "https://emerada.co.jp/",
    primarySegment: "open-banking-embedded-finance",
    secondarySegments: ["lending-financing", "financial-ai-automation"],
    companyType: "Private company (startup; VC-backed — no public listing found).",
    hqCity: "Minami-Aoyama, Minato-ku, Tokyo",
    foundedYear: 2016,
    description:
      "A fintech startup building \"open financial systems\" — products supporting cash management, corporate payments, credit assessment, and Banking-as-a-Service for financial institutions and business companies.",
    targetCustomers: "Small and medium-sized enterprises, sole proprietors, financial institutions (regional banks), business companies",
    keyProducts: [
      "EMERADA Payment (inter-company payments with instant AI credit evaluation)",
      "EMERADA Analytics (AI credit-assessment engine)",
      "EMERADA CashManager (SME digital banking/cash management)",
      "EMERADA Smart Bank Assistant (BaaS platform)",
    ],
    financialDomain: "Open banking/data aggregation, SME cash management, credit risk assessment, embedded/BaaS banking infrastructure",
    aiApplications:
      "EMERADA Analytics is described by the company as an AI credit-assessment engine; EMERADA Payment offers instant AI-based credit evaluation. The company also publishes research on LLM-based transaction classification.",
    technologyFocus: "AI/ML for credit assessment and LLM-based financial transaction classification (per company's own published research).",
    careersUrl: "https://emerada.co.jp/career/",
    sources: ["https://emerada.co.jp/", "https://initial.inc/companies/A-27735", "https://jafco.co.jp/english/portfolio/emerada"],
    verifiedDate: "2026-12-17",
    notes: "Two older third-party articles reference different domains as \"the\" company site; emerada.co.jp verified as current, live, canonical site — worth a final manual click-through before publishing.",
  },

  // --- Payments ---
  {
    id: "paypay",
    name: "PayPay",
    nameJa: null,
    website: "https://paypay.ne.jp/",
    primarySegment: "payments",
    secondarySegments: ["digital-banking"],
    companyType:
      "Majority-backed by SoftBank. Completed a Nasdaq IPO (ticker PAYP): priced at $16/ADS and began trading on the Nasdaq Global Select Market on March 12, 2026 (per PayPay's own pricing announcement); the underwriters' over-allotment option was later fully exercised and the offering formally closed March 30, 2026 (per PayPay's own closing announcement), for a total of 63,235,295 ADSs across both company-issued and selling-shareholder shares. PayPay's own release states net proceeds to PayPay of approximately $603 million (JPY 94.6 billion) after underwriting discounts and estimated offering expenses — a materially smaller, and more precise, figure than the roughly $880 million \"gross deal size\" reported by secondary sources, which appears to reflect the base offering's full share count at $16 without netting out costs or isolating PayPay's own share of the proceeds from the selling shareholder's. The reported ~20% single-day rise on debut comes only from secondary reporting (American Banker), not from PayPay's own releases. The ownership percentages below (B Holdings Corporation 49.99%, SVF II Piranha (DE) LLC 34.00%, SoftBank Corp. 8.01%, LY Corporation 8.01%) are from PayPay's pre-IPO F-1 filing and reflect its cap table before the offering — the actual post-IPO ownership mix was not independently re-confirmed in this research pass, since an IPO issues new shares that dilute a pre-offering cap table.",
    hqCity: "Minato-ku, Tokyo",
    foundedYear: 2018,
    description:
      "Operates Japan's largest QR-code mobile payment service, with an expanding ecosystem spanning payments, banking (PayPay Bank), and other financial services.",
    targetCustomers: "Retail consumers and merchants across Japan",
    keyProducts: ["PayPay app (QR/barcode payments)", "PayPay Card", "PayPay Securities", "PayPay Bank (affiliated)"],
    financialDomain: "Mobile/QR payments",
    aiApplications: "PayPay Card operates a delinquency-management chatbot (per public reporting).",
    technologyFocus: null,
    careersUrl: null,
    sources: [
      "https://about.paypay.ne.jp/en/about/",
      "https://about.paypay.ne.jp/en/pr/20260312/01/",
      "https://about.paypay.ne.jp/en/pr/20260330/01/",
      "https://finance.yahoo.com/news/softbank-backed-paypay-takes-next-061842972.html",
      "https://www.renaissancecapital.com/IPO-Center/News/117600/japanese-fintech-paypay-prices-880-million-ipo-at-16-below-the-range",
      "https://www.americanbanker.com/payments/news/paypay-stock-rises-by-almost-20-after-below-range-ipo-debut",
    ],
    claims: [
      {
        claim: "PayPay's IPO (ticker PAYP) priced at $16 per ADS and began trading on the Nasdaq Global Select Market on March 12, 2026.",
        sourceUrl: "https://about.paypay.ne.jp/en/pr/20260312/01/",
        asOf: "2026-12-17",
      },
      {
        claim: "PayPay's IPO closed March 30, 2026 after the underwriters' option was fully exercised, for a total offering of 63,235,295 ADSs; PayPay's own release states net proceeds to PayPay of approximately $603 million (JPY 94.6 billion).",
        sourceUrl: "https://about.paypay.ne.jp/en/pr/20260330/01/",
        asOf: "2026-12-17",
      },
      {
        claim: "Secondary reporting (not PayPay's own release) described the IPO as pricing about 16% below its initial range, with a roughly $880 million total offering size.",
        sourceUrl: "https://www.renaissancecapital.com/IPO-Center/News/117600/japanese-fintech-paypay-prices-880-million-ipo-at-16-below-the-range",
        asOf: "2026-12-17",
      },
      {
        claim: "Secondary reporting (not PayPay's own release) described the stock as rising by almost 20% on its Nasdaq debut after the below-range IPO.",
        sourceUrl: "https://www.americanbanker.com/payments/news/paypay-stock-rises-by-almost-20-after-below-range-ipo-debut",
        asOf: "2026-12-17",
      },
    ],
    verifiedDate: "2026-12-17",
    notes:
      "An earlier draft described the Nasdaq IPO as \"planned\"/\"filed\" and still pending as of December 2026; it had in fact already priced and completed in March 2026, well before this verification date. This entry now cites PayPay's own March 12 and March 30, 2026 IR announcements directly, which give a materially more precise net-proceeds figure (~$603 million to PayPay) than the ~$880 million gross deal-size figure commonly reported secondhand — the two are not the same measurement and should not be used interchangeably. PayPay remains a SoftBank-affiliated company post-IPO per the (pre-IPO, not re-confirmed) ownership breakdown above.",
  },
  {
    id: "gmo-payment-gateway",
    name: "GMO Payment Gateway",
    nameJa: null,
    website: "https://www.gmo-pg.com/",
    primarySegment: "payments",
    secondarySegments: [],
    companyType: "Subsidiary of GMO Internet Group. Distinct from its own subsidiary, GMO Financial Gate.",
    hqCity: "Shibuya-ku, Tokyo",
    foundedYear: null,
    description: "A payment-processing/gateway company providing online and in-store payment infrastructure for merchants in Japan.",
    targetCustomers: "Online and offline merchants",
    keyProducts: ["Payment gateway/processing platform"],
    financialDomain: "Payment processing",
    aiApplications: "Fraud-detection integration with Forter (per public reporting).",
    technologyFocus: null,
    careersUrl: null,
    sources: ["https://www.gmo-pg.com/"],
    verifiedDate: "2026-12-17",
    notes: "Official English corporate page was unreachable during this research pass; GMO Payment Gateway and GMO Financial Gate are two distinct entities in a parent/subsidiary relationship — do not conflate.",
  },
  {
    id: "merpay",
    name: "Merpay",
    nameJa: null,
    website: "https://www.merpay.com/",
    primarySegment: "payments",
    secondarySegments: ["lending-financing"],
    companyType: "Subsidiary of Mercari, Inc.",
    hqCity: "Minato-ku, Tokyo",
    foundedYear: 2017,
    description: "Provides mobile payment and embedded-credit services integrated with the Mercari marketplace app.",
    targetCustomers: "Mercari marketplace users and consumers generally",
    keyProducts: ["Merpay (mobile payments)", "Mercari-integrated credit/BNPL features"],
    financialDomain: "Mobile payments, embedded consumer credit",
    aiApplications: "Machine-learning fraud-detection models (per public reporting).",
    technologyFocus: null,
    careersUrl: null,
    sources: ["https://www.merpay.com/"],
    verifiedDate: "2026-12-17",
    notes: "Japanese legal name sourced from registry/third-party sources rather than the company's own English page.",
  },
  {
    id: "netstars",
    name: "NETSTARS",
    nameJa: null,
    website: "https://netstars.co.jp/",
    primarySegment: "payments",
    secondarySegments: [],
    companyType: "Private company.",
    hqCity: "Tokyo",
    foundedYear: null,
    description: "Operates payment-acceptance infrastructure (StarPay and related products) for merchants in Japan.",
    targetCustomers: "Merchants accepting QR/mobile payments",
    keyProducts: ["StarPay (payment acceptance platform)"],
    financialDomain: "Payment acceptance infrastructure",
    aiApplications: "None publicly documented.",
    technologyFocus: null,
    careersUrl: null,
    sources: ["https://netstars.co.jp/"],
    verifiedDate: "2026-12-17",
  },
  {
    id: "sony-bank",
    name: "Sony Bank",
    nameJa: null,
    website: "https://moneykit.net/",
    primarySegment: "digital-banking",
    secondarySegments: [],
    companyType: "Licensed bank (Prime Minister's banking license, April 2001); part of the Sony Financial Group/Sony Group structure.",
    hqCity: "Tokyo",
    foundedYear: 2001,
    description: "An internet-only retail bank offering deposits, mortgage loans, and foreign-currency services, part of the Sony group.",
    targetCustomers: "Retail banking customers",
    keyProducts: ["Deposit accounts", "Mortgage loans (Sony Bank mortgage)", "Foreign-currency deposits"],
    financialDomain: "Retail/digital banking",
    aiApplications: "Mortgage-screening AI and a generative-AI partnership with Fujitsu (per public reporting).",
    technologyFocus: null,
    careersUrl: null,
    sources: ["https://moneykit.net/"],
    verifiedDate: "2026-12-17",
    notes: "Banking license confirmed via the company's own official history page; not independently cross-checked against the FSA's raw PDF registry in this pass. Exact current immediate parent post-2020 restructuring not fully confirmable.",
  },

  // --- Financial Management & Accounting ---
  {
    id: "money-forward",
    name: "Money Forward",
    nameJa: "株式会社マネーフォワード",
    website: "https://corp.moneyforward.com/en/",
    primarySegment: "financial-management-accounting",
    secondarySegments: ["open-banking-embedded-finance"],
    companyType: "Publicly listed — Tokyo Stock Exchange Prime Market, ticker 3994.",
    hqCity: "Minato-ku, Tokyo",
    foundedYear: 2012,
    description:
      "A Japanese fintech group providing cloud-based financial and back-office software for businesses and individuals, and personal finance management tools for consumers.",
    targetCustomers: "Businesses (incl. sole proprietors), individual consumers, financial institutions",
    keyProducts: [
      "Money Forward Cloud (back-office/accounting SaaS suite)",
      "Money Forward ME (personal finance/household budgeting app)",
      "Money Forward X (co-created financial services with partner institutions)",
    ],
    financialDomain: "Personal finance management (PFM), SME back-office/accounting SaaS, embedded finance",
    aiApplications:
      "Company states a strategic goal of becoming an \"AI-Native Company\" (stated ambition, not a named shipped AI feature as of this check).",
    technologyFocus: null,
    careersUrl: "https://recruit.moneyforward.com/en",
    sources: ["https://corp.moneyforward.com/en/", "https://j-lic.com/companies/3994", "https://stockanalysis.com/quote/tyo/3994/company"],
    verifiedDate: "2026-12-17",
  },
  {
    id: "freee",
    name: "freee",
    nameJa: "フリー株式会社",
    website: "https://corp.freee.co.jp/en/",
    primarySegment: "financial-management-accounting",
    secondarySegments: [],
    companyType: "Publicly listed — Tokyo Stock Exchange Growth Market, ticker 4478.",
    hqCity: "Shinagawa-ku, Tokyo",
    foundedYear: 2012,
    description:
      "Provides cloud-based business software for small and medium-sized businesses, positioned around the tagline \"Empower Small Businesses to Take Center Stage.\"",
    targetCustomers: "Small and medium-sized businesses (SMBs)",
    keyProducts: ["freee Accounting (cloud accounting software)", "freee HR (cloud payroll/HR software)"],
    financialDomain: "SME cloud accounting and HR/payroll SaaS",
    aiApplications: "None publicly documented.",
    technologyFocus: null,
    careersUrl: "https://jobs.freee.co.jp/",
    sources: ["https://corp.freee.co.jp/en/", "https://j-lic.com/companies/4478", "https://jobs.freee.co.jp/"],
    verifiedDate: "2026-12-17",
  },

  // --- WealthTech ---
  {
    id: "wealthnavi",
    name: "WealthNavi",
    nameJa: "ウェルスナビ株式会社",
    website: "https://corp.wealthnavi.com/",
    primarySegment: "wealthtech",
    secondarySegments: [],
    companyType:
      "Subsidiary of MUFG Bank. Confirmed delisted from the Tokyo Stock Exchange Growth Market on March 4, 2025 (per WealthNavi's own IR archive) — no longer an independent publicly listed company (previously ticker 7342). MUFG Bank's tender offer, completed January 20, 2025, raised its stake to 92.45% of voting rights; the company's current, post-delisting ownership percentage (after any subsequent squeeze-out) was not independently confirmed in this research pass — see claims below.",
    hqCity: "Shinagawa-ku, Tokyo",
    foundedYear: 2015,
    description:
      "Operates Japan's robo-advisor investment service, providing automated, algorithm-driven global ETF portfolio management for retail investors. Registered Financial Instruments Business Operator and Funds Transfer Service Provider (Kanto Local Finance Bureau).",
    targetCustomers: "Retail/individual investors",
    keyProducts: ["WealthNavi robo-advisor (automated global ETF portfolio investing/rebalancing)", "NISA-compatible accounts"],
    financialDomain: "Wealth management / robo-advisory",
    aiApplications: "None publicly documented with specific technical detail — WealthNavi describes its service as \"algorithm-driven,\" not explicitly AI-branded. This describes what was found in the sources reviewed, not a confirmed absence of any AI capability.",
    technologyFocus: null,
    careersUrl: "https://hrmos.co/pages/wealthnavi/jobs",
    sources: ["https://corp.wealthnavi.com/en/aboutus/outline", "https://corp.wealthnavi.com/en/ir/library", "https://j-lic.com/companies/7342", "https://www.businesswire.com/news/home/20250120626657/en"],
    claims: [
      {
        claim: "WealthNavi was delisted from the Tokyo Stock Exchange Growth Market on March 4, 2025.",
        sourceUrl: "https://corp.wealthnavi.com/en/ir/library",
        asOf: "2026-12-17",
      },
      {
        claim: "MUFG Bank's voting-rights ownership of WealthNavi reached 92.45% following the tender offer completed January 20, 2025 (up from 15.13% before the offer). This is the most recent ownership percentage independently confirmed in this research — it predates the March 2025 delisting, and WealthNavi's current ownership structure (likely higher, if a post-tender squeeze-out followed, as is typical before a full delisting) was not separately re-verified.",
        sourceUrl: "https://www.businesswire.com/news/home/20250120626657/en",
        asOf: "2026-12-17",
      },
    ],
    verifiedDate: "2026-12-17",
    notes:
      "Delisting is a confirmed, completed fact (Mar. 4, 2025), not an in-progress event — corrected in this research-quality review from an earlier draft that described it as still in progress. The 92.45% ownership figure is a historical snapshot from the January 2025 tender-offer result, not a current, re-verified figure; it is presented as such, not reused as a present-tense fact.",
  },
  {
    id: "folio",
    name: "FOLIO",
    nameJa: "株式会社FOLIO（運営会社）／株式会社FOLIOホールディングス（親会社）",
    website: "https://folio-sec.com/",
    primarySegment: "wealthtech",
    secondarySegments: ["open-banking-embedded-finance"],
    companyType:
      "FOLIO Holdings Co., Ltd. (the parent/holding company — distinct from its operating subsidiary, FOLIO Co., Ltd., which runs the consumer/B2B products) was scheduled, per a JPX pre-listing notice dated December 16, 2026, to list on the Tokyo Stock Exchange Growth Market on December 17, 2026 under ticker 677A, with its offer price set at ¥780. This research could not independently confirm that first-day trading actually completed on schedule — see claims below; do not read this record as asserting the IPO has completed. SBI Group-affiliated per IPO filing, though the filing does not state an ongoing parent/subsidiary relationship with SBI.",
    hqCity: "Chiyoda-ku, Tokyo",
    foundedYear: 2015,
    description:
      "A wealth-management fintech offering direct-to-consumer robo-advisor investing (ROBOPRO, OMAKASE INVEST) and licensing its 4RAP discretionary-investment (wrap-account) platform to securities firms. Registered Financial Instruments Business Operator (Kanto Local Finance Bureau).",
    targetCustomers: "Retail investors (direct consumer app); securities firms and financial institutions (4RAP B2B platform)",
    keyProducts: ["ROBOPRO (automated robo-advisor)", "OMAKASE INVEST (simplified onboarding, model portfolios)", "4RAP (B2B wrap-account platform)"],
    financialDomain: "Robo-advisory wealth management",
    aiApplications: "ROBOPRO is described by FOLIO as a fully automated, AI-driven robo-advisor that forecasts markets and adjusts asset allocation monthly.",
    technologyFocus: "\"AI investment management\" per the JPX listing summary (no further technical detail).",
    careersUrl: "https://corp.folio-sec.com/recruit/",
    sources: [
      "https://folio-sec.com/",
      "https://www.jpx.co.jp/english/listing/stocks/new/vk0khi000002u6f8-att/12FOLIOHoldings-OutlineEN.pdf",
      "https://s.minkabu.jp/news/4681606",
      "https://www.jpx.co.jp/news/1031/20261216_01.html",
      "https://www.jpx.co.jp/listing/stocks/new/",
    ],
    claims: [
      {
        claim: "A JPX pre-listing (matching-mechanism) notice dated December 16, 2026 set FOLIO Holdings' TSE Growth Market listing for December 17, 2026 under ticker 677A, with an order-book center price of ¥780. The notice describes the mechanism for setting the first trade price; it does not itself report that trading started or a first-trade price was set.",
        sourceUrl: "https://www.jpx.co.jp/news/1031/20261216_01.html",
        asOf: "2026-12-17",
      },
      {
        claim: "JPX's own new-listings table (last updated 2026-12-15, the most current primary-source check available at the time of this verification) still shows FOLIO Holdings (677A) with a listing date of 2026-12-17 and a provisional price range of ¥700–780; it gives no first-trade price or any indication that trading has begun.",
        sourceUrl: "https://www.jpx.co.jp/listing/stocks/new/",
        asOf: "2026-12-17",
      },
    ],
    verifiedDate: "2026-12-17",
    notes:
      "This research pass could not independently confirm that FOLIO Holdings' listing actually completed on its scheduled date — only that it was scheduled, with an offer price already set, per JPX's own pre-listing notice and its general new-listings table (both last updated Dec 15–16, 2026, the most recent primary-source snapshot available). Re-verify against current exchange/market data (e.g. an actual first-trade price, or the stock's presence in regular TSE listings) before describing the IPO as completed in any published article. This is the one optional field this research could not fully close out; per editorial guidance, that alone should not block publishing the rest of this well-sourced record.",
  },
  {
    id: "money-design",
    name: "Money Design",
    nameJa: "株式会社お金のデザイン",
    website: "https://www.money-design.com/",
    primarySegment: "wealthtech",
    secondarySegments: ["financial-management-accounting"],
    companyType:
      "Independent, FSA-registered Financial Instruments Business Operator (Kanto Local Finance Bureau, Registration No. 2796). In 2021 transferred its Type I brokerage/custody business to SMBC Nikko Securities via an absorption-type company split, while retaining investment-management/advisory and DC-pension-administration businesses. Independent and currently operating — not merged with WealthNavi, a separate, unrelated company.",
    hqCity: "Chuo-ku, Tokyo",
    foundedYear: 2013,
    description:
      "A WealthTech company offering Japan's first full-suite robo-advisor, building diversified global portfolios for retail investors, plus iDeCo product-selection support.",
    targetCustomers: "Individual retail investors, including first-time investors and iDeCo savers, reached directly and through partner institutions",
    keyProducts: ["THEO (robo-advisor)", "THEO+ (co-branded variants, e.g. THEO+ docomo, THEO+ SBI Shinsei Bank)", "MYDC (iDeCo investment-trust selection)"],
    financialDomain: "WealthTech / robo-advisory / discretionary asset management",
    aiApplications:
      "THEO Growth AI Fund and THEO Income AI Fund are named products; the specific AI methodology is not publicly detailed on the company's own site.",
    technologyFocus: "Robo-advisor / algorithmic asset-allocation engine (general description only).",
    careersUrl: "https://www.money-design.com/jobs/",
    sources: ["https://www.money-design.com/company/", "https://paymentnavi.com/?p=102160"],
    verifiedDate: "2026-12-17",
    notes: "Commonly confused with WealthNavi (both Japanese robo-advisors) — they are unrelated companies.",
  },

  // --- Lending & Financing ---
  {
    id: "paidy",
    name: "Paidy",
    nameJa: "Paidy合同会社",
    website: "https://paidy.com/",
    primarySegment: "payments",
    secondarySegments: ["lending-financing"],
    companyType:
      "Subsidiary of PayPal Holdings, Inc. (PayPal announced completion of acquiring all shares on 2021-10-13). \"Wholly owned subsidiary\" is a reasonable inference from \"acquired all shares,\" not a directly quoted phrase.",
    hqCity: null,
    foundedYear: 2008,
    description: "Operates Paidy, a buy-now-pay-later (BNPL) deferred-payment service usable at a large network of Japanese online merchants, including Amazon.co.jp.",
    targetCustomers: "Japanese online consumers/shoppers",
    keyProducts: ["Paidy (monthly lump-sum deferred payment)", "Paidy Plus", "Paidy Anywhere (Visa-accepting merchants)"],
    financialDomain: "Consumer buy-now-pay-later (BNPL) / deferred payment",
    aiApplications: "None publicly documented.",
    technologyFocus: null,
    careersUrl: "https://corp.paidy.com/recruit/",
    sources: [
      "https://corp.paidy.com/news/article/4FfOxGFNaCtZaRse4XK7sY",
      "https://techcrunch.com/2021/09/08/paypal-acquires-japans-paidy-for-2-7b-to-crack-the-buy-now-pay-later-market-in-asia",
      "https://en.wikipedia.org/wiki/Paidy",
    ],
    verifiedDate: "2026-12-17",
    notes:
      "Legal form (K.K. historically vs. GK now shown on its own site), founding year (2008 vs. an implied ~2014 anniversary), headquarters address, and payment-registration category were not cleanly confirmable — flagged rather than asserted.",
  },
  {
    id: "olta",
    name: "OLTA",
    nameJa: "OLTA株式会社",
    website: "https://olta.co.jp/",
    primarySegment: "lending-financing",
    secondarySegments: ["open-banking-embedded-finance"],
    companyType: "Private company (no evidence of public listing); selected for the MUFG Digital Accelerator program per third-party coverage.",
    hqCity: "Minato-ku, Tokyo",
    foundedYear: 2017,
    description:
      "Operates OLTA, a fully online invoice-factoring (cloud factoring) service letting small and mid-sized Japanese businesses convert invoices/receivables into cash without a bank loan or equity investment.",
    targetCustomers: "Small and medium-sized enterprises",
    keyProducts: ["OLTA (cloud invoice-factoring service)", "INVOY (accounts receivable/payable management platform)", "INVOYカード (no-fee corporate card)"],
    financialDomain: "Invoice factoring / SME receivables financing",
    aiApplications: "None publicly documented.",
    technologyFocus: null,
    careersUrl: "https://corp.olta.co.jp/recruit/",
    sources: ["https://corp.olta.co.jp/", "https://olta.co.jp/", "https://www.antelope.co.jp/major_players/players_s_details.html?id=699"],
    verifiedDate: "2026-12-17",
    notes:
      "Specific financial-license/registration status not confirmed in the FSA Type II Financial Instruments Business list sections checked — stated as unverified, not assumed either way.",
  },
  {
    id: "iyell",
    name: "iYell",
    nameJa: "iYell株式会社",
    website: "https://iyell.co.jp/",
    primarySegment: "lending-financing",
    secondarySegments: ["open-banking-embedded-finance"],
    companyType: "Private company (no evidence of public listing).",
    hqCity: "Meguro-ku, Tokyo",
    foundedYear: 2016,
    description:
      "A mortgage-tech company providing technology to streamline Japan's home-loan process for housing/real-estate companies, financial institutions, and homebuyers.",
    targetCustomers: "Housing and real estate companies, financial institutions, individual homebuyers",
    keyProducts: ["いえーる ダンドリ (mortgage operations/workflow system)", "モーゲージコア (mortgage support tools for financial institutions)", "住宅ローンの窓口 (consumer mortgage information site)"],
    financialDomain: "Mortgage/home-loan intermediation and workflow technology",
    aiApplications: "None publicly documented.",
    technologyFocus: null,
    careersUrl: "https://recruit.iyell.co.jp/",
    sources: ["https://iyell.co.jp/", "https://prtimes.jp/main/html/rd/p/000000488.000020127.html"],
    verifiedDate: "2026-12-17",
    notes:
      "The company's own press release states a 金融サービス仲介業 (Registered Financial Service Intermediary) registration, but this entry was not found in the FSA registrant-list PDF checked. The company's self-reported claim is noted as self-reported, not independently confirmed against the regulator's own list.",
  },

  // --- InsurTech ---
  {
    id: "justincase-technologies",
    name: "justInCase Technologies",
    nameJa: "株式会社justInCaseTechnologies",
    website: "https://justincase-tech.com/",
    primarySegment: "insurtech",
    secondarySegments: ["financial-ai-automation"],
    companyType:
      "Independent operating company, established 2019 by justInCase Inc. (the P2P insurer). justInCase Inc. itself became a wholly-owned subsidiary of Sony Financial Group and was renamed Sony Small Amount and Short Term Insurance Co., Ltd. (effective Oct 2025) — whether justInCase Technologies' own ownership changed as a result is unconfirmed.",
    hqCity: "Nihonbashi, Chuo-ku, Tokyo",
    foundedYear: 2019,
    description:
      "InsurTech company providing cloud SaaS insurance operations systems to large insurers, short-term insurers, and corporate agencies, plus AI-driven sales-support and back-office tools.",
    targetCustomers: "Large P&C/life insurers, small-amount short-term insurers, corporate insurance agencies",
    keyProducts: ["joinsure (SaaS: solicitation, policy/contract, claims management)", "joinsure AI insurance-sales-support series", "AI agent + BPO service for corporate agencies"],
    financialDomain: "InsurTech / insurance SaaS & AI",
    aiApplications:
      "Generative-AI lead-scoring tool for drop-off insurance applicants; AI agent service combining AI-led back-office processing with custom in-house AI agents for quoting and corporate-contract review.",
    technologyFocus: "Generative-AI/LLM-based tooling (not otherwise detailed).",
    careersUrl: "https://justincase.jp/careers",
    sources: ["https://justincase-tech.com/", "https://prtimes.jp/main/html/rd/p/000000048.000046872.html", "https://initial.inc/companies/A-29150"],
    verifiedDate: "2026-12-17",
    notes: "Legally distinct from justInCase Inc. (now Sony Small Amount and Short Term Insurance) — do not conflate the two.",
  },
  {
    id: "hokan-group",
    name: "Hokan Group",
    nameJa: "株式会社hokan（運営会社）／Hokanグループ",
    website: "https://www.corp.hkn.jp/",
    primarySegment: "insurtech",
    secondarySegments: ["financial-ai-automation"],
    companyType: "Group/holding structure comprising hokan Inc. (agency SaaS), CIEN (insurance consulting), and Frich (P2P coverage).",
    hqCity: "Nihonbashi Kayabacho, Chuo-ku, Tokyo",
    foundedYear: 2017,
    description:
      "Develops and operates \"hokan,\" a customer/contract-management SaaS for insurance agencies and insurers; the group frames its mission as building a cloud/AI-based insurance distribution platform.",
    targetCustomers: "Insurance agencies (agency CRM); large non-life/life insurers (enterprise)",
    keyProducts: ["hokan (agency CRM/contract management)", "MCP Server (trial, connects CRM API to AI agents)", "AI dialogue-support tool for agency self-inspection"],
    financialDomain: "InsurTech",
    aiApplications:
      "Trial MCP server letting AI agents read/write CRM data; AI-based dialogue-support tool for agency self-inspection (co-developed with Mitsui Sumitomo Insurance); AI phone-reception pilot (with Mitsui & Co. Insurance).",
    technologyFocus: "Model Context Protocol (MCP) integration — publicly stated.",
    careersUrl: null,
    sources: [
      "https://www.corp.hkn.jp/",
      "https://thebridge.jp/2025/10/hokan-group-1b-yen-debt-for-insurtech-platform",
      "https://prtimes.jp/main/html/rd/p/000000176.000028337.html",
    ],
    verifiedDate: "2026-12-17",
    notes: "hokan.co.jp belongs to an unrelated waste-management company (株式会社豊肥環境センター) — the correct official site is corp.hkn.jp. No single official careers URL found.",
  },

  // --- RegTech & Digital Identity ---
  {
    id: "liquid-inc-ekyc",
    name: "Liquid",
    nameJa: "株式会社Liquid",
    website: "https://liquidinc.asia/en/",
    primarySegment: "regtech-digital-identity",
    secondarySegments: [],
    companyType: "Wholly-owned subsidiary of ELEMENTS, Inc. (listed on Tokyo Stock Exchange Growth Market).",
    hqCity: "Nihonbashi Honcho, Chuo-ku, Tokyo",
    foundedYear: 2018,
    description:
      "eKYC/digital-identity company bridging identity verification and daily authentication via biometrics and image/big-data analysis.",
    targetCustomers: "Finance, fintech, telecom, and sharing-economy companies",
    keyProducts: ["LIQUID eKYC (online identity verification)", "LIQUID Auth (passkey/face authentication)", "FacePorts (biometric access control)", "PASS (personal-ID management app)"],
    financialDomain: "RegTech / eKYC / digital identity",
    aiApplications: "AI-powered facial recognition within LIQUID eKYC; an AI verification function/dashboard automating identity-verification operations.",
    technologyFocus: "Biometrics (facial recognition), image and big-data analysis.",
    careersUrl: null,
    sources: ["https://liquidinc.asia/en/", "https://liquidinc.asia/en/company", "https://www.digital.go.jp/news/1390fa20-61f8-405f-8477-1f7a0f67cce1"],
    verifiedDate: "2026-12-17",
    notes: "\"Liquid\" is a reused/generic name internationally (crypto exchange, US hosting) — this is specifically the Japanese eKYC entity, an ELEMENTS subsidiary.",
  },
  {
    id: "trustdock",
    name: "TRUSTDOCK",
    nameJa: "株式会社TRUSTDOCK",
    website: "https://biz.trustdock.io/",
    primarySegment: "regtech-digital-identity",
    secondarySegments: [],
    companyType: "Independent company; originated as a project inside Gaiax Corporation, spun off 2017–2018.",
    hqCity: "Kyobashi, Chuo-ku, Tokyo",
    foundedYear: 2017,
    description:
      "Digital identity verification (eKYC) specialist providing online identity-verification APIs for businesses, with a focus on AML/CDD compliance for financial institutions.",
    targetCustomers: "Financial institutions, car sharing, insurance, ride sharing, telecom, secondhand-goods platforms, real-estate crowdfunding",
    keyProducts: ["eKYC identity-verification API", "Corporate eKYC", "Anti-social-forces (反社) risk screening", "Digital ID wallet"],
    financialDomain: "RegTech / eKYC / digital identity",
    aiApplications: "None publicly documented.",
    technologyFocus: null,
    careersUrl: "https://biz.trustdock.io/recruit/",
    sources: ["https://biz.trustdock.io/company", "https://kigyolog.com/interview.php?id=163"],
    verifiedDate: "2026-12-17",
  },

  // --- Digital Banking ---
  {
    id: "paypay-bank",
    name: "PayPay Bank",
    nameJa: "PayPay銀行株式会社",
    website: "https://www.paypay-bank.co.jp/en/",
    primarySegment: "digital-banking",
    secondarySegments: ["payments"],
    companyType:
      "Licensed bank, subsidiary of PayPay Corporation (since April 2025); previously a consolidated subsidiary of Yahoo Japan/LY Corporation since 2018. Banking license confirmed via Japan FSA's official licensed-banks list.",
    hqCity: "Shinjuku-ku, Tokyo",
    foundedYear: 2000,
    description:
      "A digital-first (internet-only) retail bank offering deposit accounts, loans, and smartphone-based banking services, tightly integrated with the PayPay payments ecosystem. Founded as Japan Net Bank, Inc.; renamed PayPay Bank in April 2021.",
    targetCustomers: "Individual retail banking customers, especially PayPay app users; business/SME accounts",
    keyProducts: ["Ordinary deposit accounts", "PayPay-linked banking", "Loans (incl. Japan Finance Corporation account-transfer partnership)"],
    financialDomain: "Retail/digital banking, deposit-taking, payments-linked banking",
    aiApplications: "None publicly documented.",
    technologyFocus: null,
    careersUrl: "https://www.paypay-bank.co.jp/recruit/",
    sources: ["https://www.paypay-bank.co.jp/company/history.html", "https://www.fsa.go.jp/en/regulated/licensed/city.pdf"],
    verifiedDate: "2026-12-17",
    notes: "LY Corporation's current exact ownership percentage in PayPay Corporation (PayPay Bank's ultimate parent chain) could not be confirmed.",
  },
  {
    id: "rakuten-bank",
    name: "Rakuten Bank",
    nameJa: null,
    website: "https://www.rakuten-bank.co.jp/corp/english/about/profile.html",
    primarySegment: "digital-banking",
    secondarySegments: [],
    companyType:
      "Licensed bank, publicly listed on Tokyo Stock Exchange Prime Market (ticker 5838; listed April 2023), and a consolidated subsidiary of Rakuten Group, Inc. (Rakuten Group's ownership ratio: 49.26% as of Dec. 31, 2024, per Rakuten Bank's own disclosure). Banking license confirmed via Japan FSA's official licensed-banks list.",
    hqCity: "Minato-ku, Tokyo",
    foundedYear: 2000,
    description:
      "An internet-only bank in the Rakuten Group ecosystem, offering deposit, lending, and settlement services integrated with Rakuten's e-commerce and points ecosystem.",
    targetCustomers: "Retail/individual banking customers, particularly Rakuten ecosystem users",
    keyProducts: ["Ordinary/time deposits", "Personal loans", "Mortgage loans", "Debit/settlement services integrated with Rakuten Points/Card"],
    financialDomain: "Retail/digital banking, deposit-taking, consumer lending",
    aiApplications: "None publicly documented.",
    technologyFocus: null,
    careersUrl: "https://www.rakuten-bank.co.jp/corp/careers/",
    sources: ["https://www.rakuten-bank.co.jp/corp/english/about/profile.html", "https://www.fsa.go.jp/en/regulated/licensed/city.pdf"],
    verifiedDate: "2026-12-17",
    notes: "Full Japanese legal name string not independently confirmed from an official Rakuten Bank page in this pass.",
  },
];

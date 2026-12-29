import { CourseMeta } from "@/types/academy";

/**
 * The 12 planned learning tracks from the Phase 1 brief (§12). These are
 * planned tracks, not completed courses — plannedTopics are an honest
 * curriculum preview, not titles of lessons that already exist. Course
 * publication status and lesson counts are computed dynamically from the
 * actual Markdown lesson files (see src/lib/academy.ts), never hardcoded
 * here, so this file can never drift out of sync with what's really
 * published.
 */
export const COURSES: CourseMeta[] = [
  {
    slug: "banking-fundamentals",
    order: 1,
    category: "Finance Foundations",
    title: "Banking Fundamentals",
    description:
      "The core concepts behind how banks operate — accounts, payments, lending, and the regulatory context around them.",
    plannedTopics: [
      "How a bank's core systems are structured",
      "Payments and settlement basics",
      "Lending and credit fundamentals",
      "An overview of banking regulation",
    ],
  },
  {
    slug: "financial-planning",
    order: 2,
    category: "Finance Foundations",
    title: "Financial Planning",
    description: "Foundations of personal and business financial planning.",
    plannedTopics: [
      "Budgeting and cash-flow fundamentals",
      "Risk and insurance basics",
      "Long-term planning concepts",
    ],
  },
  {
    slug: "financial-engineering",
    order: 3,
    category: "Finance Foundations",
    title: "Financial Engineering",
    description: "Quantitative and engineering approaches to financial problems.",
    plannedTopics: [
      "Financial modeling fundamentals",
      "Quantitative methods overview",
      "Where engineering meets financial products",
    ],
  },
  {
    slug: "requirements-engineering",
    order: 4,
    category: "System Architecture",
    title: "Requirements Engineering",
    description:
      "Turning business needs into clear, testable technical requirements — grounded in real bridge-engineering practice.",
    prioritized: false,
    plannedTopics: [
      "Eliciting requirements from stakeholders",
      "Writing specifications engineers can build from",
      "Requirements traceability",
    ],
  },
  {
    slug: "system-design",
    order: 5,
    category: "System Architecture",
    title: "System Design",
    description:
      "Designing reliable, maintainable systems — from screen and API design to database and integration architecture.",
    prioritized: true,
    prerequisites: ["requirements-engineering"],
    plannedTopics: [
      "Screen and API design fundamentals",
      "Database architecture patterns",
      "Enterprise integration approaches",
      "Design quality and review practices",
      "Scalability and reliability patterns",
    ],
  },
  {
    slug: "cloud-architecture",
    order: 6,
    category: "System Architecture",
    title: "Cloud Architecture",
    description: "Designing and operating cloud-based systems, grounded in real AWS and GCP experience.",
    plannedTopics: [
      "Core cloud architecture patterns",
      "Infrastructure as code basics",
      "Monitoring and operational readiness",
    ],
  },
  {
    slug: "financial-ai-fundamentals",
    order: 7,
    category: "Artificial Intelligence",
    title: "Financial AI Fundamentals",
    description: "An introduction to how AI techniques apply specifically to financial services problems.",
    prioritized: true,
    plannedTopics: [
      "What makes Financial AI different from general AI",
      "Common Financial AI use cases",
      "Data considerations specific to finance",
    ],
  },
  {
    slug: "ai-solution-architecture",
    order: 8,
    category: "Artificial Intelligence",
    title: "AI Solution Architecture",
    description: "Architecting AI-powered solutions — where this specialization is still actively developing, not an already-mastered skill.",
    prioritized: true,
    prerequisites: ["financial-ai-fundamentals", "system-design"],
    plannedTopics: [
      "Architecture patterns for AI-powered systems",
      "Embeddings and vector search fundamentals",
      "RAG (Retrieval-Augmented Generation) system design",
      "LLM application architecture — guardrails, orchestration, evaluation",
      "Where AI agents fit into a solution architecture",
    ],
  },
  {
    slug: "ai-agent-architecture",
    order: 9,
    category: "Artificial Intelligence",
    title: "AI Agent Architecture",
    description: "Designing agentic workflows — an active-learning area, not yet backed by shipped production systems.",
    plannedTopics: [
      "What an AI agent is, concretely",
      "Agentic workflow design patterns",
      "Where human-in-the-loop review fits in",
    ],
  },
  {
    slug: "financial-ai-governance",
    order: 10,
    category: "Governance & Consulting",
    title: "Financial AI Governance",
    description: "Guardrails, audit logging, and model risk management for AI systems operating in a financial context.",
    plannedTopics: [
      "AI security and guardrail fundamentals",
      "Audit logging for AI systems",
      "An introduction to model risk management",
    ],
  },
  {
    slug: "enterprise-ai-platform",
    order: 11,
    category: "Governance & Consulting",
    title: "Enterprise AI Platform",
    description: "What it takes to run AI capabilities as a platform inside a larger enterprise.",
    plannedTopics: [
      "Platform thinking for enterprise AI",
      "Identity and access management for AI systems",
      "Operating AI capabilities at enterprise scale",
    ],
  },
  {
    slug: "design-quality-engineering",
    order: 13,
    category: "Quality Engineering",
    title: "AI Design Quality Engineering",
    description:
      "Requirements quality, design consistency, traceability, and defect/root-cause analysis — a 2027 strategic focus, with AI used as a rule-based assistant, not a replacement for engineering judgment.",
    prioritized: true,
    prerequisites: ["requirements-engineering", "system-design"],
    plannedTopics: [
      "Practitioner: writing testable acceptance criteria and design review checklists",
      "Advanced: change impact analysis across a service boundary",
      "AI Engineering: where rule-based checks end and an LLM-assisted reviewer begins (with required human review)",
      "Expert: building and governing a quality-engineering platform for a team",
    ],
  },
  {
    slug: "financial-ai-consulting",
    order: 12,
    category: "Governance & Consulting",
    title: "Financial AI Consulting",
    description: "How to advise organizations adopting Financial AI — connecting business problems to AI-enabled solutions.",
    plannedTopics: [
      "Business problem analysis for AI adoption",
      "Cost-benefit analysis for AI initiatives",
      "Structuring an AI transformation engagement",
    ],
  },
];

export function getCourseBySlug(slug: string): CourseMeta | undefined {
  return COURSES.find((c) => c.slug === slug);
}

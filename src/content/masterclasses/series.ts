import { MasterclassSeries } from "@/types/masterclass";

/**
 * The Masterclass series, matching the priority content categories from
 * the Phase 2 brief (§5). A series groups related videos (e.g. "System
 * Design Masterclass") independently of Academy course numbering — see
 * src/types/masterclass.ts for why masterclassNumber is kept separate from
 * Academy lessonNumber.
 */
export const MASTERCLASS_SERIES: MasterclassSeries[] = [
  {
    id: "system-design",
    order: 1,
    title: "System Design Masterclass",
    description:
      "Designing reliable, maintainable systems — screen design, event design, API design, database design, and the practices that tie them together.",
    relatedCourseId: "system-design",
  },
  {
    id: "financial-ai",
    order: 2,
    title: "Financial AI Masterclass",
    description: "How AI techniques apply specifically to financial services problems.",
    relatedCourseId: "financial-ai-fundamentals",
  },
  {
    id: "ai-solution-architecture",
    order: 3,
    title: "AI Solution Architecture Masterclass",
    description: "Architecting AI-powered solutions — RAG, LLM application architecture, embeddings, vector search.",
    relatedCourseId: "ai-solution-architecture",
  },
  {
    id: "requirements-engineering",
    order: 4,
    title: "Requirements Engineering",
    description: "Turning business needs into clear, testable technical requirements.",
    relatedCourseId: "requirements-engineering",
  },
  {
    id: "cloud-architecture",
    order: 5,
    title: "Cloud Architecture",
    description: "Designing and operating cloud-based systems.",
    relatedCourseId: "cloud-architecture",
  },
  {
    id: "other-professional-development",
    order: 6,
    title: "Other Professional Development",
    description: "Career, communication, and technical-coordination topics that don't fit a dedicated series yet.",
    // No single matching Academy course — deliberately left unset rather
    // than guessed.
  },
];

export function getSeriesById(id: string): MasterclassSeries | undefined {
  return MASTERCLASS_SERIES.find((s) => s.id === id);
}

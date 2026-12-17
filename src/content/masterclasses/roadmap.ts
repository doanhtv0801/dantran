import { LearningRoadmapSeries } from "@/types/masterclass";

/**
 * The Learning Roadmap for the three priority Masterclass series — the
 * planned curriculum topics from the Masterclass Library Content
 * Integration brief (§4), kept deliberately separate from
 * src/content/masterclasses/entries.ts's MASTERCLASS_ENTRIES (see the
 * LearningRoadmapTopic doc comment in src/types/masterclass.ts for why).
 *
 * These are topics, not promises of exact future masterclass numbering:
 * where a real published video already exists for a series, its actual
 * topic and number (in entries.ts) take priority and are shown as the
 * real thing, even where they don't line up 1:1 with the topic in the
 * same position below (flagged explicitly in the integration report —
 * e.g. the real "Financial AI Masterclass 001" published video is about
 * AI agents, a topic not in this list at all, while this list's own
 * position 1, "Artificial Intelligence", remains not yet covered by any
 * real video).
 */
export const LEARNING_ROADMAP: LearningRoadmapSeries[] = [
  {
    seriesId: "system-design",
    topics: [
      { position: 1, title: "System Design Fundamentals" },
      { position: 2, title: "Screen Design" },
      { position: 3, title: "Event Design" },
      { position: 4, title: "API Design" },
      { position: 5, title: "Database Design" },
      { position: 6, title: "Table Design" },
      { position: 7, title: "Sequence Diagrams" },
      { position: 8, title: "Requirements Traceability" },
      { position: 9, title: "Design Consistency" },
      { position: 10, title: "Impact Analysis" },
    ],
  },
  {
    seriesId: "financial-ai",
    topics: [
      { position: 1, title: "Artificial Intelligence" },
      { position: 2, title: "Generative AI" },
      { position: 3, title: "Large Language Models" },
      { position: 4, title: "Machine Learning" },
      { position: 5, title: "Deep Learning" },
      { position: 6, title: "Neural Networks" },
      { position: 7, title: "Transformers" },
      { position: 8, title: "Tokens" },
      { position: 9, title: "Embeddings" },
      { position: 10, title: "Vector Databases" },
    ],
  },
  {
    seriesId: "ai-solution-architecture",
    topics: [
      { position: 1, title: "AI Solution Architecture Fundamentals" },
      { position: 2, title: "RAG Architecture" },
      // A published written Academy lesson already covers this topic
      // (ai-solution-architecture-03) even though no verified Masterclass
      // video has been registered for it yet — see relatedLessonId's doc
      // comment in src/types/masterclass.ts.
      { position: 3, title: "LLM Application Architecture", relatedLessonId: "ai-solution-architecture-03" },
      { position: 4, title: "Embedding Pipeline" },
      { position: 5, title: "Vector Search Architecture" },
      { position: 6, title: "AI API Integration" },
      { position: 7, title: "AI Gateway" },
      { position: 8, title: "Financial Calculation Engine" },
      { position: 9, title: "Hybrid AI Architecture" },
      { position: 10, title: "AI Agent Architecture" },
    ],
  },
];

export function getRoadmapBySeriesId(seriesId: string): LearningRoadmapSeries | undefined {
  return LEARNING_ROADMAP.find((s) => s.seriesId === seriesId);
}

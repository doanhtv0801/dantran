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
      { position: 1, title: "System Design Fundamentals", vi: "Nền tảng thiết kế hệ thống" },
      { position: 2, title: "Screen Design", vi: "Thiết kế màn hình" },
      { position: 3, title: "Event Design", vi: "Thiết kế sự kiện" },
      { position: 4, title: "API Design", vi: "Thiết kế API" },
      { position: 5, title: "Database Design", vi: "Thiết kế cơ sở dữ liệu" },
      { position: 6, title: "Table Design", vi: "Thiết kế bảng dữ liệu" },
      { position: 7, title: "Sequence Diagrams", vi: "Sơ đồ trình tự" },
      { position: 8, title: "Requirements Traceability", vi: "Truy vết yêu cầu" },
      { position: 9, title: "Design Consistency", vi: "Tính nhất quán thiết kế" },
      { position: 10, title: "Impact Analysis", vi: "Phân tích tác động" },
    ],
  },
  {
    seriesId: "financial-ai",
    topics: [
      { position: 1, title: "Artificial Intelligence", vi: "Trí tuệ nhân tạo" },
      { position: 2, title: "Generative AI", vi: "AI tạo sinh" },
      { position: 3, title: "Large Language Models", vi: "Mô hình ngôn ngữ lớn (LLM)" },
      { position: 4, title: "Machine Learning", vi: "Học máy" },
      { position: 5, title: "Deep Learning", vi: "Học sâu" },
      { position: 6, title: "Neural Networks", vi: "Mạng nơ-ron" },
      { position: 7, title: "Transformers", vi: "Kiến trúc Transformer" },
      { position: 8, title: "Tokens", vi: "Token" },
      { position: 9, title: "Embeddings", vi: "Embedding (vector hóa)" },
      { position: 10, title: "Vector Databases", vi: "Cơ sở dữ liệu vector" },
    ],
  },
  {
    seriesId: "ai-solution-architecture",
    topics: [
      { position: 1, title: "AI Solution Architecture Fundamentals", vi: "Nền tảng kiến trúc giải pháp AI" },
      { position: 2, title: "RAG Architecture", vi: "Kiến trúc RAG" },
      // A published written Academy lesson already covers this topic
      // (ai-solution-architecture-03) even though no verified Masterclass
      // video has been registered for it yet — see relatedLessonId's doc
      // comment in src/types/masterclass.ts.
      {
        position: 3,
        title: "LLM Application Architecture",
        vi: "Kiến trúc ứng dụng LLM",
        relatedLessonId: "ai-solution-architecture-03",
      },
      { position: 4, title: "Embedding Pipeline", vi: "Pipeline embedding" },
      { position: 5, title: "Vector Search Architecture", vi: "Kiến trúc tìm kiếm vector" },
      { position: 6, title: "AI API Integration", vi: "Tích hợp API AI" },
      { position: 7, title: "AI Gateway", vi: "Cổng AI (AI Gateway)" },
      { position: 8, title: "Financial Calculation Engine", vi: "Engine tính toán tài chính" },
      { position: 9, title: "Hybrid AI Architecture", vi: "Kiến trúc AI lai (Hybrid AI)" },
      { position: 10, title: "AI Agent Architecture", vi: "Kiến trúc AI Agent" },
    ],
  },
];

export function getRoadmapBySeriesId(seriesId: string): LearningRoadmapSeries | undefined {
  return LEARNING_ROADMAP.find((s) => s.seriesId === seriesId);
}

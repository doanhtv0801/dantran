import type { ArchitectureEntry } from "@/types/architecture";

/**
 * The Architecture Library catalog — 8 entries, 5 published this round
 * (2 newly written for the 2027 brief, 3 promoted from the Phase 2 draft
 * library per src/content/architecture/README.md), 3 honestly marked
 * "planned" with no fabricated content behind them. Order is catalog
 * order, not an implied priority ranking.
 */
export const ARCHITECTURE_CATALOG: ArchitectureEntry[] = [
  {
    id: "ARCH-001",
    slug: "ai-design-quality-platform-architecture",
    title: "AI Design Quality Platform Architecture",
    summary:
      "The reference shape behind the AI Design Quality Platform MVP: a rule-based validation engine for requirements, design consistency, traceability, and defect/root-cause analysis, with an explicit, separately-gated path for an optional future LLM-assisted layer.",
    status: "available",
    category: "AI Design Quality Engineering",
    contentFile: "arch-001-ai-design-quality-platform-architecture.md",
    vi: {
      title: "Kiến trúc Nền tảng Chất lượng Thiết kế AI",
      summary:
        "Hình dạng tham chiếu đứng sau AI Design Quality Platform MVP: một engine xác thực dựa trên quy tắc cho chất lượng yêu cầu, tính nhất quán thiết kế, truy vết, và phân tích lỗi/nguyên nhân gốc rễ, kèm một đường đi riêng biệt, được kiểm soát rõ ràng cho một lớp AI hỗ trợ tùy chọn trong tương lai.",
    },
  },
  {
    id: "ARCH-002",
    slug: "banking-rag-reference-architecture",
    title: "Banking RAG Reference Architecture",
    summary:
      "A concrete application of ARCH-004's general pattern to retrieval-augmented generation over banking/FinTech reference material — embeddings, vector search, grounding, and citation.",
    status: "available",
    category: "Financial AI Architecture",
    contentFile: "arc-002-banking-rag-reference-architecture.md",
    originNote:
      "Originally authored as ARC-002 in an earlier phase as draft, unreviewed, not-public content. Published to this catalog this round with the content unchanged except its status line.",
    vi: {
      title: "Kiến trúc Tham chiếu RAG cho Ngân hàng",
      summary:
        "Một ứng dụng cụ thể của mẫu tổng quát ARCH-004 cho việc sinh văn bản có truy xuất tăng cường (RAG) trên tài liệu tham chiếu ngân hàng/FinTech — embedding, tìm kiếm vector, tính có cơ sở, và trích dẫn.",
      originNote:
        "Ban đầu được viết với tên ARC-002 ở một giai đoạn trước đó dưới dạng nội dung nháp, chưa review, chưa công khai. Được công khai vào catalog này trong đợt này với nội dung không đổi ngoại trừ dòng trạng thái.",
    },
  },
  {
    id: "ARCH-003",
    slug: "ai-design-document-review-architecture",
    title: "AI Design Document Review Architecture",
    summary:
      "The reference shape behind the Design Consistency Checker: how a design document is parsed into checkable claims, cross-referenced against a requirements document and against itself, and surfaced to a human reviewer — never auto-edited.",
    status: "available",
    category: "AI Design Quality Engineering",
    contentFile: "arch-003-ai-design-document-review-architecture.md",
    vi: {
      title: "Kiến trúc Review Tài liệu Thiết kế bằng AI",
      summary:
        "Hình dạng tham chiếu đứng sau Design Consistency Checker: cách một tài liệu thiết kế được phân tích thành các khẳng định có thể kiểm tra, đối chiếu chéo với một tài liệu yêu cầu và với chính nó, và được trình bày cho một người review là con người — không bao giờ tự động chỉnh sửa.",
    },
  },
  {
    id: "ARCH-004",
    slug: "financial-ai-solution-architecture",
    title: "Financial AI Solution Architecture",
    summary:
      "The general reference shape for an AI-powered system inside a financial-services context — the pattern ARCH-002 and ARCH-005 both apply concretely. Companion to Academy Lesson ai-solution-architecture-01.",
    status: "available",
    category: "Financial AI Architecture",
    contentFile: "arc-001-financial-ai-solution-architecture.md",
    originNote:
      "Originally authored as ARC-001 in an earlier phase as draft, unreviewed, not-public content. Published to this catalog this round with the content unchanged except its status line.",
    vi: {
      title: "Kiến trúc Giải pháp AI trong Tài chính",
      summary:
        "Hình dạng tham chiếu tổng quát cho một hệ thống được AI hỗ trợ bên trong bối cảnh dịch vụ tài chính — mẫu mà cả ARCH-002 và ARCH-005 đều áp dụng một cách cụ thể. Tài liệu đồng hành của Bài học Academy ai-solution-architecture-01.",
      originNote:
        "Ban đầu được viết với tên ARC-001 ở một giai đoạn trước đó dưới dạng nội dung nháp, chưa review, chưa công khai. Được công khai vào catalog này trong đợt này với nội dung không đổi ngoại trừ dòng trạng thái.",
    },
  },
  {
    id: "ARCH-005",
    slug: "llm-application-architecture",
    title: "LLM Application Architecture",
    summary:
      "The application layer around any LLM call — guardrails, orchestration, evaluation, prompt/version pinning — as a concrete application of ARCH-004's general pattern.",
    status: "available",
    category: "Financial AI Architecture",
    contentFile: "arc-003-llm-application-architecture.md",
    originNote:
      "Originally authored as ARC-003 in an earlier phase as draft, unreviewed, not-public content. Published to this catalog this round with the content unchanged except its status line.",
    vi: {
      title: "Kiến trúc Ứng dụng LLM",
      summary:
        "Lớp ứng dụng xung quanh bất kỳ lệnh gọi LLM nào — guardrail, điều phối, đánh giá, ghim prompt/phiên bản — như một ứng dụng cụ thể của mẫu tổng quát ARCH-004.",
      originNote:
        "Ban đầu được viết với tên ARC-003 ở một giai đoạn trước đó dưới dạng nội dung nháp, chưa review, chưa công khai. Được công khai vào catalog này trong đợt này với nội dung không đổi ngoại trừ dòng trạng thái.",
    },
  },
  {
    id: "ARCH-006",
    slug: "financial-ai-governance-architecture",
    title: "Financial AI Governance & Audit Architecture",
    summary:
      "Planned — audit logging, model risk management, and guardrail architecture for AI systems operating in a financial context, generalizing the governance checkpoints referenced throughout ARCH-001/003/004/005.",
    status: "planned",
    category: "Governance",
    vi: {
      title: "Kiến trúc Quản trị & Kiểm toán AI trong Tài chính",
      summary:
        "Dự kiến — ghi log kiểm toán, quản lý rủi ro mô hình, và kiến trúc guardrail cho các hệ thống AI hoạt động trong bối cảnh tài chính, tổng quát hóa các điểm kiểm soát quản trị được tham chiếu xuyên suốt ARCH-001/003/004/005.",
    },
  },
  {
    id: "ARCH-007",
    slug: "fp3-study-center-content-architecture",
    title: "FP3 Study Center Content Architecture",
    summary:
      "Planned — a reference write-up of the actual, shipped FP3 Study Center's content pipeline (curriculum structure, spaced-practice engine, progress persistence) as a reusable pattern for future structured-learning tools.",
    status: "planned",
    category: "Financial AI Architecture",
    vi: {
      title: "Kiến trúc Nội dung Trung tâm Luyện thi FP3",
      summary:
        "Dự kiến — một bài viết tham chiếu về pipeline nội dung thực tế, đã xuất xưởng của Trung tâm Luyện thi FP3 (cấu trúc chương trình học, engine luyện tập cách quãng, lưu trữ tiến độ) như một mẫu có thể tái sử dụng cho các công cụ học tập có cấu trúc trong tương lai.",
    },
  },
  {
    id: "ARCH-008",
    slug: "ai-financial-life-planner-architecture",
    title: "AI Financial Life Planner Architecture",
    summary:
      "Planned — the architecture for the next phase of the AI Life Planner: a separately-validated LLM explanation layer and curated financial knowledge retrieval sitting in front of today's deterministic calculation engine.",
    status: "planned",
    category: "Financial AI Architecture",
    vi: {
      title: "Kiến trúc AI Financial Life Planner",
      summary:
        "Dự kiến — kiến trúc cho giai đoạn tiếp theo của AI Life Planner: một lớp giải thích LLM được xác thực riêng biệt và truy xuất tri thức tài chính đã được tuyển chọn đứng trước engine tính toán tất định hiện tại.",
    },
  },
];

export function getArchitectureEntryBySlug(slug: string): ArchitectureEntry | undefined {
  return ARCHITECTURE_CATALOG.find((e) => e.slug === slug);
}

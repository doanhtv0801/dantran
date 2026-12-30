export type KnowledgeAreaStatus = "available" | "in-development";

export type KnowledgeArea = {
  title: string;
  japaneseTerm?: string;
  summary: string;
  status: KnowledgeAreaStatus;
  /** What backs this area today — never fabricated; a link only appears
   * if the thing it points to actually exists and is reachable. */
  links: { label: string; href: string }[];
  /** Vietnamese title/summary override. Present only once a real,
   * reviewed Vietnamese translation exists. Link labels are left in
   * English (they cross-reference specific Academy/Architecture/Platform
   * titles by name, which stay canonical in English to avoid drift from
   * the pages they point to). */
  vi?: { title: string; summary: string };
};

/**
 * The 8 knowledge areas of the AI Design Quality Engineering Hub. Status
 * is honest and granular: "available" means at least one real lesson,
 * platform module, or architecture document backs this area today;
 * "in-development" means the concept is covered in existing Academy
 * content but has no dedicated tool or document of its own yet — shown
 * plainly rather than implied to be more built-out than it is.
 */
export const KNOWLEDGE_AREAS: KnowledgeArea[] = [
  {
    title: "Requirements Quality",
    summary:
      "Writing requirements that are clear, measurable, and testable — and mechanically catching the ones that aren't before design work starts on top of them.",
    status: "available",
    links: [
      { label: "Academy: Introduction to Design Quality Engineering", href: "/academy/design-quality-engineering/introduction-to-design-quality-engineering" },
      { label: "Platform: Requirements Quality Checker", href: "/lab/design-quality-platform#requirements-quality" },
    ],
    vi: {
      title: "Chất lượng yêu cầu",
      summary:
        "Viết các yêu cầu rõ ràng, có thể đo lường được, và có thể kiểm thử được — và bắt một cách máy móc những yêu cầu không đạt tiêu chuẩn đó trước khi công việc thiết kế bắt đầu dựa trên chúng.",
    },
  },
  {
    title: "Design Quality",
    summary:
      "Checking that a design document is internally consistent — every referenced component declared, every claim about a requirement consistent across the document — and that it actually satisfies what it claims to.",
    status: "available",
    links: [
      { label: "Architecture: ARCH-003 AI Design Document Review Architecture", href: "/architecture-library/ai-design-document-review-architecture" },
      { label: "Platform: Design Consistency Checker", href: "/lab/design-quality-platform#design-consistency" },
    ],
    vi: {
      title: "Chất lượng thiết kế",
      summary:
        "Kiểm tra xem một tài liệu thiết kế có nhất quán nội bộ không — mọi thành phần được tham chiếu đều được khai báo, mọi khẳng định về một yêu cầu đều nhất quán xuyên suốt tài liệu — và liệu nó có thực sự thỏa mãn những gì nó tuyên bố hay không.",
    },
  },
  {
    title: "Requirements Traceability",
    japaneseTerm: "要件トレーサビリティ",
    summary:
      "Building and reading a Requirements Traceability Matrix — proving every requirement traces to a design element and a test case, and every design element traces back to a requirement that justifies it.",
    status: "available",
    links: [
      { label: "Academy: Requirements Traceability", href: "/academy/design-quality-engineering/requirements-traceability" },
      { label: "Platform: Requirements Traceability Matrix", href: "/lab/design-quality-platform#traceability" },
    ],
    vi: {
      title: "Truy vết yêu cầu",
      summary:
        "Xây dựng và đọc một Ma trận truy vết yêu cầu — chứng minh mọi yêu cầu đều truy vết đến một phần tử thiết kế và một trường hợp kiểm thử, và mọi phần tử thiết kế đều truy vết ngược về một yêu cầu biện minh cho nó.",
    },
  },
  {
    title: "Defect Analysis",
    japaneseTerm: "不具合分析",
    summary:
      "Classifying a defect by where it actually originated in the lifecycle (requirements, design, implementation, or environment) — not only by where it was found.",
    status: "available",
    links: [
      { label: "Academy: Defect Analysis and Root Cause Analysis", href: "/academy/design-quality-engineering/defect-analysis-and-root-cause-analysis" },
      { label: "Platform: Defect & Root Cause Analysis Dashboard", href: "/lab/design-quality-platform#defect-rca" },
    ],
    vi: {
      title: "Phân tích lỗi",
      summary:
        "Phân loại một lỗi theo nơi nó thực sự bắt nguồn trong vòng đời (yêu cầu, thiết kế, triển khai, hoặc môi trường) — không chỉ theo nơi nó được phát hiện.",
    },
  },
  {
    title: "Root Cause Analysis",
    japaneseTerm: "根本原因分析",
    summary:
      "The 5 Whys and the fishbone diagram — tracing a symptom to a genuine, actionable cause, and recognizing when 'a developer made a mistake' means the analysis stopped one step too early.",
    status: "available",
    links: [
      { label: "Academy: Defect Analysis and Root Cause Analysis", href: "/academy/design-quality-engineering/defect-analysis-and-root-cause-analysis" },
      { label: "Platform: Defect & Root Cause Analysis Dashboard", href: "/lab/design-quality-platform#defect-rca" },
    ],
    vi: {
      title: "Phân tích nguyên nhân gốc rễ",
      summary:
        "5 Whys và sơ đồ xương cá — truy vết một triệu chứng về một nguyên nhân thực sự, có thể hành động được, và nhận ra khi nào \"một lập trình viên đã mắc lỗi\" có nghĩa là phân tích đã dừng lại sớm một bước quá sớm.",
    },
  },
  {
    title: "Defect Prevention",
    japaneseTerm: "再発防止",
    summary:
      "Turning a root cause into a preventive action, not only a corrective one — and using a Pareto ranking of recurring causes to decide which prevention effort actually earns its investment first.",
    status: "in-development",
    links: [
      { label: "Academy: Defect Analysis and Root Cause Analysis (Corrective vs. Preventive Action)", href: "/academy/design-quality-engineering/defect-analysis-and-root-cause-analysis" },
    ],
    vi: {
      title: "Phòng ngừa lỗi",
      summary:
        "Biến một nguyên nhân gốc rễ thành một hành động phòng ngừa, không chỉ một hành động khắc phục — và sử dụng một bảng xếp hạng Pareto của các nguyên nhân tái diễn để quyết định nỗ lực phòng ngừa nào thực sự xứng đáng được đầu tư trước.",
    },
  },
  {
    title: "Change Impact Analysis",
    japaneseTerm: "影響分析",
    summary:
      "Using an existing traceability matrix to answer 'what does changing this requirement actually touch?' as a direct lookup, instead of re-discovering the answer from memory each time.",
    status: "available",
    links: [
      { label: "Academy: Requirements Traceability (Change Impact Analysis)", href: "/academy/design-quality-engineering/requirements-traceability" },
      { label: "Platform: Requirements Traceability Matrix", href: "/lab/design-quality-platform#traceability" },
    ],
    vi: {
      title: "Phân tích tác động thay đổi",
      summary:
        "Sử dụng một ma trận truy vết hiện có để trả lời câu hỏi \"việc thay đổi yêu cầu này thực sự chạm đến những gì?\" như một tra cứu trực tiếp, thay vì khám phá lại câu trả lời bằng trí nhớ mỗi lần.",
    },
  },
  {
    title: "AI-Powered Quality Engineering",
    summary:
      "The honest boundary this whole Hub is built around: what a deterministic rule can verify today, what an LLM could plausibly add later, and why neither ever substitutes for a human reviewer on a consequential finding.",
    status: "available",
    links: [
      { label: "Architecture: ARCH-001 §15 (Status, Open Questions, and Future Improvements)", href: "/architecture-library/ai-design-quality-platform-architecture" },
      { label: "Architecture: ARCH-003 §15 (Status, Open Questions, and Future Improvements)", href: "/architecture-library/ai-design-document-review-architecture" },
    ],
    vi: {
      title: "Kỹ thuật chất lượng được hỗ trợ bởi AI",
      summary:
        "Ranh giới trung thực mà toàn bộ Hub này được xây dựng xung quanh: những gì một quy tắc tất định có thể xác minh ngày hôm nay, những gì một LLM có thể hợp lý thêm vào sau này, và vì sao không cái nào từng thay thế một người review là con người cho một phát hiện có hệ quả.",
    },
  },
];

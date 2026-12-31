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
    vi: {
      title: "Kiến thức nền tảng ngân hàng",
      description:
        "Các khái niệm cốt lõi về cách ngân hàng vận hành — tài khoản, thanh toán, cho vay và bối cảnh pháp lý xung quanh chúng.",
      plannedTopics: [
        "Cấu trúc hệ thống lõi của một ngân hàng",
        "Kiến thức cơ bản về thanh toán và quyết toán",
        "Nền tảng về cho vay và tín dụng",
        "Tổng quan về quy định pháp lý ngành ngân hàng",
      ],
    },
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
    vi: {
      title: "Hoạch định tài chính",
      description: "Nền tảng về hoạch định tài chính cá nhân và doanh nghiệp.",
      plannedTopics: [
        "Kiến thức cơ bản về lập ngân sách và dòng tiền",
        "Nền tảng về rủi ro và bảo hiểm",
        "Các khái niệm hoạch định dài hạn",
      ],
    },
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
    vi: {
      title: "Kỹ thuật tài chính",
      description: "Các phương pháp định lượng và kỹ thuật áp dụng cho bài toán tài chính.",
      plannedTopics: [
        "Kiến thức cơ bản về mô hình hóa tài chính",
        "Tổng quan phương pháp định lượng",
        "Điểm giao thoa giữa kỹ thuật và sản phẩm tài chính",
      ],
    },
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
    vi: {
      title: "Kỹ thuật yêu cầu",
      description:
        "Chuyển hóa nhu cầu nghiệp vụ thành yêu cầu kỹ thuật rõ ràng, có thể kiểm thử được — dựa trên thực tiễn làm việc cầu nối (bridge engineering) thực tế.",
      plannedTopics: [
        "Thu thập yêu cầu từ các bên liên quan",
        "Viết đặc tả mà kỹ sư có thể dựa vào để xây dựng",
        "Truy vết yêu cầu (requirements traceability)",
      ],
    },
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
    vi: {
      title: "Thiết kế hệ thống",
      description:
        "Thiết kế hệ thống đáng tin cậy, dễ bảo trì — từ thiết kế màn hình, API đến kiến trúc cơ sở dữ liệu và tích hợp.",
      plannedTopics: [
        "Kiến thức cơ bản về thiết kế màn hình và API",
        "Các mẫu kiến trúc cơ sở dữ liệu",
        "Phương pháp tích hợp trong doanh nghiệp",
        "Chất lượng thiết kế và thực hành review",
        "Các mẫu thiết kế về khả năng mở rộng và độ tin cậy",
      ],
    },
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
    vi: {
      title: "Kiến trúc Cloud",
      description: "Thiết kế và vận hành hệ thống trên nền tảng đám mây, dựa trên kinh nghiệm thực tế với AWS và GCP.",
      plannedTopics: [
        "Các mẫu kiến trúc cloud cốt lõi",
        "Kiến thức cơ bản về Infrastructure as Code",
        "Giám sát và mức độ sẵn sàng vận hành",
      ],
    },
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
    vi: {
      title: "Kiến thức nền tảng AI trong tài chính",
      description: "Nhập môn về cách các kỹ thuật AI được áp dụng cho bài toán dịch vụ tài chính.",
      plannedTopics: [
        "Điều gì làm AI trong tài chính khác với AI nói chung",
        "Các trường hợp ứng dụng phổ biến của AI trong tài chính",
        "Những lưu ý về dữ liệu đặc thù ngành tài chính",
      ],
    },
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
    vi: {
      title: "Kiến trúc giải pháp AI",
      description:
        "Thiết kế kiến trúc cho các giải pháp ứng dụng AI — một chuyên môn vẫn đang được phát triển tích cực, không phải một kỹ năng đã thành thạo sẵn.",
      plannedTopics: [
        "Các mẫu kiến trúc cho hệ thống ứng dụng AI",
        "Kiến thức cơ bản về embeddings và tìm kiếm vector",
        "Thiết kế hệ thống RAG (Retrieval-Augmented Generation)",
        "Kiến trúc ứng dụng LLM — guardrail, điều phối (orchestration), đánh giá (evaluation)",
        "Vị trí của AI agent trong kiến trúc giải pháp",
      ],
    },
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
    vi: {
      title: "Kiến trúc AI Agent",
      description: "Thiết kế quy trình làm việc dựa trên agent — một lĩnh vực đang được tích cực tìm hiểu, chưa có hệ thống production thực tế đứng sau.",
      plannedTopics: [
        "AI agent cụ thể là gì",
        "Các mẫu thiết kế quy trình làm việc dạng agent",
        "Vị trí của việc review có con người tham gia (human-in-the-loop)",
      ],
    },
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
    vi: {
      title: "Quản trị AI trong tài chính",
      description: "Guardrail, ghi log kiểm toán (audit logging) và quản lý rủi ro mô hình cho hệ thống AI hoạt động trong bối cảnh tài chính.",
      plannedTopics: [
        "Kiến thức cơ bản về bảo mật AI và guardrail",
        "Ghi log kiểm toán cho hệ thống AI",
        "Nhập môn quản lý rủi ro mô hình",
      ],
    },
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
    vi: {
      title: "Nền tảng AI doanh nghiệp",
      description: "Những yêu cầu để vận hành năng lực AI như một nền tảng (platform) trong một tổ chức lớn.",
      plannedTopics: [
        "Tư duy nền tảng (platform thinking) cho AI doanh nghiệp",
        "Quản lý danh tính và quyền truy cập cho hệ thống AI",
        "Vận hành năng lực AI ở quy mô doanh nghiệp",
      ],
    },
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
    vi: {
      title: "Kỹ thuật chất lượng thiết kế AI",
      description:
        "Chất lượng yêu cầu, tính nhất quán thiết kế, truy vết (traceability) và phân tích lỗi/nguyên nhân gốc rễ (root cause analysis) — định hướng chuyên môn chiến lược năm 2027, với AI đóng vai trò trợ lý dựa trên quy tắc (rule-based), không thay thế đánh giá kỹ thuật của con người.",
      plannedTopics: [
        "Practitioner: viết tiêu chí nghiệm thu có thể kiểm thử và checklist review thiết kế",
        "Advanced: phân tích tác động thay đổi qua ranh giới dịch vụ (service boundary)",
        "AI Engineering: ranh giới giữa kiểm tra dựa trên quy tắc và reviewer hỗ trợ bởi LLM (bắt buộc có con người review)",
        "Expert: xây dựng và quản trị một nền tảng kỹ thuật chất lượng cho một đội nhóm",
      ],
    },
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
    vi: {
      title: "Tư vấn AI trong tài chính",
      description: "Cách tư vấn cho tổ chức đang áp dụng AI trong tài chính — kết nối bài toán nghiệp vụ với giải pháp ứng dụng AI.",
      plannedTopics: [
        "Phân tích bài toán nghiệp vụ cho việc áp dụng AI",
        "Phân tích chi phí - lợi ích cho sáng kiến AI",
        "Xây dựng cấu trúc một dự án chuyển đổi AI",
      ],
    },
  },
  {
    slug: "golf-techniques",
    order: 14,
    category: "Sports & Life Skills",
    title: "Golf Techniques Academy",
    description:
      "A structured, beginner-to-advanced golf technique curriculum — grip, stance and swing fundamentals through long game, short game, putting, swing-fault correction, course management and coaching basics — built as a personal skill-development track, independent of this site's core Financial AI career focus.",
    prioritized: false,
    plannedTopics: [
      "Long Game: Fairway Wood, Hybrid, Iron (phần còn lại của Chương 3)",
      "Short Game: Pitching, Bunker Shot, Wedge Distance Control (phần còn lại của Chương 4)",
      "Putting: Stroke, Green Reading, Distance Control (phần còn lại của Chương 5)",
      "Swing Analysis: Hook, Fat/Thin Shot, Video & Launch Monitor Analysis (phần còn lại của Chương 6)",
      "Course Management: Club Selection, Risk Management, Mental Game (phần còn lại của Chương 7)",
      "Golf Coaching Fundamentals: Error Diagnosis, Practice Planning, Coaching Communication (phần còn lại của Chương 8)",
    ],
    vi: {
      title: "Kỹ thuật chơi Golf",
      description:
        "Chương trình kỹ thuật chơi golf có hệ thống, từ Beginner đến Advanced — grip, stance, swing fundamentals, long game, short game, putting, sửa lỗi swing, quản lý trận đấu và nền tảng coaching — một lộ trình phát triển kỹ năng cá nhân, độc lập với định hướng nghề nghiệp Financial AI chính của trang này.",
      plannedTopics: [
        "Long Game: Fairway Wood, Hybrid, Iron (phần còn lại của Chương 3)",
        "Short Game: Pitching, Bunker Shot, Wedge Distance Control (phần còn lại của Chương 4)",
        "Putting: Stroke, Green Reading, Distance Control (phần còn lại của Chương 5)",
        "Swing Analysis: Hook, Fat/Thin Shot, Video & Launch Monitor Analysis (phần còn lại của Chương 6)",
        "Course Management: Club Selection, Risk Management, Mental Game (phần còn lại của Chương 7)",
        "Golf Coaching Fundamentals: Error Diagnosis, Practice Planning, Coaching Communication (phần còn lại của Chương 8)",
      ],
    },
    ja: {
      title: "ゴルフ技術講座",
      description:
        "グリップ・スタンス・スイングの基礎からロングゲーム、ショートゲーム、パッティング、スイング修正、コースマネジメント、コーチング基礎までを体系的に学ぶゴルフ技術カリキュラム。このサイトの中心であるFinancial AIキャリアとは独立した、個人的なスキル開発トラックです。",
      plannedTopics: [
        "ロングゲーム：フェアウェイウッド、ハイブリッド、アイアン（第3章の続き）",
        "ショートゲーム：ピッチング、バンカーショット、ウェッジの距離感（第4章の続き）",
        "パッティング：ストローク、グリーンリーディング、距離感（第5章の続き）",
        "スイング分析：フック、ダフリ／トップ、動画・弾道解析（第6章の続き）",
        "コースマネジメント：クラブ選択、リスク管理、メンタルゲーム（第7章の続き）",
        "ゴルフコーチング基礎：エラー診断、練習計画、コーチングコミュニケーション（第8章の続き）",
      ],
    },
    zh: {
      title: "高尔夫技术课程",
      description:
        "一套系统化的高尔夫技术课程，从握杆、站姿、挥杆基础到长杆、短杆、推杆、挥杆纠错、球场管理与教练基础 —— 作为独立于本网站核心 Financial AI 职业定位之外的个人技能发展项目。",
      plannedTopics: [
        "长杆球：球道木杆、球道铁木杆、铁杆（第3章其余部分）",
        "短杆球：切杆、沙坑球、挖起杆距离控制（第4章其余部分）",
        "推杆：击球动作、读线、距离控制（第5章其余部分）",
        "挥杆分析：右曲球、厚击/薄击、影像与弹道分析（第6章其余部分）",
        "球场管理：球杆选择、风险管理、心理素质（第7章其余部分）",
        "高尔夫教练基础：错误诊断、训练计划、教练沟通（第8章其余部分）",
      ],
    },
  },
];

export function getCourseBySlug(slug: string): CourseMeta | undefined {
  return COURSES.find((c) => c.slug === slug);
}

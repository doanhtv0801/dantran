export type KnowledgeAreaStatus = "available" | "in-development";

export type KnowledgeArea = {
  title: string;
  japaneseTerm?: string;
  summary: string;
  status: KnowledgeAreaStatus;
  /** What backs this area today — never fabricated; a link only appears
   * if the thing it points to actually exists and is reachable. */
  links: { label: string; href: string }[];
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
  },
];

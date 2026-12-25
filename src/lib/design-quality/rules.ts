/**
 * AI Design Quality Platform — rule-based validation engine.
 *
 * Per ARCH-001 (src/content/architecture/arch-001-ai-design-quality
 * -platform-architecture.md): every function here is a pure,
 * deterministic function from input text/structure to a findings list.
 * No network call, no LLM, no persistence — see ARCH-001 §3 and §11.
 * Every finding carries the specific rule that produced it (never an
 * unexplained generic flag), per ARCH-001 §4 and §12: a finding is a
 * proposal for a human reviewer, never a self-applied edit — nothing in
 * this module writes back to its input.
 */

export type Severity = "blocker" | "major" | "minor" | "info";

export type Finding = {
  rule: string;
  severity: Severity;
  subject: string; // the requirement/component/defect ID or label this finding concerns
  message: string;
};

// ---------------------------------------------------------------------
// Module 1 — Requirements Quality Checker (Academy Lesson 1 and 2's
// "unmeasurable qualifier" / "missing acceptance threshold" rules).
// ---------------------------------------------------------------------

export type ParsedRequirement = { id: string; text: string };

const ID_LINE_RE = /^\s*([A-Za-z][A-Za-z0-9_-]*-\d+)\s*:\s*(.+)$/;

/** Splits requirements text into (id, text) pairs — a line matching
 * "REQ-014: ..." keeps its own id; any other non-blank line is assigned
 * an auto-incrementing id so it can still be checked and reported on. */
export function parseRequirements(text: string): ParsedRequirement[] {
  const lines = text.split("\n").map((l) => l.trim()).filter((l) => l.length > 0);
  let autoIndex = 0;
  return lines.map((line) => {
    const m = line.match(ID_LINE_RE);
    if (m) return { id: m[1], text: m[2].trim() };
    autoIndex += 1;
    return { id: `REQ-AUTO-${autoIndex}`, text: line };
  });
}

const VAGUE_QUALIFIERS = [
  "fast", "quickly", "reasonable", "appropriate", "sufficient", "user-friendly",
  "robust", "efficient", "easy", "intuitive", "seamless", "scalable", "quick",
  "slow", "good", "acceptable", "flexible", "simple",
];

// A nearby measurable unit/threshold — if present in the same requirement,
// the vague word is very likely already anchored to a real number and is
// not flagged (e.g. "fast" next to "under 200ms" is fine; "fast" alone is not).
const MEASURABLE_RE = /\d+(\.\d+)?\s?(ms|s\b|sec|seconds?|minutes?|%|percent|requests?|users?|mb|gb|kb)/i;
const MODAL_RE = /\b(must|shall|should|will)\b/i;

export function checkRequirementsQuality(requirements: ParsedRequirement[]): Finding[] {
  const findings: Finding[] = [];
  const seenIds = new Set<string>();

  for (const req of requirements) {
    if (seenIds.has(req.id)) {
      findings.push({
        rule: "duplicate-id",
        severity: "major",
        subject: req.id,
        message: `Requirement id "${req.id}" is used more than once — each requirement needs a unique id for traceability (see Lesson 2).`,
      });
    }
    seenIds.add(req.id);

    if (req.text.length === 0) {
      findings.push({ rule: "empty-requirement", severity: "blocker", subject: req.id, message: "Requirement text is empty." });
      continue;
    }

    const lower = req.text.toLowerCase();
    const hasMeasurable = MEASURABLE_RE.test(req.text);
    const vagueHit = VAGUE_QUALIFIERS.find((term) => lower.includes(term));
    if (vagueHit && !hasMeasurable) {
      findings.push({
        rule: "unmeasurable-qualifier",
        severity: "major",
        subject: req.id,
        message: `Contains the unmeasurable qualifier "${vagueHit}" with no nearby measurable threshold (a number, %, or time unit) — a developer can't implement this and a tester can't write a pass/fail test case against it.`,
      });
    }

    if (!MODAL_RE.test(req.text)) {
      findings.push({
        rule: "missing-modal-verb",
        severity: "minor",
        subject: req.id,
        message: 'No "must" / "shall" / "should" / "will" found — this reads as a description, not a testable obligation.',
      });
    }
  }

  return findings;
}

// ---------------------------------------------------------------------
// Module 2 — Design Consistency Checker (ARCH-003): declared components
// come from a "## Components" (or "Component Breakdown") heading's
// bullet list; an undeclared reference is any inline-code `Token` span
// in the rest of the document that isn't in the declared list.
// ---------------------------------------------------------------------

export type ParsedDesignDocument = {
  declaredComponents: string[];
  bodyText: string;
  referencedCodeSpans: string[];
};

export function parseDesignDocument(text: string): ParsedDesignDocument {
  const lines = text.split("\n");
  let inComponentsSection = false;
  const declared: string[] = [];
  const bodyLines: string[] = [];

  for (const line of lines) {
    const isHeading = /^#{1,4}\s+/.test(line);
    if (isHeading) {
      inComponentsSection = /components?/i.test(line);
      if (inComponentsSection) continue; // heading line itself isn't body text
    }
    if (inComponentsSection) {
      const bulletMatch = line.match(/^\s*[-*]\s+(.+)$/);
      if (bulletMatch) {
        // Component name is the text up to the first " — ", ":" or "(" delimiter.
        const name = bulletMatch[1].split(/\s+—\s+|:|\(/)[0].replace(/[`*]/g, "").trim();
        if (name) declared.push(name);
        continue;
      }
      if (line.trim() === "") continue; // blank line inside the section is fine
      inComponentsSection = false; // any non-bullet, non-blank line ends the section
    }
    bodyLines.push(line);
  }

  const bodyText = bodyLines.join("\n");
  // Collapse internal whitespace (including a line-wrapped backtick span
  // split across two lines of prose) so a name match isn't missed purely
  // because of where the source document happened to wrap a line.
  const referencedCodeSpans = Array.from(bodyText.matchAll(/`([^`]+)`/g)).map((m) =>
    m[1].replace(/\s+/g, " ").trim()
  );

  return { declaredComponents: declared, bodyText, referencedCodeSpans };
}

export function checkDesignConsistency(doc: ParsedDesignDocument): Finding[] {
  const findings: Finding[] = [];
  const declaredLower = new Set(doc.declaredComponents.map((c) => c.toLowerCase()));

  for (const name of doc.declaredComponents) {
    const re = new RegExp(`\\b${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
    if (!re.test(doc.bodyText)) {
      findings.push({
        rule: "orphan-declaration",
        severity: "minor",
        subject: name,
        message: `"${name}" is declared in the component list but never mentioned anywhere else in the document — possibly unelaborated scope, possibly dead.`,
      });
    }
  }

  const seenSpans = new Set<string>();
  for (const span of doc.referencedCodeSpans) {
    if (seenSpans.has(span)) continue;
    seenSpans.add(span);
    if (!declaredLower.has(span.toLowerCase())) {
      findings.push({
        rule: "undeclared-reference",
        severity: "major",
        subject: span,
        message: `"${span}" is referenced in the document body but does not appear in the declared component list — add it to the list or confirm it's not meant to be a component.`,
      });
    }
  }

  return findings;
}

// ---------------------------------------------------------------------
// Module 3 — Requirements Traceability Matrix (Academy Lesson 2): checks
// structural completeness only (links present, ids resolve) — never
// semantic correctness, per Lesson 2's own central distinction.
// ---------------------------------------------------------------------

export type RTMRow = { reqId: string; designElements: string[]; testCases: string[] };

/** Parses "REQ-ID | design,elements | test,cases" lines (either column
 * may be left empty, e.g. "REQ-015 | DES-07 | "). */
export function parseRTM(text: string): RTMRow[] {
  return text
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.length > 0 && l.includes("|"))
    .map((line) => {
      const [reqIdRaw, designRaw, testRaw] = line.split("|");
      const splitList = (s?: string) =>
        (s ?? "")
          .split(",")
          .map((x) => x.trim())
          .filter(Boolean);
      return {
        reqId: (reqIdRaw ?? "").trim(),
        designElements: splitList(designRaw),
        testCases: splitList(testRaw),
      };
    })
    .filter((row) => row.reqId.length > 0);
}

export function checkTraceability(rows: RTMRow[], knownDesignElements: string[]): Finding[] {
  const findings: Finding[] = [];
  const seenReqIds = new Set<string>();
  const linkedDesignElements = new Set<string>();

  for (const row of rows) {
    if (seenReqIds.has(row.reqId)) {
      findings.push({
        rule: "duplicate-requirement-id",
        severity: "major",
        subject: row.reqId,
        message: `"${row.reqId}" appears more than once in the matrix.`,
      });
    }
    seenReqIds.add(row.reqId);

    row.designElements.forEach((d) => linkedDesignElements.add(d));

    if (row.designElements.length === 0) {
      findings.push({
        rule: "orphan-requirement",
        severity: "blocker",
        subject: row.reqId,
        message: "No design element traces to this requirement — it was written down and never designed for.",
      });
    }
    if (row.testCases.length === 0) {
      findings.push({
        rule: "missing-test-coverage",
        severity: "major",
        subject: row.reqId,
        message: "No test case traces to this requirement — it can be built and still ship unverified.",
      });
    }
  }

  for (const el of knownDesignElements) {
    if (!linkedDesignElements.has(el)) {
      findings.push({
        rule: "orphan-design-element",
        severity: "major",
        subject: el,
        message: `"${el}" exists but no requirement in the matrix traces back to it — undocumented scope.`,
      });
    }
  }

  return findings;
}

// ---------------------------------------------------------------------
// Module 4 — Defect & Root Cause Analysis Dashboard (Academy Lesson 3):
// classifies a defect by lifecycle origin via keyword matching (an
// illustrative heuristic, not a claim of state-of-the-art NLP — see
// ARCH-001 §7), then computes a Pareto ranking by category frequency.
// ---------------------------------------------------------------------

export type DefectOrigin = "requirements" | "design" | "implementation" | "environment" | "uncategorized";

const ORIGIN_KEYWORDS: { origin: DefectOrigin; keywords: string[] }[] = [
  {
    origin: "requirements",
    keywords: ["ambiguous requirement", "requirement did not specify", "missing requirement", "requirement was unclear", "no requirement", "requirement gap"],
  },
  {
    origin: "design",
    keywords: ["design document", "component diagram", "data flow", "design did not account", "missing in design", "design gap", "not accounted for in the design"],
  },
  {
    origin: "implementation",
    keywords: ["hardcoded", "typo", "wrong variable", "null pointer", "off-by-one", "code bug", "developer error", "incorrect logic", "wrong table"],
  },
  {
    origin: "environment",
    keywords: ["configuration", "environment variable", "staging", "not loaded", "deployment", "config file", "production environment", "env file"],
  },
];

export function classifyDefectOrigin(description: string): DefectOrigin {
  const lower = description.toLowerCase();
  for (const { origin, keywords } of ORIGIN_KEYWORDS) {
    if (keywords.some((k) => lower.includes(k))) return origin;
  }
  return "uncategorized";
}

export type ParetoEntry = { origin: DefectOrigin; count: number; cumulativePct: number };

export function computeParetoByOrigin(descriptions: string[]): ParetoEntry[] {
  const counts = new Map<DefectOrigin, number>();
  for (const d of descriptions) {
    const origin = classifyDefectOrigin(d);
    counts.set(origin, (counts.get(origin) ?? 0) + 1);
  }
  const total = descriptions.length || 1;
  const sorted = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  let cumulative = 0;
  return sorted.map(([origin, count]) => {
    cumulative += count;
    return { origin, count, cumulativePct: Math.round((cumulative / total) * 100) };
  });
}

import { test } from "node:test";
import assert from "node:assert/strict";
import {
  parseRequirements,
  checkRequirementsQuality,
  parseDesignDocument,
  checkDesignConsistency,
  parseRTM,
  checkTraceability,
  classifyDefectOrigin,
  computeParetoByOrigin,
} from "../src/lib/design-quality/rules.ts";
import {
  SAMPLE_REQUIREMENTS,
  SAMPLE_DESIGN_DOCUMENT,
  SAMPLE_RTM,
  SAMPLE_KNOWN_DESIGN_ELEMENTS,
  SAMPLE_DEFECTS,
} from "../src/lib/design-quality/sample-data.ts";

// ---------------------------------------------------------------------
// Module 1 — Requirements Quality Checker
// ---------------------------------------------------------------------

test("requirements quality: a clean, measurable requirement produces no findings", () => {
  const reqs = parseRequirements("REQ-001: The system must respond within 2 seconds for 95% of requests.");
  const findings = checkRequirementsQuality(reqs);
  assert.deepEqual(findings, []);
});

test("requirements quality: unmeasurable qualifier with no nearby threshold is flagged", () => {
  const reqs = parseRequirements("REQ-002: The system should handle a reasonable number of concurrent users.");
  const findings = checkRequirementsQuality(reqs);
  assert.ok(findings.some((f) => f.rule === "unmeasurable-qualifier" && f.subject === "REQ-002"));
});

test("requirements quality: a vague term next to a real threshold is NOT flagged", () => {
  const reqs = parseRequirements("REQ-003: The system must be fast, responding within 200ms.");
  const findings = checkRequirementsQuality(reqs);
  assert.ok(!findings.some((f) => f.rule === "unmeasurable-qualifier"));
});

test("requirements quality: missing modal verb is flagged", () => {
  const reqs = parseRequirements("REQ-004: A description of the loan approval screen.");
  const findings = checkRequirementsQuality(reqs);
  assert.ok(findings.some((f) => f.rule === "missing-modal-verb" && f.subject === "REQ-004"));
});

test("requirements quality: duplicate id is flagged exactly once per repeat", () => {
  const reqs = parseRequirements("REQ-005: The system must log all access.\nREQ-005: The system must log all errors.");
  const findings = checkRequirementsQuality(reqs);
  const dup = findings.filter((f) => f.rule === "duplicate-id");
  assert.equal(dup.length, 1);
});

test("requirements quality: unprefixed lines get stable auto-assigned ids", () => {
  const reqs = parseRequirements("must respond quickly\nmust log every request");
  assert.deepEqual(reqs.map((r) => r.id), ["REQ-AUTO-1", "REQ-AUTO-2"]);
});

test("requirements quality: the platform's own sample data demonstrates at least one of each core finding", () => {
  const findings = checkRequirementsQuality(parseRequirements(SAMPLE_REQUIREMENTS));
  const rules = new Set(findings.map((f) => f.rule));
  assert.ok(rules.has("unmeasurable-qualifier"), "sample data should trigger unmeasurable-qualifier");
  assert.ok(rules.has("duplicate-id"), "sample data should trigger duplicate-id");
  // REQ-014 and REQ-016 are deliberately clean (measurable, modal verb present).
  assert.ok(!findings.some((f) => f.subject === "REQ-014"));
  assert.ok(!findings.some((f) => f.subject === "REQ-016"));
});

// ---------------------------------------------------------------------
// Module 2 — Design Consistency Checker
// ---------------------------------------------------------------------

test("design consistency: a fully self-consistent document has no findings", () => {
  const doc = parseDesignDocument(
    "## Components\n\n- `Widget A` — does a thing\n\n## Data Flow\n\nThe `Widget A` processes input."
  );
  assert.deepEqual(checkDesignConsistency(doc), []);
});

test("design consistency: an orphan declaration (never mentioned again) is flagged", () => {
  const doc = parseDesignDocument(
    "## Components\n\n- `Widget A` — does a thing\n- `Widget B` — never mentioned again\n\n## Data Flow\n\nThe `Widget A` processes input."
  );
  const findings = checkDesignConsistency(doc);
  assert.ok(findings.some((f) => f.rule === "orphan-declaration" && f.subject === "Widget B"));
});

test("design consistency: an undeclared reference (mentioned but not declared) is flagged", () => {
  const doc = parseDesignDocument(
    "## Components\n\n- `Widget A` — does a thing\n\n## Data Flow\n\nThe `Widget A` calls the `Mystery Service`."
  );
  const findings = checkDesignConsistency(doc);
  assert.ok(findings.some((f) => f.rule === "undeclared-reference" && f.subject === "Mystery Service"));
});

test("design consistency: the platform's own sample document demonstrates the undeclared-reference rule", () => {
  const doc = parseDesignDocument(SAMPLE_DESIGN_DOCUMENT);
  assert.deepEqual(doc.declaredComponents, ["DTI Calculator", "Review Queue", "Rate Engine"]);
  const findings = checkDesignConsistency(doc);
  assert.ok(findings.some((f) => f.rule === "undeclared-reference" && f.subject === "Notification Service"));
  assert.ok(!findings.some((f) => f.rule === "orphan-declaration"));
});

// ---------------------------------------------------------------------
// Module 3 — Requirements Traceability Matrix
// ---------------------------------------------------------------------

test("traceability: a fully traced matrix with all known design elements linked has no findings", () => {
  const rows = parseRTM("REQ-014 | DES-07,DES-09 | TC-114,TC-115");
  assert.deepEqual(checkTraceability(rows, ["DES-07", "DES-09"]), []);
});

test("traceability: a requirement with no design element is an orphan requirement (blocker)", () => {
  const rows = parseRTM("REQ-015 | | TC-200");
  const findings = checkTraceability(rows, []);
  const f = findings.find((x) => x.rule === "orphan-requirement");
  assert.ok(f && f.subject === "REQ-015" && f.severity === "blocker");
});

test("traceability: a requirement with design but no test case is missing-test-coverage", () => {
  const rows = parseRTM("REQ-015 | DES-07 | ");
  const findings = checkTraceability(rows, ["DES-07"]);
  assert.ok(findings.some((f) => f.rule === "missing-test-coverage" && f.subject === "REQ-015"));
});

test("traceability: a known design element never linked by any requirement is an orphan design element", () => {
  const rows = parseRTM("REQ-014 | DES-07 | TC-1");
  const findings = checkTraceability(rows, ["DES-07", "DES-99"]);
  assert.ok(findings.some((f) => f.rule === "orphan-design-element" && f.subject === "DES-99"));
});

test("traceability: the platform's own sample RTM reproduces the exact findings worked through in Academy Lesson 2", () => {
  const rows = parseRTM(SAMPLE_RTM);
  const known = SAMPLE_KNOWN_DESIGN_ELEMENTS.split("\n").map((l) => l.trim()).filter(Boolean);
  const findings = checkTraceability(rows, known);
  assert.ok(findings.some((f) => f.rule === "missing-test-coverage" && f.subject === "REQ-015"));
  assert.ok(findings.some((f) => f.rule === "orphan-design-element" && f.subject === "DES-Loan-12"));
});

// ---------------------------------------------------------------------
// Module 4 — Defect & Root Cause Analysis Dashboard
// ---------------------------------------------------------------------

test("defect classification: each lifecycle origin keyword routes to its own category", () => {
  assert.equal(classifyDefectOrigin("This was caused by an ambiguous requirement."), "requirements");
  assert.equal(classifyDefectOrigin("The design document did not account for this case."), "design");
  assert.equal(classifyDefectOrigin("A classic case of developer error, a hardcoded value."), "implementation");
  assert.equal(classifyDefectOrigin("Config file was missing in the staging environment."), "environment");
  assert.equal(classifyDefectOrigin("Something broke, unclear why."), "uncategorized");
});

test("defect classification: requirements keywords take priority over a coincidental implementation keyword", () => {
  // Contains "developer error"-adjacent wording AND a requirements keyword — requirements should win per ORIGIN_KEYWORDS order.
  assert.equal(
    classifyDefectOrigin("The requirement was unclear, so a developer's own workaround caused this."),
    "requirements"
  );
});

test("pareto: counts and cumulative percentages sum correctly and sort descending", () => {
  const entries = computeParetoByOrigin([
    "ambiguous requirement here",
    "ambiguous requirement again",
    "hardcoded typo in the code",
    "config file issue in staging",
  ]);
  const totalCount = entries.reduce((sum, e) => sum + e.count, 0);
  assert.equal(totalCount, 4);
  for (let i = 1; i < entries.length; i++) {
    assert.ok(entries[i - 1].count >= entries[i].count, "entries must be sorted descending by count");
  }
  assert.equal(entries[entries.length - 1].cumulativePct, 100);
});

test("pareto: the platform's own sample defects produce a non-trivial, correctly-summed ranking", () => {
  const defects = SAMPLE_DEFECTS.split("\n").map((l) => l.trim()).filter(Boolean);
  const entries = computeParetoByOrigin(defects);
  const totalCount = entries.reduce((sum, e) => sum + e.count, 0);
  assert.equal(totalCount, defects.length);
  assert.ok(entries.length > 1, "sample defects should classify into more than one category");
  assert.equal(entries[entries.length - 1].cumulativePct, 100);
});

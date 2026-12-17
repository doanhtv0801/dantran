import {
  FINTECH_COMPANIES,
  COMPANY_SEGMENT_LABELS,
  COMPANY_SEGMENT_DESCRIPTIONS,
  CompanySegment,
} from "@/content/fintech-directory/companies";

const SEGMENT_ORDER: CompanySegment[] = [
  "financial-ai-automation",
  "open-banking-embedded-finance",
  "payments",
  "financial-management-accounting",
  "wealthtech",
  "lending-financing",
  "insurtech",
  "regtech-digital-identity",
  "digital-banking",
];

/**
 * Renders the pillar article's "Industry Segmentation" breakdown with
 * company counts computed live from FINTECH_COMPANIES — never a
 * hardcoded number in article prose. Added after the Research Quality
 * Review found the article's static count text had drifted out of sync
 * with the actual dataset (e.g. the article said "Financial AI &
 * Automation (3 companies)" when the data only had 1).
 *
 * A Server Component for the same reason as CompanyDirectoryTable: the
 * company dataset only needs to be read here, server-side, to produce
 * static counts — it never needs to ship as client JavaScript.
 *
 * Counts by primarySegment only (a company's primary classification) —
 * secondarySegments are shown per-company in CompanyDirectoryTable's
 * detail view instead, so a company is never silently double-counted
 * in the total shown here.
 */
export default function SegmentBreakdownList() {
  const counts = new Map<CompanySegment, number>();
  for (const company of FINTECH_COMPANIES) {
    counts.set(company.primarySegment, (counts.get(company.primarySegment) ?? 0) + 1);
  }
  const total = FINTECH_COMPANIES.length;

  return (
    <div>
      <ul className="space-y-2 list-disc pl-5">
        {SEGMENT_ORDER.map((segment) => (
          <li key={segment} className="text-base sm:text-lg text-foreground/80 leading-relaxed">
            <span className="font-semibold text-foreground">
              {COMPANY_SEGMENT_LABELS[segment]} ({counts.get(segment) ?? 0}{" "}
              {(counts.get(segment) ?? 0) === 1 ? "company" : "companies"})
            </span>{" "}
            — {COMPANY_SEGMENT_DESCRIPTIONS[segment]}
          </li>
        ))}
      </ul>
      <p className="text-sm text-muted mt-3">
        {total} companies total, classified by primary segment (several also span a secondary
        segment — see each company&rsquo;s expandable detail in the directory below).
      </p>
    </div>
  );
}

import { FINTECH_COMPANIES, COMPANY_SEGMENT_LABELS } from "@/content/fintech-directory/companies";

/**
 * Renders the Japan FinTech company directory — sourced live from
 * companies.ts, the one source of truth for this data, rather than
 * duplicating it into article prose.
 *
 * Deliberately a Server Component (no "use client"): the full company
 * dataset — descriptions, source URLs, verification notes — is read and
 * rendered entirely server-side, so none of it needs to ship as client
 * JavaScript. The expandable per-company detail view uses native
 * <details>/<summary>, which needs no client-side script at all. This
 * component must only ever be rendered from a Server Component (a
 * page.tsx) and passed down as a prop/slot to a "use client" component —
 * never imported directly by one — or this benefit is lost. See the
 * SERVER-ONLY note at the top of src/lib/blog/index.ts for the same
 * issue this was written to avoid.
 *
 * Each row is collapsed by default, showing only the compact summary
 * (name/segment/HQ/founded/key offering). Expanding it exposes the full
 * research record — description, AI applications, claim-level source
 * citations for material facts, the general source list, verification
 * notes/limitations, and the last-verified date — directly to the
 * reader, rather than keeping that evidence only inside this repo's
 * source file (per the Research Quality Review's explicit instruction).
 */
export default function CompanyDirectoryTable() {
  return (
    <div className="divide-y divide-border rounded-xl border border-border overflow-hidden text-sm">
      <div className="hidden sm:grid grid-cols-[1.6fr_1.4fr_1fr_0.8fr_2fr_auto] gap-3 px-4 py-2.5 bg-surface text-xs font-semibold uppercase tracking-wide text-muted">
        <span>Company</span>
        <span>Segment</span>
        <span>HQ</span>
        <span>Founded</span>
        <span>Key offering</span>
        <span />
      </div>
      {FINTECH_COMPANIES.map((c) => (
        <details key={c.id} className="group open:bg-surface/40">
          <summary className="cursor-pointer list-none px-4 py-3 hover:bg-surface transition-colors grid grid-cols-[1fr_auto] sm:grid-cols-[1.6fr_1.4fr_1fr_0.8fr_2fr_auto] gap-2 sm:gap-3 items-center">
            <span className="font-medium text-foreground">
              <a
                href={c.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand hover:underline"
              >
                {c.name}
              </a>
            </span>
            <span className="hidden sm:inline text-foreground/80">{COMPANY_SEGMENT_LABELS[c.primarySegment]}</span>
            <span className="hidden sm:inline text-foreground/80">{c.hqCity ?? "—"}</span>
            <span className="hidden sm:inline text-foreground/80">{c.foundedYear ?? "—"}</span>
            <span className="hidden sm:inline text-foreground/80 truncate">{c.keyProducts[0] ?? "—"}</span>
            <span className="text-xs font-semibold text-brand whitespace-nowrap">
              <span className="group-open:hidden">Details ▾</span>
              <span className="hidden group-open:inline">Hide ▴</span>
            </span>
          </summary>
          <div className="px-4 pb-5 pt-1 space-y-3 text-foreground/80 leading-relaxed">
            <p className="sm:hidden text-xs text-muted">
              {COMPANY_SEGMENT_LABELS[c.primarySegment]} · {c.hqCity ?? "HQ unverified"} · Founded {c.foundedYear ?? "unverified"}
            </p>
            {c.nameJa && <p className="text-xs text-muted">{c.nameJa}</p>}
            <p>{c.description}</p>
            <p>
              <span className="font-semibold text-foreground">Company type / status: </span>
              {c.companyType}
            </p>
            {c.targetCustomers && (
              <p>
                <span className="font-semibold text-foreground">Target customers: </span>
                {c.targetCustomers}
              </p>
            )}
            <p>
              <span className="font-semibold text-foreground">Key products: </span>
              {c.keyProducts.join("; ")}
            </p>
            {c.aiApplications && (
              <p>
                <span className="font-semibold text-foreground">Publicly documented AI applications: </span>
                {c.aiApplications}
              </p>
            )}
            {c.secondarySegments && c.secondarySegments.length > 0 && (
              <p>
                <span className="font-semibold text-foreground">Also spans: </span>
                {c.secondarySegments.map((s) => COMPANY_SEGMENT_LABELS[s]).join(", ")}
              </p>
            )}
            {c.careersUrl && (
              <p>
                <a href={c.careersUrl} target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">
                  Careers page
                </a>
              </p>
            )}

            {c.claims && c.claims.length > 0 && (
              <div>
                <p className="font-semibold text-foreground">Material claims, individually sourced:</p>
                <ul className="list-disc pl-5 space-y-1 mt-1">
                  {c.claims.map((claim, i) => (
                    <li key={i}>
                      {claim.claim}{" "}
                      <a href={claim.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">
                        [source]
                      </a>{" "}
                      <span className="text-xs text-muted">(checked {claim.asOf})</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <p className="font-semibold text-foreground">General sources:</p>
              <ul className="list-disc pl-5 space-y-1 mt-1">
                {c.sources.map((url, i) => (
                  <li key={i}>
                    <a href={url} target="_blank" rel="noopener noreferrer" className="text-brand hover:underline break-all">
                      {url}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {c.notes && (
              <p>
                <span className="font-semibold text-foreground">Verification notes &amp; limitations: </span>
                {c.notes}
              </p>
            )}

            <p className="text-xs text-muted">Last verified: {c.verifiedDate}</p>
          </div>
        </details>
      ))}
    </div>
  );
}

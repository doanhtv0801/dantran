import {
  FINTECH_COMPANIES,
  COMPANY_SEGMENT_LABELS,
  COMPANY_SEGMENT_LABELS_VI,
} from "@/content/fintech-directory/companies";

type Locale = "en" | "vi";

const LABELS: Record<Locale, Record<string, string>> = {
  en: {
    company: "Company",
    segment: "Segment",
    hq: "HQ",
    founded: "Founded",
    keyOffering: "Key offering",
    details: "Details ▾",
    hide: "Hide ▴",
    hqUnverified: "HQ unverified",
    foundedUnverified: "unverified",
    foundedPrefix: "Founded",
    companyType: "Company type / status: ",
    targetCustomers: "Target customers: ",
    keyProducts: "Key products: ",
    aiApplications: "Publicly documented AI applications: ",
    alsoSpans: "Also spans: ",
    careersPage: "Careers page",
    materialClaims: "Material claims, individually sourced:",
    checked: "checked",
    generalSources: "General sources:",
    verificationNotes: "Verification notes & limitations: ",
    lastVerified: "Last verified: ",
    aiEnglishNotice:
      "AI applications, verification notes, and individually sourced claims remain in English to facilitate comparison with source material and limit translation errors.",
  },
  vi: {
    company: "Công ty",
    segment: "Phân khúc",
    hq: "Trụ sở",
    founded: "Thành lập",
    keyOffering: "Sản phẩm chính",
    details: "Chi tiết ▾",
    hide: "Ẩn ▴",
    hqUnverified: "Chưa xác minh trụ sở",
    foundedUnverified: "chưa xác minh",
    foundedPrefix: "Thành lập",
    companyType: "Loại hình / tình trạng công ty: ",
    targetCustomers: "Khách hàng mục tiêu: ",
    keyProducts: "Sản phẩm chính: ",
    aiApplications: "Ứng dụng AI được công bố công khai: ",
    alsoSpans: "Cũng thuộc: ",
    careersPage: "Trang tuyển dụng",
    materialClaims: "Các nhận định trọng yếu, có trích dẫn nguồn riêng:",
    checked: "đã kiểm tra",
    generalSources: "Nguồn tham khảo chung:",
    verificationNotes: "Ghi chú & giới hạn xác minh: ",
    lastVerified: "Xác minh lần cuối: ",
    aiEnglishNotice:
      "Phần ứng dụng AI, ghi chú xác minh và các nhận định kèm nguồn vẫn được giữ bằng tiếng Anh để người đọc tiện đối chiếu và hạn chế sai lệch khi dịch.",
  },
};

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
 *
 * `locale` defaults to "en", preserving the exact behavior of the
 * original /blog directory. When "vi", each company's description,
 * company-type, and target-customers fields render from their Vietnamese
 * overlay (falling back to English if a translation is ever missing) and
 * the chrome labels render from the Vietnamese LABELS map above. AI
 * applications, claims, and verification notes stay in English in both
 * locales — a deliberate scoping decision (see the release report) to
 * avoid introducing translation risk into exactly the fact-dense,
 * individually-sourced content this research has been most careful
 * about.
 */
export default function CompanyDirectoryTable({ locale = "en" }: { locale?: Locale }) {
  const t = LABELS[locale];
  const segmentLabels = locale === "vi" ? COMPANY_SEGMENT_LABELS_VI : COMPANY_SEGMENT_LABELS;

  return (
    <div className="divide-y divide-border rounded-xl border border-border overflow-hidden text-sm">
      <div className="hidden sm:grid grid-cols-[1.6fr_1.4fr_1fr_0.8fr_2fr_auto] gap-3 px-4 py-2.5 bg-surface text-xs font-semibold uppercase tracking-wide text-muted">
        <span>{t.company}</span>
        <span>{t.segment}</span>
        <span>{t.hq}</span>
        <span>{t.founded}</span>
        <span>{t.keyOffering}</span>
        <span />
      </div>
      {FINTECH_COMPANIES.map((c) => {
        const description = (locale === "vi" ? c.descriptionVi : null) ?? c.description;
        const companyType = (locale === "vi" ? c.companyTypeVi : null) ?? c.companyType;
        const targetCustomers = (locale === "vi" ? c.targetCustomersVi : null) ?? c.targetCustomers;

        return (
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
              <span className="hidden sm:inline text-foreground/80">{segmentLabels[c.primarySegment]}</span>
              <span className="hidden sm:inline text-foreground/80">{c.hqCity ?? "—"}</span>
              <span className="hidden sm:inline text-foreground/80">{c.foundedYear ?? "—"}</span>
              <span className="hidden sm:inline text-foreground/80 truncate">{c.keyProducts[0] ?? "—"}</span>
              <span className="text-xs font-semibold text-brand whitespace-nowrap">
                <span className="group-open:hidden">{t.details}</span>
                <span className="hidden group-open:inline">{t.hide}</span>
              </span>
            </summary>
            <div className="px-4 pb-5 pt-1 space-y-3 text-foreground/80 leading-relaxed">
              <p className="sm:hidden text-xs text-muted">
                {segmentLabels[c.primarySegment]} · {c.hqCity ?? t.hqUnverified} · {t.foundedPrefix} {c.foundedYear ?? t.foundedUnverified}
              </p>
              {c.nameJa && <p className="text-xs text-muted">{c.nameJa}</p>}
              <p>{description}</p>
              <p>
                <span className="font-semibold text-foreground">{t.companyType}</span>
                {companyType}
              </p>
              {targetCustomers && (
                <p>
                  <span className="font-semibold text-foreground">{t.targetCustomers}</span>
                  {targetCustomers}
                </p>
              )}
              <p>
                <span className="font-semibold text-foreground">{t.keyProducts}</span>
                {c.keyProducts.join("; ")}
              </p>
              {c.aiApplications && (
                <p>
                  <span className="font-semibold text-foreground">{t.aiApplications}</span>
                  <span lang="en">{c.aiApplications}</span>
                </p>
              )}
              {c.secondarySegments && c.secondarySegments.length > 0 && (
                <p>
                  <span className="font-semibold text-foreground">{t.alsoSpans}</span>
                  {c.secondarySegments.map((s) => segmentLabels[s]).join(", ")}
                </p>
              )}
              {c.careersUrl && (
                <p>
                  <a href={c.careersUrl} target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">
                    {t.careersPage}
                  </a>
                </p>
              )}

              {c.claims && c.claims.length > 0 && (
                <div>
                  <p className="font-semibold text-foreground">{t.materialClaims}</p>
                  <ul className="list-disc pl-5 space-y-1 mt-1">
                    {c.claims.map((claim, i) => (
                      <li key={i}>
                        <span lang="en">{claim.claim}</span>{" "}
                        <a href={claim.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">
                          [source]
                        </a>{" "}
                        <span className="text-xs text-muted">({t.checked} {claim.asOf})</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <p className="font-semibold text-foreground">{t.generalSources}</p>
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
                  <span className="font-semibold text-foreground">{t.verificationNotes}</span>
                  <span lang="en">{c.notes}</span>
                </p>
              )}

              {locale === "vi" && (c.aiApplications || c.notes || (c.claims && c.claims.length > 0)) && (
                <p className="text-xs text-muted italic">{t.aiEnglishNotice}</p>
              )}

              <p className="text-xs text-muted">
                {t.lastVerified}
                {c.verifiedDate}
              </p>
            </div>
          </details>
        );
      })}
    </div>
  );
}

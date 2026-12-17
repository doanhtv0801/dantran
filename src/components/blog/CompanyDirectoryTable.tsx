import { FINTECH_COMPANIES, COMPANY_SEGMENT_LABELS } from "@/content/fintech-directory/companies";

/**
 * Renders the Japan FinTech company directory as a single, mobile-safe
 * scrollable table, sourced live from companies.ts — the one source of
 * truth for this data, rather than duplicating it into article prose.
 */
export default function CompanyDirectoryTable() {
  return (
    <div className="rounded-xl border border-border">
      <table className="block max-w-full overflow-x-auto text-sm">
        <thead>
          <tr className="bg-surface text-left">
            <th className="px-4 py-3 font-semibold whitespace-nowrap">Company</th>
            <th className="px-4 py-3 font-semibold whitespace-nowrap">Segment</th>
            <th className="px-4 py-3 font-semibold whitespace-nowrap">HQ</th>
            <th className="px-4 py-3 font-semibold whitespace-nowrap">Founded</th>
            <th className="px-4 py-3 font-semibold">Key offering</th>
          </tr>
        </thead>
        <tbody>
          {FINTECH_COMPANIES.map((c) => (
            <tr key={c.id} className="border-t border-border align-top">
              <td className="px-4 py-3 font-medium whitespace-nowrap">
                <a
                  href={c.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand hover:underline"
                >
                  {c.name}
                </a>
              </td>
              <td className="px-4 py-3 whitespace-nowrap text-foreground/80">
                {COMPANY_SEGMENT_LABELS[c.primarySegment]}
              </td>
              <td className="px-4 py-3 whitespace-nowrap text-foreground/80">{c.hqCity ?? "—"}</td>
              <td className="px-4 py-3 whitespace-nowrap text-foreground/80">{c.foundedYear ?? "—"}</td>
              <td className="px-4 py-3 text-foreground/80">{c.keyProducts[0] ?? "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

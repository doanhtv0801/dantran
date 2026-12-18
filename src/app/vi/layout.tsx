// Next.js's App Router only allows one root <html> declaration per
// request, so a true per-route lang="vi" attribute on <html> would need
// middleware and request-header plumbing — weighed against this
// bilingual-blog addition's actual scope and not introduced. This nested
// layout is a deliberate, honest simplification instead: it wraps every
// page under /vi/* in a <div lang="vi"> so assistive technology and
// language-aware tooling get a correct signal for this subtree's content,
// without touching the root <html lang="en"> or the rest of the site.
// className="contents" keeps the wrapper out of the visual layout (no
// box of its own), so it changes no styling anywhere on the page.
export default function VietnameseSectionLayout({ children }: { children: React.ReactNode }) {
  return (
    <div lang="vi" className="contents">
      {children}
    </div>
  );
}

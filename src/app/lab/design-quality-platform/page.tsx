import type { Metadata } from "next";
import { translations, defaultLocale } from "@/lib/i18n";
import DesignQualityPlatform from "@/components/lab/DesignQualityPlatform";

const OG_IMAGE = "https://dantran.vercel.app/opengraph-image";
const t = translations[defaultLocale];
const dq = t.labDesignQualityPlatform;

export const metadata: Metadata = {
  // No manual "| Dan Tran" on `title` — the root layout's title template
  // already appends it; the manual suffix double-branded this page's
  // <title> tag in production (see stripBrandPrefix's doc comment in
  // src/lib/i18n/index.ts for the general fix across the site).
  title: `${dq.pageTitle} — ${dq.statusLabel}`,
  description: `${dq.intro1} ${dq.intro2Before} ${dq.intro2LinkLabel} ${dq.intro2After}`,
  alternates: { canonical: "/lab/design-quality-platform" },
  openGraph: {
    type: "website",
    siteName: "Dan Tran",
    title: `${dq.pageTitle} | Dan Tran`,
    description: dq.intro1,
    url: "https://dantran.vercel.app/lab/design-quality-platform",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Dan Tran — AI Design Quality Platform" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${dq.pageTitle} | Dan Tran`,
    description: dq.catalogCard.subtitle,
    images: [OG_IMAGE],
  },
};

export default function DesignQualityPlatformPage() {
  return <DesignQualityPlatform />;
}

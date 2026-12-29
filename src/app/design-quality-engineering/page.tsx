import type { Metadata } from "next";
import { translations, defaultLocale } from "@/lib/i18n";
import DesignQualityHubClient from "@/components/design-quality/DesignQualityHubClient";

const OG_IMAGE = "https://dantran.vercel.app/opengraph-image";
const t = translations[defaultLocale];

export const metadata: Metadata = {
  // No manual "| Dan Tran" here — the root layout's title template
  // already appends it; the manual suffix double-branded this page's
  // <title> tag in production (see stripBrandPrefix's doc comment in
  // src/lib/i18n/index.ts for the general fix across the site).
  title: t.designQualityHub.heading,
  description: t.designQualityHub.intro,
  alternates: { canonical: "/design-quality-engineering" },
  openGraph: {
    type: "website",
    siteName: "Dan Tran",
    title: `${t.designQualityHub.heading} | Dan Tran`,
    description: t.designQualityHub.intro,
    url: "https://dantran.vercel.app/design-quality-engineering",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Dan Tran — AI Design Quality Engineering" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${t.designQualityHub.heading} | Dan Tran`,
    description: t.designQualityHub.intro,
    images: [OG_IMAGE],
  },
};

export default function DesignQualityEngineeringPage() {
  return <DesignQualityHubClient />;
}

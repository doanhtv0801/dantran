import type { Metadata } from "next";
import { translations, defaultLocale } from "@/lib/i18n";
import LabCatalog from "@/components/lab/LabCatalog";

const OG_IMAGE = "https://dantran.vercel.app/opengraph-image";
const t = translations[defaultLocale];

export const metadata: Metadata = {
  title: t.nav.lab,
  description: t.labDesignQualityPlatform.catalogCard.subtitle,
  alternates: { canonical: "/lab" },
  openGraph: {
    type: "website",
    siteName: "Dan Tran",
    title: `${t.nav.lab} | Dan Tran`,
    description: t.labDesignQualityPlatform.catalogCard.subtitle,
    url: "https://dantran.vercel.app/lab",
    // Fixes the site-wide gap tracked in the project's open-followups doc:
    // an openGraph object without an explicit images field loses Next.js's
    // automatic opengraph-image.tsx fallback entirely.
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Dan Tran — Financial AI Solutions Lab" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${t.nav.lab} | Dan Tran`,
    description: t.labDesignQualityPlatform.catalogCard.subtitle,
    images: [OG_IMAGE],
  },
};

export default function LabPage() {
  return <LabCatalog />;
}

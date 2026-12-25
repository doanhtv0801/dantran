import type { Metadata } from "next";
import LabCatalog from "@/components/lab/LabCatalog";

const OG_IMAGE = "https://dantran.vercel.app/opengraph-image";

export const metadata: Metadata = {
  title: "Financial AI Solutions Lab",
  description: "Independent prototypes: an interactive JPY financial planning simulator, and a rule-based AI Design Quality Platform for requirements, design, and defect analysis.",
  alternates: { canonical: "/lab" },
  openGraph: {
    type: "website",
    siteName: "Dan Tran",
    title: "Financial AI Solutions Lab | Dan Tran",
    description: "Explore independent and interactive financial technology and design-quality-engineering prototypes.",
    url: "https://dantran.vercel.app/lab",
    // Fixes the site-wide gap tracked in the project's open-followups doc:
    // an openGraph object without an explicit images field loses Next.js's
    // automatic opengraph-image.tsx fallback entirely.
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Dan Tran — Financial AI Solutions Lab" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Financial AI Solutions Lab | Dan Tran",
    description: "Explore independent and interactive financial technology prototypes.",
    images: [OG_IMAGE],
  },
};

export default function LabPage() {
  return <LabCatalog />;
}

import type { Metadata } from "next";
import ArchitectureLibraryClient from "@/components/architecture/ArchitectureLibraryClient";
import { getAllArchitectureEntries } from "@/lib/architecture";

const OG_IMAGE = "https://dantran.vercel.app/opengraph-image";

export const metadata: Metadata = {
  title: "Architecture Library | Dan Tran",
  description:
    "Reference architecture documents for AI design quality engineering and Financial AI systems — reusable reference shapes, honestly labeled Available or Planned.",
  alternates: { canonical: "/architecture-library" },
  openGraph: {
    type: "website",
    siteName: "Dan Tran",
    title: "Architecture Library | Dan Tran",
    description:
      "Reference architecture documents for AI design quality engineering and Financial AI systems.",
    url: "https://dantran.vercel.app/architecture-library",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Dan Tran — Architecture Library" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Architecture Library | Dan Tran",
    description:
      "Reference architecture documents for AI design quality engineering and Financial AI systems.",
    images: [OG_IMAGE],
  },
};

export default function ArchitectureLibraryPage() {
  return <ArchitectureLibraryClient entries={getAllArchitectureEntries()} />;
}

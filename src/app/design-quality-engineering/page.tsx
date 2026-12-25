import type { Metadata } from "next";
import DesignQualityHubClient from "@/components/design-quality/DesignQualityHubClient";

const OG_IMAGE = "https://dantran.vercel.app/opengraph-image";

export const metadata: Metadata = {
  title: "AI Design Quality Engineering | Dan Tran",
  description:
    "Requirements quality (要件定義品質), design quality, traceability, defect analysis (不具合分析) and root cause analysis (根本原因分析) — a 2027 strategic focus, with rule-based tooling and an honest path toward AI-assisted review.",
  alternates: { canonical: "/design-quality-engineering" },
  openGraph: {
    type: "website",
    siteName: "Dan Tran",
    title: "AI Design Quality Engineering | Dan Tran",
    description:
      "Requirements quality, design consistency, traceability, and defect/root-cause analysis — rule-based tooling today, AI-assisted review as an honest future direction.",
    url: "https://dantran.vercel.app/design-quality-engineering",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Dan Tran — AI Design Quality Engineering" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Design Quality Engineering | Dan Tran",
    description:
      "Requirements quality, design consistency, traceability, and defect/root-cause analysis.",
    images: [OG_IMAGE],
  },
};

export default function DesignQualityEngineeringPage() {
  return <DesignQualityHubClient />;
}

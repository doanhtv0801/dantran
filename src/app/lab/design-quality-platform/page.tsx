import type { Metadata } from "next";
import DesignQualityPlatform from "@/components/lab/DesignQualityPlatform";

const OG_IMAGE = "https://dantran.vercel.app/opengraph-image";

export const metadata: Metadata = {
  title: "AI Design Quality Platform — Rule-Based Prototype | Dan Tran",
  description:
    "A working rule-based prototype: Requirements Quality Checker, Design Consistency Checker, Requirements Traceability Matrix, and a Defect & Root Cause Analysis Dashboard. No LLM, no server calls — calculations run locally.",
  alternates: { canonical: "/lab/design-quality-platform" },
  openGraph: {
    type: "website",
    siteName: "Dan Tran",
    title: "AI Design Quality Platform | Dan Tran",
    description:
      "A working rule-based prototype for requirements quality, design consistency, traceability, and defect/root-cause analysis.",
    url: "https://dantran.vercel.app/lab/design-quality-platform",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Dan Tran — AI Design Quality Platform" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Design Quality Platform | Dan Tran",
    description: "A working rule-based prototype for design quality engineering.",
    images: [OG_IMAGE],
  },
};

export default function DesignQualityPlatformPage() {
  return <DesignQualityPlatform />;
}

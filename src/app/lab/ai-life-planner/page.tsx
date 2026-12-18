import type { Metadata } from "next";
import LifePlanner from "@/components/lab/LifePlanner";

const OG_IMAGE = "https://dantran.vercel.app/opengraph-image";

export const metadata: Metadata = {
  title: "AI Life Planner — Financial Planning Simulator",
  description: "Educational Japanese yen financial planning simulator: compare cash flow scenarios, goals, reserves and fixed-rate mortgage estimates. Calculations run locally.",
  alternates: { canonical: "/lab/ai-life-planner" },
  openGraph: {
    type: "website",
    siteName: "Dan Tran",
    title: "AI Life Planner | Dan Tran",
    description: "Explore financial scenarios with a transparent, educational calculation engine.",
    url: "https://dantran.vercel.app/lab/ai-life-planner",
    // Fixes the site-wide gap tracked in the project's open-followups doc:
    // an openGraph object without an explicit images field loses Next.js's
    // automatic opengraph-image.tsx fallback entirely.
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Dan Tran — AI Life Planner" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Life Planner | Dan Tran",
    description: "Explore financial scenarios with a transparent, educational calculation engine.",
    images: [OG_IMAGE],
  },
};

export default function LifePlannerPage() {
  return <LifePlanner />;
}

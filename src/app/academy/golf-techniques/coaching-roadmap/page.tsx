import type { Metadata } from "next";
import CoachingRoadmapClient from "@/components/golf/CoachingRoadmapClient";

export const metadata: Metadata = {
  title: "Golf Coaching Roadmap",
  description:
    "A 5-level long-term learning roadmap from beginner golf fundamentals to golf coaching basics — a personal development path, not a coaching certification.",
  alternates: { canonical: "/academy/golf-techniques/coaching-roadmap" },
  openGraph: {
    type: "website",
    siteName: "Dan Tran",
    title: "Golf Coaching Roadmap — Dan Tran",
    description: "A 5-level roadmap from beginner golf fundamentals to golf coaching basics.",
    url: "https://dantran.vercel.app/academy/golf-techniques/coaching-roadmap",
    images: [{ url: "https://dantran.vercel.app/opengraph-image", width: 1200, height: 630, alt: "Dan Tran" }],
  },
  twitter: { card: "summary_large_image", images: ["https://dantran.vercel.app/opengraph-image"] },
};

export default function Page() {
  return <CoachingRoadmapClient />;
}

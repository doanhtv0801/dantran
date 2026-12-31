import type { Metadata } from "next";
import PracticeTrackerLoader from "@/components/golf/PracticeTrackerLoader";

export const metadata: Metadata = {
  // No manual "| Dan Tran" suffix — the root layout's title template
  // already appends it (see stripBrandPrefix's doc comment in
  // src/lib/i18n/index.ts for the production bug this avoids).
  title: "Golf Practice Tracker",
  description:
    "Log golf range and indoor-practice sessions — club, technique, distances, hit rate, errors, and improvement notes — stored privately in your own browser.",
  alternates: { canonical: "/academy/golf-techniques/practice-tracker" },
  openGraph: {
    type: "website",
    siteName: "Dan Tran",
    title: "Golf Practice Tracker — Dan Tran",
    description: "Log golf practice sessions and track your progress over time.",
    url: "https://dantran.vercel.app/academy/golf-techniques/practice-tracker",
    images: [{ url: "https://dantran.vercel.app/opengraph-image", width: 1200, height: 630, alt: "Dan Tran" }],
  },
  twitter: { card: "summary_large_image", images: ["https://dantran.vercel.app/opengraph-image"] },
};

export default function Page() {
  return <PracticeTrackerLoader />;
}

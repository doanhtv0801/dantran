import type { Metadata } from "next";
import LifePlanner from "@/components/lab/LifePlanner";

export const metadata: Metadata = {
  title: "AI Life Planner — Financial Planning Simulator",
  description: "Educational Japanese yen financial planning simulator: compare cash flow scenarios, goals, reserves and fixed-rate mortgage estimates. Calculations run locally.",
  alternates: { canonical: "/lab/ai-life-planner" },
  openGraph: {
    title: "AI Life Planner | Dan Tran",
    description: "Explore financial scenarios with a transparent, educational calculation engine.",
    url: "/lab/ai-life-planner",
  },
};

export default function LifePlannerPage() {
  return <LifePlanner />;
}

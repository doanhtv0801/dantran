import type { Metadata } from "next";
import LabCatalog from "@/components/lab/LabCatalog";

export const metadata: Metadata = {
  title: "Financial AI Solutions Lab",
  description: "Independent financial technology prototypes, starting with an interactive JPY financial planning simulator.",
  alternates: { canonical: "/lab" },
  openGraph: {
    title: "Financial AI Solutions Lab | Dan Tran",
    description: "Explore independent and interactive financial technology prototypes.",
    url: "/lab",
  },
};

export default function LabPage() {
  return <LabCatalog />;
}

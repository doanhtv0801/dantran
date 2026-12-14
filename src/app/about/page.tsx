import type { Metadata } from "next";
import { translations, defaultLocale } from "@/lib/i18n";
import AboutPageContent from "@/components/AboutPageContent";
import Strengths from "@/components/Strengths";
import Education from "@/components/Education";
import Languages from "@/components/Languages";
import ProfessionalRoadmap from "@/components/ProfessionalRoadmap";

const t = translations[defaultLocale];

export const metadata: Metadata = {
  title: t.nav.about,
  description: t.about.paragraphs[0],
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <AboutPageContent />
      <Strengths />
      <Education />
      <Languages />
      <ProfessionalRoadmap />
    </>
  );
}

import type { Metadata } from "next";
import { translations, defaultLocale } from "@/lib/i18n";
import CompetenciesPageContent from "@/components/CompetenciesPageContent";
import Skills from "@/components/Skills";

const t = translations[defaultLocale];

export const metadata: Metadata = {
  title: t.nav.competencies,
  description: t.competencies.subtitle,
  alternates: { canonical: "/competencies" },
};

export default function CompetenciesPage() {
  return (
    <>
      <CompetenciesPageContent />
      <Skills />
    </>
  );
}

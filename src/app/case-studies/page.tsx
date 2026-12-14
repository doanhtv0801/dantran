import type { Metadata } from "next";
import { translations, defaultLocale } from "@/lib/i18n";
import { PageContainer, Breadcrumb } from "@/components/ui";
import CaseStudies from "@/components/CaseStudies";

const t = translations[defaultLocale];

export const metadata: Metadata = {
  title: t.nav.caseStudies,
  description: t.caseStudies.homeIntro,
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageContainer className="pb-0 sm:pb-0">
        <Breadcrumb items={[{ label: t.nav.home, href: "/" }, { label: t.nav.caseStudies }]} />
      </PageContainer>
      <CaseStudies />
    </>
  );
}

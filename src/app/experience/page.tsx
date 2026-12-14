import type { Metadata } from "next";
import { translations, defaultLocale } from "@/lib/i18n";
import { PageContainer, Breadcrumb } from "@/components/ui";
import Experience from "@/components/Experience";

const t = translations[defaultLocale];

export const metadata: Metadata = {
  title: t.nav.experience,
  description: t.experience.jobs[0].summary,
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return (
    <>
      <PageContainer className="pb-0 sm:pb-0">
        <Breadcrumb items={[{ label: t.nav.home, href: "/" }, { label: t.nav.experience }]} />
      </PageContainer>
      <Experience />
    </>
  );
}

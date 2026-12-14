import type { Metadata } from "next";
import { translations, defaultLocale } from "@/lib/i18n";
import { PageContainer, Breadcrumb } from "@/components/ui";
import AIProjects from "@/components/AIProjects";

const t = translations[defaultLocale];

export const metadata: Metadata = {
  title: t.nav.ventures,
  description: t.ventures.intro,
  alternates: { canonical: "/ventures" },
};

export default function VenturesPage() {
  return (
    <>
      <PageContainer className="pb-0 sm:pb-0">
        <Breadcrumb items={[{ label: t.nav.home, href: "/" }, { label: t.nav.ventures }]} />
      </PageContainer>
      <AIProjects />
    </>
  );
}

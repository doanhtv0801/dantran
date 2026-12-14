import type { Metadata } from "next";
import { translations, defaultLocale } from "@/lib/i18n";
import { PageContainer, Breadcrumb } from "@/components/ui";
import Contact from "@/components/Contact";

const t = translations[defaultLocale];

export const metadata: Metadata = {
  title: t.nav.contact,
  description: t.contact.intro,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageContainer className="pb-0 sm:pb-0">
        <Breadcrumb items={[{ label: t.nav.home, href: "/" }, { label: t.nav.contact }]} />
      </PageContainer>
      <Contact />
    </>
  );
}

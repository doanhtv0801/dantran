import { translations, defaultLocale } from "@/lib/i18n";
import { PageContainer, Breadcrumb, SectionHeading } from "@/components/ui";

const t = translations[defaultLocale];

export default function CourseNotFound() {
  return (
    <PageContainer>
      <Breadcrumb items={[{ label: t.nav.home, href: "/" }, { label: t.nav.academy, href: "/academy" }]} />
      <SectionHeading className="mb-4">{t.academy.courseNotFoundTitle}</SectionHeading>
      <p className="text-base text-foreground/70">{t.academy.courseNotFoundBody}</p>
    </PageContainer>
  );
}

import { translations, defaultLocale } from "@/lib/i18n";
import { PageContainer, Breadcrumb, SectionHeading } from "@/components/ui";

const t = translations[defaultLocale];

export default function LessonNotFound() {
  return (
    <PageContainer>
      <Breadcrumb items={[{ label: t.nav.home, href: "/" }, { label: t.nav.academy, href: "/academy" }]} />
      <SectionHeading className="mb-4">{t.academy.lessonNotFoundTitle}</SectionHeading>
      <p className="text-base text-foreground/70">{t.academy.lessonNotFoundBody}</p>
    </PageContainer>
  );
}

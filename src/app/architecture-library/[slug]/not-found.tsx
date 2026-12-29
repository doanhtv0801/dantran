import { translations, defaultLocale } from "@/lib/i18n";
import { PageContainer, Breadcrumb, SectionHeading } from "@/components/ui";

const t = translations[defaultLocale];

export default function ArchitectureEntryNotFound() {
  return (
    <PageContainer>
      <Breadcrumb
        items={[
          { label: t.nav.home, href: "/" },
          { label: "Architecture Library", href: "/architecture-library" },
        ]}
      />
      <SectionHeading className="mb-4">Document not found</SectionHeading>
      <p className="text-base text-foreground/70">
        This architecture document doesn&rsquo;t exist, or is listed in the catalog as
        &ldquo;Planned&rdquo; with no detail page yet.
      </p>
    </PageContainer>
  );
}

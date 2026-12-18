"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { blogRouteLocale } from "@/lib/blog/route-locale";
import { translations } from "@/lib/i18n";
import { useLanguage } from "@/context/LanguageContext";
import { Container, SocialLinks } from "./ui";

export default function Footer() {
  const { locale } = useLanguage();
  const routeLocale = blogRouteLocale(usePathname()) ?? locale;
  const t = translations[routeLocale];

  return (
    <footer lang={routeLocale} className="bg-background text-muted border-t border-border py-8">
      <Container className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
        <span>{t.footer.copyright}</span>
        <SocialLinks />
        <Link href="/#top" className="hover:text-brand transition-colors">
          ↑ {t.nav.home}
        </Link>
      </Container>
    </footer>
  );
}

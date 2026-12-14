"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { Container, SocialLinks } from "./ui";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-background text-muted border-t border-border py-8">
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

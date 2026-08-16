"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Container } from "./ui";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-foreground text-background border-t border-white/10 py-8">
      <Container className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
        <span>{t.footer.copyright}</span>
        <a href="#top" className="hover:text-white transition-colors">
          ↑ {t.nav.about}
        </a>
      </Container>
    </footer>
  );
}

"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { locales, localeLabels, Locale } from "@/lib/i18n";
import { Container } from "./ui";

const NAV_KEYS: { key: keyof ReturnType<typeof useLanguage>["t"]["nav"]; href: string }[] = [
  { key: "about", href: "#about" },
  { key: "experience", href: "#experience" },
  { key: "skills", href: "#skills" },
  { key: "caseStudies", href: "#case-studies" },
  { key: "aiProjects", href: "#ai-projects" },
  { key: "education", href: "#education" },
  { key: "contact", href: "#contact" },
];

export default function Header() {
  const { t, locale, setLocale } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-border/80 bg-background/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-foreground text-background text-sm font-bold">
            DT
          </span>
          <span className="hidden sm:inline">Dan Tran</span>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-foreground/80">
          {NAV_KEYS.map(({ key, href }) => (
            <a key={key} href={href} className="hover:text-foreground transition-colors">
              {t.nav[key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center rounded-full border border-border p-1 text-xs font-semibold">
            {locales.map((l) => (
              <button
                key={l}
                onClick={() => setLocale(l as Locale)}
                className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                  locale === l ? "bg-foreground text-background" : "text-foreground/60 hover:text-foreground"
                }`}
                aria-pressed={locale === l}
              >
                {localeLabels[l]}
              </button>
            ))}
          </div>
          <button
            className="md:hidden flex h-9 w-9 items-center justify-center rounded-full border border-border"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <span className="sr-only">Menu</span>
            <div className="flex flex-col gap-1">
              <span className="block h-px w-4 bg-foreground" />
              <span className="block h-px w-4 bg-foreground" />
            </div>
          </button>
        </div>
      </Container>

      {open && (
        <div className="md:hidden border-t border-border bg-background">
          <Container className="flex flex-col py-4 gap-4">
            {NAV_KEYS.map(({ key, href }) => (
              <a
                key={key}
                href={href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-foreground/80 hover:text-foreground"
              >
                {t.nav[key]}
              </a>
            ))}
            <div className="flex items-center gap-2 pt-2 border-t border-border">
              {locales.map((l) => (
                <button
                  key={l}
                  onClick={() => setLocale(l as Locale)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold border ${
                    locale === l ? "bg-foreground text-background border-foreground" : "border-border text-foreground/60"
                  }`}
                >
                  {localeLabels[l]}
                </button>
              ))}
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}

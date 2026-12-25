"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { blogRouteLocale, blogLanguagePath } from "@/lib/blog/route-locale";
import { useLanguage } from "@/context/LanguageContext";
import { locales, localeLabels, Locale, translations } from "@/lib/i18n";
import { Container, SocialLinks } from "./ui";

export default function Header() {
  const { locale: preferredLocale, setLocale } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();
  const routeLocale = blogRouteLocale(pathname);
  const locale = routeLocale ?? preferredLocale;
  const t = translations[locale];
  const supportedLocales: Locale[] = routeLocale ? ["en", "vi"] : locales;
  const [open, setOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

  function chooseLanguage(next: Locale) {
    setLocale(next);
    if (routeLocale && (next === "en" || next === "vi") && next !== routeLocale) {
      router.push(blogLanguagePath(pathname, next));
      setOpen(false);
    }
  }

  const primaryLinks = [
    { key: "home" as const, href: "/" },
    { key: "academy" as const, href: "/academy" },
    { key: "masterclasses" as const, href: "/masterclasses" },
    { key: "insights" as const, href: locale === "vi" ? "/vi/blog" : "/blog" },
    { key: "lab" as const, href: "/lab" },
    { key: "qualityHub" as const, href: "/design-quality-engineering" },
  ];

  const aboutGroup = [
    { key: "about" as const, href: "/about" },
    { key: "competencies" as const, href: "/competencies" },
    { key: "experience" as const, href: "/experience" },
    { key: "caseStudies" as const, href: "/case-studies" },
    { key: "ventures" as const, href: "/ventures" },
    { key: "architectureLibrary" as const, href: "/architecture-library" },
  ];

  return (
    <header lang={locale} className="fixed top-0 inset-x-0 z-50 border-b border-border/80 bg-background/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/#top" className="flex items-center gap-2 font-display text-lg font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-white text-sm font-bold">
            DT
          </span>
          <span className="hidden sm:inline">Dan Tran</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-4 xl:gap-5 text-sm font-medium text-foreground/80">
          {primaryLinks.map(({ key, href }) => (
            <Link key={key} href={href} className="hover:text-foreground transition-colors">
              {t.nav[key]}
            </Link>
          ))}

          <div
            className="relative"
            onMouseEnter={() => setAboutOpen(true)}
            onMouseLeave={() => setAboutOpen(false)}
          >
            <button
              type="button"
              className="flex items-center gap-1 hover:text-foreground transition-colors cursor-pointer"
              aria-expanded={aboutOpen}
              aria-haspopup="true"
              onClick={() => setAboutOpen((v) => !v)}
            >
              {t.nav.about}
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden>
                <path d="M2 3.5 5 6.5 8 3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            {aboutOpen && (
              <div className="absolute left-0 top-full pt-2 w-56">
                <div className="rounded-xl border border-border bg-background shadow-lg overflow-hidden">
                  {aboutGroup.map(({ key, href }) => (
                    <Link
                      key={key}
                      href={href}
                      onClick={() => setAboutOpen(false)}
                      className="block px-4 py-2.5 text-sm text-foreground/80 hover:bg-surface hover:text-brand transition-colors"
                    >
                      {t.nav[key]}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link href="/contact" className="hover:text-foreground transition-colors">
            {t.nav.contact}
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <SocialLinks className="hidden xl:flex" />
          <div className="hidden sm:flex items-center rounded-full border border-border p-1 text-xs font-semibold">
            {supportedLocales.map((l) => (
              <button
                key={l}
                onClick={() => chooseLanguage(l)}
                className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                  locale === l ? "bg-brand text-white" : "text-foreground/60 hover:text-foreground"
                }`}
                aria-pressed={locale === l}
              >
                {localeLabels[l]}
              </button>
            ))}
          </div>
          <button
            className="lg:hidden flex h-9 w-9 items-center justify-center rounded-full border border-border"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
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
        <div className="lg:hidden border-t border-border bg-background">
          <Container className="flex flex-col py-4 gap-1">
            {[...primaryLinks, ...aboutGroup, { key: "contact" as const, href: "/contact" }].map(
              ({ key, href }) => (
                <Link
                  key={key}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="py-2 text-sm font-medium text-foreground/80 hover:text-foreground"
                >
                  {t.nav[key]}
                </Link>
              )
            )}
            <div className="flex items-center gap-2 pt-3 mt-2 border-t border-border">
              {supportedLocales.map((l) => (
                <button
                  key={l}
                  onClick={() => chooseLanguage(l)}
                  aria-pressed={locale === l}
                  className={`rounded-full px-3 py-1 text-xs font-semibold border ${
                    locale === l ? "bg-brand text-white border-brand" : "border-border text-foreground/60"
                  }`}
                >
                  {localeLabels[l]}
                </button>
              ))}
            </div>
            <SocialLinks className="pt-3" />
          </Container>
        </div>
      )}
    </header>
  );
}

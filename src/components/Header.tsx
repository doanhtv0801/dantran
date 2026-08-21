"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { locales, localeLabels, Locale } from "@/lib/i18n";
import { SOCIAL_LINKS } from "@/lib/social";
import { Container } from "./ui";

const NAV_KEYS: { key: keyof ReturnType<typeof useLanguage>["t"]["nav"]; href: string }[] = [
  { key: "about", href: "/#about" },
  { key: "experience", href: "/#experience" },
  { key: "skills", href: "/#skills" },
  { key: "caseStudies", href: "/#case-studies" },
  { key: "aiProjects", href: "/#ai-projects" },
  { key: "education", href: "/#education" },
  { key: "latestVideo", href: "/#latest-video" },
  { key: "blog", href: "/blog" },
  { key: "contact", href: "/#contact" },
];

function FacebookIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M15.5 8.5h-1.7c-.7 0-1.3.6-1.3 1.3V11.5h3l-.4 3h-2.6V21h-3v-6.5H7.5v-3h2V9.3c0-2.4 1.6-4.3 4-4.3h2v3.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="2.5" y="6" width="19" height="12" rx="4" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10.5 9.5v5l4.5-2.5-4.5-2.5Z" fill="currentColor" />
    </svg>
  );
}

function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <a
        href={SOCIAL_LINKS.facebook}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
        className="text-foreground/60 hover:text-brand transition-colors"
      >
        <FacebookIcon />
      </a>
      <a
        href={SOCIAL_LINKS.youtube}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="YouTube"
        className="text-foreground/60 hover:text-brand transition-colors"
      >
        <YoutubeIcon />
      </a>
    </div>
  );
}

export default function Header() {
  const { t, locale, setLocale } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-border/80 bg-background/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/#top" className="flex items-center gap-2 font-display text-lg font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-white text-sm font-bold">
            DT
          </span>
          <span className="hidden sm:inline">Dan Tran</span>
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-foreground/80">
          {NAV_KEYS.map(({ key, href }) => (
            <Link key={key} href={href} className="hover:text-foreground transition-colors">
              {t.nav[key]}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <SocialLinks className="hidden sm:flex" />
          <div className="hidden sm:flex items-center rounded-full border border-border p-1 text-xs font-semibold">
            {locales.map((l) => (
              <button
                key={l}
                onClick={() => setLocale(l as Locale)}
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
              <Link
                key={key}
                href={href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-foreground/80 hover:text-foreground"
              >
                {t.nav[key]}
              </Link>
            ))}
            <div className="flex items-center gap-2 pt-2 border-t border-border">
              {locales.map((l) => (
                <button
                  key={l}
                  onClick={() => setLocale(l as Locale)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold border ${
                    locale === l ? "bg-brand text-white border-brand" : "border-border text-foreground/60"
                  }`}
                >
                  {localeLabels[l]}
                </button>
              ))}
            </div>
            <SocialLinks className="pt-2" />
          </Container>
        </div>
      )}
    </header>
  );
}

"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Container, Tag } from "./ui";

export default function Hero() {
  const { t } = useLanguage();
  const tech = t.hero.techLine.split("·").map((s) => s.trim());

  return (
    <section id="top" className="relative pt-36 pb-20 sm:pt-44 sm:pb-28 overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 0%, rgba(20,20,15,0.06) 0%, rgba(20,20,15,0) 70%)",
        }}
      />
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-12 items-center">
          <div className="reveal">
            <p className="text-base sm:text-lg font-bold uppercase tracking-[0.2em] text-brand mb-6">
              {t.hero.title}
            </p>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-semibold leading-[1.05] mb-6">
              {t.hero.name}
            </h1>
            <p className="max-w-2xl text-lg sm:text-xl text-foreground/80 mb-4">
              {t.hero.tagline}
            </p>
            <p className="max-w-2xl text-base text-muted mb-8">{t.hero.description}</p>

            <div className="flex flex-wrap gap-2 mb-10">
              {tech.map((item) => (
                <Tag key={item}>{item}</Tag>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center rounded-full bg-brand text-white px-6 py-3 text-sm font-semibold hover:opacity-85 transition-opacity"
              >
                {t.hero.cta}
              </a>
            </div>
          </div>

          <div className="reveal flex md:justify-end">
            <div className="relative h-40 w-40 sm:h-56 sm:w-56">
              {/* soft glow */}
              <div className="absolute -inset-3 rounded-full bg-brand/20 blur-xl" aria-hidden />
              {/* gradient ring */}
              <div
                className="absolute inset-0 rounded-full"
                style={{ background: "conic-gradient(from 135deg, #ffffff, var(--brand), #ffffff)" }}
                aria-hidden
              />
              {/* gap between ring and photo */}
              <div className="absolute inset-2 rounded-full bg-background" aria-hidden />
              {/* photo */}
              <div className="absolute inset-4 rounded-full bg-surface border border-border overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/portrait.png"
                  alt={t.hero.name}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 sm:mt-20 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-border pt-8">
          {t.highlights.items.map((item) => (
            <div key={item.label}>
              <div className="font-display text-2xl sm:text-3xl font-semibold text-brand">{item.value}</div>
              <div className="text-xs sm:text-sm text-muted mt-1">{item.label}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

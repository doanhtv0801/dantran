"use client";

import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { Container, Tag } from "./ui";

export default function Hero() {
  const { t } = useLanguage();
  const tech = t.hero.techLine.split("·").map((s) => s.trim());

  return (
    <section id="top" className="relative pt-36 pb-20 sm:pt-44 sm:pb-28 overflow-hidden bg-navy text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 0%, rgba(20,184,166,0.16) 0%, rgba(7,17,31,0) 70%)",
        }}
      />
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-12 items-center">
          <div className="reveal">
            <p className="text-sm sm:text-base font-bold uppercase tracking-[0.25em] text-teal-vivid mb-6">
              {t.hero.eyebrow}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.1] mb-3">
              {t.hero.name}
            </h1>
            <p className="font-display text-xl sm:text-2xl md:text-3xl font-semibold leading-[1.15] text-white/95 mb-5">
              {t.hero.headline}
            </p>
            <p className="text-base sm:text-lg font-medium text-white/80 mb-5">
              {t.hero.professionalHeadline}
            </p>
            <p className="max-w-2xl text-base sm:text-lg text-white/70 mb-8">{t.hero.description}</p>

            <div className="flex flex-wrap gap-2 mb-10">
              {tech.map((item) => (
                <Tag key={item} dark>
                  {item}
                </Tag>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mb-10 border-t border-white/10 pt-6">
              <div>
                <div className="text-xs uppercase tracking-wide text-white/50">
                  {t.hero.currentRoleLabel}
                </div>
                <div className="text-sm font-semibold text-white mt-1">{t.hero.currentRoleValue}</div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wide text-white/50">
                  {t.hero.specializationLabel}
                </div>
                <div className="text-sm font-semibold text-teal-vivid mt-1">
                  {t.hero.specializationValue}
                </div>
                <div className="text-xs text-white/50 mt-1 leading-relaxed">
                  {t.hero.specializationNote}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/academy"
                className="inline-flex items-center rounded-full bg-brand text-white px-6 py-3 text-sm font-semibold hover:opacity-85 transition-opacity"
              >
                {t.hero.primaryCta}
              </Link>
              <Link
                href="/competencies"
                className="inline-flex items-center rounded-full border border-white/25 text-white px-6 py-3 text-sm font-semibold hover:bg-white/10 transition-colors"
              >
                {t.hero.secondaryCta}
              </Link>
              <Link
                href="/masterclasses"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 hover:text-white transition-colors"
              >
                {t.masterclasses.ctaLabel}
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>

          <div className="reveal flex md:justify-end">
            <div className="relative h-40 w-40 sm:h-56 sm:w-56">
              <div className="absolute -inset-3 rounded-full bg-teal-vivid/20 blur-xl" aria-hidden />
              <div
                className="absolute inset-0 rounded-full"
                style={{ background: "conic-gradient(from 135deg, #ffffff, var(--teal-vivid), #ffffff)" }}
                aria-hidden
              />
              <div className="absolute inset-2 rounded-full bg-navy" aria-hidden />
              <div className="absolute inset-4 rounded-full bg-navy-soft border border-white/10 overflow-hidden">
                <Image
                  src="/portrait.png"
                  alt="Dan Tran"
                  fill
                  sizes="(min-width: 640px) 224px, 160px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

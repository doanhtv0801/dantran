"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { Container, Eyebrow, SectionHeading, TechLine } from "./ui";

function monogram(title: string) {
  const words = title.replace(/[—-].*$/, "").trim().split(/\s+/).filter(Boolean);
  const letters = words.slice(0, 2).map((w) => w[0]?.toUpperCase() ?? "");
  return letters.join("") || "P";
}

/**
 * Renders the 5 existing personal projects under the new "Previous
 * Ventures & AI Experiments" framing (Phase 1 brief §11). The project
 * data itself (title/description/tech/url/image) still lives under
 * t.aiProjects.items — only the section heading/intro now reads from the
 * new t.ventures namespace, so no project content had to be duplicated.
 */
export default function AIProjects() {
  const { t } = useLanguage();
  const { aiProjects, ventures } = t;

  return (
    <section id="ventures" className="py-20 sm:py-28 bg-surface">
      <Container>
        <Eyebrow label={ventures.label} text={ventures.heading} />
        <SectionHeading className="mb-4">{ventures.heading}</SectionHeading>
        <p className="max-w-2xl text-base text-foreground/70 mb-12">{ventures.intro}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {aiProjects.items.map((item, i) => (
            <a
              key={i}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col rounded-2xl border border-border bg-white overflow-hidden transition-colors hover:border-brand"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-brand-soft">
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                ) : (
                  <div
                    className="flex h-full w-full items-center justify-center"
                    style={{
                      background:
                        "linear-gradient(135deg, var(--brand-soft) 0%, var(--brand-soft) 40%, color-mix(in srgb, var(--brand) 22%, var(--brand-soft)) 100%)",
                    }}
                  >
                    <span className="font-display text-3xl font-semibold text-brand/70">
                      {monogram(item.title)}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="font-display text-lg font-semibold">{item.title}</h3>
                <p className="text-sm text-foreground/80 leading-relaxed mt-3 flex-1">
                  {item.description}
                </p>
                <TechLine tech={item.tech} />
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand group-hover:gap-2.5 transition-all">
                  {aiProjects.viewProjectLabel}
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    aria-hidden
                    className="transition-transform group-hover:translate-x-0.5"
                  >
                    <path
                      d="M3 11L11 3M11 3H5M11 3V9"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}

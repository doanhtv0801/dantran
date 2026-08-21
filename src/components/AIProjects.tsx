"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Container, Eyebrow, SectionHeading, TechLine } from "./ui";

function monogram(title: string) {
  const words = title.replace(/[—-].*$/, "").trim().split(/\s+/).filter(Boolean);
  const letters = words.slice(0, 2).map((w) => w[0]?.toUpperCase() ?? "");
  return letters.join("") || "P";
}

export default function AIProjects() {
  const { t } = useLanguage();
  const { aiProjects } = t;

  return (
    <section id="ai-projects" className="py-20 sm:py-28 bg-surface">
      <Container>
        <Eyebrow label={aiProjects.label} text={t.nav.aiProjects} />
        <SectionHeading className="mb-12">{aiProjects.heading}</SectionHeading>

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
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover"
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

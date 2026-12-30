import { ReactNode } from "react";
import Link from "next/link";
import { SOCIAL_LINKS } from "@/lib/social";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-6 sm:px-8 ${className}`}>{children}</div>;
}

/**
 * PageContainer: the standard wrapper for a dedicated page (as opposed to a
 * homepage section) rendered below the fixed header. Adds the top padding
 * every /about, /competencies, /experience, etc. page needs so content
 * doesn't sit under the fixed Header, plus bottom padding to match the
 * rhythm of Section.
 */
export function PageContainer({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <Container className={`pt-32 pb-20 sm:pt-40 sm:pb-28 ${className}`}>{children}</Container>
  );
}

/**
 * Section: a consistent full-width section band (the py-20 sm:py-28 +
 * background rhythm every homepage section already repeats by hand).
 * tone="navy" renders the premium dark Midnight Navy treatment used for a
 * small number of feature sections (e.g. the Hero, the ecosystem tagline).
 */
export function Section({
  children,
  id,
  tone = "white",
  className = "",
}: {
  children: ReactNode;
  id?: string;
  tone?: "white" | "surface" | "navy";
  className?: string;
}) {
  const toneClass =
    tone === "navy" ? "bg-navy text-white" : tone === "surface" ? "bg-surface" : "bg-background";
  return (
    <section id={id} className={`py-20 sm:py-28 ${toneClass} ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

/**
 * StatusLabel: small pill badge used across the Financial AI ecosystem to
 * honestly flag what something is — a verified professional achievement
 * vs. a personal project, active learning, or a future goal; a course's
 * publication state; a roadmap item's build stage. Color-coded but never
 * relies on color alone (text label always present).
 */
export type Status =
  | "experience"
  | "project"
  | "learning"
  | "goal"
  | "available"
  | "roadmap"
  | "planned"
  | "research"
  | "prototype"
  | "in-development"
  | "published"
  | "draft";

const STATUS_STYLE: Record<Status, string> = {
  experience: "bg-brand-soft text-brand border-brand/30",
  project: "bg-trust-blue-soft text-trust-blue border-trust-blue/30",
  learning: "border-border text-foreground/70 bg-white",
  goal: "border-dashed border-border text-muted bg-white",
  available: "bg-brand-soft text-brand border-brand/30",
  roadmap: "border-dashed border-border text-muted bg-white",
  planned: "border-dashed border-border text-muted bg-white",
  research: "border-border text-foreground/70 bg-white",
  prototype: "bg-trust-blue-soft text-trust-blue border-trust-blue/30",
  "in-development": "bg-trust-blue-soft text-trust-blue border-trust-blue/30",
  published: "bg-brand-soft text-brand border-brand/30",
  draft: "border-dashed border-border text-muted bg-white",
};

export function StatusLabel({ status, children }: { status: Status; children: ReactNode }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${STATUS_STYLE[status]}`}
    >
      {children}
    </span>
  );
}

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-xs text-muted">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {item.href ? (
              <Link href={item.href} className="hover:text-brand transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className="text-foreground/70">{item.label}</span>
            )}
            {i < items.length - 1 && <span aria-hidden>/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function CardGrid({
  children,
  cols = 3,
  className = "",
}: {
  children: ReactNode;
  cols?: 2 | 3 | 4;
  className?: string;
}) {
  const colsClass =
    cols === 2
      ? "sm:grid-cols-2"
      : cols === 4
        ? "sm:grid-cols-2 lg:grid-cols-4"
        : "sm:grid-cols-2 lg:grid-cols-3";
  return <div className={`grid grid-cols-1 ${colsClass} gap-6 sm:gap-8 ${className}`}>{children}</div>;
}

export function RelatedContent({
  heading,
  items,
}: {
  heading: string;
  items: { title: string; href: string }[];
}) {
  if (!items || items.length === 0) return null;
  return (
    <div className="mt-10 border-t border-border pt-6">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-4">{heading}</p>
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="inline-flex items-center rounded-full border border-border bg-white px-3 py-1.5 text-sm text-foreground/80 hover:border-brand hover:text-brand transition-colors"
            >
              {item.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Eyebrow({
  label,
  text,
  dark = false,
}: {
  label?: string;
  text: string;
  dark?: boolean;
}) {
  return (
    <div className="flex items-center gap-3 mb-5">
      {label ? (
        <span
          className={`section-label text-xs font-semibold ${
            dark ? "text-white/50" : "text-brand"
          }`}
        >
          /{label}
        </span>
      ) : null}
      <span
        className={`text-xs font-semibold uppercase tracking-[0.2em] ${
          dark ? "text-white/70" : "text-brand"
        }`}
      >
        {text}
      </span>
    </div>
  );
}

export function SectionHeading({
  children,
  dark = false,
  className = "",
}: {
  children: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <h2
      className={`font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight ${
        dark ? "text-white" : "text-foreground"
      } ${className}`}
    >
      {children}
    </h2>
  );
}

export function Tag({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${
        dark
          ? "border-white/15 text-white/80 bg-white/5"
          : "border-border text-foreground/80 bg-white"
      }`}
    >
      {children}
    </span>
  );
}

export function Card({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <div
      id={id}
      className={`rounded-2xl border border-border bg-white p-6 sm:p-8 transition-colors ${className}`}
    >
      {children}
    </div>
  );
}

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

function LinkedinIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7.5 10v6.5M7.5 7.6v.1M11 16.5V10M11 12.5c0-1.4 1-2.5 2.3-2.5 1.3 0 2.2 1 2.2 2.5v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * SocialLinks: shared across Header, Footer and Contact. Centralized here
 * (previously duplicated inline in Header.tsx) per the Phase 1 design
 * system refactor. Phase 1.1: added the missing LinkedIn icon — Phase 1
 * only wired up Facebook and YouTube here, so LinkedIn (Dan's primary
 * professional network) was only reachable as a plain-text link on the
 * Contact page, not from the Header/Footer icon row.
 */
export function SocialLinks({ className = "", dark = false }: { className?: string; dark?: boolean }) {
  const linkClass = dark
    ? "text-white/60 hover:text-white transition-colors"
    : "text-foreground/60 hover:text-brand transition-colors";
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <a
        href={SOCIAL_LINKS.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        className={linkClass}
      >
        <LinkedinIcon />
      </a>
      <a
        href={SOCIAL_LINKS.youtube}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="YouTube"
        className={linkClass}
      >
        <YoutubeIcon />
      </a>
      <a
        href={SOCIAL_LINKS.facebook}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
        className={linkClass}
      >
        <FacebookIcon />
      </a>
    </div>
  );
}

export function CompetencyCard({
  code,
  title,
  groups,
  note,
}: {
  code: string;
  title: string;
  groups: { status: Status; statusLabel: string; items: string[] }[];
  note?: string;
}) {
  return (
    <Card className="flex flex-col h-full">
      <span className="section-label text-xs font-semibold text-brand">{code}</span>
      <h3 className="font-display text-xl font-semibold mt-3">{title}</h3>
      {note && <p className="text-xs text-muted leading-relaxed mt-2">{note}</p>}
      <div className="mt-5 space-y-4">
        {groups.map((group) =>
          group.items.length === 0 ? null : (
            <div key={group.status}>
              <StatusLabel status={group.status}>{group.statusLabel}</StatusLabel>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {group.items.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </div>
            </div>
          )
        )}
      </div>
    </Card>
  );
}

export type CourseSummary = {
  slug: string;
  title: string;
  description: string;
  status: Status;
  prioritized?: boolean;
  publishedLessonCount: number;
  plannedLessonCount: number;
  /** Optional course-card illustration (an SVG vector diagram, never a
   * photo — see the Golf Techniques Academy integration report). Added
   * for that integration; every other course omits it and renders
   * exactly as before. */
  imageSrc?: string;
};

export function CourseCard({
  course,
  statusLabel,
  lessonsLabel,
  prioritizedLabel,
}: {
  course: CourseSummary;
  statusLabel: string;
  // Phase 1.2 §9: omit this (undefined) when it would just repeat the
  // status badge above word-for-word (e.g. both reading "Coming soon") —
  // only pass a value here when it says something the badge doesn't,
  // such as a truthful published-lesson count.
  lessonsLabel?: string;
  prioritizedLabel?: string;
}) {
  return (
    <Link
      href={`/academy/${course.slug}`}
      className="group flex flex-col rounded-2xl border border-border bg-white p-6 sm:p-7 transition-colors hover:border-brand h-full"
    >
      {course.imageSrc && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={course.imageSrc}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="mb-4 h-28 w-full rounded-xl object-cover"
        />
      )}
      <div className="flex items-center justify-between gap-2">
        <StatusLabel status={course.status}>{statusLabel}</StatusLabel>
        {course.prioritized && prioritizedLabel && (
          <StatusLabel status="available">{prioritizedLabel}</StatusLabel>
        )}
      </div>
      <h3 className="font-display text-lg font-semibold mt-4 group-hover:text-brand transition-colors">
        {course.title}
      </h3>
      <p className="text-sm text-foreground/75 leading-relaxed mt-2 flex-1">{course.description}</p>
      {lessonsLabel && <p className="text-xs text-muted mt-4">{lessonsLabel}</p>}
    </Link>
  );
}

export function TechLine({ tech, dark = false }: { tech: string; dark?: boolean }) {
  if (!tech) return null;
  const items = tech.split("·").map((s) => s.trim()).filter(Boolean);
  return (
    <div className="flex flex-wrap gap-2 mt-4">
      {items.map((item) => (
        <Tag key={item} dark={dark}>
          {item}
        </Tag>
      ))}
    </div>
  );
}

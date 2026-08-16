import { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-6 sm:px-8 ${className}`}>{children}</div>;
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

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-2xl border border-border bg-white p-6 sm:p-8 transition-colors ${className}`}
    >
      {children}
    </div>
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

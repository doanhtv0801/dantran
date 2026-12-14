"use client";

import { useMemo, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { PageContainer, Breadcrumb, Eyebrow, SectionHeading, CourseCard, Status } from "@/components/ui";
import type { CourseWithStats } from "@/types/academy";

const CATEGORIES = ["Finance Foundations", "System & Solution Architecture", "Financial AI"] as const;

export default function AcademyCatalogClient({ courses }: { courses: CourseWithStats[] }) {
  const { t } = useLanguage();
  const { academy } = t;
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");

  const filtered = useMemo(() => {
    return courses.filter((c) => {
      const matchesCategory = category === "all" || c.category === category;
      const matchesQuery =
        query.trim() === "" ||
        c.title.toLowerCase().includes(query.toLowerCase()) ||
        c.description.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [courses, query, category]);

  return (
    <PageContainer>
      <Breadcrumb items={[{ label: t.nav.home, href: "/" }, { label: t.nav.academy }]} />
      <Eyebrow label={academy.label} text={academy.heading} />
      <SectionHeading className="mb-3">{academy.heading}</SectionHeading>
      <p className="font-display text-lg text-brand font-semibold mb-4">{academy.slogan}</p>
      <p className="max-w-2xl text-base text-foreground/70 mb-10">{academy.intro}</p>

      <div className="flex flex-col sm:flex-row gap-3 mb-10">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={academy.searchPlaceholder}
          aria-label={academy.searchPlaceholder}
          className="w-full sm:max-w-xs rounded-xl bg-white border border-border px-4 py-2.5 text-sm text-foreground placeholder-muted focus:outline-none focus:border-brand"
        />
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setCategory("all")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors ${
              category === "all" ? "bg-brand text-white border-brand" : "border-border text-foreground/70"
            }`}
          >
            {academy.allCategoriesLabel}
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors ${
                category === cat ? "bg-brand text-white border-brand" : "border-border text-foreground/70"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((course) => (
          <CourseCard
            key={course.slug}
            course={{
              slug: course.slug,
              title: course.title,
              description: course.description,
              status: course.status as Status,
              prioritized: course.prioritized,
              publishedLessonCount: course.publishedLessonCount,
              plannedLessonCount: course.plannedTopics.length,
            }}
            statusLabel={academy.statusLabels[course.status === "archived" ? "planned" : course.status]}
            lessonsLabel={
              course.publishedLessonCount > 0
                ? academy.lessonsPublishedLabel.replace("{n}", String(course.publishedLessonCount))
                : academy.noLessonsYet
            }
            prioritizedLabel={academy.prioritizedLabel}
          />
        ))}
      </div>
    </PageContainer>
  );
}

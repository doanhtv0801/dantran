// Insights has exactly two content languages. The URL is authoritative
// on these pages, independently of the saved site-wide locale.
export type BlogRouteLocale = "en" | "vi";

export function blogRouteLocale(pathname: string): BlogRouteLocale | null {
  if (pathname === "/vi/blog" || pathname.startsWith("/vi/blog/")) return "vi";
  if (pathname === "/blog" || pathname.startsWith("/blog/")) return "en";
  return null;
}

export function blogLanguagePath(pathname: string, locale: BlogRouteLocale): string {
  const base = blogRouteLocale(pathname) === "vi" ? pathname.slice(3) : pathname;
  return locale === "vi" ? `/vi${base}` : base;
}

// Preserve exact matches while also allowing Vietnamese accent-insensitive queries.
export function normalizeBlogSearch(value: string): string {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/gu, "").replace(/đ/g, "d").trim();
}

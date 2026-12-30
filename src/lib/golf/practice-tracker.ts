/**
 * Golf Practice Tracker — client-only persistence (browser localStorage),
 * for the Golf Techniques Academy integration (see
 * DAN_TRAN_GOLF_ACADEMY_RELEASE_REPORT.md). This is the first tool on
 * this site to use localStorage: everything else (Life Planner, FP3
 * Simulator) is a pure in-memory calculator with no persistence, so
 * there's no shared "storage engine" to extend here — this module is a
 * small, self-contained one.
 *
 * Deliberately NOT used inside a Claude-authored artifact (where
 * localStorage is unsupported) — this runs on the live, deployed
 * dantran.vercel.app site in a real browser, where localStorage is a
 * normal, fully supported Web API.
 *
 * Data never leaves the visitor's own browser: there is no server-side
 * storage or account system backing this, by design (a personal practice
 * log, not a shared/coached record).
 */

export type PracticeEntry = {
  id: string;
  /** ISO date, "YYYY-MM-DD". */
  date: string;
  club: string;
  technique: string;
  ballCount: number;
  /** Meters. Optional — not every drill (e.g. putting) has a carry distance. */
  carryDistanceM?: number;
  /** Meters. */
  totalDistanceM?: number;
  /** 0–100. How often the ball ended up at the intended target. */
  targetHitRatePercent?: number;
  technicalErrors: string;
  improvementMethod: string;
  coachNotes: string;
  createdAt: string; // ISO timestamp, for stable sort when dates tie
};

export type PracticeEntryInput = Omit<PracticeEntry, "id" | "createdAt">;

const STORAGE_KEY = "dantran-golf-practice-tracker-v1";

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function generateId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `entry-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

/** Reads every saved entry, oldest first. Returns [] in any non-browser
 * context (SSR) or if localStorage is empty/corrupted — never throws. */
export function loadEntries(): PracticeEntry[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((e): e is PracticeEntry => e && typeof e === "object" && typeof e.id === "string")
      .sort((a, b) => a.date.localeCompare(b.date) || a.createdAt.localeCompare(b.createdAt));
  } catch {
    return [];
  }
}

function persist(entries: PracticeEntry[]): void {
  if (!isBrowser()) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

export function addEntry(input: PracticeEntryInput): PracticeEntry[] {
  const entries = loadEntries();
  const entry: PracticeEntry = {
    ...input,
    id: generateId(),
    createdAt: new Date().toISOString(),
  };
  const next = [...entries, entry].sort(
    (a, b) => a.date.localeCompare(b.date) || a.createdAt.localeCompare(b.createdAt)
  );
  persist(next);
  return next;
}

export function deleteEntry(id: string): PracticeEntry[] {
  const next = loadEntries().filter((e) => e.id !== id);
  persist(next);
  return next;
}

export function clearAllEntries(): PracticeEntry[] {
  persist([]);
  return [];
}

/** Simple summary stats across every saved entry — honest "N/A" (undefined)
 * for an average when there's no entry with that field set, never a
 * fabricated zero. */
export function summarize(entries: PracticeEntry[]): {
  sessionCount: number;
  totalBalls: number;
  avgTargetHitRate?: number;
  avgCarryDistanceM?: number;
} {
  const sessionCount = entries.length;
  const totalBalls = entries.reduce((sum, e) => sum + (e.ballCount || 0), 0);
  const hitRates = entries
    .map((e) => e.targetHitRatePercent)
    .filter((v): v is number => typeof v === "number");
  const carries = entries
    .map((e) => e.carryDistanceM)
    .filter((v): v is number => typeof v === "number");
  return {
    sessionCount,
    totalBalls,
    avgTargetHitRate:
      hitRates.length > 0 ? Math.round((hitRates.reduce((a, b) => a + b, 0) / hitRates.length) * 10) / 10 : undefined,
    avgCarryDistanceM:
      carries.length > 0 ? Math.round((carries.reduce((a, b) => a + b, 0) / carries.length) * 10) / 10 : undefined,
  };
}

/** Chronological {date, targetHitRatePercent} series for the progress
 * chart — only points where a hit rate was actually recorded, never
 * interpolated or fabricated. */
export function hitRateSeries(entries: PracticeEntry[]): { date: string; value: number }[] {
  return entries
    .filter((e): e is PracticeEntry & { targetHitRatePercent: number } => typeof e.targetHitRatePercent === "number")
    .map((e) => ({ date: e.date, value: e.targetHitRatePercent }));
}

const CSV_HEADERS = [
  "date",
  "club",
  "technique",
  "ballCount",
  "carryDistanceM",
  "totalDistanceM",
  "targetHitRatePercent",
  "technicalErrors",
  "improvementMethod",
  "coachNotes",
] as const;

function csvEscape(value: string | number | undefined): string {
  const s = value === undefined ? "" : String(value);
  if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

export function toCsv(entries: PracticeEntry[]): string {
  const rows = entries.map((e) =>
    CSV_HEADERS.map((h) => csvEscape(e[h as keyof PracticeEntry] as string | number | undefined)).join(",")
  );
  return [CSV_HEADERS.join(","), ...rows].join("\n");
}

/** Triggers a browser file download of the CSV export. No-op outside the
 * browser (SSR) — guarded the same way as every other localStorage call
 * in this module. */
export function downloadCsv(entries: PracticeEntry[], filename = "golf-practice-log.csv"): void {
  if (!isBrowser()) return;
  const csv = toCsv(entries);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

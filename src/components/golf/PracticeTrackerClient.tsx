"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { PageContainer, Breadcrumb, Eyebrow, SectionHeading } from "@/components/ui";
import {
  type PracticeEntry,
  loadEntries,
  addEntry,
  deleteEntry,
  clearAllEntries,
  summarize,
  hitRateSeries,
  downloadCsv,
} from "@/lib/golf/practice-tracker";

const copy = {
  en: {
    breadcrumb: "Practice Tracker",
    eyebrow: "Golf Techniques Academy",
    heading: "Golf Practice Tracker",
    intro:
      "Log every range or indoor-golf session — club, technique, ball count, distances, hit rate, errors, and what you're working on. Everything below is saved only in this browser (localStorage): nothing is sent to any server, and clearing your browser data clears this log too.",
    formHeading: "Log a session",
    dateLabel: "Date",
    clubLabel: "Club type",
    clubPlaceholder: "e.g. Driver, 7-Iron, Pitching Wedge, Putter",
    techniqueLabel: "Technique practiced",
    techniquePlaceholder: "e.g. Backswing tempo, Chipping setup, Lag putting",
    ballCountLabel: "Balls hit",
    carryLabel: "Carry distance (m, optional)",
    totalLabel: "Total distance (m, optional)",
    hitRateLabel: "Target hit rate % (optional)",
    errorsLabel: "Technical errors noticed",
    errorsPlaceholder: "e.g. Ball flight drifting right, Fat contact",
    improvementLabel: "Improvement method tried",
    improvementPlaceholder: "e.g. Slowed takeaway, Ball-first drill",
    notesLabel: "Coach notes (optional)",
    notesPlaceholder: "Anything a coach pointed out, or a note to yourself",
    saveAction: "Save session",
    historyHeading: "Practice history",
    emptyHistory: "No sessions logged yet — your first one will appear here.",
    sessionsLabel: "Sessions",
    ballsLabel: "Total balls",
    avgHitRateLabel: "Avg. hit rate",
    avgCarryLabel: "Avg. carry (m)",
    notAvailable: "N/A",
    chartHeading: "Target hit rate over time",
    chartEmpty: "Log a hit-rate value in at least one session to see a trend here.",
    exportAction: "Export CSV",
    clearAction: "Clear all sessions",
    clearConfirm: "Delete every saved practice session? This can't be undone.",
    deleteAction: "Delete",
    backToCourse: "← Back to Golf Techniques Academy",
    privacyNote: "Stored only on this device, in this browser.",
  },
  vi: {
    breadcrumb: "Practice Tracker",
    eyebrow: "Kỹ thuật chơi Golf",
    heading: "Golf Practice Tracker",
    intro:
      "Ghi lại mỗi buổi tập tại sân tập hoặc indoor golf — loại gậy, kỹ thuật đang luyện, số lần đánh bóng, carry/total distance, tỷ lệ trúng mục tiêu, lỗi gặp phải và cách bạn đang cải thiện. Toàn bộ dữ liệu bên dưới chỉ được lưu trên trình duyệt này (localStorage) — không gửi lên bất kỳ máy chủ nào, và việc xóa dữ liệu trình duyệt cũng sẽ xóa luôn nhật ký này.",
    formHeading: "Ghi buổi tập mới",
    dateLabel: "Ngày tập",
    clubLabel: "Loại gậy",
    clubPlaceholder: "VD: Driver, Gậy sắt số 7, Pitching Wedge, Putter",
    techniqueLabel: "Kỹ thuật đang luyện",
    techniquePlaceholder: "VD: Nhịp điệu backswing, Setup chip, Lag putting",
    ballCountLabel: "Số lần đánh bóng",
    carryLabel: "Carry distance (m, không bắt buộc)",
    totalLabel: "Total distance (m, không bắt buộc)",
    hitRateLabel: "Tỷ lệ trúng mục tiêu % (không bắt buộc)",
    errorsLabel: "Lỗi kỹ thuật nhận thấy",
    errorsPlaceholder: "VD: Bóng bay lệch phải, Đánh fat",
    improvementLabel: "Phương pháp cải thiện đã thử",
    improvementPlaceholder: "VD: Làm chậm takeaway, Bài tập ball-first contact",
    notesLabel: "Ghi chú của huấn luyện viên (không bắt buộc)",
    notesPlaceholder: "Điều huấn luyện viên chỉ ra, hoặc ghi chú cho chính mình",
    saveAction: "Lưu buổi tập",
    historyHeading: "Lịch sử luyện tập",
    emptyHistory: "Chưa có buổi tập nào được ghi — buổi đầu tiên sẽ hiện ở đây.",
    sessionsLabel: "Số buổi tập",
    ballsLabel: "Tổng số bóng",
    avgHitRateLabel: "Tỷ lệ trúng TB",
    avgCarryLabel: "Carry TB (m)",
    notAvailable: "Chưa có dữ liệu",
    chartHeading: "Tỷ lệ trúng mục tiêu theo thời gian",
    chartEmpty: "Ghi tỷ lệ trúng mục tiêu ở ít nhất một buổi tập để xem biểu đồ xu hướng tại đây.",
    exportAction: "Xuất CSV",
    clearAction: "Xóa toàn bộ lịch sử",
    clearConfirm: "Xóa toàn bộ buổi tập đã lưu? Hành động này không thể hoàn tác.",
    deleteAction: "Xóa",
    backToCourse: "← Quay lại Kỹ thuật chơi Golf",
    privacyNote: "Chỉ lưu trên thiết bị này, trong trình duyệt này.",
  },
  ja: {
    breadcrumb: "Practice Tracker",
    eyebrow: "ゴルフ技術講座",
    heading: "Golf Practice Tracker",
    intro:
      "練習場やインドアゴルフでの各セッションを記録します——クラブ種類、練習中の技術、打球数、キャリー/トータル距離、目標的中率、気づいたエラー、試した改善方法。以下のデータはすべてこのブラウザ内（localStorage）にのみ保存され、サーバーには送信されません。ブラウザのデータを消去すると、この記録も消去されます。",
    formHeading: "新しいセッションを記録",
    dateLabel: "日付",
    clubLabel: "クラブ種類",
    clubPlaceholder: "例：ドライバー、7番アイアン、ピッチングウェッジ、パター",
    techniqueLabel: "練習中の技術",
    techniquePlaceholder: "例：バックスイングのテンポ、チップのセットアップ、ラグパッティング",
    ballCountLabel: "打球数",
    carryLabel: "キャリー距離（m、任意）",
    totalLabel: "トータル距離（m、任意）",
    hitRateLabel: "目標的中率 %（任意）",
    errorsLabel: "気づいた技術的エラー",
    errorsPlaceholder: "例：球が右に曲がる、ダフる",
    improvementLabel: "試した改善方法",
    improvementPlaceholder: "例：テイクバックを遅くする、ボールファーストコンタクトのドリル",
    notesLabel: "コーチのメモ（任意）",
    notesPlaceholder: "コーチからの指摘、または自分用のメモ",
    saveAction: "セッションを保存",
    historyHeading: "練習履歴",
    emptyHistory: "まだ記録がありません——最初のセッションがここに表示されます。",
    sessionsLabel: "セッション数",
    ballsLabel: "総打球数",
    avgHitRateLabel: "平均的中率",
    avgCarryLabel: "平均キャリー (m)",
    notAvailable: "データなし",
    chartHeading: "目標的中率の推移",
    chartEmpty: "少なくとも1セッションで的中率を記録すると、ここに推移が表示されます。",
    exportAction: "CSVをエクスポート",
    clearAction: "すべての記録を削除",
    clearConfirm: "保存されているすべての練習セッションを削除しますか？元に戻せません。",
    deleteAction: "削除",
    backToCourse: "← ゴルフ技術講座に戻る",
    privacyNote: "この端末・このブラウザにのみ保存されます。",
  },
  zh: {
    breadcrumb: "Practice Tracker",
    eyebrow: "高尔夫技术课程",
    heading: "Golf Practice Tracker",
    intro:
      "记录每次练习场或室内高尔夫训练——球杆类型、练习的技术、击球次数、距离、目标命中率、发现的错误以及尝试的改进方法。以下所有数据仅保存在此浏览器中（localStorage），不会发送到任何服务器；清除浏览器数据也会清除此记录。",
    formHeading: "记录新的训练",
    dateLabel: "日期",
    clubLabel: "球杆类型",
    clubPlaceholder: "例如：一号木、7号铁杆、劈起杆、推杆",
    techniqueLabel: "练习的技术",
    techniquePlaceholder: "例如：上杆节奏、切杆站位、长推杆",
    ballCountLabel: "击球次数",
    carryLabel: "落点距离 (米，可选)",
    totalLabel: "总距离 (米，可选)",
    hitRateLabel: "目标命中率 % (可选)",
    errorsLabel: "发现的技术错误",
    errorsPlaceholder: "例如：球向右偏、击球过厚",
    improvementLabel: "尝试的改进方法",
    improvementPlaceholder: "例如：放慢起杆、先触球练习",
    notesLabel: "教练备注 (可选)",
    notesPlaceholder: "教练指出的问题，或给自己的备注",
    saveAction: "保存训练记录",
    historyHeading: "训练历史",
    emptyHistory: "还没有训练记录——第一条记录将显示在这里。",
    sessionsLabel: "训练次数",
    ballsLabel: "总击球数",
    avgHitRateLabel: "平均命中率",
    avgCarryLabel: "平均落点距离 (米)",
    notAvailable: "暂无数据",
    chartHeading: "目标命中率变化趋势",
    chartEmpty: "至少在一次训练中记录命中率后，这里将显示趋势图。",
    exportAction: "导出 CSV",
    clearAction: "清除所有记录",
    clearConfirm: "确定删除所有已保存的训练记录吗？此操作无法撤销。",
    deleteAction: "删除",
    backToCourse: "← 返回高尔夫技术课程",
    privacyNote: "仅保存在此设备、此浏览器中。",
  },
};

const CLUB_SUGGESTIONS = ["Driver", "3-Wood", "Hybrid", "4-Iron", "5-Iron", "6-Iron", "7-Iron", "8-Iron", "9-Iron", "Pitching Wedge", "Sand Wedge", "Lob Wedge", "Putter"];
const TECHNIQUE_SUGGESTIONS = ["Grip", "Stance", "Alignment", "Ball position", "Backswing", "Downswing", "Impact position", "Follow-through", "Chipping", "Pitching", "Bunker shot", "Putting stroke", "Green reading"];

function emptyFormState() {
  return {
    date: new Date().toISOString().slice(0, 10),
    club: "",
    technique: "",
    ballCount: "",
    carryDistanceM: "",
    totalDistanceM: "",
    targetHitRatePercent: "",
    technicalErrors: "",
    improvementMethod: "",
    coachNotes: "",
  };
}

function HitRateChart({ series, label, emptyLabel }: { series: { date: string; value: number }[]; label: string; emptyLabel: string }) {
  if (series.length === 0) {
    return <p className="text-sm text-muted">{emptyLabel}</p>;
  }
  const width = 600;
  const height = 160;
  const padding = 24;
  const xs = series.map((_, i) => i);
  const maxX = Math.max(1, xs.length - 1);
  const x = (i: number) => padding + (i / maxX) * (width - padding * 2);
  const y = (v: number) => height - padding - (Math.min(100, Math.max(0, v)) / 100) * (height - padding * 2);
  const path = series.map((p, i) => `${i === 0 ? "M" : "L"} ${x(i).toFixed(1)} ${y(p.value).toFixed(1)}`).join(" ");
  return (
    <svg className="w-full h-auto overflow-visible" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label}>
      <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#1c2b3f" strokeWidth={1} />
      <path d={path} fill="none" stroke="#14b8a6" strokeWidth={2} />
      {series.map((p, i) => (
        <circle key={`${p.date}-${i}`} cx={x(i)} cy={y(p.value)} r={3} fill="#0f766e" />
      ))}
    </svg>
  );
}

export default function PracticeTrackerClient() {
  const { t, locale } = useLanguage();
  const c = copy[locale];
  // This component is only ever rendered on the client (see the
  // next/dynamic({ ssr: false }) wrapper in
  // src/app/academy/golf-techniques/practice-tracker/page.tsx), so
  // reading localStorage directly in the lazy initializer here is safe —
  // there is no server-rendered version of this component to mismatch
  // against.
  const [entries, setEntries] = useState<PracticeEntry[]>(() => loadEntries());
  const [form, setForm] = useState(emptyFormState());

  const stats = useMemo(() => summarize(entries), [entries]);
  const series = useMemo(() => hitRateSeries(entries), [entries]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.club.trim() || !form.technique.trim() || !form.ballCount) return;
    const next = addEntry({
      date: form.date,
      club: form.club.trim(),
      technique: form.technique.trim(),
      ballCount: Number(form.ballCount) || 0,
      carryDistanceM: form.carryDistanceM ? Number(form.carryDistanceM) : undefined,
      totalDistanceM: form.totalDistanceM ? Number(form.totalDistanceM) : undefined,
      targetHitRatePercent: form.targetHitRatePercent ? Number(form.targetHitRatePercent) : undefined,
      technicalErrors: form.technicalErrors.trim(),
      improvementMethod: form.improvementMethod.trim(),
      coachNotes: form.coachNotes.trim(),
    });
    setEntries(next);
    setForm(emptyFormState());
  }

  function handleDelete(id: string) {
    setEntries(deleteEntry(id));
  }

  function handleClear() {
    if (window.confirm(c.clearConfirm)) {
      setEntries(clearAllEntries());
    }
  }

  const inputClass =
    "w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-foreground placeholder-muted focus:outline-none focus:border-brand";
  const labelClass = "block text-xs font-semibold text-muted mb-1";

  return (
    <PageContainer>
      <Breadcrumb
        items={[
          { label: t.nav.home, href: "/" },
          { label: t.nav.academy, href: "/academy" },
          { label: c.eyebrow, href: "/academy/golf-techniques" },
          { label: c.breadcrumb },
        ]}
      />
      <Eyebrow label={c.eyebrow} text={c.heading} />
      <SectionHeading className="mb-4">{c.heading}</SectionHeading>
      <p className="max-w-2xl text-sm text-foreground/70 mb-10">{c.intro}</p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
        <div className="rounded-xl border border-border bg-surface p-4">
          <p className="text-xs text-muted mb-1">{c.sessionsLabel}</p>
          <p className="font-display text-xl font-semibold">{stats.sessionCount}</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-4">
          <p className="text-xs text-muted mb-1">{c.ballsLabel}</p>
          <p className="font-display text-xl font-semibold">{stats.totalBalls}</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-4">
          <p className="text-xs text-muted mb-1">{c.avgHitRateLabel}</p>
          <p className="font-display text-xl font-semibold">
            {stats.avgTargetHitRate !== undefined ? `${stats.avgTargetHitRate}%` : c.notAvailable}
          </p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-4">
          <p className="text-xs text-muted mb-1">{c.avgCarryLabel}</p>
          <p className="font-display text-xl font-semibold">
            {stats.avgCarryDistanceM !== undefined ? stats.avgCarryDistanceM : c.notAvailable}
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-white p-6 mb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-4">{c.chartHeading}</p>
        <HitRateChart series={series} label={c.chartHeading} emptyLabel={c.chartEmpty} />
      </div>

      <div className="rounded-2xl border border-border bg-surface p-6 mb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-5">{c.formHeading}</p>
        <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>{c.dateLabel}</label>
            <input
              type="date"
              required
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>{c.clubLabel}</label>
            <input
              list="golf-club-suggestions"
              required
              placeholder={c.clubPlaceholder}
              value={form.club}
              onChange={(e) => setForm({ ...form, club: e.target.value })}
              className={inputClass}
            />
            <datalist id="golf-club-suggestions">
              {CLUB_SUGGESTIONS.map((s) => (
                <option key={s} value={s} />
              ))}
            </datalist>
          </div>
          <div>
            <label className={labelClass}>{c.techniqueLabel}</label>
            <input
              list="golf-technique-suggestions"
              required
              placeholder={c.techniquePlaceholder}
              value={form.technique}
              onChange={(e) => setForm({ ...form, technique: e.target.value })}
              className={inputClass}
            />
            <datalist id="golf-technique-suggestions">
              {TECHNIQUE_SUGGESTIONS.map((s) => (
                <option key={s} value={s} />
              ))}
            </datalist>
          </div>
          <div>
            <label className={labelClass}>{c.ballCountLabel}</label>
            <input
              type="number"
              min={0}
              required
              value={form.ballCount}
              onChange={(e) => setForm({ ...form, ballCount: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>{c.carryLabel}</label>
            <input
              type="number"
              min={0}
              value={form.carryDistanceM}
              onChange={(e) => setForm({ ...form, carryDistanceM: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>{c.totalLabel}</label>
            <input
              type="number"
              min={0}
              value={form.totalDistanceM}
              onChange={(e) => setForm({ ...form, totalDistanceM: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>{c.hitRateLabel}</label>
            <input
              type="number"
              min={0}
              max={100}
              value={form.targetHitRatePercent}
              onChange={(e) => setForm({ ...form, targetHitRatePercent: e.target.value })}
              className={inputClass}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass}>{c.errorsLabel}</label>
            <textarea
              placeholder={c.errorsPlaceholder}
              value={form.technicalErrors}
              onChange={(e) => setForm({ ...form, technicalErrors: e.target.value })}
              className={inputClass}
              rows={2}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass}>{c.improvementLabel}</label>
            <textarea
              placeholder={c.improvementPlaceholder}
              value={form.improvementMethod}
              onChange={(e) => setForm({ ...form, improvementMethod: e.target.value })}
              className={inputClass}
              rows={2}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass}>{c.notesLabel}</label>
            <textarea
              placeholder={c.notesPlaceholder}
              value={form.coachNotes}
              onChange={(e) => setForm({ ...form, coachNotes: e.target.value })}
              className={inputClass}
              rows={2}
            />
          </div>
          <div className="sm:col-span-2">
            <button
              type="submit"
              className="rounded-xl bg-brand hover:bg-teal-700 px-5 py-2.5 font-semibold text-sm text-white"
            >
              {c.saveAction}
            </button>
          </div>
        </form>
      </div>

      <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">{c.historyHeading}</p>
        {entries.length > 0 && (
          <div className="flex gap-2">
            <button
              onClick={() => downloadCsv(entries)}
              className="rounded-full border border-border px-3.5 py-1.5 text-xs font-semibold text-foreground/70 hover:border-brand hover:text-brand transition-colors"
            >
              {c.exportAction}
            </button>
            <button
              onClick={handleClear}
              className="rounded-full border border-border px-3.5 py-1.5 text-xs font-semibold text-foreground/70 hover:border-red-500 hover:text-red-500 transition-colors"
            >
              {c.clearAction}
            </button>
          </div>
        )}
      </div>

      {entries.length === 0 && (
        <div className="rounded-2xl border border-dashed border-border bg-surface p-8">
          <p className="text-sm font-semibold text-muted">{c.emptyHistory}</p>
        </div>
      )}

      {entries.length > 0 && (
        <div className="overflow-x-auto rounded-2xl border border-border">
          <table className="w-full text-sm">
            <thead className="bg-surface text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="p-3 text-left">{c.dateLabel}</th>
                <th className="p-3 text-left">{c.clubLabel}</th>
                <th className="p-3 text-left">{c.techniqueLabel}</th>
                <th className="p-3 text-left">{c.ballCountLabel}</th>
                <th className="p-3 text-left">{c.hitRateLabel}</th>
                <th className="p-3 text-left" />
              </tr>
            </thead>
            <tbody>
              {[...entries].reverse().map((e) => (
                <tr key={e.id} className="border-t border-border">
                  <td className="p-3 whitespace-nowrap">{e.date}</td>
                  <td className="p-3">{e.club}</td>
                  <td className="p-3">{e.technique}</td>
                  <td className="p-3">{e.ballCount}</td>
                  <td className="p-3">{e.targetHitRatePercent !== undefined ? `${e.targetHitRatePercent}%` : "—"}</td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => handleDelete(e.id)}
                      className="text-xs font-semibold text-foreground/50 hover:text-red-500"
                    >
                      {c.deleteAction}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="text-xs text-muted mt-4">{c.privacyNote}</p>

      <Link
        href="/academy/golf-techniques"
        className="mt-10 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:gap-2.5 transition-all"
      >
        {c.backToCourse}
      </Link>
    </PageContainer>
  );
}

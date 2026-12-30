"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

// Self-contained bilingual copy object — same lightweight pattern as
// FP3Entry.tsx (src/components/fp3/FP3Entry.tsx), used instead of the
// global Content dictionary for this course-specific teaser card.
const copy = {
  en: {
    label: "Practice tools · Golf Techniques Academy",
    heading: "Track your practice, see your roadmap",
    desc: "Log every range session in the Practice Tracker and follow the 5-level Golf Coaching Roadmap — both free, both stay on your own device.",
    trackerAction: "Open Practice Tracker",
    roadmapAction: "View Coaching Roadmap",
  },
  vi: {
    label: "Công cụ luyện tập · Kỹ thuật chơi Golf",
    heading: "Theo dõi luyện tập, xem lộ trình phát triển",
    desc: "Ghi lại mỗi buổi tập ở sân tập bằng Golf Practice Tracker và theo dõi Lộ trình phát triển Coaching 5 cấp độ — cả hai đều miễn phí và dữ liệu chỉ lưu trên thiết bị của bạn.",
    trackerAction: "Mở Practice Tracker",
    roadmapAction: "Xem Coaching Roadmap",
  },
  ja: {
    label: "練習ツール · ゴルフ技術講座",
    heading: "練習を記録し、ロードマップを確認する",
    desc: "練習場でのセッションをPractice Trackerに記録し、5段階のGolf Coaching Roadmapを確認できます。どちらも無料で、データはお使いの端末にのみ保存されます。",
    trackerAction: "Practice Trackerを開く",
    roadmapAction: "Coaching Roadmapを見る",
  },
  zh: {
    label: "练习工具 · 高尔夫技术课程",
    heading: "记录练习，查看成长路线图",
    desc: "在 Practice Tracker 中记录每次练习场训练，并查看 5 个等级的 Golf Coaching Roadmap —— 两者均免费，数据仅保存在您自己的设备上。",
    trackerAction: "打开 Practice Tracker",
    roadmapAction: "查看 Coaching Roadmap",
  },
};

export default function GolfEntry() {
  const { locale } = useLanguage();
  const c = copy[locale];
  return (
    <section
      aria-labelledby="golf-entry-title"
      className="rounded-2xl bg-navy text-white p-6 sm:p-8 mb-12 grid gap-6 sm:grid-cols-[1fr_auto_auto] sm:items-center"
    >
      <div>
        <p className="text-sm text-teal-vivid mb-2">{c.label}</p>
        <h2 id="golf-entry-title" className="font-display text-2xl font-semibold">
          {c.heading}
        </h2>
        <p className="text-slate-300 mt-2 max-w-2xl">{c.desc}</p>
      </div>
      <Link
        href="/academy/golf-techniques/practice-tracker"
        className="rounded-xl bg-brand hover:bg-teal-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white px-5 py-3 font-semibold text-sm text-center"
      >
        {c.trackerAction} →
      </Link>
      <Link
        href="/academy/golf-techniques/coaching-roadmap"
        className="rounded-xl border border-white/30 hover:border-white px-5 py-3 font-semibold text-sm text-center"
      >
        {c.roadmapAction} →
      </Link>
    </section>
  );
}

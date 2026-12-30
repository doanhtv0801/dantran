"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { PageContainer, Breadcrumb, Eyebrow, SectionHeading, StatusLabel } from "@/components/ui";

type Level = {
  level: number;
  title: { en: string; vi: string; ja: string; zh: string };
  description: { en: string; vi: string; ja: string; zh: string };
  /** Real, published lesson slugs under /academy/golf-techniques this
   * level draws on — never a fabricated/placeholder link. */
  lessons: { slug: string; title: string }[];
};

const LEVELS: Level[] = [
  {
    level: 1,
    title: {
      en: "Level 1 — Beginner Golfer",
      vi: "Cấp độ 1 — Beginner Golfer",
      ja: "レベル1 — ビギナーゴルファー",
      zh: "等级 1 — 初学者",
    },
    description: {
      en: "Grip, stance, alignment, ball position, and the four swing phases — the fundamentals every later level builds on.",
      vi: "Grip, stance, alignment, ball position và 4 giai đoạn của swing — nền tảng mà mọi cấp độ sau đều xây dựng dựa trên đó.",
      ja: "グリップ、スタンス、アライメント、ボールポジション、そしてスイングの4つの局面——以降のすべてのレベルの土台となる基礎。",
      zh: "握杆、站姿、对齐、球位，以及挥杆的四个阶段 —— 后续所有等级的基础。",
    },
    lessons: [
      { slug: "grip", title: "Grip" },
      { slug: "stance", title: "Stance" },
      { slug: "alignment", title: "Alignment" },
      { slug: "ball-position", title: "Ball Position" },
      { slug: "backswing", title: "Backswing" },
      { slug: "downswing", title: "Downswing" },
      { slug: "impact-position", title: "Impact Position" },
      { slug: "follow-through", title: "Follow-through" },
    ],
  },
  {
    level: 2,
    title: {
      en: "Level 2 — Intermediate Golfer",
      vi: "Cấp độ 2 — Intermediate Golfer",
      ja: "レベル2 — 中級ゴルファー",
      zh: "等级 2 — 中级",
    },
    description: {
      en: "Long game (driver through irons) and short game (chipping through wedge control) — turning full-swing fundamentals into scoring shots.",
      vi: "Long game (driver đến iron) và short game (chipping đến kiểm soát khoảng cách wedge) — chuyển nền tảng full swing thành những cú đánh ghi điểm thực tế.",
      ja: "ロングゲーム（ドライバーからアイアン）とショートゲーム（チップから距離感コントロール）——フルスイングの基礎をスコアに結びつけるショットへ。",
      zh: "长杆球（一号木到铁杆）与短杆球（切杆到挖起杆距离控制）—— 将全挥杆基础转化为实际得分的击球。",
    },
    lessons: [{ slug: "driver-technique", title: "Driver Technique" }, { slug: "chipping-fundamentals", title: "Chipping Fundamentals" }],
  },
  {
    level: 3,
    title: {
      en: "Level 3 — Advanced Golfer",
      vi: "Cấp độ 3 — Advanced Golfer",
      ja: "レベル3 — アドバンストゴルファー",
      zh: "等级 3 — 高级",
    },
    description: {
      en: "Putting (setup through distance control) and correcting the two most common full-swing misses, slice and hook.",
      vi: "Putting (setup đến kiểm soát khoảng cách) và sửa hai lỗi full swing phổ biến nhất: slice và hook.",
      ja: "パッティング（セットアップから距離感コントロール）、そして最も多い2つのフルスイングのミス（スライスとフック）の修正。",
      zh: "推杆（站位到距离控制），以及纠正两种最常见的全挥杆失误：右曲球与左曲球。",
    },
    lessons: [{ slug: "putting-setup", title: "Putting Setup" }, { slug: "fixing-the-slice", title: "Fixing the Slice" }],
  },
  {
    level: 4,
    title: {
      en: "Level 4 — Golf Technique Analysis",
      vi: "Cấp độ 4 — Golf Technique Analysis",
      ja: "レベル4 — ゴルフテクニック分析",
      zh: "等级 4 — 技术分析",
    },
    description: {
      en: "Reading your own ball flight and swing on video, and translating that analysis into on-course shot strategy and club selection.",
      vi: "Đọc hiểu ball flight và swing của chính mình qua video, rồi chuyển phân tích đó thành chiến lược đánh bóng và chọn gậy thực tế trên sân.",
      ja: "動画でのボールフライトとスイングの分析、そしてその分析をコース上のショット戦略とクラブ選択に落とし込む。",
      zh: "通过影像解读自己的球路和挥杆，并将分析转化为实际球场上的击球策略与球杆选择。",
    },
    lessons: [{ slug: "shot-strategy-fundamentals", title: "Shot Strategy Fundamentals" }],
  },
  {
    level: 5,
    title: {
      en: "Level 5 — Golf Coaching Fundamentals",
      vi: "Cấp độ 5 — Golf Coaching Fundamentals",
      ja: "レベル5 — ゴルフコーチング基礎",
      zh: "等级 5 — 教练基础",
    },
    description: {
      en: "Assessing a player's current level, diagnosing error causes, and planning practice — the foundation this long-term roadmap is building toward.",
      vi: "Đánh giá trình độ người chơi, chẩn đoán nguyên nhân lỗi và lập kế hoạch luyện tập — nền tảng mà lộ trình dài hạn này đang hướng tới.",
      ja: "プレーヤーの現在のレベルを評価し、エラーの原因を診断し、練習計画を立てる——この長期ロードマップが目指す土台。",
      zh: "评估球员当前水平、诊断错误成因并制定训练计划 —— 这条长期路线图的最终目标。",
    },
    lessons: [{ slug: "player-assessment-fundamentals", title: "Player Assessment Fundamentals" }],
  },
];

const copy = {
  en: {
    breadcrumb: "Coaching Roadmap",
    eyebrow: "Golf Techniques Academy",
    heading: "Golf Coaching Roadmap",
    intro:
      "A long-term learning and professional-development roadmap — 5 levels from beginner fundamentals to golf coaching basics. This roadmap tracks a skill-development path, not a credential.",
    disclaimer:
      "Disclaimer: completing this roadmap's content does not make anyone a certified golf coach. It documents a personal, long-term learning path toward golf coaching fundamentals — nothing here claims a PGA, R&A, or other official coaching certification. Always learn and practice alongside a qualified coach where one is available, and prioritize safety over any drill in this roadmap.",
    availableLabel: "Lessons available",
    comingSoonLabel: "Coming soon",
    viewLessonLabel: "View lesson",
    backToCourse: "← Back to Golf Techniques Academy",
  },
  vi: {
    breadcrumb: "Coaching Roadmap",
    eyebrow: "Kỹ thuật chơi Golf",
    heading: "Golf Coaching Roadmap",
    intro:
      "Lộ trình học tập và phát triển chuyên môn dài hạn — 5 cấp độ từ nền tảng cho người mới bắt đầu đến nền tảng coaching. Lộ trình này theo dõi một con đường phát triển kỹ năng, không phải một chứng chỉ.",
    disclaimer:
      "Lưu ý quan trọng: hoàn thành nội dung trong lộ trình này không có nghĩa là trở thành huấn luyện viên golf được cấp chứng chỉ. Đây là một lộ trình học tập và phát triển chuyên môn cá nhân, dài hạn hướng tới nền tảng coaching — không có nội dung nào ở đây tuyên bố đạt chứng chỉ coaching chính thức từ PGA, R&A hay tổ chức nào khác. Luôn học và luyện tập cùng huấn luyện viên có chuyên môn khi có điều kiện, và luôn ưu tiên an toàn hơn bất kỳ bài tập nào trong lộ trình này.",
    availableLabel: "Đã có bài học",
    comingSoonLabel: "Sắp ra mắt",
    viewLessonLabel: "Xem bài học",
    backToCourse: "← Quay lại Kỹ thuật chơi Golf",
  },
  ja: {
    breadcrumb: "Coaching Roadmap",
    eyebrow: "ゴルフ技術講座",
    heading: "Golf Coaching Roadmap",
    intro:
      "長期的な学習・専門能力開発のロードマップ——初心者の基礎からゴルフコーチングの基礎までの5段階。このロードマップはスキル開発の道筋を示すものであり、資格ではありません。",
    disclaimer:
      "重要な注意：このロードマップの内容を完了しても、認定ゴルフコーチになるわけではありません。これはゴルフコーチングの基礎に向けた個人的・長期的な学習パスを記録するものであり、PGA・R&Aその他いかなる公式コーチング資格の取得も主張するものではありません。可能な場合は必ず資格を持つコーチと一緒に学び、練習してください。また、このロードマップのいかなる練習よりも安全を優先してください。",
    availableLabel: "レッスンあり",
    comingSoonLabel: "準備中",
    viewLessonLabel: "レッスンを見る",
    backToCourse: "← ゴルフ技術講座に戻る",
  },
  zh: {
    breadcrumb: "Coaching Roadmap",
    eyebrow: "高尔夫技术课程",
    heading: "Golf Coaching Roadmap",
    intro:
      "一条长期学习与专业发展路线图 —— 从初学者基础到高尔夫教练基础共 5 个等级。此路线图记录的是技能发展路径，而非认证资格。",
    disclaimer:
      "重要声明：完成本路线图的内容并不代表成为认证高尔夫教练。这里记录的是个人的、长期的学习路径，面向高尔夫教练基础 —— 本页面不声明获得 PGA、R&A 或其他任何官方教练认证。在条件允许的情况下，请务必与具备资质的教练一同学习和练习，并始终将安全置于本路线图任何训练之上。",
    availableLabel: "已有课程",
    comingSoonLabel: "即将推出",
    viewLessonLabel: "查看课程",
    backToCourse: "← 返回高尔夫技术课程",
  },
};

export default function CoachingRoadmapClient() {
  const { t, locale } = useLanguage();
  const c = copy[locale];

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
      <p className="max-w-2xl text-sm text-foreground/70 mb-6">{c.intro}</p>

      <div className="rounded-2xl border border-dashed border-border bg-surface p-5 mb-10 text-sm text-foreground/75">
        {c.disclaimer}
      </div>

      <div className="space-y-5">
        {LEVELS.map((level) => {
          const hasLessons = level.lessons.length > 0;
          return (
            <div key={level.level} className="rounded-2xl border border-border bg-white p-6">
              <div className="flex items-center justify-between gap-3 mb-2 flex-wrap">
                <h3 className="font-display text-lg font-semibold">{level.title[locale]}</h3>
                <StatusLabel status={hasLessons ? "published" : "planned"}>
                  {hasLessons ? c.availableLabel : c.comingSoonLabel}
                </StatusLabel>
              </div>
              <p className="text-sm text-foreground/70 mb-4">{level.description[locale]}</p>
              {hasLessons && (
                <div className="flex flex-wrap gap-2">
                  {level.lessons.map((l) => (
                    <Link
                      key={l.slug}
                      href={`/academy/golf-techniques/${l.slug}`}
                      className="inline-flex items-center rounded-full border border-border px-3.5 py-1.5 text-xs font-semibold text-foreground/70 hover:border-brand hover:text-brand transition-colors"
                    >
                      {l.title} →
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <Link
        href="/academy/golf-techniques"
        className="mt-10 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:gap-2.5 transition-all"
      >
        {c.backToCourse}
      </Link>
    </PageContainer>
  );
}

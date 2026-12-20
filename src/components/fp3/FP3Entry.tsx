"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { FP3_PATH, MODULES, QUESTIONS, ASSET_LESSONS } from "@/content/fp3/curriculum";
import { SIMULATORS } from "@/lib/fp3-simulator";

const copy = {
  en:{heading:"Japan FP3 Study Center",desc:"Prepare for Japan’s FP3 exam with Japanese terminology, Vietnamese explanations, original exercises and a mini mock exam.",action:"Start studying FP3",label:"Certification preparation · Japanese / Vietnamese",details:`${MODULES.length} subject areas · ${ASSET_LESSONS.length} detailed finance lessons · ${QUESTIONS.length} practice questions · ${SIMULATORS.length} simulators`},
  vi:{heading:"Trung tâm luyện thi FP3級 Nhật Bản",desc:"Ôn luyện thuật ngữ tiếng Nhật, giải thích tiếng Việt, câu hỏi tự biên soạn và bài thi thử ngắn.",action:"Bắt đầu ôn thi FP3",label:"Luyện thi chứng chỉ · Nhật / Việt",details:`${MODULES.length} lĩnh vực · ${ASSET_LESSONS.length} bài chuyên đề chương 3 · ${QUESTIONS.length} câu luyện tập · ${SIMULATORS.length} công cụ mô phỏng`},
  ja:{heading:"FP3級 学習センター",desc:"日本語の用語・問題とベトナム語の解説で、FP3級の基礎を学びます。",action:"FP3級の学習を始める",label:"資格学習 · 日本語 / ベトナム語",details:`${MODULES.length}分野 · 金融資産運用 ${ASSET_LESSONS.length}レッスン · ${QUESTIONS.length}問 · ${SIMULATORS.length}種の計算ツール`},
  zh:{heading:"日本 FP3级 学习中心",desc:"日语术语与越南语解释、原创练习题及小型模拟测试。",action:"开始 FP3 学习",label:"资格考试学习 · 日语 / 越南语",details:`${MODULES.length}个领域 · 金融资产运用 ${ASSET_LESSONS.length}课 · ${QUESTIONS.length}道练习题 · ${SIMULATORS.length}个模拟工具`},
};
export default function FP3Entry() {
 const {locale}=useLanguage(); const c=copy[locale];
 return <section aria-labelledby="fp3-entry-title" className="rounded-2xl bg-navy text-white p-6 sm:p-8 mb-12 grid gap-6 sm:grid-cols-[1fr_auto] sm:items-center">
   <div><p className="text-sm text-teal-vivid mb-2">{c.label}</p><h2 id="fp3-entry-title" className="font-display text-2xl font-semibold">{c.heading}</h2><p className="text-slate-300 mt-2 max-w-2xl">{c.desc}</p><p className="text-sm text-slate-300 mt-4">{c.details}</p></div>
   <Link href={FP3_PATH} className="rounded-xl bg-brand hover:bg-teal-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white px-5 py-3 font-semibold text-sm text-center">{c.action} →</Link>
 </section>;
}

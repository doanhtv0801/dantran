"use client";

import { useEffect, useState } from "react";
import { ASSET_LESSONS, ASSET_SOURCES, assetReadId, QUESTIONS, FLASHCARDS, REVIEW_DATE } from "@/content/fp3/curriculum";
import { useProgress, updateProgress } from "./progress";

import { simulatorForLesson, type SimulatorId } from "@/lib/fp3-simulator";

type Props = { onPractice: (lesson:string)=>void; onCards:(lesson:string)=>void; onSimulator:(id:SimulatorId)=>void; initialLesson?:string };
const button="rounded-xl border border-border bg-white px-4 py-3 text-sm font-semibold hover:border-brand focus-visible:outline-2 focus-visible:outline-brand";
const action="rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

export default function AssetsChapter({onPractice,onCards,onSimulator,initialLesson}:Props) {
 const [selected,setSelected]=useState(initialLesson??ASSET_LESSONS[0].id);
 useEffect(()=>{if(initialLesson)document.getElementById("asset-lesson-detail")?.scrollIntoView({block:"start"});},[initialLesson]);
 const progress=useProgress();
 const lesson=ASSET_LESSONS.find(l=>l.id===selected)!;
 const index=ASSET_LESSONS.indexOf(lesson);
 const read=progress.read.includes(assetReadId(lesson.id));
 const readCount=ASSET_LESSONS.filter(l=>progress.read.includes(assetReadId(l.id))).length;
 const answered=QUESTIONS.filter(q=>q.lesson===lesson.id && q.id in progress.answers).length;
 const currentCorrect=QUESTIONS.filter(q=>q.lesson===lesson.id && progress.answers[q.id]===true).length;
 const remembered=FLASHCARDS.filter(f=>f.lesson===lesson.id && progress.known.includes(f.id)).length;
 return <section aria-labelledby="assets-chapter-title" className="mt-8 border-t border-border pt-7">
  <p className="text-xs font-semibold uppercase tracking-widest text-brand">Chuyên đề mở rộng · 金融資産運用</p>
  <h3 id="assets-chapter-title" className="font-display font-semibold text-2xl mt-2">Chương 3 — Đầu tư tài chính</h3>
  <p className="text-muted mt-2 leading-relaxed">Học theo từng chủ đề; nắm công thức, làm bài tính và ghi nhớ thuật ngữ. Nội dung tự biên soạn theo phạm vi thi, không phải bản sao giáo trình.</p>
  <div className="mt-5 flex items-center justify-between gap-4"><p className="text-sm font-semibold">{readCount}/{ASSET_LESSONS.length} bài chi tiết đã học</p><p className="text-sm text-muted">{Math.round(readCount/ASSET_LESSONS.length*100)}%</p></div>
  <progress className="w-full h-2 mt-2 accent-brand" value={readCount} max={ASSET_LESSONS.length} aria-label="Tiến độ chương 3"/>
  <label className="block sm:hidden mt-5 text-sm font-semibold">Chọn bài chương 3
    <select className="block mt-2 w-full max-w-full rounded-xl border border-border bg-white p-3 font-normal" value={selected} onChange={event=>setSelected(event.target.value)}>
      {ASSET_LESSONS.map((m,i)=><option key={m.id} value={m.id}>{i+1}. {m.title}{progress.read.includes(assetReadId(m.id))?" ✓":""}</option>)}
    </select>
  </label>
  <div className="mt-5 hidden sm:grid sm:grid-cols-2 gap-2" aria-label="Bài học chương 3">
    {ASSET_LESSONS.map((m,i)=><button key={m.id} type="button" data-testid={`asset-lesson-${m.id}`} aria-pressed={selected===m.id} onClick={()=>setSelected(m.id)} className={`rounded-xl text-left border p-3 min-w-0 focus-visible:outline-brand ${selected===m.id?"border-brand bg-brand-soft":"border-border hover:border-brand"}`}>
      <span className="text-xs text-muted">Bài {i+1} {progress.read.includes(assetReadId(m.id))?" · ✓ Đã học":""}</span>
      <span className="block mt-1 font-semibold text-sm">{m.title}</span>
      <span lang="ja" className="block text-xs text-muted mt-1">{m.ja}</span>
    </button>)}
  </div>
  <div className="mt-6 scroll-mt-28 rounded-2xl border border-border p-4 sm:p-6" id="asset-lesson-detail" data-testid="asset-lesson-detail">
    <p className="text-brand font-semibold text-sm" lang="ja">{lesson.ja}</p>
    <h4 className="text-xl font-display font-semibold mt-2">{lesson.title}</h4>
    <p className="mt-3 leading-relaxed">{lesson.intro}</p>
    <h5 className="font-semibold mt-5">Kiến thức cần nhớ</h5>
    <ul className="list-disc pl-5 space-y-2 mt-3 text-sm sm:text-base leading-relaxed">{lesson.points.map(point=><li key={point}>{point}</li>)}</ul>
    {lesson.formula&&<div className="bg-navy text-white rounded-xl mt-5 p-4"><p className="text-teal-vivid text-xs font-semibold">Công thức</p><p className="mt-2 font-medium break-words">{lesson.formula}</p></div>}
    <div className="bg-brand-soft rounded-xl mt-4 p-4"><h5 className="font-semibold text-brand">Ví dụ tính toán / tình huống</h5><p className="mt-2 leading-relaxed text-sm sm:text-base">{lesson.example}</p></div>
    <div className="bg-surface rounded-xl mt-4 p-4"><h5 className="font-semibold">Điểm dễ nhầm</h5><p className="mt-2 leading-relaxed text-sm">{lesson.trap}</p></div>
    <h5 className="font-semibold mt-6">Thuật ngữ Nhật–Việt</h5>
    <div className="grid sm:grid-cols-2 gap-2 mt-3">{lesson.terms.map(t=><div key={t.ja} className="border border-border rounded-xl p-3"><p className="font-semibold" lang="ja">{t.ja}</p><p className="text-brand font-medium text-sm mt-1">{t.vi}</p><p className="text-muted text-sm mt-1">{t.meaning}</p></div>)}</div>
    <div className="grid grid-cols-2 gap-2 mt-5 text-sm">
     <div className="bg-surface rounded-xl p-3"><p className="text-muted">Đã luyện</p><p className="font-semibold text-lg">{answered}/{lesson.exercises.length}</p><p className="text-muted text-xs">{currentCorrect} đúng lần gần nhất</p></div>
     <div className="bg-surface rounded-xl p-3"><p className="text-muted">Thẻ đã nhớ</p><p className="font-semibold text-lg">{remembered}/{lesson.terms.length}</p></div>
    </div>
    <div className="mt-5 text-sm"><p className="text-muted">Nguồn tham chiếu · {REVIEW_DATE}</p><div className="flex flex-wrap gap-3 mt-2">{lesson.sources.map(key=><a key={key} className="text-brand underline underline-offset-2" href={ASSET_SOURCES[key].url} target="_blank" rel="noreferrer">{ASSET_SOURCES[key].label}</a>)}</div></div>
    <div className="flex flex-wrap gap-2 mt-6">
     <button className={button} aria-pressed={read} onClick={()=>updateProgress(p=>({...p,read:read?p.read.filter(id=>id!==assetReadId(lesson.id)):[...p.read,assetReadId(lesson.id)]}))}>{read?"✓ Đã học bài này":"Đánh dấu đã học bài này"}</button>
     <button className={action} onClick={()=>onPractice(lesson.id)}>Luyện {lesson.exercises.length} câu bài này →</button>
     <button className={button} onClick={()=>onCards(lesson.id)}>Ôn {lesson.terms.length} flashcards</button>
     {simulatorForLesson(lesson.id)&&<button className={action} onClick={()=>onSimulator(simulatorForLesson(lesson.id)!)}>Thực hành mô phỏng →</button>}
    </div>
    <div className="mt-5 flex flex-wrap gap-2">
     <button className={button+" disabled:opacity-40"} disabled={index===0} onClick={()=>setSelected(ASSET_LESSONS[index-1].id)}>← Bài trước</button>
     <button className={button+" disabled:opacity-40"} disabled={index===ASSET_LESSONS.length-1} onClick={()=>setSelected(ASSET_LESSONS[index+1].id)}>Bài tiếp theo →</button>
    </div>
  </div>
 </section>;
}

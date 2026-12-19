"use client";

import { useEffect, useRef, useState } from "react";
import { SIMULATORS, calculate, defaults, formatMetric, type SimulatorId } from "@/lib/fp3-simulator";
import { ASSET_LESSONS } from "@/content/fp3/curriculum";

const panel="min-w-0 rounded-2xl border border-border bg-white p-5 sm:p-7";
const secondary="rounded-xl border border-border bg-white px-4 py-3 text-sm font-semibold hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-brand";
const primary="rounded-xl bg-brand text-white px-4 py-3 text-sm font-semibold hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

type Result = NonNullable<ReturnType<typeof calculate>["result"]>;
const colors=["bg-slate-400","bg-brand","bg-sky-500"];
function Timeline({timeline}:{timeline:NonNullable<Result["timeline"]>}){
 const {years,series}=timeline;
 const maximum=Math.max(1,...series.flatMap(s=>s.values));
 const ticks=[...new Set([0,Math.round(years.length/4),Math.round((years.length-1)/2),Math.round((years.length-1)*3/4),years.length-1])].filter(i=>i<years.length).sort((a,b)=>a-b);
 return <section className="mt-6 border-t border-border pt-5" aria-label="Diễn biến theo năm">
  <h4 className="font-semibold">Diễn biến theo năm</h4>
  <p className="text-sm text-muted mt-1">Mô phỏng với cùng giả định, không phải dự báo.</p>
  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs">
   {series.map((s,i)=><div className="flex gap-2 items-center" key={s.label}><span className={`h-3 w-3 rounded-sm ${colors[i]}`}/>{s.label}</div>)}
  </div>
  <div aria-hidden="true" className="mt-4 space-y-3">
   {ticks.map(i=><div key={i} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-2 items-center">
    <span className="text-xs text-muted">Năm {years[i]}</span><div className="space-y-1">{series.map((s,j)=><div className="h-3 bg-surface rounded-sm overflow-hidden" key={s.label}><div className={`h-full rounded-sm ${colors[j]}`} style={{width:`${Math.max(0,s.values[i])/maximum*100}%`}}/></div>)}</div>
   </div>)}
  </div>
  <details className="mt-4 rounded-xl border border-border">
   <summary className="cursor-pointer p-3 text-sm font-semibold text-brand">Bảng số liệu từng năm</summary>
   <div className="overflow-x-auto" tabIndex={0} aria-label="Bảng số liệu có thể cuộn ngang">
    <table className="w-full text-sm text-right tabular-nums"><thead className="bg-surface"><tr><th scope="col" className="p-2 text-left">Năm</th>{series.map(s=><th scope="col" key={s.label} className="p-2 min-w-28">{s.label}</th>)}</tr></thead>
     <tbody>{years.map((y,i)=><tr className="border-t border-border" key={y}><th scope="row" className="p-2 text-left font-medium">{y}</th>{series.map(s=><td key={s.label} className="p-2 whitespace-nowrap">{formatMetric(s.values[i],s.unit)}</td>)}</tr>)}</tbody>
    </table>
   </div>
  </details>
 </section>;
}

export default function FinancialSimulator({initial,onStudy,onPractice}:{initial:SimulatorId;onStudy:(lesson:string)=>void;onPractice:(lesson:string)=>void}){
 const [id,setId]=useState<SimulatorId>(initial);
 const [saved,setSaved]=useState<Partial<Record<SimulatorId,Record<string,string>>>>({});
 const heading=useRef<HTMLHeadingElement>(null);
 useEffect(()=>{heading.current?.focus({preventScroll:true});heading.current?.scrollIntoView({block:"start"});},[]);
 const def=SIMULATORS.find(s=>s.id===id)!;
 const values=saved[id]??defaults(id);
 const {result,errors}=calculate(id,values);
 const update=(key:string,value:string)=>setSaved(prev=>({...prev,[id]:{...(prev[id]??defaults(id)),[key]:value}}));
 const reset=()=>setSaved(prev=>({...prev,[id]:defaults(id)}));
 return <section aria-labelledby="fp3-simulator-heading" className="space-y-5">
  <div className="rounded-2xl bg-navy text-white p-5 sm:p-7">
   <p lang="ja" className="text-teal-vivid text-sm font-semibold">金融計算シミュレーター</p>
   <h2 id="fp3-simulator-heading" ref={heading} tabIndex={-1} className="scroll-mt-28 focus:outline-none text-2xl sm:text-3xl font-display font-semibold mt-2">Financial Simulator</h2>
   <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-3xl">Thực hành công thức chương 3 — 金融資産運用. Thay đổi dữ liệu giả định để thấy kết quả và các bước tính. Không cần tài khoản; dữ liệu nhập chỉ tồn tại trong phiên công cụ.</p>
  </div>
  <div className="grid gap-5 lg:grid-cols-[265px_minmax(0,1fr)]">
   <aside className={panel}>
    <h3 className="font-semibold">7 công cụ tài chính</h3>
    <label className="block sm:hidden text-sm mt-3">Chọn công cụ
     <select aria-label="Chọn công cụ" className="block mt-2 w-full max-w-full rounded-xl border border-border bg-white p-3" value={id} onChange={e=>setId(e.target.value as SimulatorId)}>
      {SIMULATORS.map(s=><option key={s.id} value={s.id}>{s.title}</option>)}
     </select>
    </label>
    <div className="hidden sm:grid gap-2 mt-4" aria-label="Công cụ tài chính">
     {SIMULATORS.map(s=><button type="button" key={s.id} data-testid={`sim-pick-${s.id}`} aria-pressed={id===s.id} onClick={()=>setId(s.id)} className={`rounded-xl border p-3 text-left min-w-0 focus-visible:outline-brand ${id===s.id?"border-brand bg-brand-soft":"border-border hover:border-brand"}`}>
      <span className="block font-semibold text-sm">{s.title}</span><span lang="ja" className="block text-xs text-muted mt-1">{s.ja}</span>
     </button>)}
    </div>
   </aside>
   <div className={panel}>
    <p lang="ja" className="text-brand font-semibold text-sm">{def.ja}</p>
    <h3 className="text-xl sm:text-2xl font-display font-semibold mt-1">{def.title}</h3>
    <p className="text-muted text-sm mt-2">{def.description}</p>
    <div className="mt-5 grid gap-3 sm:grid-cols-2">
     {def.fields.map(f=><label key={`${id}-${f.id}`} className="min-w-0 flex flex-col gap-1 text-sm">
      <span className="font-medium">{f.label} <span className="text-muted font-normal">({f.unit})</span></span>
      <span lang="ja" className="text-xs text-muted">{f.ja}</span>
      <input type="number" inputMode={f.step===1?"numeric":"decimal"} min={f.min} max={f.max} step={f.step===1?1:"any"} value={values[f.id]??""}
       onChange={e=>update(f.id,e.target.value)} data-testid={`sim-input-${f.id}`} aria-invalid={!!errors[f.id]}
       aria-describedby={errors[f.id]?`sim-error-${f.id}`:undefined}
       className={`w-full min-w-0 rounded-xl border bg-surface px-3 py-3 tabular-nums focus-visible:outline-brand ${errors[f.id]?"border-rose-500":"border-border"}`}/>
      {errors[f.id]&&<span className="text-xs text-rose-700" id={`sim-error-${f.id}`}>{errors[f.id]}</span>}
     </label>)}
    </div>
    <button type="button" className={`${secondary} mt-4`} onClick={reset}>Khôi phục ví dụ mẫu</button>
    <div className="mt-6 border-t border-border pt-5" aria-live="polite" aria-atomic="false">
     <h4 className="font-semibold">Kết quả mô phỏng</h4>
     {!result?<p role="alert" className="mt-3 rounded-xl bg-rose-50 p-3 text-sm text-rose-800">Kiểm tra các ô nhập bị lỗi để xem kết quả. Không tính khi dữ liệu chưa hợp lệ.</p>:<>
       <div className="grid gap-3 mt-3 grid-cols-1 sm:grid-cols-2">
        {result.metrics.map((m,i)=><div key={m.id} className={`min-w-0 rounded-xl border p-4 ${i===0?"border-brand bg-brand-soft":"border-border bg-surface"}`}>
         <p className="text-sm font-medium">{m.label}</p><p className="text-xs text-muted mt-1" lang="ja">{m.ja}</p>
         <p data-testid={`sim-result-${m.id}`} className={`mt-2 text-xl sm:text-2xl font-semibold break-words tabular-nums ${m.value!==null&&m.value<0?"text-rose-800":"text-navy"}`}>{formatMetric(m.value,m.unit)}</p>
        </div>)}
       </div>
       <p className="text-xs text-muted mt-3">Tiền yên làm tròn khi hiển thị, tỷ lệ tối đa 2 chữ số thập phân; phép tính sử dụng giá trị chưa làm tròn.</p>
       <div className="rounded-xl bg-navy text-white p-4 mt-5"><p className="text-teal-vivid text-sm font-semibold">Công thức · 計算式</p><p className="mt-2 text-sm whitespace-pre-line break-words leading-relaxed">{result.formula}</p></div>
       <h4 className="font-semibold mt-5">Cách tính từng bước</h4>
       <ol className="list-decimal pl-5 mt-3 space-y-2 text-sm leading-relaxed break-words">{result.steps.map((s,i)=><li key={i}>{s}</li>)}</ol>
       {result.timeline&&<Timeline timeline={result.timeline}/>}
     </>}
    </div>
    <div className="mt-6 rounded-xl bg-surface p-4">
     <h4 className="font-semibold text-sm">Giả định và giới hạn</h4><p className="text-sm text-muted mt-2 leading-relaxed">{def.assumptions}</p>
     <p className="text-sm text-muted mt-2">Chỉ dùng để học, không phải dự báo, khuyến nghị đầu tư hay tính toán tài chính cá nhân.</p>
     {!!def.sources?.length&&<div className="flex flex-wrap gap-3 mt-3 text-xs">{def.sources.map(s=><a key={s.url} href={s.url} target="_blank" rel="noreferrer" className="text-brand underline underline-offset-2">{s.label} ↗</a>)}</div>}
    </div>
    <div className="mt-5 border-t border-border pt-5">
     <p className="text-sm text-muted">Bài học liên quan</p>
     <p className="font-semibold mt-1">{ASSET_LESSONS.find(l=>l.id===def.lesson)?.title}</p>
     <div className="flex flex-wrap gap-2 mt-3">
      <button type="button" className={secondary} onClick={()=>onStudy(def.lesson)}>← Học bài liên quan</button>
      <button type="button" className={primary} onClick={()=>onPractice(def.lesson)}>Luyện 5 câu liên quan →</button>
     </div>
    </div>
   </div>
  </div>
 </section>;
}

"use client";
import { useMemo, useSyncExternalStore } from "react";
import { MODULES, QUESTIONS, FLASHCARDS, DETAILED_LESSONS, lessonReadId } from "../../content/fp3/curriculum.ts";
export type Progress = { read:string[]; known:string[]; answers:Record<string,boolean> };
const KEY="dan-tran-fp3-progress-v1";
const EVENT="dan-tran-fp3-progress-change";
const EMPTY='{"read":[],"known":[],"answers":{}}';
let memory:string|null=null;
const ids = {read:new Set<string>([...MODULES.map(m=>m.id),...DETAILED_LESSONS.map(l=>lessonReadId(l.domain,l.id))]),known:new Set(FLASHCARDS.map(f=>f.id)),answers:new Set(QUESTIONS.map(q=>q.id))};
export function parseProgress(raw:string):Progress {
 try {
  const p=JSON.parse(raw);
  const valid=(v:unknown, allowed:Set<string>):string[] => Array.isArray(v)? [...new Set(v.filter((id):id is string=>typeof id==="string"&&allowed.has(id)))]:[];
  return {read:valid(p.read,ids.read),known:valid(p.known,ids.known),answers:Object.fromEntries(Object.entries(p.answers??{}).filter(([id,v])=>ids.answers.has(id)&&typeof v==="boolean")) as Record<string,boolean>};
 }catch{return {read:[],known:[],answers:{}};}
}
function snapshot(){try{return memory??window.localStorage.getItem(KEY)??EMPTY;}catch{return memory??EMPTY;}}
function server(){return EMPTY;}
function subscribe(fn:()=>void){window.addEventListener(EVENT,fn);window.addEventListener("storage",fn);return()=>{window.removeEventListener(EVENT,fn);window.removeEventListener("storage",fn);};}
export function updateProgress(fn:(p:Progress)=>Progress){
 const raw=JSON.stringify(fn(parseProgress(snapshot())));
 try{window.localStorage.setItem(KEY,raw);memory=null;}catch{memory=raw;}
 window.dispatchEvent(new Event(EVENT));
}
export function useProgress(){const raw=useSyncExternalStore(subscribe,snapshot,server);return useMemo(()=>parseProgress(raw),[raw]);}

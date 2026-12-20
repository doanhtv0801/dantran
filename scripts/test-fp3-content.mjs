import test from "node:test";
import assert from "node:assert/strict";
import { MODULES, CHAPTERS, DETAILED_LESSONS, ASSET_SOURCES, QUESTIONS, FLASHCARDS, lessonReadId } from "../src/content/fp3/curriculum.ts";

test("All six chapters contain detailed lessons with complete unique bilingual content",()=>{
 const counts=[9,7,13,8,8,8];
 assert.deepEqual(MODULES.map(m=>CHAPTERS[m.id].length),counts);
 assert.equal(DETAILED_LESSONS.length,53);
 assert.equal(QUESTIONS.length,301);
 assert.equal(FLASHCARDS.length,183);
 assert.equal(new Set(DETAILED_LESSONS.map(l=>lessonReadId(l.domain,l.id))).size,53);
 for(const l of DETAILED_LESSONS){
  assert.ok(l.ja&&l.title&&l.intro&&l.points.length>=3&&l.example&&l.trap);
  assert.equal(l.terms.length,3);
  for(const t of l.terms)assert.ok(t.ja&&t.vi&&t.meaning);
  assert.equal(l.exercises.length,5);
  assert.ok(l.sources.includes("syllabus"));
  for(const source of l.sources)assert.match(ASSET_SOURCES[source].url,/^https:\/\//);
  assert.equal(QUESTIONS.filter(q=>q.domain===l.domain&&q.lesson===l.id).length,5);
  assert.equal(FLASHCARDS.filter(f=>f.domain===l.domain&&f.lesson===l.id).length,3);
 }
});
test("Question integrity, unique IDs/stems and all original overview IDs retained",()=>{
 assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,QUESTIONS.length);
 assert.equal(new Set(QUESTIONS.map(q=>q.ja)).size,QUESTIONS.length);
 assert.equal(new Set(FLASHCARDS.map(f=>f.id)).size,FLASHCARDS.length);
 for(const q of QUESTIONS){
  assert.ok(q.ja&&q.vi&&q.explanation);
  assert.equal(q.choices.length,3);
  assert.equal(new Set(q.choices).size,3);
  assert.ok(Number.isInteger(q.correct)&&q.correct>=0&&q.correct<3);
 }
 for(const m of MODULES){
  for(let i=1;i<=6;i++)assert.ok(QUESTIONS.some(q=>q.id===m.id+"-"+i));
  for(let i=1;i<=4;i++)assert.ok(FLASHCARDS.some(f=>f.id===m.id+"-term-"+i));
 }
});

test("Progress parser retains legacy and new detailed IDs; ignores invalid entries",async()=>{
 const {parseProgress}=await import("../src/components/fp3/progress.ts");
 const old="assets-lesson-stock-ratios",fresh="inheritance-lesson-estate-tax";
 const original={read:["life","assets",old,fresh],known:["assets-term-1","inheritance-estate-tax-term-1"],answers:{"assets-1":true,"assets-stock-ratios-q1":false,"inheritance-estate-tax-q1":true}};
 assert.deepEqual(parseProgress(JSON.stringify(original)),original);
 const invalid={...original,read:[...original.read,"imaginary",old],known:[...original.known,"imaginary"],answers:{...original.answers,imaginary:true}};
 assert.deepEqual(parseProgress(JSON.stringify(invalid)),original);
 assert.deepEqual(parseProgress("not JSON"),{read:[],known:[],answers:{}});
});

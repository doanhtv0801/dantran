import type { Metadata } from "next";
import FP3Center from "@/components/fp3/FP3Center";

export const metadata: Metadata = {
 // No manual "| Dan Tran" suffix here — the root layout's title
 // template already appends it; a manual suffix double-branded this
 // page's <title> tag in production (see stripBrandPrefix's doc
 // comment in src/lib/i18n/index.ts for the general fix across the site).
 title:"Japan FP3 Study Center — FP3級",
 description:"Study all six FP3 subject areas with detailed Japanese–Vietnamese lessons, original practice questions, flashcards and seven financial simulators.",
 alternates:{canonical:"/academy/financial-planning/fp3"},
 openGraph:{type:"website",siteName:"Dan Tran",title:"Japan FP3 Study Center",description:"Learn the foundations of Japanese financial planning with original exercises.",url:"https://dantran.vercel.app/academy/financial-planning/fp3",images:[{url:"https://dantran.vercel.app/opengraph-image",width:1200,height:630,alt:"Dan Tran — Financial AI Academy"}]},
 twitter:{card:"summary_large_image",images:["https://dantran.vercel.app/opengraph-image"]},
};
export default function Page(){return <FP3Center/>;}

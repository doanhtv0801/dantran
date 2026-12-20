import type { Metadata } from "next";
import FP3Center from "@/components/fp3/FP3Center";

export const metadata: Metadata = {
 title:"Japan FP3 Study Center — FP3級 | Dan Tran",
 description:"Study all six FP3 subject areas with detailed Japanese–Vietnamese lessons, original practice questions, flashcards and seven financial simulators.",
 alternates:{canonical:"/academy/financial-planning/fp3"},
 openGraph:{type:"website",siteName:"Dan Tran",title:"Japan FP3 Study Center",description:"Learn the foundations of Japanese financial planning with original exercises.",url:"https://dantran.vercel.app/academy/financial-planning/fp3",images:[{url:"https://dantran.vercel.app/opengraph-image",width:1200,height:630,alt:"Dan Tran — Financial AI Academy"}]},
 twitter:{card:"summary_large_image",images:["https://dantran.vercel.app/opengraph-image"]},
};
export default function Page(){return <FP3Center/>;}

"use client";

import dynamic from "next/dynamic";

// `ssr: false` is only allowed inside a Client Component (Next.js App
// Router restriction) — this thin wrapper exists solely to hold that
// option, since the route's own page.tsx is a Server Component (it
// exports static `metadata`). See PracticeTrackerClient.tsx's own comment
// for why this tool is client-only: it reads/writes browser localStorage
// and has no meaningful server-rendered state.
const PracticeTrackerClient = dynamic(() => import("./PracticeTrackerClient"), {
  ssr: false,
});

export default function PracticeTrackerLoader() {
  return <PracticeTrackerClient />;
}

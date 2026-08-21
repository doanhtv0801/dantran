import { getLatestVideo } from "@/lib/youtube";
import LatestVideoClient from "./LatestVideoClient";

// Server Component: fetches the latest video server-side (cached/revalidated
// hourly — see src/lib/youtube.ts) and hands the result to the client
// component that renders it with the current language's text.
export default async function LatestVideo() {
  const video = await getLatestVideo();
  return <LatestVideoClient video={video} />;
}

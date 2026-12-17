import { getLatestVideo } from "@/lib/youtube";
import { getMasterclassByVideoId } from "@/lib/masterclasses";
import { getPublishedLessons } from "@/lib/academy";
import { blogPosts } from "@/lib/blog";
import LatestVideoClient from "./LatestVideoClient";

// Server Component: fetches the latest video server-side (cached/revalidated
// hourly — see src/lib/youtube.ts) and hands the result to the client
// component that renders it with the current language's text.
//
// Phase 2 (brief §11): the homepage's "latest video" is sourced from the
// YouTube RSS feed, while /masterclasses is sourced entirely from the
// curated Masterclass registry — two independent sources, each able to
// render fully even when the other is unavailable (the registry never
// depends on the RSS feed, and vice versa). The one place they can
// overlap is when the RSS feed's current "latest upload" IS a published
// masterclass: rather than let that look like two unrelated/duplicate
// items across the site, this looks the video up in the registry by its
// YouTube id and, if found, enriches the homepage card with a link to its
// related Academy lesson (when one exists) — one reconciled card, not a
// second disconnected listing.
export default async function LatestVideo() {
  const video = await getLatestVideo();

  let relatedLesson: { courseSlug: string; slug: string } | undefined;
  if (video) {
    const masterclass = getMasterclassByVideoId(video.videoId);
    if (masterclass?.relatedLessonId) {
      const lesson = getPublishedLessons().find((l) => l.id === masterclass.relatedLessonId);
      if (lesson) relatedLesson = { courseSlug: lesson.courseSlug, slug: lesson.slug };
    }
  }

  // Resolved here, server-side — LatestVideoClient must never import
  // @/lib/blog itself. Doing so previously pulled every draft article's
  // full text into the homepage's public client JS bundle (found and
  // fixed in the same Research Quality Review pass that found the same
  // issue in BlogListClient/BlogPostClient — see the SERVER-ONLY note at
  // the top of src/lib/blog/index.ts). Only this one, already-published
  // post is passed down, as plain data.
  const latestPost = blogPosts[0];

  return <LatestVideoClient video={video} relatedLesson={relatedLesson} latestPost={latestPost} />;
}

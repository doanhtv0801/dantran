import type { Lesson } from "@/types/academy";
import { getMasterclassById } from "@/lib/masterclasses";

export type LessonVideo = { videoId: string; title: string };

/**
 * Resolves the video to embed on a lesson page, per AC-005 (Academy
 * lessons can reference Masterclasses without duplicated metadata).
 * relatedMasterclassId wins when it points to a real, published
 * Masterclass entry; otherwise falls back to the lesson's own
 * (legacy) youtubeVideoId. Returns null if neither resolves to a real
 * video — the lesson page simply renders no video section, matching the
 * existing "no fake video placeholders" rule.
 *
 * This lives outside src/lib/academy.ts and src/lib/masterclasses.ts (both
 * of which load the other's data for validation) purely to avoid a
 * circular import between the two.
 */
export function resolveLessonVideo(lesson: Pick<Lesson, "youtubeVideoId" | "relatedMasterclassId" | "title">): LessonVideo | null {
  if (lesson.relatedMasterclassId) {
    const masterclass = getMasterclassById(lesson.relatedMasterclassId);
    if (masterclass) {
      return { videoId: masterclass.youtubeVideoId, title: masterclass.title };
    }
  }
  if (lesson.youtubeVideoId) {
    return { videoId: lesson.youtubeVideoId, title: lesson.title };
  }
  return null;
}

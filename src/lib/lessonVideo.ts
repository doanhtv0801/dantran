import type { Lesson } from "@/types/academy";
import { getMasterclassById } from "@/lib/masterclasses";

export type LessonVideo = {
  videoId: string;
  title: string;
  /** An owner-provided local thumbnail override, if the Masterclass
   * registry has one for this video — undefined for a legacy
   * youtubeVideoId-only lesson, or when no override exists (the video
   * poster then falls through its own fallback chain, starting from the
   * real YouTube thumbnail). Never a value duplicated into the lesson's
   * own Markdown — this is read live from the registry each time. */
  thumbnail?: string;
  /** Confirmed duration, only when the Masterclass registry has one —
   * undefined for a legacy youtubeVideoId-only lesson. Never guessed. */
  durationSeconds?: number;
};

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
      return {
        videoId: masterclass.youtubeVideoId,
        title: masterclass.title,
        thumbnail: masterclass.thumbnail,
        durationSeconds: masterclass.durationSeconds,
      };
    }
  }
  if (lesson.youtubeVideoId) {
    return { videoId: lesson.youtubeVideoId, title: lesson.title };
  }
  return null;
}

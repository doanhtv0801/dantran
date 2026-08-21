// Fetches the latest video from the YouTube channel using YouTube's public
// RSS/Atom feed — no API key required.
//
// Channel: https://www.youtube.com/@brse_master
const CHANNEL_ID = "UCpAAlIqS5gsY9mll0-22QRg";
const FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;

export type LatestVideo = {
  videoId: string;
  title: string;
  publishedAt: string;
  thumbnail: string;
  url: string;
};

function decodeEntities(str: string) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

// Revalidated hourly: the site is statically generated, so this keeps the
// "latest video" fresh without needing a full redeploy every time a new
// video goes up.
export async function getLatestVideo(): Promise<LatestVideo | null> {
  try {
    const res = await fetch(FEED_URL, { next: { revalidate: 3600 } });
    if (!res.ok) return null;

    const xml = await res.text();
    const entryMatch = xml.match(/<entry>([\s\S]*?)<\/entry>/);
    if (!entryMatch) return null;
    const entry = entryMatch[1];

    const videoIdMatch = entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/);
    if (!videoIdMatch) return null;
    const videoId = videoIdMatch[1];

    const titleMatch = entry.match(/<title>([^<]*)<\/title>/);
    const publishedMatch = entry.match(/<published>([^<]+)<\/published>/);

    return {
      videoId,
      title: titleMatch ? decodeEntities(titleMatch[1]) : "",
      publishedAt: publishedMatch ? publishedMatch[1] : "",
      thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      url: `https://www.youtube.com/watch?v=${videoId}`,
    };
  } catch {
    // Network hiccup, feed shape changed, etc. — fail quietly so the page
    // still renders fine without the latest-video card.
    return null;
  }
}

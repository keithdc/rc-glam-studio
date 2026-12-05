/**
 * @file portfolio-videos.ts — YouTube videos shown alongside portfolio photos
 * @shared
 * @dependencies none
 *
 * To add a video: paste its YouTube link into PORTFOLIO_VIDEOS below.
 * Watch, youtu.be, shorts, and embed links all work.
 */
import type { WorkCategory } from "@/shared/portfolio-media";

export interface PortfolioVideoEntry {
  /** Any YouTube link: watch?v=, youtu.be/, /shorts/, or /embed/. */
  url: string;
  category: WorkCategory;
  /** Optional display name; falls back to "{category} Video". */
  label?: string;
}

export interface PortfolioVideo {
  id: string;
  videoId: string;
  label: string;
  category: WorkCategory;
  thumbnailSrc: string;
  aspect: "portrait" | "landscape";
}

// --- Add your YouTube links here ---
export const PORTFOLIO_VIDEOS: PortfolioVideoEntry[] = [
  // { url: "https://www.youtube.com/watch?v=XXXXXXXXXXX", category: "Bridal", label: "Beach Wedding Glam" },
];

const VIDEO_ID_PATTERN = /^[\w-]{11}$/;

/** Pulls the 11-character video id out of a YouTube link, or null if invalid. */
export function parseYouTubeId(url: string): string | null {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "");
    let candidate: string | null = null;

    if (host === "youtu.be") {
      candidate = parsed.pathname.slice(1).split("/")[0] ?? null;
    } else if (host.endsWith("youtube.com")) {
      const segments = parsed.pathname.split("/").filter(Boolean);
      candidate =
        segments[0] === "shorts" ||
        segments[0] === "embed" ||
        segments[0] === "live"
          ? (segments[1] ?? null)
          : parsed.searchParams.get("v");
    }

    return candidate != null && VIDEO_ID_PATTERN.test(candidate)
      ? candidate
      : null;
  } catch {
    return null;
  }
}

/** Builds the embed URL; nocookie host avoids tracking cookies until played. */
export function getYouTubeEmbedUrl(videoId: string): string {
  return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`;
}

/** Valid YouTube entries as gallery-ready videos; bad links are skipped. */
export function getPortfolioVideos(): PortfolioVideo[] {
  return PORTFOLIO_VIDEOS.flatMap((entry, index) => {
    const videoId = parseYouTubeId(entry.url);
    if (videoId == null) {
      return [];
    }

    return [
      {
        id: `video-${entry.category.toLowerCase()}-${String(index)}`,
        videoId,
        label: entry.label ?? `${entry.category} Video`,
        category: entry.category,
        thumbnailSrc: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
        aspect: entry.url.includes("/shorts/") ? "portrait" : "landscape",
      },
    ];
  });
}

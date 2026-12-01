// Show-wide settings.
const links = {
  youtube: "https://www.youtube.com/@antifirm",
  spotify: "https://open.spotify.com/show/6JaAeCI2Wnrm4frUQMmNzX",
  apple: "https://podcasts.apple.com/us/podcast/antifirm/id6829585794",
  instagram: "https://www.instagram.com/antifirm/",
  tiktok: "https://www.tiktok.com/@antifirm.podcast",
  linkedin: "https://www.linkedin.com/company/81525019/",
  x: "https://x.com/antifirmpodcast",
};

export const site = {
  name: "ANTIFIRM",
  tagline: "Business. Law. Other things.",
  description:
    "A podcast about the things that sound boring—until they’re your problem.",
  /** Episodes come from this feed at build time: the Spotify for Creators feed, which is the show's canonical feed (Apple subscribes to it too). */
  feedUrl: "https://anchor.fm/s/119848a18/podcast/rss",
  /** Set to the trailer's YouTube link once known; until then the button falls back to the YouTube channel. */
  trailerUrl: "",
  links,
  /** Video featured in the "Watch" section below the episodes. Leave youtubeId empty to hide the section. */
  featuredVideo: {
    youtubeId: "SFyGHuo0naA",
    title: "Billed for the Meeting",
    description: "An 8-bit music video about the billable hour. LEVEL 1. TARGET: 2,400 HRS. Press start.",
  },
  /** Builders, Not Billers email newsletter (beehiiv). */
  newsletter: {
    beehiivFormId: "540f851d-0b76-4be9-9e48-635ec69ba875",
    archiveUrl: "https://buildersnotbillers.beehiiv.com",
  },
  /**
   * Cloudflare Web Analytics site token (cookie-free, no consent banner needed).
   * Leave empty to turn analytics off. Find it in Cloudflare → Analytics & Logs → Web Analytics → antifirm.com → Manage site.
   */
  cloudflareAnalyticsToken: "9a4a32c3fe2c4b8da97969cc0c35becd",
  /** Default hosts for episode pages; an episode can override them in episode-meta.json. */
  hosts: [{ name: "Jordan Teague" }, { name: "George Campbell" }],
  subscribe: [
    { id: "youtube", label: "YouTube", href: links.youtube },
    { id: "spotify", label: "Spotify", href: links.spotify },
    { id: "apple", label: "Apple Podcasts", href: links.apple },
  ],
  social: [
    { id: "youtube", label: "YouTube", href: links.youtube },
    { id: "spotify", label: "Spotify", href: links.spotify },
    { id: "apple", label: "Apple Podcasts", href: links.apple },
    { id: "instagram", label: "Instagram", href: links.instagram },
    { id: "tiktok", label: "TikTok", href: links.tiktok },
    { id: "linkedin", label: "LinkedIn", href: links.linkedin },
    { id: "x", label: "X", href: links.x },
  ],
} as const;

export type PlatformId = "youtube" | "spotify" | "apple" | "instagram" | "tiktok" | "linkedin" | "x" | "rss";

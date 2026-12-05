/**
 * Centralized image + video sources.
 * Real stock media (Unsplash images, Pexels videos) relevant to B2B sales,
 * data, and lead generation.
 *
 * Notes:
 * - Unsplash images served from images.unsplash.com (see next.config.ts).
 * - Pexels videos served directly from videos.pexels.com (verified 200 OK).
 */

export const images = {
  // Brand logo — stored in public/logo.jpeg
  logo: "/logo.jpeg",
  heroBackground:
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2400&auto=format&fit=crop",
  heroOffice:
    "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1600&auto=format&fit=crop",
  dataDashboard:
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1600&auto=format&fit=crop",
  meeting:
    "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1600&auto=format&fit=crop",
  businessTeam:
    "https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=1600&auto=format&fit=crop",
  handshake:
    "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1600&auto=format&fit=crop",
  analytics:
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1600&auto=format&fit=crop",
  stockMarket:
    "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1600&auto=format&fit=crop",
  dataResearch:
    "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=1600&auto=format&fit=crop",
  collaboration:
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1600&auto=format&fit=crop",
  strategy:
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1600&auto=format&fit=crop",
  saas:
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1600&auto=format&fit=crop",
  itSoftware:
    "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=1600&auto=format&fit=crop",
  techAbstract:
    "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop",
  processWorkflow:
    "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=1600&auto=format&fit=crop",
  founderOffice:
    "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1600&auto=format&fit=crop",
} as const;

/**
 * Background videos (Pexels free stock — verified working URLs).
 * Each entry includes an HD source (and SD fallback where available).
 */
export const heroVideo = {
  // Business/growth motion for the main hero.
  sources: [
    {
      src: "https://videos.pexels.com/video-files/3255275/3255275-hd_1920_1080_25fps.mp4",
      type: "video/mp4",
    },
    {
      src: "https://videos.pexels.com/video-files/3130284/3130284-hd_1920_1080_30fps.mp4",
      type: "video/mp4",
    },
  ],
  poster: images.heroBackground,
} as const;

/** Data/network connections video for the sample-outcome panel. */
export const dataVideo = {
  sources: [
    {
      src: "https://videos.pexels.com/video-files/3209828/3209828-hd_1920_1080_25fps.mp4",
      type: "video/mp4",
    },
  ],
  poster: images.analytics,
} as const;

/** Alternate abstract tech video for the diagnostic call-to-action section. */
export const techVideo = {
  sources: [
    {
      src: "https://videos.pexels.com/video-files/7710243/7710243-hd_1920_1080_30fps.mp4",
      type: "video/mp4",
    },
  ],
  poster: images.dataDashboard,
} as const;

/**
 * Centralized image + video sources.
 * High-resolution stock media from Pexels (free license) relevant to B2B sales,
 * data, and lead generation.
 *
 * Notes:
 * - Pexels images served from images.pexels.com (see next.config.ts).
 * - Pexels videos served directly from videos.pexels.com (verified 200 OK).
 */

export const images = {
  // Brand logo & bespoke local visuals stored in public/
  logo: "/logo-mark.png",
  logoWhite: "/logo-mark-white.png",
  logoFull: "/logo-full.png",
  logoFullWhite: "/logo-full-white.png",
  heroBackground: "/images/hero-network.jpg",
  heroOffice:
    "https://images.pexels.com/photos/5668512/pexels-photo-5668512.jpeg?auto=compress&cs=tinysrgb&w=1600",
  dataDashboard:
    "https://images.pexels.com/photos/7109243/pexels-photo-7109243.jpeg?auto=compress&cs=tinysrgb&w=1600",
  meeting:
    "https://images.pexels.com/photos/8555673/pexels-photo-8555673.jpeg?auto=compress&cs=tinysrgb&w=1600",
  businessTeam:
    "https://images.pexels.com/photos/7640435/pexels-photo-7640435.jpeg?auto=compress&cs=tinysrgb&w=1600",
  handshake:
    "https://images.pexels.com/photos/5668512/pexels-photo-5668512.jpeg?auto=compress&cs=tinysrgb&w=1600",
  analytics:
    "https://images.pexels.com/photos/4405384/pexels-photo-4405384.jpeg?auto=compress&cs=tinysrgb&w=1600",
  stockMarket:
    "https://images.pexels.com/photos/36733313/pexels-photo-36733313.jpeg?auto=compress&cs=tinysrgb&w=1600",
  dataResearch:
    "https://images.pexels.com/photos/5439481/pexels-photo-5439481.jpeg?auto=compress&cs=tinysrgb&w=1600",
  collaboration:
    "https://images.pexels.com/photos/7876662/pexels-photo-7876662.jpeg?auto=compress&cs=tinysrgb&w=1600",
  strategy:
    "https://images.pexels.com/photos/6804084/pexels-photo-6804084.jpeg?auto=compress&cs=tinysrgb&w=1600",
  saas:
    "https://images.pexels.com/photos/7109243/pexels-photo-7109243.jpeg?auto=compress&cs=tinysrgb&w=1600",
  itSoftware:
    "https://images.pexels.com/photos/7988745/pexels-photo-7988745.jpeg?auto=compress&cs=tinysrgb&w=1600",
  techAbstract:
    "https://images.pexels.com/photos/37730212/pexels-photo-37730212.jpeg?auto=compress&cs=tinysrgb&w=1600",
  processWorkflow:
    "https://images.pexels.com/photos/7989092/pexels-photo-7989092.jpeg?auto=compress&cs=tinysrgb&w=1600",
  founderOffice:
    "https://images.pexels.com/photos/8204363/pexels-photo-8204363.jpeg?auto=compress&cs=tinysrgb&w=1600",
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

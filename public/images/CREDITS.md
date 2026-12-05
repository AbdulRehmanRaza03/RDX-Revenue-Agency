# Image Credits

This file records the source, photographer, and license for every image used on
the RDX Revenue Agency website. Whenever a new image is added, add its entry
here.

> Current status: the site hotlinks a small set of Unsplash images (for photos)
> and Pexels videos (for the hero background) via `lib/images.ts`. As of this
> audit, no images are yet stored locally in `public/images/`. The owner should
> download optimized WebP/AVIF copies and record them below.

## Planned / required local images

| Slot                  | Target file                                        | Source / search query                      | License        |
| --------------------- | -------------------------------------------------- | ------------------------------------------- | -------------- |
| Team — Taha Asif      | `public/images/team/taha-asif.webp`                | Owner-provided photo (no stock substitute)  | Owner-provided |
| Team — Founder        | `public/images/team/abdul-rehman-raza.webp`        | Owner-provided photo (no stock substitute)  | Owner-provided |
| Team — other members  | `public/images/team/*.webp`                        | Owner-provided photos                       | Owner-provided |
| Services section      | `public/images/services/*.webp`                    | Unsplash: "office team analytics"          | Unsplash License |
| Industries cards      | `public/images/industries/*.webp`                  | Unsplash/Pexels: "technology office", "software development" | Unsplash / Pexels License |
| Blog covers           | `public/images/blog/*.webp`                        | Topic-specific Unsplash/Pexels             | Unsplash / Pexels License |

## Hotlinked assets currently in use (for reference)

- Unsplash images: served from `images.unsplash.com` (see `lib/images.ts`).
- Pexels videos: served from `videos.pexels.com` (hero background).

When localizing, always include descriptive `alt` text, set explicit width/height,
use lazy loading, and keep a consistent aspect ratio and subtle brand overlay for
visual cohesion.

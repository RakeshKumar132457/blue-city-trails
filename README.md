# Blue City Trails — Private Jodhpur Tour Guide

**Live Site:** [https://rakeshkumar132457.github.io/blue-city-trails/](https://rakeshkumar132457.github.io/blue-city-trails/)

A fast, accessible, editorial Next.js website built for private local tours of **Jodhpur, Rajasthan** ("The Blue City"). Designed around Marwar sandstone & indigo aesthetics, an interactive Jodhpur Skyline Daylight Planner, modern CSS scroll-driven motion, and one-tap WhatsApp tour booking.

## Key Features

- **Interactive Hero Atmosphere Switcher & 3D Postcard Deck**: Shift Jodhpur's light live between *05:30 PM Golden Hour*, *07:30 AM Blue Dawn*, and *07:15 PM Lantern Dusk*, paired with a live Jodhpur IST clock.
- **Interactive Jodhpur Skyline Daylight Scrubber & Custom Day Builder**: Scrub a native range timeline from sunrise to twilight to shift the illustrated Jodhpur skyline, glow haveli lanterns, trace an animated custom route across 6 iconic stops, and send the assembled itinerary straight to the booking form.
- **Curated Private Tours & Itinerary Modals**: Filter experiences by theme (*Forts*, *Blue City*, *Desert*, *Full Day*) and open stop-by-stop timelines inside accessible native `<dialog>` modals.
- **Scroll-Snap Photo Gallery, Field Notes & Native FAQ**: Touch- and keyboard-friendly gallery with lightbox zoom, readable travel field notes, and native `<details>` FAQ grouping — zero dead links.
- **Accessible WhatsApp Booking Builder**: Post-interaction validation (`:user-invalid` + ARIA live-region sync) generating a pre-filled `wa.me` inquiry plus one-click copy.
- **Optimized Static Performance**: 14 authentic WebP photographs (~2.4 MB total, down from ~25 MB), zero heavy animation libraries, LCP `fetchPriority="high"`, and automatic GitHub Pages static deployment.

## Quick Customization (Update Guide Contact Info)

Update your real WhatsApp number, phone, email, and brand details once inside [`src/data/jodhpur.ts`](src/data/jodhpur.ts) (`GUIDE_CONFIG`), and every WhatsApp link, call button, and footer detail updates across the entire site.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run typecheck    # Strict TypeScript check
npm run lint         # ESLint check
npm test             # Node unit tests (WhatsApp builder & subpath helper)
npm run build        # Standard Next.js production build
npm run build:pages  # Static export build for GitHub Pages (./out)
```

## Deployment (GitHub Pages)

Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) to export `./out` with the repository subpath automatically configured and publish to GitHub Pages.

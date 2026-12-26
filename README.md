# CROWNEDIA — Outdoor Advertising & Media Website

Next.js 15 App Router website for **CROWNEDIA**, featuring 7 approved outdoor advertising services, 18 verified hoarding locations with an interactive Leaflet + OpenStreetMap map, portfolio gallery with installation video, 23 original client logos, and centralized contact details.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3006](http://localhost:3006).

## Scripts

- `npm run dev` — start development server on port `3006`
- `npm run build` — production build into `out/`. First creates resized copies of every photo in `public/images` (`scripts/optimize-images.mjs`), so always use this instead of `next build`
- `npx tsc --noEmit` — TypeScript type check

## Documentation

Complete implementation documentation is located in [`docs/`](./docs/):

- [Home](./docs/home.md)
- [About](./docs/about.md)
- [Services](./docs/services.md)
- [Locations](./docs/locations.md)
- [Portfolio](./docs/portfolio.md)
- [Clients](./docs/clients.md)
- [Contact](./docs/contact.md)
- [Design System](./docs/design.md)

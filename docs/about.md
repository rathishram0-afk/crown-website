# CROWNEDIA — About (`docs/about.md`)

- **Route:** `/about` (`app/about/page.tsx`)
- **Homepage About Component:** `components/home/AboutSection.tsx`

## Implementation
- Two-column editorial layout inside a glossy Royal Burgundy panel:
  - Left: `/images/about/about-crownedia-billboard.png` (`aspect-[4/3]`, `object-cover`).
  - Center: Thin champagne-gold vertical divider (`scaleY` reveal on desktop).
  - Right: `ABOUT CROWNEDIA` eyebrow, heading (`Chennai's Trusted Outdoor Advertising Partner`), description, `KNOW MORE` button linking to `/about`.
- **Animation:** GSAP + ScrollTrigger timeline (`once: true`), slow fixed-position `clip-path: inset(0 100% 0 0) → inset(0 0% 0 0)` (`1.85s`, `power2.inOut`) with zero scaling/shifting of the image, followed by staggered eyebrow, heading lines, description lines, and CTA. Respects `prefers-reduced-motion`.
- **Responsive:** Stacked full-bleed vertical layout on mobile (`< 1024px`).

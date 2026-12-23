# CROWNEDIA – DESIGN.md

> **Single Source of Truth** for all visual, typographic, spatial, and interactive design decisions across the CROWNEDIA Outdoor Advertising & Media platform.

---

## 1. Brand Identity
- **Brand Name:** CROWNEDIA — Outdoor Advertising & Media
- **Primary Market:** Chennai, Tamil Nadu, India
- **Tagline:** *YOUR BRAND. EVERYWHERE.*
- **Hero Statement:** *MAKE THE CITY LOOK AT your Brand.*

## 2. Visual Theme & Atmosphere
- **Direction:** Royal Burgundy + Champagne Gold + Warm Ivory + Full Glossy Luxury Glass.
- **Character:** International luxury outdoor media agency — deep, polished, reflective surfaces balanced with warm editorial ivory.
- **Balance:** 45% Warm Ivory/White, 25% Royal Burgundy, 15% Dark Wine/Espresso, 10% Champagne Gold, 5% Muted Rose & supporting tones.

## 3. Colour Palette & Semantic Roles
| Token | Hex | Semantic Role |
|---|---|---|
| `--royal-burgundy` | `#541C2D` | Primary brand surface, dark section backgrounds, active states |
| `--deep-burgundy` | `#3B1421` | Glossy navigation bar, elevated dark panels |
| `--dark-wine` | `#281018` | Deepest dark surface, admin sidebar, image backdrops |
| `--champagne-gold` | `#B9955B` | Primary accent, eyebrows, secondary highlights |
| `--metallic-gold` | `#D6B46E` | Glossy gold CTAs, italic serif accents, active borders |
| `--warm-ivory` | `#F8F5F0` | Primary page background |
| `--pure-white` | `#FFFFFF` | Glossy card highlights, dark-surface text |
| `--dark-espresso` | `#241A1E` | Primary body & heading text on light backgrounds |
| `--muted-rose` | `#9C7880` | Decorative rose accents only (3.6:1 on ivory: too low for text) |
| `--gold-text` | `#7A5C2E` | Small gold text on light backgrounds: eyebrows, labels, links (5.7:1 on ivory) |
| `--rose-text` | `#6E4E56` | Secondary/caption text on light backgrounds (6.7:1 on ivory) |

## 4. Typography System
- **Display / Headings:** `Playfair Display` (weights 500, 600, 700, 800; italic for gold editorial emphasis such as *your Brand.*, *near you.*, *Visible.*).
- **Body / UI:** `DM Sans` (weights 400, 500, 600, 700).

## 5. Font Hierarchy
- **Hero H1:** `clamp(40px, 5.2vw, 74px)`, uppercase, `line-height: 1.02`, `letter-spacing: -0.02em`.
- **Section H2:** `text-3xl sm:text-5xl`, `Playfair Display` bold.
- **Card Title:** `text-lg` to `text-xl`, bold.
- **Eyebrow:** `12px`, uppercase, `tracking-[0.2em]`; `#7A5C2E` on light backgrounds, Champagne Gold `#B9955B` on burgundy/dark.
- **Body:** `15px–18px`, `line-height: 1.6`.

## 6. Spacing Scale
- Page container: `max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14`.
- Section vertical rhythm: `py-14` to `py-24`.
- Card internal padding: `p-5` (compact) to `p-8` (feature).

## 7. Grid & Layout Principles
- 12-column responsive grid on desktop (`lg:grid-cols-12`), 4-column service/step grids (`lg:grid-cols-4`), 3-column location/portfolio grids (`lg:grid-cols-3`).
- Locations discovery: 5/7 split (Left: filters + listings, Right: sticky interactive Leaflet map).

## 8. Border Radius System
- **Buttons & Pills:** `rounded-full` (`9999px`).
- **Cards & Panels:** `rounded-2xl` (`16px`) to `rounded-3xl` (`24px`).
- **Inputs & Admin Nav:** `rounded-xl` (`12px`).

## 9. Shadow & Elevation System
- **Light Glossy Card:** `0 12px 36px rgba(40, 16, 24, 0.07), inset 0 1px 0 rgba(255, 255, 255, 0.95)`.
- **Burgundy Panel:** `0 20px 50px rgba(40, 16, 24, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.12)`.
- **Gold CTA:** `0 8px 24px rgba(185, 149, 91, 0.35), inset 0 1px 1px rgba(255, 255, 255, 0.75)`.

## 10. Glossy Glass Effects
- Controlled `backdrop-filter: blur(16px) saturate(140%)`.
- Thin translucent gold/white borders (`rgba(185, 149, 91, 0.22)` on light; `rgba(214, 180, 110, 0.25)` on dark).
- Top-edge specular highlight (`inset 0 1px 0 rgba(255, 255, 255, 0.95)`).

## 11. Navigation Design
- Sticky `.glossy-nav` (`#3B1421` to `#281018` at 92–95% opacity with blur).
- Gold crown logo, white links, `#D6B46E` active pill, `.glossy-gold-btn` `Get a Quote →` CTA.

## 12. Button Design
- **Primary:** `.glossy-gold-btn` (metallic champagne gold gradient, `#241A1E` text, specular top edge).
- **Secondary (Dark):** `.glossy-glass-btn` (translucent white/burgundy glass, white border & text).
- **Secondary (Light):** `#541C2D` solid or `1px solid rgba(36,26,30,0.2)` outline.

## 13. Cards & Panels
- Image-led glossy cards (`.glass-card`) with `overflow-hidden`, `group-hover:scale-105` image zoom, and `-translate-y-1.5` elevation.

## 14. Forms & Input Fields
- `rounded-xl`, `bg-white/80`, `border-[#241A1E]/15`, focus ring `#B9955B`, React Hook Form + Zod validation.

## 15. Tables & Dashboards
- Deep Burgundy `.glossy-burgundy-panel` sidebar with `.glossy-gold-btn` active tab, Warm Ivory `#F8F5F0` workspace, white glossy metric cards.

## 16. Image Treatments
- Next.js `<Image>` with `object-cover`, lazy loading for below-the-fold assets, `priority` for hero/above-the-fold.

## 17. Map UI Styling
- Leaflet + React-Leaflet with OpenStreetMap tiles (no API key). Custom transparent crown pin (`/images/location/crown-map-pin.png`); the selected pin is larger with a champagne-gold glow. Nearby pins fan out at low zoom with dashed `#B9955B` leader lines.
- Site details open in a `.glass-card` side panel (`components/locations/LocationDetailPanel.tsx`), not a map popup. Detail pages use a single-site map that loads when scrolled into view (`components/locations/LocationSiteMap.tsx`).

## 18. Hover States
- Subtle elevation (`-translate-y-1`), brightness lift (`brightness(1.06)`), and border gold accentuation.

## 19. Motion & Animation Guidelines
- Framer Motion for purposeful entrance animations (`opacity` + `y: 10–16px`, `0.45–0.55s easeOut`).
- Respect `prefers-reduced-motion`. No heavy background parallax or flashing.

## 20. Responsive Breakpoints
- Mobile: `360px`, `390px`, `430px` (single-column, Map/List toggle).
- Tablet: `768px`, `1024px`.
- Desktop: `1280px`, `1440px`, `1920px`.

## 21. Accessibility Requirements
- WCAG AA contrast on all text over glass/gradient overlays, semantic HTML (`header`, `main`, `nav`, `footer`), `aria-label` on icon buttons, keyboard-focusable controls.
- Small text on Warm Ivory/white uses `#7A5C2E` (gold) or `#6E4E56` (rose), never `#B9955B` or `#9C7880`, which fail 4.5:1 there. `#B9955B` stays for borders, icons, large display text and text on burgundy (4.75:1).
- Form fields have a `<label htmlFor>`; groups of toggle buttons use `role="group"` + `aria-labelledby` and `aria-pressed`. An `aria-label` must contain the visible text.

## 22. Performance Guidelines
- Avoid applying `backdrop-filter` to full-screen background images; limit blur to cards, navbars, and overlays.

## 23. Do's and Don'ts
- **Do:** Maintain the 45% Ivory / 25% Burgundy / 10% Gold balance.
- **Don't:** Make every section dark, invent real-world coordinates/client logos, or use emojis as UI icons (use `lucide-react`).

## 24. AI Agent Implementation Instructions
- Always reference `DESIGN.md` tokens in `app/globals.css` before creating new components.
- Keep `reference/original-crownedia.html` untouched.

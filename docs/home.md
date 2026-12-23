# CROWNEDIA — Homepage (`docs/home.md`)

- **Route:** `/` (`app/page.tsx`)
- **Layout:** `app/layout.tsx` wraps the site with `Header`, `CrownediaLoader`, and `Footer`.

## Section Order
1. **HeroSection** (`components/home/HeroSection.tsx`)
   - Full-viewport hero (`min-h-[100svh]`) using `/images/hero/crownedia-hero-background.png`.
   - Left-to-right Royal Burgundy readability scrim, badge (`Chennai Outdoor Media`), headline (`MAKE THE CITY LOOK AT your Brand.`), CTA buttons (`Explore Locations` → `/locations`, `Get a Quote` → `/quote`).
2. **FormatShowcase** (`components/home/FormatShowcase.tsx`)
   - Tilted champagne-gold scrolling marquee ticker listing all **7 approved services**: `Auto Panel Branding`, `Bus Shelters Branding`, `Bus Branding`, `Hoarding Advertising`, `Mobile Van Branding`, `Traffic Signage Boards`, `Newspaper Inserts`.
   - **PICK YOUR stage.** interactive 4-service selector (`Hoarding Advertising`, `Auto Panel Branding`, `Bus Shelters Branding`, `Bus Branding`) with unobstructed `/images/services/*-hero.png` preview and link to `/services`.
3. **ClientsMarquee** (`components/home/ClientsMarquee.tsx`)
   - Eyebrow `OUR CLIENTS`, heading `Brands That Trust CROWNEDIA`.
   - Infinite GPU-composited **left-to-right** CSS marquee (`animate-marquee-ltr`, pause-on-hover, `prefers-reduced-motion` support) displaying all **23** original logos from `lib/data/clients.ts` (`aria-hidden="true"` on the cloned loop half).
4. **StatsAndLocations** (`components/home/StatsAndLocations.tsx`)
   - Stats strip (`18 Prime Sites Across Chennai`, `7 Advertising Formats`, `10+ Years in Outdoor Media`, `24/7 Brand Visibility`).
   - 4-column featured **Outdoor Advertising Solutions** service cards (`View All Services` → `/services`).
   - Interactive area-filtered **Find a hoarding near you.** grid of all 18 confirmed sites; each card links to its own detail page (`/locations/[slug]`).
5. **ProcessAndCta** (`components/home/ProcessAndCta.tsx`)
   - Embeds `AboutSection` (`components/home/AboutSection.tsx`) with slow `1.85s` fixed-position `clip-path` image reveal.
   - **Brief to billboard.** 4-step process grid.
   - Burgundy & Gold **Start Your Campaign** CTA card using centralized `SITE_CONTACT` from `lib/utils.ts`.

## Navigation & Footer
- **Header** (`components/layout/Header.tsx`): Sticky glossy Royal Burgundy navbar with transparent standalone golden crown (`/images/brand/crownedia-crown.png?v=3`, source `crownedia-crown.jpeg` preserved), `CROWNEDIA` wordmark, `OUTDOOR ADVERTISING & MEDIA` subtitle, 7 desktop links, mobile drawer.
- **Footer** (`components/layout/Footer.tsx`): 4-column layout using centralized `SITE_CONTACT` (`tel:+917845399140`, `mailto:crownindia@gmail.com`, `https://crownedia.com/`). Office address hidden while empty.
- **Loading Intro** (`components/layout/CrownediaLoader.tsx`): On the homepage only, plays `/videos/Create_website_loading_animation_d986ad9d_1080p-transparent.webm` (`6.74 MB`) at `1.08x` over `#541C2D` with smooth opacity fade-out and `12s` safety fallback. Shown once per browser, then skipped for 24 hours (`lib/utils/intro.ts`: timestamp in `localStorage`, plus an inline `<head>` script that hides the overlay before first paint for returning visitors). The video is only requested when it will play.

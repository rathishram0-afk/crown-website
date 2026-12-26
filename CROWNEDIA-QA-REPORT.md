# CROWNEDIA – Production QA & Chrome DevTools Audit Report

- **Date:** 2026-12-12
- **Browser / Tooling:** Chrome DevTools MCP (`chrome-devtools-mcp`) + Lighthouse
- **Server URL:** `http://localhost:3006/`

---

## 1. Lighthouse & Core Web Vitals (Desktop)
| Category | Baseline | After Fixes |
|---|---|---|
| **Accessibility** | 92 | **96** |
| **Best Practices** | n/a (404 console error) | **100** |
| **SEO** | 75 | **91** |
| **Agentic Browsing** | 25 | **100** |
| **CLS** | 0.042 | **0.041** (Target ≤ 0.1 ✅) |

---

## 2. Route Inventory
- `/` (Homepage + `CrownediaLoader` transparent WebM)
- `/about`
- `/services` & `/services/[slug]` (21 services)
- `/locations` & `/locations/[slug]` (6 demo Chennai locations + Google Maps)
- `/portfolio`
- `/clients`
- `/contact`
- `/quote`
- `/admin`
- `/sitemap.xml`, `/robots.txt`

---

## 3. Issues Fixed (P1)
1. **`/favicon.ico` 404 Console Error (`errors-in-console`):**
   - **Root Cause:** Missing favicon asset caused `404 Not Found` on every page load.
   - **Fix:** Added `app/icon.svg` (gold CROWNEDIA crown on `#541C2D` Royal Burgundy).
   - **Verification:** Best Practices score rose to **100** with **0 console errors**.
2. **Touch Target Size (`target-size`):**
   - **Root Cause:** Area filter pills in `StatsAndLocations.tsx` (`21.2px` height) and footer links in `Footer.tsx` (`17.6px` height) were below the `24px` minimum.
   - **Fix:** Updated pills to `py-2.5 min-h-[38px]` and footer links to `inline-block py-1.5`.
   - **Verification:** `target-size` audit passed; Accessibility rose from **92** to **96**.

---

## 4. Remaining P2 Recommendations
1. **WCAG AA Color Contrast (`color-contrast`):** On `#F8F5F0` Warm Ivory, `#B9955B` (2.57:1) and `#9C7880` (3.56:1) are below 4.5:1 for small text. Darken small-text variants slightly (e.g., `#7A5C2E` / `#6E4E56`) while keeping `#B9955B` for borders and large accents.
2. **Horizontal Overflow on `/`:** Wrap the rotated marquee in `FormatShowcase.tsx` (or `<main>`) with `overflow-x-hidden` to eliminate the `20.8px` horizontal scroll.
3. **Environment Keys:** Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` in `.env.local` for live database and map rendering.

---

## 5. Status Update — 2026-12-23
Re-checked on a production build (`next start`), mobile Lighthouse 12.

**Route inventory now:** `/services` & `/services/[slug]` (7 services); `/locations` & `/locations/[slug]` (18 confirmed sites, Leaflet + OpenStreetMap; no Google Maps).

| P2 item | Status |
|---|---|
| 1. Colour contrast | **Fixed.** Small text on light backgrounds moved to `#7A5C2E` / `#6E4E56` (see `DESIGN.md` §3). Accessibility: `/` 95→100, `/about` 96→100, `/clients` 94→100, `/contact` 96→100, `/locations` 92→96, `/locations/[slug]` 96→100, `/portfolio` 95→100, `/quote` 87→100, `/services` 96→100, `/services/[slug]` 96→100. Also fixed: quote form labels, heading order, image alt text, an aria-label mismatch. Remaining: overlapping map pins on `/locations` (`target-size`). |
| 2. Horizontal overflow on `/` | **Resolved.** Page width equals viewport at 390 px on `/`, `/locations`, `/locations/[slug]`, `/quote`, `/portfolio`. |
| 3. Environment keys | **Open.** Needs the project's Supabase URL and anon key in `.env.local`. The Google Maps key is no longer needed (Leaflet). |

**Security (2026-12-23):** `npm audit` 0 vulnerabilities (postcss override, zod 4); security headers added; image optimizer limited to local images; `/admin` behind Basic Auth (`ADMIN_USERNAME` / `ADMIN_PASSWORD`, 404 in production when unset); `supabase/migrations/0002_security_hardening.sql` tightens enquiry inserts and `is_admin()`.

**Migration 0002 check (2026-12-23):** run against a local PostgreSQL 18 database loaded with `0001` plus stand-ins for Supabase's `anon`/`authenticated` roles and `auth` schema; it applies cleanly and re-runs cleanly.

| As the anonymous visitor role | Result |
|---|---|
| Insert with the longest real site label (65 chars), an empty locations list, 20 services, an 80-char item | Accepted |
| Item over the limit (81-char service, 121-char location, also across a line break), a 1 MB item, a number or object as an item, 21 services, a non-array | Rejected by `enquiries_field_lengths` |
| Set `status` other than `New` | Rejected by row-level security |
| Write `internal_notes`; read `enquiries` or `profiles` | Permission denied |

Still to do: apply it to the real Supabase project once it is connected (item 3).

---

## 6. Status Update — 2026-12-26
Checked on a production build (`npm run build`, static export) in desktop Chrome at 390 px and 1366 px. No failed requests, page errors or horizontal overflow on the 8 pages measured. Not tested on a physical phone; Lighthouse was not re-run.

**Data downloaded per page, scrolled to the bottom (gzip on)**

| Page | Mobile before | Mobile after | Laptop before | Laptop after |
|---|---|---|---|---|
| `/` | 6790 KB | 2106 KB | 7559 KB | 2602 KB |
| `/locations` | 4891 KB | 980 KB | 4853 KB | 750 KB |
| `/portfolio` | 2299 KB | 1420 KB | 2299 KB | 1050 KB |
| `/services` | 2048 KB | 1096 KB | 2048 KB | 851 KB |
| `/clients` | 2237 KB | 907 KB | 2237 KB | 937 KB |

| Client request | Status |
|---|---|
| 1. Email `crownediaa@gmail.com` | Done |
| 2. Mobile layout | Done |
| 3. Map of all sites | Done (18 sites, plus a swipeable list on phones) |
| 4. Remove "7 advertising services" wording | Done |
| 5. 25+ years | Done |
| 6. Alternate hoarding photos by touch | Done; `chengalpattu-bridge-thiruporur` has only one photo |
| 7. Portfolio video shape | Done (9:16) |
| 8. Smaller crown logo | Done |
| 9. Portfolio space and photo layout | Done |

**Admin (replaces the 2026-12-23 note):** a static export cannot run middleware, so Basic Auth was removed. `/admin` is now `page.dev.tsx`: available in `npm run dev` only and absent from production builds.

**Open:** set `metadataBase` to the live domain (social previews currently use `localhost:3000`); Supabase keys (section 4, item 3).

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

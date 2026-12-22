# CROWNEDIA — Locations (`docs/locations.md`)

- **Route:** `/locations` (`app/locations/page.tsx`)
- **Single Source of Truth:** `lib/data/locations.ts` (`CONFIRMED_LOCATIONS`, **18** records: `loc-01`–`loc-18`)
- **Display Title Helper:** `lib/utils/locationDisplay.ts` (`getLocationDisplay`, `getLocationLabel`, `getLocationQuoteHref`). Location `name`s are public-safe: nearby business names for `loc-01`–`loc-05` were removed from the data and live only in the Excel workbooks.
- **Components:** `components/maps/LeafletLocationsMap.tsx`, `components/maps/LeafletMapInner.tsx`, `components/locations/LocationDetailPanel.tsx`

## Detail Pages (`/locations/[slug]`)
- **Route:** `app/locations/[slug]/page.tsx` — statically generated for all **18** `CONFIRMED_LOCATIONS` (`dynamicParams = false`, unknown slugs 404). Matches the URLs in `app/sitemap.ts`.
- **Content:** photo strip (CSS scroll-snap swipe on mobile, hero + thumbnails on desktop), monthly rate incl. GST, specs, availability, address, single-site Leaflet map (`components/locations/LocationSiteMap.tsx`, loaded only when scrolled near), and 3 nearest sites for internal linking.
- **Slugs** for `loc-01`–`loc-05` are neutral (`mambakkam-junction-towards-kolathur`, `mambakkam-junction-towards-vandalur`, `kalavakkam-thiruporur-25x25`, `kalavakkam-pushpadruma-18x25`, `kalavakkam-thiruporur-30x25`).
- **Quote links** use `getLocationQuoteHref` (`/quote?location=<slug>`); the quote form saves `getLocationLabel` (`<display title> · <dimensions>`, unique per site) in `preferred_locations`.
- Linked from the `/locations` side panel ("View Full Details") and every homepage location card.
- **Mobile:** sticky Call + "Enquire about this site" bar; `body:has([data-sticky-cta])` in `globals.css` pads the footer clear of it.

## Map Integration
- **Library:** Leaflet + React-Leaflet + OpenStreetMap tiles (`updateWhenZooming={false}`, `updateWhenIdle={true}`, `keepBuffer={2}`).
- **Markers:** Custom transparent crown pin (`/images/location/crown-map-pin.png?v=2`), no permanent labels; selected marker highlights in champagne-gold glow (`40×52` vs `34×45`).
- **Focus & Zoom:** Smooth `map.flyTo` (`0.55s`) with `map.stop()` before each transition to prevent overlap. Uses `zoom: 16` for verified GPS coordinates.
- **Data:** All **18** records carry `coordinatesVerified: true` (sourced from Google GPS Map Camera overlays in `Current Vacant List (08.12.2026).pptx`), exact street addresses, Excel technical fields (`mediaType`, `widthFt`, `heightFt`, auto-calculated `Sq.Ft`, `lighting`, `availability`, `costPerMonth`, `costWithGstPerMonth`), and mapped `.jpg` + **37** extracted WebP billboard photos (`public/images/locations/` + `location-extraction-manifest.json`).

## Audit Workbooks
- `CROWNEDIA_FINAL_LOCATION_VERIFICATION.xlsx` (5 sheets — 18/18 verified, 0 mismatches)
- `CROWNEDIA_CURRENT_VACANT_LIST_RECHECK.xlsx` (6 sheets — 0 new locations beyond `loc-01`–`loc-18`)

# CROWNEDIA — Locations (`docs/locations.md`)

- **Route:** `/locations` (`app/locations/page.tsx`)
- **Single Source of Truth:** `lib/data/locations.ts` (`CONFIRMED_LOCATIONS`, **18** records: `loc-01`–`loc-18`)
- **Display Title Helper:** `lib/utils/locationDisplay.ts` (`getLocationDisplay` hides nearby business names on `loc-01`–`loc-05` cards & panel)
- **Components:** `components/maps/LeafletLocationsMap.tsx`, `components/maps/LeafletMapInner.tsx`, `components/locations/LocationDetailPanel.tsx`

## Map Integration
- **Library:** Leaflet + React-Leaflet + OpenStreetMap tiles (`updateWhenZooming={false}`, `updateWhenIdle={true}`, `keepBuffer={2}`).
- **Markers:** Custom transparent crown pin (`/images/location/crown-map-pin.png?v=2`), no permanent labels; selected marker highlights in champagne-gold glow (`40×52` vs `34×45`).
- **Focus & Zoom:** Smooth `map.flyTo` (`0.55s`) with `map.stop()` before each transition to prevent overlap. Uses `zoom: 16` for verified GPS coordinates.
- **Data:** All **18** records carry `coordinatesVerified: true` (sourced from Google GPS Map Camera overlays in `Current Vacant List (08.12.2026).pptx`), exact street addresses, Excel technical fields (`mediaType`, `widthFt`, `heightFt`, auto-calculated `Sq.Ft`, `lighting`, `availability`, `costPerMonth`, `costWithGstPerMonth`), and mapped `.jpg` + **37** extracted WebP billboard photos (`public/images/locations/` + `location-extraction-manifest.json`).

## Audit Workbooks
- `CROWNEDIA_FINAL_LOCATION_VERIFICATION.xlsx` (5 sheets — 18/18 verified, 0 mismatches)
- `CROWNEDIA_CURRENT_VACANT_LIST_RECHECK.xlsx` (6 sheets — 0 new locations beyond `loc-01`–`loc-18`)

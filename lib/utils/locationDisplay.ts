import { InventoryLocation } from "@/lib/data/locations";

/**
 * Public title/subtitle for a site. Location names in `lib/data/locations.ts`
 * are public-safe (no nearby business names), so this reads them directly.
 */
export function getLocationDisplay(loc: InventoryLocation): {
  title: string;
  subtitle: string;
} {
  return {
    title: loc.name,
    subtitle: loc.direction || loc.locationDetail,
  };
}

/**
 * Unique, public-safe label for a site (display title + size). Used as the value
 * saved in quote enquiries; titles alone repeat (e.g. two "Mambakkam Junction" sites).
 */
export function getLocationLabel(loc: InventoryLocation): string {
  return `${getLocationDisplay(loc).title} · ${loc.dimensions}`;
}

/** Quote-form link for a site. Uses the slug so business names never appear in URLs. */
export function getLocationQuoteHref(loc: InventoryLocation): string {
  return `/quote?location=${encodeURIComponent(loc.slug)}`;
}

import { InventoryLocation } from "@/lib/data/locations";

const BUSINESS_NAME_OVERRIDES: Record<
  string,
  { title: string; subtitle: string }
> = {
  "loc-01": {
    title: "Mambakkam Junction",
    subtitle: "Towards Kolathur",
  },
  "loc-02": {
    title: "Mambakkam Junction",
    subtitle: "Towards Vandalur",
  },
  "loc-03": {
    title: "Thiruporur (Kalavakkam)",
    subtitle: "Towards Kelambakkam",
  },
  "loc-04": {
    title: "Kalavakkam (Near Pushpadruma Apart)",
    subtitle: "Towards Kelambakkam",
  },
  "loc-05": {
    title: "Thiruporur (Kalavakkam)",
    subtitle: "Towards Kelambakkam",
  },
};

export function getLocationDisplay(loc: InventoryLocation): {
  title: string;
  subtitle: string;
} {
  const override = BUSINESS_NAME_OVERRIDES[loc.id];
  if (override) return override;

  return {
    title: loc.name,
    subtitle: loc.direction || loc.locationDetail,
  };
}

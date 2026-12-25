import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const SITE_CONTACT = {
  brand: "CROWNEDIA",
  tagline: "YOUR BRAND. EVERYWHERE.",
  phones: ["7845399140"],
  primaryPhone: "7845399140",
  telHref: "tel:+917845399140",
  whatsappUrl: "https://wa.me/917845399140",
  emails: ["crownediaa@gmail.com"],
  primaryEmail: "crownediaa@gmail.com",
  address: "",
  city: "",
  website: "https://crownedia.com/",
};

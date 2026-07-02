import type { Painting, Settings } from "./paintings";

/**
 * The starter catalogue, written to data/paintings.json on first run and then
 * editable from the admin.
 */
export const seedPaintings: Painting[] = [
  {
    id: "unruffled",
    slug: "unruffled",
    title: "Unruffled",
    year: 2026,
    medium: "Acrylic on canvas",
    dimensions: "24 × 24 in",
    orientation: "square",
    availability: "available",
    currency: "usd",
    images: [],
    story:
      "A great horned owl holds its post on a saguaro, entirely unbothered, while the sky behind it melts into cotton candy pink. Original piece, made by hand.",
    featured: true,
    order: 0,
    tones: ["#d94f70", "#faf3ea"],
  },
];

export const defaultSettings: Settings = {
  currency: "usd",
  shippingCents: 2500,
  freeShippingOverCents: 150000,
  processingTime: "Ships in 5–7 business days",
  allowedCountries: ["US", "CA", "GB", "AU"],
};

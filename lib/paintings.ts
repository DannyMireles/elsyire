/**
 * Painting model + pure, client-safe helpers.
 *
 * Persistence (reads/writes, uploads) lives in `lib/store.ts` (server only).
 * The seed catalogue lives in `lib/seed.ts`.
 */

export type Orientation = "portrait" | "landscape" | "square";
export type Availability = "available" | "sold" | "commission";

export interface Painting {
  id: string;
  slug: string;
  title: string;
  year?: number;
  medium?: string;
  dimensions?: string;
  orientation: Orientation;
  availability: Availability;
  /** Price in the smallest currency unit (cents). Undefined = "inquire". */
  priceCents?: number;
  currency: string;
  /** Image URLs; the first is the main image. Empty falls back to placeholder. */
  images: string[];
  story?: string;
  featured: boolean;
  /** Manual sort order (ascending). */
  order: number;
  /** Two hex tones used to generate the placeholder art (see `npm run art`). */
  tones?: [string, string];
}

export interface Settings {
  currency: string;
  /** Flat shipping in cents. */
  shippingCents: number;
  /** Orders at/above this (cents) ship free. null = never. */
  freeShippingOverCents: number | null;
  processingTime: string;
  /** ISO country codes Stripe will collect a shipping address for. */
  allowedCountries: string[];
}

/** Aspect ratios keep the gallery lively without a hard masonry library. */
export const aspectFor: Record<Orientation, string> = {
  portrait: "3 / 4",
  landscape: "4 / 3",
  square: "1 / 1",
};

/** Falls back to the generated placeholder if no real photo is set. */
export function imageFor(p: Pick<Painting, "images" | "slug">): string {
  return p.images?.[0] ?? `/paintings/${p.slug}.svg`;
}

export function isPlaceholder(src: string): boolean {
  return src.endsWith(".svg");
}

/** e.g. 145000 → "$1,450". Returns null when there's no price. */
export function formatPrice(p: Pick<Painting, "priceCents" | "currency">): string | null {
  if (p.priceCents == null) return null;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: (p.currency || "usd").toUpperCase(),
    maximumFractionDigits: p.priceCents % 100 === 0 ? 0 : 2,
  }).format(p.priceCents / 100);
}

export const AVAILABILITY_LABEL: Record<Availability, string> = {
  available: "Available",
  sold: "Sold",
  commission: "Commission",
};

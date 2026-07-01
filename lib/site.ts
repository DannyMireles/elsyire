/**
 * Single source of truth for brand + contact details.
 *
 * ▸ REPLACE the placeholder handles / email below with Elsy's real accounts.
 *   Everything on the site (nav, footer, contact page) reads from here, so one
 *   edit updates the whole thing.
 */
export const site = {
  brand: "elsy ire",
  artist: "Elsy",
  tagline: "Made by hand.",
  intro: "Original paintings by Elsy.",
  location: "Original paintings, made to order",
  email: "hello@elsyire.com",

  // ↓↓↓ placeholders — swap for the real ones ↓↓↓
  socials: [
    { label: "Instagram", handle: "@elsy.ire", href: "https://instagram.com/elsy.ire" },
    { label: "Pinterest", handle: "elsyire", href: "https://pinterest.com/elsyire" },
    { label: "TikTok", handle: "@elsy.ire", href: "https://tiktok.com/@elsy.ire" },
  ],
} as const;

export type Social = (typeof site.socials)[number];

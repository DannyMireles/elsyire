/**
 * Single source of truth for brand + contact details.
 */
export const site = {
  brand: "Elsy Aria",
  artist: "Elsy",
  tagline: "Paintings made slowly, by hand, of the things outside worth looking at twice.",
  intro: "Elsy Aria: paintings made slowly, by hand, of the things outside worth looking at twice.",
  location: "Nature brought indoors",
  email: "hello@elsyaria.com",

  socials: [
    { label: "Instagram", handle: "@elsy.aria", href: "https://instagram.com/elsy.aria" },
    { label: "Pinterest", handle: "elsyaria", href: "https://pinterest.com/elsyaria" },
    { label: "TikTok", handle: "@elsy.aria", href: "https://tiktok.com/@elsy.aria" },
  ],
} as const;

export type Social = (typeof site.socials)[number];

import "server-only";
import Stripe from "stripe";

/**
 * Returns a Stripe client, or null when no key is configured — so the whole
 * site runs happily before Elsy adds her API keys. Add STRIPE_SECRET_KEY to
 * .env.local to switch the "Buy" buttons on.
 */
let cached: Stripe | null | undefined;

export function getStripe(): Stripe | null {
  if (cached !== undefined) return cached;
  const key = process.env.STRIPE_SECRET_KEY;
  cached = key ? new Stripe(key) : null;
  return cached;
}

export const checkoutEnabled = () => Boolean(process.env.STRIPE_SECRET_KEY);

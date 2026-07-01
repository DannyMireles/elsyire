import { NextResponse } from "next/server";
import type Stripe from "stripe";

import { getStripe } from "@/lib/stripe";
import { getPaintingBySlug, getSettings } from "@/lib/store";
import { imageFor, isPlaceholder } from "@/lib/paintings";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json({ error: "Checkout isn’t set up yet." }, { status: 400 });
  }

  let slug = "";
  try {
    ({ slug } = await req.json());
  } catch {}

  const piece = await getPaintingBySlug(slug);
  if (!piece) {
    return NextResponse.json({ error: "Piece not found." }, { status: 404 });
  }
  if (piece.availability !== "available" || piece.priceCents == null) {
    return NextResponse.json({ error: "This piece isn’t available." }, { status: 400 });
  }

  const settings = await getSettings();
  const currency = piece.currency || settings.currency;
  const origin =
    req.headers.get("origin") ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    new URL(req.url).origin;

  // Stripe wants absolute, non-SVG image URLs — skip the generated placeholders.
  // Uploaded images may already be absolute (Vercel Blob) or a local path.
  const img = imageFor(piece);
  const images = isPlaceholder(img) ? [] : [img.startsWith("http") ? img : origin + img];

  const free =
    settings.freeShippingOverCents != null && piece.priceCents >= settings.freeShippingOverCents;
  const shippingAmount = free ? 0 : settings.shippingCents;

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency,
          unit_amount: piece.priceCents,
          product_data: {
            name: piece.title,
            description: piece.dimensions || undefined,
            images,
          },
        },
      },
    ],
    shipping_address_collection: {
      allowed_countries:
        settings.allowedCountries as Stripe.Checkout.SessionCreateParams.ShippingAddressCollection.AllowedCountry[],
    },
    shipping_options: [
      {
        shipping_rate_data: {
          type: "fixed_amount",
          fixed_amount: { amount: shippingAmount, currency },
          display_name: free ? "Free shipping" : "Standard shipping",
        },
      },
    ],
    metadata: { slug: piece.slug },
    success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/gallery`,
  });

  return NextResponse.json({ url: session.url });
}

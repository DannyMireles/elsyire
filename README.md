# elsy ire

A calm, artsy portfolio **and shop** for **Elsy's** original paintings.
Next.js (App Router) · Tailwind v4 · Motion · Lenis · Stripe.

```bash
npm run dev     # http://localhost:3000   (studio at /admin)
npm run build   # production build
npm run art     # regenerate placeholder artwork
```

## The feel

- **Brush cursor** — a soft, uneven bristle brush trails the pointer and lifts
  off when still (`components/PaintCursor.tsx`). Off on touch + reduced-motion.
- **Smooth inertial scrolling** (Lenis) and **everything reveals on scroll**
  (`components/Reveal.tsx`). The hero shows a **living wall** that cross-fades
  through the featured pieces so real work appears instantly.
- Earthy brand palette (cream, cocoa brown, berry, mauve, olive, gold) from the
  brand guide. Tokens live in `app/globals.css` under `@theme`.
- The **bird submark** ([components/BirdMark.tsx](components/BirdMark.tsx)) sits beside the wordmark
  and is the favicon (`app/icon.svg`).
- Fonts: **Fraunces** (display), **Jost** (UI), **Caveat** (the wordmark).

## Selling art — the studio at `/admin`

Log in at **/admin** (password = `ADMIN_PASSWORD`). From there you can:

- **Add / edit / delete** pieces, upload a main image + extra photos
- **Feature** pieces (★) — these fill the home-page showcase
- **Reorder** the collection (↑ ↓)
- Set **price, medium, size, availability** (available / sold / commission)
- Configure **shipping & delivery** under **Settings**

Data is stored in `data/*.json`; uploads land in `public/uploads/` (both
gitignored). Everything goes through `lib/store.ts` — swap that one file for a
database + Vercel Blob to run on serverless in production.

## Payments (Stripe)

Add keys to `.env.local` to turn the lightbox **“Inquire”** into **“Buy”**:

```
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...          # from `stripe listen`
```

- Buy → `POST /api/checkout` → Stripe Checkout (shipping collected from Settings)
- `POST /api/stripe/webhook` marks a piece **sold** after payment
- Without keys, the whole site still runs — buttons stay as “Inquire”.

Local webhook testing:
```
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

## Storage

Everything (catalogue, settings, uploaded images) goes through `lib/store.ts`,
which auto-selects a backend:

- **Local files** (`/data/*.json` + `/public/uploads`) — used in dev, no config.
- **Vercel Blob** — used automatically when `BLOB_READ_WRITE_TOKEN` is set.

## Deploy to Vercel

Because Vercel's filesystem is ephemeral, uploads + edits must live in Blob:

1. `git init && git add . && git commit -m "elsy ire"` then push to GitHub.
2. Import the repo at vercel.com → New Project.
3. **Storage → Create → Blob store**, link it to the project. This injects
   `BLOB_READ_WRITE_TOKEN` automatically — the store switches to Blob on deploy.
4. Add env vars (Project → Settings → Environment Variables):
   - `ADMIN_PASSWORD`, `SESSION_SECRET` (generate one — see `.env.example`)
   - `NEXT_PUBLIC_SITE_URL` = your production URL
   - optional: `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`
5. Deploy. If using Stripe, add a webhook endpoint pointing at
   `https://<your-domain>/api/stripe/webhook` and paste its signing secret into
   `STRIPE_WEBHOOK_SECRET`.

The generated placeholder art (`public/paintings/*.svg`) ships with the repo, so
the gallery looks complete on first deploy — real uploads replace them per piece.

## Configure

1. **Login + secret** → `.env.local` (`ADMIN_PASSWORD`, `SESSION_SECRET`). See `.env.example`.
2. **Social handles + email** → `lib/site.ts` (placeholders to replace).
3. **Real photos** → upload via the studio, or drop files in `public/paintings/`
   and set `image` in the seed. Placeholders regenerate with `npm run art`.
4. **Logo** → the `elsy ire` wordmark is live text (`components/Logo.tsx`); swap
   for a transparent PNG/SVG anytime.

## Structure

```
app/
  (site)/        public site — home, gallery, about, contact, checkout/success
  admin/         studio — login, dashboard, new/edit, settings
  api/           checkout + stripe webhook
components/       Nav, Footer, Hero, GalleryGrid, PaintingCard, Lightbox,
                  PaintCursor, Reveal, ContactForm, Logo, admin/*
lib/              paintings (model+helpers), seed, store, auth, actions, stripe, site
proxy.ts          gates /admin (Next 16 proxy convention)
```

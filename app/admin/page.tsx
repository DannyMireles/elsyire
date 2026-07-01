import Link from "next/link";
import Image from "next/image";

import AdminHeader from "@/components/admin/AdminHeader";
import DeleteButton from "@/components/admin/DeleteButton";
import ToastOnMount from "@/components/ui/ToastOnMount";
import { movePiece, toggleFeatured } from "@/lib/actions";
import { AVAILABILITY_LABEL, formatPrice, imageFor, isPlaceholder } from "@/lib/paintings";
import { listPaintings } from "@/lib/store";
import { checkoutEnabled } from "@/lib/stripe";

// The studio always reflects the current catalogue.
export const dynamic = "force-dynamic";

export default async function AdminDashboard({
  searchParams,
}: {
  searchParams: Promise<{ toast?: string }>;
}) {
  const paintings = await listPaintings();
  const stripeOn = checkoutEnabled();
  const { toast } = await searchParams;

  return (
    <>
      <ToastOnMount message={toast} />
      <AdminHeader />
      <main className="mx-auto max-w-5xl px-5 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-4xl text-ink">Your pieces</h1>
            <p className="mt-2 text-sm text-ink-soft">
              {paintings.length} in the collection · drag order with ↑ ↓ · ★ marks the home
              showcase
            </p>
          </div>
          <Link
            href="/admin/new"
            className="rounded-full bg-ink px-6 py-3 text-sm text-paper transition-colors hover:bg-berry-deep"
          >
            + New piece
          </Link>
        </div>

        {!stripeOn && (
          <p className="mt-6 rounded-lg border border-berry/30 bg-mauve/30 px-4 py-3 text-sm text-ink-soft">
            Stripe isn’t connected yet — “Buy” buttons stay as “Inquire”. Add{" "}
            <code>STRIPE_SECRET_KEY</code> to <code>.env.local</code> to start taking payments.
          </p>
        )}

        <ul className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
          {paintings.map((p, i) => {
            const price = formatPrice(p);
            const img = imageFor(p);
            return (
              <li key={p.id} className="flex items-center gap-4 py-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded bg-paper-deep">
                  <Image
                    src={img}
                    alt={p.title}
                    fill
                    unoptimized={isPlaceholder(img)}
                    sizes="64px"
                    className="object-cover"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="truncate font-display text-lg text-ink">{p.title}</span>
                    {p.featured && <span className="text-berry" title="Featured">★</span>}
                  </div>
                  <p className="truncate text-sm text-ink-faint">
                    {AVAILABILITY_LABEL[p.availability]}
                    {price ? ` · ${price}` : ""}
                    {p.dimensions ? ` · ${p.dimensions}` : ""}
                  </p>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  {/* reorder */}
                  <div className="flex flex-col">
                    <form action={movePiece}>
                      <input type="hidden" name="id" value={p.id} />
                      <input type="hidden" name="dir" value="up" />
                      <button
                        type="submit"
                        disabled={i === 0}
                        className="leading-none text-ink-faint hover:text-ink disabled:opacity-30"
                        aria-label="Move up"
                      >
                        ↑
                      </button>
                    </form>
                    <form action={movePiece}>
                      <input type="hidden" name="id" value={p.id} />
                      <input type="hidden" name="dir" value="down" />
                      <button
                        type="submit"
                        disabled={i === paintings.length - 1}
                        className="leading-none text-ink-faint hover:text-ink disabled:opacity-30"
                        aria-label="Move down"
                      >
                        ↓
                      </button>
                    </form>
                  </div>

                  {/* feature toggle */}
                  <form action={toggleFeatured}>
                    <input type="hidden" name="id" value={p.id} />
                    <input type="hidden" name="featured" value={(!p.featured).toString()} />
                    <button
                      type="submit"
                      className="text-ink-soft transition-colors hover:text-berry"
                      title={p.featured ? "Unfeature" : "Feature on home"}
                    >
                      {p.featured ? "★" : "☆"}
                    </button>
                  </form>

                  <Link
                    href={`/admin/edit/${p.id}`}
                    className="text-ink-soft transition-colors hover:text-ink"
                  >
                    Edit
                  </Link>
                  <DeleteButton id={p.id} title={p.title} />
                </div>
              </li>
            );
          })}
        </ul>

        {paintings.length === 0 && (
          <p className="mt-10 text-center text-ink-soft">
            No pieces yet — <Link href="/admin/new" className="link-underline text-berry-deep">add your first</Link>.
          </p>
        )}
      </main>
    </>
  );
}

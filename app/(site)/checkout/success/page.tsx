import Link from "next/link";

import { site } from "@/lib/site";

export const metadata = { title: "Thank you" };

export default function CheckoutSuccessPage() {
  return (
    <section className="shell flex min-h-[70svh] flex-col items-center justify-center py-32 text-center">
      <p className="eyebrow">Order received</p>
      <h1 className="mt-5 text-[clamp(2.25rem,6vw,4rem)]">
        Thank you — it&apos;s <span className="italic text-berry">yours</span>.
      </h1>
      <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
        A confirmation is on its way to your inbox. {site.artist} will be in touch about
        packing and delivery. Thank you for giving a piece a home.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link
          href="/gallery"
          className="rounded-full bg-ink px-7 py-3.5 text-sm text-paper transition-colors hover:bg-berry-deep"
        >
          Back to the collection
        </Link>
        <a href={`mailto:${site.email}`} className="link-underline px-1 py-3.5 text-sm text-ink-soft hover:text-ink">
          {site.email}
        </a>
      </div>
    </section>
  );
}

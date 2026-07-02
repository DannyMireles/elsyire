import Link from "next/link";

import Hero from "@/components/Hero";
import GalleryGrid from "@/components/GalleryGrid";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { listPaintings, listFeatured } from "@/lib/store";
import { site } from "@/lib/site";

export default async function Home() {
  const all = await listPaintings();
  const featured = await listFeatured();
  const heroPieces = featured.length ? featured : all.slice(0, 4);
  const selected = all.slice(0, 6);
  const checkoutEnabled = Boolean(process.env.STRIPE_SECRET_KEY);

  return (
    <>
      <Hero pieces={heroPieces} />

      {/* Selected work */}
      <section id="work" className="shell scroll-mt-28 py-24 md:py-32">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <SectionHeader eyebrow="First piece from the studio" title="Unruffled" />
          <Reveal delay={0.1}>
            <Link href="/gallery" className="link-underline text-sm text-ink-soft hover:text-berry">
              View the piece →
            </Link>
          </Reveal>
        </div>

        <GalleryGrid items={selected} priorityCount={3} checkoutEnabled={checkoutEnabled} />
      </section>

      {/* About teaser */}
      <section className="bg-paper-deep/50 py-24 md:py-32">
        <div className="shell grid items-center gap-12 md:grid-cols-[1.1fr_1fr] md:gap-20">
          <Reveal>
            <p className="eyebrow">The artist</p>
            <h2 className="mt-4 text-[clamp(2rem,5vw,3.5rem)]">
              Hello, I&apos;m {site.artist}.
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
              I paint animals, trees, flowers - nature brought indoors. Colorado
              mountains shaped the habit; Texas sunsets keep it going.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-block link-underline text-sm text-ink hover:text-berry"
            >
              Read the full story →
            </Link>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="border-l-2 border-berry pl-6">
              <p className="font-display text-2xl leading-relaxed text-ink md:text-3xl">
                Animals, trees, flowers, and the colors outside worth bringing in.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="shell py-28 text-center md:py-36">
        <Reveal>
          <p className="eyebrow">Commissions open</p>
          <h2 className="mx-auto mt-5 max-w-3xl text-[clamp(2.25rem,6vw,4.5rem)]">
            Have a wall that could use a friend?
          </h2>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-berry px-8 py-4 text-sm text-paper transition-colors hover:bg-berry-deep"
            >
              Commission a piece →
            </Link>
            <a
              href={`mailto:${site.email}`}
              className="link-underline px-2 py-4 text-sm text-ink-soft hover:text-berry"
            >
              {site.email}
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}

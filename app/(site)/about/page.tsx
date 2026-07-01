import type { Metadata } from "next";
import Link from "next/link";

import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.artist}, the painter behind ${site.brand}.`,
};

const PROCESS = [
  {
    step: "01",
    title: "A sketch, first",
    body: "Every piece starts loose — a posture, a scarf, a feeling of somewhere cold and kind.",
  },
  {
    step: "02",
    title: "Built in layers",
    body: "Colour goes down warm to cool, thin to thick, until the character starts to look back at you.",
  },
  {
    step: "03",
    title: "Framed to stay",
    body: "Finished, sealed, and framed by hand so it arrives ready for the wall it was made for.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-36 md:pt-44">
      {/* Intro */}
      <section className="shell grid gap-12 md:grid-cols-[1.2fr_1fr] md:gap-20">
        <Reveal>
          <p className="eyebrow">About</p>
          <h1 className="mt-4 text-[clamp(2.5rem,7vw,5rem)] leading-[0.98]">
            Hello, I&apos;m{" "}
            <span className="font-hand text-berry-deep">{site.artist}</span>.
          </h1>
          <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-ink-soft">
            <p>
              I paint the animals of the high country the way I like to imagine
              them — off the clock, bundled in wool, poles in hand, headed
              somewhere quiet and cold and beautiful.
            </p>
            <p>
              It started as a mural on a brick wall and turned into a whole world:
              rams in cable-knit sweaters, foxes in scarves, hares who have clearly
              thought a lot about nothing at all. Each one is painted by hand, in
              warm earth tones, with a little bit of a wink.
            </p>
            <p>
              Everything here is an original. If you&apos;d like something made just
              for your space, commissions are always open.
            </p>
          </div>
          <Link
            href="/contact"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm text-paper transition-colors hover:bg-berry-deep"
          >
            Say hello →
          </Link>
        </Reveal>

        <Reveal delay={0.12}>
          {/* Portrait slot — drop a photo of Elsy here later. */}
          <figure className="relative aspect-[4/5] w-full overflow-hidden rounded-[4px] bg-gradient-to-br from-berry via-mauve to-olive">
            <div className="absolute inset-0 bg-gradient-to-t from-ink/15 to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-center pb-10">
              <span className="font-hand text-5xl text-paper drop-shadow-sm">{site.artist}</span>
            </figcaption>
          </figure>
        </Reveal>
      </section>

      {/* Process */}
      <section className="shell mt-28 md:mt-40">
        <Reveal>
          <p className="eyebrow">How it&apos;s made</p>
        </Reveal>
        <div className="mt-10 grid gap-x-12 gap-y-12 md:grid-cols-3">
          {PROCESS.map((p, i) => (
            <Reveal key={p.step} delay={i * 0.1}>
              <div className="border-t border-ink/15 pt-6">
                <span className="font-display text-3xl text-berry">{p.step}</span>
                <h3 className="mt-3 text-2xl">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}

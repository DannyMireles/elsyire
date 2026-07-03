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
    title: "Look twice",
    body: "A subject starts with the thing that keeps pulling my eye back - an animal, a tree, a flower, a sky.",
  },
  {
    step: "02",
    title: "Paint slowly",
    body: "I build each piece by hand in layers, letting the color and shape settle before moving on.",
  },
  {
    step: "03",
    title: "Bring it indoors",
    body: "The finished work is meant to make a room feel closer to the outside.",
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
              I started painting as a kid, when my parents signed me up for
              lessons, and it&apos;s been on-and-off ever since. This year I got
              more intentional about it. Turns out painting is the only thing
              that actually slows my brain down.
            </p>
            <p>
              I paint animals, trees, flowers - nature brought indoors. Three
              years in Colorado had a lot to do with that, watching other
              artists pull straight from the mountains around them. Texas
              sunsets do it for me now.
            </p>
            <p>
              Elsy Aria: paintings made slowly, by hand, of the things outside
              worth looking at twice.
            </p>
          </div>
          <div className="mt-10">
            <Link href="/contact" className="btn-primary">
              Say hello <span aria-hidden>→</span>
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          {/* Portrait slot — drop a photo of Elsy here later. */}
          <figure className="frame shadow-[0_40px_80px_-48px_rgba(92,58,58,0.5)]">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-gradient-to-br from-berry via-mauve to-olive">
              <div className="absolute inset-0 bg-gradient-to-t from-ink/15 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-center pb-10">
                <span className="font-hand text-5xl text-paper drop-shadow-sm">{site.artist}</span>
              </figcaption>
            </div>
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

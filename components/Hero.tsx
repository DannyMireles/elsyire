"use client";

import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import { formatPrice, imageFor, isPlaceholder, type Painting } from "@/lib/paintings";
import { site } from "@/lib/site";

const EASE = [0.22, 1, 0.36, 1] as const;

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: EASE },
});

/**
 * A short, painting-first hero: a couple of words on the left, and a living
 * "wall" on the right that cross-fades through the featured pieces so visitors
 * see real work the instant the page loads.
 */
export default function Hero({ pieces }: { pieces: Painting[] }) {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  const current = pieces[i];

  useEffect(() => {
    if (reduced || pieces.length < 2) return;
    const t = setInterval(() => setI((n) => (n + 1) % pieces.length), 4200);
    return () => clearInterval(t);
  }, [reduced, pieces.length]);

  return (
    <section className="relative flex min-h-[90svh] items-center overflow-hidden pt-28">
      {!reduced && (
        <>
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -left-24 top-16 h-[30rem] w-[30rem] rounded-full bg-mauve/50 blur-[90px]"
            animate={{ x: [0, 40, 0], y: [0, -28, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -right-16 bottom-0 h-[26rem] w-[26rem] rounded-full bg-gold-soft/50 blur-[90px]"
            animate={{ x: [0, -32, 0], y: [0, 22, 0] }}
            transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      )}

      <div className="shell relative grid w-full items-center gap-12 md:grid-cols-[1fr_1.05fr] md:gap-16">
        {/* Words */}
        <div>
          <motion.p {...rise(0.05)} className="eyebrow">
            Original paintings · {site.artist}
          </motion.p>
          <h1 className="mt-5 text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.95]">
            <motion.span {...rise(0.12)} className="block">
              Made by hand,
            </motion.span>
            <motion.span {...rise(0.2)} className="block italic text-berry">
              one at a time.
            </motion.span>
          </h1>
          <motion.div {...rise(0.32)} className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/gallery"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm text-paper transition-colors hover:bg-berry-deep"
            >
              See the collection
              <span className="transition-transform duration-500 ease-silk group-hover:translate-x-1">
                →
              </span>
            </Link>
            <Link
              href="/contact"
              className="link-underline px-1 py-3.5 text-sm text-ink-soft hover:text-ink"
            >
              Commission a piece
            </Link>
          </motion.div>
        </div>

        {/* The living wall */}
        {current && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.25, ease: EASE }}
            className="relative mx-auto w-full max-w-md"
          >
            <Link href="/gallery" aria-label="See the collection" className="group block">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[4px] bg-paper-deep shadow-[0_40px_90px_-50px_rgba(47,32,41,0.55)]">
                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={current.slug}
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1, ease: EASE }}
                  >
                    <Image
                      src={imageFor(current)}
                      alt={current.title}
                      fill
                      priority
                      unoptimized={isPlaceholder(imageFor(current))}
                      sizes="(max-width: 768px) 90vw, 28rem"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </Link>

            {/* Caption + dots */}
            <div className="mt-4 flex items-center justify-between gap-4">
              <AnimatePresence mode="wait">
                <motion.p
                  key={current.slug}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="text-sm text-ink-soft"
                >
                  <span className="font-display text-base text-ink">{current.title}</span>
                  {" · "}
                  {current.availability === "sold"
                    ? "Sold"
                    : (formatPrice(current) ?? "Available")}
                </motion.p>
              </AnimatePresence>

              {pieces.length > 1 && (
                <div className="flex gap-1.5">
                  {pieces.map((p, n) => (
                    <button
                      key={p.slug}
                      type="button"
                      aria-label={`Show ${p.title}`}
                      onClick={() => setI(n)}
                      className={`h-1.5 rounded-full transition-all duration-500 ${
                        n === i ? "w-5 bg-berry" : "w-1.5 bg-ink/20 hover:bg-ink/40"
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

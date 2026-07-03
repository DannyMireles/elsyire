"use client";

import { useState } from "react";

import PaintingCard from "./PaintingCard";
import Lightbox from "./Lightbox";
import Reveal from "./Reveal";
import type { Painting } from "@/lib/paintings";

/**
 * The paintings wall. With a full catalogue it lays out as a light masonry
 * (CSS columns); while the collection is small it centres the pieces at a
 * generous size so the page still feels composed.
 */
export default function GalleryGrid({
  items,
  priorityCount = 0,
  checkoutEnabled = false,
}: {
  items: Painting[];
  /** Eagerly load the first N images (above the fold). */
  priorityCount?: number;
  /** Whether Stripe is configured (controls Buy vs Inquire in the lightbox). */
  checkoutEnabled?: boolean;
}) {
  const [active, setActive] = useState<number | null>(null);
  const fewPieces = items.length < 3;

  const cards = items.map((painting, i) => (
    <Reveal key={painting.slug} delay={(i % 3) * 0.08} y={30}>
      <PaintingCard
        painting={painting}
        onOpen={() => setActive(i)}
        priority={i < priorityCount}
      />
    </Reveal>
  ));

  return (
    <>
      {fewPieces ? (
        <div className="flex flex-wrap justify-center gap-10">
          {cards.map((card, i) => (
            <div key={items[i].slug} className="w-full max-w-[26rem]">
              {card}
            </div>
          ))}
        </div>
      ) : (
        <div className="gap-8 sm:columns-2 lg:columns-3">
          {cards.map((card, i) => (
            <div key={items[i].slug} className="mb-8 break-inside-avoid">
              {card}
            </div>
          ))}
        </div>
      )}

      <Lightbox
        items={items}
        index={active}
        onClose={() => setActive(null)}
        onNav={setActive}
        checkoutEnabled={checkoutEnabled}
      />
    </>
  );
}

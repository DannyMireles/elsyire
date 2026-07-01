"use client";

import { useState } from "react";

import PaintingCard from "./PaintingCard";
import Lightbox from "./Lightbox";
import Reveal from "./Reveal";
import type { Painting } from "@/lib/paintings";

/**
 * A light masonry (CSS columns) of paintings that reveal on scroll and open
 * into the lightbox. Reused for both the home "selected work" and the full
 * gallery — just pass a different slice.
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

  return (
    <>
      <div className="gap-6 sm:columns-2 lg:columns-3">
        {items.map((painting, i) => (
          <div key={painting.slug} className="mb-6 break-inside-avoid">
            <Reveal delay={(i % 3) * 0.08} y={30}>
              <PaintingCard
                painting={painting}
                onOpen={() => setActive(i)}
                priority={i < priorityCount}
              />
            </Reveal>
          </div>
        ))}
      </div>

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

import Image from "next/image";

import {
  aspectFor,
  formatPrice,
  imageFor,
  isPlaceholder,
  type Painting,
} from "@/lib/paintings";

const TAG_LABEL: Record<Painting["availability"], string | null> = {
  available: null,
  sold: "Sold",
  commission: "Commission",
};

export default function PaintingCard({
  painting,
  onOpen,
  priority = false,
}: {
  painting: Painting;
  onOpen: () => void;
  priority?: boolean;
}) {
  const tag = TAG_LABEL[painting.availability];
  const image = imageFor(painting);
  const price = formatPrice(painting);
  const meta = [
    painting.medium,
    painting.dimensions,
    painting.availability === "available" ? "One of one" : null,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <button
      type="button"
      onClick={onOpen}
      className="group block w-full cursor-pointer text-left transition-transform duration-700 ease-silk hover:-translate-y-1.5"
      aria-label={`View ${painting.title}`}
    >
      <div className="frame transition-shadow duration-700 ease-silk group-hover:shadow-[0_30px_60px_-36px_rgba(92,58,58,0.5)]">
        <div
          className="relative overflow-hidden bg-paper-deep"
          style={{ aspectRatio: aspectFor[painting.orientation] }}
        >
          <Image
            src={image}
            alt={painting.title}
            fill
            priority={priority}
            unoptimized={isPlaceholder(image)}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-[1400ms] ease-silk group-hover:scale-[1.035]"
          />

          {tag && (
            <span className="absolute left-3 top-3 rounded-full bg-paper/90 px-3 py-1 text-[0.6rem] font-medium uppercase tracking-[0.18em] text-ink-soft backdrop-blur-sm">
              {tag}
            </span>
          )}
        </div>
      </div>

      {/* Museum label */}
      <div className="mt-4 flex items-baseline justify-between gap-4 px-1">
        <h3 className="font-display text-[1.2rem] italic leading-snug text-ink">
          {painting.title}
          {painting.year && (
            <span className="not-italic text-sm text-ink-soft">, {painting.year}</span>
          )}
        </h3>
        <span className="shrink-0 text-sm tabular-nums text-ink-soft">
          {painting.availability === "available" && price ? price : null}
        </span>
      </div>
      {meta && <p className="mt-1 px-1 text-[0.82rem] text-ink-soft">{meta}</p>}
    </button>
  );
}

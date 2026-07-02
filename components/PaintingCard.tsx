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
      className="group block w-full cursor-pointer text-left"
      aria-label={`View ${painting.title}`}
    >
      <div
        className="relative overflow-hidden rounded-[3px] bg-paper-deep"
        style={{ aspectRatio: aspectFor[painting.orientation] }}
      >
        <Image
          src={image}
          alt={painting.title}
          fill
          priority={priority}
          unoptimized={isPlaceholder(image)}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-[1200ms] ease-silk group-hover:scale-[1.045]"
        />
        <div className="absolute inset-0 bg-ink/0 transition-colors duration-700 ease-silk group-hover:bg-ink/[0.06]" />

        {tag && (
          <span className="absolute left-3 top-3 rounded-full bg-paper/85 px-3 py-1 text-[0.62rem] font-medium uppercase text-ink-soft backdrop-blur-sm">
            {tag}
          </span>
        )}
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="font-display text-xl text-ink">{painting.title}</h3>
        <span className="shrink-0 text-sm text-ink-faint">
          {painting.availability === "available" && price ? price : painting.year}
        </span>
      </div>
      {meta && <p className="mt-1 text-sm text-ink-soft">{meta}</p>}
    </button>
  );
}

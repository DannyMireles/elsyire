import { site } from "@/lib/site";

/**
 * Cursive live-text signature. Size it from the parent via font-size.
 */
export default function Logo({
  className = "",
}: {
  className?: string;
}) {
  return (
    <span
      className={`inline-block font-hand text-[1em] font-bold leading-none text-berry ${className}`}
      style={{ textShadow: "0.018em 0 currentColor" }}
      aria-label={site.brand}
    >
      {site.brand}
    </span>
  );
}

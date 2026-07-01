import BirdMark from "./BirdMark";
import { site } from "@/lib/site";

/**
 * The "elsy ire" lockup — the little bird submark + the wordmark, both live
 * (SVG + text) so they stay razor-sharp and inherit the brand colour. Size it
 * from the parent via font-size (everything scales in em).
 *
 * ▸ To use Elsy's exact hand-drawn logo instead, drop a transparent PNG/SVG in
 *   /public and swap this component's insides for an <Image>.
 */
export default function Logo({
  className = "",
  showMark = true,
}: {
  className?: string;
  showMark?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-[0.32em] text-[1em] leading-none text-berry ${className}`}
      aria-label={site.brand}
    >
      {showMark && <BirdMark className="h-[0.95em] w-[0.95em] shrink-0" />}
      <span className="font-hand tracking-tight">{site.brand}</span>
    </span>
  );
}

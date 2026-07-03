"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

import { aspectFor, formatPrice, imageFor, isPlaceholder, type Painting } from "@/lib/paintings";
import { site } from "@/lib/site";
import { useToast } from "@/components/ui/toast";
import { lockScroll, unlockScroll } from "@/lib/scroll-lock";

const EASE = [0.22, 1, 0.36, 1] as const;

const FOCUSABLE =
  'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

export default function Lightbox({
  items,
  index,
  onClose,
  onNav,
  checkoutEnabled = false,
}: {
  items: Painting[];
  index: number | null;
  onClose: () => void;
  onNav: (next: number) => void;
  checkoutEnabled?: boolean;
}) {
  const open = index !== null;
  const painting = index !== null ? items[index] : null;
  const dialogRef = useRef<HTMLDivElement>(null);
  const restoreFocusTo = useRef<HTMLElement | null>(null);

  const go = useCallback(
    (dir: 1 | -1) => {
      if (index === null) return;
      onNav((index + dir + items.length) % items.length);
    },
    [index, items.length, onNav],
  );

  // Lock the page + move focus into the dialog while open; restore both after.
  useEffect(() => {
    if (!open) return;
    restoreFocusTo.current = document.activeElement as HTMLElement | null;
    lockScroll();
    dialogRef.current?.focus();
    return () => {
      unlockScroll();
      restoreFocusTo.current?.focus?.();
    };
  }, [open]);

  // Keyboard: Escape closes, arrows navigate, Tab stays inside the dialog.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = [
          ...dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE),
        ].filter((el) => el.offsetParent !== null);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;
        if (e.shiftKey && (active === first || active === dialogRef.current)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go, onClose]);

  return (
    <AnimatePresence>
      {open && painting && (
        <motion.div
          ref={dialogRef}
          tabIndex={-1}
          data-lenis-prevent
          className="fixed inset-0 z-[70] flex items-center justify-center bg-paper/95 px-5 py-20 outline-none backdrop-blur-xl md:px-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={painting.title}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/5 md:right-8 md:top-8"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
              <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </button>

          {items.length > 1 &&
            ([-1, 1] as const).map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  go(dir);
                }}
                aria-label={dir === -1 ? "Previous" : "Next"}
                className={`absolute top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/5 md:flex ${
                  dir === -1 ? "left-4" : "right-4"
                }`}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path
                    d={dir === -1 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"}
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            ))}

          <AnimatePresence mode="wait">
            <motion.div
              key={painting.slug}
              className="flex max-h-full w-full max-w-5xl flex-col items-center gap-8 md:flex-row md:items-center md:gap-14"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="frame w-full max-w-[min(70vh,42rem)] shrink-0 shadow-[0_30px_80px_-40px_rgba(92,58,58,0.5)]">
                <div
                  className="relative w-full overflow-hidden bg-paper-deep"
                  style={{ aspectRatio: aspectFor[painting.orientation] }}
                >
                  <Image
                    src={imageFor(painting)}
                    alt={painting.title}
                    fill
                    sizes="(max-width: 768px) 90vw, 42rem"
                    unoptimized={isPlaceholder(imageFor(painting))}
                    className="object-cover"
                    priority
                  />
                </div>
              </div>

              <div className="w-full max-w-sm">
                {painting.year && <p className="eyebrow">{painting.year}</p>}
                <h2 className="mt-3 font-display text-4xl italic text-ink md:text-[2.75rem]">
                  {painting.title}
                </h2>
                {painting.story && (
                  <p className="mt-5 text-lg leading-relaxed text-ink-soft">{painting.story}</p>
                )}

                <dl className="mt-8 space-y-2 text-sm">
                  {painting.medium && <Row label="Medium" value={painting.medium} />}
                  {painting.dimensions && <Row label="Size" value={painting.dimensions} />}
                  <Row label="Status" value={statusValue(painting)} />
                </dl>

                <div className="mt-8">
                  <PieceCta painting={painting} checkoutEnabled={checkoutEnabled} />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function statusValue(p: Painting): string {
  if (p.availability === "sold") return "Sold";
  if (p.availability === "commission") return "Commission only";
  return formatPrice(p) ?? "One of one";
}

function PieceCta({
  painting,
  checkoutEnabled,
}: {
  painting: Painting;
  checkoutEnabled: boolean;
}) {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const price = formatPrice(painting);
  const buyable = checkoutEnabled && painting.availability === "available" && price != null;

  if (painting.availability === "sold") {
    return <p className="text-sm text-ink-faint">This original has found its home.</p>;
  }

  const buy = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: painting.slug }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error || "Checkout unavailable");
      window.location.href = data.url;
    } catch (e) {
      toast({
        title: "Couldn’t start checkout",
        description: e instanceof Error ? e.message : "Something went wrong. Please try again.",
        variant: "error",
      });
      setLoading(false);
    }
  };

  if (buyable) {
    return (
      <button
        type="button"
        onClick={buy}
        disabled={loading}
        className="btn-primary disabled:opacity-60"
      >
        {loading ? "Taking you to checkout…" : `Buy — ${price}`}
        {!loading && <span aria-hidden>→</span>}
      </button>
    );
  }

  return (
    <a
      href={`mailto:${site.email}?subject=${encodeURIComponent(`Inquiry — ${painting.title}`)}`}
      className="btn-primary"
    >
      {painting.availability === "commission" ? "Commission a piece" : "Inquire about this piece"}
      <span aria-hidden>→</span>
    </a>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-6 border-b border-ink/10 pb-2">
      <dt className="text-ink-faint">{label}</dt>
      <dd className="text-right text-ink">{value}</dd>
    </div>
  );
}

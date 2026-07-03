/**
 * Shared scroll lock for full-screen overlays (lightbox, mobile menu).
 *
 * Uses the position:fixed body technique — unlike `overflow: hidden` on the
 * root (which resets the scroll position to 0), it freezes the page exactly
 * where it is and restores it on unlock. Lenis is paused alongside, since it
 * scrolls programmatically and ignores CSS overflow.
 */

interface LenisLike {
  stop: () => void;
  start: () => void;
  scrollTo: (target: number, opts?: { immediate?: boolean; force?: boolean }) => void;
}

function lenis(): LenisLike | undefined {
  if (typeof window === "undefined") return undefined;
  return (window as unknown as { lenis?: LenisLike }).lenis;
}

let locks = 0;
let savedY = 0;

export function lockScroll(): void {
  if (++locks > 1) return; // already locked by another overlay

  savedY = window.scrollY;
  lenis()?.stop();

  const body = document.body;
  body.style.position = "fixed";
  body.style.top = `-${savedY}px`;
  body.style.left = "0";
  body.style.right = "0";
  body.style.width = "100%";
}

export function unlockScroll(): void {
  if (locks === 0) return;
  if (--locks > 0) return;

  const body = document.body;
  body.style.position = "";
  body.style.top = "";
  body.style.left = "";
  body.style.right = "";
  body.style.width = "";

  window.scrollTo({ top: savedY, behavior: "instant" });
  const l = lenis();
  l?.start();
  // Hard-sync Lenis internals to the restored position so no stale inertia
  // target survives the lock.
  l?.scrollTo(savedY, { immediate: true, force: true });
}

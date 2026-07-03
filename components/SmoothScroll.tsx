"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Buttery inertial scrolling via Lenis. Mounts once at the root, drives a
 * single rAF loop, and bows out entirely for reduced-motion users.
 *
 * Overlays (lightbox, mobile menu) pause it via `window.lenis.stop()` — the
 * CSS overflow lock alone doesn't stop Lenis, which scrolls programmatically.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      // Gentle exponential ease-out — long, unhurried settle.
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6,
      // Kill in-flight inertia when a link is clicked, so the next page isn't
      // yanked back toward the previous page's scroll target.
      stopInertiaOnNavigate: true,
    });

    // Shared handle for overlays + anchor links: window.lenis
    (window as unknown as { lenis?: Lenis }).lenis = lenis;

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      delete (window as unknown as { lenis?: Lenis }).lenis;
    };
  }, []);

  return null;
}

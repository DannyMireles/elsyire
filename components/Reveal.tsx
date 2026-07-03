"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Seconds of delay — pass an increasing value to stagger siblings. */
  delay?: number;
  /** Travel distance in px. */
  y?: number;
  duration?: number;
}

/**
 * Fades + lifts its children into view the first time they cross the viewport.
 * The single primitive behind the site's "everything appears smoothly" feel.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  y = 26,
  duration = 0.9,
}: RevealProps) {
  const reduced = useReducedMotion();

  // Same tree on server and client (no conditional structure) — reduced-motion
  // users just skip the animation, avoiding hydration mismatches.
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

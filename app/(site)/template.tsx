"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/**
 * Route transition for the public site: each page arrives with a soft
 * fade-and-rise, so moving between pages feels composed rather than abrupt.
 * (template.tsx remounts on every navigation — exactly what we want.)
 *
 * Always renders the same tree on server and client; reduced-motion users get
 * `initial: false` instead of a different structure, avoiding hydration
 * mismatches.
 */
export default function SiteTemplate({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

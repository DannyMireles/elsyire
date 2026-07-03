"use client";

import { useEffect, useRef } from "react";

/**
 * A soft brush that trails the cursor — a spread of fine, slightly uneven
 * bristles rather than a solid dot with a tail, kept subtle so it never fights
 * the work. Retracts when still. Off on touch + for reduced motion.
 */

// The brand accent family — mauve leads, with berry, gold and olive passing through.
const PALETTE = ["#c9a3ac", "#8a4f5a", "#c99a4a", "#5f713f", "#c9a3ac"];

const BRISTLES = 7;

interface Dab {
  x: number;
  y: number;
  color: string;
  /** Per-dab jitter so the stroke edge looks hand-made, stable across frames. */
  jitter: number[];
}

export default function PaintCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const MAX = 24;
    const dabs: Dab[] = [];
    let pointer = { x: -1, y: -1, active: false };
    let phase = 0;
    let moved = false;

    const onMove = (e: PointerEvent) => {
      pointer = { x: e.clientX, y: e.clientY, active: true };
      moved = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", resize);

    let raf = 0;
    const render = () => {
      raf = requestAnimationFrame(render);

      if (moved && pointer.active) {
        phase += 0.07;
        const jitter = Array.from({ length: BRISTLES }, () => Math.random() - 0.5);
        dabs.push({
          x: pointer.x,
          y: pointer.y,
          color: PALETTE[Math.floor(phase) % PALETTE.length],
          jitter,
        });
        while (dabs.length > MAX) dabs.shift();
      } else if (dabs.length > 0) {
        dabs.shift(); // lift the brush off when the pointer rests
      }
      moved = false;

      ctx.clearRect(0, 0, width, height);
      const len = dabs.length;
      if (len < 2) return;

      ctx.lineCap = "round";
      ctx.lineWidth = 1.3;

      for (let i = 1; i < len; i++) {
        const t = i / (len - 1); // 0 tail → 1 at the cursor
        const prev = dabs[i - 1];
        const cur = dabs[i];

        const dx = cur.x - prev.x;
        const dy = cur.y - prev.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 0.01) continue;
        const nx = -dy / dist;
        const ny = dx / dist;

        const spread = 1.5 + t * 11; // brush widens toward the cursor
        ctx.strokeStyle = cur.color;

        for (let k = 0; k < BRISTLES; k++) {
          const frac = k / (BRISTLES - 1) - 0.5; // -0.5 … 0.5 across the brush
          const off = frac * spread + cur.jitter[k] * 3.2;
          // Bristles fade toward the outer edge and along the tail; kept low so
          // it reads as a whisper of paint, not a highlighter.
          const edge = 1 - Math.abs(frac) * 1.1;
          const alpha = Math.max(0, t * 0.2 * edge * (0.7 + 0.3 * (cur.jitter[k] + 0.5)));
          if (alpha <= 0.003) continue;
          ctx.globalAlpha = alpha;
          ctx.beginPath();
          ctx.moveTo(prev.x + nx * off, prev.y + ny * off);
          ctx.lineTo(cur.x + nx * off, cur.y + ny * off);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[45] mix-blend-multiply"
    />
  );
}

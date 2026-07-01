/**
 * Generates soft, painterly placeholder artwork (one SVG per painting) so the
 * gallery looks finished before Elsy's real photographs are dropped in.
 *
 *   npm run art
 *
 * Reads the seed catalogue from lib/seed.ts (Node strips the types), so slugs,
 * tones and orientation never drift from the app.
 */
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

import { seedPaintings as paintings } from "../lib/seed.ts";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, "..", "public", "paintings");

const PAPER_TOP = "#f5f0e6";
const PAPER_BOTTOM = "#e7dbc4";

const dims = {
  portrait: { w: 900, h: 1200 },
  landscape: { w: 1200, h: 900 },
  square: { w: 1000, h: 1000 },
};

/** Nudge a hex colour lighter (amt > 0) or darker (amt < 0). */
function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const clamp = (v) => Math.max(0, Math.min(255, v + amt));
  const r = clamp((n >> 16) & 255);
  const g = clamp((n >> 8) & 255);
  const b = clamp(n & 255);
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

/** Tiny deterministic RNG so each slug always renders the same composition. */
function rng(seed) {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

/** A smooth rolling ridge across the full width at height `y`. */
function ridge(w, h, y, amp, rand) {
  const steps = 6;
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const x = (w / steps) * i;
    const wobble = (rand() - 0.5) * amp * 2;
    pts.push([x, y + wobble]);
  }
  let d = `M -20 ${h + 40} L -20 ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[i + 1];
    const cx = (x1 + x2) / 2;
    d += ` Q ${x1.toFixed(1)} ${y1.toFixed(1)} ${cx.toFixed(1)} ${((y1 + y2) / 2).toFixed(1)}`;
  }
  const last = pts[pts.length - 1];
  d += ` T ${(w + 20).toFixed(1)} ${last[1].toFixed(1)} L ${w + 20} ${h + 40} Z`;
  return d;
}

function svgFor({ slug, tones, orientation }) {
  const { w, h } = dims[orientation];
  const rand = rng(slug);
  const [a, b] = tones;

  const sunX = (0.24 + rand() * 0.5) * w;
  const sunY = (0.18 + rand() * 0.18) * h;
  const sunR = (0.08 + rand() * 0.04) * w;

  // Four receding ridges: pale + distant at the back, rich + dark up front.
  // Each gets a gentle vertical gradient (lighter crest → deeper base) for a
  // painted feel. Filter-free, so it rasterises identically everywhere.
  const layers = [
    { y: h * (0.46 + rand() * 0.05), amp: h * 0.03, top: shade(b, 34), bottom: shade(b, 8) },
    { y: h * (0.6 + rand() * 0.05), amp: h * 0.045, top: shade(a, 24), bottom: a },
    { y: h * (0.72 + rand() * 0.05), amp: h * 0.05, top: shade(a, -18), bottom: shade(a, -40) },
    { y: h * (0.85 + rand() * 0.04), amp: h * 0.04, top: shade(a, -50), bottom: shade(a, -70) },
  ];

  const ridgeGradients = layers
    .map(
      (r, i) => `<linearGradient id="r${i}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${r.top}"/>
      <stop offset="1" stop-color="${r.bottom}"/>
    </linearGradient>`,
    )
    .join("\n    ");

  const ridges = layers
    .map((r, i) => `<path d="${ridge(w, h, r.y, r.amp, rand)}" fill="url(#r${i})"/>`)
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${slug} placeholder artwork">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${PAPER_TOP}"/>
      <stop offset="0.5" stop-color="${shade(b, 62)}"/>
      <stop offset="1" stop-color="${shade(b, 30)}"/>
    </linearGradient>
    <radialGradient id="sun" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="${shade(b, 55)}"/>
      <stop offset="0.45" stop-color="${shade(b, 30)}" stop-opacity="0.55"/>
      <stop offset="1" stop-color="${b}" stop-opacity="0"/>
    </radialGradient>
    ${ridgeGradients}
  </defs>

  <rect width="${w}" height="${h}" fill="url(#sky)"/>
  <circle cx="${sunX.toFixed(1)}" cy="${sunY.toFixed(1)}" r="${(sunR * 3.4).toFixed(1)}" fill="url(#sun)"/>
  <circle cx="${sunX.toFixed(1)}" cy="${sunY.toFixed(1)}" r="${sunR.toFixed(1)}" fill="${shade(b, 68)}"/>
  ${ridges}
  <rect x="14" y="14" width="${w - 28}" height="${h - 28}" fill="none" stroke="${shade(a, -30)}" stroke-opacity="0.3"/>
</svg>`;
}

await mkdir(outDir, { recursive: true });
await Promise.all(
  paintings.map((p) => writeFile(join(outDir, `${p.slug}.svg`), svgFor(p), "utf8")),
);
console.log(`✓ generated ${paintings.length} placeholder paintings → public/paintings`);

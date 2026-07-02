/**
 * Store for the catalogue + shop settings + uploaded images. Server only.
 *
 * Two interchangeable backends, chosen automatically:
 *  • Vercel Blob  — when BLOB_READ_WRITE_TOKEN is set (production / Vercel).
 *  • Local files  — otherwise: /data/*.json + /public/uploads (dev).
 *
 * Everything the app does goes through this module, so swapping backends
 * (or moving to a database later) touches nothing else.
 */
import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";

import type { Painting, Settings } from "./paintings";
import { seedPaintings, defaultSettings } from "./seed";

type Key = "paintings" | "settings";

const hasBlobStore = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);

const DATA_DIR = path.join(process.cwd(), "data");
const FILE: Record<Key, string> = {
  paintings: path.join(DATA_DIR, "paintings.json"),
  settings: path.join(DATA_DIR, "settings.json"),
};

// ── backend: local files ─────────────────────────────────────────────────

async function readFile<T>(file: string, fallback: T): Promise<T> {
  try {
    return JSON.parse(await fs.readFile(file, "utf8")) as T;
  } catch {
    await writeFile(file, fallback);
    return fallback;
  }
}

async function writeFile<T>(file: string, data: T): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(file, JSON.stringify(data, null, 2), "utf8");
}

// ── backend: Vercel Blob ─────────────────────────────────────────────────

const blobPath = (key: Key) => `elsy/${key}.json`;

async function readBlob<T>(key: Key, fallback: T): Promise<T> {
  const { list } = await import("@vercel/blob");
  const { blobs } = await list({ prefix: blobPath(key), limit: 1 });
  if (!blobs.length) {
    await writeBlob(key, fallback);
    return fallback;
  }
  const res = await fetch(blobs[0].url, { cache: "no-store" });
  return (await res.json()) as T;
}

async function writeBlob<T>(key: Key, data: T): Promise<void> {
  const { put } = await import("@vercel/blob");
  await put(blobPath(key), JSON.stringify(data, null, 2), {
    access: "public",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: true,
  });
}

// ── unified read/write ───────────────────────────────────────────────────

function readJson<T>(key: Key, fallback: T): Promise<T> {
  return hasBlobStore() ? readBlob(key, fallback) : readFile(FILE[key], fallback);
}

function writeJson<T>(key: Key, data: T): Promise<void> {
  return hasBlobStore() ? writeBlob(key, data) : writeFile(FILE[key], data);
}

/** Persists an uploaded image and returns its URL (Blob URL or /uploads path). */
export async function saveImage(file: File): Promise<string> {
  const bytes = Buffer.from(await file.arrayBuffer());
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
  const name = `${randomUUID()}.${ext}`;

  if (hasBlobStore()) {
    const { put } = await import("@vercel/blob");
    const { url } = await put(`uploads/${name}`, bytes, {
      access: "public",
      addRandomSuffix: false,
      contentType: file.type || undefined,
    });
    return url;
  }

  const dir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, name), bytes);
  return `/uploads/${name}`;
}

// ── Paintings ──────────────────────────────────────────────────────────────

async function readAll(): Promise<Painting[]> {
  return readJson<Painting[]>("paintings", seedPaintings);
}

function sorted(list: Painting[]): Painting[] {
  return [...list].sort((a, b) => a.order - b.order);
}

export async function listPaintings(): Promise<Painting[]> {
  return sorted(await readAll());
}

export async function listFeatured(): Promise<Painting[]> {
  return (await listPaintings()).filter((p) => p.featured);
}

export async function getPaintingBySlug(slug: string): Promise<Painting | undefined> {
  return (await readAll()).find((p) => p.slug === slug);
}

export async function getPaintingById(id: string): Promise<Painting | undefined> {
  return (await readAll()).find((p) => p.id === id);
}

function slugify(input: string): string {
  return (
    input
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "piece"
  );
}

async function uniqueSlug(base: string, ignoreId?: string): Promise<string> {
  const all = await readAll();
  const root = slugify(base);
  let slug = root;
  let n = 2;
  while (all.some((p) => p.slug === slug && p.id !== ignoreId)) slug = `${root}-${n++}`;
  return slug;
}

export type PaintingInput = Omit<Painting, "id" | "slug" | "order"> & { slug?: string };

export async function createPainting(input: PaintingInput): Promise<Painting> {
  const all = await readAll();
  const painting: Painting = {
    ...input,
    id: randomUUID(),
    slug: await uniqueSlug(input.slug || input.title),
    order: all.length ? Math.max(...all.map((p) => p.order)) + 1 : 0,
  };
  await writeJson("paintings", [...all, painting]);
  return painting;
}

export async function updatePainting(
  id: string,
  patch: Partial<PaintingInput>,
): Promise<Painting | null> {
  const all = await readAll();
  const idx = all.findIndex((p) => p.id === id);
  if (idx === -1) return null;

  const next: Painting = { ...all[idx], ...patch };
  if (patch.slug || patch.title) {
    next.slug = await uniqueSlug(patch.slug || next.title, id);
  }
  all[idx] = next;
  await writeJson("paintings", all);
  return next;
}

export async function deletePainting(id: string): Promise<void> {
  const all = await readAll();
  await writeJson(
    "paintings",
    all.filter((p) => p.id !== id),
  );
}

/** Swap this piece's order with its neighbour (dir: -1 up, +1 down). */
export async function movePainting(id: string, dir: -1 | 1): Promise<void> {
  const list = sorted(await readAll());
  const i = list.findIndex((p) => p.id === id);
  const j = i + dir;
  if (i === -1 || j < 0 || j >= list.length) return;
  [list[i].order, list[j].order] = [list[j].order, list[i].order];
  await writeJson("paintings", list);
}

export async function setFeatured(id: string, featured: boolean): Promise<void> {
  await updatePainting(id, { featured });
}

/** Marks a piece sold — used by the Stripe webhook after payment. */
export async function markSold(slug: string): Promise<void> {
  const all = await readAll();
  const idx = all.findIndex((p) => p.slug === slug);
  if (idx === -1) return;
  all[idx] = { ...all[idx], availability: "sold" };
  await writeJson("paintings", all);
}

// ── Settings ─────────────────────────────────────────────────────────────

export async function getSettings(): Promise<Settings> {
  return readJson<Settings>("settings", defaultSettings);
}

export async function updateSettings(patch: Partial<Settings>): Promise<Settings> {
  const next = { ...(await getSettings()), ...patch };
  await writeJson("settings", next);
  return next;
}

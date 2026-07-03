"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";

import { savePiece } from "@/lib/actions";
import { imageFor, isPlaceholder, type Painting } from "@/lib/paintings";

const FIELD =
  "w-full rounded-lg border border-ink/15 bg-paper/60 px-3.5 py-2.5 text-ink outline-none transition-colors focus:border-berry";
const LABEL = "eyebrow mb-2 block";

/** Longest edge (px) we keep — plenty for web display, tiny to upload. */
const MAX_EDGE = 2400;

/** Downscale + re-encode an image in the browser so uploads stay small. */
async function shrink(file: File): Promise<File> {
  if (!file.type.startsWith("image/")) return file;
  try {
    const bitmap = await createImageBitmap(file);
    let { width, height } = bitmap;
    const longest = Math.max(width, height);
    if (longest > MAX_EDGE) {
      const s = MAX_EDGE / longest;
      width = Math.round(width * s);
      height = Math.round(height * s);
    }
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    canvas.getContext("2d")?.drawImage(bitmap, 0, 0, width, height);
    bitmap.close?.();
    const blob = await new Promise<Blob | null>((res) =>
      canvas.toBlob(res, "image/jpeg", 0.85),
    );
    if (!blob) return file;
    const name = file.name.replace(/\.[^.]+$/, "") + ".jpg";
    return new File([blob], name, { type: "image/jpeg" });
  } catch {
    return file; // e.g. an unsupported format — send the original
  }
}

export default function PieceForm({ piece }: { piece?: Painting }) {
  const priceVal = piece?.priceCents != null ? (piece.priceCents / 100).toString() : "";
  const existing = piece?.images ?? [];
  const currentMain = piece ? imageFor(piece) : null;

  const [busy, setBusy] = useState(false);
  const shrunk = useRef(false);

  // Intercept once to compress the chosen files in place, then let the native
  // Server Action submission proceed.
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    if (shrunk.current) return;
    e.preventDefault();
    setBusy(true);
    const form = e.currentTarget;

    for (const name of ["mainImage", "extraImages"]) {
      const input = form.elements.namedItem(name) as HTMLInputElement | null;
      if (!input?.files?.length) continue;
      const dt = new DataTransfer();
      for (const f of Array.from(input.files)) dt.items.add(await shrink(f));
      input.files = dt.files;
    }

    shrunk.current = true;
    // Defer past the current submit dispatch — a synchronous requestSubmit()
    // mid-dispatch is ignored by the browser, which would leave it stuck when
    // no image was changed (nothing awaited above to break the tick).
    setTimeout(() => form.requestSubmit(), 0);
  }

  return (
    <form action={savePiece} onSubmit={onSubmit} className="space-y-7">
      {piece && <input type="hidden" name="id" value={piece.id} />}
      <input type="hidden" name="existingImages" value={JSON.stringify(existing)} />

      <div>
        <label className={LABEL} htmlFor="title">Title</label>
        <input id="title" name="title" required defaultValue={piece?.title} className={FIELD} placeholder="Unruffled" />
      </div>

      <div>
        <label className={LABEL} htmlFor="story">Description</label>
        <textarea id="story" name="story" rows={3} defaultValue={piece?.story} className={`${FIELD} resize-none`} placeholder="A line or two about the piece." />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={LABEL} htmlFor="medium">Medium</label>
          <input id="medium" name="medium" defaultValue={piece?.medium} className={FIELD} placeholder="Acrylic on birch panel" />
        </div>
        <div>
          <label className={LABEL} htmlFor="dimensions">Dimensions</label>
          <input id="dimensions" name="dimensions" defaultValue={piece?.dimensions} className={FIELD} placeholder="24 × 36 in" />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label className={LABEL} htmlFor="year">Year</label>
          <input id="year" name="year" type="number" defaultValue={piece?.year} className={FIELD} placeholder="2025" />
        </div>
        <div>
          <label className={LABEL} htmlFor="orientation">Orientation</label>
          <select id="orientation" name="orientation" defaultValue={piece?.orientation ?? "portrait"} className={FIELD}>
            <option value="portrait">Portrait</option>
            <option value="landscape">Landscape</option>
            <option value="square">Square</option>
          </select>
        </div>
        <div>
          <label className={LABEL} htmlFor="availability">Availability</label>
          <select id="availability" name="availability" defaultValue={piece?.availability ?? "available"} className={FIELD}>
            <option value="available">Available</option>
            <option value="sold">Sold</option>
            <option value="commission">Commission only</option>
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <label className={LABEL} htmlFor="price">Price</label>
          <input id="price" name="price" type="number" step="0.01" min="0" defaultValue={priceVal} className={FIELD} placeholder="1450" />
          <p className="mt-1 text-xs text-ink-faint">Leave blank for “inquire only”.</p>
        </div>
        <div>
          <label className={LABEL} htmlFor="currency">Currency</label>
          <input id="currency" name="currency" defaultValue={piece?.currency ?? "usd"} className={FIELD} placeholder="usd" />
        </div>
      </div>

      <label className="flex items-center gap-3 text-sm text-ink">
        <input type="checkbox" name="featured" defaultChecked={piece?.featured} className="h-4 w-4 accent-berry" />
        Feature this on the home page
      </label>

      {/* Images */}
      <div className="rounded-lg border border-ink/15 p-4">
        <span className={LABEL}>Images</span>
        {currentMain && (
          <div className="mb-4 flex items-center gap-3">
            <div className="relative h-20 w-20 overflow-hidden rounded bg-paper-deep">
              <Image src={currentMain} alt="current" fill unoptimized={isPlaceholder(currentMain)} sizes="80px" className="object-cover" />
            </div>
            <p className="text-xs text-ink-faint">
              Current main image. Upload a new one below to replace it.
            </p>
          </div>
        )}
        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-sm text-ink-soft" htmlFor="mainImage">Main image</label>
            <input id="mainImage" name="mainImage" type="file" accept="image/*" className="text-sm text-ink-soft file:mr-3 file:rounded-full file:border-0 file:bg-berry file:px-4 file:py-2 file:text-paper file:transition-colors hover:file:bg-berry-deep" />
          </div>
          <div>
            <label className="mb-1 block text-sm text-ink-soft" htmlFor="extraImages">Additional images</label>
            <input id="extraImages" name="extraImages" type="file" accept="image/*" multiple className="text-sm text-ink-soft file:mr-3 file:rounded-full file:border-0 file:bg-berry file:px-4 file:py-2 file:text-paper file:transition-colors hover:file:bg-berry-deep" />
          </div>
          <p className="text-xs text-ink-faint">Large photos are automatically resized before upload.</p>
        </div>
      </div>

      <div className="flex items-center gap-4 pt-2">
        <button
          type="submit"
          disabled={busy}
          className="btn-primary disabled:opacity-60"
        >
          {busy ? "Saving…" : "Save piece"}
        </button>
        <Link href="/admin" className="link-underline text-sm text-ink-soft hover:text-ink">
          Cancel
        </Link>
      </div>
    </form>
  );
}

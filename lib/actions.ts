"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

import {
  SESSION_COOKIE,
  adminPassword,
  createSessionToken,
  sessionCookieOptions,
  verifySessionToken,
} from "./auth";
import type { Availability, Orientation } from "./paintings";
import {
  createPainting,
  deletePainting,
  movePainting,
  saveImage,
  setFeatured,
  updatePainting,
  updateSettings,
  type PaintingInput,
} from "./store";

// ── auth ─────────────────────────────────────────────────────────────────

async function requireAdmin(): Promise<void> {
  const jar = await cookies();
  if (!(await verifySessionToken(jar.get(SESSION_COOKIE)?.value))) {
    throw new Error("Unauthorized");
  }
}

export async function login(formData: FormData): Promise<void> {
  const password = String(formData.get("password") ?? "");
  const next = String(formData.get("next") ?? "/admin") || "/admin";

  if (password !== adminPassword()) {
    redirect(`/admin/login?error=1&next=${encodeURIComponent(next)}`);
  }

  const jar = await cookies();
  jar.set(SESSION_COOKIE, await createSessionToken(), sessionCookieOptions);
  redirect(next.startsWith("/admin") ? next : "/admin");
}

export async function logout(): Promise<void> {
  const jar = await cookies();
  jar.delete(SESSION_COOKIE);
  redirect("/admin/login");
}

// ── revalidation ─────────────────────────────────────────────────────────

function revalidateAll() {
  revalidatePath("/");
  revalidatePath("/gallery");
  revalidatePath("/admin");
}

// ── piece CRUD ─────────────────────────────────────────────────────────────

export async function savePiece(formData: FormData): Promise<void> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "").trim();
  const priceRaw = String(formData.get("price") ?? "").trim();
  const yearRaw = String(formData.get("year") ?? "").trim();

  // Resolve images: keep what's there, replace the main if a new one is given,
  // and append any extras.
  let existing: string[] = [];
  try {
    existing = JSON.parse(String(formData.get("existingImages") ?? "[]"));
  } catch {}

  const mainFile = formData.get("mainImage");
  const savedMain = mainFile instanceof File && mainFile.size > 0 ? await saveImage(mainFile) : null;

  const extraFiles = formData.getAll("extraImages").filter((f): f is File => f instanceof File && f.size > 0);
  const savedExtra = await Promise.all(extraFiles.map(saveImage));

  const images = savedMain
    ? [savedMain, ...existing.slice(1), ...savedExtra]
    : [...existing, ...savedExtra];

  const data: Partial<PaintingInput> = {
    title: String(formData.get("title") ?? "").trim() || "Untitled",
    story: String(formData.get("story") ?? "").trim() || undefined,
    medium: String(formData.get("medium") ?? "").trim() || undefined,
    dimensions: String(formData.get("dimensions") ?? "").trim() || undefined,
    year: yearRaw ? Number(yearRaw) : undefined,
    orientation: (String(formData.get("orientation") ?? "portrait") as Orientation),
    availability: (String(formData.get("availability") ?? "available") as Availability),
    priceCents: priceRaw ? Math.round(parseFloat(priceRaw) * 100) : undefined,
    currency: String(formData.get("currency") ?? "usd").trim().toLowerCase() || "usd",
    featured: formData.get("featured") === "on",
    images,
  };

  if (id) {
    await updatePainting(id, data);
  } else {
    await createPainting({ ...data, tones: ["#8a4f5a", "#c9a3ac"] } as PaintingInput);
  }

  revalidateAll();
  redirect(`/admin?toast=${encodeURIComponent(id ? "Piece updated" : "Piece added")}`);
}

export async function deletePiece(formData: FormData): Promise<void> {
  await requireAdmin();
  await deletePainting(String(formData.get("id") ?? ""));
  revalidateAll();
}

export async function toggleFeatured(formData: FormData): Promise<void> {
  await requireAdmin();
  await setFeatured(String(formData.get("id") ?? ""), formData.get("featured") === "true");
  revalidateAll();
}

export async function movePiece(formData: FormData): Promise<void> {
  await requireAdmin();
  const dir = formData.get("dir") === "up" ? -1 : 1;
  await movePainting(String(formData.get("id") ?? ""), dir);
  revalidateAll();
}

// ── settings ─────────────────────────────────────────────────────────────

export async function saveSettings(formData: FormData): Promise<void> {
  await requireAdmin();
  const dollars = (v: FormDataEntryValue | null) => {
    const s = String(v ?? "").trim();
    return s ? Math.round(parseFloat(s) * 100) : 0;
  };
  const freeOver = String(formData.get("freeShippingOver") ?? "").trim();

  await updateSettings({
    shippingCents: dollars(formData.get("shipping")),
    freeShippingOverCents: freeOver ? Math.round(parseFloat(freeOver) * 100) : null,
    processingTime: String(formData.get("processingTime") ?? "").trim(),
    allowedCountries: String(formData.get("allowedCountries") ?? "")
      .split(",")
      .map((c) => c.trim().toUpperCase())
      .filter(Boolean),
    currency: String(formData.get("currency") ?? "usd").trim().toLowerCase() || "usd",
  });

  revalidatePath("/admin/settings");
  redirect(`/admin/settings?toast=${encodeURIComponent("Settings saved")}`);
}

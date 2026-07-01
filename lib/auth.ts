import { SignJWT, jwtVerify } from "jose";

/**
 * Minimal single-admin session: a signed JWT in an httpOnly cookie. No user
 * table — the admin unlocks with ADMIN_PASSWORD. Pure (no next/headers) so it's
 * safe to import from middleware, route handlers and server actions alike.
 */

export const SESSION_COOKIE = "elsy_session";
const ALG = "HS256";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days

function secretKey(): Uint8Array {
  const s = process.env.SESSION_SECRET || "dev-only-insecure-secret-change-me";
  return new TextEncoder().encode(s);
}

export function adminPassword(): string {
  return process.env.ADMIN_PASSWORD || "elsy";
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: MAX_AGE,
};

export async function createSessionToken(): Promise<string> {
  return new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: ALG })
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`)
    .sign(secretKey());
}

export async function verifySessionToken(token?: string): Promise<boolean> {
  if (!token) return false;
  try {
    const { payload } = await jwtVerify(token, secretKey());
    return payload.role === "admin";
  } catch {
    return false;
  }
}

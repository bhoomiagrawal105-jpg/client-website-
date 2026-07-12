/*
 * EDGE-SAFE auth helpers.
 *
 * Next.js middleware runs in the Edge runtime, which does NOT support Node's
 * `crypto` module. This module uses the Web Crypto API (globalThis.crypto.subtle),
 * which works in both the Edge and Node runtimes, so the same HMAC scheme is
 * shared between middleware (edge) and API routes (node).
 */

export const COOKIE_NAME = "cbg_admin";
const MARKER = "authenticated";

function getSecret(): string {
  return process.env.ADMIN_SECRET || "change-me-in-env-please";
}

// HMAC-SHA256 -> lowercase hex, using Web Crypto (edge-compatible).
async function signWebCrypto(value: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(getSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(value));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

// Constant-time-ish string compare (both are fixed-length hex here).
function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function makeSessionToken(): Promise<string> {
  return `${MARKER}.${await signWebCrypto(MARKER)}`;
}

export async function verifyToken(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  const [value, sig] = token.split(".");
  if (value !== MARKER || !sig) return false;
  const expected = await signWebCrypto(MARKER);
  return safeEqual(sig, expected);
}

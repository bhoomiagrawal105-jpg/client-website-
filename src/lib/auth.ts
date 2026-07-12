import { cookies } from "next/headers";
import { COOKIE_NAME, makeSessionToken, verifyToken } from "./auth-edge";

/*
 * Node-runtime auth helpers for API routes and server components.
 * Signing/verification is delegated to auth-edge.ts (Web Crypto) so that the
 * SAME token works in both the Edge middleware and Node API routes.
 */

export { COOKIE_NAME, makeSessionToken, verifyToken };

// Compare the submitted password to ADMIN_PASSWORD (length-safe).
export function checkPassword(password: string): boolean {
  const expected = process.env.ADMIN_PASSWORD || "";
  if (!expected) return false;
  if (password.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < password.length; i++) diff |= password.charCodeAt(i) ^ expected.charCodeAt(i);
  return diff === 0;
}

export async function isAuthenticated(): Promise<boolean> {
  const store = await cookies();
  return verifyToken(store.get(COOKIE_NAME)?.value);
}

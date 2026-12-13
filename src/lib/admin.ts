import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "ld_admin_session";

export function adminPassword(): string {
  return process.env.ADMIN_PASSWORD?.trim() || "les2026";
}

export function sessionToken(): string {
  return createHash("sha256")
    .update(`lesnoy-dvor::${adminPassword()}`)
    .digest("hex");
}

export function checkPassword(input: string): boolean {
  const expected = Buffer.from(adminPassword());
  const actual = Buffer.from(input.trim());
  if (expected.length !== actual.length) return false;
  return timingSafeEqual(expected, actual);
}

export async function isAdmin(): Promise<boolean> {
  const store = await cookies();
  const token = store.get(ADMIN_COOKIE)?.value;
  return Boolean(token) && token === sessionToken();
}

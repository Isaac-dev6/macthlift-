import "server-only";
import { createHash, randomBytes } from "node:crypto";

/**
 * The secret in the result link (/fr/r/<secret>): 32 random bytes, base64url (43 characters).
 * Only its SHA-256 is stored, so the database alone cannot open a result.
 */
const SHAPE = /^[A-Za-z0-9_-]{43}$/;

export function newSecret(): string {
  return randomBytes(32).toString("base64url");
}

export function isSecretShape(value: string): boolean {
  return SHAPE.test(value);
}

export function hashSecret(secret: string): string {
  return createHash("sha256").update(secret).digest("hex");
}

import { createHmac, timingSafeEqual } from 'node:crypto';

const COOKIE_TTL_MS = 8 * 60 * 60 * 1000;

/** Keep session signing and verification on the same configured server secret. */
export function getAdminSessionSecret() {
  return process.env.ADMIN_PASSWORD || process.env.AUTH_GOOGLE_SECRET;
}

export function createAdminSession(secret: string) {
  const expires = String(Date.now() + COOKIE_TTL_MS);
  const signature = createHmac('sha256', secret).update(expires).digest('base64url');
  return `${expires}.${signature}`;
}

export function isAdminSessionValid(token: string | undefined, secret: string | undefined) {
  if (!token || !secret) return false;
  const [expires, signature] = token.split('.');
  if (!expires || !signature || Number(expires) < Date.now()) return false;
  const expected = createHmac('sha256', secret).update(expires).digest('base64url');
  const providedBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);
  return providedBuffer.length === expectedBuffer.length && timingSafeEqual(providedBuffer, expectedBuffer);
}

/** Resolve the OAuth callback origin without trailing slashes or path segments. */
export function getSiteOrigin(requestOrigin: string): string {
  try {
    const requestUrl = new URL(requestOrigin);
    const isLocal = requestUrl.hostname === 'localhost' || requestUrl.hostname === '127.0.0.1';
    if (isLocal) return requestUrl.origin;

    const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
    return configuredUrl ? new URL(configuredUrl).origin : requestUrl.origin;
  } catch {
    return requestOrigin.replace(/\/+$/, '');
  }
}

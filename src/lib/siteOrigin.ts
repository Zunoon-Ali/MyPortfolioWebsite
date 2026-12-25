/** Resolve the OAuth callback origin without trailing slashes or path segments. */
export function getSiteOrigin(requestOrigin: string): string {
  try {
    const requestUrl = new URL(requestOrigin);
    const isLocal = requestUrl.hostname === 'localhost' || requestUrl.hostname === '127.0.0.1';
    if (isLocal) return requestUrl.origin;

    const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
    const configuredOrigin = configuredUrl ? new URL(configuredUrl).origin : requestUrl.origin;
    // Keep OAuth on the verified production domain when a visitor starts from
    // the old Vercel deployment URL. Google requires an exact callback origin.
    if (new URL(configuredOrigin).hostname === 'portfolio-zunoon.vercel.app') {
      return 'https://www.zunoonalise.me';
    }
    if (requestUrl.hostname === 'portfolio-zunoon.vercel.app') {
      return 'https://www.zunoonalise.me';
    }
    return configuredOrigin;
  } catch {
    return requestOrigin.replace(/\/+$/, '');
  }
}

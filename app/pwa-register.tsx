'use client';

import { useEffect } from 'react';

export default function PwaRegister() {
  useEffect(() => {
    // This portfolio previously shipped as a Vite app with a different client
    // bundle. Remove any worker left by that deployment so mobile browsers do
    // not mix cached Vite assets with the current Next.js App Router runtime.
    if (!('serviceWorker' in navigator)) return;

    let cancelled = false;
    const clearLegacyAppCache = async () => {
      try {
        const registrations = await navigator.serviceWorker.getRegistrations();
        await Promise.all(registrations.map((registration) => registration.unregister()));

        if ('caches' in window) {
          const cacheNames = await window.caches.keys();
          await Promise.all(cacheNames.map((cacheName) => window.caches.delete(cacheName)));
        }
      } catch {
        // The site remains usable when browser storage cleanup is unavailable.
      }
    };

    if (!cancelled) void clearLegacyAppCache();
    return () => { cancelled = true; };
  }, []);
  return null;
}

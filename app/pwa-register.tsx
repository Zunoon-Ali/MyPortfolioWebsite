'use client';

import { useEffect } from 'react';

const RETIRED_WORKER_PATH = '/sw.js';

export default function PwaRegister() {
  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;

    const retireOldWorker = async () => {
      try {
        const registrations = await navigator.serviceWorker.getRegistrations();
        const legacyRegistrations = registrations.filter((registration) => {
          try {
            const workerUrl = new URL(registration.active?.scriptURL || registration.waiting?.scriptURL || registration.installing?.scriptURL || '');
            return workerUrl.origin === window.location.origin && workerUrl.pathname === RETIRED_WORKER_PATH;
          } catch {
            return false;
          }
        });
        await Promise.all(legacyRegistrations.map((registration) => registration.unregister().catch(() => false)));
        await caches.delete('zunoon-portfolio-v1').catch(() => false);
      } catch {
        // Worker APIs may be unavailable in private browsing or restricted modes.
      }
    };

    void retireOldWorker();
  }, []);

  return null;
}

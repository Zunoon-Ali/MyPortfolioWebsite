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
            return new URL(registration.active?.scriptURL || registration.waiting?.scriptURL || registration.installing?.scriptURL || '').pathname === RETIRED_WORKER_PATH;
          } catch {
            return false;
          }
        });
        if (!legacyRegistrations.length) return;

        // Updating installs the tiny retirement worker, which stops intercepting
        // requests and unregisters itself after activation. Unregistering first
        // can leave the old controller attached to this open mobile tab. Do not
        // reload the page here: that can interrupt admin sign-in or OTP entry.
        await Promise.all(legacyRegistrations.map((registration) => registration.update().catch(() => undefined)));
      } catch {
        // Worker APIs may be unavailable in private browsing or restricted modes.
      }
    };

    void retireOldWorker();
  }, []);

  return null;
}

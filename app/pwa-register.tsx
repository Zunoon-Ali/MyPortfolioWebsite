'use client';

import { useEffect } from 'react';

const RETIRED_WORKER_PATH = '/sw.js';
const RELOAD_GUARD = 'zunoon-retired-worker-reload-v1';

export default function PwaRegister() {
  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;

    let disposed = false;
    let reloadTimer = 0;
    let shouldReload = false;

    const reloadOnce = () => {
      if (disposed || !shouldReload) return;
      try {
        if (window.sessionStorage.getItem(RELOAD_GUARD)) return;
        window.sessionStorage.setItem(RELOAD_GUARD, '1');
        window.location.reload();
      } catch {
        // Keep the page usable when private browsing blocks session storage.
      }
    };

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

        const controller = navigator.serviceWorker.controller;
        shouldReload = Boolean(controller && legacyRegistrations.some((registration) =>
          registration.active?.scriptURL === controller.scriptURL,
        ));

        // Updating installs the tiny retirement worker, which stops intercepting
        // requests and unregisters itself after activation. Unregistering first
        // can leave the old controller attached to this open mobile tab.
        await Promise.all(legacyRegistrations.map((registration) => registration.update().catch(() => undefined)));

        if (shouldReload) {
          navigator.serviceWorker.addEventListener('controllerchange', reloadOnce, { once: true });
          reloadTimer = window.setTimeout(reloadOnce, 1600);
        }
      } catch {
        // Worker APIs may be unavailable in private browsing or restricted modes.
      }
    };

    void retireOldWorker();
    return () => {
      disposed = true;
      window.clearTimeout(reloadTimer);
      navigator.serviceWorker.removeEventListener('controllerchange', reloadOnce);
    };
  }, []);

  return null;
}

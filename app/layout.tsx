import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import type { ReactNode } from 'react';
import '../src/index.css';
import '../src/studio.css';
import PwaRegister from './pwa-register';

const baseMetadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://portfolio-zunoon.vercel.app'),
  title: {
    default: 'Zunoon Ali® — Full Stack Software Developer',
    template: '%s | Zunoon Ali®',
  },
  description: 'Zunoon Ali designs and builds thoughtful web applications, business systems, and digital products from Karachi, Pakistan.',
  keywords: ['Zunoon Ali', 'Full Stack Developer', 'Next.js Developer', 'React Developer', 'Software Engineer Karachi', 'Portfolio'],
  authors: [{ name: 'Zunoon Ali' }],
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  openGraph: { title: 'Zunoon Ali® — Full Stack Software Developer', description: 'Digital products and business software built with care.', type: 'website', locale: 'en_US', images: [{ url: '/assets/zunoon-hero.png', width: 1024, height: 1536, alt: 'Zunoon Ali, Full Stack Software Developer' }] },
  twitter: { card: 'summary_large_image', title: 'Zunoon Ali® — Full Stack Software Developer', description: 'Digital products and business software built with care.', images: ['/assets/zunoon-hero.png'] },
  icons: { icon: '/zunoon-icon.png' },
  manifest: '/manifest.webmanifest',
};

export async function generateMetadata(): Promise<Metadata> {
  let seo: Record<string, unknown> = {};
  try {
    const [{ db }, { siteContent }, { eq }] = await Promise.all([
      import('@/lib/db'), import('@/lib/schema'), import('drizzle-orm'),
    ]);
    const [row] = await db.select({ value: siteContent.value }).from(siteContent).where(eq(siteContent.key, 'seo')).limit(1);
    if (row?.value && typeof row.value === 'object' && !Array.isArray(row.value)) seo = row.value as Record<string, unknown>;
  } catch {
    // Keep default metadata if the optional content database is not available.
  }

  const title = typeof seo.title === 'string' && seo.title.trim() ? seo.title.trim() : 'Zunoon Ali® — Full Stack Software Developer';
  const description = typeof seo.description === 'string' && seo.description.trim() ? seo.description.trim() : 'Zunoon Ali designs and builds thoughtful web applications, business systems, and digital products from Karachi, Pakistan.';
  const canonical = typeof seo.canonical === 'string' && seo.canonical.trim() ? seo.canonical.trim() : '/';
  const image = typeof seo.ogImage === 'string' && seo.ogImage.trim() ? seo.ogImage.trim() : '/assets/zunoon-editorial.jpeg';
  const noIndex = typeof seo.robots === 'string' && seo.robots.toLowerCase().includes('noindex');
  return {
    ...baseMetadata,
    title,
    description,
    alternates: { canonical },
    robots: noIndex ? { index: false, follow: false } : baseMetadata.robots,
    openGraph: { ...baseMetadata.openGraph, title, description, images: [{ url: image, alt: 'Zunoon Ali, Full Stack Software Developer' }] },
    twitter: { ...baseMetadata.twitter, title, description, images: [image] },
  };
}

export const viewport: Viewport = { themeColor: '#101812', colorScheme: 'dark light' };

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Zunoon Ali',
  jobTitle: 'Full Stack Software Developer',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://portfolio-zunoon.vercel.app',
  sameAs: ['https://github.com/Zunoon1090'],
};

const retireLegacyWorkerScript = `(() => {
  if (!('serviceWorker' in navigator)) return;
  navigator.serviceWorker.getRegistrations().then((registrations) => {
    registrations.forEach((registration) => {
      const worker = registration.active || registration.waiting || registration.installing;
      if (!worker) return;
      try {
        const workerUrl = new URL(worker.scriptURL);
        if (workerUrl.origin === location.origin && workerUrl.pathname === '/sw.js') {
          // The former worker used network-first plus Response.error() on
          // failure. That can fail the document navigation before an updated
          // worker ever gets a chance to install, so retire the registration
          // directly from the already-loaded HTML instead of waiting on update.
          registration.unregister().catch(() => {});
        }
      } catch {}
    });
  }).catch(() => {});
  caches.delete('zunoon-portfolio-v1').catch(() => {});
})();`;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Script id="retire-legacy-portfolio-worker" strategy="beforeInteractive">{retireLegacyWorkerScript}</Script>
        {children}
        <PwaRegister />
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '../src/index.css';
import PwaRegister from './pwa-register';

export const metadata: Metadata = {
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
  icons: { icon: '/assets/logo.png' },
  manifest: '/manifest.webmanifest',
};

export const viewport: Viewport = { themeColor: '#132337', colorScheme: 'dark light' };

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Zunoon Ali',
  jobTitle: 'Full Stack Software Developer',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://portfolio-zunoon.vercel.app',
  sameAs: ['https://github.com/Zunoon1090'],
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
        <PwaRegister />
      </body>
    </html>
  );
}

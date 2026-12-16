import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { BlogShell } from './BlogShell';

export const metadata: Metadata = {
  title: 'Writing',
  description: 'Notes on software, product engineering, and building for real business needs.',
  alternates: { canonical: '/blogs' },
  openGraph: { type: 'website', title: 'Writing — Zunoon Ali', description: 'Notes on software, product engineering, and building for real business needs.' },
};

export default function BlogsLayout({ children }: { children: ReactNode }) {
  return <BlogShell>{children}</BlogShell>;
}

'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { BackToTop } from '@/components/BackToTop';

export function BlogShell({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const saved = window.localStorage.getItem('zunoon-theme');
    const initial = saved === 'light' || saved === 'dark'
      ? saved
      : window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    setTheme(initial);
    document.documentElement.dataset.theme = initial;
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    window.localStorage.setItem('zunoon-theme', next);
    document.documentElement.dataset.theme = next;
    setTheme(next);
  };

  return (
    <div className="portfolio-root blog-site-shell" data-theme={theme}>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      {children}
      <Footer />
      <BackToTop />
    </div>
  );
}

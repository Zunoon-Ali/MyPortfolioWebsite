'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { BackToTop } from '@/components/BackToTop';

export function BlogShell({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [blogTemplate, setBlogTemplate] = useState('blog-grid');
  const [blogVisible, setBlogVisible] = useState(true);
  const [footerVisible, setFooterVisible] = useState(true);

  useEffect(() => {
    let alive = true;
    const saved = window.localStorage.getItem('zunoon-theme');
    const initial = saved === 'light' || saved === 'dark'
      ? saved
      : window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    setTheme(initial);
    document.documentElement.dataset.theme = initial;
    fetch('/api/portfolio').then((response) => response.ok ? response.json() : {}).then((data: { sections?: Array<{ id?: string; template?: string; visible?: boolean }> }) => {
      if (!alive) return;
      const sections = Array.isArray(data.sections) ? data.sections : [];
      const journal = sections.find((section) => section.id === 'journal');
      const footer = sections.find((section) => section.id === 'footer');
      if (journal?.template) setBlogTemplate(journal.template);
      if (journal) setBlogVisible(journal.visible !== false);
      if (footer) setFooterVisible(footer.visible !== false);
    }).catch(() => undefined);
    return () => { alive = false; };
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    window.localStorage.setItem('zunoon-theme', next);
    document.documentElement.dataset.theme = next;
    setTheme(next);
  };

  return (
    <div className="portfolio-root blog-site-shell" data-theme={theme} data-blog-template={blogTemplate} data-blog-visible={blogVisible} data-footer-visible={footerVisible}>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      {children}
      <Footer />
      <BackToTop />
    </div>
  );
}

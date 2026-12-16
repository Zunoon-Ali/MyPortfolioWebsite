'use client';

import React, { useState, useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Intro } from './components/Intro';
import { ProjectsHorizontal } from './components/ProjectsHorizontal';
import { ProjectsSection } from './components/ProjectsSection';
import { WhatICanBuild } from './components/WhatICanBuild';
import { Capabilities } from './components/Capabilities';
import { TechStack } from './components/TechStack';
import { DiagonalMarquee } from './components/DiagonalMarquee';
import { Approach } from './components/Approach';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { AIChatbot } from './components/AIChatbot';
import { PortfolioContentProvider } from './components/PortfolioContentProvider';
import { FAQ } from './components/FAQ';
import { Testimonials } from './components/Testimonials';
import { BackToTop } from './components/BackToTop';

gsap.registerPlugin(ScrollTrigger);

export const App: React.FC = () => {
  const loadingComplete = true;
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [queryClient] = useState(() => new QueryClient({ defaultOptions: { queries: { staleTime: 300_000, retry: 1 } } }));

  useEffect(() => {
    const saved = window.localStorage.getItem('zunoon-theme');
    const initial = saved === 'light' || saved === 'dark'
      ? saved
      : window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    document.documentElement.dataset.theme = initial;
    setTheme(initial);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    window.localStorage.setItem('zunoon-theme', next);
    document.documentElement.dataset.theme = next;
    setTheme(next);
  };

  useEffect(() => {
    if (loadingComplete) {
      let frame = 0;
      const refresh = () => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => ScrollTrigger.refresh());
      };
      const timer = window.setTimeout(refresh, 120);
      document.fonts?.ready.then(refresh);
      window.addEventListener('load', refresh, { once: true });
      window.addEventListener('resize', refresh, { passive: true });
      return () => {
        window.clearTimeout(timer);
        cancelAnimationFrame(frame);
        window.removeEventListener('load', refresh);
        window.removeEventListener('resize', refresh);
      };
    }
  }, [loadingComplete]);

  return (
    <QueryClientProvider client={queryClient}><PortfolioContentProvider><div className="portfolio-root" data-theme={theme} suppressHydrationWarning>
      {/* Sticky Frosted Glass Header with WhatsApp */}
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      {/* Main Content */}
      <main id="main-content">
        {/* HERO: 2-col layout, AI avatar with magical wand hover-reveal, background video, magnetic CTAs */}
        <Hero loadingComplete={loadingComplete} />

        {/* Core Philosophy + 3 pillars */}
        <Intro />

        {/* Single pinned project rail: vertical scroll drives the cards forward and backward. */}
        <ProjectsHorizontal />

        {/* Smaller interactive builds follow the featured project rail. */}
        <ProjectsSection />

        {/* Services with category tabs and quick-inquire integration */}
        <WhatICanBuild />

        {/* Diagonal GSAP continuous marquee text band */}
        <DiagonalMarquee />

        {/* Engineering capabilities with horizontal scroll-reveal */}
        <Capabilities />

        {/* GSAP continuous list marquee ticker + interactive 3D tech stack cards */}
        <TechStack />

        {/* Step-by-step development process */}
        <Approach />

        {/* About section with accurate Master Profile + code card */}
        <About />

        <Testimonials />

        <FAQ />

        {/* Project Inquiry Form + WhatsApp card + Formspree submission */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Case Study Modal (Zustand-controlled, keyboard-closeable) */}
      <ProjectModal />

      {/* AI Chatbot Terminal Widget */}
      <AIChatbot />
      <BackToTop />
    </div></PortfolioContentProvider></QueryClientProvider>
  );
};

export default App;

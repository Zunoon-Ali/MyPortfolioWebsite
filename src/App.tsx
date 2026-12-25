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
import { Credentials } from './components/Credentials';
import { Loader } from './components/Loader';
import { DEFAULT_SECTION_SETTINGS, type PortfolioSection } from './data/sectionRegistry';
import { usePortfolioContent } from './components/PortfolioContentProvider';
import { DEFAULT_VISUAL_SETTINGS } from './data/visualSettings';

gsap.registerPlugin(ScrollTrigger);

const renderSection = (section: PortfolioSection, theme: 'dark' | 'light', onToggleTheme: () => void) => {
  switch (section.id) {
    case 'hero': return <Hero theme={theme} onToggleTheme={onToggleTheme} />;
    case 'philosophy': return <Intro />;
    case 'featuredProjects': return <ProjectsHorizontal template={section.template} />;
    case 'otherProjects': return <ProjectsSection template={section.template} />;
    case 'services': return <WhatICanBuild template={section.template} />;
    case 'expertise': return <Capabilities template={section.template} />;
    case 'technology': return <TechStack />;
    case 'about': return <About template={section.template} />;
    case 'credentials': return <Credentials />;
    case 'development': return <Approach template={section.template} />;
    case 'testimonials': return <Testimonials />;
    case 'faq': return <FAQ />;
    case 'contact': return <Contact />;
    default: return null;
  }
};

const PortfolioExperience: React.FC<{ theme: 'dark' | 'light'; onToggleTheme: () => void }> = ({ theme, onToggleTheme }) => {
  const { sections, visualSettings = DEFAULT_VISUAL_SETTINGS } = usePortfolioContent();
  const sectionSettings = sections?.length ? sections : DEFAULT_SECTION_SETTINGS;
  useEffect(() => {
    if (visualSettings.motion === 'off' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const headings = document.querySelectorAll<HTMLElement>('.portfolio-root .heading-lg:not(.gsap-intro-text), .portfolio-root .studio-section-heading h2, .portfolio-root .contact-heading h2, .portfolio-root .footer-editorial-top h2');
    const details = document.querySelectorAll<HTMLElement>('.studio-principles article, .studio-service-detail, .credential-card');
    const cards = document.querySelectorAll<HTMLElement>('.work-reel-copy, .capability-detail, .faq-item, .contact-form-panel');
    const animations: gsap.core.Tween[] = [];
    const entrances: Animation[] = [];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const heading = entry.target as HTMLElement;
        observer.unobserve(heading);
        if (heading.closest('[data-animation="none"]')) return;
        if (heading.matches('.work-reel-copy, .capability-detail, .faq-item, .contact-form-panel')) {
          animations.push(gsap.fromTo(heading, { y: 12, opacity: .82 }, {
            y: 0, opacity: 1, duration: .65, ease: 'power2.out', clearProps: 'transform,opacity',
          }));
          return;
        }
        if (heading.matches('.studio-principles article, .studio-service-detail, .credential-card')) {
          entrances.push(heading.animate(
            [{ opacity: .75, translate: '0 10px' }, { opacity: 1, translate: '0 0' }],
            { duration: 480, easing: 'cubic-bezier(.2,.75,.2,1)' }
          ));
          return;
        }
        animations.push(gsap.fromTo(heading, { y: 18, opacity: .65 }, { y: 0, opacity: 1, duration: .65, ease: 'power2.out', clearProps: 'transform,opacity' }));
      });
    }, { threshold: .15 });
    headings.forEach((heading) => observer.observe(heading));
    details.forEach((detail) => observer.observe(detail));
    cards.forEach((card) => observer.observe(card));
    return () => { observer.disconnect(); animations.forEach((animation) => animation.revert()); entrances.forEach((animation) => animation.cancel()); };
  }, [sectionSettings, visualSettings.motion]);
  return <div className="portfolio-root" data-theme={theme} data-palette={visualSettings.palette}
    data-type={visualSettings.typography} data-motion={visualSettings.motion}
    style={{ '--desktop-card-count': visualSettings.cardsPerRow } as React.CSSProperties} suppressHydrationWarning>
    {visualSettings.intro && visualSettings.motion !== 'off' && <Loader />}
    <Navbar theme={theme} onToggleTheme={onToggleTheme} />
    <main id="main-content">
      {sectionSettings.filter((section) => section.visible && section.id !== 'footer' && section.id !== 'journal').map((section) => (
        <div
          key={section.id}
          className="portfolio-section-shell"
          data-cms-section={section.id}
          data-background={section.background}
          data-animation={section.animationPreset}
          style={{ '--cms-accent': ['#d88948','#d2f36b'].includes(section.accent?.toLowerCase()) ? 'var(--signal)' : section.accent } as React.CSSProperties}
        >
          {renderSection(section, theme, onToggleTheme)}
        </div>
      ))}
    </main>
    {sectionSettings.find((section) => section.id === 'footer')?.visible !== false && <Footer />}
    <ProjectModal />
    <AIChatbot />
    <BackToTop />
  </div>;
};

export const App: React.FC = () => {
  const loadingComplete = true;
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [queryClient] = useState(() => new QueryClient({ defaultOptions: { queries: { staleTime: 300_000, retry: 1 } } }));

  useEffect(() => {
    const saved = window.localStorage.getItem('zunoon-theme');
    const initial = saved === 'light' || saved === 'dark'
      ? saved
      : 'dark';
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
    const mobileLayout = window.matchMedia('(pointer: coarse), (max-width: 767px)').matches;
    if (loadingComplete && !mobileLayout) {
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

  return <QueryClientProvider client={queryClient}><PortfolioContentProvider><PortfolioExperience theme={theme} onToggleTheme={toggleTheme} /></PortfolioContentProvider></QueryClientProvider>;
};

export default App;

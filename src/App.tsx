import React, { useState } from 'react';
import { Loader } from './components/Loader';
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
import { WhatsAppButton } from './components/WhatsAppButton';

export const App: React.FC = () => {
  const [, setLoadingComplete] = useState<boolean>(false);

  return (
    <div className="portfolio-root">
      {/* Fast Premium Loader */}
      <Loader onComplete={() => setLoadingComplete(true)} />

      {/* Sticky Frosted Glass Header with WhatsApp */}
      <Navbar />

      {/* Main Content */}
      <main id="main-content">
        {/* HERO: 2-col layout, AI avatar with magical wand hover-reveal, background video, magnetic CTAs */}
        <Hero />

        {/* Core Philosophy + 3 pillars */}
        <Intro />

        {/* Pinned horizontal scroll section driven by vertical scroll (GSAP ScrollTrigger) */}
        <ProjectsHorizontal />

        {/* GSAP scroll-animated project Bento grid + case study modals */}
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

        {/* Project Inquiry Form + WhatsApp card + Formspree submission */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Case Study Modal (Zustand-controlled, keyboard-closeable) */}
      <ProjectModal />

      {/* AI Chatbot Widget with WhatsApp integration */}
      <AIChatbot />

      {/* Direct Floating WhatsApp Action Button */}
      <WhatsAppButton />
    </div>
  );
};

export default App;

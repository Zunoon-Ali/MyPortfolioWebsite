import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { HeroPortraitLens } from './HeroPortraitLens';
import { HeroAmbientCanvas } from './HeroAmbientCanvas';
import { usePortfolioContent } from './PortfolioContentProvider';
import { FiArrowDown, FiArrowUpRight } from 'react-icons/fi';

interface HeroProps {
  loadingComplete?: boolean;
}

export const Hero: React.FC<HeroProps> = ({ loadingComplete = true }) => {
  const { personalInfo, techStack } = usePortfolioContent();
  const heroRef = useRef<HTMLElement | null>(null);
  const btnWorkRef = useRef<HTMLButtonElement | null>(null);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // GSAP Hero Entrance & Magnetic Button Interactions
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse), (max-width: 767px)').matches;
    if (prefersReducedMotion || !heroRef.current) return;
    if (!loadingComplete) return;

    const cleanups: Array<() => void> = [];
    const ctx = gsap.context(() => {
      // Staggered text & badge entrance
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.gsap-hero-pill',
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, delay: 0.15 }
      )
        .fromTo(
          '.hero-title-line',
          { yPercent: 110, opacity: 0, filter: 'blur(9px)' },
          { yPercent: 0, opacity: 1, filter: 'blur(0px)', duration: 0.9, stagger: 0.14 },
          '-=0.25'
        )
        .fromTo(
          '.gsap-hero-sub',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          '-=0.3'
        )
        .fromTo(
          '.gsap-hero-actions',
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5 },
          '-=0.25'
        )
        .fromTo('.hero-tech-note', { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, '-=0.15');

      // Magnetic hover physics for buttons
      const applyMagnetic = (element: HTMLElement | null) => {
        if (!element) return;
        const xTo = gsap.quickTo(element, 'x', { duration: 0.35, ease: 'power2.out' });
        const yTo = gsap.quickTo(element, 'y', { duration: 0.35, ease: 'power2.out' });

        const onMouseMove = (e: MouseEvent) => {
          const rect = element.getBoundingClientRect();
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;
          const dx = e.clientX - centerX;
          const dy = e.clientY - centerY;

          xTo(dx * 0.35);
          yTo(dy * 0.35);
        };

        const onMouseLeave = () => {
          gsap.to(element, {
            x: 0,
            y: 0,
            scale: 1,
            duration: 0.6,
            ease: 'elastic.out(1, 0.4)',
          });
        };

        element.addEventListener('mousemove', onMouseMove);
        element.addEventListener('mouseleave', onMouseLeave);
        cleanups.push(() => {
          element.removeEventListener('mousemove', onMouseMove);
          element.removeEventListener('mouseleave', onMouseLeave);
        });
      };

      applyMagnetic(btnWorkRef.current);
    }, heroRef);

    return () => { cleanups.forEach((cleanup) => cleanup()); ctx.revert(); };
  }, [loadingComplete]);

  return (
    <section id="top" ref={heroRef} className="hero hero-expansive">
      {/* Ambient background lighting */}
      <div className="hero-bg-glow" aria-hidden="true" />
      <div className="hero-grid-pattern" aria-hidden="true" />
      <HeroAmbientCanvas />

      <div className="container hero-content">
        <div className="hero-grid-layout">
          {/* Left Column: Headline & Information */}
          <div className="hero-text-col">
            {/* Short brand signal */}
            <div className="hero-avail-pill gsap-hero-pill">
              <span className="glow-dot" />
              <span>{personalInfo.availability}</span>
            </div>

            <p className="hero-kicker gsap-hero-pill">{personalInfo.name.toUpperCase()}® <span>/</span> {personalInfo.shortRole.toUpperCase()} <span>/</span> {personalInfo.location.toUpperCase()}</p>

            {/* Name-first identity */}
            <h1 className="hero-title hero-title-monumental gsap-hero-title" aria-label="I engineer digital experiences that move business forward">
              <span className="hero-title-line-mask"><span className="hero-name-line hero-title-line">I engineer digital</span></span>
              <span className="hero-title-line-mask"><span className="hero-name-line hero-title-line">experiences that</span></span>
              <span className="hero-title-line-mask"><span className="hero-role-line hero-title-line">move business forward.</span></span>
            </h1>

            {/* One clear point of view */}
            <p className="hero-subtitle hero-subtitle-spacious gsap-hero-sub">
              Thoughtful web platforms and business systems, engineered to turn complex work into clear, dependable products.
            </p>

            {/* Compact primary actions */}
            <div className="hero-actions gsap-hero-actions">
              <button
                ref={btnWorkRef}
                onClick={() => scrollTo('systems-showcase')}
                className="btn btn-primary btn-lg magnetic-btn"
              >
                <span>Explore selected work</span>
                <FiArrowDown className="text-base" />
              </button>

              <button onClick={() => scrollTo('contact')} className="btn btn-secondary btn-lg magnetic-btn">
                <span>Let’s talk</span>
                <FiArrowUpRight className="text-base" />
              </button>
            </div>

            <p className="hero-tech-note">{techStack.slice(0, 4).map((item) => item.name).join(' · ')} <a href="/documents/credentials/muhammad-zunoon-ali-cv.pdf" download="Muhammad-Zunoon-Ali-Resume.pdf">Resume ↗</a></p>
          </div>

          {/* Right Column: personal brand portrait */}
          <div className="hero-portrait-col">
            <HeroPortraitLens />
          </div>
        </div>
      </div>

      {/* Scroll indicator with SVG icon */}
      <div className="hero-scroll-hint" aria-hidden="true">
        <span>Scroll Down</span>
        <div className="scroll-chevron" />
      </div>
    </section>
  );
};

export default Hero;

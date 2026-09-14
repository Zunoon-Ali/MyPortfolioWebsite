import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { PERSONAL_INFO } from '../data/portfolioData';
import { HeroPortraitLens } from './HeroPortraitLens';
import { FaWhatsapp } from 'react-icons/fa6';
import { FiArrowDown, FiArrowUpRight, FiLayers, FiShield, FiZap, FiClock } from 'react-icons/fi';

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement | null>(null);
  const btnWorkRef = useRef<HTMLButtonElement | null>(null);
  const btnInquireRef = useRef<HTMLButtonElement | null>(null);
  const btnWhatsAppRef = useRef<HTMLAnchorElement | null>(null);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // GSAP Hero Entrance & Magnetic Button Interactions
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      // Staggered text & badge entrance
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.gsap-hero-pill',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, delay: 0.1 }
      )
        .fromTo(
          '.gsap-hero-title',
          { y: 35, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          '-=0.3'
        )
        .fromTo(
          '.gsap-hero-sub',
          { y: 25, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 },
          '-=0.4'
        )
        .fromTo(
          '.gsap-hero-actions',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          '-=0.3'
        )
        .fromTo(
          '.gsap-hero-stat',
          { scale: 0.9, opacity: 0, y: 15 },
          { scale: 1, opacity: 1, y: 0, duration: 0.5, stagger: 0.08 },
          '-=0.2'
        );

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
      };

      applyMagnetic(btnWorkRef.current);
      applyMagnetic(btnInquireRef.current);
      applyMagnetic(btnWhatsAppRef.current);
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="top" ref={heroRef} className="hero hero-expansive">
      {/* Ambient background lighting */}
      <div className="hero-bg-glow" aria-hidden="true" />
      <div className="hero-grid-pattern" aria-hidden="true" />

      <div className="container hero-content">
        <div className="hero-grid-layout">
          {/* Left Column: Headline & Information */}
          <div className="hero-text-col">
            {/* Availability Pill */}
            <div className="hero-avail-pill gsap-hero-pill">
              <span className="glow-dot" />
              <span>{PERSONAL_INFO.availability}</span>
              <span className="text-[var(--clr-txt-muted)]">//</span>
              <span className="text-[var(--clr-txt-muted)]">{PERSONAL_INFO.statusNote}</span>
            </div>

            {/* Expansive Hero Title with Wild Modern Spacing */}
            <h1 className="hero-title hero-title-monumental gsap-hero-title">
              Engineering scalable web systems for{' '}
              <span className="text-gradient">real business problems.</span>
            </h1>

            {/* Subtitle with generous line spacing */}
            <p className="hero-subtitle hero-subtitle-spacious gsap-hero-sub">
              I architect full-stack web applications, enterprise operations platforms (ERPs), and
              high-throughput REST APIs with <strong>Laravel</strong>, <strong>React & Next.js</strong>,
              and normalized transactional databases.
            </p>

            {/* Interactive Hero Buttons with Magnetic GSAP Hover & Clean SVG Icons */}
            <div className="hero-actions gsap-hero-actions">
              <button
                ref={btnWorkRef}
                onClick={() => scrollTo('systems-showcase')}
                className="btn btn-primary btn-lg magnetic-btn"
              >
                <span>Explore Selected Work</span>
                <FiArrowDown className="text-base" />
              </button>

              <button
                ref={btnInquireRef}
                onClick={() => scrollTo('contact')}
                className="btn btn-secondary btn-lg magnetic-btn"
              >
                <span>Start Project Inquiry</span>
                <FiArrowUpRight className="text-base" />
              </button>

              <a
                ref={btnWhatsAppRef}
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-lg magnetic-btn"
              >
                <FaWhatsapp className="text-lg text-white" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Core Stack Highlights with SVG Icons */}
            <div className="hero-stat-row">
              <div className="hero-stat gsap-hero-stat">
                <div className="flex items-center gap-xs mb-xs text-[var(--clr-accent-2)]">
                  <FiLayers className="text-sm" />
                  <span className="hero-stat-num">Full-Stack</span>
                </div>
                <span className="hero-stat-label">Laravel 11 & Next.js 15</span>
              </div>

              <div className="hero-stat gsap-hero-stat">
                <div className="flex items-center gap-xs mb-xs text-emerald-400">
                  <FiShield className="text-sm" />
                  <span className="hero-stat-num">Enterprise ERP</span>
                </div>
                <span className="hero-stat-label">Inventory & Multi-Role RBAC</span>
              </div>

              <div className="hero-stat gsap-hero-stat">
                <div className="flex items-center gap-xs mb-xs text-amber-400">
                  <FiZap className="text-sm" />
                  <span className="hero-stat-num">APIs & Queues</span>
                </div>
                <span className="hero-stat-label">Redis & Background Workers</span>
              </div>

              <div className="hero-stat gsap-hero-stat">
                <div className="flex items-center gap-xs mb-xs text-cyan-400">
                  <FiClock className="text-sm" />
                  <span className="hero-stat-num">&lt; 24 Hours</span>
                </div>
                <span className="hero-stat-label">Guaranteed Direct Response</span>
              </div>
            </div>
          </div>

          {/* Right Column: Real Photo by Default, AI Running Video ONLY on Hover */}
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

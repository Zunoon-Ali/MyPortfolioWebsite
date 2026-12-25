import { portfolioMotionIsOff } from '../lib/visualMotion';
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PARALLAX_PILLARS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export const ParallaxCards: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (portfolioMotionIsOff()) return;
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse), (max-width: 767px)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = container.querySelectorAll('.parallax-pillar-card');

      cards.forEach((card, index) => {
        const speed = parseFloat(card.getAttribute('data-speed') || '0.3');
        const direction = index % 2 === 0 ? -1 : 1;

        gsap.fromTo(
          card,
          { y: direction * 40 * Math.abs(speed) },
          {
            y: -direction * 60 * Math.abs(speed),
            ease: 'none',
            scrollTrigger: {
              trigger: container,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative py-20 lg:py-32 bg-[#0E0E14] overflow-hidden border-t border-b border-white/5"
    >
      <div className="container-custom">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="section-tag mx-auto mb-4">
            <span>Architectural Focus</span>
          </div>
          <h2 className="section-heading mx-auto mb-3 uppercase">
            Engineering In Motion
          </h2>
          <p className="text-secondary text-sm sm:text-base">
            The structural disciplines that transform fragmented concepts into resilient,
            maintainable digital operations.
          </p>
        </div>

        {/* Parallax Floating Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-center">
          {PARALLAX_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.label}
              className="parallax-pillar-card p-6 rounded-2xl bg-gradient-to-br from-[#16161D] to-[#111116] border border-white/10 shadow-xl will-change-transform transition-all duration-300 hover:border-[var(--accent)]/50"
              data-speed={pillar.speed}
            >
              <div className="flex justify-between items-center mb-4">
                <span className="font-mono text-xs text-muted">
                  PILLAR 0{idx + 1}
                </span>

                <span className="font-mono text-xs text-[var(--accent)] bg-[var(--accent)]/10 px-2 py-0.5 rounded">
                  {pillar.tag}
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-primary">
                {pillar.label}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ParallaxCards;
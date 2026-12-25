import { portfolioMotionIsOff } from '../lib/visualMotion';
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const KINETIC_WORDS = [
  { word: 'SYSTEMS', direction: -1, color: '#F3F1EA' },
  { word: 'PRODUCTS', direction: 1, color: '#38BDF8' },
  { word: 'APIs & LOGIC', direction: -1, color: '#A6A6AA' },
  { word: 'INTERFACES', direction: 1, color: '#F3F1EA' },
  { word: 'AUTOMATION', direction: -1, color: '#38BDF8' },
];

export const KineticWords: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (portfolioMotionIsOff()) return;
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse), (max-width: 767px)').matches;
    if (prefersReducedMotion) return;

    const rows = container.querySelectorAll('.kinetic-word-row');

    const ctx = gsap.context(() => {
      rows.forEach((row, i) => {
        const direction = i % 2 === 0 ? -1 : 1;
        gsap.fromTo(
          row,
          { x: direction * 100 },
          {
            x: -direction * 100,
            ease: 'none',
            scrollTrigger: {
              trigger: container,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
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
      className="relative py-20 lg:py-32 bg-[#0B0B0D] overflow-hidden border-t border-b border-white/5"
    >
      <div className="text-center mb-8">
        <span className="font-mono text-xs text-muted tracking-widest uppercase">
          // WHAT I DELIVER
        </span>
      </div>

      <div className="flex flex-col gap-2 select-none">
        {KINETIC_WORDS.map((item, idx) => (
          <div
            key={idx}
            className={`kinetic-word-row whitespace-nowrap px-8 will-change-transform ${
              idx % 2 === 0 ? 'text-left' : 'text-right'
            }`}
          >
            <span
              className="font-sans font-black text-4xl sm:text-7xl md:text-8xl tracking-tighter uppercase inline-block opacity-85 leading-none transition-opacity duration-300"
              style={{ color: item.color }}
            >
              {item.word}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default KineticWords;
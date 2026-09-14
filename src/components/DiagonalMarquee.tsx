import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiZap, FiCpu, FiCode, FiLayers, FiShield, FiDatabase } from 'react-icons/fi';

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_ITEMS = [
  { text: 'ENTERPRISE ERP PLATFORMS', icon: FiLayers },
  { text: 'LARAVEL 11 REST APIS', icon: FiCode },
  { text: 'REACT 19 & NEXT.JS 15', icon: FiCpu },
  { text: 'RELATIONAL DATABASE INTEGRITY', icon: FiDatabase },
  { text: 'SUB-SECOND DATA QUERIES', icon: FiZap },
  { text: 'ROLE-BASED ACCESS CONTROL (RBAC)', icon: FiShield },
  { text: 'PYTHON PIPELINES & AUTOMATION', icon: FiCode },
  { text: 'HIGH-CONCURRENCY BACKENDS', icon: FiCpu },
  { text: 'POSTGRESQL TRANSACTION LOCKS', icon: FiDatabase },
  { text: 'REDIS CACHING & QUEUES', icon: FiZap },
];

export const DiagonalMarquee: React.FC = () => {
  const marqueeRef = useRef<HTMLDivElement | null>(null);
  const trackRef1 = useRef<HTMLDivElement | null>(null);
  const trackRef2 = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !trackRef1.current || !trackRef2.current) return;

    const ctx = gsap.context(() => {
      // Slower, smooth, highly readable GSAP horizontal movement (80s duration)
      const tween1 = gsap.to(trackRef1.current, {
        xPercent: -50,
        repeat: -1,
        duration: 80,
        ease: 'none',
      });

      gsap.set(trackRef2.current, { xPercent: -50 });
      const tween2 = gsap.to(trackRef2.current, {
        xPercent: 0,
        repeat: -1,
        duration: 80,
        ease: 'none',
      });

      // Gentle scroll velocity acceleration
      ScrollTrigger.create({
        trigger: marqueeRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const velocity = Math.abs(self.getVelocity());
          const scale = 1 + Math.min(velocity / 800, 2.5);
          gsap.to([tween1, tween2], {
            timeScale: scale,
            duration: 0.3,
            overwrite: 'auto',
          });
          gsap.to([tween1, tween2], {
            timeScale: 1,
            duration: 1.2,
            delay: 0.3,
            overwrite: 'auto',
          });
        },
      });

      // Hover slow-down
      const container = marqueeRef.current;
      if (container) {
        const onEnter = () => gsap.to([tween1, tween2], { timeScale: 0.2, duration: 0.5 });
        const onLeave = () => gsap.to([tween1, tween2], { timeScale: 1, duration: 0.5 });
        container.addEventListener('mouseenter', onEnter);
        container.addEventListener('mouseleave', onLeave);
      }
    }, marqueeRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={marqueeRef} className="diagonal-marquee-container marquee-large" aria-hidden="true">
      {/* Upper band moving slowly left with large font and SVG icons */}
      <div className="diagonal-band band-upper band-large">
        <div ref={trackRef1} className="diagonal-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => {
            const IconComp = item.icon;
            return (
              <span key={`fwd-${i}`} className="diagonal-item item-large">
                <IconComp className="text-base text-[var(--clr-accent-2)] shrink-0" />
                <span className="marquee-text-large">{item.text}</span>
              </span>
            );
          })}
        </div>
      </div>

      {/* Lower band moving slowly right with large font and SVG icons */}
      <div className="diagonal-band band-lower band-large">
        <div ref={trackRef2} className="diagonal-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].reverse().map((item, i) => {
            const IconComp = item.icon;
            return (
              <span key={`rev-${i}`} className="diagonal-item item-large">
                <IconComp className="text-base text-emerald-400 shrink-0" />
                <span className="marquee-text-large">{item.text}</span>
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default DiagonalMarquee;

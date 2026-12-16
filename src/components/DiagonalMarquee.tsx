import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiZap, FiCpu, FiCode, FiLayers, FiShield, FiDatabase } from 'react-icons/fi';

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_ITEMS = [
  { text: 'ZUNOON ALI', icon: FiZap },
  { text: 'FULL STACK DEVELOPER', icon: FiCode },
  { text: 'REACT · NEXT.JS · LARAVEL', icon: FiLayers },
  { text: 'DIGITAL PRODUCTS WITH PURPOSE', icon: FiCpu },
  { text: 'BUSINESS SOFTWARE · WEB PLATFORMS', icon: FiDatabase },
  { text: 'KARACHI · WORKING WORLDWIDE', icon: FiShield },
];

export const DiagonalMarquee: React.FC = () => {
  const marqueeRef = useRef<HTMLDivElement | null>(null);
  const trackRef1 = useRef<HTMLDivElement | null>(null);
  const trackRef2 = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!trackRef1.current || !trackRef2.current) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      gsap.set([trackRef1.current, trackRef2.current], { '--marquee-speed': 1 });

      if (prefersReducedMotion) return;

      // CSS owns the seamless loop; GSAP only eases its speed from ScrollTrigger.
      // This keeps the words visible and moving even before ScrollTrigger refreshes.
      const upperSpeed = gsap.quickTo(trackRef1.current, '--marquee-speed', { duration: 0.35, ease: 'power2.out' });
      const lowerSpeed = gsap.quickTo(trackRef2.current, '--marquee-speed', { duration: 0.35, ease: 'power2.out' });
      const setSpeed = (speed: number) => { upperSpeed(speed); lowerSpeed(speed); };
      ScrollTrigger.create({
        trigger: marqueeRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const velocity = self.getVelocity();
          const scrollSpeed = gsap.utils.clamp(1, 2.8, 1 + Math.abs(velocity) / 950);
          setSpeed(scrollSpeed);
        },
        onLeave: () => setSpeed(1),
        onLeaveBack: () => setSpeed(1),
      });
      ScrollTrigger.refresh();
    }, marqueeRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={marqueeRef} className="diagonal-marquee-container marquee-large" aria-label="Zunoon Ali technology marquee">
      <div className="container marquee-section-heading">
        <p className="label">Independent developer <span>·</span> Karachi / Worldwide</p>
        <p className="marquee-section-note">Digital work, always in motion.</p>
      </div>
      <div className="diagonal-marquee-stage" aria-hidden="true">
        <div className="diagonal-band band-upper band-large">
          <div ref={trackRef1} className="diagonal-track">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => {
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
        <div className="diagonal-band band-lower band-large">
          <div ref={trackRef2} className="diagonal-track">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].reverse().map((item, i) => {
              const IconComp = item.icon;
              return (
                <span key={`rev-${i}`} className="diagonal-item item-large">
                  <IconComp className="text-base text-[var(--clr-accent-2)] shrink-0" />
                  <span className="marquee-text-large">{item.text}</span>
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DiagonalMarquee;

import { portfolioMotionIsOff } from '../lib/visualMotion';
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

export const DiagonalMarquee: React.FC<{ template?: string }> = ({ template = 'diagonal-cross' }) => {
  const marqueeRef = useRef<HTMLDivElement | null>(null);
  const trackRef1 = useRef<HTMLDivElement | null>(null);
  const trackRef2 = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (portfolioMotionIsOff()) return;
    if (!trackRef1.current || !trackRef2.current) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse), (max-width: 767px)').matches;

    let removeHoverListeners = () => {};
    const ctx = gsap.context(() => {
      const tracks = [trackRef1.current!, trackRef2.current!];
      const distance = () => tracks.map((track) => track.scrollWidth / 2);
      let loops: gsap.core.Tween[] = [];
      const startLoops = () => {
        loops.forEach((loop) => loop.kill());
        const [firstDistance, secondDistance] = distance();
        gsap.set(tracks[0], { x: 0 });
        gsap.set(tracks[1], { x: -secondDistance });
        if (prefersReducedMotion) return;
        loops = [
          gsap.to(tracks[0], { x: -firstDistance, duration: 32, repeat: -1, ease: 'none' }),
          gsap.to(tracks[1], { x: 0, duration: 38, repeat: -1, ease: 'none' }),
        ];
      };
      startLoops();
      const handleResize = () => startLoops();
      window.addEventListener('resize', handleResize);
      const resizeObserver = new ResizeObserver(handleResize);
      tracks.forEach((track) => resizeObserver.observe(track));
      const setMotion = (direction: number, velocity = 0) => {
        const speed = gsap.utils.clamp(0.8, 2, 1 + Math.abs(velocity) / 2800);
        loops.forEach((loop, index) => loop.timeScale((direction * (index === 1 ? -1 : 1)) * speed));
      };
      const pauseOnHover = () => loops.forEach((loop) => loop.pause());
      const resumeOnHover = () => loops.forEach((loop) => loop.resume());
      marqueeRef.current?.addEventListener('mouseenter', pauseOnHover);
      marqueeRef.current?.addEventListener('mouseleave', resumeOnHover);
      removeHoverListeners = () => {
        marqueeRef.current?.removeEventListener('mouseenter', pauseOnHover);
        marqueeRef.current?.removeEventListener('mouseleave', resumeOnHover);
        window.removeEventListener('resize', handleResize);
        resizeObserver.disconnect();
      };
      if (!prefersReducedMotion) {
        ScrollTrigger.create({ start: 0, onUpdate: (self) => setMotion(self.direction || 1, self.getVelocity()) });
      }
    }, marqueeRef);

    return () => { removeHoverListeners(); ctx.revert(); };
  }, []);

  return (
    <section ref={marqueeRef} data-template={template} className="diagonal-marquee-container marquee-large" aria-label="Zunoon Ali technology marquee">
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
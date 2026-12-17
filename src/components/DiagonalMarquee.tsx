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
    if (!trackRef1.current || !trackRef2.current) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let removeHoverListeners = () => {};
    const ctx = gsap.context(() => {
      gsap.set([trackRef1.current, trackRef2.current], { x: 0 });

      if (prefersReducedMotion) return;

      // GSAP owns the loop, so transforms cannot conflict with a CSS keyframe.
      // ScrollTrigger changes timeScale and direction: down scroll advances,
      // up scroll reverses, and the duplicated track makes the loop seamless.
      const tracks = [trackRef1.current!, trackRef2.current!];
      const loops = tracks.map((track, index) => gsap.to(track, {
        xPercent: -50,
        duration: index === 0 ? 26 : 30,
        ease: 'none',
        repeat: -1,
        paused: true,
      }));
      const setMotion = (direction: number, velocity = 0) => {
        const scale = gsap.utils.clamp(0.75, 2.4, 0.75 + Math.abs(velocity) / 1800);
        loops.forEach((loop, index) => loop.timeScale(scale * direction * (index === 1 ? -1 : 1)));
      };
      const pauseOnHover = () => loops.forEach((loop) => loop.pause());
      // `play()` forces forward playback, which cancels the negative timeScale
      // used when the visitor scrolls upward. Unpausing preserves direction.
      const resumeOnHover = () => loops.forEach((loop) => loop.paused(false));
      marqueeRef.current?.addEventListener('mouseenter', pauseOnHover);
      marqueeRef.current?.addEventListener('mouseleave', resumeOnHover);
      removeHoverListeners = () => {
        marqueeRef.current?.removeEventListener('mouseenter', pauseOnHover);
        marqueeRef.current?.removeEventListener('mouseleave', resumeOnHover);
      };
      ScrollTrigger.create({
        trigger: marqueeRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onEnter: () => loops.forEach((loop) => loop.paused(false)),
        onEnterBack: () => loops.forEach((loop) => loop.paused(false)),
        onLeave: () => { setMotion(1); loops.forEach((loop) => loop.pause()); },
        onLeaveBack: () => { setMotion(-1); loops.forEach((loop) => loop.pause()); },
        onUpdate: (self) => {
          setMotion(self.direction || 1, self.getVelocity());
        },
      });
      ScrollTrigger.refresh();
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

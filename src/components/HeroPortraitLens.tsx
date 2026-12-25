'use client';
import { portfolioMotionIsOff } from '../lib/visualMotion';

import Image from 'next/image';
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export const HeroPortraitLens: React.FC = () => {
  const frameRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (portfolioMotionIsOff()) return;
    const frame = frameRef.current;
    if (!frame || window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse), (max-width: 767px)').matches) return;
    let removeListeners = () => undefined;

    const ctx = gsap.context(() => {
      const portrait = frame.querySelector('.hero-portrait-photo');
      gsap.fromTo(portrait, { y: 24, opacity: 0, scale: 1.035 }, { y: 0, opacity: 1, scale: 1, duration: 1.1, ease: 'power3.out', delay: 0.15 });

      if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
      const rotateX = gsap.quickTo(frame, 'rotationX', { duration: 0.6, ease: 'power3.out' });
      const rotateY = gsap.quickTo(frame, 'rotationY', { duration: 0.6, ease: 'power3.out' });
      const onMove = (event: MouseEvent) => {
        const rect = frame.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        rotateX(-py * 4);
        rotateY(px * 5);
      };
      const reset = () => { rotateX(0); rotateY(0); };
      frame.addEventListener('mousemove', onMove);
      frame.addEventListener('mouseleave', reset);
      removeListeners = () => { frame.removeEventListener('mousemove', onMove); frame.removeEventListener('mouseleave', reset); };
    }, frame);

    return () => { removeListeners(); ctx.revert(); };
  }, []);

  return (
    <figure className="hero-portrait-wrapper">
      <div ref={frameRef} className="hero-portrait-frame hero-brand-portrait">
        <Image
          src="/assets/zunoon-editorial.jpeg"
          alt="Zunoon Ali, full stack developer"
          fill
          priority
          sizes="(max-width: 1024px) 72vw, 38vw"
          className="hero-portrait-photo"
        />
        <div className="hero-portrait-shade" aria-hidden="true" />
        <span className="hero-portrait-index">ZA <span>01 / 04</span></span>
        <figcaption className="hero-portrait-caption">
          <span>Building with care.</span>
          <span>Karachi · Worldwide</span>
        </figcaption>
      </div>
      <div className="hero-portrait-footnote"><span>Independent developer</span><span>Available for select work</span></div>
    </figure>
  );
};

export default HeroPortraitLens;
'use client';
import { portfolioMotionIsOff } from '../lib/visualMotion';

import Image from 'next/image';
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PORTRAITS = [
  { src: '/assets/zunoon-editorial.jpeg', alt: 'Zunoon Ali in a black shirt in a warm studio' },
  { src: '/assets/zunoon-blazer.jpeg', alt: 'Zunoon Ali in a dark blazer' },
  { src: '/assets/zunoon-casual.png', alt: 'Zunoon Ali in a black t-shirt' },
];

export function PortraitGallery() {
  const galleryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (portfolioMotionIsOff()) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse), (max-width: 767px)').matches || !galleryRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.about-portrait', { y: 38, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, duration: 0.75, ease: 'power3.out', scrollTrigger: { trigger: galleryRef.current, start: 'top 82%', toggleActions: 'play none none reverse' } });
    }, galleryRef);
    return () => ctx.revert();
  }, []);

  return <div className="about-portraits" ref={galleryRef} aria-label="Portraits of Zunoon Ali">
    {PORTRAITS.map((portrait, index) => <figure className={`about-portrait portrait-${index + 1}`} key={portrait.src} style={{ position: 'relative' }}>
      <Image src={portrait.src} alt={portrait.alt} fill sizes="(max-width: 700px) 72vw, (max-width: 1100px) 42vw, 28vw" />
      <figcaption><span>ZA</span><span>Portrait / 0{index + 1}</span></figcaption>
    </figure>)}
  </div>;
}
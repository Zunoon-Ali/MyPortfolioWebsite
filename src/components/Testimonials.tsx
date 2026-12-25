'use client';
import { portfolioMotionIsOff } from '../lib/visualMotion';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePortfolioContent } from './PortfolioContentProvider';

gsap.registerPlugin(ScrollTrigger);

export function Testimonials() {
  const { testimonials = [], visualSettings } = usePortfolioContent();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (portfolioMotionIsOff()) return;
    if (!testimonials.length || window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse), (max-width: 767px)').matches || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.testimonial-card', { y: 30, opacity: 0.25 }, {
        y: 0, opacity: 1, duration: 0.65, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 82%', toggleActions: 'play none none reverse' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [testimonials.length, visualSettings?.motion]);

  if (!testimonials.length) return null;
  return (
    <section ref={sectionRef} className="section testimonials-editorial" id="testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <div className="section-header-inline">
          <div><p className="label">Kind words</p><h2 className="heading-lg" id="testimonials-title">What collaborators say.</h2></div>
          <p className="body-md max-w-lg">Feedback shared by people I’ve worked with.</p>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((item, index) => <figure className="testimonial-card" key={`${item.name}-${index}`}>
            <blockquote>“{item.quote}”</blockquote>
            <figcaption><span className="testimonial-monogram" aria-hidden="true">{item.name.trim().charAt(0).toUpperCase()}</span><span><strong>{item.name}</strong><small>{[item.role, item.company].filter(Boolean).join(' · ')}</small></span></figcaption>
          </figure>)}
        </div>
      </div>
    </section>
  );
}

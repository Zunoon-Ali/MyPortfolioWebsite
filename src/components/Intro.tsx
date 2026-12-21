import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePortfolioContent } from './PortfolioContentProvider';

gsap.registerPlugin(ScrollTrigger);

export const Intro: React.FC = () => {
  const { personalInfo } = usePortfolioContent();
  const introRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse), (max-width: 767px)').matches;
    if (prefersReducedMotion || !introRef.current) return;

    const ctx = gsap.context(() => {
      // Text reveal
      gsap.from('.gsap-intro-text', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: introRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });

      // Cards staggered entrance + 3D tilt
      const cards = gsap.utils.toArray<HTMLElement>('.gsap-intro-card');
      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { scale: 0.94, y: 30, opacity: 0.3 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            duration: 0.6,
            delay: index * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        const onMouseMove = (e: MouseEvent) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left - rect.width / 2;
          const y = e.clientY - rect.top - rect.height / 2;
          const rotY = (x / (rect.width / 2)) * 6;
          const rotX = -(y / (rect.height / 2)) * 6;
          gsap.to(card, {
            rotateY: rotY,
            rotateX: rotX,
            transformPerspective: 800,
            duration: 0.3,
            ease: 'power2.out',
          });
        };

        const onMouseLeave = () => {
          gsap.to(card, {
            rotateY: 0,
            rotateX: 0,
            duration: 0.5,
            ease: 'elastic.out(1, 0.5)',
          });
        };

        card.addEventListener('mousemove', onMouseMove);
        card.addEventListener('mouseleave', onMouseLeave);
      });
    }, introRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={introRef} className="section bg-[var(--clr-bg-2)] border-t border-b border-[var(--clr-border)]">
      <div className="container">
        <div className="max-w-2xl mb-xl">
          <div className="label mb-sm gsap-intro-text">Philosophy</div>
          <h2 className="heading-lg mb-md gsap-intro-text">
            Turning operational friction into reliable, automated digital products.
          </h2>
          <p className="body-lg gsap-intro-text">{personalInfo.statement}</p>
        </div>

        <div className="grid-3">
          <div className="card card-inner gsap-intro-card">
            <span className="mono text-xs text-[var(--clr-accent-2)] block mb-xs">
              01 // BUSINESS FIRST
            </span>
            <h3 className="heading-md mb-xs text-base">Commercial Impact</h3>
            <p className="body-sm">
              Every architectural decision is tied directly to reducing manual overhead, preventing
              data loss, and speeding up business operations.
            </p>
          </div>

          <div className="card card-inner gsap-intro-card">
            <span className="mono text-xs text-[var(--clr-accent-2)] block mb-xs">
              02 // RELATIONAL INTEGRITY
            </span>
            <h3 className="heading-md mb-xs text-base">Strict Architecture</h3>
            <p className="body-sm">
              Relational schemas, transactional consistency, normalized foreign keys, and clean API
              boundaries that prevent silent failures.
            </p>
          </div>

          <div className="card card-inner gsap-intro-card">
            <span className="mono text-xs text-[var(--clr-accent-2)] block mb-xs">
              03 // END-TO-END CRAFT
            </span>
            <h3 className="heading-md mb-xs text-base">Full-Lifecycle Delivery</h3>
            <p className="body-sm">
              From database schema migrations and background worker queues to responsive, accessible
              React interfaces built for day-to-day operators.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Intro;

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePortfolioContent } from './PortfolioContentProvider';

gsap.registerPlugin(ScrollTrigger);

export const TechStack: React.FC = () => {
  const { techStack: TECH_STACK, visualSettings } = usePortfolioContent();
  const [category, setCategory] = useState('All tools');
  const categories = ['All tools', ...Array.from(new Set(TECH_STACK.map((item) => item.category)))];
  const visible = category === 'All tools' ? TECH_STACK : TECH_STACK.filter((item) => item.category === category);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse), (max-width: 767px)').matches;
    if (visualSettings?.motion === 'off' || prefersReducedMotion || !sectionRef.current) return;

    const cleanups: Array<() => void> = [];
    const ctx = gsap.context(() => {
      // Section Heading GSAP Reveal
      gsap.from('.gsap-stack-title', {
        y: 35,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          toggleActions: 'play reverse play reverse',
        },
      });

      // Tech Cards GSAP Scale & 3D Hover Tilt
      const cards = gsap.utils.toArray<HTMLElement>('.gsap-tech-card');
      cards.forEach((card, index) => {
        // Entrance on scroll up/down
        gsap.fromTo(
          card,
          { scale: 0.92, y: 35, opacity: 0.2 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            duration: 0.6,
            delay: (index % 4) * 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              toggleActions: 'play reverse play reverse',
            },
          }
        );

        // 3D Tilt on Mouse Move
        const onMouseMove = (e: MouseEvent) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left - rect.width / 2;
          const y = e.clientY - rect.top - rect.height / 2;
          const rotY = (x / (rect.width / 2)) * 8;
          const rotX = -(y / (rect.height / 2)) * 8;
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
            duration: 0.6,
            ease: 'elastic.out(1, 0.5)',
          });
        };

        card.addEventListener('mousemove', onMouseMove);
        card.addEventListener('mouseleave', onMouseLeave);
        cleanups.push(() => {
          card.removeEventListener('mousemove', onMouseMove);
          card.removeEventListener('mouseleave', onMouseLeave);
        });
      });
    }, sectionRef);

    return () => {
      cleanups.forEach((cleanup) => cleanup());
      ctx.revert();
    };
  }, [TECH_STACK, category, visualSettings?.motion]);

  return (
    <section id="stack" ref={sectionRef} className="section stack-studio">
      <div className="container">
        {/* Section Heading with GSAP animation */}
        <div className="section-header-inline gsap-stack-title mb-xl">
          <div>
            <div className="label mb-sm">Tools of the Craft</div>
            <h2 className="heading-lg">Technology Stack & Tooling</h2>
          </div>
          <p className="body-md max-w-lg">
            Selected for stability, long-term support, broad community ecosystem, and production
            performance.
          </p>
        </div>

        {/* 3D Interactive Tech Stack Cards */}
        <div className="stack-filters" aria-label="Filter technologies">
          {categories.map((name) => <button type="button" key={name} aria-pressed={category === name} onClick={() => setCategory(name)}>{name}</button>)}
        </div>
        <div className="stack-grid">
          {visible.map((item, index) => (
            <div
              key={item.name}
              className="card card-inner gsap-tech-card flex flex-col justify-between bg-[var(--clr-bg-card)] transition-shadow"
            >
              <div>
                <span className="stack-card-index">{String(index + 1).padStart(2, '0')}</span>
                <div className="flex items-center justify-between mb-xs">
                  <span className="mono text-xs text-[var(--clr-accent-2)]">{item.category}</span>
                  <span className="badge badge-accent">{item.badge}</span>
                </div>
                <h3 className="heading-md text-base mb-xs" title={item.name}>{item.name}</h3>
                <p className="body-sm mb-sm">{item.description}</p>
              </div>

              <div className="pt-xs border-t border-[var(--clr-border)] flex items-center justify-between">
                <span className="mono text-[11px] text-[var(--clr-txt-muted)]">Verified Production</span>
                <span className="text-[var(--clr-accent-2)] text-xs">● Active</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePortfolioContent } from './PortfolioContentProvider';

gsap.registerPlugin(ScrollTrigger);

const TICKER_ITEMS = [
  'Laravel 11',
  'React 19',
  'Next.js 15',
  'PHP 8.3',
  'TypeScript',
  'Python',
  'PostgreSQL',
  'MySQL',
  'Redis',
  'Docker',
  'REST APIs',
  'Tailwind CSS',
  'Git / GitHub',
  'ERP Architecture',
  'Stripe Webhooks',
  'Microservices',
];

export const TechStack: React.FC = () => {
  const { techStack: TECH_STACK } = usePortfolioContent();
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const tickerTrackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const cleanups: Array<() => void> = [];
    const ctx = gsap.context(() => {
      // 1. GSAP Continuous List Marquee Animation
      if (tickerTrackRef.current) {
        const tickerTween = gsap.to(tickerTrackRef.current, {
          xPercent: -50,
          repeat: -1,
          duration: 46,
          ease: 'none',
        });

        const track = tickerTrackRef.current;
        const setSpeed = gsap.quickTo(tickerTween, 'timeScale', { duration: 0.35, ease: 'power2.out' });
        const onEnter = () => setSpeed(0.18);
        const onLeave = () => setSpeed(1);
        track.addEventListener('mouseenter', onEnter);
        track.addEventListener('mouseleave', onLeave);
        cleanups.push(() => {
          track.removeEventListener('mouseenter', onEnter);
          track.removeEventListener('mouseleave', onLeave);
        });

        ScrollTrigger.create({
          trigger: track,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            const vel = Math.abs(self.getVelocity());
            setSpeed(1 + Math.min(vel / 900, 2.2));
          },
          onLeave: () => setSpeed(1),
          onLeaveBack: () => setSpeed(1),
        });
      }

      // 2. Section Heading GSAP Reveal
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

      // 3. Tech Cards GSAP Scale & 3D Hover Tilt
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
      });
    }, sectionRef);

    return () => {
      cleanups.forEach((cleanup) => cleanup());
      ctx.revert();
    };
  }, [TECH_STACK]);

  return (
    <section id="stack" ref={sectionRef} className="section bg-[var(--clr-bg-2)] border-t border-b border-[var(--clr-border)]">
      {/* GSAP Powered Continuous List Marquee */}
      <div className="ticker-section mb-3xl overflow-hidden cursor-pointer" aria-hidden="true">
        <div ref={tickerTrackRef} className="ticker-wrapper flex will-change-transform py-2">
          <div className="ticker-set flex items-center shrink-0 gap-md">
            {TICKER_ITEMS.map((item, idx) => (
              <React.Fragment key={`t1-${idx}`}>
                <span className="ticker-item font-mono text-base font-bold tracking-wider text-white/90">{item}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--clr-accent-2)] shrink-0" />
              </React.Fragment>
            ))}
          </div>
          <div className="ticker-set flex items-center shrink-0 gap-md">
            {TICKER_ITEMS.map((item, idx) => (
              <React.Fragment key={`t2-${idx}`}>
                <span className="ticker-item font-mono text-base font-bold tracking-wider text-white/90">{item}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--clr-accent-2)] shrink-0" />
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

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
        <div className="grid-auto">
          {TECH_STACK.map((item) => (
            <div
              key={item.name}
              className="card card-inner gsap-tech-card flex flex-col justify-between bg-[var(--clr-bg-card)] transition-shadow"
            >
              <div>
                <div className="flex items-center justify-between mb-xs">
                  <span className="mono text-xs text-[var(--clr-accent-2)]">{item.category}</span>
                  <span className="badge badge-accent">{item.badge}</span>
                </div>
                <h3 className="heading-md text-base mb-xs">{item.name}</h3>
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

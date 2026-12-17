import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiCheckCircle, FiCpu, FiServer, FiLayers, FiDatabase } from 'react-icons/fi';
import { usePortfolioContent } from './PortfolioContentProvider';

gsap.registerPlugin(ScrollTrigger);

const CAP_COLORS: Record<string, { border: string; bg: string; text: string }> = {
  'architecture': { border: '#d88948', bg: 'rgba(216,137,72,0.08)', text: '#e6a66e' },
  'apis': { border: '#9ccde0', bg: 'rgba(156,205,224,0.08)', text: '#9ccde0' },
  'frontend': { border: '#f1ede5', bg: 'rgba(241,237,229,0.07)', text: '#f1ede5' },
  'data': { border: '#702d40', bg: 'rgba(112,45,64,0.14)', text: '#d88da0' },
};

const CAP_ICONS = [FiCpu, FiServer, FiLayers, FiDatabase];

export const Capabilities: React.FC<{ template?: string }> = ({ template = 'active-stack' }) => {
  const { capabilities: CAPABILITIES } = usePortfolioContent();
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [activeCapId, setActiveCapId] = useState<string>(CAPABILITIES[0]?.id ?? '');

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Scroll-linked active highlighting on left rail
      CAPABILITIES.forEach((cap) => {
        ScrollTrigger.create({
          trigger: `#cap-item-${cap.id}`,
          start: 'top 60%',
          end: 'bottom 40%',
          onEnter: () => setActiveCapId(cap.id),
          onEnterBack: () => setActiveCapId(cap.id),
        });
      });

      // Stagger entrance animation
      const items = gsap.utils.toArray<HTMLElement>('.gsap-capability-item');
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { x: -30, opacity: 0.2 },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [CAPABILITIES]);

  return (
    <section id="capabilities" ref={sectionRef} data-template={template} className="section bg-[var(--clr-bg)]">
      <div className="container">
        <div className="section-header-inline">
          <div>
            <div className="label mb-sm">Core Engineering Pillars</div>
            <h2 className="heading-lg">Specialized Capabilities</h2>
          </div>
          <p className="body-md max-w-lg">
            Scroll through to observe active engineering disciplines with real-time left rail status
            tracking.
          </p>
        </div>

        <div className="capability-list-wrap">
          {CAPABILITIES.map((cap, idx) => {
            const isActive = activeCapId === cap.id;
            const theme = CAP_COLORS[cap.id] || CAP_COLORS['architecture'];
            const IconComp = CAP_ICONS[idx % CAP_ICONS.length];

            return (
              <div
                key={cap.id}
                id={`cap-item-${cap.id}`}
                className={`capability-item gsap-capability-item ${isActive ? 'capability-active' : ''}`}
                style={{
                  borderLeftColor: isActive ? theme.border : 'var(--clr-border)',
                  background: isActive ? theme.bg : 'transparent',
                  transition: 'all 0.4s ease-out',
                }}
              >
                {/* Number & Icon with Active Glowing Badge */}
                <div className="capability-left-badge flex flex-col items-center gap-xs">
                  <span
                    className="capability-num"
                    style={{ color: isActive ? theme.text : 'var(--clr-txt-muted)' }}
                  >
                    {cap.number}
                  </span>
                  <div
                    className="capability-icon-pill"
                    style={{
                      background: isActive ? theme.border : 'rgba(255,255,255,0.05)',
                      color: isActive ? '#fff' : 'var(--clr-txt-secondary)',
                    }}
                  >
                    <IconComp className="text-sm" />
                  </div>
                </div>

                {/* Content */}
                <div className="capability-body">
                  <div className="flex items-center justify-between flex-wrap gap-xs mb-xs">
                    <h3
                      className="capability-title text-xl font-bold"
                      style={{ color: isActive ? '#fff' : 'var(--clr-txt-primary)' }}
                    >
                      {cap.title}
                    </h3>
                    {isActive && (
                      <span
                        className="mono text-xs px-2 py-0.5 rounded-full font-semibold"
                        style={{ background: theme.border, color: '#fff' }}
                      >
                        ACTIVE FOCUS
                      </span>
                    )}
                  </div>

                  <p
                    className="capability-tagline mono text-xs mb-sm font-medium"
                    style={{ color: isActive ? theme.text : 'var(--clr-accent-2)' }}
                  >
                    {cap.tagline}
                  </p>

                  <p className="capability-desc body-md mb-md text-[var(--clr-txt-secondary)]">
                    {cap.description}
                  </p>

                  {/* Bullet points with SVG checkmarks */}
                  <ul className="capability-points grid grid-cols-1 sm:grid-cols-2 gap-sm mb-md">
                    {cap.points.map((pt, i) => (
                      <li key={i} className="capability-point flex items-start gap-xs text-sm">
                        <FiCheckCircle
                          className="text-sm mt-1 shrink-0"
                          style={{ color: isActive ? theme.border : 'var(--clr-txt-muted)' }}
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <span className="capability-tech mono text-xs text-[var(--clr-txt-muted)] block">
                    Verified Tools: {cap.tech}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Capabilities;

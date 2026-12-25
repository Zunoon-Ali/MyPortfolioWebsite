import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiSearch, FiCode, FiLayers, FiCheckSquare } from 'react-icons/fi';
import { usePortfolioContent } from './PortfolioContentProvider';

gsap.registerPlugin(ScrollTrigger);

const STEP_COLORS = ['var(--signal)'];
const STEP_ICONS = [FiSearch, FiLayers, FiCode, FiCheckSquare];

export const Approach: React.FC<{ template?: string }> = ({ template = 'approach-timeline' }) => {
  const { developmentApproach: DEVELOPMENT_APPROACH, visualSettings } = usePortfolioContent();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeStep, setActiveStep] = useState<number>(0);

  useEffect(() => {
    if (visualSettings?.motion === 'off') return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse), (max-width: 767px)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      DEVELOPMENT_APPROACH.forEach((_, idx) => {
        const step = sectionRef.current?.querySelector<HTMLElement>(`#approach-step-${idx}`);
        if (step) {
          gsap.fromTo(step, { y: 34, opacity: 0.25 }, {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: step,
              start: 'top 86%',
              toggleActions: 'play none none reverse',
            },
          });
        }

        ScrollTrigger.create({
          trigger: `#approach-step-${idx}`,
          start: 'top 65%',
          end: 'bottom 35%',
          onEnter: () => setActiveStep(idx),
          onEnterBack: () => setActiveStep(idx),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [DEVELOPMENT_APPROACH, visualSettings?.motion]);

  return (
    <section
      id="approach"
      ref={sectionRef}
      data-template={template}
      className="section bg-[var(--clr-bg-2)] border-t border-b border-[var(--clr-border)]"
    >
      <div className="container">
        <div className="section-header-inline">
          <div>
            <div className="label mb-sm">Disciplined Methodology</div>
            <h2 className="heading-lg">Step-by-Step Development Lifecycle</h2>
          </div>
          <p className="body-md max-w-lg">
            A battle-tested production lifecycle designed to eliminate blind spots, safeguard data
            integrity, and deliver on-time commercial results.
          </p>
        </div>

        <div className="approach-list-wrap">
          {DEVELOPMENT_APPROACH.map((step, idx) => {
            const isActive = activeStep === idx;
            const color = STEP_COLORS[idx % STEP_COLORS.length];
            const IconComp = STEP_ICONS[idx % STEP_ICONS.length];

            return (
              <div
                key={step.step}
                id={`approach-step-${idx}`}
                className={`approach-item ${isActive ? 'approach-active' : ''}`}
                style={{
                  borderLeftColor: isActive ? color : 'var(--clr-border)',
                  background: isActive ? 'rgba(255,255,255,0.03)' : 'transparent',
                  transition: 'all 0.35s ease-out',
                }}
              >
                <div className="flex items-center gap-md">
                  <span
                    className="approach-num font-mono text-2xl font-bold"
                    style={{ color: isActive ? color : 'var(--clr-txt-muted)' }}
                  >
                    {step.step}
                  </span>
                  <div
                    className="p-2 rounded-lg"
                    style={{
                      background: isActive ? color : 'rgba(255,255,255,0.05)',
                      color: 'var(--clr-txt-secondary)',
                    }}
                  >
                    <IconComp className="text-base" />
                  </div>
                </div>

                <div className="approach-content">
                  <div className="flex items-center justify-between flex-wrap gap-xs mb-xs">
                    <h3
                      className="approach-title text-xl font-bold"
                      style={{ color: 'var(--clr-txt-primary)' }}
                    >
                      {step.title}
                    </h3>
                    {isActive && (
                      <span
                        className="mono text-xs px-2 py-0.5 rounded-full font-semibold current-stage-badge"
                        style={{ '--stage-color': color } as React.CSSProperties}
                      >
                        CURRENT STAGE
                      </span>
                    )}
                  </div>
                  <p className="approach-desc body-md text-[var(--clr-txt-secondary)] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Approach;

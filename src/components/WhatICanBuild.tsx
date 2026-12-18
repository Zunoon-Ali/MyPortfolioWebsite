import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePortfolioStore } from '../store/portfolioStore';
import type { WhatICanBuildCategory } from '../types/portfolio';
import { usePortfolioContent } from './PortfolioContentProvider';

gsap.registerPlugin(ScrollTrigger);

export const WhatICanBuild: React.FC<{ template?: string }> = ({ template = 'service-grid' }) => {
  const { whatICanBuild: WHAT_I_CAN_BUILD } = usePortfolioContent();
  const [activeTab, setActiveTab] = useState<string>(() => WHAT_I_CAN_BUILD[0]?.id ?? '');
  const { quickInquireService } = usePortfolioStore();
  const sectionRef = useRef<HTMLDivElement | null>(null);

  const activeCategory: WhatICanBuildCategory =
    WHAT_I_CAN_BUILD.find((c) => c.id === activeTab) || WHAT_I_CAN_BUILD[0];

  useEffect(() => {
    if (!WHAT_I_CAN_BUILD.some((category) => category.id === activeTab)) setActiveTab(WHAT_I_CAN_BUILD[0]?.id ?? '');
  }, [WHAT_I_CAN_BUILD, activeTab]);

  if (!activeCategory) return null;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Header text animation
      gsap.from('.services-header-anim', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });

      // Service cards scale up
      gsap.fromTo(
        '.gsap-service-card',
        {
          scale: 0.94,
          y: 30,
          opacity: 0.4,
        },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.gsap-service-grid',
            start: 'top 85%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [activeTab]);

  return (
    <section id="services" ref={sectionRef} data-template={template} className="section bg-[var(--clr-bg-2)] border-t border-b border-[var(--clr-border)]">
      <div className="container">
        {/* Section Header */}
        <div className="section-header-inline services-header-anim">
          <div>
            <div className="label mb-sm">Services & Deliverables</div>
            <h2 className="heading-lg">What I Can Build For You</h2>
          </div>
          <p className="body-md max-w-lg">
            Whether launching a new SaaS from scratch, streamlining internal workflows with a custom
            ERP, or integrating complex APIs, here is what I can build for your business.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="service-category-tabs flex flex-wrap gap-xs mb-xl" role="group" aria-label="Filter service categories">
          {WHAT_I_CAN_BUILD.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveTab(category.id)}
              className={`chip ${category.id === activeTab ? 'active' : ''}`}
            >
              <span>{category.icon}</span>
              <span>{category.title}</span>
            </button>
          ))}
        </div>

        {/* Active Category Display */}
        <div className="card card-inner">
          <div className="flex items-start justify-between mb-xl flex-wrap gap-md pb-md border-b border-[var(--clr-border)]">
            <div>
              <div className="flex items-center gap-sm">
                <span className="text-xl">{activeCategory.icon}</span>
                <h3 className="heading-md">{activeCategory.title}</h3>
              </div>
              <p className="mono text-xs text-[var(--clr-accent-2)] mt-xs">
                {activeCategory.tagline}
              </p>
            </div>

            <div className="flex items-center gap-xs flex-wrap">
              <span className="mono text-xs text-muted mr-xs">Stack:</span>
              {activeCategory.supportingTech.map((tech) => (
                <span key={tech} className="project-tech-tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Service Cards Grid with GSAP scale effect */}
          <div className="grid-3 gsap-service-grid">
            {activeCategory.services.map((service, idx) => (
              <div
                key={service.label}
                className="card card-inner gsap-service-card flex flex-col justify-between bg-[var(--clr-bg-card)]"
              >
                <div>
                  <div className="flex items-center justify-between mb-xs">
                    <span className="mono text-xs text-muted">0{idx + 1}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  </div>
                  <h4 className="heading-md text-sm mb-xs">{service.label}</h4>
                  <p className="body-sm">{service.description}</p>
                </div>

                <div className="pt-md mt-md border-t border-[var(--clr-border)] flex items-center justify-between">
                  <span className="mono text-xs text-muted">Production-ready</span>
                  <button
                    onClick={() => quickInquireService(service.label)}
                    className="mono text-xs text-[var(--clr-accent-2)] flex items-center gap-xs hover:underline cursor-pointer"
                  >
                    <span>Inquire</span>
                    <span>→</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatICanBuild;

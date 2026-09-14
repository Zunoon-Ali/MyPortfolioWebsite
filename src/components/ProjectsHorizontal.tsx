import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FEATURED_PROJECTS } from '../data/portfolioData';
import { usePortfolioStore } from '../store/portfolioStore';
import type { FeaturedProject } from '../types/portfolio';
import { FiArrowRight, FiArrowLeft, FiLayers, FiExternalLink } from 'react-icons/fi';

gsap.registerPlugin(ScrollTrigger);

export const ProjectsHorizontal: React.FC = () => {
  const { openProject } = usePortfolioStore();
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [activeCardIndex, setActiveCardIndex] = useState<number>(0);

  useEffect(() => {
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!isDesktop || prefersReducedMotion || !trackRef.current || !sectionRef.current) return;

    const track = trackRef.current;
    const section = sectionRef.current;

    const ctx = gsap.context(() => {
      // Calculate total horizontal travel distance: cards start on right and travel left into view
      const getScrollAmount = () => {
        const trackWidth = track.scrollWidth;
        const windowWidth = window.innerWidth;
        return -(trackWidth - windowWidth + 160);
      };

      gsap.fromTo(
        track,
        { x: 0 },
        {
          x: getScrollAmount,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            pin: true,
            scrub: 1,
            start: 'top top',
            end: () => `+=${Math.max(track.scrollWidth - window.innerWidth + 500, 1200)}`,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = Math.round(self.progress * 100);
              setScrollProgress(p);
              if (progressBarRef.current) {
                progressBarRef.current.style.width = `${p}%`;
              }
              const cardIdx = Math.min(
                Math.floor(self.progress * FEATURED_PROJECTS.length),
                FEATURED_PROJECTS.length - 1
              );
              setActiveCardIndex(cardIdx);
            },
          },
        }
      );

      // 3D Card Hover Tilt Physics with GSAP
      const cards = gsap.utils.toArray<HTMLElement>('.gsap-horizontal-card');
      cards.forEach((card) => {
        const onMouseMove = (e: MouseEvent) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left - rect.width / 2;
          const y = e.clientY - rect.top - rect.height / 2;
          const rotY = (x / (rect.width / 2)) * 6;
          const rotX = -(y / (rect.height / 2)) * 6;

          gsap.to(card, {
            rotateY: rotY,
            rotateX: rotX,
            transformPerspective: 1000,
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

    return () => ctx.revert();
  }, []);

  // Quick arrow navigation
  const navigateCard = (direction: 'next' | 'prev') => {
    const track = trackRef.current;
    if (!track) return;
    const scrollDelta = direction === 'next' ? 450 : -450;
    track.scrollBy({ left: scrollDelta, behavior: 'smooth' });
  };

  return (
    <section
      id="systems-showcase"
      ref={sectionRef}
      className="horizontal-showcase-section bg-[var(--clr-bg-2)] border-t border-b border-[var(--clr-border)]"
    >
      {/* Pinned Section Header */}
      <div className="container showcase-pinned-header">
        <div className="flex items-end justify-between flex-wrap gap-md">
          <div>
            <div className="label mb-xs">
              <FiLayers className="text-xs mr-xs" />
              <span>Flagship Enterprise Systems</span>
            </div>
            <h2 className="heading-lg">Production Architectures</h2>
            <p className="body-md max-w-xl mt-xs">
              Scroll down to glide through live enterprise platforms. Built with Laravel and Next.js
              to handle heavy data operations, multi-warehouse inventory, and transactional integrity.
            </p>
          </div>

          {/* Interactive Navigation Controls & Progress Indicator */}
          <div className="flex items-center gap-md">
            <div className="showcase-nav-btns hidden lg:flex items-center gap-xs">
              <button
                onClick={() => navigateCard('prev')}
                className="btn btn-secondary btn-sm p-2"
                aria-label="Previous System"
              >
                <FiArrowLeft className="text-base" />
              </button>
              <button
                onClick={() => navigateCard('next')}
                className="btn btn-secondary btn-sm p-2"
                aria-label="Next System"
              >
                <FiArrowRight className="text-base" />
              </button>
            </div>

            <div className="showcase-progress-wrap hidden lg:flex items-center gap-md">
              <div className="mono text-xs text-[var(--clr-accent-2)]">
                SYSTEM 0{activeCardIndex + 1} / 0{FEATURED_PROJECTS.length} ({scrollProgress}%)
              </div>
              <div className="showcase-progress-bar-track">
                <div ref={progressBarRef} className="showcase-progress-bar-fill" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Track Viewport: Cards glide smoothly across screen from right to left */}
      <div className="showcase-track-viewport">
        <div
          ref={trackRef}
          className="showcase-track flex flex-col lg:flex-row gap-xl will-change-transform"
        >
          {FEATURED_PROJECTS.map((project: FeaturedProject, idx: number) => (
            <article
              key={project.id}
              className={`showcase-card gsap-horizontal-card glass-card flex flex-col justify-between cursor-pointer ${
                idx === activeCardIndex ? 'active-showcase-card' : ''
              }`}
              onClick={() => openProject(project)}
            >
              <div>
                {/* Card Header: Number & Category Badge */}
                <div className="flex items-center justify-between mb-md">
                  <span className="mono text-base font-bold text-[var(--clr-accent-2)]">
                    ARCH // {project.number}
                  </span>
                  <span className="badge badge-accent">{project.badge}</span>
                </div>

                {/* Title & Subtitle with spacious typography */}
                <h3 className="heading-md mb-xs text-white">{project.title}</h3>
                <p className="mono text-xs text-[var(--clr-accent-2)] mb-md font-medium">
                  {project.subtitle}
                </p>

                {/* Problem snippet */}
                <p className="body-sm text-[var(--clr-txt-secondary)] mb-md leading-relaxed">
                  {project.clientProblem}
                </p>

                {/* Key Architecture Highlight */}
                <div className="showcase-highlight-box mb-md">
                  <span className="mono text-[11px] text-[var(--clr-accent-2)] uppercase tracking-wider block mb-xs font-semibold">
                    Core Technical Architecture
                  </span>
                  <p className="body-sm text-[var(--clr-txt-primary)] m-0">
                    {project.architectureHighlight}
                  </p>
                </div>
              </div>

              {/* Card Footer: Tech Stack Chips & CTA */}
              <div>
                <div className="flex flex-wrap gap-xs mb-md">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="project-tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-sm border-t border-[var(--clr-border)]">
                  <span className="mono text-xs text-[var(--clr-accent-2)] font-semibold flex items-center gap-xs">
                    <span>Inspect Case Study</span>
                    <FiArrowRight className="text-sm" />
                  </span>
                  <span className="mono text-xs text-muted">SYSTEM // 0{idx + 1}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsHorizontal;

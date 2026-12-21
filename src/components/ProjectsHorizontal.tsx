import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePortfolioStore } from '../store/portfolioStore';
import type { FeaturedProject } from '../types/portfolio';
import { FiArrowRight, FiArrowLeft, FiLayers, FiExternalLink } from 'react-icons/fi';
import { usePortfolioContent } from './PortfolioContentProvider';
import { observeMobileProjectCards } from '../lib/mobileScrollReveal';

gsap.registerPlugin(ScrollTrigger);

const ProjectPreview: React.FC<{ project: FeaturedProject }> = ({ project }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  return (
    <div className="project-visual-preview" data-project={project.id}>
      <div className="project-visual-top"><span /><span /><span /><small>PRODUCT INTERFACE</small></div>
      <div className="project-visual-layout">
        <div className="project-visual-sidebar"><i /><i /><i /><i /></div>
        <div className="project-visual-content">
          <span className="project-visual-eyebrow">{project.category}</span>
          <strong>{project.title}</strong>
          <div className="project-visual-stats"><i /><i /><i /></div>
          <div className="project-visual-chart"><i /><i /><i /><i /><i /><i /><i /></div>
          <div className="project-visual-lines"><i /><i /><i /></div>
        </div>
      </div>
      {project.coverImage && <img className={`project-visual-cover${imageLoaded ? ' is-loaded' : ''}`} src={project.coverImage} alt={`${project.title} interface`} loading="lazy" decoding="async" onLoad={() => setImageLoaded(true)} onError={(event) => { event.currentTarget.remove(); }} />}
    </div>
  );
};

export const ProjectsHorizontal: React.FC<{ template?: string }> = ({ template = 'horizontal-showcase' }) => {
  const { featuredProjects: FEATURED_PROJECTS } = usePortfolioContent();
  const { openProject } = usePortfolioStore();
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const progressTextRef = useRef<HTMLSpanElement | null>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const [activeCardIndex, setActiveCardIndex] = useState<number>(0);
  const [showAll, setShowAll] = useState(false);
  const visibleProjects = useMemo(() => showAll ? FEATURED_PROJECTS : FEATURED_PROJECTS.slice(0, 4), [FEATURED_PROJECTS, showAll]);

  useEffect(() => {
    if (!trackRef.current || !sectionRef.current) return;
    const track = trackRef.current;
    const section = sectionRef.current;
    const media = gsap.matchMedia();
    let lastCardIndex = -1;
    const cards = gsap.utils.toArray<HTMLElement>(section.querySelectorAll('.gsap-horizontal-card'));
    const horizontalMode = template === 'horizontal-showcase';
    const stopMobileReveals = observeMobileProjectCards(section, '.gsap-horizontal-card');

    const updateRailState = () => {
      const viewport = track.parentElement;
      if (!viewport) return;
      const viewportCenter = viewport.getBoundingClientRect().left + viewport.clientWidth / 2;
      let nearestIndex = 0;
      let nearestDistance = Number.POSITIVE_INFINITY;

      cards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const distance = Math.abs(rect.left + rect.width / 2 - viewportCenter);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestIndex = index;
        }
      });

      if (nearestIndex !== lastCardIndex) {
        lastCardIndex = nearestIndex;
        setActiveCardIndex(nearestIndex);
      }

      const maxScroll = Math.max(1, track.scrollWidth - viewport.clientWidth);
      const percent = Math.round((viewport.scrollLeft / maxScroll) * 100);
      if (progressBarRef.current) progressBarRef.current.style.width = `${percent}%`;
      if (progressTextRef.current) progressTextRef.current.textContent = `${percent}%`;
    };

    const viewport = track.parentElement;
    viewport?.addEventListener('scroll', updateRailState, { passive: true });

    // The showcase is a core navigation pattern: keep its vertical-to-horizontal
    // mapping available even when the OS asks for reduced decorative motion.
    media.add('(min-width: 1024px)', () => {
      if (window.matchMedia('(pointer: coarse), (max-width: 767px)').matches) return;
      const cleanupListeners: Array<() => void> = [];

      if (!horizontalMode) {
        gsap.fromTo(cards, { y: 38, opacity: 0.35 }, {
          y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: section, start: 'top 72%', toggleActions: 'play none none reverse' },
        });
        return () => { scrollTriggerRef.current = null; };
      }

      cards.forEach((card) => {
        const onMove = (event: MouseEvent) => {
          const bounds = card.getBoundingClientRect();
          gsap.to(card, { rotateY: ((event.clientX - bounds.left) / bounds.width - 0.5) * 4, rotateX: -((event.clientY - bounds.top) / bounds.height - 0.5) * 4, transformPerspective: 900, duration: 0.35, overwrite: 'auto', ease: 'power2.out' });
        };
        const onLeave = () => gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.5, overwrite: 'auto', ease: 'power2.out' });
        card.addEventListener('mousemove', onMove);
        card.addEventListener('mouseleave', onLeave);
        cleanupListeners.push(() => { card.removeEventListener('mousemove', onMove); card.removeEventListener('mouseleave', onLeave); });
        const onSpotlight = (event: MouseEvent) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty('--pointer-x', `${event.clientX - rect.left}px`);
          card.style.setProperty('--pointer-y', `${event.clientY - rect.top}px`);
        };
        card.addEventListener('mousemove', onSpotlight);
        cleanupListeners.push(() => card.removeEventListener('mousemove', onSpotlight));
      });

      gsap.fromTo(track, { x: 0 }, {
        x: () => -Math.max(0, track.scrollWidth - (viewport?.clientWidth ?? window.innerWidth)),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 0.8,
          start: 'top top',
          end: () => `+=${Math.max(1, track.scrollWidth - (viewport?.clientWidth ?? window.innerWidth))}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            scrollTriggerRef.current = self;
            const nextIndex = Math.min(Math.round(self.progress * (visibleProjects.length - 1)), visibleProjects.length - 1);
            if (nextIndex !== lastCardIndex) {
              lastCardIndex = nextIndex;
              setActiveCardIndex(nextIndex);
            }
            const percent = Math.round(self.progress * 100);
            if (progressBarRef.current) progressBarRef.current.style.width = `${percent}%`;
            if (progressTextRef.current) progressTextRef.current.textContent = `${percent}%`;
          },
          onRefresh: (self) => { scrollTriggerRef.current = self; },
        },
      });

      return () => { cleanupListeners.forEach((cleanup) => cleanup()); scrollTriggerRef.current = null; };
    });

    media.add('(max-width: 1023px)', () => {
      if (horizontalMode || window.matchMedia('(pointer: coarse), (max-width: 767px)').matches) return;
      gsap.fromTo(cards, { y: 22, opacity: 0.65 }, { y: 0, opacity: 1, duration: 0.65, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: section, start: 'top 78%', toggleActions: 'play none none reverse' } });
    });

    return () => {
      stopMobileReveals();
      viewport?.removeEventListener('scroll', updateRailState);
      media.revert();
      scrollTriggerRef.current = null;
    };
  }, [visibleProjects, template]);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse), (max-width: 767px)').matches) return;
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [showAll]);

  // Quick arrow navigation
  const navigateCard = (direction: 'next' | 'prev') => {
    const track = trackRef.current;
    if (!track) return;
    const trigger = scrollTriggerRef.current;
    if (!trigger) {
      track.parentElement?.scrollBy({ left: direction === 'next' ? 420 : -420, behavior: 'smooth' });
      return;
    }
    const nextIndex = Math.max(0, Math.min(visibleProjects.length - 1, activeCardIndex + (direction === 'next' ? 1 : -1)));
    const progress = nextIndex / Math.max(1, visibleProjects.length - 1);
    window.scrollTo({ top: trigger.start + (trigger.end - trigger.start) * progress, behavior: 'smooth' });
  };

  return (
    <section
      id="systems-showcase"
      ref={sectionRef}
      data-template={template}
      className="horizontal-showcase-section bg-[var(--clr-bg-2)] border-t border-b border-[var(--clr-border)]"
    >
      {/* Pinned Section Header */}
      <div className="container showcase-pinned-header">
        <div className="flex items-end justify-between flex-wrap gap-md">
          <div>
            <div className="label mb-xs">
              <FiLayers className="text-xs mr-xs" />
              <span>Selected Work</span>
            </div>
            <h2 className="heading-lg">Featured Systems &amp; Products</h2>
            <p className="body-md max-w-xl mt-xs">
              Selected builds across business platforms, commerce, and product engineering. Scroll to explore.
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
                SYSTEM 0{Math.min(activeCardIndex + 1, visibleProjects.length)} / 0{visibleProjects.length} (<span ref={progressTextRef}>0%</span>)
              </div>
              <div className="showcase-progress-bar-track">
                <div ref={progressBarRef} className="showcase-progress-bar-fill" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Track Viewport: Cards glide smoothly across screen from right to left */}
      <div className="showcase-track-viewport" role="region" aria-label="Featured project cards. Scroll horizontally to explore." tabIndex={0}>
        <div
          ref={trackRef}
          className="showcase-track flex flex-col lg:flex-row gap-xl will-change-transform"
        >
          {visibleProjects.map((project: FeaturedProject, idx: number) => (
            <article
              key={project.id}
              role="button"
              tabIndex={0}
              aria-label={`Open case study: ${project.title}`}
              onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openProject(project); } }}
              className={`showcase-card gsap-horizontal-card glass-card flex flex-col justify-between cursor-pointer ${
                idx === activeCardIndex ? 'active-showcase-card' : ''
              }`}
              onClick={() => openProject(project)}
            >
              <ProjectPreview project={project} />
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
      {FEATURED_PROJECTS.length > 4 && <div className="showcase-more-row"><span className="showcase-more-count">{showAll ? `Showing all ${FEATURED_PROJECTS.length} projects` : `${FEATURED_PROJECTS.length - 4} more projects available`}</span><button type="button" className="showcase-more-button" onClick={() => { setShowAll((value) => !value); setActiveCardIndex(0); }}>{showAll ? 'Show fewer projects' : 'Show more projects'} <FiArrowRight /></button></div>}
    </section>
  );
};

export default ProjectsHorizontal;

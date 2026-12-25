import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { usePortfolioStore } from '../store/portfolioStore';
import type { FeaturedProject } from '../types/portfolio';
import { usePortfolioContent } from './PortfolioContentProvider';

gsap.registerPlugin(ScrollTrigger);

function ProjectArtwork({ project }: { project: FeaturedProject }) {
  const [imageFailed, setImageFailed] = useState(false);
  const blueprint = /3d|blueprint|visualization/i.test(project.category + ' ' + project.title);
  const commerce = /commerce|storefront|printgraphi/i.test(project.category + ' ' + project.title);
  return (
    <div className="work-art" data-project={project.id}>
      {project.coverImage && !imageFailed
        ? <img src={project.coverImage} alt={project.title + ' interface'} loading="lazy" decoding="async" onError={() => setImageFailed(true)} />
        : <>
          <div className="work-art-grid" aria-hidden="true" />
          <div className="work-interface" aria-hidden="true">
            <div className="work-interface-bar"><span><i /><i /><i /></span><small>Product workspace</small></div>
            <div className="work-interface-body">
              <div className="work-interface-nav"><b>ZA</b><i /><i /><i /><i /></div>
              <div className="work-interface-main">
                <small>Overview</small><strong>{project.title}</strong>
                {blueprint ? <div className="work-interface-blueprint">
                  <svg viewBox="0 0 240 110" fill="none">
                    <path d="M30 69 120 25 210 69 120 105Z M30 69V38L120 3 210 38V69 M30 38l90 44 90-44 M120 82v23 M120 3v79 M60 54l90-43 M90 68l90-43 M60 24l90 44 M90 12l90 43" />
                  </svg>
                </div> : commerce ? <div className="work-interface-products">
                  <i /><i /><i />
                </div> : <>
                  <div className="work-interface-metrics"><i /><i /><i /></div>
                  <div className="work-interface-chart"><svg viewBox="0 0 240 70" preserveAspectRatio="none"><path d="M0 58 L24 48 L48 53 L72 31 L96 39 L120 23 L144 30 L168 12 L192 20 L216 9 L240 4 L240 70 L0 70 Z" /><polyline points="0,58 24,48 48,53 72,31 96,39 120,23 144,30 168,12 192,20 216,9 240,4" /></svg></div>
                </>}
                <div className="work-interface-rows">{project.keyFeatures.slice(0, 2).map((feature) => <span key={feature}>{feature}</span>)}</div>
              </div>
            </div>
          </div>
          <div className="work-art-label"><span>Interface concept</span><strong>{project.category}</strong></div>
        </>}
      <span className="work-art-number" aria-hidden="true">{project.number}</span>
    </div>
  );
}

export function ProjectsHorizontal({ template = 'horizontal-showcase' }: { template?: string }) {
  const { featuredProjects: projects } = usePortfolioContent();
  const { openProject } = usePortfolioStore();
  const section = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = section.current;
    const rail = viewport.current;
    if (!root || !rail || !projects.length) return;
    const cards = Array.from(rail.querySelectorAll<HTMLElement>('.work-reel-card'));
    const distance = () => Math.max(0, rail.scrollWidth - rail.clientWidth);
    const update = () => {
      const origin = cards[0]?.offsetLeft ?? 0;
      let nearest = 0;
      let best = Infinity;
      cards.forEach((card, index) => {
        const target = Math.min(distance(), card.offsetLeft - origin);
        const diff = Math.abs(rail.scrollLeft - target);
        if (diff < best) { best = diff; nearest = index; }
      });
      if (rail.scrollLeft >= distance() - 2 && distance() > 0) nearest = cards.length - 1;
      setActive(nearest);
    };
    rail.addEventListener('scroll', update, { passive: true });
    const media = gsap.matchMedia();
    media.add('(min-width: 1050px) and (min-height: 740px) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      if (!distance()) return;
      const pin = ScrollTrigger.create({
        trigger: root, start: 'top top', end: () => '+=' + distance(),
        pin: true, invalidateOnRefresh: true,
        onUpdate: (self) => { rail.scrollLeft = self.progress * distance(); }
      });
      trigger.current = pin;
      return () => { trigger.current = null; };
    });
    update();
    return () => { rail.removeEventListener('scroll', update); media.revert(); trigger.current = null; };
  }, [projects]);

  const go = (direction: number) => {
    const rail = viewport.current;
    if (!rail) return;
    const cards = Array.from(rail.querySelectorAll<HTMLElement>('.work-reel-card'));
    const index = Math.max(0, Math.min(cards.length - 1, active + direction));
    const max = Math.max(0, rail.scrollWidth - rail.clientWidth);
    const left = Math.min(max, cards[index].offsetLeft - cards[0].offsetLeft);
    if (trigger.current && max) {
      const pin = trigger.current;
      window.scrollTo({ top: pin.start + (pin.end - pin.start) * left / max, behavior: 'smooth' });
    } else {
      rail.scrollTo({ left, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }
  };

  if (!projects.length) return null;
  return (
    <section id="systems-showcase" ref={section} className="work-reel" data-template={template}>
      <div className="work-reel-heading">
        <div><p className="studio-kicker"><i /> Selected work</p><h2>Featured systems<span>.</span></h2></div>
        <div className="work-reel-controls">
          <span aria-live="polite">{String(active + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
          <button type="button" aria-label="Previous project" onClick={() => go(-1)} disabled={active === 0}><FiArrowLeft /></button>
          <button type="button" aria-label="Next project" onClick={() => go(1)} disabled={active === projects.length - 1}><FiArrowRight /></button>
        </div>
      </div>
      <div className="work-reel-viewport" ref={viewport} tabIndex={0} role="region" aria-label="Featured project carousel">
        <div className="work-reel-track">
          {projects.map((project) => <article className="work-reel-card" key={project.id}>
            <ProjectArtwork project={project} />
            <div className="work-reel-copy">
              <p className="studio-kicker">{project.category}</p>
              <h3>{project.title}</h3>
              <p className="work-reel-subtitle">{project.subtitle}</p>
              <p>{project.clientProblem}</p>
              <div className="work-reel-tech">{project.techStack.slice(0, 4).map((tech) => <span key={tech}>{tech}</span>)}</div>
              <button type="button" onClick={() => openProject(project)}>View case study <FiArrowUpRight /></button>
            </div>
          </article>)}
        </div>
      </div>
      <p className="work-reel-hint">Explore the collection <FiArrowRight /></p>
    </section>
  );
}
export default ProjectsHorizontal;

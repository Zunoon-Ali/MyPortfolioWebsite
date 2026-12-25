import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { usePortfolioStore } from '../store/portfolioStore';
import type { FeaturedProject } from '../types/portfolio';
import { usePortfolioContent } from './PortfolioContentProvider';
import { ProjectMedia, ProjectSymbol, safeMediaUrl } from './ProjectMedia';

gsap.registerPlugin(ScrollTrigger);

export function ProjectsHorizontal({ template = 'horizontal-showcase' }: { template?: string }) {
  const { featuredProjects: projects, visualSettings } = usePortfolioContent();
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
    if (visualSettings?.motion !== 'off') media.add('(min-width: 1050px) and (min-height: 740px) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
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
  }, [projects, visualSettings?.motion]);

  const go = (direction: number) => {
    const rail = viewport.current;
    if (!rail) return;
    const cards = Array.from(rail.querySelectorAll<HTMLElement>('.work-reel-card'));
    const index = Math.max(0, Math.min(cards.length - 1, active + direction));
    const max = Math.max(0, rail.scrollWidth - rail.clientWidth);
    const left = Math.min(max, cards[index].offsetLeft - cards[0].offsetLeft);
    if (trigger.current && max) {
      const pin = trigger.current;
      window.scrollTo({ top: pin.start + (pin.end - pin.start) * left / max, behavior: visualSettings?.motion === 'off' ? 'instant' : 'smooth' });
    } else {
      rail.scrollTo({ left, behavior: visualSettings?.motion === 'off' || window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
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
            <ProjectMedia image={project.coverImage} video={project.coverVideo} title={project.title} />
            <div className="work-reel-copy">
              <ProjectSymbol category={project.category} title={project.title} />
              <p className="studio-kicker">{project.category}</p>
              <h3 title={project.title}>{project.title}</h3>
              <p className="work-reel-subtitle">{project.subtitle}</p>
              <div className="work-reel-tech">{project.techStack.slice(0, 4).map((tech) => <span key={tech}>{tech}</span>)}</div>
              <div className="project-actions">
                <button type="button" onClick={() => openProject(project)}>Case study <FiArrowUpRight /></button>
                {safeMediaUrl(project.liveUrl) && <a href={safeMediaUrl(project.liveUrl)} target="_blank" rel="noopener noreferrer">Live site <FiArrowUpRight /></a>}
                {safeMediaUrl(project.githubUrl) && <a href={safeMediaUrl(project.githubUrl)} target="_blank" rel="noopener noreferrer">GitHub <FiArrowUpRight /></a>}
              </div>
            </div>
          </article>)}
        </div>
      </div>
      <p className="work-reel-hint">Explore the collection <FiArrowRight /></p>
    </section>
  );
}
export default ProjectsHorizontal;

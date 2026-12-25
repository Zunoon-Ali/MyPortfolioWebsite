import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiArrowUpRight } from 'react-icons/fi';
import { usePortfolioContent } from './PortfolioContentProvider';
import { observeMobileProjectCards } from '../lib/mobileScrollReveal';
import { ProjectMedia, ProjectSymbol, safeMediaUrl } from './ProjectMedia';
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger);

export const ProjectsSection: React.FC<{ template?: string }> = ({ template = 'workshop-list' }) => {
  const { otherProjects, visualSettings } = usePortfolioContent();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current || visualSettings?.motion === 'off') return;
    const stopMobileReveals = observeMobileProjectCards(sectionRef.current, '.mini-project-card');
    if (window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse), (max-width: 767px)').matches) return stopMobileReveals;
    const cleanups: Array<() => void> = [];
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.mini-project-card');
      gsap.fromTo(cards, { y: 54, opacity: 0, rotateX: 9, scale: .96 }, {
        y: 0, opacity: 1, rotateX: 0, scale: 1, duration: .9, stagger: .13, ease: 'expo.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', toggleActions: 'play none none reverse' },
      });
      cards.forEach((card) => {
        const move = (event: MouseEvent) => {
          const rect = card.getBoundingClientRect();
          const x = event.clientX - rect.left;
          const y = event.clientY - rect.top;
          card.style.setProperty('--pointer-x', `${x}px`);
          card.style.setProperty('--pointer-y', `${y}px`);
          gsap.to(card, { rotateY: ((x / rect.width) - .5) * 5, rotateX: -((y / rect.height) - .5) * 5, y: -7, transformPerspective: 1000, duration: .32, ease: 'power2.out', overwrite: 'auto' });
        };
        const leave = () => gsap.to(card, { rotateY: 0, rotateX: 0, y: 0, duration: .65, ease: 'elastic.out(1,.55)', overwrite: 'auto' });
        card.addEventListener('mousemove', move);
        card.addEventListener('mouseleave', leave);
        cleanups.push(() => { card.removeEventListener('mousemove', move); card.removeEventListener('mouseleave', leave); });
      });
    }, sectionRef);
    return () => { stopMobileReveals(); cleanups.forEach((cleanup) => cleanup()); ctx.revert(); };
  }, [otherProjects, visualSettings?.motion]);

  if (!otherProjects.length) return null;

  return (
    <section id="small-projects" ref={sectionRef} data-template={template} className="section other-work-section">
      <div className="container">
        <div className="other-work-heading">
          <div>
            <div className="label mb-xs">Small Builds &amp; Experiments</div>
            <h2 className="heading-lg">More from the workshop</h2>
          </div>
          <div className="other-work-heading-action"><p className="body-md">A few focused interfaces and interactive explorations.</p><Link className="portfolio-archive-link" href="/projects">Explore all builds <FiArrowUpRight /></Link></div>
        </div>

        <div className="mini-project-list">
          {otherProjects.slice(0, 4).map((item, index) => (
            <article key={item.title} className="mini-project-card">
              <ProjectMedia image={item.image} video={item.video} title={item.title} />
              <ProjectSymbol title={item.title} />
              <span className="mini-project-index">0{index + 1} / SIDE PROJECT</span>
              <div className="mini-project-main">
                <div>
                  <h3 className="mini-project-title" title={item.title}>{item.title}</h3>
                  <p className="mini-project-desc">{item.description}</p>
                </div>
                <FiArrowUpRight aria-hidden="true" />
              </div>
              <div className="mini-project-footer">
                <div className="mini-project-tags">{item.tech.map((technology) => <span key={technology} className="project-tech-tag">{technology}</span>)}</div>
                <div className="mini-project-links">
                {safeMediaUrl(item.link) && <a className="mini-project-link" href={safeMediaUrl(item.link)} target="_blank" rel="noopener noreferrer">Open project <FiArrowUpRight /></a>}
                {safeMediaUrl(item.githubUrl) && <a className="mini-project-link" href={safeMediaUrl(item.githubUrl)} target="_blank" rel="noopener noreferrer">GitHub <FiArrowUpRight /></a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;

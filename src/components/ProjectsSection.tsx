import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiArrowUpRight } from 'react-icons/fi';
import { usePortfolioContent } from './PortfolioContentProvider';

gsap.registerPlugin(ScrollTrigger);

export const ProjectsSection: React.FC<{ template?: string }> = ({ template = 'workshop-list' }) => {
  const { otherProjects } = usePortfolioContent();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.mini-project-card', { y: 34, opacity: 0, rotateX: 5 }, {
        y: 0, opacity: 1, rotateX: 0, duration: 0.72, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', toggleActions: 'play none none reverse' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [otherProjects]);

  if (!otherProjects.length) return null;

  return (
    <section id="small-projects" ref={sectionRef} data-template={template} className="section other-work-section">
      <div className="container">
        <div className="other-work-heading">
          <div>
            <div className="label mb-xs">Small Builds &amp; Experiments</div>
            <h2 className="heading-lg">More from the workshop</h2>
          </div>
          <p className="body-md">A few focused interfaces and interactive explorations.</p>
        </div>

        <div className="mini-project-list">
          {otherProjects.map((item, index) => (
            <a key={item.title} href={item.link} target="_blank" rel="noopener noreferrer" className="mini-project-card">
              <span className="mini-project-index">0{index + 1} / SIDE PROJECT</span>
              <div className="mini-project-main">
                <div>
                  <h3 className="mini-project-title">{item.title}</h3>
                  <p className="mini-project-desc">{item.description}</p>
                </div>
                <FiArrowUpRight aria-hidden="true" />
              </div>
              <div className="mini-project-footer">
                {item.tech.map((technology) => <span key={technology} className="project-tech-tag">{technology}</span>)}
                <span className="mini-project-link">Open project</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;

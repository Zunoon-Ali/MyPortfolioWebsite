import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FEATURED_PROJECTS, OTHER_PROJECTS } from '../data/portfolioData';
import { usePortfolioStore, type ProjectFilter } from '../store/portfolioStore';
import type { FeaturedProject } from '../types/portfolio';

gsap.registerPlugin(ScrollTrigger);

const FILTERS: { id: ProjectFilter; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'backend', label: 'Backend & APIs' },
  { id: 'frontend', label: 'Web Applications' },
];

export const ProjectsSection: React.FC = () => {
  const { activeFilter, setActiveFilter, openProject } = usePortfolioStore();
  const sectionRef = useRef<HTMLDivElement | null>(null);

  const filteredProjects = FEATURED_PROJECTS.filter((p) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'fullstack')
      return p.category.includes('ERP') || p.category.includes('Platform');
    if (activeFilter === 'backend')
      return p.techStack.includes('Laravel') || p.techStack.includes('REST APIs');
    if (activeFilter === 'frontend')
      return p.techStack.includes('React') || p.techStack.includes('Next.js');
    return true;
  });

  // GSAP ScrollTrigger for cards scale & entrance animation on scroll up and down
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Header text reveal
      gsap.from('.projects-header-anim', {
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

      // Cards scale and stagger on scroll
      const cards = gsap.utils.toArray<HTMLElement>('.gsap-project-card');
      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          {
            scale: 0.92,
            y: 50,
            opacity: 0.3,
          },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            duration: 0.7,
            delay: (index % 2) * 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              toggleActions: 'play reverse play reverse',
            },
          }
        );

        // 3D tilt on card mouse move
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
            duration: 0.5,
            ease: 'elastic.out(1, 0.5)',
          });
        };

        card.addEventListener('mousemove', onMouseMove);
        card.addEventListener('mouseleave', onMouseLeave);
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [activeFilter]);

  return (
    <section id="work" ref={sectionRef} className="section bg-[var(--clr-bg)]">
      <div className="container">
        {/* Section Header with GSAP Animation */}
        <div className="section-header-inline projects-header-anim">
          <div>
            <div className="label mb-sm">Selected Work</div>
            <h2 className="heading-lg">Featured Systems & Products</h2>
          </div>
          <p className="body-md max-w-lg">
            Real production architectures built to eliminate operational friction, automate manual
            workflows, and provide scalable backends.
          </p>
        </div>

        {/* Category Filters */}
        <div className="project-filters">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id)}
              className={`chip ${activeFilter === f.id ? 'active' : ''}`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Projects Grid with generous spacing and non-congested layout */}
        <div className="grid-2">
          {filteredProjects.map((project: FeaturedProject) => (
            <article
              key={project.id}
              className="project-card gsap-project-card flex flex-col justify-between"
              onClick={() => openProject(project)}
            >
              <div>
                <div className="project-card-header">
                  <span className="project-num">PROJECT // {project.number}</span>
                  <span className="badge badge-accent">{project.badge}</span>
                </div>

                <div className="project-card-body">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                  <p className="project-problem">{project.clientProblem}</p>

                  <div className="project-tech-row">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="project-tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="project-card-footer">
                <span className="mono text-xs text-muted">{project.category}</span>
                <span className="project-open-btn">
                  View Case Study <span aria-hidden="true">→</span>
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Additional Noteworthy Builds */}
        <div className="mt-xl pt-xl border-t border-[var(--clr-border)]">
          <div className="flex items-center justify-between mb-lg flex-wrap gap-md">
            <div>
              <div className="label mb-xs">Frontend & Utilities</div>
              <h3 className="heading-md">Other Interactive Projects</h3>
            </div>
            <a
              href="https://github.com/zunoonali"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              GitHub Profile ↗
            </a>
          </div>

          <div className="grid-auto">
            {OTHER_PROJECTS.map((item) => (
              <a
                key={item.title}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mini-project-card"
              >
                <div className="flex items-center justify-between">
                  <h4 className="mini-project-title">{item.title}</h4>
                  <span className="mono text-xs text-[var(--clr-accent-2)]">Live ↗</span>
                </div>
                <p className="mini-project-desc">{item.description}</p>
                <div className="mini-project-footer">
                  <div className="flex flex-wrap gap-xs">
                    {item.tech.map((t) => (
                      <span key={t} className="project-tech-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;

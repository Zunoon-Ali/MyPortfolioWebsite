import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiBookOpen, FiBriefcase, FiCpu, FiCheckCircle, FiGithub, FiLinkedin } from 'react-icons/fi';
import { usePortfolioContent } from './PortfolioContentProvider';

gsap.registerPlugin(ScrollTrigger);

export const About: React.FC<{ template?: string }> = ({ template = 'profile-split' }) => {
  const aboutRef = useRef<HTMLElement | null>(null);
  const { experience = [], education = [], personalInfo, techStack, visualSettings } = usePortfolioContent();
  const currentEducation = education[0];

  useEffect(() => {
    if (visualSettings?.motion === 'off') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse), (max-width: 767px)').matches || !aboutRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.about-credential-card', { y: 34, opacity: 0.25 }, {
        y: 0,
        opacity: 1,
        duration: 0.72,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.about-credentials-grid', start: 'top 82%', toggleActions: 'play none none reverse' },
      });
      gsap.fromTo('.experience-timeline li', { x: -20, opacity: 0.2 }, {
        x: 0,
        opacity: 1,
        duration: 0.5,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.experience-timeline', start: 'top 84%', toggleActions: 'play none none reverse' },
      });
    }, aboutRef);
    return () => ctx.revert();
  }, [visualSettings?.motion]);

  return (
    <section id="about" ref={aboutRef} data-template={template} className="section bg-[var(--clr-bg)]">
      <div className="container">
        {/* Section Header */}
        <div className="section-header-inline mb-xl">
          <div>
            <div className="label mb-sm">Background & Profile</div>
            <h2 className="heading-lg">Turning complex ideas into thoughtful digital products.</h2>
          </div>
          <p className="body-md max-w-lg">
            Grounded in rigorous computer science education and direct production experience building
            commercial business systems.
          </p>
        </div>

        {/* Spacious 2-Column Credentials Layout (No congested cards) */}
        <div className="about-credentials-grid grid grid-cols-1 lg:grid-cols-2 gap-xl mb-2xl">
          {/* Card 1: Dedicated & Detailed Education Section */}
          <div
            id="education"
            className="about-credential-card education-card glass-card p-6 sm:p-8 rounded-2xl border border-[var(--clr-border-2)] bg-[var(--clr-bg-card)] scroll-mt-28 relative overflow-hidden"
          >
            {/* Subtle corner glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center justify-between mb-md flex-wrap gap-sm">
              <div className="flex items-center gap-sm">
                <div className="p-3 rounded-xl bg-[var(--clr-accent-soft)] text-[var(--clr-accent-2)]">
                  <FiBookOpen className="text-xl" />
                </div>
                <div>
                  <span className="mono text-xs text-[var(--clr-accent-2)] block uppercase tracking-wider font-semibold">
                    Academic Degree // CS
                  </span>
                    <h3 className="text-xl font-bold text-white">{currentEducation?.degree ?? 'BS Computer Science (BSCS)'}</h3>
                </div>
              </div>
              {currentEducation?.expectedGraduation && <span className="badge badge-accent">Expected {currentEducation.expectedGraduation}</span>}
            </div>

            <div className="credential-body mb-md">
              <div className="mono text-sm text-white font-medium mb-xs flex items-center gap-2">
                <span>{currentEducation?.institution ?? 'SZABIST University · Karachi'}</span>
                <span className="text-xs text-muted font-normal">{currentEducation?.dates ?? 'September 2023 — Spring 2027'}</span>
              </div>
              <p className="body-sm text-[var(--clr-txt-secondary)] leading-relaxed mb-sm">
                {currentEducation?.summary ?? 'Studying computer science with a focus on software engineering, database systems, algorithms, operating systems, and distributed web platforms.'}
              </p>

              {currentEducation?.expectedGraduation && <p className="education-completion-note">Expected graduation · {currentEducation.expectedGraduation}</p>}
            </div>

            <details className="coursework-details mt-md pt-md border-t border-[var(--clr-border)]">
              <summary className="mono text-xs text-[var(--clr-accent-2)] uppercase tracking-wider font-semibold">
                Coursework · 4 focus areas
              </summary>
              <ul className="coursework-list space-y-3.5 my-2">
                <li className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] transition-colors hover:bg-white/[0.04]">
                  <span className="w-2 h-2 rounded-full bg-indigo-400 mt-1.5 shrink-0 shadow-[0_0_8px_rgba(129,140,248,0.5)]" />
                  <div>
                    <span className="text-sm font-semibold text-white block mb-0.5">Data Structures &amp; Algorithms</span>
                    <span className="text-xs text-muted leading-relaxed">Algorithmic complexity (Big-O), tree traversals, graphs, dynamic programming, and memory efficiency.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] transition-colors hover:bg-white/[0.04]">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 mt-1.5 shrink-0 shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
                  <div>
                    <span className="text-sm font-semibold text-white block mb-0.5">Database Systems &amp; ACID Transactions</span>
                    <span className="text-xs text-muted leading-relaxed">Relational database normalization (3NF/BCNF), query planning, composite indexing, and row-level locking.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] transition-colors hover:bg-white/[0.04]">
                  <span className="w-2 h-2 rounded-full bg-purple-400 mt-1.5 shrink-0 shadow-[0_0_8px_rgba(192,132,252,0.5)]" />
                  <div>
                    <span className="text-sm font-semibold text-white block mb-0.5">Software Engineering Architecture</span>
                    <span className="text-xs text-muted leading-relaxed">MVC &amp; Clean Architecture, repository patterns, RESTful API design, and distributed systems.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] transition-colors hover:bg-white/[0.04]">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 mt-1.5 shrink-0 shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
                  <div>
                    <span className="text-sm font-semibold text-white block mb-0.5">Operating Systems &amp; Computer Networks</span>
                    <span className="text-xs text-muted leading-relaxed">Multi-threading, process IPC, memory management, TCP/IP stack, socket communication, and web protocols.</span>
                  </div>
                </li>
              </ul>
            </details>
          </div>

          {/* Card 2: Work Experience */}
          <div className="about-credential-card glass-card p-6 sm:p-8 rounded-2xl border border-[var(--clr-border-2)] bg-[var(--clr-bg-card)]">
            <div className="flex items-center justify-between mb-md">
              <div className="flex items-center gap-sm">
                <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400">
                  <FiBriefcase className="text-xl" />
                </div>
                <div>
                  <span className="mono text-xs text-emerald-400 block uppercase tracking-wider">
                    Experience in practice
                  </span>
                  <h3 className="text-xl font-bold text-white">A path through product work</h3>
                </div>
              </div>
            </div>

            <ol className="experience-timeline">
              {experience.map((item, index) => <li key={`${item.role}-${item.dates}-${index}`}>
                <span className="experience-timeline-dot" aria-hidden="true" />
                <div className="experience-timeline-copy"><strong>{item.role}</strong><span>{item.place}</span></div>
                <time>{item.dates}</time>
              </li>)}
            </ol>
          </div>

          {/* Card 3: Core Specialization */}
          <div className="about-credential-card glass-card p-6 sm:p-8 rounded-2xl border border-[var(--clr-border-2)] bg-[var(--clr-bg-card)]">
            <div className="flex items-center gap-sm mb-md">
              <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400">
                <FiCpu className="text-xl" />
              </div>
              <div>
              <span className="mono text-xs text-[var(--clr-accent-2)] block uppercase tracking-wider">
                  Technical Core
                </span>
                <h3 className="text-xl font-bold text-white">Full-Stack Business Platforms</h3>
              </div>
            </div>

            <p className="body-sm text-[var(--clr-txt-secondary)] leading-relaxed mb-md">
              Specialized in engineering robust backend architectures (Laravel, PHP, Python) paired
              with high-performance React and Next.js user interfaces. Focused on software that
              automates complex operational problems.
            </p>

            <div className="flex flex-wrap gap-xs pt-sm border-t border-[var(--clr-border)]">
              {techStack.slice(0, 5).map((item) => <span className="project-tech-tag" key={item.name}>{item.name}</span>)}
            </div>
          </div>

          {/* Card 4: Availability & Direct Engagement */}
          <div className="about-credential-card glass-card p-6 sm:p-8 rounded-2xl border border-[var(--clr-border-2)] bg-[var(--clr-bg-card)]">
            <div className="flex items-center justify-between mb-md">
              <div className="flex items-center gap-sm">
                <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400">
                  <FiCheckCircle className="text-xl" />
                </div>
                <div>
                  <span className="mono text-xs text-amber-400 block uppercase tracking-wider">
                    Engagement Status
                  </span>
                  <h3 className="text-xl font-bold text-white">{personalInfo.availability}</h3>
                </div>
              </div>
              <span className="mono text-xs text-emerald-400 font-semibold">● ACTIVE</span>
            </div>

            <p className="body-sm text-[var(--clr-txt-secondary)] leading-relaxed mb-md">
              {personalInfo.statusNote ?? 'Open to contract software development work and engineering roles.'}
            </p>

            <div className="flex items-center gap-md pt-sm border-t border-[var(--clr-border)]">
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm flex items-center gap-xs"
              >
                <FiGithub className="text-sm" />
                <span>GitHub: Zunoon-Ali</span>
              </a>
              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm flex items-center gap-xs"
              >
                <FiLinkedin className="text-sm" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;

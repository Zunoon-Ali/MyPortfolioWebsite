import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { FiBookOpen, FiBriefcase, FiCpu, FiCheckCircle, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

export const About: React.FC = () => {
  return (
    <section id="about" className="section bg-[var(--clr-bg)]">
      <div className="container">
        {/* Section Header */}
        <div className="section-header-inline mb-xl">
          <div>
            <div className="label mb-sm">Background & Profile</div>
            <h2 className="heading-lg">Engineering & Professional Credentials</h2>
          </div>
          <p className="body-md max-w-lg">
            Grounded in rigorous computer science education and direct production experience building
            commercial business systems.
          </p>
        </div>

        {/* Spacious 2-Column Credentials Layout (No congested cards) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl mb-2xl">
          {/* Card 1: Education & Studies */}
          <div className="about-credential-card glass-card p-6 sm:p-8 rounded-2xl border border-[var(--clr-border-2)] bg-[var(--clr-bg-card)]">
            <div className="flex items-center justify-between mb-md">
              <div className="flex items-center gap-sm">
                <div className="p-3 rounded-xl bg-[var(--clr-accent-soft)] text-[var(--clr-accent-2)]">
                  <FiBookOpen className="text-xl" />
                </div>
                <div>
                  <span className="mono text-xs text-[var(--clr-accent-2)] block uppercase tracking-wider">
                    Academic Studies
                  </span>
                  <h3 className="text-xl font-bold text-white">BS Computer Science</h3>
                </div>
              </div>
              <span className="badge badge-accent">7th Semester</span>
            </div>

            <div className="credential-body mb-md">
              <div className="mono text-sm text-white font-medium mb-xs">
                SZABIST Clifton, Karachi
              </div>
              <p className="body-sm text-[var(--clr-txt-secondary)] leading-relaxed">
                Pursuing comprehensive computer science degree with focus on Software Engineering,
                Relational Database Management Systems (RDBMS), Operating Systems, Distributed
                Architectures, and Web Application Frameworks.
              </p>
            </div>

            <div className="flex flex-wrap gap-xs pt-sm border-t border-[var(--clr-border)]">
              <span className="project-tech-tag">Data Structures</span>
              <span className="project-tech-tag">Database Systems</span>
              <span className="project-tech-tag">OOP</span>
              <span className="project-tech-tag">Software Architecture</span>
            </div>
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
                    Industry Experience
                  </span>
                  <h3 className="text-xl font-bold text-white">Software Developer Intern</h3>
                </div>
              </div>
              <span className="badge badge-green">~6 Months</span>
            </div>

            <div className="credential-body mb-md">
              <div className="mono text-sm text-white font-medium mb-xs">
                Apex Tech
              </div>
              <p className="body-sm text-[var(--clr-txt-secondary)] leading-relaxed">
                Contributed directly to production web applications. Engineered stateless Laravel REST
                APIs, designed normalized database schemas with transactional locking, and integrated
                modular user interfaces for enterprise management tools.
              </p>
            </div>

            <div className="flex flex-wrap gap-xs pt-sm border-t border-[var(--clr-border)]">
              <span className="project-tech-tag">Laravel APIs</span>
              <span className="project-tech-tag">MySQL Schemas</span>
              <span className="project-tech-tag">Transactional Locks</span>
              <span className="project-tech-tag">Authentication (RBAC)</span>
            </div>
          </div>

          {/* Card 3: Core Specialization */}
          <div className="about-credential-card glass-card p-6 sm:p-8 rounded-2xl border border-[var(--clr-border-2)] bg-[var(--clr-bg-card)]">
            <div className="flex items-center gap-sm mb-md">
              <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400">
                <FiCpu className="text-xl" />
              </div>
              <div>
                <span className="mono text-xs text-cyan-400 block uppercase tracking-wider">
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
              <span className="project-tech-tag">Laravel 11</span>
              <span className="project-tech-tag">React 19</span>
              <span className="project-tech-tag">Next.js 15</span>
              <span className="project-tech-tag">PostgreSQL</span>
              <span className="project-tech-tag">Python ETL</span>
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
                  <h3 className="text-xl font-bold text-white">Available For Hire</h3>
                </div>
              </div>
              <span className="mono text-xs text-emerald-400 font-semibold">● ACTIVE</span>
            </div>

            <p className="body-sm text-[var(--clr-txt-secondary)] leading-relaxed mb-md">
              Accepting contract software development projects, enterprise business applications,
              and full-time engineering roles. Clear communication, daily progress visibility, and
              direct SLA response within 24 hours.
            </p>

            <div className="flex items-center gap-md pt-sm border-t border-[var(--clr-border)]">
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm flex items-center gap-xs"
              >
                <FiGithub className="text-sm" />
                <span>GitHub: Zunoon-Ali</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedinUrl}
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

        {/* Code Profile Terminal Card */}
        <div className="card card-inner p-6 sm:p-8 bg-[#0c0d12] border border-[var(--clr-border-2)] rounded-2xl">
          <div className="flex items-center justify-between pb-sm mb-md border-b border-[var(--clr-border)]">
            <div className="flex items-center gap-xs">
              <span className="w-3 h-3 rounded-full bg-rose-500/80" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="mono text-xs text-muted ml-sm">zunoon_profile.ts</span>
            </div>
            <span className="mono text-xs text-muted">TypeScript 5.x</span>
          </div>

          <pre className="mono text-xs sm:text-sm leading-relaxed text-[var(--clr-txt-secondary)] overflow-x-auto">
{`export const developer = {
  name: "Zunoon Ali",
  role: "Software Developer",
  location: "Karachi, Pakistan",
  education: {
    institution: "SZABIST Clifton, Karachi",
    degree: "BS Computer Science",
    currentStatus: "7th Semester"
  },
  internshipExperience: {
    company: "Apex Tech",
    duration: "~6 Months",
    coreFocus: ["Laravel REST APIs", "Database Schema Design", "RBAC Permission Control"]
  },
  primaryTechnologies: ["Laravel 11", "React 19", "Next.js 15", "PHP 8.3", "Python", "PostgreSQL"],
  commercialEthos: "Clean relational schemas, zero false claims, maintainable architectures."
};`}
          </pre>

          <div className="mt-lg pt-md border-t border-[var(--clr-border)] flex items-center justify-between flex-wrap gap-sm">
            <div className="flex items-center gap-xs mono text-xs text-muted">
              <FiMail className="text-sm text-[var(--clr-accent-2)]" />
              <span>Direct Inquiries:</span>
            </div>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="mono text-xs sm:text-sm text-[var(--clr-accent-2)] hover:underline font-medium"
            >
              {PERSONAL_INFO.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

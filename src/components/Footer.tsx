import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer bg-[var(--clr-bg)]">
      <div className="container">
        <div className="footer-top">
          <div>
            <div className="flex items-center gap-sm mb-xs">
              <span className="glow-dot" />
              <span className="heading-md text-base font-semibold">{PERSONAL_INFO.name}</span>
            </div>
            <p className="body-sm">{PERSONAL_INFO.tagline}</p>
          </div>

          <ul className="footer-links">
            <li>
              <button onClick={() => scrollTo('work')} className="footer-link">
                Work
              </button>
            </li>
            <li>
              <button onClick={() => scrollTo('services')} className="footer-link">
                Services
              </button>
            </li>
            <li>
              <button onClick={() => scrollTo('capabilities')} className="footer-link">
                Capabilities
              </button>
            </li>
            <li>
              <button onClick={() => scrollTo('stack')} className="footer-link">
                Stack
              </button>
            </li>
            <li>
              <button onClick={() => scrollTo('approach')} className="footer-link">
                Process
              </button>
            </li>
            <li>
              <button onClick={() => scrollTo('about')} className="footer-link">
                About
              </button>
            </li>
            <li>
              <button onClick={() => scrollTo('contact')} className="footer-link">
                Inquiry
              </button>
            </li>
          </ul>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © {new Date().getFullYear()} Zunoon Ali. Engineered with React, TypeScript & Laravel
            architecture principles.
          </p>

          <div className="flex items-center gap-md">
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link mono text-xs"
            >
              GitHub ↗
            </a>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link mono text-xs"
            >
              LinkedIn ↗
            </a>
            <a
              href={PERSONAL_INFO.fiverrUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link mono text-xs"
            >
              Fiverr ↗
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

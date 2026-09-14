import React, { useState, useEffect } from 'react';
import { usePortfolioStore } from '../store/portfolioStore';
import { PERSONAL_INFO } from '../data/portfolioData';
import { FaWhatsapp } from 'react-icons/fa6';
import { FiArrowUpRight } from 'react-icons/fi';

const NAV_LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'systems-showcase', label: 'Flagship Systems' },
  { id: 'services', label: 'Services' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'stack', label: 'Stack' },
  { id: 'approach', label: 'Process' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const { activeSection, setActiveSection, isNavOpen, toggleNav, closeNav } =
    usePortfolioStore();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Scrollspy
      const scrollPos = window.scrollY + 200;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(NAV_LINKS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [setActiveSection]);

  const scrollTo = (id: string) => {
    closeNav();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-inner">
          {/* Logo with /assets/logo.png */}
          <button
            onClick={() => scrollTo('top')}
            className="nav-logo"
            aria-label="Zunoon Ali — Home"
          >
            <div className="nav-logo-media">
              <img
                src="/assets/logo.png"
                alt="Zunoon Ali Logo"
                className="nav-logo-thumb"
              />
              <span className="nav-logo-status-dot glow-dot" />
            </div>
            <div className="flex flex-col text-left">
              <span className="nav-logo-name">Zunoon Ali</span>
              <span className="nav-logo-role">Software Developer</span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav aria-label="Main Navigation">
            <ul className="nav-links">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* CTA & WhatsApp & Mobile Hamburger */}
          <div className="flex items-center gap-xs sm:gap-sm">
            <a
              href={PERSONAL_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-sm hidden sm:inline-flex"
              title="Chat on WhatsApp"
            >
              <FaWhatsapp className="text-base text-white shrink-0" />
              <span>WhatsApp</span>
            </a>

            <button
              onClick={() => scrollTo('contact')}
              className="btn btn-secondary btn-sm nav-cta flex items-center gap-xs"
            >
              <span>Inquire</span>
              <FiArrowUpRight className="text-sm" />
            </button>

            <button
              onClick={toggleNav}
              className={`nav-mobile-toggle ${isNavOpen ? 'open' : ''}`}
              aria-label="Toggle navigation menu"
              aria-expanded={isNavOpen}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div className={`nav-drawer ${isNavOpen ? 'open' : ''}`}>
        {NAV_LINKS.map((link) => (
          <button
            key={link.id}
            onClick={() => scrollTo(link.id)}
            className={`nav-link text-left w-full ${
              activeSection === link.id ? 'active' : ''
            }`}
          >
            {link.label}
          </button>
        ))}
        <div className="pt-md mt-sm border-t border-[var(--clr-border)] flex flex-col gap-xs">
          <a
            href={PERSONAL_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp btn-sm w-full flex items-center justify-center gap-xs"
          >
            <FaWhatsapp className="text-base text-white" />
            <span>Chat on WhatsApp</span>
          </a>
          <button
            onClick={() => scrollTo('contact')}
            className="btn btn-accent btn-sm w-full flex items-center justify-center gap-xs"
          >
            <span>Start Project Inquiry</span>
            <FiArrowUpRight className="text-sm" />
          </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;

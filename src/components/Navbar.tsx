import React, { useState, useEffect, useMemo } from 'react';
import gsap from 'gsap';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { usePortfolioStore } from '../store/portfolioStore';
import { FaWhatsapp } from 'react-icons/fa6';
import { FiArrowUpRight } from 'react-icons/fi';
import { usePortfolioContent } from './PortfolioContentProvider';

const NAV_LINKS: { id: string; label: string; href?: string }[] = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'capabilities', label: 'Expertise' },
  { id: 'systems-showcase', label: 'Projects' },
  { id: 'credentials', label: 'Certificates' },
  { id: 'blogs', label: 'Journal', href: '/blogs' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<{ theme?: 'dark' | 'light'; onToggleTheme?: () => void }> = ({ theme = 'dark', onToggleTheme }) => {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [navHidden, setNavHidden] = useState<boolean>(false);
  const { activeSection, setActiveSection, isNavOpen, toggleNav, closeNav } =
    usePortfolioStore();
  const { personalInfo, navigation, sections } = usePortfolioContent();
  const links = useMemo(() => {
    const configured = navigation?.length
    ? navigation.map((item) => {
        const id = item.href.includes('#') ? item.href.split('#').pop() || '' : item.href.replace(/^\/+/, '');
        return { id, label: id === 'credentials' ? 'Certificates' : item.label, href: item.href.startsWith('/') ? item.href : undefined };
      })
    : NAV_LINKS;
    if (!configured.some((link) => link.id === 'credentials')) configured.push({ id: 'credentials', label: 'Certificates' });
    const sectionFor = (id: string) => id === 'blogs' || id === '/blogs' ? 'journal' : id === 'top' ? 'hero' : id === 'about' ? 'about' : id === 'capabilities' ? 'expertise' : id === 'systems-showcase' ? 'featuredProjects' : id === 'contact' ? 'contact' : id;
    return configured.filter((link) => sections?.find((section) => section.id === sectionFor(link.id))?.visible !== false);
  }, [navigation, sections]);

  useEffect(() => {
    const header = document.querySelector('.portfolio-root .navbar');
    if (!header || window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse), (max-width: 767px)').matches) return;
    gsap.fromTo(header, { y: -18, opacity: 0 }, { y: 0, opacity: 1, duration: .62, delay: .03, ease: 'power3.out', clearProps: 'transform' });
    return () => { gsap.killTweensOf(header); };
  }, []);

  useEffect(() => {
    let previousY = window.scrollY;
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const delta = currentY - previousY;
        setScrolled(currentY > 20);
        // Hide only during intentional downward travel. Small trackpad/wheel jitter
        // no longer makes the header flash in and out.
        if (isNavOpen || currentY < 100 || delta < -4) setNavHidden(false);
        else if (delta > 7 && currentY > 160) setNavHidden(true);
        previousY = currentY;

        const scrollPos = currentY + 200;
        for (let i = links.length - 1; i >= 0; i--) {
          const el = document.getElementById(links[i].id);
          if (el && el.offsetTop <= scrollPos) {
            setActiveSection(links[i].id);
            break;
          }
        }
        ticking = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [setActiveSection, links, isNavOpen]);

  const scrollTo = (id: string) => {
    closeNav();
    if (pathname !== '/') {
      router.push(id === 'top' ? '/' : `/#${id}`);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''} ${navHidden ? 'nav-hidden' : ''}`}>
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
              <span className="nav-logo-role">{personalInfo.shortRole}</span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav aria-label="Main Navigation">
            <ul className="nav-links">
              {links.map((link) => (
                <li key={link.id}>
                  {link.href ? <Link href={link.href} className="nav-link">{link.label}</Link> : <button onClick={() => scrollTo(link.id)} className={`nav-link ${activeSection === link.id ? 'active' : ''}`}>{link.label}</button>}
                </li>
              ))}
            </ul>
          </nav>

          <button className="theme-toggle" type="button" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} title="Toggle color theme">{theme === 'dark' ? '☼' : '◐'}</button>

          {/* CTA & WhatsApp & Mobile Hamburger */}
          <div className="flex items-center gap-xs sm:gap-sm">
            <a
              href={personalInfo.whatsappUrl}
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
        {links.map((link) => (
          link.href ? <Link key={link.id} href={link.href} onClick={closeNav} className="nav-link text-left w-full">{link.label}</Link> : <button key={link.id} onClick={() => scrollTo(link.id)} className={`nav-link text-left w-full ${activeSection === link.id ? 'active' : ''}`}>{link.label}</button>
        ))}
        <div className="pt-md mt-sm border-t border-[var(--clr-border)] flex flex-col gap-xs">
          <a
            href={personalInfo.whatsappUrl}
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

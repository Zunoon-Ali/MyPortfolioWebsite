'use client';
import { portfolioMotionIsOff } from '../lib/visualMotion';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiArrowUpRight, FiGithub, FiLinkedin } from 'react-icons/fi';
import { usePortfolioContent } from './PortfolioContentProvider';

gsap.registerPlugin(ScrollTrigger);

export const Footer: React.FC = () => {
  const footerRef = useRef<HTMLElement | null>(null);
  const { personalInfo, visualSettings } = usePortfolioContent();

  useEffect(() => {
    if (portfolioMotionIsOff()) return;
    const footer = footerRef.current;
    if (!footer || visualSettings?.motion === 'off' || window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse), (max-width: 767px)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.footer-reveal', { y: 32, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: footer, start: 'top 82%', toggleActions: 'play none none reverse' } });
    }, footer);
    return () => ctx.revert();
  }, [visualSettings?.motion]);

  return (
    <footer ref={footerRef} className="footer-editorial">
      <div className="container footer-editorial-inner">
        <div className="footer-editorial-top footer-reveal">
          <div>
            <p className="label">Have something good in mind?</p>
            <h2>Let’s build<br /><span>something useful.</span></h2>
          </div>
          <a className="footer-email-cta" href={`mailto:${personalInfo.email}`}>
            <span>{personalInfo.email}</span><FiArrowUpRight aria-hidden="true" />
          </a>
        </div>

        <div className="footer-editorial-bottom footer-reveal">
          <div className="footer-brand-lockup">
            <span className="footer-monogram">ZA</span>
            <div><strong>{personalInfo.name}</strong><span>{personalInfo.shortRole} · {personalInfo.location}</span></div>
          </div>

          <nav className="footer-editorial-nav" aria-label="Footer navigation">
            <a href="/#systems-showcase">Selected work</a>
            <a href="/#credentials">Certificates</a>
            <a href="/#about">About</a>
            <Link href="/blogs">Writing</Link>
            <a href="/#contact">Contact</a>
          </nav>

          <div className="footer-social-links" aria-label="Social profiles">
            <a href={personalInfo.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FiGithub /></a>
            <a href={personalInfo.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
            {personalInfo.fiverrUrl && <a href={personalInfo.fiverrUrl} target="_blank" rel="noopener noreferrer" aria-label="Fiverr"><FiArrowUpRight /></a>}
          </div>
        </div>

        <div className="footer-legal footer-reveal">
          <span>© {new Date().getFullYear()} Zunoon Ali. All rights reserved.</span>
          <span>Designed with intent · Built with Next.js</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
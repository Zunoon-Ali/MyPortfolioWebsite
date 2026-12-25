import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { FiArrowDownRight, FiArrowUpRight, FiMapPin } from 'react-icons/fi';
import { usePortfolioContent } from './PortfolioContentProvider';

export const Hero = ({ loadingComplete = true }: { loadingComplete?: boolean }) => {
  const { personalInfo, techStack } = usePortfolioContent();
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element || !loadingComplete || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const context = gsap.context(() => {
      gsap.from('.hero-line > span', { yPercent: 100, duration: .85, stagger: .1, ease: 'power3.out', clearProps: 'transform' });
      gsap.from('.hero-detail', { y: 14, opacity: 0, duration: .6, stagger: .07, delay: .18, ease: 'power2.out', clearProps: 'transform,opacity' });
      gsap.from('.hero-art-portrait', { y: 24, opacity: 0, duration: .9, delay: .08, ease: 'power3.out', clearProps: 'transform,opacity' });
    }, element);
    const art = element.querySelector<HTMLElement>('.hero-art');
    const grid = element.querySelector<HTMLElement>('.hero-art-orbit');
    if (!art || !grid || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return () => context.revert();
    const x = gsap.quickTo(grid, 'x', { duration: .7, ease: 'power2.out' });
    const y = gsap.quickTo(grid, 'y', { duration: .7, ease: 'power2.out' });
    const move = (event: MouseEvent) => {
      const rect = art.getBoundingClientRect();
      x(((event.clientX - rect.left) / rect.width - .5) * 24);
      y(((event.clientY - rect.top) / rect.height - .5) * 20);
    };
    const reset = () => { x(0); y(0); };
    art.addEventListener('mousemove', move);
    art.addEventListener('mouseleave', reset);
    return () => {
      art.removeEventListener('mousemove', move);
      art.removeEventListener('mouseleave', reset);
      x.tween.kill(); y.tween.kill(); context.revert();
    };
  }, [loadingComplete]);

  const go = (id: string) => document.getElementById(id)?.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
  });

  return (
    <section id="top" ref={root} className="studio-hero">
      <div className="studio-hero-layout">
        <div className="studio-hero-copy">
          <p className="hero-availability hero-detail"><i />{personalInfo.availability}</p>
          <div className="hero-title-block">
            <p className="hero-line hero-line-kicker"><span>Independent developer</span></p>
            <h1 aria-label={personalInfo.name}>
              {personalInfo.name.split(' ').map((word, index) => <span className="hero-line" key={index}><span>{word}</span></span>)}
            </h1>
          </div>
          <p className="hero-role hero-detail">{personalInfo.shortRole}<span> / </span>Digital products &amp; automation</p>
          <p className="hero-description hero-detail">{personalInfo.statement}</p>
          <div className="hero-actions hero-detail">
            <button type="button" className="hero-primary" onClick={() => go('systems-showcase')}>Explore selected work <FiArrowDownRight /></button>
            <button type="button" className="hero-secondary" onClick={() => go('contact')}>Start a conversation <FiArrowUpRight /></button>
          </div>
        </div>
        <div className="hero-art" aria-label="Portrait and developer profile">
          <div className="hero-art-grid" aria-hidden="true" />
          <div className="hero-art-orbit" aria-hidden="true"><i /><i /><i /></div>
          <div className="hero-art-portrait">
            <Image src="/assets/zunoon-studio.webp" alt={personalInfo.name} fill priority sizes="(max-width: 800px) 90vw, 40vw" />
          </div>
          <div className="hero-art-top" aria-hidden="true"><span>ZA / Studio</span><span>01</span></div>
          <div className="hero-art-caption"><span><b>{personalInfo.name}</b><small><FiMapPin /> {personalInfo.location}</small></span><a href="/documents/credentials/muhammad-zunoon-ali-cv.pdf" download="Muhammad-Zunoon-Ali-Resume.pdf">Résumé <FiArrowUpRight /></a></div>
        </div>
      </div>
      <div className="studio-hero-bottom">
        <span>Portfolio / 2026</span>
        <div>{techStack.slice(0, 4).map((item) => <span key={item.name}>{item.name}</span>)}</div>
        <button type="button" onClick={() => go('systems-showcase')}>Scroll to explore <FiArrowDownRight /></button>
      </div>
    </section>
  );
};
export default Hero;

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { FiArrowDownRight, FiArrowUpRight } from 'react-icons/fi';
import { usePortfolioContent } from './PortfolioContentProvider';

export const Hero = ({ loadingComplete = true }: { loadingComplete?: boolean }) => {
  const { personalInfo, techStack } = usePortfolioContent();
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element || !loadingComplete || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const context = gsap.context(() => {
      gsap.from('.studio-wordmark', { y: 30, opacity: 0, duration: .8, ease: 'power3.out' });
      gsap.from('.studio-portrait', { y: 35, opacity: 0, scale: 1.025, duration: 1, ease: 'power3.out', delay: .08 });
      gsap.from('.studio-reveal', { y: 14, opacity: 0, duration: .65, stagger: .08, ease: 'power2.out', delay: .15 });
    }, element);
    const portrait = element.querySelector<HTMLElement>('.studio-portrait');
    if (!portrait || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return () => context.revert();
    const moveX = gsap.quickTo(portrait, 'x', { duration: .65, ease: 'power2.out' });
    const moveY = gsap.quickTo(portrait, 'y', { duration: .65, ease: 'power2.out' });
    const move = (event: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      moveX(((event.clientX - rect.left) / rect.width - .5) * 18);
      moveY(((event.clientY - rect.top) / rect.height - .5) * 10);
    };
    const reset = () => { moveX(0); moveY(0); };
    element.addEventListener('mousemove', move);
    element.addEventListener('mouseleave', reset);
    return () => { element.removeEventListener('mousemove', move); element.removeEventListener('mouseleave', reset); context.revert(); };
  }, [loadingComplete]);

  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  return (
    <section id="top" ref={root} className="studio-hero">
      <div className="studio-hero-grid" aria-hidden="true" />
      <div className="studio-hero-inner">
        <div className="studio-hero-top studio-reveal">
          <span>Independent developer</span><span>{personalInfo.location}</span>
        </div>
        <div className="studio-stage">
          <div className="studio-wordmark" aria-hidden="true">ZUNOON</div>
          <div className="studio-portrait">
            <Image src="/assets/zunoon-studio.webp" alt={personalInfo.name} fill priority sizes="(max-width: 700px) 75vw, 40vw" />
          </div>
          <span className="studio-stage-index" aria-hidden="true">01 / 01</span>
        </div>
        <div className="studio-hero-bottom">
          <div className="studio-hero-copy studio-reveal">
            <p className="studio-eyebrow"><span className="studio-status" /> {personalInfo.availability}</p>
            <h1>Digital products,<br /><em>built with purpose.</em></h1>
            <p>{personalInfo.statement}</p>
            <div className="studio-actions">
              <button type="button" onClick={() => go('systems-showcase')}>Explore work <FiArrowDownRight /></button>
              <button type="button" onClick={() => go('contact')}>Let’s talk <FiArrowUpRight /></button>
            </div>
          </div>
          <div className="studio-hero-credit studio-reveal">
            <span>01 / Introduction</span>
            <strong>{personalInfo.name}</strong>
            <span>{personalInfo.shortRole}</span>
            <span className="studio-stack">{techStack.slice(0, 3).map((item) => item.name).join(' / ')}</span>
            <a href="/documents/credentials/muhammad-zunoon-ali-cv.pdf" download="Muhammad-Zunoon-Ali-Resume.pdf">Download résumé <FiArrowUpRight /></a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

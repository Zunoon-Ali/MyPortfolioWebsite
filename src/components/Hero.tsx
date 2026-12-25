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
      gsap.from('.portrait-hero-copy > *', { y: 16, opacity: 0, duration: .65, stagger: .075, ease: 'power2.out' });
      gsap.from('.portrait-hero-figure', { y: 20, opacity: 0, duration: .9, ease: 'power2.out' });
    }, element);
    const stage = element.querySelector<HTMLElement>('.portrait-hero-stage');
    const halo = element.querySelector<HTMLElement>('.portrait-hero-halo');
    if (!stage || !halo || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return () => context.revert();
    const x = gsap.quickTo(halo, 'x', { duration: .8, ease: 'power2.out' });
    const y = gsap.quickTo(halo, 'y', { duration: .8, ease: 'power2.out' });
    const move = (event: MouseEvent) => {
      const rect = stage.getBoundingClientRect();
      x(((event.clientX - rect.left) / rect.width - .5) * 22);
      y(((event.clientY - rect.top) / rect.height - .5) * 16);
    };
    const reset = () => { x(0); y(0); };
    stage.addEventListener('mousemove', move);
    stage.addEventListener('mouseleave', reset);
    return () => {
      stage.removeEventListener('mousemove', move);
      stage.removeEventListener('mouseleave', reset);
      x.tween.kill();
      y.tween.kill();
      context.revert();
    };
  }, [loadingComplete]);

  const go = (id: string) => document.getElementById(id)?.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
  });

  return (
    <section id="top" ref={root} className="portrait-hero">
      <div className="portrait-hero-inner">
        <div className="portrait-hero-copy">
          <p className="portrait-hero-status"><span />{personalInfo.availability}</p>
          <h1>Software built<br />for <em>real work.</em></h1>
          <p className="portrait-hero-intro">I’m {personalInfo.name}, a {personalInfo.shortRole.toLowerCase()} based in {personalInfo.location}. I build thoughtful web products, business systems and automation.</p>
          <div className="portrait-hero-actions">
            <button type="button" onClick={() => go('systems-showcase')}>Explore selected work <FiArrowDownRight /></button>
            <button type="button" onClick={() => go('contact')}>Let’s talk <FiArrowUpRight /></button>
          </div>
          <div className="portrait-hero-tools">
            <span>{techStack.slice(0, 3).map((item) => item.name).join(' · ')}</span>
            <a href="/documents/credentials/muhammad-zunoon-ali-cv.pdf" download="Muhammad-Zunoon-Ali-Resume.pdf">Download résumé <FiArrowUpRight /></a>
          </div>
        </div>
        <div className="portrait-hero-stage">
          <div className="portrait-hero-halo" aria-hidden="true" />
          <div className="portrait-hero-rings" aria-hidden="true" />
          <div className="portrait-hero-figure">
            <Image src="/assets/zunoon-studio.webp" alt={personalInfo.name} fill priority sizes="(max-width: 800px) 75vw, 40vw" />
          </div>
          <div className="portrait-hero-caption">
            <span><strong>{personalInfo.name}</strong><small>{personalInfo.shortRole}</small></span>
            <span>{personalInfo.location}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Hero;

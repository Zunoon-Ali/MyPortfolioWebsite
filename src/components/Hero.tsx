import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { FiArrowDownRight, FiArrowUpRight, FiChevronRight, FiSun, FiMoon } from 'react-icons/fi';
import { usePortfolioContent } from './PortfolioContentProvider';
import { BrandMark } from './BrandMark';
import { scrollToSection } from '../lib/smoothScroll';

const DISCIPLINES = [
  { title: 'Full-stack development', detail: 'Business platforms, web applications and the APIs that connect them.' },
  { title: 'Frontend engineering', detail: 'Responsive interfaces built with React and Next.js, with careful interaction design.' },
  { title: 'AI & automation', detail: 'Practical workflows that connect software, data and automation.' },
  { title: 'Backend architecture', detail: 'API design, databases and reliable deployment for growing products.' },
];

export function Hero({ theme = 'dark', onToggleTheme }: { theme?: 'dark' | 'light'; onToggleTheme?: () => void }) {
  const { personalInfo, visualSettings } = usePortfolioContent();
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const element = root.current;
    if (!element || visualSettings?.motion === 'off' || window.matchMedia('(prefers-reduced-motion: reduce), (max-width: 800px), (pointer: coarse)').matches) return;
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ delay: visualSettings?.intro ? .45 : .08, defaults: { ease: 'power3.out' } });
      timeline.from('.hero-back-name', { clipPath: visualSettings?.motion === 'subtle' ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)', opacity: .5, y: 12, duration: visualSettings?.motion === 'subtle' ? .4 : 1.1 })
        .from('.hero-center-image', { y: 32, opacity: .35, duration: .95 }, '-=.75')
        .from('.hero-enter', { y: 14, opacity: .65, duration: .65, stagger: .075 }, '-=.55');
    }, element);
    return () => ctx.revert();
  }, [visualSettings?.motion, visualSettings?.intro]);

  return (
    <section id="top" ref={root} className="studio-hero hero-stage">
      <div className="hero-stage-grid" aria-hidden="true" />
      <div className="hero-stage-top hero-enter">
        <div className="hero-brand"><BrandMark /><span>{personalInfo.name}<small>{personalInfo.shortRole}</small></span></div>
        <div className="hero-stage-top-right"><span>{personalInfo.location}</span>
          <button type="button" onClick={onToggleTheme} aria-label={'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' theme'}>{theme === 'dark' ? <FiSun /> : <FiMoon />}</button>
        </div>
      </div>
      <div className="hero-stage-scene">
        <div className="hero-back-name" aria-hidden="true">{personalInfo.name}</div>
        <div className="hero-center-image">
          <Image src="/assets/zunoon-professional-portrait.png" alt={personalInfo.name} fill priority sizes="(max-width: 700px) 75vw, 43vw" />
        </div>
        <div className="hero-stage-left hero-enter">
          <p className="hero-stage-label"><i /> {personalInfo.availability}</p>
          <h1>{personalInfo.name}</h1>
          <p className="hero-stage-description">{personalInfo.statement.split(/(?<=[.!?])\s+/).slice(0, 2).join(' ')}</p>
          <button className="hero-stage-cta" type="button" onClick={() => scrollToSection('systems-showcase')}>Explore my work <FiArrowDownRight /></button>
        </div>
        <div className="hero-stage-right hero-enter">
          <p className="hero-stage-label">Areas of practice</p>
          <div className="hero-disciplines">
            {DISCIPLINES.map((item, index) => <button type="button" key={item.title} aria-pressed={active === index} onClick={() => setActive(index)}>
              <span>{String(index + 1).padStart(2, '0')}</span>{item.title}<FiChevronRight />
            </button>)}
          </div>
          <p className="hero-discipline-detail" key={active}>{DISCIPLINES[active].detail}</p>
        </div>
      </div>
      <div className="hero-stage-bottom hero-enter">
        <span>Independent developer</span>
        <button type="button" onClick={() => scrollToSection('about')}>Scroll to explore <FiArrowDownRight /></button>
        <a href="/documents/credentials/muhammad-zunoon-ali-cv.pdf" download>Download résumé <FiArrowUpRight /></a>
      </div>
    </section>
  );
}
export default Hero;

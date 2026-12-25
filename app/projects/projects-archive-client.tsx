'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Link from 'next/link';
import { FiArrowLeft, FiArrowUpRight, FiSearch } from 'react-icons/fi';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PortfolioContentProvider, usePortfolioContent } from '../../src/components/PortfolioContentProvider';
import { Navbar } from '../../src/components/Navbar';
import { Footer } from '../../src/components/Footer';
import { BackToTop } from '../../src/components/BackToTop';
import { ProjectMedia, ProjectSymbol, safeMediaUrl } from '../../src/components/ProjectMedia';
import { observeMobileProjectCards } from '../../src/lib/mobileScrollReveal';

gsap.registerPlugin(ScrollTrigger);

function ProjectArchive() {
  const { otherProjects, personalInfo, visualSettings } = usePortfolioContent();
  const gridRef = useRef<HTMLDivElement>(null);
  const [search, setSearch] = useState('');
  const visible = useMemo(() => {
    const needle = search.trim().toLowerCase();
    return needle ? otherProjects.filter((item) => [item.title, item.description, ...item.tech].join(' ').toLowerCase().includes(needle)) : otherProjects;
  }, [otherProjects, search]);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || visualSettings?.motion === 'off') return;
    const stopMobileReveal = observeMobileProjectCards(grid, '.mini-project-card');
    if (window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse), (max-width: 767px)').matches) return stopMobileReveal;
    const context = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.mini-project-card');
      cards.forEach((card, index) => {
        gsap.fromTo(card, { y: 32, opacity: .3, scale: .97 }, {
          y: 0, opacity: 1, scale: 1, duration: .65, delay: (index % 3) * .08, ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 88%', end: 'bottom 14%', toggleActions: 'play none none reverse' },
        });
      });
    }, grid);
    return () => { stopMobileReveal(); context.revert(); };
  }, [visible, visualSettings?.motion]);

  return <div className="portfolio-root project-archive-page" data-theme={theme}>
    <Navbar theme={theme} onToggleTheme={() => setTheme((value) => value === 'dark' ? 'light' : 'dark')} />
    <main className="project-archive-main container">
      <Link href="/#small-projects" className="project-archive-back"><FiArrowLeft /> Back to portfolio</Link>
      <header className="project-archive-heading">
        <div><p className="studio-kicker"><i /> Independent builds</p><h1>Projects from<br /><span>the workshop.</span></h1></div>
        <p>Interfaces, experiments, and software shaped around a clear purpose. Browse the collection or search by name and technology.</p>
      </header>
      <label className="project-archive-search"><FiSearch aria-hidden="true" /><input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search projects or technologies" /><span>{visible.length} projects</span></label>
      <div className="mini-project-list project-archive-grid" ref={gridRef}>
        {visible.map((item, index) => <article key={item.title} className="mini-project-card">
          <ProjectMedia image={item.image} video={item.video} title={item.title} />
          <div className="project-archive-card-mark"><ProjectSymbol title={item.title} /><span>{String(index + 1).padStart(2, '0')} / PROJECT</span></div>
          <div className="mini-project-main"><div><h2 className="mini-project-title" title={item.title}>{item.title}</h2><p className="mini-project-desc">{item.description}</p></div></div>
          <div className="project-archive-tech">{item.tech.map((technology) => <span className="project-tech-tag" key={technology}>{technology}</span>)}</div>
          <div className="project-archive-actions">
            {safeMediaUrl(item.link) && <a href={safeMediaUrl(item.link)} target="_blank" rel="noopener noreferrer">Open project <FiArrowUpRight /></a>}
            {safeMediaUrl(item.githubUrl) && <a href={safeMediaUrl(item.githubUrl)} target="_blank" rel="noopener noreferrer">GitHub <FiArrowUpRight /></a>}
          </div>
        </article>)}
      </div>
      {!visible.length && <p className="project-archive-empty">No projects match that search.</p>}
      <p className="project-archive-contact">Have a product in mind? <a href={'mailto:' + personalInfo.email}>Start a conversation <FiArrowUpRight /></a></p>
    </main>
    <Footer /><BackToTop />
  </div>;
}

export default function ProjectsArchiveClient() {
  const [client] = useState(() => new QueryClient({ defaultOptions: { queries: { staleTime: 300_000, retry: 1 } } }));
  return <QueryClientProvider client={client}><PortfolioContentProvider><ProjectArchive /></PortfolioContentProvider></QueryClientProvider>;
}

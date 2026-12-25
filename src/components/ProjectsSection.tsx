import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiArrowUpRight } from 'react-icons/fi';
import { usePortfolioContent } from './PortfolioContentProvider';
import { observeMobileProjectCards } from '../lib/mobileScrollReveal';

// Local project screenshots provide an immediate preview when the CMS has no image.
const localProjectImage = (title: string) => {
  const matches: Array<[RegExp, string]> = [
    [/nova gaming/i, '/assets/nova-hub.webp'],
    [/taskflow/i, '/assets/taskflow.jpg'],
    [/kovee/i, '/assets/kovee.png'],
    [/focuslist/i, '/assets/focusList.png'],
    [/frethos/i, '/assets/frethos.png'],
    [/playlist|music streaming/i, '/assets/spotify.jpg'],
  ];
  return matches.find(([pattern]) => pattern.test(title))?.[1];
};

const ProjectInterfacePreview: React.FC<{ title: string; index: number }> = ({ title, index }) => {
  const kind = /nova/i.test(title) ? 'gaming' : /taskflow/i.test(title) ? 'tasks' : /kovee|gsap|mojito/i.test(title) ? 'editorial' : /focuslist/i.test(title) ? 'focus' : /frethos|kpink|printgraphi/i.test(title) ? 'store' : /playlist|music/i.test(title) ? 'music' : 'dashboard';
  return <span className={`mini-project-preview mini-project-ui-preview preview-${kind}`} aria-hidden="true" data-preview-index={index}>
    <span className="mini-ui-browser-bar"><i /><i /><i /><small>PROJECT INTERFACE</small><span>{title}</span></span>
    <span className="mini-ui-window mini-ui-window-art">
      {kind === 'gaming' && <><span className="mock-topline">NOVA / DISCOVER <i>Search games</i></span><span className="mock-hero"><small>YOUR NEXT ADVENTURE</small><strong>Find your<br />next world.</strong><i>Explore library ↗</i></span><span className="mock-game-grid"><i /><i /><i /></span></>}
      {kind === 'tasks' && <><span className="mock-workspace-head"><b>TaskFlow</b><i>Today · My workspace</i><i>＋ New task</i></span><span className="mock-task-columns"><i><b>To do</b><em /><em /><em /></i><i><b>In progress</b><em /><em /></i><i><b>Done</b><em /><em /></i></span></>}
      {kind === 'editorial' && <><span className="mock-editorial-nav">{/mojito/i.test(title) ? 'MOJITO' : 'KOVEE'} <i>Menu</i></span><span className="mock-editorial-hero"><small>{/mojito/i.test(title) ? 'COCKTAIL COLLECTION' : 'SUMMER, IN MOTION'}</small><strong>{/mojito/i.test(title) ? <>A fresh<br />perspective.</> : <>Made to<br />make a scene.</>}</strong><i>Discover the collection ↗</i></span><span className="mock-editorial-image" /></>}
      {kind === 'focus' && <><span className="mock-focus-head"><b>FocusList</b><i>Tuesday, your way</i><i>＋</i></span><span className="mock-focus-title">Today <small>4 tasks</small></span><span className="mock-focus-row"><i>✓</i><b>Plan the week</b><small>9:30 AM</small></span><span className="mock-focus-row"><i>✓</i><b>Review project notes</b><small>11:00 AM</small></span><span className="mock-focus-row"><i>○</i><b>Build something useful</b><small>2:00 PM</small></span></>}
      {kind === 'store' && <><span className="mock-store-nav">{/kpink/i.test(title) ? 'KPINK STUDIO' : /printgraphi/i.test(title) ? 'PRINTGRAPHI' : 'FRETHOS'} <i>COLLECTIONS　 SHOP</i><i>Bag 02</i></span><span className="mock-store-hero"><small>THE COLLECTION</small><strong>{/kpink/i.test(title) ? <>Handmade<br />with care.</> : /printgraphi/i.test(title) ? <>Print your<br />ideas.</> : <>Wear your<br />own story.</>}</strong><i>Explore collection</i></span><span className="mock-store-products"><i /><i /><i /></span></>}
      {kind === 'music' && <><span className="mock-music-side"><b>PLAYLIST</b><i>Home</i><i>Discover</i><i>Your library</i></span><span className="mock-music-main"><small>MADE FOR YOU</small><strong>Good things<br />on repeat.</strong><span className="mock-album-art">♫</span><i>Recently played　　Your mixes</i></span></>}
      {kind === 'dashboard' && <><span className="mini-ui-sidebar"><i /><i /><i /><i /></span><span className="mini-ui-main"><span className="mini-ui-greeting">Workspace / Overview</span><strong>{title}</strong><span className="mini-ui-metrics"><i /><i /><i /></span><span className="mini-ui-chart"><i /><i /><i /><i /><i /><i /><i /><i /></span></span></>}
    </span>
    <span className="mini-ui-caption">PROJECT UI</span>
  </span>;
};

function ProjectThumbnail({ title, image, index }: { title: string; image?: string; index: number }) {
  const [failed, setFailed] = useState(false);
  return image && !failed
    ? <span className="studio-side-image"><img src={image} alt={title + ' interface'} loading="lazy" decoding="async" onError={() => setFailed(true)} /></span>
    : <ProjectInterfacePreview title={title} index={index} />;
}

gsap.registerPlugin(ScrollTrigger);

export const ProjectsSection: React.FC<{ template?: string }> = ({ template = 'workshop-list' }) => {
  const { otherProjects } = usePortfolioContent();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const stopMobileReveals = observeMobileProjectCards(sectionRef.current, '.mini-project-card');
    if (window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse), (max-width: 767px)').matches) return stopMobileReveals;
    const cleanups: Array<() => void> = [];
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.mini-project-card');
      gsap.fromTo(cards, { y: 54, opacity: 0, rotateX: 9, scale: .96 }, {
        y: 0, opacity: 1, rotateX: 0, scale: 1, duration: .9, stagger: .13, ease: 'expo.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', toggleActions: 'play none none reverse' },
      });
      cards.forEach((card) => {
        const move = (event: MouseEvent) => {
          const rect = card.getBoundingClientRect();
          const x = event.clientX - rect.left;
          const y = event.clientY - rect.top;
          card.style.setProperty('--pointer-x', `${x}px`);
          card.style.setProperty('--pointer-y', `${y}px`);
          gsap.to(card, { rotateY: ((x / rect.width) - .5) * 5, rotateX: -((y / rect.height) - .5) * 5, y: -7, transformPerspective: 1000, duration: .32, ease: 'power2.out', overwrite: 'auto' });
        };
        const leave = () => gsap.to(card, { rotateY: 0, rotateX: 0, y: 0, duration: .65, ease: 'elastic.out(1,.55)', overwrite: 'auto' });
        card.addEventListener('mousemove', move);
        card.addEventListener('mouseleave', leave);
        cleanups.push(() => { card.removeEventListener('mousemove', move); card.removeEventListener('mouseleave', leave); });
      });
    }, sectionRef);
    return () => { stopMobileReveals(); cleanups.forEach((cleanup) => cleanup()); ctx.revert(); };
  }, [otherProjects]);

  if (!otherProjects.length) return null;

  return (
    <section id="small-projects" ref={sectionRef} data-template={template} className="section other-work-section">
      <div className="container">
        <div className="other-work-heading">
          <div>
            <div className="label mb-xs">Small Builds &amp; Experiments</div>
            <h2 className="heading-lg">More from the workshop</h2>
          </div>
          <p className="body-md">A few focused interfaces and interactive explorations.</p>
        </div>

        <div className="mini-project-list">
          {otherProjects.map((item, index) => (
            <a key={item.title} href={item.link} target="_blank" rel="noopener noreferrer" className="mini-project-card">
              <ProjectThumbnail title={item.title} image={item.image || localProjectImage(item.title)} index={index} />
              <span className="mini-project-index">0{index + 1} / SIDE PROJECT</span>
              <div className="mini-project-main">
                <div>
                  <h3 className="mini-project-title">{item.title}</h3>
                  <p className="mini-project-desc">{item.description}</p>
                </div>
                <FiArrowUpRight aria-hidden="true" />
              </div>
              <div className="mini-project-footer">
                {item.tech.map((technology) => <span key={technology} className="project-tech-tag">{technology}</span>)}
                <span className="mini-project-link">Open project</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;

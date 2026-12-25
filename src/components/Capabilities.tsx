import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiCpu, FiServer, FiLayers, FiDatabase, FiArrowUpRight, FiCheck } from 'react-icons/fi';
import { usePortfolioContent } from './PortfolioContentProvider';

gsap.registerPlugin(ScrollTrigger);
const ICONS = [FiCpu, FiServer, FiLayers, FiDatabase];

export function Capabilities({ template = 'active-stack' }: { template?: string }) {
  const { capabilities, visualSettings } = usePortfolioContent();
  const [selected, setSelected] = useState('');
  const root = useRef<HTMLElement>(null);
  const active = capabilities.find((item) => item.id === selected) ?? capabilities[0];
  useEffect(() => {
    if (!root.current || visualSettings?.motion === 'off' || window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.capability-option', {
        y: 18, opacity: .8, stagger: .05, duration: .65, ease: 'power2.out',
        scrollTrigger: { trigger: root.current, start: 'top 78%', once: true },
      });
    }, root);
    return () => ctx.revert();
  }, [visualSettings?.motion]);
  if (!active) return null;
  return (
    <section id="capabilities" ref={root} data-template={template} className="section capability-studio">
      <div className="container">
        <div className="studio-section-heading">
          <div><div className="label">Core engineering</div><h2>Specialized capabilities.</h2></div>
          <p className="capability-heading-copy">Explore the disciplines behind the products I build.</p>
        </div>
        <div className="capability-workspace">
          <div className="capability-options" aria-label="Engineering disciplines">
            {capabilities.map((item, index) => {
              const Icon = ICONS[index % ICONS.length];
              return <button type="button" key={item.id} className="capability-option" aria-pressed={active.id === item.id} onClick={() => setSelected(item.id)}>
                <Icon aria-hidden="true" /><span>{item.title}</span><FiArrowUpRight aria-hidden="true" />
              </button>;
            })}
          </div>
          <article className="capability-detail" key={active.id}>
            <div className="capability-detail-top"><span className="label">Engineering focus</span><span>{active.number}</span></div>
            <h3>{active.title}</h3>
            <p className="capability-detail-tag">{active.tagline}</p>
            <p>{active.description}</p>
            <ul>{active.points.map((point) => <li key={point}><FiCheck aria-hidden="true" />{point}</li>)}</ul>
            <div className="capability-detail-tools">{active.tech}</div>
          </article>
        </div>
      </div>
    </section>
  );
}
export default Capabilities;

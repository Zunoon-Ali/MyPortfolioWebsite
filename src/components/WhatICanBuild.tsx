import { useState, useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FiArrowUpRight, FiSearch } from 'react-icons/fi';
import { usePortfolioStore } from '../store/portfolioStore';
import { usePortfolioContent } from './PortfolioContentProvider';

export const WhatICanBuild = ({ template = 'service-grid' }: { template?: string }) => {
  const { whatICanBuild: categories, visualSettings } = usePortfolioContent();
  const [selected, setSelected] = useState('');
  const [search, setSearch] = useState('');
  const reducedMotion = useReducedMotion() || visualSettings?.motion === 'off';
  const { quickInquireService } = usePortfolioStore();
  useEffect(() => {
    if (!categories.some((category) => category.id === selected)) setSelected(categories[0]?.id ?? '');
  }, [categories, selected, visualSettings?.motion]);
  const active = categories.find((category) => category.id === selected) ?? categories[0];
  if (!active) return null;
  const query = search.trim().toLowerCase();
  const results = active.services.filter((service) => (service.label + ' ' + service.description).toLowerCase().includes(query));
  return (
    <section id="services" data-template={template} className="section studio-services">
      <div className="container">
        <div className="studio-section-heading">
          <div><div className="label">Services &amp; deliverables</div><h2>What I can build for you.</h2></div>
          <p>From a new storefront to a complex business system, explore the services behind each build.</p>
        </div>
        <div className="studio-service-workspace">
          <div className="studio-service-nav" aria-label="Service areas">
            {categories.map((category, index) => <button type="button" key={category.id} aria-pressed={active.id === category.id} onClick={() => { setSelected(category.id); setSearch(''); }}>
              <span>{String(index + 1).padStart(2, '0')}</span><strong>{category.title}</strong><FiArrowUpRight />
            </button>)}
          </div>
          <div className="studio-service-detail">
            <div className="studio-service-detail-head">
              <div><span className="label">Service area</span><h3>{active.title}</h3><p>{active.tagline}</p></div>
              <label className="studio-service-search"><FiSearch aria-hidden="true" /><input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search this area" aria-label="Search services in this area" /></label>
            </div>
            <AnimatePresence mode="wait" initial={false}>
            <motion.div className="studio-service-items" key={active.id} initial={reducedMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reducedMotion ? 0 : -6 }} transition={{ duration: .18 }}>
              {results.map((service, index) => <article key={service.label}>
                <span className="studio-service-number">{String(index + 1).padStart(2, '0')}</span>
                <div><h4>{service.label}</h4><p>{service.description}</p></div>
                <button type="button" onClick={() => quickInquireService(service.label)} aria-label={'Inquire about ' + service.label}>Inquire <FiArrowUpRight /></button>
              </article>)}
              {!results.length && <p>No matching services in this area.</p>}
            </motion.div>
            </AnimatePresence>
            <div className="studio-service-stack">{active.supportingTech.map((tech) => <span key={tech}>{tech}</span>)}</div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default WhatICanBuild;

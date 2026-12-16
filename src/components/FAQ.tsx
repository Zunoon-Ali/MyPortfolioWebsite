'use client';

import { usePortfolioContent } from './PortfolioContentProvider';

export function FAQ() {
  const { faqs = [] } = usePortfolioContent();
  if (!faqs.length) return null;
  return (
    <section className="section editorial-faq" id="faq" aria-labelledby="faq-title">
      <div className="container">
        <p className="label">A few useful details</p>
        <h2 id="faq-title" className="section-title">Frequently asked <span>questions.</span></h2>
        <div className="faq-list">
          {faqs.map((item, index) => <details key={`${item.question}-${index}`}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>)}
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { CLIENT_SOLUTIONS } from '../data/portfolioData';

export const ClientSolutions: React.FC = () => {
  const scrollToContact = () => {
    const el = document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative py-20 lg:py-32 bg-[#0E0E14] border-t border-b border-white/5">
      <div className="container-custom">
        <div className="bg-gradient-to-br from-[#171722] to-[#0F0F16] border border-[var(--accent)]/30 rounded-3xl p-8 sm:p-14 md:p-16 relative overflow-hidden shadow-2xl">
          {/* Subtle background flare */}
          <div
            className="absolute -top-36 -right-36 w-96 h-96 rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(56, 189, 248, 0.15) 0%, transparent 70%)',
            }}
          />

          <div className="max-w-4xl relative z-10">
            <div className="section-tag mb-5">
              <span>Client Partnership & Acquisition</span>
            </div>

            <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-primary tracking-tight leading-tight mb-4 uppercase">
              Have A Business Problem That Software Can Solve?
            </h2>

            <p className="text-secondary text-base sm:text-lg md:text-xl leading-relaxed mb-10 max-w-2xl">
              Let's turn your vision or operational friction into a dependable, scalable digital product
              engineered to run reliably without constant supervision.
            </p>

            {/* Engagement Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
              {CLIENT_SOLUTIONS.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white/[0.03] border border-white/10 rounded-2xl p-5"
                >
                  <h4 className="text-base font-bold text-[var(--accent)] mb-1.5">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-secondary m-0 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Direct Conversion CTA */}
            <div className="flex items-center gap-5 flex-wrap">
              <button
                onClick={scrollToContact}
                className="btn-primary px-8 py-4 text-sm sm:text-base cursor-pointer"
                data-cursor="CONTACT"
              >
                <span>Start a Project Inquiry</span>
                <span className="btn-arrow">→</span>
              </button>

              <span className="font-mono text-xs text-muted">
                Estimated kickoff within 3-5 business days
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientSolutions;

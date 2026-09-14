import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ProjectInquiryForm } from './ProjectInquiryForm';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="section bg-[var(--clr-bg)]">
      <div className="container">
        <div className="contact-layout">
          {/* Left Column: Direct Info */}
          <div className="contact-info-block">
            <div className="label mb-sm">Project Inquiry</div>
            <h2 className="heading-lg mb-md">Let’s Build Something Reliable.</h2>

            <p className="body-md mb-xl">
              Tell me about your business challenge, timeline, and requirements. I review all
              inquiries thoroughly and respond with clear next steps.
            </p>

            {/* Direct Email Card */}
            <div className="card card-inner mb-md">
              <span className="mono text-xs text-[var(--clr-accent-2)] block mb-xs">
                Direct Consultation Email
              </span>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="heading-md text-base hover:underline block break-all"
              >
                {PERSONAL_INFO.email}
              </a>
              <span className="mono text-xs text-muted block mt-xs">
                ✓ Typically responding within 24 hours
              </span>
            </div>

            {/* Direct WhatsApp Callout Card */}
            <div className="card card-inner mb-lg border-emerald-500/30 bg-emerald-950/20">
              <div className="flex items-center justify-between mb-xs">
                <span className="mono text-xs text-emerald-400 font-semibold">
                  DIRECT WHATSAPP CHAT
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <p className="body-sm mb-md text-white/80">
                Need a fast direct answer or instant project consultation? Connect on WhatsApp:
              </p>
              <a
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-sm w-full"
              >
                <span>💬</span>
                <span>Open WhatsApp ({PERSONAL_INFO.whatsappNumber}) ↗</span>
              </a>
            </div>

            {/* Channels */}
            <div className="flex flex-col">
              <a
                href={PERSONAL_INFO.fiverrUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel"
              >
                <span className="contact-channel-icon">★</span>
                <div>
                  <div className="font-semibold text-xs text-white">Fiverr Freelance</div>
                  <div className="text-xs text-muted">Direct Orders & Milestone Escrow ↗</div>
                </div>
              </a>

              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel"
              >
                <span className="contact-channel-icon">⌥</span>
                <div>
                  <div className="font-semibold text-xs text-white">GitHub</div>
                  <div className="text-xs text-muted">Repositories & Code Samples ↗</div>
                </div>
              </a>

              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel"
              >
                <span className="contact-channel-icon">in</span>
                <div>
                  <div className="font-semibold text-xs text-white">LinkedIn</div>
                  <div className="text-xs text-muted">Professional Profile ↗</div>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Project Inquiry Form */}
          <div>
            <div className="card card-inner">
              <ProjectInquiryForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

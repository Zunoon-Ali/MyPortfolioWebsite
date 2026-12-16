'use client';

import React, { useState } from 'react';
import { ProjectInquiryForm } from './ProjectInquiryForm';
import { QuickConnectForm } from './QuickConnectForm';
import { FiArrowUpRight, FiGithub, FiLinkedin, FiMail, FiMessageCircle } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa6';
import { usePortfolioContent } from './PortfolioContentProvider';

export const Contact: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'connect' | 'client'>('connect');
  const { personalInfo } = usePortfolioContent();

  return (
    <section id="contact" className="section contact-editorial">
      <div className="container">
        <div className="contact-heading">
          <p className="label">A good place to begin</p>
          <h2>Let’s make<br /><span>something matter.</span></h2>
          <p>Have a product idea, a complex workflow, or a role to discuss? Tell me what you’re working on.</p>
        </div>

        <div className="contact-editorial-grid">
          <aside className="contact-direct">
            <span className="contact-kicker">Direct line</span>
            <a className="contact-direct-email" href={`mailto:${personalInfo.email}`}>{personalInfo.email}<FiArrowUpRight /></a>
            <p>Usually replying within one working day.</p>
            <div className="contact-social-list">
              <a href={personalInfo.githubUrl} target="_blank" rel="noopener noreferrer"><FiGithub /><span>GitHub</span><FiArrowUpRight /></a>
              <a href={personalInfo.linkedinUrl} target="_blank" rel="noopener noreferrer"><FiLinkedin /><span>LinkedIn</span><FiArrowUpRight /></a>
              {personalInfo.whatsappUrl && <a href={personalInfo.whatsappUrl} target="_blank" rel="noopener noreferrer"><FaWhatsapp /><span>WhatsApp</span><FiArrowUpRight /></a>}
            </div>
            {personalInfo.fiverrUrl && <a className="contact-fiverr-link" href={personalInfo.fiverrUrl} target="_blank" rel="noopener noreferrer">Find me on Fiverr <FiArrowUpRight /></a>}
          </aside>

          <div className="contact-form-panel">
            <div className="contact-form-tabs" role="tablist" aria-label="Choose a contact form">
              <button id="contact-tab-connect" type="button" role="tab" aria-controls="contact-panel" aria-selected={activeTab === 'connect'} onClick={() => setActiveTab('connect')} className={activeTab === 'connect' ? 'active' : ''}>
                <FiMessageCircle /><span>Say hello</span>
              </button>
              <button id="contact-tab-client" type="button" role="tab" aria-controls="contact-panel" aria-selected={activeTab === 'client'} onClick={() => setActiveTab('client')} className={activeTab === 'client' ? 'active' : ''}>
                <FiMail /><span>Project brief</span>
              </button>
            </div>
            <div id="contact-panel" className="contact-form-content" role="tabpanel" aria-labelledby={activeTab === 'connect' ? 'contact-tab-connect' : 'contact-tab-client'}>
              {activeTab === 'connect' ? <QuickConnectForm /> : <ProjectInquiryForm />}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

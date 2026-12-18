import React, { useState } from 'react';
import { usePortfolioStore } from '../store/portfolioStore';
import { useInquiryMutation } from '../hooks/useInquiry';
import {
  INQUIRY_SERVICE_GROUPS,
  PROJECT_NATURE_OPTIONS,
  BUDGET_OPTIONS,
  TIMELINE_OPTIONS,
} from '../data/inquiryOptions';
import type { ProjectNature } from '../types/inquiry';

export const ProjectInquiryForm: React.FC = () => {
  const { inquiry, setInquiryField, toggleService, removeService, resetInquiry } =
    usePortfolioStore();

  const [activeGroupTab, setActiveGroupTab] = useState<string>(
    INQUIRY_SERVICE_GROUPS[0].groupId
  );
  const [serviceSearch, setServiceSearch] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<boolean>(false);

  const inquiryMutation = useInquiryMutation();
  const matchingGroups = (serviceSearch.trim()
    ? INQUIRY_SERVICE_GROUPS
    : INQUIRY_SERVICE_GROUPS.filter((group) => group.groupId === activeGroupTab)
  ).map((group) => ({
    ...group,
    chips: group.chips.filter((chip) => !serviceSearch.trim() || `${chip.label} ${group.groupLabel}`.toLowerCase().includes(serviceSearch.trim().toLowerCase())),
  })).filter((group) => group.chips.length > 0);

  const handleNatureSelect = (val: ProjectNature) => {
    setInquiryField('projectNature', val);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Validation
    if (!inquiry.name.trim()) {
      setErrorMessage('Please provide your name.');
      return;
    }
    if (!inquiry.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiry.email)) {
      setErrorMessage('Please provide a valid email address.');
      return;
    }
    if (inquiry.selectedServices.length === 0 && !inquiry.projectDescription.trim()) {
      setErrorMessage('Please select at least one service or write a brief description of your project.');
      return;
    }

    try {
      await inquiryMutation.mutateAsync({
        ...inquiry,
        submittedAt: new Date().toISOString(),
      });
      setSuccessMessage(true);
      resetInquiry();
    } catch {
      setErrorMessage('Failed to send inquiry. Please email directly to zunnoon2006@gmail.com');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="inquiry-form" noValidate>
      {/* Step 1: Project Type / Services */}
      <div className="form-section">
        <h3 className="form-section-title">01 // What type of project is this?</h3>
        <p className="body-sm">Select any services or technologies that fit your scope:</p>

        <div className="inquiry-service-controls">
          <label className="inquiry-group-select-wrap" htmlFor="inquiry-service-group">Service area
            <select id="inquiry-service-group" className="inquiry-group-select" value={activeGroupTab} onChange={(event) => setActiveGroupTab(event.target.value)}>
              {INQUIRY_SERVICE_GROUPS.map((group) => <option key={group.groupId} value={group.groupId}>{group.groupLabel}</option>)}
            </select>
          </label>
          <label className="inquiry-search-wrap" htmlFor="inquiry-service-search"><span aria-hidden="true">⌕</span><input id="inquiry-service-search" type="search" value={serviceSearch} onChange={(event) => setServiceSearch(event.target.value)} placeholder="Search services across all areas" /></label>
        </div>

        {matchingGroups.length ? matchingGroups.map((group) => (
            <div key={group.groupId} className="inquiry-results-group">
              <details className="inquiry-service-dropdown">
              <summary><span>{serviceSearch.trim() ? group.groupLabel : 'Choose services'}</span><small>{group.chips.filter((chip) => inquiry.selectedServices.includes(chip.label)).length} selected</small><i aria-hidden="true" /></summary>
              <div className="inquiry-chips-grid">
              {group.chips.map((chip) => {
                const isSelected = inquiry.selectedServices.includes(chip.label);
                return (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => toggleService(chip.label)}
                    className={`inquiry-chip ${isSelected ? 'selected' : ''}`}
                  >
                    <span className="chip-check" aria-hidden="true">{isSelected ? '✓' : ''}</span>
                    <span>{chip.label}</span>
                  </button>
                );
              })}
            </div>
            </details>
            </div>
          )) : <p className="service-search-empty">No matching services. Try another search.</p>}

        {/* Selected Services Summary */}
        {inquiry.selectedServices.length > 0 && (
          <div className="mt-xs">
            <span className="mono text-xs text-muted block mb-xs">
              Selected Services ({inquiry.selectedServices.length}):
            </span>
            <div className="selected-summary">
              {inquiry.selectedServices.map((service) => (
                <span key={service} className="selected-tag">
                  <span>{service}</span>
                  <button type="button" onClick={() => removeService(service)} className="selected-tag-remove" title={`Remove ${service}`} aria-label={`Remove ${service}`}>
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Step 2: Project Nature */}
      <div className="form-section">
        <h3 className="form-section-title">02 // Project Nature</h3>
        <label className="project-nature-select-wrap" htmlFor="project-nature-select">Project type
          <select id="project-nature-select" className="project-nature-select" value={inquiry.projectNature} onChange={(event) => handleNatureSelect(event.target.value as ProjectNature)}>
            {PROJECT_NATURE_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.icon} {option.label}</option>)}
          </select>
        </label>

        {(inquiry.projectNature === 'existing' || inquiry.projectNature === 'redesign') && (
          <div className="field mt-sm">
            <label className="field-label" htmlFor="existingUrl">
              Existing Website or App URL:
            </label>
            <input
              id="existingUrl"
              type="url"
              placeholder="https://example.com"
              value={inquiry.existingUrl}
              onChange={(e) => setInquiryField('existingUrl', e.target.value)}
              className="field-input"
            />
          </div>
        )}
      </div>

      {/* Step 3: Project Scope & Budget */}
      <div className="form-section">
        <h3 className="form-section-title">03 // Scope, Budget & Timeline</h3>

        <div className="field">
          <label className="field-label" htmlFor="projectDesc">
            Brief Overview of what you need built:
          </label>
          <textarea
            id="projectDesc"
            rows={3}
            placeholder="E.g., We need a multi-role inventory portal for 3 warehouse locations with PDF invoices, or an MVP for our SaaS..."
            value={inquiry.projectDescription}
            onChange={(e) => setInquiryField('projectDescription', e.target.value)}
            className="field-textarea"
          />
        </div>

        <div className="field-row">
          <div className="field">
            <label className="field-label" htmlFor="budgetSelect">
              Estimated Budget:
            </label>
            <select
              id="budgetSelect"
              value={inquiry.budget}
              onChange={(e) => setInquiryField('budget', e.target.value)}
              className="field-select"
            >
              {BUDGET_OPTIONS.map((b) => (
                <option key={b.value} value={b.value}>
                  {b.label}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label className="field-label" htmlFor="timelineSelect">
              Target Timeline:
            </label>
            <select
              id="timelineSelect"
              value={inquiry.timeline}
              onChange={(e) => setInquiryField('timeline', e.target.value)}
              className="field-select"
            >
              {TIMELINE_OPTIONS.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Step 4: Contact Details */}
      <div className="form-section">
        <h3 className="form-section-title">04 // Your Contact Information</h3>

        <div className="field-row">
          <div className="field">
            <label className="field-label" htmlFor="clientName">
              Your Name *
            </label>
            <input
              id="clientName"
              type="text"
              required
              placeholder="Alex Smith"
              value={inquiry.name}
              onChange={(e) => setInquiryField('name', e.target.value)}
              className="field-input"
            />
          </div>

          <div className="field">
            <label className="field-label" htmlFor="clientEmail">
              Your Work Email *
            </label>
            <input
              id="clientEmail"
              type="email"
              required
              placeholder="alex@company.com"
              value={inquiry.email}
              onChange={(e) => setInquiryField('email', e.target.value)}
              className="field-input"
            />
          </div>
        </div>

        <div className="field-row">
          <div className="field">
            <label className="field-label" htmlFor="clientCompany">
              Company / Organization (Optional)
            </label>
            <input
              id="clientCompany"
              type="text"
              placeholder="Acme Corp"
              value={inquiry.company}
              onChange={(e) => setInquiryField('company', e.target.value)}
              className="field-input"
            />
          </div>

          <div className="field">
            <label className="field-label" htmlFor="clientPhone">
              Phone / WhatsApp (Optional)
            </label>
            <input
              id="clientPhone"
              type="tel"
              placeholder="+1 (555) 000-0000"
              value={inquiry.phone}
              onChange={(e) => setInquiryField('phone', e.target.value)}
              className="field-input"
            />
          </div>
        </div>
      </div>

      {/* Feedback Messages */}
      {errorMessage && <div className="form-status-msg error">{errorMessage}</div>}
      {successMessage && (
        <div className="form-status-msg success">
          ✓ Inquiry received! Thank you, Zunoon will review your requirements and respond within 24
          hours.
        </div>
      )}

      {/* Submit Button */}
      <div className="form-submit-row">
        <button
          type="submit"
          disabled={inquiryMutation.isPending}
          className="btn btn-primary btn-lg"
        >
          {inquiryMutation.isPending ? 'Sending Inquiry...' : 'Submit Project Inquiry →'}
        </button>
      </div>
    </form>
  );
};

export default ProjectInquiryForm;

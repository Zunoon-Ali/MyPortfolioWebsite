import React, { useState } from 'react';
import { FiSend, FiCheck, FiUser, FiMail, FiBriefcase, FiMessageSquare } from 'react-icons/fi';

export const QuickConnectForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    designation: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMessage('Please fill in all required fields (Name, Email, Message).');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setErrorMessage('Please provide a valid email address.');
      return;
    }

    setStatus('loading');

    try {
      const response = await fetch('https://formspree.io/f/xdkzjyyq', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          designation: formData.designation || 'Peer / Professional Connection',
          message: formData.message,
          _subject: `New Connection Request from ${formData.name} (${formData.designation || 'Connection'})`,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send message.');
      }

      setStatus('success');
      setFormData({ name: '', email: '', designation: '', message: '' });
    } catch {
      setStatus('error');
      setErrorMessage('Could not send message automatically. Please write to zunnoon2006@gmail.com directly.');
    }
  };

  return (
    <div className="quick-connect-wrap">
      <div className="quick-connect-intro">
        <h3 className="text-xl font-bold text-white mb-xs flex items-center gap-2">
          <span>Say Hello &amp; Connect</span>
          <span className="mono text-xs text-emerald-400 font-normal px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
            Open Networking
          </span>
        </h3>
        <p className="body-sm text-[var(--clr-txt-secondary)] leading-relaxed">
          For fellow developers, friends, tech discussions, or quick questions. Drop your details and let’s connect!
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Name Field */}
          <div className="field">
            <label className="field-label flex items-center gap-1.5" htmlFor="quick-name">
              <FiUser className="text-xs text-[var(--clr-accent-2)]" />
              <span>Your Name *</span>
            </label>
            <input
              id="quick-name"
              name="name"
              type="text"
              required
              placeholder="e.g. Sarah Jenkins"
              value={formData.name}
              onChange={handleChange}
              className="field-input w-full"
            />
          </div>

          {/* Email Field */}
          <div className="field">
            <label className="field-label flex items-center gap-1.5" htmlFor="quick-email">
              <FiMail className="text-xs text-[var(--clr-accent-2)]" />
              <span>Your Email *</span>
            </label>
            <input
              id="quick-email"
              name="email"
              type="email"
              required
              placeholder="sarah@example.com"
              value={formData.email}
              onChange={handleChange}
              className="field-input w-full"
            />
          </div>
        </div>

        {/* Designation Field */}
        <div className="field">
          <label className="field-label flex items-center gap-1.5" htmlFor="quick-designation">
            <FiBriefcase className="text-xs text-[var(--clr-accent-2)]" />
            <span>Designation / Role / Context</span>
          </label>
          <input
            id="quick-designation"
            name="designation"
            type="text"
            placeholder="e.g. Software Engineer, Tech Lead, CS Student, Friend"
            value={formData.designation}
            onChange={handleChange}
            className="field-input w-full"
          />
        </div>

        {/* Message Field */}
        <div className="field">
          <label className="field-label flex items-center gap-1.5" htmlFor="quick-message">
            <FiMessageSquare className="text-xs text-[var(--clr-accent-2)]" />
            <span>Your Message *</span>
          </label>
          <textarea
            id="quick-message"
            name="message"
            rows={4}
            required
            placeholder="Write what's on your mind, tech topics, ideas, or how we can collaborate..."
            value={formData.message}
            onChange={handleChange}
            className="field-textarea w-full"
          />
        </div>

        {/* Status Alerts */}
        {errorMessage && (
          <div className="form-status-msg error p-3 rounded-lg text-xs bg-rose-500/10 border border-rose-500/20 text-rose-300">
            {errorMessage}
          </div>
        )}

        {status === 'success' && (
          <div className="form-status-msg success p-3 rounded-lg text-xs bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 flex items-center gap-2">
            <FiCheck className="text-sm shrink-0" />
            <span>Message sent! Thank you for reaching out — Zunoon will get back to you soon.</span>
          </div>
        )}

        {/* Submit Action */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={status === 'loading'}
            className="btn btn-primary btn-md w-full sm:w-auto flex items-center justify-center gap-2"
          >
            {status === 'loading' ? (
              <span>Sending Message...</span>
            ) : (
              <>
                <FiSend className="text-sm" />
                <span>Send Message ↗</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default QuickConnectForm;
